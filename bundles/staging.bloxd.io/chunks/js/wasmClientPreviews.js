export const id = 81;
export const ids = [81];
export const modules = {
  43186: (ee, Qe, je) => {
    function le(ee) {
      return void 0 === ee ? void 0 : [ee[0], ee[1], ee[2]]
    }

    function Me(ee) {
      const Qe = ee.particles;
      return {
        opts: {
          texture: Qe.texture,
          capacity: Qe.capacity,
          minLifeTime: Qe.minLifeTime,
          maxLifeTime: Qe.maxLifeTime,
          minSize: Qe.minSize,
          maxSize: Qe.maxSize,
          minEmitPower: Qe.minEmitPower,
          maxEmitPower: Qe.maxEmitPower,
          emitRate: Qe.emitRate,
          gravity: le(Qe.gravity),
          dir1: le(Qe.dir1),
          dir2: le(Qe.dir2),
          colorGradients: Qe.colorGradients,
          blendMode: Qe.blendMode
        },
        half: [Qe.width / 2, Qe.height / 2, Qe.depth / 2]
      }
    }
    je.d(Qe, {
      d: () => Me
    })
  },
  41135: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => re,
      h: () => Ye,
      k: () => Re
    });
    var le = je(151);
    const Me = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      ae = "PetRoot";
    let Re = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      ne = Me;
    new Map, new Map, new Map;

    function Ye(ee) {
      var Qe;
      return null !== (Qe = (0, le.c)(Re, ee)) && void 0 !== Qe ? Qe : null
    }

    function re(ee) {
      var Qe;
      return null !== (Qe = (0, le.c)(ne, ee)) && void 0 !== Qe ? Qe : null
    }
  },
  42615: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => ae
    });
    const le = new WeakMap;

    function Me(ee, Qe) {
      return le.set(ee, Qe), ee
    }

    function ae(ee) {
      var Qe;
      return null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : null
    }
  },
  45598: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      return new Promise((le => {
        const Me = setTimeout((() => {
            ae(), le(null)
          }), je),
          ae = Qe((() => {
            clearTimeout(Me);
            const Qe = ee();
            le(null === Qe ? null : function(ee) {
              if (0 === ee.width || 0 === ee.height) return null;
              const Qe = document.createElement("canvas");
              Qe.width = ee.width, Qe.height = ee.height;
              const je = Qe.getContext("2d");
              return je ? (je.drawImage(ee, 0, 0), Qe) : null
            }(Qe))
          }))
      }))
    }
    je.d(Qe, {
      e: () => le
    })
  },
  39416: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      c: () => ae
    });
    const le = 4e5,
      Me = 2;

    function ae(ee, Qe, je) {
      let [ae, Re] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Qe], ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : le, Ye = Math.min(Number.isFinite(je) && je > 0 ? je : 1, Me);
      const re = Math.max(0, ae, ee) * Math.max(0, Re, Qe) * Ye * Ye;
      return re > ne && (Ye *= Math.sqrt(ne / re)), [Math.max(1, Math.floor(Math.max(0, ee) * Ye)), Math.max(1, Math.floor(Math.max(0, Qe) * Ye))]
    }
  },
  56904: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      WasmPreviewHost: () => sQ,
      pageBuiltInAnimationPack: () => ie,
      pagePreviews: () => oQ,
      previewModule: () => QQ
    });
    var le = je(3003),
      Me = je(742);
    const ae = "[bloxd-wasm-client]";

    function Re(ee) {
      const Qe = {
        wasm: "unknown",
        client: String(Me.b)
      };
      try {
        var je;
        Qe.wasm = null !== (je = null === ee || void 0 === ee ? void 0 : ee.ai()) && void 0 !== je ? je : Qe.wasm
      } catch {}
      return Qe
    }
    async function ne(ee) {
      if (ee.length < 2 || 31 !== ee[0] || 139 !== ee[1]) return ee;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Qe
        } = await Promise.resolve().then((() => je(5047)));
        return Qe(ee)
      }
      const Qe = new Blob([ee]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Qe).arrayBuffer())
    }

    function Ye(ee, Qe, le, Me) {
      Promise.resolve().then((() => je(39667))).then((je => {
        let {
          reportDataLoadFailure: ae
        } = je;
        ae(ee, Qe, le, Me)
      }), (Qe => {
        console.warn(`${ae} ${ee} didn't load, and the report couldn't be sent`, le.error, Qe)
      }))
    }
    const re = [3e4, 12e4, 3e5];
    class oe {
      constructor(ee) {
        this.deps = ee, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((ee => {
          this.resolveSet = ee
        }))
      }
      provide(ee) {
        return this.loading ??= this.load(ee), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(ee) {
        const Qe = Re(ee),
          je = await async function(ee, Qe) {
            let je;
            try {
              je = await ee()
            } catch (le) {
              return {
                stage: "fetch",
                error: le
              }
            }
            try {
              return Qe(je) ? null : {
                stage: "decode",
                error: null
              }
            } catch (le) {
              return {
                stage: "decode",
                error: le
              }
            }
          }((() => this.deps.fetch()), (Qe => {
            const je = ee.jne(Qe);
            return je && this.resolveSet(Qe), je
          }));
        if (null !== je) {
          if ("fetch" === je.stage) {
            this.loading = null;
            const Qe = re[this.retries++];
            void 0 !== Qe && this.deps.later((() => {
              this.provide(ee)
            }), Qe)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(je, Qe))
        }
      }
    }
    let Ke = null;

    function ie() {
      return Ke ??= new oe({
        fetch: async () => ne(await (0, le.H)(Ae(), {
          priority: "low"
        })),
        onFailed: (ee, Qe) => {
          Ye("builtInAnimations", Ae(), ee, Qe)
        },
        later: (ee, Qe) => {
          setTimeout(ee, Qe)
        }
      }), Ke
    }

    function Ae() {
      return je(56912)
    }
    var we = je(2999),
      fe = je(1426),
      Ne = je(991),
      Pe = je(988),
      me = je(1019),
      pe = je(6834),
      ce = je(39589),
      ve = je(39622),
      Se = je(45225),
      he = (je(39704), je(39413)),
      Ge = je(39777),
      Fe = je(39786),
      ge = je(39791),
      te = je(39601),
      Be = je(45235),
      ze = je(45243),
      Le = je(39583),
      Te = je(45141),
      Ue = je(45168),
      qe = je(39820),
      Je = je(45178),
      We = je(45229),
      Ce = je(39457),
      ye = je(39333),
      Ie = je(2990),
      He = je(39416);
    const se = "[bloxd-previews]",
      be = "their module trapped elsewhere",
      de = "it has no renderer build",
      ke = 0,
      Oe = 1,
      Xe = 2,
      xe = 3,
      Ee = 1,
      Ve = 2,
      ue = 3,
      Ze = 0,
      De = 1,
      eQ = 2;

    function QQ(ee) {
      const Qe = ee,
        je = (0, ce.$)(ee),
        le = (0, ce.j)(ee);
      return null !== je && null !== le && "function" === typeof Qe.ERe && "function" === typeof Qe.ZRe && "function" === typeof Qe.Qne && "function" === typeof Qe.GRe ? Qe : null
    }

    function jQ() {
      return je(56914)
    }
    async function lQ(ee, Qe, le) {
      var Me;
      let ae = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ee && (0, Le.B)();
      const ne = await (0, Le.R)();
      if (null === ne || (0, ce.m)(ne) || (0, Le.b)()) return;
      const Ye = "webgpu" === ne.backend;
      if (!Ye && "lost" !== ee) return;
      const re = Ye && (0, Pe.n)(ne.adapter, null !== le && void 0 !== le ? le : null, "lost" === ee, ae),
        oe = null !== (Me = "lost" === ee ? (0, ve.l)((0, we.R)() ? (0, ce.$)((0, we.D)()) : null) : void 0) && void 0 !== Me ? Me : Qe,
        Ke = Ye ? (0, ce.ob)(ee, void 0, (0, ve.d)(oe)) : (0, me.e)() ? null : me.c;
      if (null === Ke) {
        (0, Le.t)();
        try {
          await async function(ee, Qe, le, Me, ae) {
            let {
              restoreLost: ne,
              adapterRemembered: Ye
            } = ae;
            const re = (0, we.R)(),
              {
                flushCrashReports: oe,
                reportRenderReload: Ke
              } = await Promise.resolve().then((() => je(39667)));
            Ke(ee.backend, Me, Re(re ? (0, we.D)() : null), {
              from: "home",
              cause: Qe,
              restoreLost: ne,
              adapterRemembered: Ye,
              ...MQ(ee, Qe, le)
            }), await oe(Ue.d)
          }(ne, ee, oe, null !== le && void 0 !== le ? le : "start_failed" === ee ? 0 : 1, {
            restoreLost: ae,
            adapterRemembered: re
          })
        } catch (Ae) {
          console.warn(`${se} ${ne.backend} failed at home (${ee}), and its report couldn't be sent`, Ae)
        }(0, Ue.k)()
      } else {
        var ie;
        const Qe = MQ(ne, ee, oe),
          le = `${Ye?"WebGPU":"WebGL"} failed at home (${ee}${void 0===Qe.error?"":`: ${Qe.error instanceof Error?Qe.error.message:(0,ye.h)(Qe.error)}`}) and ${Ke}`;
        console.warn(`${se} ${le}: the previews stop`, null !== (ie = Qe.error) && void 0 !== ie ? ie : ""), (0, Le.u)({
          why: le,
          webgpu: Ye
        });
        try {
          const {
            countRenderLost: le
          } = await Promise.resolve().then((() => je(39667)));
          le(ee, Qe.error, Qe.context)
        } catch (fe) {
          console.warn(`${se} ${ne.backend} failed at home (${ee}), and its count couldn't be sent`, fe)
        }
      }
    }

    function MQ(ee, Qe, je) {
      let {
        adapter: le
      } = ee;
      return {
        error: je,
        context: {
          adapter: le,
          boundAtMs: "start_failed" === Qe ? null : (0, Le.L)(),
          indirectHangs: (0, Le.E)(),
          restoresSkipped: (0, Le.O)()
        }
      }
    }
    let aQ = de;
    async function RQ(ee) {
      if (!(0, we.R)()) {
        await (null === ee || void 0 === ee ? void 0 : ee("renderer pick", {
          longStep: !0
        }));
        const Qe = await (0, Le.R)();
        if (null === Qe) return aQ = de, null;
        if ((0, ce.m)(Qe)) return aQ = function(ee) {
          return (0, ce.q)(ee) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ee.missing.join(", ")}`
        }(Qe), null;
        const je = await Qe.load();
        if (await (null === ee || void 0 === ee ? void 0 : ee("renderer instantiation", {
            longStep: !0
          })), await (0, Te.e)(je), !(0, we.R)()) return aQ = `its ${Qe.backend} renderer build didn't load`, null
      }
      const Qe = QQ((0, we.D)());
      return null === Qe && (aQ = "its module has no previews"), Qe
    }
    class nQ {
      constructor(ee, Qe, je, le, Me, ae) {
        this.page = ee, this.host = Qe, this.id = je, this.canvas = le, this.size = Me, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const Re = {
            ...ae.images,
            glbUrl: ee => {
              var Qe;
              return null !== (Qe = this.models.drawnUrl(ee)) && void 0 !== Qe ? Qe : ae.images.glbUrl(ee)
            }
          },
          ne = Qe => ee.modelFile(Qe);
        this.images = new Se.h(Re, (ee => {
          console.warn(`${se} image ${ee.key.kind}:${ee.key.index}:${ee.key.word} failed`, ee.error)
        }), {
          fetchFile: ne,
          fetchImage: Qe => ee.imageFile(Qe)
        }), ee.startModels(), this.models = new Ge.j(ae.files, ((Qe, je) => ee.buildModel(Qe, je)), (ee => {
          console.warn(`${se} model file ${ee.file} (${ee.url}) failed`, ee.error)
        }), {
          fetchFile: ne,
          onWritten: (ee, Qe) => {
            this.images.glbWritten(ee, Qe)
          },
          onTaken: (ee, Qe) => {
            this.images.glbTaken(ee, Qe)
          }
        }), this.write = (ee, Qe, je) => {
          if (this.closed) return !0;
          if (ee === Ge.e) {
            const ee = new DataView(je.buffer, je.byteOffset, ge.b),
              le = ee.getUint32(0, !0),
              Me = ee.getUint32(ge.f, !0),
              ae = this.page.hostCall(eQ, (() => this.host.yYe(this.id, le, Qe, je.subarray(ge.b))));
            return this.outcomes.push([Me, ae]), !0
          }
          return ee === Se.d && (this.page.hostCall(void 0, (() => {
            this.host.HYe(this.id, je)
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
      resize(ee, Qe, je, le) {
        if (this.closed) return;
        const [Me, ae] = (0, He.c)(ee, Qe, this.page.dpr(), je, le);
        Me === this.size[0] && ae === this.size[1] || (this.size = [Me, ae], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Me, ae)
        })), this.changed())
      }
      setMob(ee, Qe, je, le) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.XYe(this.id, ee, Qe, je, le))))
      }
      setPet(ee, Qe, je, le) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.VYe(this.id, ee, Qe, je, le))))
      }
      setPlayer(ee, Qe, je) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.dYe(this.id, ee, Qe, je))))
      }
      setCompanions(ee) {
        var Qe;
        let {
          pet: je,
          aura: le
        } = ee;
        if (this.closed) return;
        const Me = null !== (Qe = null === je || void 0 === je ? void 0 : je.model) && void 0 !== Qe ? Qe : -1,
          ae = new Float64Array(je ? [je.scale, ...je.offset, je.yawOffset, je.bobAmplitude, je.bobHz] : []),
          Re = new Float64Array(le ? [...le.offset, ...le.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var ee, Qe;
          this.host.bYe(this.id, Me, ae, null !== (ee = null === je || void 0 === je ? void 0 : je.flyClip) && void 0 !== ee ? ee : "", null !== (Qe = null === le || void 0 === le ? void 0 : le.opts) && void 0 !== Qe ? Qe : "", Re)
        }))
      }
      setNametag(ee, Qe, je) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.xYe(this.id, ee, Qe, je)
        })))
      }
      setFigure(ee, Qe, je, le) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.kYe(this.id, ee, Qe, je, le))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const ee = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === ee || ee.length < 3 ? null : {
          alpha: ee[0],
          beta: ee[1],
          radius: ee[2]
        }
      }
      setOrbit(ee) {
        let {
          alpha: Qe,
          beta: je,
          radius: le
        } = ee;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.EYe(this.id, Qe, je, le)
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
      setParked(ee) {
        this.closed || ee === this.parked || (this.parked = ee, ee ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(ee) {
        this.closed || ee === this.still || (this.still = ee, ee || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((ee => {
          this.settled.push(ee)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Be.i)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, he.o)(), this.page.wake()
      }
      endRestage() {
        var ee;
        this.restaging = !1, null === (ee = this.restageHold) || void 0 === ee || ee.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [ee, Qe] of this.outcomes) {
          const je = Qe === Ze ? [] : [Qe === De ? ee : (ee | Ge.h) >>> 0];
          this.models.taken(ee, je)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ee) {
        let Qe = !1;
        if (ee) {
          const ee = this.host.DYe(this.id);
          for (const Qe of ee) this.models.request(Qe);
          const je = this.host.ZYe(this.id);
          je.length > 0 && this.images.onEvent(je), Qe = ee.length > 0 || je.length > 0
        }
        this.changedSinceFrame = !1;
        const je = Qe || this.loading;
        this.quiet = je ? 0 : this.quiet + 1, je ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(ee) {
        this.page.hostCall(void 0, (() => {
          const Qe = this.host.close(this.id);
          Qe.length > 0 && this.images.onEvent(Qe), this.page.isTrapped || ee.Qne(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ee = this.settled;
        this.settled = [];
        for (const Qe of ee) Qe()
      }
    }
    class YQ {
      constructor(ee) {
        this.deps = ee, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = de, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ee => {
            this.modelsFailed(ee)
          },
          onWorkerLost: ee => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${se} a model worker was lost: ${ee}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.Uw = {
          setShaderPack: (ee, Qe, je, le, Me) => (this.shaderPackArgs = [ee, Qe, je, le, Me], this.handOverShaderPack(), !0)
        }, this.frame = ee => {
          this.frameId = null;
          const Qe = this.host;
          if (!(null === Qe || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(ee)) try {
              this.drawFrame(Qe, ee)
            } catch (je) {
              if (!this.stopIfTrapped(je) && (this.stop(`their frame threw: ${(0,ye.h)(je)}`), (0, ce.u)(je))) return void this.deps.onRenderFailed("frames_refused", je);
              console.warn(`${se} the previews stopped: their frame threw`, je)
            } else this.startFrames()
        }, ee.pack.onChange((() => {
          this.packChanged()
        })), ee.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const ee of this.previews.values()) ee.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const ee of this.previews.values()) ee.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.host) || void 0 === Qe ? void 0 : Qe.attached()) && void 0 !== ee && ee
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ee, Qe) => ee + Qe), 0) / this.costs.length
      }
      async bindSession(ee, Qe, je) {
        const le = this.binding,
          Me = this.sessionEnds;
        try {
          const ae = this.hostOf(ee);
          if (!ae.IYe()) {
            const Qe = (0, Je.g)().sampleCount,
              Re = await je(Qe);
            if (this.sessionEnds !== Me) return this.keepRendererOfEndedSession(ee, ae, Re, Qe, le), Qe;
            if (!ae.vYe(Re)) throw new Error("the page has a renderer already");
            (0, Le.x)(performance.now()), this.samples = Qe, (0, We.h)((0, ce.j)(ee))
          }
          if (!ae.attach(Qe)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === le && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ee, Qe, je, le, Me) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Me) try {
          je.free()
        } catch (ae) {
          console.warn(`${se} an ended session's renderer didn't free`, ae)
        } else Qe.vYe(je) && ((0, Le.x)(performance.now()), this.samples = le, (0, We.h)(this.registryOf(ee)))
      }
      async beginSession() {
        var ee;
        let Qe = () => {};
        const je = new Promise((ee => {
          Qe = ee
        }));
        this.binding = {
          done: je,
          release: Qe
        }, await (null === (ee = this.opening) || void 0 === ee ? void 0 : ee.catch((() => null)));
        const le = this.pageCanvas;
        return this.pageCanvas = null, le
      }
      endSession(ee) {
        var Qe, je;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = ee, this.endBinding(), ee) {
          try {
            var le;
            null === (le = this.host) || void 0 === le || le.detach()
          } catch (Me) {
            return void console.warn(`${se} the session's core kept the page's renderer`, Me)
          }!0 === (null === (Qe = this.host) || void 0 === Qe ? void 0 : Qe.attached()) && console.warn(`${se} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (je = this.host) || void 0 === je ? void 0 : je.IYe()) && (0, We.h)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var ee;
        null === (ee = this.binding) || void 0 === ee || ee.release(), this.binding = null
      }
      async openPreview(ee, Qe, je, le) {
        const Me = await this.renderingHost(),
          ae = this.module;
        if (null === Me || null === ae) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Me), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(ae)
        }));
        const Re = this.nextId++,
          ne = this.deps.createCanvas(),
          [Ye, re] = (0, He.c)(Qe, je, this.deps.dpr(), le);
        ne.width = Ye, ne.height = re;
        if (!this.guarded((() => (ae.ZRe(Re, ne), Me.open(Re, Ye, re, ee))))) throw this.hostCall(void 0, (() => {
          ae.Qne(Re)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const oe = new nQ(this, Me, Re, ne, [Ye, re], this.deps);
        return this.previews.set(Re, oe), this.startFrames(), oe
      }
      prefetch(ee) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ee) : Promise.resolve(this.module)).then((async Qe => {
          null !== Qe && (await (null === ee || void 0 === ee ? void 0 : ee("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ee) {
        return this.prefetchedOr(ee, this.deps.fetchModel)
      }
      imageFile(ee) {
        return this.prefetchedOr(ee, le.H)
      }
      prefetchedOr(ee, Qe) {
        const je = this.prefetchedFiles.get(ee);
        return void 0 === je ? Qe(ee) : je.catch((() => Qe(ee)))
      }
      async prefetchPlayerFiles() {
        const ee = this.deps.playerFile().then((ee => this.deps.files.url(ee))),
          Qe = await Promise.all([ee, this.deps.images.lifeformAtlasUrl(Be.e)]).catch((() => null));
        if (null === Qe) return;
        const [je, le] = Qe, Me = (ee, Qe) => {
          if (null === ee) return;
          const je = Qe(ee);
          this.prefetchedFiles.set(ee, je), je.catch((() => {
            this.prefetchedFiles.delete(ee)
          }))
        };
        Me(je, (ee => this.modelFile(ee))), Me(le, (ee => this.imageFile(ee)))
      }
      loadModule(ee) {
        return this.moduleLoad ??= this.deps.loadModule(ee).then((ee => (null === ee && (this.moduleLoad = null), ee)), (ee => {
          throw this.moduleLoad = null, ee
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((ee => {
          throw this.animationTable = null, ee
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((ee => (this.modelsFailed(ee), () => new Promise((() => {})))))
      }
      buildModel(ee, Qe) {
        return this.startModels(), this.models.then((je => je(ee, Qe))).then((ee => this.unavailable ? new Promise((() => {})) : ee))
      }
      restartModelsIfFailed() {
        const ee = [...this.previews.values()].some((ee => !ee.idleParked));
        !this.unavailable || this.modelsRestarted || ee || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ee) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${se} the model workers didn't start: models won't draw in the previews`, ee))
      }
      called(ee) {
        return 0 !== ee && this.logError(ee, 0), ee
      }
      closePreview(ee) {
        this.previews.delete(ee.id), null !== this.module && ee.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(ee) {
        if (null !== this.module && this.module !== ee) throw new Error("a second renderer module on one page");
        return this.module = ee, null === this.host && (this.host = this.guarded((() => new ee.ERe)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ee
        } = this;
        null !== ee && this.outsideCall("the game's start or end", (() => {
          ee.OYe(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: ee,
          shaderPackArgs: Qe
        } = this;
        null !== ee && null !== Qe && (this.outsideCall("the shader pack's hand-over", (() => {
          ee.SYe(...Qe) || console.warn(`${se} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(ee, Qe) {
        try {
          this.hostCall(void 0, Qe)
        } catch (je) {
          this.stop(`${ee} threw: ${(0,ye.h)(je)}`), console.warn(`${se} the previews stopped: ${ee} threw`, je)
        }
      }
      async loadAnimations(ee) {
        const Qe = Re(null),
          je = this.module;
        try {
          Qe.wasm = null === je ? Qe.wasm : this.hostCall(Qe.wasm, (() => je.ai()))
        } catch {}
        let le, Me;
        try {
          le = await this.fetchAnimationTable()
        } catch (ae) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: ae
          }, Qe)
        }
        if (!this.settleIfTrapped()) {
          try {
            Me = ee.sYe(le)
          } catch (ae) {
            if (this.stopIfTrapped(ae)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: ae
            }, Qe)
          }
          Me || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Qe)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = be, null;
        const ee = this.host;
        return null !== ee && this.guarded((() => ee.IYe())) ? ee : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var ee;
        const Qe = null !== (ee = this.module) && void 0 !== ee ? ee : await this.loadModule();
        if (null === Qe) return this.noHostWhy = aQ, null;
        const je = this.hostOf(Qe),
          le = () => this.guarded((() => je.IYe()));
        if (le()) return je;
        const Me = (0, Le.I)();
        if (null !== Me || (0, Le.b)()) return this.noHostWhy = null !== Me ? `its renderer was lost at home: ${Me.why}` : "it is reloading", null;
        const ae = this.deps.createCanvas();
        ae.width = 1, ae.height = 1;
        const Re = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = be, null;
        const ne = (0, Je.g)().sampleCount;
        let Ye;
        try {
          Ye = await (0, ce.B)(Qe, "previewRenderer", ae, ne, Ce.e, Re)
        } catch (re) {
          throw re instanceof te.b ? this.stopForTrap(re) : (0, ce.y)(re) && await this.deps.onRenderFailed("start_failed", re), re
        }
        return this.guarded((() => je.vYe(Ye))) ? ((0, Le.x)(performance.now()), this.samples = ne, this.pageCanvas = ae, (0, We.h)(this.registryOf(Qe)), je) : le() ? je : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const ee of this.previews.values())
          if (!ee.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ee, Qe) {
        for (const Re of this.previews.values()) Re.feed();
        if (this.stopped) return;
        this.module.GRe(this.deps.heldLow());
        const je = this.deps.now(),
          le = ee.frame(Qe);
        this.costs.push(this.deps.now() - je), this.costs.length > 120 && this.costs.shift();
        const Me = 0 !== (256 & le),
          ae = 255 & le;
        this.lastFrameDrew = 0 !== (512 & le);
        for (const Re of this.previews.values()) {
          if (this.stopped) return;
          Re.collect(Me)
        }
        if (!this.stopped) {
          if (0 !== (512 & le) && this.deps.onDrew(), Me) {
            const Qe = ee.uYe();
            for (let ee = 0; ee + 1 < Qe.length; ee += 2) Qe[ee] === pe.J.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(Qe[ee], Qe[ee + 1])
          }
          if (ae === Ee) {
            const Qe = ee.CYe(),
              je = Qe[2] === pe.Zc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${je})`), void this.deps.onRenderFailed(je, void 0, Qe[1], Qe[2] === pe.Zc.RESTORE_LOST)
          }
          if (ae === Ve) return this.stop(`renderer error ${ee.JYe()} (detail ${ee.WYe()})`), void this.deps.onFatal(ee.JYe(), ee.WYe());
          if (ae === ue) return this.stop("the page's renderer went with its session"), void console.warn(`${se} the previews stopped: the page's renderer went with its session`);
          (0, Ne.d)(Qe), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? be : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Le.b)() && null === (0, Le.I)()
      }
      get isTrapped() {
        return null !== this.module && ((0, te.e)(this.module) || "failed" === (0, we.B)())
      }
      hostCall(ee, Qe) {
        if (this.settleIfTrapped()) return ee;
        try {
          return Qe()
        } catch (je) {
          if (this.stopIfTrapped(je)) return ee;
          throw je
        }
      }
      guarded(ee) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ee()
        } catch (Qe) {
          throw this.stopIfTrapped(Qe), Qe
        }
      }
      registryOf(ee) {
        return {
          uRe: (Qe, je) => {
            this.hostCall(void 0, (() => {
              ee.uRe(Qe, je)
            }))
          },
          ene: Qe => {
            this.hostCall(void 0, (() => {
              ee.ene(Qe)
            }))
          },
          ...void 0 === ee.DRe ? {} : {
            DRe: (Qe, je) => {
              this.hostCall(void 0, (() => {
                var le;
                null === (le = ee.DRe) || void 0 === le || le.call(ee, Qe, je)
              }))
            }
          },
          ...void 0 === ee.VRe ? {} : {
            VRe: Qe => {
              this.hostCall(void 0, (() => {
                var je;
                null === (je = ee.VRe) || void 0 === je || je.call(ee, Qe)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(be), (0, We.h)(null)), !0)
      }
      stopIfTrapped(ee) {
        return !(null === this.module || !(0, te.f)(this.module, ee)) && (this.stopForTrap(ee), !0)
      }
      stopForTrap(ee) {
        this.stop(`their module trapped: ${(0,ye.h)(ee)}`), (0, We.h)(null), (0, Ie.h)("previews", ee)
      }
      stop(ee) {
        this.stopped = !0, this.stopCause ??= ee;
        for (const Qe of this.previews.values()) Qe.abandon()
      }
      logError(ee, Qe) {
        const je = `${ee}:${Qe}`;
        this.loggedErrors.has(je) || (this.loggedErrors.add(je), console.warn(`${se} error ${ee} (detail ${Qe})`))
      }
    }
    let rQ = null;

    function oQ() {
      return rQ ??= new YQ(function() {
        const ee = (0, Fe.m)(fe.clientSideServerUrls.staticUrl, {
          packUrl: ee => {
            var Qe, je;
            return null !== (Qe = null === (je = Be.h.current) || void 0 === je ? void 0 : je.modelUrl(ee)) && void 0 !== Qe ? Qe : null
          }
        });
        return {
          loadModule: RQ,
          startModels: async ee => {
            const {
              pageModelPool: Qe
            } = await je.e(56).then((() => je(58414))), {
              pool: le
            } = Qe(ee);
            return (ee, Qe) => le.build(ee, Qe)
          },
          fetchAnimations: async () => ne(await (0, le.H)(jQ())),
          playerFile: async () => (await (0, Fe.k)()).PLAYER_FILE,
          onAnimationsFailed: (ee, Qe) => {
            Ye("previewAnimations", jQ(), ee, Qe)
          },
          provideBuiltInAnimationPack: ee => {
            ie().provide(ee)
          },
          openExtras: Le.F,
          files: ee,
          images: (0, Be.j)((0, Se.p)(ee.url), (() => Be.h.current)),
          pack: Be.h,
          game: ze.b,
          fetchModel: ee => (0, Fe.h)(ee),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ee => requestAnimationFrame(ee),
          cancelFrame: ee => {
            cancelAnimationFrame(ee)
          },
          onRenderFailed: lQ,
          onFatal: (ee, Qe) => {
            console.error(`${se} the previews stopped: renderer error ${ee} (detail ${Qe})`)
          },
          onDeviceLost: () => {
            (0, Le.H)() === qe.c.webgpu && ((0, ve.f)((0, we.R)() ? (0, ce.$)((0, we.D)()) : null), Pe.C.lost())
          },
          onDrew: () => {
            Pe.C.drew(), (0, he.r)()
          },
          frameDue: he.t,
          heldLow: he.s
        }
      }()), rQ
    }
    var KQ = je(718),
      iQ = je(42615),
      AQ = je(5422);
    const wQ = {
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
    var fQ = je(43186),
      NQ = je(41135),
      PQ = je(46300);
    class mQ {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ee, Qe) {
        const je = void 0 === ee ? null : (0, NQ.h)(ee),
          le = void 0 === Qe ? null : (0, NQ.g)(Qe);
        return je === this.pet && le === this.aura || (this.pet = je, this.aura = le, this.companions = {
          pet: je && pQ(je),
          aura: le && cQ(le)
        }), this.companions
      }
    }

    function pQ(ee) {
      var Qe;
      const je = PQ.COSMETIC_MODEL_KEYS.get(ee.model);
      if (void 0 === je) return console.warn(`[bloxd-previews] pet model ${ee.model} isn't a Player attachment model`), null;
      const {
        scale: le,
        followOffset: Me,
        yawOffset: ae,
        bobAmplitude: Re,
        bobHz: ne,
        clips: Ye
      } = ee;
      return {
        model: je,
        scale: le,
        offset: Me,
        yawOffset: ae,
        bobAmplitude: Re,
        bobHz: ne,
        flyClip: null !== (Qe = null === Ye || void 0 === Ye ? void 0 : Ye.fly) && void 0 !== Qe ? Qe : null
      }
    }

    function cQ(ee) {
      const {
        opts: Qe,
        half: je
      } = (0, fQ.d)(ee);
      return {
        opts: JSON.stringify(Qe),
        offset: ee.offset,
        half: je
      }
    }
    var vQ = je(4908),
      SQ = je(39552),
      hQ = je(45598);
    const GQ = "[bloxd-previews]",
      FQ = new Uint32Array(5);

    function gQ(ee) {
      return KQ.h.indexOf(ee)
    }
    const tQ = new WeakSet;

    function BQ(ee) {
      const Qe = (0, iQ.f)(ee),
        je = null === Qe ? -1 : zQ(Qe);
      return -1 !== je ? je : (tQ.has(ee) || (tQ.add(ee), console.warn(`${GQ} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function zQ(ee) {
      var Qe;
      return null !== (Qe = wQ[ee]) && void 0 !== Qe ? Qe : -1
    }

    function LQ(ee, Qe) {
      const {
        canvas: je
      } = Qe;
      je.style.width = "100%", je.style.height = "100%", je.style.display = "block", ee.appendChild(je)
    }

    function TQ(ee) {
      const Qe = ee.getBoundingClientRect();
      return [Qe.width, Qe.height]
    }
    class UQ {
      constructor(ee, Qe) {
        this.preview = ee, this.showView = Qe
      }
      show(ee) {
        this.showView(this.preview, ee)
      }
      resize(ee, Qe) {
        this.preview.resize(ee, Qe)
      }
      close() {
        this.preview.close()
      }
    }
    class qQ {
      constructor(ee) {
        this.preview = ee, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = FQ, this.tunings = new mQ, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, vQ.h)(ee), this.dev = {
          canvas: () => ee.canvas,
          captureFrame: Qe => (0, hQ.e)((() => ee.isClosed ? null : ee.canvas), he.c, Qe),
          isolateHead: () => {
            console.warn(`${GQ} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${GQ} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${GQ} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = ee.untilSettled().then((() => {
          if (ee.isStopped) throw new Error(`${GQ} the previews stopped before the character drew: ${ee.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ee, Qe) {
        this.cosmetics[ee] = Qe, this.apply()
      }
      setArmour(ee) {
        ee.length === this.armour.length && ee.every(((ee, Qe) => ee === this.armour[Qe])) || (this.armour = ee, this.apply())
      }
      setParked(ee) {
        this.preview.setParked(ee)
      }
      setStill(ee) {
        this.preview.setStill(ee)
      }
      setNametag(ee) {
        var Qe;
        if (this.nametag = ee, null === (Qe = this.stopRasteringNametag) || void 0 === Qe || Qe.call(this), this.stopRasteringNametag = null, null === ee || void 0 === ee || !ee.name) return void this.preview.setNametag("", "null", "null");
        const je = () => {
          this.preview.setNametag(ee.name, JSON.stringify(ee.nameColour), JSON.stringify(ee.ranks))
        };
        SQ.h.untilLoadedFor(ee.name).then((() => {
          this.nametag !== ee || this.preview.isClosed || (je(), this.stopRasteringNametag = (0, SQ.f)(je))
        }))
      }
      playEmote(ee) {
        null === ee || ee !== this.emote ? (this.emote = ee, this.apply()) : this.preview.replay()
      }
      untilDrawn(ee) {
        return this.preview.untilSettled()
      }
      setOrbit(ee) {
        let {
          yaw: Qe,
          pitch: je,
          radius: le
        } = ee;
        const Me = this.preview.orbit;
        null !== Me && this.preview.setOrbit({
          alpha: Qe,
          beta: je,
          radius: null !== le && void 0 !== le ? le : Me.radius
        })
      }
      resetCamera() {}
      resize(ee, Qe, je) {
        this.preview.resize(ee, Qe, void 0, je)
      }
      close() {
        var ee;
        null === (ee = this.stopRasteringNametag) || void 0 === ee || ee.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var ee;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, null === (ee = this.emote) ? -1 : zQ(ee));
        const Qe = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        Qe !== this.companions && (this.companions = Qe, this.preview.setCompanions(Qe))
      }
    }

    function JQ(ee, Qe) {
      let {
        mobType: je,
        variation: le,
        animation: Me
      } = Qe;
      ee.setMob(gQ(je), null !== le && void 0 !== le ? le : "", 1, BQ(Me))
    }

    function WQ(ee, Qe) {
      let {
        mobType: je,
        variation: le,
        metaInfo: Me,
        tamed: ae
      } = Qe;
      ee.setPet(gQ(je), le, Me, ae)
    }
    const CQ = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class yQ {
      constructor(ee, Qe, je, le) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, ee(je.width, le[1], le).then((ee => {
          if (this.closed) return void ee.close();
          const {
            style: je
          } = ee.canvas;
          je.position = "absolute", je.top = "0", je.visibility = "hidden", LQ(Qe, ee), this.preview = ee, this.apply()
        })).catch((ee => {
          console.error(`${GQ} couldn't open a lineup figure`, ee)
        }))
      }
      update(ee, Qe, je, le, Me) {
        this.figure = ee, this.shown = Qe, this.order = je, this.span = le, this.lineup = Me, this.apply()
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.preview) || void 0 === ee || ee.close(), this.preview = null
      }
      apply() {
        var ee;
        const {
          preview: Qe,
          figure: je,
          lineup: le
        } = this;
        if (null === Qe || null === je) return;
        if (this.given !== je) {
          var Me;
          this.given = je, this.loaded = !1;
          const ee = null === je.YL ? 0 : null !== (Me = (0, AQ.b)(je.YL)) && void 0 !== Me ? Me : 0;
          Qe.setFigure(function(ee) {
            return JSON.stringify(Object.fromEntries(ee.cosmetics))
          }(je), ee, BQ(je.animation), je.size), Qe.untilSettled().then((() => {
            this.given === je && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: ae,
          width: Re
        } = this.span;
        Qe.resize(Re, le[1], le);
        const {
          style: ne
        } = Qe.canvas;
        ne.top = -(null !== (ee = je.lift) && void 0 !== ee ? ee : 0) * le[1] + "px", ne.left = `${ae}px`, ne.width = `${Re}px`, ne.zIndex = this.order, ne.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class IQ {
      constructor(ee, Qe) {
        this.open = Qe, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = TQ(ee), this.layer = document.createElement("div");
        const {
          style: je
        } = this.layer;
        je.position = "relative", je.isolation = "isolate", je.overflow = "hidden", je.width = "100%", je.height = "100%", je.pointerEvents = "none", ee.appendChild(this.layer)
      }
      show(ee) {
        this.view = ee, this.place()
      }
      resize(ee, Qe) {
        this.size = [ee, Qe], this.place()
      }
      close() {
        for (const ee of this.figures) ee.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ee,
          shown: Qe
        } = this.view;
        for (const le of this.figures.splice(ee.length)) le.close();
        const {
          size: je
        } = this;
        ee.forEach(((le, Me) => {
          var ae;
          const Re = function(ee, Qe, je, le) {
            let [Me, ae] = le;
            const Re = (ee + .5) * Me / Qe,
              ne = Math.min(Math.max(Me / Qe, 2 * je * ae), 2 * Math.max(Re, Me - Re));
            return {
              left: Re - ne / 2,
              width: ne
            }
          }(Me, ee.length, function(ee) {
            let {
              animation: Qe,
              size: je
            } = ee;
            const {
              aimed: le,
              ready: Me
            } = CQ;
            return (BQ(Qe) === wQ.gunAimed ? le : Me) * je
          }(le), je);
          this.figures[Me] ??= new yQ(this.open, this.layer, Re, je), this.figures[Me].update(le, null !== (ae = Qe[Me]) && void 0 !== ae && ae, function(ee, Qe) {
            return String(Math.round(1e3 * ee) + Qe)
          }(le.size, Me), Re, je)
        }))
      }
    }
    const HQ = {
      player: Oe,
      store: Xe,
      showcase: xe
    };
    class sQ {
      constructor(ee) {
        this.page = ee, this.client = "wasm"
      }
      async openMob(ee) {
        return new UQ(await this.open(ee, ke), JQ)
      }
      async openPet(ee) {
        return new UQ(await this.open(ee, ke), WQ)
      }
      openMobLineup(ee) {
        return new IQ(ee, ((ee, Qe, je) => this.page.openPreview(ke, ee, Qe, je)))
      }
      async openCharacter(ee, Qe) {
        return new qQ(await this.open(ee, HQ[Qe]))
      }
      async open(ee, Qe) {
        const [je, le] = TQ(ee), Me = await this.page.openPreview(Qe, je, le);
        return LQ(ee, Me), Me
      }
    }
  },
  56912: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  56914: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);