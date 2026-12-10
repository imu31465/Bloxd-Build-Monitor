export const id = 81;
export const ids = [81];
export const modules = {
  43519: (NN, nN, eN) => {
    function tN(NN) {
      return void 0 === NN ? void 0 : [NN[0], NN[1], NN[2]]
    }

    function ON(NN) {
      const nN = NN.particles;
      return {
        opts: {
          texture: nN.texture,
          capacity: nN.capacity,
          minLifeTime: nN.minLifeTime,
          maxLifeTime: nN.maxLifeTime,
          minSize: nN.minSize,
          maxSize: nN.maxSize,
          minEmitPower: nN.minEmitPower,
          maxEmitPower: nN.maxEmitPower,
          emitRate: nN.emitRate,
          gravity: tN(nN.gravity),
          dir1: tN(nN.dir1),
          dir2: tN(nN.dir2),
          colorGradients: nN.colorGradients,
          blendMode: nN.blendMode
        },
        half: [nN.width / 2, nN.height / 2, nN.depth / 2]
      }
    }
    eN.d(nN, {
      d: () => ON
    })
  },
  41469: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => FN,
      k: () => HN,
      o: () => uN
    });
    var tN = eN(145);
    const ON = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      VN = "PetRoot";
    let uN = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      KN = ON;
    new Map, new Map, new Map;

    function HN(NN) {
      var nN;
      return null !== (nN = (0, tN.c)(uN, NN)) && void 0 !== nN ? nN : null
    }

    function FN(NN) {
      var nN;
      return null !== (nN = (0, tN.c)(KN, NN)) && void 0 !== nN ? nN : null
    }
  },
  40467: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    const tN = new WeakMap;

    function ON(NN, nN) {
      return tN.set(NN, nN), NN
    }

    function VN(NN) {
      var nN;
      return null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : null
    }
  },
  45908: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      return new Promise((tN => {
        const ON = setTimeout((() => {
            VN(), tN(null)
          }), eN),
          VN = nN((() => {
            clearTimeout(ON);
            const nN = NN();
            tN(null === nN ? null : function(NN) {
              if (0 === NN.width || 0 === NN.height) return null;
              const nN = document.createElement("canvas");
              nN.width = NN.width, nN.height = NN.height;
              const eN = nN.getContext("2d");
              return eN ? (eN.drawImage(NN, 0, 0), nN) : null
            }(nN))
          }))
      }))
    }
    eN.d(nN, {
      e: () => tN
    })
  },
  39734: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      e: () => VN
    });
    const tN = 4e5,
      ON = 2;

    function VN(NN, nN, eN) {
      let [VN, uN] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [NN, nN], KN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tN, HN = Math.min(Number.isFinite(eN) && eN > 0 ? eN : 1, ON);
      const FN = Math.max(0, VN, NN) * Math.max(0, uN, nN) * HN * HN;
      return FN > KN && (HN *= Math.sqrt(KN / FN)), [Math.max(1, Math.floor(Math.max(0, NN) * HN)), Math.max(1, Math.floor(Math.max(0, nN) * HN))]
    }
  },
  57366: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      WasmPreviewHost: () => xn,
      pageBuiltInAnimationPack: () => dN,
      pagePreviews: () => fn,
      previewModule: () => nn
    });
    var tN = eN(3145),
      ON = eN(748);
    const VN = "[bloxd-wasm-client]";

    function uN(NN) {
      const nN = {
        wasm: "unknown",
        client: String(ON.b)
      };
      try {
        var eN;
        nN.wasm = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.Vd()) && void 0 !== eN ? eN : nN.wasm
      } catch {}
      return nN
    }
    async function KN(NN) {
      if (NN.length < 2 || 31 !== NN[0] || 139 !== NN[1]) return NN;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: nN
        } = await Promise.resolve().then((() => eN(5348)));
        return nN(NN)
      }
      const nN = new Blob([NN]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(nN).arrayBuffer())
    }

    function HN(NN, nN, tN, ON) {
      Promise.resolve().then((() => eN(40010))).then((eN => {
        let {
          reportDataLoadFailure: VN
        } = eN;
        VN(NN, nN, tN, ON)
      }), (nN => {
        console.warn(`${VN} ${NN} didn't load, and the report couldn't be sent`, tN.error, nN)
      }))
    }
    const FN = [3e4, 12e4, 3e5];
    class fN {
      constructor(NN) {
        this.deps = NN, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((NN => {
          this.resolveSet = NN
        }))
      }
      provide(NN) {
        return this.loading ??= this.load(NN), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(NN) {
        const nN = uN(NN),
          eN = await async function(NN, nN) {
            let eN;
            try {
              eN = await NN()
            } catch (tN) {
              return {
                stage: "fetch",
                error: tN
              }
            }
            try {
              return nN(eN) ? null : {
                stage: "decode",
                error: null
              }
            } catch (tN) {
              return {
                stage: "decode",
                error: tN
              }
            }
          }((() => this.deps.fetch()), (nN => {
            const eN = NN.OKN(nN);
            return eN && this.resolveSet(nN), eN
          }));
        if (null !== eN) {
          if ("fetch" === eN.stage) {
            this.loading = null;
            const nN = FN[this.retries++];
            void 0 !== nN && this.deps.later((() => {
              this.provide(NN)
            }), nN)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(eN, nN))
        }
      }
    }
    let rN = null;

    function dN() {
      return rN ??= new fN({
        fetch: async () => KN(await (0, tN.L)(LN(), {
          priority: "low"
        })),
        onFailed: (NN, nN) => {
          HN("builtInAnimations", LN(), NN, nN)
        },
        later: (NN, nN) => {
          setTimeout(NN, nN)
        }
      }), rN
    }

    function LN() {
      return eN(57373)
    }
    var BN = eN(3143),
      jN = eN(1448),
      TN = eN(1017),
      hN = eN(1010),
      RN = eN(1060),
      XN = eN(7215),
      YN = eN(39927),
      gN = eN(39963),
      JN = eN(45520),
      iN = (eN(40041), eN(39726)),
      wN = eN(40136),
      ZN = eN(40143),
      bN = eN(40150),
      GN = eN(39941),
      sN = eN(45538),
      cN = eN(45546),
      oN = eN(39922),
      yN = eN(45429),
      CN = eN(45457),
      MN = eN(40174),
      DN = eN(45465),
      pN = eN(45532),
      vN = eN(39772),
      IN = eN(39653),
      SN = eN(3140),
      kN = eN(39734);
    const UN = "[bloxd-previews]",
      QN = "their module trapped elsewhere",
      lN = "it has no renderer build",
      xN = 0,
      aN = 1,
      PN = 2,
      EN = 3,
      mN = 1,
      WN = 2,
      zN = 3,
      qN = 0,
      AN = 1,
      Nn = 2;

    function nn(NN) {
      const nN = NN,
        eN = (0, YN.S)(NN),
        tN = (0, YN.j)(NN);
      return null !== eN && null !== tN && "function" === typeof nN.zuN && "function" === typeof nN.NKN && "function" === typeof nN.tKN && "function" === typeof nN.ZuN ? nN : null
    }

    function en() {
      return eN(57381)
    }
    async function tn(NN, nN, tN) {
      var ON;
      let VN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === NN && (0, oN.t)();
      const KN = await (0, oN.I)();
      if (null === KN || (0, YN.l)(KN) || (0, oN.b)()) return;
      const HN = "webgpu" === KN.backend;
      if (!HN && "lost" !== NN) return;
      const FN = HN && (0, hN.p)(KN.adapter, null !== tN && void 0 !== tN ? tN : null, "lost" === NN, VN),
        fN = null !== (ON = "lost" === NN ? (0, gN.j)((0, BN.K)() ? (0, YN.S)((0, BN.x)()) : null) : void 0) && void 0 !== ON ? ON : nN,
        rN = HN ? (0, YN.eb)(NN, void 0, (0, gN.d)(fN)) : (0, RN.i)() ? null : RN.g;
      if (null === rN) {
        (0, oN.l)();
        try {
          await async function(NN, nN, tN, ON, VN) {
            let {
              restoreLost: KN,
              adapterRemembered: HN
            } = VN;
            const FN = (0, BN.K)(),
              {
                flushCrashReports: fN,
                reportRenderReload: rN
              } = await Promise.resolve().then((() => eN(40010)));
            rN(NN.backend, ON, uN(FN ? (0, BN.x)() : null), {
              from: "home",
              cause: nN,
              restoreLost: KN,
              adapterRemembered: HN,
              ...On(NN, nN, tN)
            }), await fN(CN.b)
          }(KN, NN, fN, null !== tN && void 0 !== tN ? tN : "start_failed" === NN ? 0 : 1, {
            restoreLost: VN,
            adapterRemembered: FN
          })
        } catch (LN) {
          console.warn(`${UN} ${KN.backend} failed at home (${NN}), and its report couldn't be sent`, LN)
        }(0, CN.e)()
      } else {
        var dN;
        const nN = On(KN, NN, fN),
          tN = `${HN?"WebGPU":"WebGL"} failed at home (${NN}${void 0===nN.error?"":`: ${nN.error instanceof Error?nN.error.message:(0,IN.o)(nN.error)}`}) and ${rN}`;
        console.warn(`${UN} ${tN}: the previews stop`, null !== (dN = nN.error) && void 0 !== dN ? dN : ""), (0, oN.o)({
          why: tN,
          webgpu: HN
        });
        try {
          const {
            countRenderLost: tN
          } = await Promise.resolve().then((() => eN(40010)));
          tN(NN, nN.error, nN.context)
        } catch (jN) {
          console.warn(`${UN} ${KN.backend} failed at home (${NN}), and its count couldn't be sent`, jN)
        }
      }
    }

    function On(NN, nN, eN) {
      let {
        adapter: tN
      } = NN;
      return {
        error: eN,
        context: {
          adapter: tN,
          boundAtMs: "start_failed" === nN ? null : (0, oN.F)(),
          indirectHangs: (0, oN.v)(),
          restoresSkipped: (0, oN.G)()
        }
      }
    }
    let Vn = lN;
    async function un(NN) {
      if (!(0, BN.K)()) {
        await (null === NN || void 0 === NN ? void 0 : NN("renderer pick", {
          longStep: !0
        }));
        const nN = await (0, oN.I)();
        if (null === nN) return Vn = lN, null;
        if ((0, YN.l)(nN)) return Vn = function(NN) {
          return (0, YN.o)(NN) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${NN.missing.join(", ")}`
        }(nN), null;
        const eN = await nN.load();
        if (await (null === NN || void 0 === NN ? void 0 : NN("renderer instantiation", {
            longStep: !0
          })), await (0, yN.e)(eN), !(0, BN.K)()) return Vn = `its ${nN.backend} renderer build didn't load`, null
      }
      const nN = nn((0, BN.x)());
      return null === nN && (Vn = "its module has no previews"), nN
    }
    class Kn {
      constructor(NN, nN, eN, tN, ON, VN) {
        this.page = NN, this.host = nN, this.id = eN, this.canvas = tN, this.size = ON, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const uN = {
            ...VN.images,
            glbUrl: NN => {
              var nN;
              return null !== (nN = this.models.drawnUrl(NN)) && void 0 !== nN ? nN : VN.images.glbUrl(NN)
            }
          },
          KN = nN => NN.modelFile(nN);
        this.images = new JN.f(uN, (NN => {
          console.warn(`${UN} image ${NN.key.kind}:${NN.key.index}:${NN.key.word} failed`, NN.error)
        }), {
          fetchFile: KN,
          fetchImage: nN => NN.imageFile(nN)
        }), NN.startModels(), this.models = new wN.l(VN.files, ((nN, eN) => NN.buildModel(nN, eN)), (NN => {
          console.warn(`${UN} model file ${NN.file} (${NN.url}) failed`, NN.error)
        }), {
          fetchFile: KN,
          onWritten: (NN, nN) => {
            this.images.glbWritten(NN, nN)
          },
          onTaken: (NN, nN) => {
            this.images.glbTaken(NN, nN)
          }
        }), this.write = (NN, nN, eN) => {
          if (this.closed) return !0;
          if (NN === wN.e) {
            const NN = new DataView(eN.buffer, eN.byteOffset, bN.c),
              tN = NN.getUint32(0, !0),
              ON = NN.getUint32(bN.e, !0),
              VN = this.page.hostCall(Nn, (() => this.host.MHN(this.id, tN, nN, eN.subarray(bN.c))));
            return this.outcomes.push([ON, VN]), !0
          }
          return NN === JN.b && (this.page.hostCall(void 0, (() => {
            this.host.pHN(this.id, eN)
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
      resize(NN, nN, eN, tN) {
        if (this.closed) return;
        const [ON, VN] = (0, kN.e)(NN, nN, this.page.dpr(), eN, tN);
        ON === this.size[0] && VN === this.size[1] || (this.size = [ON, VN], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, ON, VN)
        })), this.changed())
      }
      setMob(NN, nN, eN, tN) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.QHN(this.id, NN, nN, eN, tN))))
      }
      setPet(NN, nN, eN, tN) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.aHN(this.id, NN, nN, eN, tN))))
      }
      setPlayer(NN, nN, eN) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.SHN(this.id, NN, nN, eN))))
      }
      setCompanions(NN) {
        var nN;
        let {
          pet: eN,
          aura: tN
        } = NN;
        if (this.closed) return;
        const ON = null !== (nN = null === eN || void 0 === eN ? void 0 : eN.model) && void 0 !== nN ? nN : -1,
          VN = new Float64Array(eN ? [eN.scale, ...eN.offset, eN.yawOffset, eN.bobAmplitude, eN.bobHz] : []),
          uN = new Float64Array(tN ? [...tN.offset, ...tN.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var NN, nN;
          this.host.IHN(this.id, ON, VN, null !== (NN = null === eN || void 0 === eN ? void 0 : eN.flyClip) && void 0 !== NN ? NN : "", null !== (nN = null === tN || void 0 === tN ? void 0 : tN.opts) && void 0 !== nN ? nN : "", uN)
        }))
      }
      setNametag(NN, nN, eN) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.lHN(this.id, NN, nN, eN)
        })))
      }
      setFigure(NN, nN, eN, tN) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.kHN(this.id, NN, nN, eN, tN))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const NN = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === NN || NN.length < 3 ? null : {
          alpha: NN[0],
          beta: NN[1],
          radius: NN[2]
        }
      }
      setOrbit(NN) {
        let {
          alpha: nN,
          beta: eN,
          radius: tN
        } = NN;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.xHN(this.id, nN, eN, tN)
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
      setParked(NN) {
        this.closed || NN === this.parked || (this.parked = NN, NN ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(NN) {
        this.closed || NN === this.still || (this.still = NN, NN || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((NN => {
          this.settled.push(NN)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, sN.j)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, iN.m)(), this.page.wake()
      }
      endRestage() {
        var NN;
        this.restaging = !1, null === (NN = this.restageHold) || void 0 === NN || NN.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [NN, nN] of this.outcomes) {
          const eN = nN === qN ? [] : [nN === AN ? NN : (NN | wN.h) >>> 0];
          this.models.taken(NN, eN)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(NN) {
        let nN = !1;
        if (NN) {
          const NN = this.host.mHN(this.id);
          for (const nN of NN) this.models.request(nN);
          const eN = this.host.EHN(this.id);
          eN.length > 0 && this.images.onEvent(eN), nN = NN.length > 0 || eN.length > 0
        }
        this.changedSinceFrame = !1;
        const eN = nN || this.loading;
        this.quiet = eN ? 0 : this.quiet + 1, eN ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(NN) {
        this.page.hostCall(void 0, (() => {
          const nN = this.host.close(this.id);
          nN.length > 0 && this.images.onEvent(nN), this.page.isTrapped || NN.tKN(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const NN = this.settled;
        this.settled = [];
        for (const nN of NN) nN()
      }
    }
    class Hn {
      constructor(NN) {
        this.deps = NN, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = lN, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: NN => {
            this.modelsFailed(NN)
          },
          onWorkerLost: NN => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${UN} a model worker was lost: ${NN}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.cB = {
          setShaderPack: (NN, nN, eN, tN, ON) => (this.shaderPackArgs = [NN, nN, eN, tN, ON], this.handOverShaderPack(), !0)
        }, this.frame = NN => {
          this.frameId = null;
          const nN = this.host;
          if (!(null === nN || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(NN)) try {
              this.drawFrame(nN, NN)
            } catch (eN) {
              if (!this.stopIfTrapped(eN) && (this.stop(`their frame threw: ${(0,IN.o)(eN)}`), (0, YN.q)(eN))) return void this.deps.onRenderFailed("frames_refused", eN);
              console.warn(`${UN} the previews stopped: their frame threw`, eN)
            } else this.startFrames()
        }, NN.pack.onChange((() => {
          this.packChanged()
        })), NN.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const NN of this.previews.values()) NN.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const NN of this.previews.values()) NN.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var NN, nN;
        return null !== (NN = null === (nN = this.host) || void 0 === nN ? void 0 : nN.attached()) && void 0 !== NN && NN
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((NN, nN) => NN + nN), 0) / this.costs.length
      }
      async bindSession(NN, nN, eN) {
        const tN = this.binding,
          ON = this.sessionEnds;
        try {
          const VN = this.hostOf(NN);
          if (!VN.DHN()) {
            const nN = (0, DN.h)().sampleCount,
              uN = await eN(nN);
            if (this.sessionEnds !== ON) return this.keepRendererOfEndedSession(NN, VN, uN, nN, tN), nN;
            if (!VN.hHN(uN)) throw new Error("the page has a renderer already");
            (0, oN.q)(performance.now()), this.samples = nN, (0, pN.g)((0, YN.j)(NN))
          }
          if (!VN.attach(nN)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === tN && this.endBinding()
        }
      }
      keepRendererOfEndedSession(NN, nN, eN, tN, ON) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== ON) try {
          eN.free()
        } catch (VN) {
          console.warn(`${UN} an ended session's renderer didn't free`, VN)
        } else nN.hHN(eN) && ((0, oN.q)(performance.now()), this.samples = tN, (0, pN.g)(this.registryOf(NN)))
      }
      async beginSession() {
        var NN;
        let nN = () => {};
        const eN = new Promise((NN => {
          nN = NN
        }));
        this.binding = {
          done: eN,
          release: nN
        }, await (null === (NN = this.opening) || void 0 === NN ? void 0 : NN.catch((() => null)));
        const tN = this.pageCanvas;
        return this.pageCanvas = null, tN
      }
      endSession(NN) {
        var nN, eN;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = NN, this.endBinding(), NN) {
          try {
            var tN;
            null === (tN = this.host) || void 0 === tN || tN.detach()
          } catch (ON) {
            return void console.warn(`${UN} the session's core kept the page's renderer`, ON)
          }!0 === (null === (nN = this.host) || void 0 === nN ? void 0 : nN.attached()) && console.warn(`${UN} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (eN = this.host) || void 0 === eN ? void 0 : eN.DHN()) && (0, pN.g)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var NN;
        null === (NN = this.binding) || void 0 === NN || NN.release(), this.binding = null
      }
      async openPreview(NN, nN, eN, tN) {
        const ON = await this.renderingHost(),
          VN = this.module;
        if (null === ON || null === VN) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(ON), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(VN)
        }));
        const uN = this.nextId++,
          KN = this.deps.createCanvas(),
          [HN, FN] = (0, kN.e)(nN, eN, this.deps.dpr(), tN);
        KN.width = HN, KN.height = FN;
        if (!this.guarded((() => (VN.NKN(uN, KN), ON.open(uN, HN, FN, NN))))) throw this.hostCall(void 0, (() => {
          VN.tKN(uN)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const fN = new Kn(this, ON, uN, KN, [HN, FN], this.deps);
        return this.previews.set(uN, fN), this.startFrames(), fN
      }
      prefetch(NN) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(NN) : Promise.resolve(this.module)).then((async nN => {
          null !== nN && (await (null === NN || void 0 === NN ? void 0 : NN("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(NN) {
        return this.prefetchedOr(NN, this.deps.fetchModel)
      }
      imageFile(NN) {
        return this.prefetchedOr(NN, tN.L)
      }
      prefetchedOr(NN, nN) {
        const eN = this.prefetchedFiles.get(NN);
        return void 0 === eN ? nN(NN) : eN.catch((() => nN(NN)))
      }
      async prefetchPlayerFiles() {
        const NN = this.deps.playerFile().then((NN => this.deps.files.url(NN))),
          nN = await Promise.all([NN, this.deps.images.lifeformAtlasUrl(sN.d)]).catch((() => null));
        if (null === nN) return;
        const [eN, tN] = nN, ON = (NN, nN) => {
          if (null === NN) return;
          const eN = nN(NN);
          this.prefetchedFiles.set(NN, eN), eN.catch((() => {
            this.prefetchedFiles.delete(NN)
          }))
        };
        ON(eN, (NN => this.modelFile(NN))), ON(tN, (NN => this.imageFile(NN)))
      }
      loadModule(NN) {
        return this.moduleLoad ??= this.deps.loadModule(NN).then((NN => (null === NN && (this.moduleLoad = null), NN)), (NN => {
          throw this.moduleLoad = null, NN
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((NN => {
          throw this.animationTable = null, NN
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((NN => (this.modelsFailed(NN), () => new Promise((() => {})))))
      }
      buildModel(NN, nN) {
        return this.startModels(), this.models.then((eN => eN(NN, nN))).then((NN => this.unavailable ? new Promise((() => {})) : NN))
      }
      restartModelsIfFailed() {
        const NN = [...this.previews.values()].some((NN => !NN.idleParked));
        !this.unavailable || this.modelsRestarted || NN || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(NN) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${UN} the model workers didn't start: models won't draw in the previews`, NN))
      }
      called(NN) {
        return 0 !== NN && this.logError(NN, 0), NN
      }
      closePreview(NN) {
        this.previews.delete(NN.id), null !== this.module && NN.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(NN) {
        if (null !== this.module && this.module !== NN) throw new Error("a second renderer module on one page");
        return this.module = NN, null === this.host && (this.host = this.guarded((() => new NN.zuN)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: NN
        } = this;
        null !== NN && this.outsideCall("the game's start or end", (() => {
          NN.UHN(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: NN,
          shaderPackArgs: nN
        } = this;
        null !== NN && null !== nN && (this.outsideCall("the shader pack's hand-over", (() => {
          NN.RHN(...nN) || console.warn(`${UN} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(NN, nN) {
        try {
          this.hostCall(void 0, nN)
        } catch (eN) {
          this.stop(`${NN} threw: ${(0,IN.o)(eN)}`), console.warn(`${UN} the previews stopped: ${NN} threw`, eN)
        }
      }
      async loadAnimations(NN) {
        const nN = uN(null),
          eN = this.module;
        try {
          nN.wasm = null === eN ? nN.wasm : this.hostCall(nN.wasm, (() => eN.Vd()))
        } catch {}
        let tN, ON;
        try {
          tN = await this.fetchAnimationTable()
        } catch (VN) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: VN
          }, nN)
        }
        if (!this.settleIfTrapped()) {
          try {
            ON = NN.vHN(tN)
          } catch (VN) {
            if (this.stopIfTrapped(VN)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: VN
            }, nN)
          }
          ON || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, nN)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = QN, null;
        const NN = this.host;
        return null !== NN && this.guarded((() => NN.DHN())) ? NN : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var NN;
        const nN = null !== (NN = this.module) && void 0 !== NN ? NN : await this.loadModule();
        if (null === nN) return this.noHostWhy = Vn, null;
        const eN = this.hostOf(nN),
          tN = () => this.guarded((() => eN.DHN()));
        if (tN()) return eN;
        const ON = (0, oN.B)();
        if (null !== ON || (0, oN.b)()) return this.noHostWhy = null !== ON ? `its renderer was lost at home: ${ON.why}` : "it is reloading", null;
        const VN = this.deps.createCanvas();
        VN.width = 1, VN.height = 1;
        const uN = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = QN, null;
        const KN = (0, DN.h)().sampleCount;
        let HN;
        try {
          HN = await (0, YN.x)(nN, "previewRenderer", VN, KN, vN.c, uN)
        } catch (FN) {
          throw FN instanceof GN.e ? this.stopForTrap(FN) : (0, YN.u)(FN) && await this.deps.onRenderFailed("start_failed", FN), FN
        }
        return this.guarded((() => eN.hHN(HN))) ? ((0, oN.q)(performance.now()), this.samples = KN, this.pageCanvas = VN, (0, pN.g)(this.registryOf(nN)), eN) : tN() ? eN : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const NN of this.previews.values())
          if (!NN.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(NN, nN) {
        for (const uN of this.previews.values()) uN.feed();
        if (this.stopped) return;
        this.module.ZuN(this.deps.heldLow());
        const eN = this.deps.now(),
          tN = NN.frame(nN);
        this.costs.push(this.deps.now() - eN), this.costs.length > 120 && this.costs.shift();
        const ON = 0 !== (256 & tN),
          VN = 255 & tN;
        this.lastFrameDrew = 0 !== (512 & tN);
        for (const uN of this.previews.values()) {
          if (this.stopped) return;
          uN.collect(ON)
        }
        if (!this.stopped) {
          if (0 !== (512 & tN) && this.deps.onDrew(), ON) {
            const nN = NN.PHN();
            for (let NN = 0; NN + 1 < nN.length; NN += 2) nN[NN] === XN.H.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(nN[NN], nN[NN + 1])
          }
          if (VN === mN) {
            const nN = NN.CHN(),
              eN = nN[2] === XN.fd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${eN})`), void this.deps.onRenderFailed(eN, void 0, nN[1], nN[2] === XN.fd.RESTORE_LOST)
          }
          if (VN === WN) return this.stop(`renderer error ${NN.oHN()} (detail ${NN.yHN()})`), void this.deps.onFatal(NN.oHN(), NN.yHN());
          if (VN === zN) return this.stop("the page's renderer went with its session"), void console.warn(`${UN} the previews stopped: the page's renderer went with its session`);
          (0, TN.e)(nN), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? QN : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, oN.b)() && null === (0, oN.B)()
      }
      get isTrapped() {
        return null !== this.module && ((0, GN.h)(this.module) || "failed" === (0, BN.t)())
      }
      hostCall(NN, nN) {
        if (this.settleIfTrapped()) return NN;
        try {
          return nN()
        } catch (eN) {
          if (this.stopIfTrapped(eN)) return NN;
          throw eN
        }
      }
      guarded(NN) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return NN()
        } catch (nN) {
          throw this.stopIfTrapped(nN), nN
        }
      }
      registryOf(NN) {
        return {
          AuN: (nN, eN) => {
            this.hostCall(void 0, (() => {
              NN.AuN(nN, eN)
            }))
          },
          eKN: nN => {
            this.hostCall(void 0, (() => {
              NN.eKN(nN)
            }))
          },
          ...void 0 === NN.nKN ? {} : {
            nKN: (nN, eN) => {
              this.hostCall(void 0, (() => {
                var tN;
                null === (tN = NN.nKN) || void 0 === tN || tN.call(NN, nN, eN)
              }))
            }
          },
          ...void 0 === NN.quN ? {} : {
            quN: nN => {
              this.hostCall(void 0, (() => {
                var eN;
                null === (eN = NN.quN) || void 0 === eN || eN.call(NN, nN)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(QN), (0, pN.g)(null)), !0)
      }
      stopIfTrapped(NN) {
        return !(null === this.module || !(0, GN.l)(this.module, NN)) && (this.stopForTrap(NN), !0)
      }
      stopForTrap(NN) {
        this.stop(`their module trapped: ${(0,IN.o)(NN)}`), (0, pN.g)(null), (0, SN.i)("previews", NN)
      }
      stop(NN) {
        this.stopped = !0, this.stopCause ??= NN;
        for (const nN of this.previews.values()) nN.abandon()
      }
      logError(NN, nN) {
        const eN = `${NN}:${nN}`;
        this.loggedErrors.has(eN) || (this.loggedErrors.add(eN), console.warn(`${UN} error ${NN} (detail ${nN})`))
      }
    }
    let Fn = null;

    function fn() {
      return Fn ??= new Hn(function() {
        const NN = (0, ZN.n)(jN.clientSideServerUrls.staticUrl, {
          packUrl: NN => {
            var nN, eN;
            return null !== (nN = null === (eN = sN.h.current) || void 0 === eN ? void 0 : eN.modelUrl(NN)) && void 0 !== nN ? nN : null
          }
        });
        return {
          loadModule: un,
          startModels: async NN => {
            const {
              pageModelPool: nN
            } = await eN.e(56).then((() => eN(58866))), {
              pool: tN
            } = nN(NN);
            return (NN, nN) => tN.build(NN, nN)
          },
          fetchAnimations: async () => KN(await (0, tN.L)(en())),
          playerFile: async () => (await (0, ZN.m)()).PLAYER_FILE,
          onAnimationsFailed: (NN, nN) => {
            HN("previewAnimations", en(), NN, nN)
          },
          provideBuiltInAnimationPack: NN => {
            dN().provide(NN)
          },
          openExtras: oN.y,
          files: NN,
          images: (0, sN.l)((0, JN.n)(NN.url), (() => sN.h.current)),
          pack: sN.h,
          game: cN.c,
          fetchModel: NN => (0, ZN.i)(NN),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: NN => requestAnimationFrame(NN),
          cancelFrame: NN => {
            cancelAnimationFrame(NN)
          },
          onRenderFailed: tn,
          onFatal: (NN, nN) => {
            console.error(`${UN} the previews stopped: renderer error ${NN} (detail ${nN})`)
          },
          onDeviceLost: () => {
            (0, oN.A)() === MN.e.webgpu && ((0, gN.f)((0, BN.K)() ? (0, YN.S)((0, BN.x)()) : null), hN.G.lost())
          },
          onDrew: () => {
            hN.G.drew(), (0, iN.n)()
          },
          frameDue: iN.q,
          heldLow: iN.o
        }
      }()), Fn
    }
    var rn = eN(738),
      dn = eN(40467);
    const Ln = {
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
      Bn = "[bloxd-previews]";

    function jn(NN, nN) {
      const {
        canvas: eN
      } = nN;
      eN.style.width = "100%", eN.style.height = "100%", eN.style.display = "block", NN.appendChild(eN)
    }

    function Tn(NN) {
      const nN = NN.getBoundingClientRect();
      return [nN.width, nN.height]
    }
    const hn = new WeakSet;

    function Rn(NN) {
      const nN = (0, dn.h)(NN),
        eN = null === nN ? -1 : Xn(nN);
      return -1 !== eN ? eN : (hn.has(NN) || (hn.add(NN), console.warn(`${Bn} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Xn(NN) {
      var nN;
      return null !== (nN = Ln[NN]) && void 0 !== nN ? nN : -1
    }
    var Yn = eN(43519),
      gn = eN(41469),
      Jn = eN(46601);
    class wn {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(NN, nN) {
        const eN = void 0 === NN ? null : (0, gn.k)(NN),
          tN = void 0 === nN ? null : (0, gn.g)(nN);
        return eN === this.pet && tN === this.aura || (this.pet = eN, this.aura = tN, this.companions = {
          pet: eN && Zn(eN),
          aura: tN && bn(tN)
        }), this.companions
      }
    }

    function Zn(NN) {
      var nN;
      const eN = Jn.COSMETIC_MODEL_KEYS.get(NN.model);
      if (void 0 === eN) return console.warn(`[bloxd-previews] pet model ${NN.model} isn't a Player attachment model`), null;
      const {
        scale: tN,
        followOffset: ON,
        yawOffset: VN,
        bobAmplitude: uN,
        bobHz: KN,
        clips: HN
      } = NN;
      return {
        model: eN,
        scale: tN,
        offset: ON,
        yawOffset: VN,
        bobAmplitude: uN,
        bobHz: KN,
        flyClip: null !== (nN = null === HN || void 0 === HN ? void 0 : HN.fly) && void 0 !== nN ? nN : null
      }
    }

    function bn(NN) {
      const {
        opts: nN,
        half: eN
      } = (0, Yn.d)(NN);
      return {
        opts: JSON.stringify(nN),
        offset: NN.offset,
        half: eN
      }
    }
    var Gn = eN(5179),
      sn = eN(39880),
      cn = eN(45908),
      yn = eN(5750);
    const Cn = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Mn {
      constructor(NN, nN, eN, tN, ON) {
        this.onDrawn = ON, this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, NN(eN.width, tN[1], tN).then((NN => {
          if (this.closed) return void NN.close();
          jn(nN, NN);
          const {
            style: eN
          } = NN.canvas;
          eN.position = "absolute", eN.top = "0", eN.visibility = "hidden", this.preview = NN, this.apply()
        })).catch((NN => {
          console.error(`${Bn} couldn't open a lineup figure`, NN)
        }))
      }
      isDrawn(NN) {
        return this.loaded && this.given === NN
      }
      update(NN, nN, eN, tN, ON) {
        this.figure = NN, this.shown = nN, this.order = eN, this.span = tN, this.lineup = ON, this.apply()
      }
      close() {
        var NN;
        this.closed = !0, null === (NN = this.preview) || void 0 === NN || NN.close(), this.preview = null
      }
      apply() {
        var NN;
        const {
          preview: nN,
          figure: eN,
          lineup: tN
        } = this;
        if (null === nN || null === eN) return;
        if (this.given !== eN) {
          var ON;
          this.given = eN, this.loaded = !1;
          const NN = null === eN.YG ? 0 : null !== (ON = (0, yn.d)(eN.YG)) && void 0 !== ON ? ON : 0;
          nN.setFigure(function(NN) {
            return JSON.stringify(Object.fromEntries(NN.cosmetics))
          }(eN), NN, Rn(eN.animation), eN.size), nN.untilSettled().then((() => {
            this.given !== eN || this.closed || nN.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
          }))
        }
        const {
          left: VN,
          width: uN
        } = this.span;
        nN.resize(uN, tN[1], tN);
        const {
          style: KN
        } = nN.canvas;
        KN.top = -(null !== (NN = eN.lift) && void 0 !== NN ? NN : 0) * tN[1] + "px", KN.left = `${VN}px`, KN.width = `${uN}px`, KN.zIndex = this.order, KN.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class Dn {
      constructor(NN, nN) {
        this.open = nN, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Tn(NN), this.layer = document.createElement("div");
        const {
          style: eN
        } = this.layer;
        eN.position = "relative", eN.isolation = "isolate", eN.overflow = "hidden", eN.width = "100%", eN.height = "100%", eN.pointerEvents = "none", NN.appendChild(this.layer)
      }
      show(NN) {
        this.view = NN, this.place()
      }
      resize(NN, nN) {
        this.size = [NN, nN], this.place()
      }
      close() {
        for (const NN of this.figures) NN.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: NN,
          shown: nN
        } = this.view;
        for (const tN of this.figures.splice(NN.length)) tN.close();
        const {
          size: eN
        } = this;
        NN.forEach(((tN, ON) => {
          var VN;
          const uN = function(NN, nN, eN, tN) {
            let [ON, VN] = tN;
            const uN = (NN + .5) * ON / nN,
              KN = Math.min(Math.max(ON / nN, 2 * eN * VN), 2 * Math.max(uN, ON - uN));
            return {
              left: uN - KN / 2,
              width: KN
            }
          }(ON, NN.length, function(NN) {
            let {
              animation: nN,
              size: eN
            } = NN;
            const {
              aimed: tN,
              ready: ON
            } = Cn;
            return (Rn(nN) === Ln.gunAimed ? tN : ON) * eN
          }(tN), eN);
          this.figures[ON] ??= new Mn(this.open, this.layer, uN, eN, (() => {
            this.checkDrawn()
          })), this.figures[ON].update(tN, null !== (VN = nN[ON]) && void 0 !== VN && VN, function(NN, nN) {
            return String(Math.round(1e3 * NN) + nN)
          }(tN.size, ON), uN, eN)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: NN
        } = this;
        var nN;
        NN.figures.every(((nN, eN) => !NN.shown[eN] || this.figures[eN].isDrawn(nN))) && this.drawnView !== NN && (this.drawnView = NN, null === (nN = NN.onDrawn) || void 0 === nN || nN.call(NN))
      }
    }
    const pn = new Uint32Array(5);

    function vn(NN) {
      return rn.l.indexOf(NN)
    }
    class In {
      constructor(NN, nN) {
        this.preview = NN, this.showView = nN
      }
      show(NN) {
        this.showView(this.preview, NN)
      }
      resize(NN, nN) {
        this.preview.resize(NN, nN)
      }
      close() {
        this.preview.close()
      }
    }
    class Sn {
      constructor(NN) {
        this.preview = NN, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = pn, this.tunings = new wn, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, Gn.f)(NN), this.dev = {
          canvas: () => NN.canvas,
          captureFrame: nN => (0, cn.e)((() => NN.isClosed ? null : NN.canvas), iN.b, nN),
          isolateHead: () => {
            console.warn(`${Bn} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${Bn} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${Bn} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = NN.untilSettled().then((() => {
          if (NN.isStopped) throw new Error(`${Bn} the previews stopped before the character drew: ${NN.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(NN, nN) {
        this.cosmetics[NN] = nN, this.apply()
      }
      setArmour(NN) {
        NN.length === this.armour.length && NN.every(((NN, nN) => NN === this.armour[nN])) || (this.armour = NN, this.apply())
      }
      setParked(NN) {
        this.preview.setParked(NN)
      }
      setStill(NN) {
        this.preview.setStill(NN)
      }
      setNametag(NN) {
        var nN;
        if (this.nametag = NN, null === (nN = this.stopRasteringNametag) || void 0 === nN || nN.call(this), this.stopRasteringNametag = null, null === NN || void 0 === NN || !NN.name) return void this.preview.setNametag("", "null", "null");
        const eN = () => {
          this.preview.setNametag(NN.name, JSON.stringify(NN.nameColour), JSON.stringify(NN.ranks))
        };
        sn.m.untilLoadedFor(NN.name).then((() => {
          this.nametag !== NN || this.preview.isClosed || (eN(), this.stopRasteringNametag = (0, sn.j)(eN))
        }))
      }
      playEmote(NN) {
        null === NN || NN !== this.emote ? (this.emote = NN, this.apply()) : this.preview.replay()
      }
      untilDrawn(NN) {
        return this.preview.untilSettled()
      }
      setOrbit(NN) {
        let {
          yaw: nN,
          pitch: eN,
          radius: tN
        } = NN;
        const ON = this.preview.orbit;
        null !== ON && this.preview.setOrbit({
          alpha: nN,
          beta: eN,
          radius: null !== tN && void 0 !== tN ? tN : ON.radius
        })
      }
      resetCamera() {}
      resize(NN, nN, eN) {
        this.preview.resize(NN, nN, void 0, eN)
      }
      close() {
        var NN;
        null === (NN = this.stopRasteringNametag) || void 0 === NN || NN.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var NN;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, null === (NN = this.emote) ? -1 : Xn(NN));
        const nN = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        nN !== this.companions && (this.companions = nN, this.preview.setCompanions(nN))
      }
    }

    function kn(NN, nN) {
      let {
        mobType: eN,
        variation: tN,
        animation: ON
      } = nN;
      NN.setMob(vn(eN), null !== tN && void 0 !== tN ? tN : "", 1, Rn(ON))
    }

    function Un(NN, nN) {
      let {
        mobType: eN,
        variation: tN,
        metaInfo: ON,
        tamed: VN
      } = nN;
      NN.setPet(vn(eN), tN, ON, VN)
    }
    const Qn = {
      player: aN,
      store: PN,
      showcase: EN
    };
    class xn {
      constructor(NN) {
        this.page = NN, this.client = "wasm"
      }
      async openMob(NN) {
        return new In(await this.open(NN, xN), kn)
      }
      async openPet(NN) {
        return new In(await this.open(NN, xN), Un)
      }
      openMobLineup(NN) {
        return new Dn(NN, ((NN, nN, eN) => this.page.openPreview(xN, NN, nN, eN)))
      }
      async openCharacter(NN, nN) {
        return new Sn(await this.open(NN, Qn[nN]))
      }
      async open(NN, nN) {
        const [eN, tN] = Tn(NN), ON = await this.page.openPreview(nN, eN, tN);
        return jn(NN, ON), ON
      }
    }
  },
  57373: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  57381: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);