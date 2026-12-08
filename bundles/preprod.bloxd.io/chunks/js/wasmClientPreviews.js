export const id = 81;
export const ids = [81];
export const modules = {
  43232: (PP, JP, RP) => {
    function AP(PP) {
      return void 0 === PP ? void 0 : [PP[0], PP[1], PP[2]]
    }

    function fP(PP) {
      const JP = PP.particles;
      return {
        opts: {
          texture: JP.texture,
          capacity: JP.capacity,
          minLifeTime: JP.minLifeTime,
          maxLifeTime: JP.maxLifeTime,
          minSize: JP.minSize,
          maxSize: JP.maxSize,
          minEmitPower: JP.minEmitPower,
          maxEmitPower: JP.maxEmitPower,
          emitRate: JP.emitRate,
          gravity: AP(JP.gravity),
          dir1: AP(JP.dir1),
          dir2: AP(JP.dir2),
          colorGradients: JP.colorGradients,
          blendMode: JP.blendMode
        },
        half: [JP.width / 2, JP.height / 2, JP.depth / 2]
      }
    }
    RP.d(JP, {
      e: () => fP
    })
  },
  41167: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      f: () => wP,
      h: () => lP,
      l: () => SP
    });
    var AP = RP(151);
    const fP = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      sP = "PetRoot";
    let SP = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      GP = fP;
    new Map, new Map, new Map;

    function lP(PP) {
      var JP;
      return null !== (JP = (0, AP.b)(SP, PP)) && void 0 !== JP ? JP : null
    }

    function wP(PP) {
      var JP;
      return null !== (JP = (0, AP.b)(GP, PP)) && void 0 !== JP ? JP : null
    }
  },
  42643: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      e: () => sP
    });
    const AP = new WeakMap;

    function fP(PP, JP) {
      return AP.set(PP, JP), PP
    }

    function sP(PP) {
      var JP;
      return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
    }
  },
  45705: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      return new Promise((AP => {
        const fP = setTimeout((() => {
            sP(), AP(null)
          }), RP),
          sP = JP((() => {
            clearTimeout(fP);
            const JP = PP();
            AP(null === JP ? null : function(PP) {
              if (0 === PP.width || 0 === PP.height) return null;
              const JP = document.createElement("canvas");
              JP.width = PP.width, JP.height = PP.height;
              const RP = JP.getContext("2d");
              return RP ? (RP.drawImage(PP, 0, 0), JP) : null
            }(JP))
          }))
      }))
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  39479: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      f: () => sP
    });
    const AP = 4e5,
      fP = 2;

    function sP(PP, JP, RP) {
      let [sP, SP] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [PP, JP], GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP, lP = Math.min(Number.isFinite(RP) && RP > 0 ? RP : 1, fP);
      const wP = Math.max(0, sP, PP) * Math.max(0, SP, JP) * lP * lP;
      return wP > GP && (lP *= Math.sqrt(GP / wP)), [Math.max(1, Math.floor(Math.max(0, PP) * lP)), Math.max(1, Math.floor(Math.max(0, JP) * lP))]
    }
  },
  57179: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      WasmPreviewHost: () => dJ,
      pageBuiltInAnimationPack: () => jP,
      pagePreviews: () => IJ,
      previewModule: () => JJ
    });
    var AP = RP(3042),
      fP = RP(770);
    const sP = "[bloxd-wasm-client]";

    function SP(PP) {
      const JP = {
        wasm: "unknown",
        client: String(fP.c)
      };
      try {
        var RP;
        JP.wasm = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.bg()) && void 0 !== RP ? RP : JP.wasm
      } catch {}
      return JP
    }
    async function GP(PP) {
      if (PP.length < 2 || 31 !== PP[0] || 139 !== PP[1]) return PP;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: JP
        } = await Promise.resolve().then((() => RP(5066)));
        return JP(PP)
      }
      const JP = new Blob([PP]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(JP).arrayBuffer())
    }

    function lP(PP, JP, AP, fP) {
      Promise.resolve().then((() => RP(39731))).then((RP => {
        let {
          reportDataLoadFailure: sP
        } = RP;
        sP(PP, JP, AP, fP)
      }), (JP => {
        console.warn(`${sP} ${PP} didn't load, and the report couldn't be sent`, AP.error, JP)
      }))
    }
    const wP = [3e4, 12e4, 3e5];
    class IP {
      constructor(PP) {
        this.deps = PP, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((PP => {
          this.resolveSet = PP
        }))
      }
      provide(PP) {
        return this.loading ??= this.load(PP), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(PP) {
        const JP = SP(PP),
          RP = await async function(PP, JP) {
            let RP;
            try {
              RP = await PP()
            } catch (AP) {
              return {
                stage: "fetch",
                error: AP
              }
            }
            try {
              return JP(RP) ? null : {
                stage: "decode",
                error: null
              }
            } catch (AP) {
              return {
                stage: "decode",
                error: AP
              }
            }
          }((() => this.deps.fetch()), (JP => {
            const RP = PP.pGP(JP);
            return RP && this.resolveSet(JP), RP
          }));
        if (null !== RP) {
          if ("fetch" === RP.stage) {
            this.loading = null;
            const JP = wP[this.retries++];
            void 0 !== JP && this.deps.later((() => {
              this.provide(PP)
            }), JP)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(RP, JP))
        }
      }
    }
    let gP = null;

    function jP() {
      return gP ??= new IP({
        fetch: async () => GP(await (0, AP.G)(vP(), {
          priority: "low"
        })),
        onFailed: (PP, JP) => {
          lP("builtInAnimations", vP(), PP, JP)
        },
        later: (PP, JP) => {
          setTimeout(PP, JP)
        }
      }), gP
    }

    function vP() {
      return RP(57181)
    }
    var yP = RP(3038),
      zP = RP(1453),
      pP = RP(1031),
      xP = RP(1029),
      LP = RP(1054),
      HP = RP(6846),
      ZP = RP(39660),
      nP = RP(39689),
      DP = RP(45309),
      TP = (RP(39753), RP(39476)),
      hP = RP(39820),
      aP = RP(39822),
      YP = RP(39826),
      iP = RP(39675),
      WP = RP(45331),
      mP = RP(45335),
      OP = RP(39651),
      rP = RP(45222),
      XP = RP(45242),
      oP = RP(39846),
      NP = RP(45251),
      cP = RP(45323),
      FP = RP(39524),
      kP = RP(39415),
      qP = RP(3030),
      eP = RP(39479);
    const dP = "[bloxd-previews]",
      KP = "their module trapped elsewhere",
      BP = "it has no renderer build",
      QP = 0,
      CP = 1,
      MP = 2,
      UP = 3,
      tP = 1,
      bP = 2,
      VP = 3,
      EP = 0,
      uP = 1,
      PJ = 2;

    function JJ(PP) {
      const JP = PP,
        RP = (0, ZP.P)(PP),
        AP = (0, ZP.j)(PP);
      return null !== RP && null !== AP && "function" === typeof JP.GGP && "function" === typeof JP.IGP && "function" === typeof JP.yGP && "function" === typeof JP.NSP ? JP : null
    }

    function RJ() {
      return RP(57189)
    }
    async function AJ(PP, JP, AP) {
      var fP;
      let sP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === PP && (0, OP.z)();
      const GP = await (0, OP.Q)();
      if (null === GP || (0, ZP.l)(GP) || (0, OP.d)()) return;
      const lP = "webgpu" === GP.backend;
      if (!lP && "lost" !== PP) return;
      const wP = lP && (0, xP.p)(GP.adapter, null !== AP && void 0 !== AP ? AP : null, "lost" === PP, sP),
        IP = null !== (fP = "lost" === PP ? (0, nP.i)((0, yP.T)() ? (0, ZP.P)((0, yP.D)()) : null) : void 0) && void 0 !== fP ? fP : JP,
        gP = lP ? (0, ZP.$)(PP, void 0, (0, nP.d)(IP)) : (0, LP.n)() ? null : LP.g;
      if (null === gP) {
        (0, OP.q)();
        try {
          await async function(PP, JP, AP, fP, sP) {
            let {
              restoreLost: GP,
              adapterRemembered: lP
            } = sP;
            const wP = (0, yP.T)(),
              {
                flushCrashReports: IP,
                reportRenderReload: gP
              } = await Promise.resolve().then((() => RP(39731)));
            gP(PP.backend, fP, SP(wP ? (0, yP.D)() : null), {
              from: "home",
              cause: JP,
              restoreLost: GP,
              adapterRemembered: lP,
              ...fJ(PP, JP, AP)
            }), await IP(XP.b)
          }(GP, PP, IP, null !== AP && void 0 !== AP ? AP : "start_failed" === PP ? 0 : 1, {
            restoreLost: sP,
            adapterRemembered: wP
          })
        } catch (vP) {
          console.warn(`${dP} ${GP.backend} failed at home (${PP}), and its report couldn't be sent`, vP)
        }(0, XP.h)()
      } else {
        var jP;
        const JP = fJ(GP, PP, IP),
          AP = `${lP?"WebGPU":"WebGL"} failed at home (${PP}${void 0===JP.error?"":`: ${JP.error instanceof Error?JP.error.message:(0,kP.j)(JP.error)}`}) and ${gP}`;
        console.warn(`${dP} ${AP}: the previews stop`, null !== (jP = JP.error) && void 0 !== jP ? jP : ""), (0, OP.t)({
          why: AP,
          webgpu: lP
        });
        try {
          const {
            countRenderLost: AP
          } = await Promise.resolve().then((() => RP(39731)));
          AP(PP, JP.error, JP.context)
        } catch (zP) {
          console.warn(`${dP} ${GP.backend} failed at home (${PP}), and its count couldn't be sent`, zP)
        }
      }
    }

    function fJ(PP, JP, RP) {
      let {
        adapter: AP
      } = PP;
      return {
        error: RP,
        context: {
          adapter: AP,
          boundAtMs: "start_failed" === JP ? null : (0, OP.L)(),
          indirectHangs: (0, OP.B)(),
          restoresSkipped: (0, OP.O)()
        }
      }
    }
    let sJ = BP;
    async function SJ(PP) {
      if (!(0, yP.T)()) {
        await (null === PP || void 0 === PP ? void 0 : PP("renderer pick", {
          longStep: !0
        }));
        const JP = await (0, OP.Q)();
        if (null === JP) return sJ = BP, null;
        if ((0, ZP.l)(JP)) return sJ = function(PP) {
          return (0, ZP.n)(PP) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${PP.missing.join(", ")}`
        }(JP), null;
        const RP = await JP.load();
        if (await (null === PP || void 0 === PP ? void 0 : PP("renderer instantiation", {
            longStep: !0
          })), await (0, rP.e)(RP), !(0, yP.T)()) return sJ = `its ${JP.backend} renderer build didn't load`, null
      }
      const JP = JJ((0, yP.D)());
      return null === JP && (sJ = "its module has no previews"), JP
    }
    class GJ {
      constructor(PP, JP, RP, AP, fP, sP) {
        this.page = PP, this.host = JP, this.id = RP, this.canvas = AP, this.size = fP, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const SP = {
            ...sP.images,
            glbUrl: PP => {
              var JP;
              return null !== (JP = this.models.drawnUrl(PP)) && void 0 !== JP ? JP : sP.images.glbUrl(PP)
            }
          },
          GP = JP => PP.modelFile(JP);
        this.images = new DP.g(SP, (PP => {
          console.warn(`${dP} image ${PP.key.kind}:${PP.key.index}:${PP.key.word} failed`, PP.error)
        }), {
          fetchFile: GP,
          fetchImage: JP => PP.imageFile(JP)
        }), PP.startModels(), this.models = new hP.k(sP.files, ((JP, RP) => PP.buildModel(JP, RP)), (PP => {
          console.warn(`${dP} model file ${PP.file} (${PP.url}) failed`, PP.error)
        }), {
          fetchFile: GP,
          onWritten: (PP, JP) => {
            this.images.glbWritten(PP, JP)
          },
          onTaken: (PP, JP) => {
            this.images.glbTaken(PP, JP)
          }
        }), this.write = (PP, JP, RP) => {
          if (this.closed) return !0;
          if (PP === hP.d) {
            const PP = new DataView(RP.buffer, RP.byteOffset, YP.e),
              AP = PP.getUint32(0, !0),
              fP = PP.getUint32(YP.i, !0),
              sP = this.page.hostCall(PJ, (() => this.host.swP(this.id, AP, JP, RP.subarray(YP.e))));
            return this.outcomes.push([fP, sP]), !0
          }
          return PP === DP.e && (this.page.hostCall(void 0, (() => {
            this.host.GwP(this.id, RP)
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
      resize(PP, JP, RP, AP) {
        if (this.closed) return;
        const [fP, sP] = (0, eP.f)(PP, JP, this.page.dpr(), RP, AP);
        fP === this.size[0] && sP === this.size[1] || (this.size = [fP, sP], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, fP, sP)
        })), this.changed())
      }
      setMob(PP, JP, RP, AP) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.ywP(this.id, PP, JP, RP, AP))))
      }
      setPet(PP, JP, RP, AP) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.xwP(this.id, PP, JP, RP, AP))))
      }
      setPlayer(PP, JP, RP) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.IwP(this.id, PP, JP, RP))))
      }
      setCompanions(PP) {
        var JP;
        let {
          pet: RP,
          aura: AP
        } = PP;
        if (this.closed) return;
        const fP = null !== (JP = null === RP || void 0 === RP ? void 0 : RP.model) && void 0 !== JP ? JP : -1,
          sP = new Float64Array(RP ? [RP.scale, ...RP.offset, RP.yawOffset, RP.bobAmplitude, RP.bobHz] : []),
          SP = new Float64Array(AP ? [...AP.offset, ...AP.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var PP, JP;
          this.host.wwP(this.id, fP, sP, null !== (PP = null === RP || void 0 === RP ? void 0 : RP.flyClip) && void 0 !== PP ? PP : "", null !== (JP = null === AP || void 0 === AP ? void 0 : AP.opts) && void 0 !== JP ? JP : "", SP)
        }))
      }
      setNametag(PP, JP, RP) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.zwP(this.id, PP, JP, RP)
        })))
      }
      setFigure(PP, JP, RP, AP) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.gwP(this.id, PP, JP, RP, AP))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const PP = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === PP || PP.length < 3 ? null : {
          alpha: PP[0],
          beta: PP[1],
          radius: PP[2]
        }
      }
      setOrbit(PP) {
        let {
          alpha: JP,
          beta: RP,
          radius: AP
        } = PP;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.pwP(this.id, JP, RP, AP)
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
      setParked(PP) {
        this.closed || PP === this.parked || (this.parked = PP, PP ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(PP) {
        this.closed || PP === this.still || (this.still = PP, PP || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((PP => {
          this.settled.push(PP)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, WP.h)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, TP.l)(), this.page.wake()
      }
      endRestage() {
        var PP;
        this.restaging = !1, null === (PP = this.restageHold) || void 0 === PP || PP.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [PP, JP] of this.outcomes) {
          const RP = JP === EP ? [] : [JP === uP ? PP : (PP | hP.g) >>> 0];
          this.models.taken(PP, RP)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(PP) {
        let JP = !1;
        if (PP) {
          const PP = this.host.ZwP(this.id);
          for (const JP of PP) this.models.request(JP);
          const RP = this.host.HwP(this.id);
          RP.length > 0 && this.images.onEvent(RP), JP = PP.length > 0 || RP.length > 0
        }
        this.changedSinceFrame = !1;
        const RP = JP || this.loading;
        this.quiet = RP ? 0 : this.quiet + 1, RP ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(PP) {
        this.page.hostCall(void 0, (() => {
          const JP = this.host.close(this.id);
          JP.length > 0 && this.images.onEvent(JP), this.page.isTrapped || PP.yGP(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const PP = this.settled;
        this.settled = [];
        for (const JP of PP) JP()
      }
    }
    class lJ {
      constructor(PP) {
        this.deps = PP, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = BP, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: PP => {
            this.modelsFailed(PP)
          },
          onWorkerLost: PP => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${dP} a model worker was lost: ${PP}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.xy = {
          setShaderPack: (PP, JP, RP, AP, fP) => (this.shaderPackArgs = [PP, JP, RP, AP, fP], this.handOverShaderPack(), !0)
        }, this.frame = PP => {
          this.frameId = null;
          const JP = this.host;
          if (!(null === JP || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(PP)) try {
              this.drawFrame(JP, PP)
            } catch (RP) {
              if (!this.stopIfTrapped(RP) && (this.stop(`their frame threw: ${(0,kP.j)(RP)}`), (0, ZP.p)(RP))) return void this.deps.onRenderFailed("frames_refused", RP);
              console.warn(`${dP} the previews stopped: their frame threw`, RP)
            } else this.startFrames()
        }, PP.pack.onChange((() => {
          this.packChanged()
        })), PP.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const PP of this.previews.values()) PP.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const PP of this.previews.values()) PP.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var PP, JP;
        return null !== (PP = null === (JP = this.host) || void 0 === JP ? void 0 : JP.attached()) && void 0 !== PP && PP
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((PP, JP) => PP + JP), 0) / this.costs.length
      }
      async bindSession(PP, JP, RP) {
        const AP = this.binding,
          fP = this.sessionEnds;
        try {
          const sP = this.hostOf(PP);
          if (!sP.SwP()) {
            const JP = (0, NP.g)().sampleCount,
              SP = await RP(JP);
            if (this.sessionEnds !== fP) return this.keepRendererOfEndedSession(PP, sP, SP, JP, AP), JP;
            if (!sP.qlP(SP)) throw new Error("the page has a renderer already");
            (0, OP.x)(performance.now()), this.samples = JP, (0, cP.g)((0, ZP.j)(PP))
          }
          if (!sP.attach(JP)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === AP && this.endBinding()
        }
      }
      keepRendererOfEndedSession(PP, JP, RP, AP, fP) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== fP) try {
          RP.free()
        } catch (sP) {
          console.warn(`${dP} an ended session's renderer didn't free`, sP)
        } else JP.qlP(RP) && ((0, OP.x)(performance.now()), this.samples = AP, (0, cP.g)(this.registryOf(PP)))
      }
      async beginSession() {
        var PP;
        let JP = () => {};
        const RP = new Promise((PP => {
          JP = PP
        }));
        this.binding = {
          done: RP,
          release: JP
        }, await (null === (PP = this.opening) || void 0 === PP ? void 0 : PP.catch((() => null)));
        const AP = this.pageCanvas;
        return this.pageCanvas = null, AP
      }
      endSession(PP) {
        var JP, RP;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = PP, this.endBinding(), PP) {
          try {
            var AP;
            null === (AP = this.host) || void 0 === AP || AP.detach()
          } catch (fP) {
            return void console.warn(`${dP} the session's core kept the page's renderer`, fP)
          }!0 === (null === (JP = this.host) || void 0 === JP ? void 0 : JP.attached()) && console.warn(`${dP} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (RP = this.host) || void 0 === RP ? void 0 : RP.SwP()) && (0, cP.g)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var PP;
        null === (PP = this.binding) || void 0 === PP || PP.release(), this.binding = null
      }
      async openPreview(PP, JP, RP, AP) {
        const fP = await this.renderingHost(),
          sP = this.module;
        if (null === fP || null === sP) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(fP), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(sP)
        }));
        const SP = this.nextId++,
          GP = this.deps.createCanvas(),
          [lP, wP] = (0, eP.f)(JP, RP, this.deps.dpr(), AP);
        GP.width = lP, GP.height = wP;
        if (!this.guarded((() => (sP.IGP(SP, GP), fP.open(SP, lP, wP, PP))))) throw this.hostCall(void 0, (() => {
          sP.yGP(SP)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const IP = new GJ(this, fP, SP, GP, [lP, wP], this.deps);
        return this.previews.set(SP, IP), this.startFrames(), IP
      }
      prefetch(PP) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(PP) : Promise.resolve(this.module)).then((async JP => {
          null !== JP && (await (null === PP || void 0 === PP ? void 0 : PP("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(PP) {
        return this.prefetchedOr(PP, this.deps.fetchModel)
      }
      imageFile(PP) {
        return this.prefetchedOr(PP, AP.G)
      }
      prefetchedOr(PP, JP) {
        const RP = this.prefetchedFiles.get(PP);
        return void 0 === RP ? JP(PP) : RP.catch((() => JP(PP)))
      }
      async prefetchPlayerFiles() {
        const PP = this.deps.playerFile().then((PP => this.deps.files.url(PP))),
          JP = await Promise.all([PP, this.deps.images.lifeformAtlasUrl(WP.c)]).catch((() => null));
        if (null === JP) return;
        const [RP, AP] = JP, fP = (PP, JP) => {
          if (null === PP) return;
          const RP = JP(PP);
          this.prefetchedFiles.set(PP, RP), RP.catch((() => {
            this.prefetchedFiles.delete(PP)
          }))
        };
        fP(RP, (PP => this.modelFile(PP))), fP(AP, (PP => this.imageFile(PP)))
      }
      loadModule(PP) {
        return this.moduleLoad ??= this.deps.loadModule(PP).then((PP => (null === PP && (this.moduleLoad = null), PP)), (PP => {
          throw this.moduleLoad = null, PP
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((PP => {
          throw this.animationTable = null, PP
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((PP => (this.modelsFailed(PP), () => new Promise((() => {})))))
      }
      buildModel(PP, JP) {
        return this.startModels(), this.models.then((RP => RP(PP, JP))).then((PP => this.unavailable ? new Promise((() => {})) : PP))
      }
      restartModelsIfFailed() {
        const PP = [...this.previews.values()].some((PP => !PP.idleParked));
        !this.unavailable || this.modelsRestarted || PP || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(PP) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${dP} the model workers didn't start: models won't draw in the previews`, PP))
      }
      called(PP) {
        return 0 !== PP && this.logError(PP, 0), PP
      }
      closePreview(PP) {
        this.previews.delete(PP.id), null !== this.module && PP.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(PP) {
        if (null !== this.module && this.module !== PP) throw new Error("a second renderer module on one page");
        return this.module = PP, null === this.host && (this.host = this.guarded((() => new PP.GGP)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: PP
        } = this;
        null !== PP && this.outsideCall("the game's start or end", (() => {
          PP.vwP(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: PP,
          shaderPackArgs: JP
        } = this;
        null !== PP && null !== JP && (this.outsideCall("the shader pack's hand-over", (() => {
          PP.elP(...JP) || console.warn(`${dP} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(PP, JP) {
        try {
          this.hostCall(void 0, JP)
        } catch (RP) {
          this.stop(`${PP} threw: ${(0,kP.j)(RP)}`), console.warn(`${dP} the previews stopped: ${PP} threw`, RP)
        }
      }
      async loadAnimations(PP) {
        const JP = SP(null),
          RP = this.module;
        try {
          JP.wasm = null === RP ? JP.wasm : this.hostCall(JP.wasm, (() => RP.bg()))
        } catch {}
        let AP, fP;
        try {
          AP = await this.fetchAnimationTable()
        } catch (sP) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: sP
          }, JP)
        }
        if (!this.settleIfTrapped()) {
          try {
            fP = PP.lwP(AP)
          } catch (sP) {
            if (this.stopIfTrapped(sP)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: sP
            }, JP)
          }
          fP || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, JP)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = KP, null;
        const PP = this.host;
        return null !== PP && this.guarded((() => PP.SwP())) ? PP : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var PP;
        const JP = null !== (PP = this.module) && void 0 !== PP ? PP : await this.loadModule();
        if (null === JP) return this.noHostWhy = sJ, null;
        const RP = this.hostOf(JP),
          AP = () => this.guarded((() => RP.SwP()));
        if (AP()) return RP;
        const fP = (0, OP.H)();
        if (null !== fP || (0, OP.d)()) return this.noHostWhy = null !== fP ? `its renderer was lost at home: ${fP.why}` : "it is reloading", null;
        const sP = this.deps.createCanvas();
        sP.width = 1, sP.height = 1;
        const SP = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = KP, null;
        const GP = (0, NP.g)().sampleCount;
        let lP;
        try {
          lP = await (0, ZP.t)(JP, "previewRenderer", sP, GP, FP.d, SP)
        } catch (wP) {
          throw wP instanceof iP.d ? this.stopForTrap(wP) : (0, ZP.q)(wP) && await this.deps.onRenderFailed("start_failed", wP), wP
        }
        return this.guarded((() => RP.qlP(lP))) ? ((0, OP.x)(performance.now()), this.samples = GP, this.pageCanvas = sP, (0, cP.g)(this.registryOf(JP)), RP) : AP() ? RP : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const PP of this.previews.values())
          if (!PP.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(PP, JP) {
        for (const SP of this.previews.values()) SP.feed();
        if (this.stopped) return;
        this.module.NSP(this.deps.heldLow());
        const RP = this.deps.now(),
          AP = PP.frame(JP);
        this.costs.push(this.deps.now() - RP), this.costs.length > 120 && this.costs.shift();
        const fP = 0 !== (256 & AP),
          sP = 255 & AP;
        this.lastFrameDrew = 0 !== (512 & AP);
        for (const SP of this.previews.values()) {
          if (this.stopped) return;
          SP.collect(fP)
        }
        if (!this.stopped) {
          if (0 !== (512 & AP) && this.deps.onDrew(), fP) {
            const JP = PP.LwP();
            for (let PP = 0; PP + 1 < JP.length; PP += 2) JP[PP] === HP.B.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(JP[PP], JP[PP + 1])
          }
          if (sP === tP) {
            const JP = PP.fwP(),
              RP = JP[2] === HP.Vc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${RP})`), void this.deps.onRenderFailed(RP, void 0, JP[1], JP[2] === HP.Vc.RESTORE_LOST)
          }
          if (sP === bP) return this.stop(`renderer error ${PP.PwP()} (detail ${PP.JwP()})`), void this.deps.onFatal(PP.PwP(), PP.JwP());
          if (sP === VP) return this.stop("the page's renderer went with its session"), void console.warn(`${dP} the previews stopped: the page's renderer went with its session`);
          (0, pP.c)(JP), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? KP : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, OP.d)() && null === (0, OP.H)()
      }
      get isTrapped() {
        return null !== this.module && ((0, iP.i)(this.module) || "failed" === (0, yP.B)())
      }
      hostCall(PP, JP) {
        if (this.settleIfTrapped()) return PP;
        try {
          return JP()
        } catch (RP) {
          if (this.stopIfTrapped(RP)) return PP;
          throw RP
        }
      }
      guarded(PP) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return PP()
        } catch (JP) {
          throw this.stopIfTrapped(JP), JP
        }
      }
      registryOf(PP) {
        return {
          wGP: (JP, RP) => {
            this.hostCall(void 0, (() => {
              PP.wGP(JP, RP)
            }))
          },
          vGP: JP => {
            this.hostCall(void 0, (() => {
              PP.vGP(JP)
            }))
          },
          ...void 0 === PP.gGP ? {} : {
            gGP: (JP, RP) => {
              this.hostCall(void 0, (() => {
                var AP;
                null === (AP = PP.gGP) || void 0 === AP || AP.call(PP, JP, RP)
              }))
            }
          },
          ...void 0 === PP.lGP ? {} : {
            lGP: JP => {
              this.hostCall(void 0, (() => {
                var RP;
                null === (RP = PP.lGP) || void 0 === RP || RP.call(PP, JP)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(KP), (0, cP.g)(null)), !0)
      }
      stopIfTrapped(PP) {
        return !(null === this.module || !(0, iP.j)(this.module, PP)) && (this.stopForTrap(PP), !0)
      }
      stopForTrap(PP) {
        this.stop(`their module trapped: ${(0,kP.j)(PP)}`), (0, cP.g)(null), (0, qP.g)("previews", PP)
      }
      stop(PP) {
        this.stopped = !0, this.stopCause ??= PP;
        for (const JP of this.previews.values()) JP.abandon()
      }
      logError(PP, JP) {
        const RP = `${PP}:${JP}`;
        this.loggedErrors.has(RP) || (this.loggedErrors.add(RP), console.warn(`${dP} error ${PP} (detail ${JP})`))
      }
    }
    let wJ = null;

    function IJ() {
      return wJ ??= new lJ(function() {
        const PP = (0, aP.r)(zP.clientSideServerUrls.staticUrl, {
          packUrl: PP => {
            var JP, RP;
            return null !== (JP = null === (RP = WP.d.current) || void 0 === RP ? void 0 : RP.modelUrl(PP)) && void 0 !== JP ? JP : null
          }
        });
        return {
          loadModule: SJ,
          startModels: async PP => {
            const {
              pageModelPool: JP
            } = await RP.e(56).then((() => RP(58670))), {
              pool: AP
            } = JP(PP);
            return (PP, JP) => AP.build(PP, JP)
          },
          fetchAnimations: async () => GP(await (0, AP.G)(RJ())),
          playerFile: async () => (await (0, aP.n)()).PLAYER_FILE,
          onAnimationsFailed: (PP, JP) => {
            lP("previewAnimations", RJ(), PP, JP)
          },
          provideBuiltInAnimationPack: PP => {
            jP().provide(PP)
          },
          openExtras: OP.F,
          files: PP,
          images: (0, WP.k)((0, DP.r)(PP.url), (() => WP.d.current)),
          pack: WP.d,
          game: mP.e,
          fetchModel: PP => (0, aP.i)(PP),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: PP => requestAnimationFrame(PP),
          cancelFrame: PP => {
            cancelAnimationFrame(PP)
          },
          onRenderFailed: AJ,
          onFatal: (PP, JP) => {
            console.error(`${dP} the previews stopped: renderer error ${PP} (detail ${JP})`)
          },
          onDeviceLost: () => {
            (0, OP.G)() === oP.d.webgpu && ((0, nP.f)((0, yP.T)() ? (0, ZP.P)((0, yP.D)()) : null), xP.D.lost())
          },
          onDrew: () => {
            xP.D.drew(), (0, TP.o)()
          },
          frameDue: TP.q,
          heldLow: TP.p
        }
      }()), wJ
    }
    var gJ = RP(759),
      jJ = RP(42643),
      vJ = RP(5441);
    const yJ = {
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
    var zJ = RP(43232),
      pJ = RP(41167),
      xJ = RP(46403);
    class LJ {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(PP, JP) {
        const RP = void 0 === PP ? null : (0, pJ.h)(PP),
          AP = void 0 === JP ? null : (0, pJ.f)(JP);
        return RP === this.pet && AP === this.aura || (this.pet = RP, this.aura = AP, this.companions = {
          pet: RP && HJ(RP),
          aura: AP && ZJ(AP)
        }), this.companions
      }
    }

    function HJ(PP) {
      var JP;
      const RP = xJ.COSMETIC_MODEL_KEYS.get(PP.model);
      if (void 0 === RP) return console.warn(`[bloxd-previews] pet model ${PP.model} isn't a Player attachment model`), null;
      const {
        scale: AP,
        followOffset: fP,
        yawOffset: sP,
        bobAmplitude: SP,
        bobHz: GP,
        clips: lP
      } = PP;
      return {
        model: RP,
        scale: AP,
        offset: fP,
        yawOffset: sP,
        bobAmplitude: SP,
        bobHz: GP,
        flyClip: null !== (JP = null === lP || void 0 === lP ? void 0 : lP.fly) && void 0 !== JP ? JP : null
      }
    }

    function ZJ(PP) {
      const {
        opts: JP,
        half: RP
      } = (0, zJ.e)(PP);
      return {
        opts: JSON.stringify(JP),
        offset: PP.offset,
        half: RP
      }
    }
    var nJ = RP(4882),
      DJ = RP(39608),
      TJ = RP(45705);
    const hJ = "[bloxd-previews]",
      aJ = new Uint32Array(5);

    function YJ(PP) {
      return gJ.f.indexOf(PP)
    }
    const iJ = new WeakSet;

    function WJ(PP) {
      const JP = (0, jJ.e)(PP),
        RP = null === JP ? -1 : mJ(JP);
      return -1 !== RP ? RP : (iJ.has(PP) || (iJ.add(PP), console.warn(`${hJ} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function mJ(PP) {
      var JP;
      return null !== (JP = yJ[PP]) && void 0 !== JP ? JP : -1
    }

    function OJ(PP, JP) {
      const {
        canvas: RP
      } = JP;
      RP.style.width = "100%", RP.style.height = "100%", RP.style.display = "block", PP.appendChild(RP)
    }

    function rJ(PP) {
      const JP = PP.getBoundingClientRect();
      return [JP.width, JP.height]
    }
    class XJ {
      constructor(PP, JP) {
        this.preview = PP, this.showView = JP
      }
      show(PP) {
        this.showView(this.preview, PP)
      }
      resize(PP, JP) {
        this.preview.resize(PP, JP)
      }
      close() {
        this.preview.close()
      }
    }
    class oJ {
      constructor(PP) {
        this.preview = PP, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = aJ, this.tunings = new LJ, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, nJ.e)(PP), this.dev = {
          canvas: () => PP.canvas,
          captureFrame: JP => (0, TJ.b)((() => PP.isClosed ? null : PP.canvas), TP.e, JP),
          isolateHead: () => {
            console.warn(`${hJ} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${hJ} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${hJ} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = PP.untilSettled().then((() => {
          if (PP.isStopped) throw new Error(`${hJ} the previews stopped before the character drew: ${PP.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(PP, JP) {
        this.cosmetics[PP] = JP, this.apply()
      }
      setArmour(PP) {
        PP.length === this.armour.length && PP.every(((PP, JP) => PP === this.armour[JP])) || (this.armour = PP, this.apply())
      }
      setParked(PP) {
        this.preview.setParked(PP)
      }
      setStill(PP) {
        this.preview.setStill(PP)
      }
      setNametag(PP) {
        var JP;
        if (this.nametag = PP, null === (JP = this.stopRasteringNametag) || void 0 === JP || JP.call(this), this.stopRasteringNametag = null, null === PP || void 0 === PP || !PP.name) return void this.preview.setNametag("", "null", "null");
        const RP = () => {
          this.preview.setNametag(PP.name, JSON.stringify(PP.nameColour), JSON.stringify(PP.ranks))
        };
        DJ.l.untilLoadedFor(PP.name).then((() => {
          this.nametag !== PP || this.preview.isClosed || (RP(), this.stopRasteringNametag = (0, DJ.h)(RP))
        }))
      }
      playEmote(PP) {
        null === PP || PP !== this.emote ? (this.emote = PP, this.apply()) : this.preview.replay()
      }
      untilDrawn(PP) {
        return this.preview.untilSettled()
      }
      setOrbit(PP) {
        let {
          yaw: JP,
          pitch: RP,
          radius: AP
        } = PP;
        const fP = this.preview.orbit;
        null !== fP && this.preview.setOrbit({
          alpha: JP,
          beta: RP,
          radius: null !== AP && void 0 !== AP ? AP : fP.radius
        })
      }
      resetCamera() {}
      resize(PP, JP, RP) {
        this.preview.resize(PP, JP, void 0, RP)
      }
      close() {
        var PP;
        null === (PP = this.stopRasteringNametag) || void 0 === PP || PP.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var PP;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, null === (PP = this.emote) ? -1 : mJ(PP));
        const JP = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        JP !== this.companions && (this.companions = JP, this.preview.setCompanions(JP))
      }
    }

    function NJ(PP, JP) {
      let {
        mobType: RP,
        variation: AP,
        animation: fP
      } = JP;
      PP.setMob(YJ(RP), null !== AP && void 0 !== AP ? AP : "", 1, WJ(fP))
    }

    function cJ(PP, JP) {
      let {
        mobType: RP,
        variation: AP,
        metaInfo: fP,
        tamed: sP
      } = JP;
      PP.setPet(YJ(RP), AP, fP, sP)
    }
    const FJ = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class kJ {
      constructor(PP, JP, RP, AP) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, PP(RP.width, AP[1], AP).then((PP => {
          if (this.closed) return void PP.close();
          const {
            style: RP
          } = PP.canvas;
          RP.position = "absolute", RP.top = "0", RP.visibility = "hidden", OJ(JP, PP), this.preview = PP, this.apply()
        })).catch((PP => {
          console.error(`${hJ} couldn't open a lineup figure`, PP)
        }))
      }
      update(PP, JP, RP, AP, fP) {
        this.figure = PP, this.shown = JP, this.order = RP, this.span = AP, this.lineup = fP, this.apply()
      }
      close() {
        var PP;
        this.closed = !0, null === (PP = this.preview) || void 0 === PP || PP.close(), this.preview = null
      }
      apply() {
        var PP;
        const {
          preview: JP,
          figure: RP,
          lineup: AP
        } = this;
        if (null === JP || null === RP) return;
        if (this.given !== RP) {
          var fP;
          this.given = RP, this.loaded = !1;
          const PP = null === RP.XT ? 0 : null !== (fP = (0, vJ.b)(RP.XT)) && void 0 !== fP ? fP : 0;
          JP.setFigure(function(PP) {
            return JSON.stringify(Object.fromEntries(PP.cosmetics))
          }(RP), PP, WJ(RP.animation), RP.size), JP.untilSettled().then((() => {
            this.given === RP && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: sP,
          width: SP
        } = this.span;
        JP.resize(SP, AP[1], AP);
        const {
          style: GP
        } = JP.canvas;
        GP.top = -(null !== (PP = RP.lift) && void 0 !== PP ? PP : 0) * AP[1] + "px", GP.left = `${sP}px`, GP.width = `${SP}px`, GP.zIndex = this.order, GP.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class qJ {
      constructor(PP, JP) {
        this.open = JP, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = rJ(PP), this.layer = document.createElement("div");
        const {
          style: RP
        } = this.layer;
        RP.position = "relative", RP.isolation = "isolate", RP.overflow = "hidden", RP.width = "100%", RP.height = "100%", RP.pointerEvents = "none", PP.appendChild(this.layer)
      }
      show(PP) {
        this.view = PP, this.place()
      }
      resize(PP, JP) {
        this.size = [PP, JP], this.place()
      }
      close() {
        for (const PP of this.figures) PP.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: PP,
          shown: JP
        } = this.view;
        for (const AP of this.figures.splice(PP.length)) AP.close();
        const {
          size: RP
        } = this;
        PP.forEach(((AP, fP) => {
          var sP;
          const SP = function(PP, JP, RP, AP) {
            let [fP, sP] = AP;
            const SP = (PP + .5) * fP / JP,
              GP = Math.min(Math.max(fP / JP, 2 * RP * sP), 2 * Math.max(SP, fP - SP));
            return {
              left: SP - GP / 2,
              width: GP
            }
          }(fP, PP.length, function(PP) {
            let {
              animation: JP,
              size: RP
            } = PP;
            const {
              aimed: AP,
              ready: fP
            } = FJ;
            return (WJ(JP) === yJ.gunAimed ? AP : fP) * RP
          }(AP), RP);
          this.figures[fP] ??= new kJ(this.open, this.layer, SP, RP), this.figures[fP].update(AP, null !== (sP = JP[fP]) && void 0 !== sP && sP, function(PP, JP) {
            return String(Math.round(1e3 * PP) + JP)
          }(AP.size, fP), SP, RP)
        }))
      }
    }
    const eJ = {
      player: CP,
      store: MP,
      showcase: UP
    };
    class dJ {
      constructor(PP) {
        this.page = PP, this.client = "wasm"
      }
      async openMob(PP) {
        return new XJ(await this.open(PP, QP), NJ)
      }
      async openPet(PP) {
        return new XJ(await this.open(PP, QP), cJ)
      }
      openMobLineup(PP) {
        return new qJ(PP, ((PP, JP, RP) => this.page.openPreview(QP, PP, JP, RP)))
      }
      async openCharacter(PP, JP) {
        return new oJ(await this.open(PP, eJ[JP]))
      }
      async open(PP, JP) {
        const [RP, AP] = rJ(PP), fP = await this.page.openPreview(JP, RP, AP);
        return OJ(PP, fP), fP
      }
    }
  },
  57181: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  57189: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);