export const id = 85;
export const ids = [85];
export const modules = {
  45764: (DD, JD, FD) => {
    function kD(DD) {
      return void 0 === DD ? void 0 : [DD[0], DD[1], DD[2]]
    }

    function sD(DD) {
      const JD = DD.particles;
      return {
        opts: {
          texture: JD.texture,
          capacity: JD.capacity,
          minLifeTime: JD.minLifeTime,
          maxLifeTime: JD.maxLifeTime,
          minSize: JD.minSize,
          maxSize: JD.maxSize,
          minEmitPower: JD.minEmitPower,
          maxEmitPower: JD.maxEmitPower,
          emitRate: JD.emitRate,
          gravity: kD(JD.gravity),
          dir1: kD(JD.dir1),
          dir2: kD(JD.dir2),
          colorGradients: JD.colorGradients,
          blendMode: JD.blendMode
        },
        half: [JD.width / 2, JD.height / 2, JD.depth / 2]
      }
    }
    FD.d(JD, {
      b: () => sD
    })
  },
  44955: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      f: () => uD,
      i: () => dD
    });
    var kD = FD(132);
    const sD = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let UD = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      xD = sD;
    new Map, new Map, new Map;

    function dD(DD) {
      var JD;
      return null !== (JD = (0, kD.b)(UD, DD)) && void 0 !== JD ? JD : null
    }

    function uD(DD) {
      var JD;
      return null !== (JD = (0, kD.b)(xD, DD)) && void 0 !== JD ? JD : null
    }

    function pD(DD, JD) {
      const FD = DD[JD];
      return void 0 === FD || null === ("pet" === JD ? dD(FD) : uD(FD)) ? null : FD
    }
  },
  41780: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => UD
    });
    const kD = new WeakMap;

    function sD(DD, JD) {
      return kD.set(DD, JD), DD
    }

    function UD(DD) {
      var JD;
      return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
    }
  },
  45769: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      return new Promise((kD => {
        const sD = setTimeout((() => {
            UD(), kD(null)
          }), FD),
          UD = JD((() => {
            clearTimeout(sD);
            const JD = DD();
            kD(null === JD ? null : function(DD) {
              if (0 === DD.width || 0 === DD.height) return null;
              const JD = document.createElement("canvas");
              JD.width = DD.width, JD.height = DD.height;
              const FD = JD.getContext("2d");
              return FD ? (FD.drawImage(DD, 0, 0), JD) : null
            }(JD))
          }))
      }))
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  41205: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD,
      h: () => UD
    });
    const kD = 4e5,
      sD = 2;

    function UD(DD, JD, FD) {
      let [UD, xD] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [DD, JD], dD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kD, uD = Math.min(Number.isFinite(FD) && FD > 0 ? FD : 1, sD);
      const pD = Math.max(0, UD, DD) * Math.max(0, xD, JD) * uD * uD;
      return pD > dD && (uD *= Math.sqrt(dD / pD)), [Math.max(1, Math.floor(Math.max(0, DD) * uD)), Math.max(1, Math.floor(Math.max(0, JD) * uD))]
    }
  },
  55393: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      WasmPreviewHost: () => gJ,
      pageBuiltInAnimationPack: () => tD,
      pagePreviews: () => jJ,
      previewModule: () => FJ
    });
    var kD = FD(3297),
      sD = FD(730);
    const UD = "[bloxd-wasm-client]";

    function xD(DD) {
      const JD = {
        wasm: "unknown",
        client: String(sD.e)
      };
      try {
        var FD;
        JD.wasm = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.qt()) && void 0 !== FD ? FD : JD.wasm
      } catch {}
      return JD
    }
    async function dD(DD) {
      if (DD.length < 2 || 31 !== DD[0] || 139 !== DD[1]) return DD;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: JD
        } = await Promise.resolve().then((() => FD(5652)));
        return JD(DD)
      }
      const JD = new Blob([DD]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(JD).arrayBuffer())
    }

    function uD(DD, JD, kD, sD) {
      Promise.resolve().then((() => FD(41482))).then((FD => {
        let {
          reportDataLoadFailure: UD
        } = FD;
        UD(DD, JD, kD, sD)
      }), (JD => {
        console.warn(`${UD} ${DD} didn't load, and the report couldn't be sent`, kD.error, JD)
      }))
    }
    const pD = [3e4, 12e4, 3e5];
    class zD {
      constructor(DD) {
        this.deps = DD, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((DD => {
          this.resolveSet = DD
        }))
      }
      provide(DD) {
        return this.loading ??= this.load(DD), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(DD) {
        if (null !== this.setBytes) {
          if (DD.U_(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const JD = this.instance,
          FD = xD(DD),
          kD = await async function(DD, JD) {
            let FD;
            try {
              FD = await DD()
            } catch (kD) {
              return {
                stage: "fetch",
                error: kD
              }
            }
            try {
              return JD(FD) ? null : {
                stage: "decode",
                error: null
              }
            } catch (kD) {
              return {
                stage: "decode",
                error: kD
              }
            }
          }((() => this.deps.fetch()), (FD => {
            if (JD !== this.instance) return this.setBytes = FD, !0;
            const kD = DD.U_(FD);
            return kD && (this.setBytes = FD, this.resolveSet(FD)), kD
          }));
        if (null !== kD && JD === this.instance) {
          if ("fetch" === kD.stage) {
            this.loading = null;
            const FD = pD[this.retries++];
            void 0 !== FD && this.deps.later((() => {
              JD === this.instance && this.provide(DD)
            }), FD)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(kD, FD))
        }
      }
    }
    let jD = null;

    function tD() {
      return jD ??= new zD({
        fetch: async () => dD(await (0, kD.y)(eD(), {
          priority: "low"
        })),
        onFailed: (DD, JD) => {
          uD("builtInAnimations", eD(), DD, JD)
        },
        later: (DD, JD) => {
          setTimeout(DD, JD)
        }
      }), jD
    }

    function eD() {
      return FD(55398)
    }
    var yD = FD(3289),
      hD = FD(1455),
      rD = FD(992),
      GD = FD(987),
      BD = FD(2578),
      LD = FD(7543),
      SD = FD(41397),
      fD = FD(41441),
      nD = FD(44054),
      qD = (FD(41510), FD(41196)),
      ID = FD(41581),
      cD = FD(41592),
      CD = FD(41599),
      ZD = FD(41410),
      VD = FD(44091),
      bD = FD(44095),
      TD = FD(41394),
      iD = FD(43946),
      mD = FD(43989),
      KD = FD(41630),
      ED = FD(44005),
      YD = FD(44003),
      MD = FD(44068),
      ND = FD(41231),
      aD = FD(41158),
      RD = FD(3284),
      HD = FD(41205);
    const oD = "[bloxd-previews]",
      gD = "their module trapped elsewhere",
      vD = "it has no renderer build",
      PD = 0,
      lD = 1,
      OD = 2,
      QD = 3,
      XD = 1,
      wD = 2,
      WD = 3,
      AD = 0,
      DJ = 1,
      JJ = 2;

    function FJ(DD) {
      const JD = DD,
        FD = (0, SD.gb)(DD),
        kD = (0, SD.v)(DD);
      return null !== FD && null !== kD && "function" === typeof JD.K4 && "function" === typeof JD.W4 && "function" === typeof JD.k_ && "function" === typeof JD.x_ ? JD : null
    }

    function kJ() {
      return FD(55400)
    }
    async function sJ(DD, JD, kD) {
      var sD;
      let UD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === DD && (0, TD.x)();
      const dD = await (0, TD.T)();
      if (null === dD || (0, SD.z)(dD) || (0, TD.h)()) return;
      const uD = "webgpu" === dD.backend;
      if (!uD && "lost" !== DD) return;
      const pD = uD && (0, GD.t)(dD.adapter, null !== kD && void 0 !== kD ? kD : null, "lost" === DD, UD),
        zD = null !== (sD = "lost" === DD ? (0, fD.h)((0, yD.L)() ? (0, SD.gb)((0, yD.z)()) : null) : void 0) && void 0 !== sD ? sD : JD,
        jD = uD ? (0, SD.Bb)(DD, void 0, (0, fD.b)(zD)) : (0, BD.l)() ? null : BD.e;
      if (null === jD) {
        (0, TD.r)();
        try {
          await async function(DD, JD, kD, sD, UD) {
            let {
              restoreLost: dD,
              adapterRemembered: uD
            } = UD;
            const pD = (0, yD.L)(),
              {
                flushCrashReports: zD,
                reportRenderReload: jD
              } = await Promise.resolve().then((() => FD(41482)));
            jD(DD.backend, sD, xD(pD ? (0, yD.z)() : null), {
              from: "home",
              cause: JD,
              restoreLost: dD,
              adapterRemembered: uD,
              hiddenRestores: YD.e.restored,
              ...UJ(DD, JD, kD)
            }), await zD(mD.c)
          }(dD, DD, zD, null !== kD && void 0 !== kD ? kD : "start_failed" === DD ? 0 : 1, {
            restoreLost: UD,
            adapterRemembered: pD
          })
        } catch (eD) {
          console.warn(`${oD} ${dD.backend} failed at home (${DD}), and its report couldn't be sent`, eD)
        }(0, mD.f)()
      } else {
        var tD;
        const JD = UJ(dD, DD, zD),
          kD = `${uD?"WebGPU":"WebGL"} failed at home (${DD}${void 0===JD.error?"":`: ${JD.error instanceof Error?JD.error.message:(0,aD.i)(JD.error)}`}) and ${jD}`;
        console.warn(`${oD} ${kD}: the previews stop`, null !== (tD = JD.error) && void 0 !== tD ? tD : ""), (0, TD.s)({
          why: kD,
          webgpu: uD
        });
        try {
          const {
            countRenderLost: kD
          } = await Promise.resolve().then((() => FD(41482)));
          kD(DD, JD.error, JD.context)
        } catch (hD) {
          console.warn(`${oD} ${dD.backend} failed at home (${DD}), and its count couldn't be sent`, hD)
        }
      }
    }

    function UJ(DD, JD, FD) {
      let {
        adapter: kD
      } = DD;
      return {
        error: FD,
        context: {
          adapter: kD,
          boundAtMs: "start_failed" === JD ? null : (0, TD.L)(),
          indirectHangs: (0, TD.A)(),
          restoresSkipped: (0, TD.P)()
        }
      }
    }
    let xJ = vD;
    async function dJ(DD) {
      if (!(0, yD.L)()) {
        await (null === DD || void 0 === DD ? void 0 : DD("renderer pick", {
          longStep: !0
        }));
        const JD = await (0, TD.T)();
        if (null === JD) return xJ = vD, null;
        if ((0, SD.z)(JD)) return xJ = function(DD) {
          return (0, SD.C)(DD) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${DD.missing.join(", ")}`
        }(JD), null;
        const FD = await JD.load();
        if (await (null === DD || void 0 === DD ? void 0 : DD("renderer instantiation", {
            longStep: !0
          })), await (0, iD.d)(FD), !(0, yD.L)()) return xJ = `its ${JD.backend} renderer build didn't load`, null
      }
      const JD = FJ((0, yD.z)());
      return null === JD && (xJ = "its module has no previews"), JD
    }
    class uJ {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.page = DD, this.host = JD, this.id = FD, this.canvas = kD, this.size = sD, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const xD = {
            ...UD.images,
            glbUrl: DD => {
              var JD;
              return null !== (JD = this.models.drawnUrl(DD)) && void 0 !== JD ? JD : UD.images.glbUrl(DD)
            }
          },
          dD = JD => DD.modelFile(JD);
        this.images = new nD.d(xD, (DD => {
          console.warn(`${oD} image ${DD.key.kind}:${DD.key.index}:${DD.key.word} failed`, DD.error)
        }), {
          fetchFile: dD,
          fetchImage: JD => DD.imageFile(JD)
        }), DD.startModels(), this.models = new ID.g(UD.files, ((JD, FD) => DD.buildModel(JD, FD)), (DD => {
          console.warn(`${oD} model file ${DD.file} (${DD.url}) failed`, DD.error)
        }), {
          fetchFile: dD,
          onWritten: (DD, JD) => {
            this.images.glbWritten(DD, JD)
          },
          onTaken: (DD, JD) => {
            this.images.glbTaken(DD, JD)
          }
        }), this.write = (DD, JD, FD) => {
          if (this.closed) return !0;
          if (DD === ID.b) {
            const DD = new DataView(FD.buffer, FD.byteOffset, CD.e),
              kD = DD.getUint32(0, !0),
              sD = DD.getUint32(CD.h, !0),
              UD = this.page.hostCall(JJ, (() => this.host.pJD(this.id, kD, JD, FD.subarray(CD.e))));
            return this.outcomes.push([sD, UD]), !0
          }
          return DD === nD.c && (this.page.hostCall(void 0, (() => {
            this.host.jJD(this.id, FD)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      get cantDraw() {
        return this.page.isStopped || this.page.modelsUnavailable
      }
      get whyStopped() {
        return this.page.whyStopped
      }
      resize(DD, JD, FD, kD) {
        if (this.closed) return;
        this.shownAt = [DD, JD, FD, kD];
        const sD = this.drawScale,
          [UD, xD] = null === sD ? (0, HD.h)(DD, JD, this.page.dpr(), FD, kD) : [Math.max(1, Math.floor(DD * sD)), Math.max(1, Math.floor(JD * sD))];
        UD === this.size[0] && xD === this.size[1] || (this.size = [UD, xD], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, UD, xD)
        })), this.changed())
      }
      drawAt(DD) {
        this.drawScale = DD, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(DD, JD, FD, kD) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.GJD(this.id, DD, JD, FD, kD))))
      }
      setPet(DD, JD, FD, kD) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.SJD(this.id, DD, JD, FD, kD))))
      }
      setPlayer(DD, JD, FD) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.yJD(this.id, DD, JD, FD))))
      }
      setCompanions(DD) {
        var JD;
        let {
          pet: FD,
          aura: kD
        } = DD;
        if (this.closed) return;
        const sD = null !== (JD = null === FD || void 0 === FD ? void 0 : FD.model) && void 0 !== JD ? JD : -1,
          UD = new Float64Array(FD ? [FD.scale, ...FD.offset, FD.yawOffset, FD.bobAmplitude, FD.bobHz] : []),
          xD = new Float64Array(kD ? [...kD.offset, ...kD.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var DD, JD;
          this.host.eJD(this.id, sD, UD, null !== (DD = null === FD || void 0 === FD ? void 0 : FD.flyClip) && void 0 !== DD ? DD : "", null !== (JD = null === kD || void 0 === kD ? void 0 : kD.opts) && void 0 !== JD ? JD : "", xD)
        }))
      }
      setNametag(DD, JD, FD) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.BJD(this.id, DD, JD, FD)
        })))
      }
      setFigure(DD, JD, FD, kD) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.hJD(this.id, DD, JD, FD, kD))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const DD = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === DD || DD.length < 3 ? null : {
          alpha: DD[0],
          beta: DD[1],
          radius: DD[2]
        }
      }
      setOrbit(DD) {
        let {
          alpha: JD,
          beta: FD,
          radius: kD
        } = DD;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.LJD(this.id, JD, FD, kD)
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
      setParked(DD) {
        this.closed || DD === this.parked || (this.parked = DD, DD ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(DD) {
        this.closed || DD === this.still || (this.still = DD, DD || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((DD => {
          this.settled.push(DD)
        })))
      }
      drawWaitState() {
        return {
          quietFrames: String(this.quiet),
          modelsAsking: String(this.models.asking),
          modelsUnanswered: String(this.models.unanswered),
          modelsUnavailable: String(this.page.modelsUnavailable),
          imagesWaiting: String(this.images.waiting),
          imagesInFlight: String(this.images.inFlight),
          lastFrameDrew: String(this.page.lastFrameDrew),
          parked: String(this.parked),
          still: String(this.still),
          stopped: String(this.page.isStopped),
          closed: String(this.closed)
        }
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, VD.h)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, qD.r)(), this.page.wake()
      }
      endRestage() {
        var DD;
        this.restaging = !1, null === (DD = this.restageHold) || void 0 === DD || DD.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [DD, JD] of this.outcomes) {
          const FD = JD === AD ? [] : [JD === DJ ? DD : (DD | ID.f) >>> 0];
          this.models.taken(DD, FD)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(DD) {
        let JD = !1;
        if (DD) {
          const DD = this.host.qJD(this.id);
          for (const JD of DD) this.models.request(JD);
          const FD = this.host.nJD(this.id);
          FD.length > 0 && this.images.onEvent(FD), JD = DD.length > 0 || FD.length > 0
        }
        this.changedSinceFrame = !1;
        const FD = JD || this.loading;
        this.quiet = FD ? 0 : this.quiet + 1, FD ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(DD) {
        this.page.hostCall(void 0, (() => {
          const JD = this.host.close(this.id);
          JD.length > 0 && this.images.onEvent(JD), this.page.isTrapped || DD.k_(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const DD = this.settled;
        this.settled = [];
        for (const JD of DD) JD()
      }
    }
    class pJ {
      constructor(DD) {
        this.deps = DD, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = vD, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: DD => {
            this.modelsFailed(DD)
          },
          onWorkerLost: DD => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${oD} a model worker was lost: ${DD}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.Ct = {
          setShaderPack: (DD, JD, FD, kD, sD) => this.takeShaderPack((UD => UD.nH(DD, JD, FD, kD, sD))),
          setShaderPackPreset: (DD, JD) => this.takeShaderPack((FD => FD.QV(DD, JD)))
        }, this.frame = DD => {
          this.frameId = null;
          const JD = this.host;
          if (!(null === JD || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(DD)) try {
              this.drawFrame(JD, DD)
            } catch (FD) {
              if (!this.stopIfTrapped(FD) && (this.stop(`their frame threw: ${(0,aD.i)(FD)}`), (0, SD.E)(FD))) return void this.deps.onRenderFailed("frames_refused", FD);
              console.warn(`${oD} the previews stopped: their frame threw`, FD)
            } else this.startFrames()
        }, DD.pack.onChange((() => {
          this.packChanged()
        })), DD.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const DD of this.previews.values()) DD.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const DD of this.previews.values()) DD.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var DD, JD;
        return null !== (DD = null === (JD = this.host) || void 0 === JD ? void 0 : JD.attached()) && void 0 !== DD && DD
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((DD, JD) => DD + JD), 0) / this.costs.length
      }
      async bindSession(DD, JD, FD) {
        const kD = this.binding,
          sD = this.sessionEnds;
        try {
          const UD = this.hostOf(DD);
          if (!UD.zJD()) {
            const JD = (0, ED.h)().sampleCount,
              xD = await FD(JD);
            if (this.sessionEnds !== sD) return this.keepRendererOfEndedSession(DD, UD, xD, JD, kD), JD;
            if (!UD.PDD(xD)) throw new Error("the page has a renderer already");
            (0, TD.t)(performance.now()), this.samples = JD, (0, MD.f)((0, SD.v)(DD))
          }
          if (!UD.attach(JD)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === kD && this.endBinding()
        }
      }
      keepRendererOfEndedSession(DD, JD, FD, kD, sD) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== sD) try {
          FD.free()
        } catch (UD) {
          console.warn(`${oD} an ended session's renderer didn't free`, UD)
        } else JD.PDD(FD) && ((0, TD.t)(performance.now()), this.samples = kD, (0, MD.f)(this.registryOf(DD)))
      }
      async beginSession() {
        var DD;
        let JD = () => {};
        const FD = new Promise((DD => {
          JD = DD
        }));
        this.binding = {
          done: FD,
          release: JD
        }, await (null === (DD = this.opening) || void 0 === DD ? void 0 : DD.catch((() => null)));
        const kD = this.pageCanvas;
        return this.pageCanvas = null, kD
      }
      endSession(DD) {
        var JD, FD;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = DD, this.endBinding(), DD) {
          try {
            var kD;
            null === (kD = this.host) || void 0 === kD || kD.detach()
          } catch (sD) {
            return void console.warn(`${oD} the session's core kept the page's renderer`, sD)
          }!0 === (null === (JD = this.host) || void 0 === JD ? void 0 : JD.attached()) && console.warn(`${oD} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (FD = this.host) || void 0 === FD ? void 0 : FD.zJD()) && (0, MD.f)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(DD) {
        return this.idleListeners.add(DD), this.noteIdle(), () => {
          this.idleListeners.delete(DD)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const DD = [...this.idleListeners];
        this.idleListeners.clear();
        for (const FD of DD) try {
          FD()
        } catch (JD) {
          console.warn(`${oD} a wait for the previews to close threw`, JD)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const DD = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, MD.f)(null);
        try {
          null === DD || void 0 === DD || DD.free()
        } catch (JD) {
          console.warn(`${oD} the previews' host didn't free as the core recycled`, JD)
        }
        return !0
      }
      endBinding() {
        var DD;
        null === (DD = this.binding) || void 0 === DD || DD.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(DD, JD, FD, kD) {
        const sD = await this.renderingHost(),
          UD = this.module;
        if (null === sD || null === UD) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(sD), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(UD)
        }));
        const xD = this.nextId++,
          dD = this.deps.createCanvas(),
          [uD, pD] = (0, HD.h)(JD, FD, this.deps.dpr(), kD);
        dD.width = uD, dD.height = pD;
        if (!this.guarded((() => (UD.W4(xD, dD), sD.open(xD, uD, pD, DD))))) throw this.hostCall(void 0, (() => {
          UD.k_(xD)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const zD = new uJ(this, sD, xD, dD, [uD, pD], this.deps);
        return this.previews.set(xD, zD), this.startFrames(), zD
      }
      prefetch(DD) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(DD) : Promise.resolve(this.module)).then((async JD => {
          null !== JD && (await (null === DD || void 0 === DD ? void 0 : DD("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(DD) {
        return this.prefetchedOr(DD, this.deps.fetchModel)
      }
      imageFile(DD) {
        return this.prefetchedOr(DD, kD.y)
      }
      prefetchedOr(DD, JD) {
        const FD = this.prefetchedFiles.get(DD);
        return void 0 === FD ? JD(DD) : FD.catch((() => JD(DD)))
      }
      async prefetchPlayerFiles() {
        const DD = this.deps.playerFile().then((DD => this.deps.files.url(DD))),
          JD = await Promise.all([DD, this.deps.images.lifeformAtlasUrl(VD.e)]).catch((() => null));
        if (null === JD) return;
        const [FD, kD] = JD, sD = (DD, JD) => {
          if (null === DD) return;
          const FD = JD(DD);
          this.prefetchedFiles.set(DD, FD), FD.catch((() => {
            this.prefetchedFiles.delete(DD)
          }))
        };
        sD(FD, (DD => this.modelFile(DD))), sD(kD, (DD => this.imageFile(DD)))
      }
      loadModule(DD) {
        return this.moduleLoad ??= this.deps.loadModule(DD).then((DD => (null === DD && (this.moduleLoad = null), DD)), (DD => {
          throw this.moduleLoad = null, DD
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((DD => {
          throw this.animationTable = null, DD
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((DD => (this.modelsFailed(DD), () => new Promise((() => {})))))
      }
      buildModel(DD, JD) {
        return this.startModels(), this.models.then((FD => FD(DD, JD))).then((DD => this.unavailable ? new Promise((() => {})) : DD))
      }
      restartModelsIfFailed() {
        const DD = [...this.previews.values()].some((DD => !DD.idleParked));
        !this.unavailable || this.modelsRestarted || DD || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(DD) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${oD} the model workers didn't start: models won't draw in the previews`, DD))
      }
      called(DD) {
        return 0 !== DD && this.logError(DD, 0), DD
      }
      closePreview(DD) {
        this.previews.delete(DD.id), null !== this.module && DD.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(DD) {
        if (null !== this.module && this.module !== DD) throw new Error("a second renderer module on one page");
        return this.module = DD, null === this.host && (this.host = this.guarded((() => new DD.K4)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: DD
        } = this;
        null !== DD && this.outsideCall("the game's start or end", (() => {
          DD.rJD(this.deps.game.inGame())
        }))
      }
      takeShaderPack(DD) {
        return this.shaderPackCall = DD, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: DD,
          shaderPackCall: JD
        } = this;
        null !== DD && null !== JD && (this.outsideCall("the shader pack's hand-over", (() => {
          JD(DD) || console.warn(`${oD} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(DD, JD) {
        try {
          this.hostCall(void 0, JD)
        } catch (FD) {
          this.stop(`${DD} threw: ${(0,aD.i)(FD)}`), console.warn(`${oD} the previews stopped: ${DD} threw`, FD)
        }
      }
      async loadAnimations(DD) {
        const JD = xD(null),
          FD = this.module;
        try {
          JD.wasm = null === FD ? JD.wasm : this.hostCall(JD.wasm, (() => FD.qt()))
        } catch {}
        let kD, sD;
        try {
          kD = await this.fetchAnimationTable()
        } catch (UD) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: UD
          }, JD)
        }
        if (!this.settleIfTrapped()) {
          try {
            sD = DD.tJD(kD)
          } catch (UD) {
            if (this.stopIfTrapped(UD)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: UD
            }, JD)
          }
          sD || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, JD)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = gD, null;
        const DD = this.host;
        return null !== DD && this.guarded((() => DD.zJD())) ? DD : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var DD;
        const JD = null !== (DD = this.module) && void 0 !== DD ? DD : await this.loadModule();
        if (null === JD) return this.noHostWhy = xJ, null;
        const FD = this.hostOf(JD),
          kD = () => this.guarded((() => FD.zJD()));
        if (kD()) return FD;
        const sD = (0, TD.H)();
        if (null !== sD || (0, TD.h)()) return this.noHostWhy = null !== sD ? `its renderer was lost at home: ${sD.why}` : "it is reloading", null;
        const UD = this.deps.createCanvas();
        UD.width = 1, UD.height = 1;
        const xD = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = gD, null;
        const dD = (0, ED.h)().sampleCount;
        let uD;
        try {
          uD = await (0, SD.L)(JD, "previewRenderer", UD, dD, ND.c, xD)
        } catch (pD) {
          throw pD instanceof ZD.c ? this.stopForTrap(pD) : (0, SD.H)(pD) && await this.deps.onRenderFailed("start_failed", pD), pD
        }
        return this.guarded((() => FD.PDD(uD))) ? ((0, TD.t)(performance.now()), this.samples = dD, this.pageCanvas = UD, (0, MD.f)(this.registryOf(JD)), FD) : kD() ? FD : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const DD of this.previews.values())
          if (!DD.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(DD, JD) {
        for (const xD of this.previews.values()) xD.feed();
        if (this.stopped) return;
        this.module.x_(this.deps.heldLow()), YD.e.beforeFrame(this.module, JD);
        const FD = this.deps.now(),
          kD = DD.frame(JD);
        this.costs.push(this.deps.now() - FD), this.costs.length > 120 && this.costs.shift();
        const sD = 0 !== (256 & kD),
          UD = 255 & kD;
        this.lastFrameDrew = 0 !== (512 & kD);
        for (const xD of this.previews.values()) {
          if (this.stopped) return;
          xD.collect(sD)
        }
        if (!this.stopped) {
          if (0 !== (512 & kD) && this.deps.onDrew(), sD) {
            const JD = DD.fJD();
            for (let DD = 0; DD + 1 < JD.length; DD += 2) JD[DD] === LD.N.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(JD[DD], JD[DD + 1])
          }
          if (UD === XD) {
            const JD = DD.uJD(),
              FD = JD[2] === LD.dd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${FD})`), void this.deps.onRenderFailed(FD, void 0, JD[1], JD[2] === LD.dd.RESTORE_LOST)
          }
          if (UD === wD) return this.stop(`renderer error ${DD.xJD()} (detail ${DD.dJD()})`), void this.deps.onFatal(DD.xJD(), DD.dJD());
          if (UD === WD) return this.stop("the page's renderer went with its session"), void console.warn(`${oD} the previews stopped: the page's renderer went with its session`);
          (0, rD.e)(JD), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? gD : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, TD.h)() && null === (0, TD.H)()
      }
      get isTrapped() {
        return null !== this.module && ((0, ZD.j)(this.module) || "failed" === (0, yD.x)())
      }
      hostCall(DD, JD) {
        if (this.settleIfTrapped()) return DD;
        try {
          return JD()
        } catch (FD) {
          if (this.stopIfTrapped(FD)) return DD;
          throw FD
        }
      }
      guarded(DD) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return DD()
        } catch (JD) {
          throw this.stopIfTrapped(JD), JD
        }
      }
      registryOf(DD) {
        return {
          O4: (JD, FD) => {
            this.hostCall(void 0, (() => {
              DD.O4(JD, FD)
            }))
          },
          F_: JD => {
            this.hostCall(void 0, (() => {
              DD.F_(JD)
            }))
          },
          ...void 0 === DD.J_ ? {} : {
            J_: (JD, FD) => {
              this.hostCall(void 0, (() => {
                var kD;
                null === (kD = DD.J_) || void 0 === kD || kD.call(DD, JD, FD)
              }))
            }
          },
          ...void 0 === DD.o4 ? {} : {
            o4: JD => {
              this.hostCall(void 0, (() => {
                var FD;
                null === (FD = DD.o4) || void 0 === FD || FD.call(DD, JD)
              }))
            }
          },
          ...void 0 === DD.IJD ? {} : {
            IJD: (JD, FD, kD, sD) => {
              this.hostCall(void 0, (() => {
                var UD;
                null === (UD = DD.IJD) || void 0 === UD || UD.call(DD, JD, FD, kD, sD)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(gD), (0, MD.f)(null)), !0)
      }
      stopIfTrapped(DD) {
        return !(null === this.module || !(0, ZD.k)(this.module, DD)) && (this.stopForTrap(DD), !0)
      }
      stopForTrap(DD) {
        this.stop(`their module trapped: ${(0,aD.i)(DD)}`), (0, MD.f)(null), (0, RD.d)("previews", DD)
      }
      stop(DD) {
        this.stopped = !0, this.stopCause ??= DD;
        for (const JD of this.previews.values()) JD.abandon();
        this.noteIdle()
      }
      logError(DD, JD) {
        const FD = `${DD}:${JD}`;
        this.loggedErrors.has(FD) || (this.loggedErrors.add(FD), console.warn(`${oD} error ${DD} (detail ${JD})`))
      }
    }
    let zJ = null;

    function jJ() {
      return zJ ??= new pJ(function() {
        const DD = (0, cD.p)(hD.clientSideServerUrls.staticUrl, {
          packUrl: DD => {
            var JD, FD;
            return null !== (JD = null === (FD = VD.f.current) || void 0 === FD ? void 0 : FD.modelUrl(DD)) && void 0 !== JD ? JD : null
          }
        });
        return {
          loadModule: dJ,
          startModels: async DD => {
            const {
              pageModelPool: JD
            } = await FD.e(60).then((() => FD(56544))), {
              pool: kD
            } = JD(DD);
            return (DD, JD) => kD.build(DD, JD)
          },
          fetchAnimations: async () => dD(await (0, kD.y)(kJ())),
          playerFile: async () => (await (0, cD.o)()).PLAYER_FILE,
          onAnimationsFailed: (DD, JD) => {
            uD("previewAnimations", kJ(), DD, JD)
          },
          provideBuiltInAnimationPack: DD => {
            tD().provide(DD)
          },
          openExtras: TD.E,
          files: DD,
          images: (0, VD.j)((0, nD.m)(DD.url), (() => VD.f.current)),
          pack: VD.f,
          game: bD.c,
          fetchModel: DD => (0, cD.i)(DD),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: DD => requestAnimationFrame(DD),
          cancelFrame: DD => {
            cancelAnimationFrame(DD)
          },
          onRenderFailed: sJ,
          onFatal: (DD, JD) => {
            console.error(`${oD} the previews stopped: renderer error ${DD} (detail ${JD})`)
          },
          onDeviceLost: () => {
            (0, TD.G)() === KD.c.webgpu && ((0, fD.d)((0, yD.L)() ? (0, SD.gb)((0, yD.z)()) : null), GD.L.lost(), YD.e.lost((0, yD.L)() ? (0, yD.z)() : null))
          },
          onDrew: () => {
            GD.L.drew(), (0, qD.v)()
          },
          frameDue: qD.A,
          heldLow: qD.x
        }
      }()), zJ
    }
    var tJ = FD(715),
      eJ = FD(41780);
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
      },
      hJ = "[bloxd-previews]";

    function rJ(DD, JD) {
      const {
        canvas: FD
      } = JD;
      FD.style.width = "100%", FD.style.height = "100%", FD.style.display = "block", DD.appendChild(FD)
    }

    function GJ(DD) {
      const JD = DD.getBoundingClientRect();
      return [JD.width, JD.height]
    }
    const BJ = new WeakSet;

    function LJ(DD) {
      const JD = (0, eJ.f)(DD),
        FD = null === JD ? -1 : fJ(JD);
      return -1 !== FD ? FD : (BJ.has(DD) || (BJ.add(DD), console.warn(`${hJ} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function SJ(DD) {
      return null === DD ? -1 : fJ(DD)
    }

    function fJ(DD) {
      var JD;
      return null !== (JD = yJ[DD]) && void 0 !== JD ? JD : -1
    }
    var nJ = FD(45764),
      qJ = FD(44955),
      IJ = FD(46539);
    class cJ {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(DD, JD) {
        const FD = void 0 === DD ? null : (0, qJ.i)(DD),
          kD = void 0 === JD ? null : (0, qJ.f)(JD);
        return FD === this.pet && kD === this.aura || (this.pet = FD, this.aura = kD, this.companions = {
          pet: FD && CJ(FD),
          aura: kD && ZJ(kD)
        }), this.companions
      }
    }

    function CJ(DD) {
      var JD;
      const FD = IJ.COSMETIC_MODEL_KEYS.get(DD.model);
      if (void 0 === FD) return console.warn(`[bloxd-previews] pet model ${DD.model} isn't a Player attachment model`), null;
      const {
        scale: kD,
        followOffset: sD,
        yawOffset: UD,
        bobAmplitude: xD,
        bobHz: dD,
        clips: uD
      } = DD;
      return {
        model: FD,
        scale: kD,
        offset: sD,
        yawOffset: UD,
        bobAmplitude: xD,
        bobHz: dD,
        flyClip: null !== (JD = null === uD || void 0 === uD ? void 0 : uD.fly) && void 0 !== JD ? JD : null
      }
    }

    function ZJ(DD) {
      const {
        opts: JD,
        half: FD
      } = (0, nJ.b)(DD);
      return {
        opts: JSON.stringify(JD),
        offset: DD.offset,
        half: FD
      }
    }
    var VJ = FD(5459),
      bJ = FD(41337),
      TJ = FD(45769),
      iJ = FD(6027);
    const mJ = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class KJ {
      constructor(DD, JD, FD, kD, sD) {
        this.onDrawn = sD, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, DD(FD.width, kD[1], kD).then((DD => {
          if (this.closed) return void DD.close();
          rJ(JD, DD);
          const {
            style: FD
          } = DD.canvas;
          FD.position = "absolute", FD.top = "0", FD.visibility = "hidden", this.preview = DD, this.apply()
        })).catch((DD => {
          console.error(`${hJ} couldn't open a lineup figure`, DD)
        }))
      }
      isDrawn(DD) {
        return this.loaded && this.given === DD
      }
      update(DD, JD, FD, kD, sD, UD) {
        this.figure = DD, this.emote = JD, this.shown = FD, this.order = kD, this.span = sD, this.lineup = UD, this.apply()
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.preview) || void 0 === DD || DD.close(), this.preview = null
      }
      apply() {
        var DD;
        const {
          preview: JD,
          figure: FD,
          lineup: kD
        } = this;
        if (null === JD || null === FD) return;
        this.given !== FD ? (this.given = FD, this.loaded = !1, this.setFigure(JD, FD), JD.untilSettled().then((() => {
          this.given !== FD || this.closed || JD.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(JD, FD);
        const {
          left: sD,
          width: UD
        } = this.span;
        JD.resize(UD, kD[1], kD);
        const {
          style: xD
        } = JD.canvas;
        xD.top = -(null !== (DD = FD.lift) && void 0 !== DD ? DD : 0) * kD[1] + "px", xD.left = `${sD}px`, xD.width = `${UD}px`, xD.zIndex = this.order, xD.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(DD, JD) {
        var FD;
        this.givenEmote = this.emote;
        const kD = null === JD.ZC ? 0 : null !== (FD = (0, iJ.e)(JD.ZC)) && void 0 !== FD ? FD : 0,
          sD = null === this.emote ? LJ(JD.animation) : SJ(this.emote);
        DD.setFigure(function(DD) {
          return JSON.stringify(Object.fromEntries(DD.cosmetics))
        }(JD), kD, sD, JD.size)
      }
    }
    class EJ {
      constructor(DD, JD) {
        this.open = JD, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = GJ(DD), this.layer = document.createElement("div");
        const {
          style: FD
        } = this.layer;
        FD.position = "relative", FD.isolation = "isolate", FD.overflow = "hidden", FD.width = "100%", FD.height = "100%", FD.pointerEvents = "none", DD.appendChild(this.layer)
      }
      show(DD) {
        this.view = DD, this.place()
      }
      resize(DD, JD) {
        this.size = [DD, JD], this.place()
      }
      close() {
        for (const DD of this.figures) DD.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: DD,
          shown: JD,
          emotes: FD
        } = this.view;
        for (const sD of this.figures.splice(DD.length)) sD.close();
        const {
          size: kD
        } = this;
        DD.forEach(((sD, UD) => {
          var xD, dD;
          const uD = function(DD, JD, FD, kD) {
            let [sD, UD] = kD;
            const xD = (DD + .5) * sD / JD,
              dD = Math.min(Math.max(sD / JD, 2 * FD * UD), 2 * Math.max(xD, sD - xD));
            return {
              left: xD - dD / 2,
              width: dD
            }
          }(UD, DD.length, function(DD) {
            let {
              animation: JD,
              size: FD
            } = DD;
            const {
              aimed: kD,
              ready: sD
            } = mJ;
            return (LJ(JD) === yJ.gunAimed ? kD : sD) * FD
          }(sD), kD);
          this.figures[UD] ??= new KJ(this.open, this.layer, uD, kD, (() => {
            this.checkDrawn()
          })), this.figures[UD].update(sD, null !== (xD = null === FD || void 0 === FD ? void 0 : FD[UD]) && void 0 !== xD ? xD : null, null !== (dD = JD[UD]) && void 0 !== dD && dD, function(DD, JD) {
            return String(Math.round(1e3 * DD) + JD)
          }(sD.size, UD), uD, kD)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: DD
        } = this;
        var JD;
        DD.figures.every(((JD, FD) => !DD.shown[FD] || this.figures[FD].isDrawn(JD))) && this.drawnView !== DD && (this.drawnView = DD, null === (JD = DD.onDrawn) || void 0 === JD || JD.call(DD))
      }
    }
    const YJ = new Uint32Array(5);

    function MJ(DD) {
      return tJ.f.indexOf(DD)
    }
    class NJ {
      constructor(DD, JD) {
        this.preview = DD, this.showView = JD
      }
      show(DD) {
        this.showView(this.preview, DD)
      }
      resize(DD, JD) {
        this.preview.resize(DD, JD)
      }
      close() {
        this.preview.close()
      }
    }
    class aJ {
      constructor(DD) {
        this.preview = DD, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = YJ, this.tunings = new cJ, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.detachControls = (0, VJ.f)(DD, (() => {
          var DD;
          return null !== (DD = this.zoom) && void 0 !== DD ? DD : VJ.e
        })), this.dev = {
          canvas: () => DD.canvas,
          captureFrame: JD => (0, TJ.e)((() => DD.isClosed ? null : DD.canvas), qD.d, JD),
          isolateHead: () => {
            console.warn(`${hJ} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${hJ} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${hJ} fitOutfit: noa's character preview only`)
          },
          drawAt: JD => {
            DD.drawAt(JD)
          }
        }, this.apply(), this.ready = DD.untilSettled().then((() => {
          if (DD.isStopped) throw new Error(`${hJ} the previews stopped before the character drew: ${DD.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(DD, JD) {
        this.cosmetics[DD] = JD, this.apply()
      }
      setArmour(DD) {
        DD.length === this.armour.length && DD.every(((DD, JD) => DD === this.armour[JD])) || (this.armour = DD, this.apply())
      }
      setParked(DD) {
        this.preview.setParked(DD)
      }
      setStill(DD) {
        this.preview.setStill(DD)
      }
      setNametag(DD) {
        var JD;
        if (this.nametag = DD, null === (JD = this.stopRasteringNametag) || void 0 === JD || JD.call(this), this.stopRasteringNametag = null, null === DD || void 0 === DD || !DD.name) return void this.preview.setNametag("", "null", "null");
        const FD = () => {
          this.preview.setNametag(DD.name, JSON.stringify(DD.nameColour), JSON.stringify(DD.ranks))
        };
        bJ.k.untilLoadedFor(DD.name).then((() => {
          this.nametag !== DD || this.preview.isClosed || (FD(), this.stopRasteringNametag = (0, bJ.g)(FD))
        }))
      }
      playEmote(DD) {
        null === DD || DD !== this.emote ? (this.emote = DD, this.apply()) : this.preview.replay()
      }
      untilDrawn(DD) {
        return this.preview.untilSettled()
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(DD) {
        let {
          yaw: JD,
          pitch: FD,
          radius: kD
        } = DD;
        const sD = this.preview.orbit;
        null !== sD && this.preview.setOrbit({
          alpha: JD,
          beta: FD,
          radius: null !== kD && void 0 !== kD ? kD : sD.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(DD) {
        this.zoom = DD;
        const JD = this.preview.orbit;
        null !== DD && null !== JD && this.preview.setOrbit({
          ...JD,
          radius: DD.radius
        })
      }
      resize(DD, JD, FD) {
        this.preview.resize(DD, JD, void 0, FD)
      }
      close() {
        var DD;
        null === (DD = this.stopRasteringNametag) || void 0 === DD || DD.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, SJ(this.emote));
        const DD = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        DD !== this.companions && (this.companions = DD, this.preview.setCompanions(DD))
      }
    }

    function RJ(DD, JD) {
      let {
        mobType: FD,
        variation: kD,
        animation: sD
      } = JD;
      DD.setMob(MJ(FD), null !== kD && void 0 !== kD ? kD : "", 1, LJ(sD))
    }

    function HJ(DD, JD) {
      let {
        mobType: FD,
        variation: kD,
        metaInfo: sD,
        tamed: UD
      } = JD;
      DD.setPet(MJ(FD), kD, sD, UD)
    }
    const oJ = {
      player: lD,
      store: OD,
      showcase: QD
    };
    class gJ {
      constructor(DD) {
        this.page = DD, this.client = "wasm"
      }
      async openMob(DD) {
        return new NJ(await this.open(DD, PD), RJ)
      }
      async openPet(DD) {
        return new NJ(await this.open(DD, PD), HJ)
      }
      openMobLineup(DD) {
        return new EJ(DD, ((DD, JD, FD) => this.page.openPreview(PD, DD, JD, FD)))
      }
      async openCharacter(DD, JD) {
        return new aJ(await this.open(DD, oJ[JD]))
      }
      async open(DD, JD) {
        const [FD, kD] = GJ(DD), sD = await this.page.openPreview(JD, FD, kD);
        return rJ(DD, sD), sD
      }
    }
  },
  55398: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55400: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  44087: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44076: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44078: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44070: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44081: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);