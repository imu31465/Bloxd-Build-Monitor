export const id = 82;
export const ids = [82];
export const modules = {
  43344: (TT, wT, NT) => {
    function dT(TT) {
      return void 0 === TT ? void 0 : [TT[0], TT[1], TT[2]]
    }

    function yT(TT) {
      const wT = TT.particles;
      return {
        opts: {
          texture: wT.texture,
          capacity: wT.capacity,
          minLifeTime: wT.minLifeTime,
          maxLifeTime: wT.maxLifeTime,
          minSize: wT.minSize,
          maxSize: wT.maxSize,
          minEmitPower: wT.minEmitPower,
          maxEmitPower: wT.maxEmitPower,
          emitRate: wT.emitRate,
          gravity: dT(wT.gravity),
          dir1: dT(wT.dir1),
          dir2: dT(wT.dir2),
          colorGradients: wT.colorGradients,
          blendMode: wT.blendMode
        },
        half: [wT.width / 2, wT.height / 2, wT.depth / 2]
      }
    }
    NT.d(wT, {
      d: () => yT
    })
  },
  42568: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      g: () => YT
    });
    var dT = NT(147);
    const yT = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let rT = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      xT = yT;
    new Map, new Map, new Map;

    function YT(TT) {
      var wT;
      return null !== (wT = (0, dT.b)(rT, TT)) && void 0 !== wT ? wT : null
    }

    function GT(TT) {
      var wT;
      return null !== (wT = (0, dT.b)(xT, TT)) && void 0 !== wT ? wT : null
    }
  },
  40156: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      e: () => rT
    });
    const dT = new WeakMap;

    function yT(TT, wT) {
      return dT.set(TT, wT), TT
    }

    function rT(TT) {
      var wT;
      return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
    }
  },
  43348: (TT, wT, NT) => {
    function dT(TT, wT, NT) {
      return new Promise((dT => {
        const yT = setTimeout((() => {
            rT(), dT(null)
          }), NT),
          rT = wT((() => {
            clearTimeout(yT);
            const wT = TT();
            dT(null === wT ? null : function(TT) {
              if (0 === TT.width || 0 === TT.height) return null;
              const wT = document.createElement("canvas");
              wT.width = TT.width, wT.height = TT.height;
              const NT = wT.getContext("2d");
              return NT ? (NT.drawImage(TT, 0, 0), wT) : null
            }(wT))
          }))
      }))
    }
    NT.d(wT, {
      c: () => dT
    })
  },
  39589: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      f: () => rT
    });
    const dT = 4e5,
      yT = 2;

    function rT(TT, wT, NT) {
      let [rT, xT] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [TT, wT], YT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dT, GT = Math.min(Number.isFinite(NT) && NT > 0 ? NT : 1, yT);
      const oT = Math.max(0, rT, TT) * Math.max(0, xT, wT) * GT * GT;
      return oT > YT && (GT *= Math.sqrt(YT / oT)), [Math.max(1, Math.floor(Math.max(0, TT) * GT)), Math.max(1, Math.floor(Math.max(0, wT) * GT))]
    }
  },
  53329: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      WasmPreviewHost: () => nw,
      pageBuiltInAnimationPack: () => mT,
      pagePreviews: () => Vw,
      previewModule: () => ww
    });
    var dT = NT(3213),
      yT = NT(732);
    const rT = "[bloxd-wasm-client]";

    function xT(TT) {
      const wT = {
        wasm: "unknown",
        client: String(yT.c)
      };
      try {
        var NT;
        wT.wasm = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.Pm()) && void 0 !== NT ? NT : wT.wasm
      } catch {}
      return wT
    }
    async function YT(TT) {
      if (TT.length < 2 || 31 !== TT[0] || 139 !== TT[1]) return TT;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: wT
        } = await Promise.resolve().then((() => NT(5477)));
        return wT(TT)
      }
      const wT = new Blob([TT]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(wT).arrayBuffer())
    }

    function GT(TT, wT, dT, yT) {
      Promise.resolve().then((() => NT(39829))).then((NT => {
        let {
          reportDataLoadFailure: rT
        } = NT;
        rT(TT, wT, dT, yT)
      }), (wT => {
        console.warn(`${rT} ${TT} didn't load, and the report couldn't be sent`, dT.error, wT)
      }))
    }
    const oT = [3e4, 12e4, 3e5];
    class VT {
      constructor(TT) {
        this.deps = TT, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((TT => {
          this.resolveSet = TT
        }))
      }
      provide(TT) {
        return this.loading ??= this.load(TT), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(TT) {
        if (null !== this.setBytes) {
          if (TT.uTT(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const wT = this.instance,
          NT = xT(TT),
          dT = await async function(TT, wT) {
            let NT;
            try {
              NT = await TT()
            } catch (dT) {
              return {
                stage: "fetch",
                error: dT
              }
            }
            try {
              return wT(NT) ? null : {
                stage: "decode",
                error: null
              }
            } catch (dT) {
              return {
                stage: "decode",
                error: dT
              }
            }
          }((() => this.deps.fetch()), (NT => {
            if (wT !== this.instance) return this.setBytes = NT, !0;
            const dT = TT.uTT(NT);
            return dT && (this.setBytes = NT, this.resolveSet(NT)), dT
          }));
        if (null !== dT && wT === this.instance) {
          if ("fetch" === dT.stage) {
            this.loading = null;
            const NT = oT[this.retries++];
            void 0 !== NT && this.deps.later((() => {
              wT === this.instance && this.provide(TT)
            }), NT)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(dT, NT))
        }
      }
    }
    let hT = null;

    function mT() {
      return hT ??= new VT({
        fetch: async () => YT(await (0, dT.L)(WT(), {
          priority: "low"
        })),
        onFailed: (TT, wT) => {
          GT("builtInAnimations", WT(), TT, wT)
        },
        later: (TT, wT) => {
          setTimeout(TT, wT)
        }
      }), hT
    }

    function WT() {
      return NT(53335)
    }
    var BT = NT(3207),
      FT = NT(1424),
      RT = NT(999),
      ST = NT(997),
      AT = NT(2341),
      DT = NT(7249),
      MT = NT(39746),
      uT = NT(39788),
      fT = NT(42070),
      kT = (NT(39871), NT(39583)),
      XT = NT(39943),
      UT = NT(39954),
      lT = NT(39962),
      bT = NT(39760),
      gT = NT(42119),
      eT = NT(42128),
      LT = NT(39740),
      ET = NT(41978),
      iT = NT(42016),
      cT = NT(39995),
      KT = NT(42025),
      jT = NT(42081),
      PT = NT(39620),
      qT = NT(39548),
      zT = NT(3202),
      sT = NT(39589);
    const aT = "[bloxd-previews]",
      pT = "their module trapped elsewhere",
      nT = "it has no renderer build",
      vT = 0,
      JT = 1,
      OT = 2,
      CT = 3,
      ZT = 1,
      IT = 2,
      tT = 3,
      QT = 0,
      HT = 1,
      Tw = 2;

    function ww(TT) {
      const wT = TT,
        NT = (0, MT.eb)(TT),
        dT = (0, MT.t)(TT);
      return null !== NT && null !== dT && "function" === typeof wT.WTT && "function" === typeof wT.STT && "function" === typeof wT.MTT && "function" === typeof wT.fTT ? wT : null
    }

    function Nw() {
      return NT(53339)
    }
    async function dw(TT, wT, dT) {
      var yT;
      let rT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === TT && (0, LT.B)();
      const YT = await (0, LT.S)();
      if (null === YT || (0, MT.x)(YT) || (0, LT.d)()) return;
      const GT = "webgpu" === YT.backend;
      if (!GT && "lost" !== TT) return;
      const oT = GT && (0, ST.s)(YT.adapter, null !== dT && void 0 !== dT ? dT : null, "lost" === TT, rT),
        VT = null !== (yT = "lost" === TT ? (0, uT.g)((0, BT.R)() ? (0, MT.eb)((0, BT.B)()) : null) : void 0) && void 0 !== yT ? yT : wT,
        hT = GT ? (0, MT.wb)(TT, void 0, (0, uT.b)(VT)) : (0, AT.n)() ? null : AT.g;
      if (null === hT) {
        (0, LT.r)();
        try {
          await async function(TT, wT, dT, yT, rT) {
            let {
              restoreLost: YT,
              adapterRemembered: GT
            } = rT;
            const oT = (0, BT.R)(),
              {
                flushCrashReports: VT,
                reportRenderReload: hT
              } = await Promise.resolve().then((() => NT(39829)));
            hT(TT.backend, yT, xT(oT ? (0, BT.B)() : null), {
              from: "home",
              cause: wT,
              restoreLost: YT,
              adapterRemembered: GT,
              ...yw(TT, wT, dT)
            }), await VT(iT.c)
          }(YT, TT, VT, null !== dT && void 0 !== dT ? dT : "start_failed" === TT ? 0 : 1, {
            restoreLost: rT,
            adapterRemembered: oT
          })
        } catch (WT) {
          console.warn(`${aT} ${YT.backend} failed at home (${TT}), and its report couldn't be sent`, WT)
        }(0, iT.h)()
      } else {
        var mT;
        const wT = yw(YT, TT, VT),
          dT = `${GT?"WebGPU":"WebGL"} failed at home (${TT}${void 0===wT.error?"":`: ${wT.error instanceof Error?wT.error.message:(0,qT.f)(wT.error)}`}) and ${hT}`;
        console.warn(`${aT} ${dT}: the previews stop`, null !== (mT = wT.error) && void 0 !== mT ? mT : ""), (0, LT.u)({
          why: dT,
          webgpu: GT
        });
        try {
          const {
            countRenderLost: dT
          } = await Promise.resolve().then((() => NT(39829)));
          dT(TT, wT.error, wT.context)
        } catch (FT) {
          console.warn(`${aT} ${YT.backend} failed at home (${TT}), and its count couldn't be sent`, FT)
        }
      }
    }

    function yw(TT, wT, NT) {
      let {
        adapter: dT
      } = TT;
      return {
        error: NT,
        context: {
          adapter: dT,
          boundAtMs: "start_failed" === wT ? null : (0, LT.M)(),
          indirectHangs: (0, LT.F)(),
          restoresSkipped: (0, LT.O)()
        }
      }
    }
    let rw = nT;
    async function xw(TT) {
      if (!(0, BT.R)()) {
        await (null === TT || void 0 === TT ? void 0 : TT("renderer pick", {
          longStep: !0
        }));
        const wT = await (0, LT.S)();
        if (null === wT) return rw = nT, null;
        if ((0, MT.x)(wT)) return rw = function(TT) {
          return (0, MT.z)(TT) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${TT.missing.join(", ")}`
        }(wT), null;
        const NT = await wT.load();
        if (await (null === TT || void 0 === TT ? void 0 : TT("renderer instantiation", {
            longStep: !0
          })), await (0, ET.d)(NT), !(0, BT.R)()) return rw = `its ${wT.backend} renderer build didn't load`, null
      }
      const wT = ww((0, BT.B)());
      return null === wT && (rw = "its module has no previews"), wT
    }
    class Yw {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.page = TT, this.host = wT, this.id = NT, this.canvas = dT, this.size = yT, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const xT = {
            ...rT.images,
            glbUrl: TT => {
              var wT;
              return null !== (wT = this.models.drawnUrl(TT)) && void 0 !== wT ? wT : rT.images.glbUrl(TT)
            }
          },
          YT = wT => TT.modelFile(wT);
        this.images = new fT.e(xT, (TT => {
          console.warn(`${aT} image ${TT.key.kind}:${TT.key.index}:${TT.key.word} failed`, TT.error)
        }), {
          fetchFile: YT,
          fetchImage: wT => TT.imageFile(wT)
        }), TT.startModels(), this.models = new XT.h(rT.files, ((wT, NT) => TT.buildModel(wT, NT)), (TT => {
          console.warn(`${aT} model file ${TT.file} (${TT.url}) failed`, TT.error)
        }), {
          fetchFile: YT,
          onWritten: (TT, wT) => {
            this.images.glbWritten(TT, wT)
          },
          onTaken: (TT, wT) => {
            this.images.glbTaken(TT, wT)
          }
        }), this.write = (TT, wT, NT) => {
          if (this.closed) return !0;
          if (TT === XT.e) {
            const TT = new DataView(NT.buffer, NT.byteOffset, lT.b),
              dT = TT.getUint32(0, !0),
              yT = TT.getUint32(lT.f, !0),
              rT = this.page.hostCall(Tw, (() => this.host.wNT(this.id, dT, wT, NT.subarray(lT.b))));
            return this.outcomes.push([yT, rT]), !0
          }
          return TT === fT.d && (this.page.hostCall(void 0, (() => {
            this.host.dNT(this.id, NT)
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
      resize(TT, wT, NT, dT) {
        if (this.closed) return;
        const [yT, rT] = (0, sT.f)(TT, wT, this.page.dpr(), NT, dT);
        yT === this.size[0] && rT === this.size[1] || (this.size = [yT, rT], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, yT, rT)
        })), this.changed())
      }
      setMob(TT, wT, NT, dT) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.oNT(this.id, TT, wT, NT, dT))))
      }
      setPet(TT, wT, NT, dT) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.mNT(this.id, TT, wT, NT, dT))))
      }
      setPlayer(TT, wT, NT) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.xNT(this.id, TT, wT, NT))))
      }
      setCompanions(TT) {
        var wT;
        let {
          pet: NT,
          aura: dT
        } = TT;
        if (this.closed) return;
        const yT = null !== (wT = null === NT || void 0 === NT ? void 0 : NT.model) && void 0 !== wT ? wT : -1,
          rT = new Float64Array(NT ? [NT.scale, ...NT.offset, NT.yawOffset, NT.bobAmplitude, NT.bobHz] : []),
          xT = new Float64Array(dT ? [...dT.offset, ...dT.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var TT, wT;
          this.host.rNT(this.id, yT, rT, null !== (TT = null === NT || void 0 === NT ? void 0 : NT.flyClip) && void 0 !== TT ? TT : "", null !== (wT = null === dT || void 0 === dT ? void 0 : dT.opts) && void 0 !== wT ? wT : "", xT)
        }))
      }
      setNametag(TT, wT, NT) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.VNT(this.id, TT, wT, NT)
        })))
      }
      setFigure(TT, wT, NT, dT) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.YNT(this.id, TT, wT, NT, dT))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const TT = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === TT || TT.length < 3 ? null : {
          alpha: TT[0],
          beta: TT[1],
          radius: TT[2]
        }
      }
      setOrbit(TT) {
        let {
          alpha: wT,
          beta: NT,
          radius: dT
        } = TT;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.hNT(this.id, wT, NT, dT)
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
      setParked(TT) {
        this.closed || TT === this.parked || (this.parked = TT, TT ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(TT) {
        this.closed || TT === this.still || (this.still = TT, TT || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((TT => {
          this.settled.push(TT)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, gT.g)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, kT.l)(), this.page.wake()
      }
      endRestage() {
        var TT;
        this.restaging = !1, null === (TT = this.restageHold) || void 0 === TT || TT.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [TT, wT] of this.outcomes) {
          const NT = wT === QT ? [] : [wT === HT ? TT : (TT | XT.g) >>> 0];
          this.models.taken(TT, NT)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(TT) {
        let wT = !1;
        if (TT) {
          const TT = this.host.FNT(this.id);
          for (const wT of TT) this.models.request(wT);
          const NT = this.host.BNT(this.id);
          NT.length > 0 && this.images.onEvent(NT), wT = TT.length > 0 || NT.length > 0
        }
        this.changedSinceFrame = !1;
        const NT = wT || this.loading;
        this.quiet = NT ? 0 : this.quiet + 1, NT ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(TT) {
        this.page.hostCall(void 0, (() => {
          const wT = this.host.close(this.id);
          wT.length > 0 && this.images.onEvent(wT), this.page.isTrapped || TT.MTT(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const TT = this.settled;
        this.settled = [];
        for (const wT of TT) wT()
      }
    }
    class Gw {
      constructor(TT) {
        this.deps = TT, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = nT, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: TT => {
            this.modelsFailed(TT)
          },
          onWorkerLost: TT => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${aT} a model worker was lost: ${TT}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.zm = {
          setShaderPack: (TT, wT, NT, dT, yT) => this.takeShaderPack((rT => rT.v_(TT, wT, NT, dT, yT))),
          setShaderPackPreset: (TT, wT) => this.takeShaderPack((NT => NT.mq(TT, wT)))
        }, this.frame = TT => {
          this.frameId = null;
          const wT = this.host;
          if (!(null === wT || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(TT)) try {
              this.drawFrame(wT, TT)
            } catch (NT) {
              if (!this.stopIfTrapped(NT) && (this.stop(`their frame threw: ${(0,qT.f)(NT)}`), (0, MT.C)(NT))) return void this.deps.onRenderFailed("frames_refused", NT);
              console.warn(`${aT} the previews stopped: their frame threw`, NT)
            } else this.startFrames()
        }, TT.pack.onChange((() => {
          this.packChanged()
        })), TT.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const TT of this.previews.values()) TT.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const TT of this.previews.values()) TT.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var TT, wT;
        return null !== (TT = null === (wT = this.host) || void 0 === wT ? void 0 : wT.attached()) && void 0 !== TT && TT
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((TT, wT) => TT + wT), 0) / this.costs.length
      }
      async bindSession(TT, wT, NT) {
        const dT = this.binding,
          yT = this.sessionEnds;
        try {
          const rT = this.hostOf(TT);
          if (!rT.NNT()) {
            const wT = (0, KT.d)().sampleCount,
              xT = await NT(wT);
            if (this.sessionEnds !== yT) return this.keepRendererOfEndedSession(TT, rT, xT, wT, dT), wT;
            if (!rT.qwT(xT)) throw new Error("the page has a renderer already");
            (0, LT.y)(performance.now()), this.samples = wT, (0, jT.d)((0, MT.t)(TT))
          }
          if (!rT.attach(wT)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === dT && this.endBinding()
        }
      }
      keepRendererOfEndedSession(TT, wT, NT, dT, yT) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== yT) try {
          NT.free()
        } catch (rT) {
          console.warn(`${aT} an ended session's renderer didn't free`, rT)
        } else wT.qwT(NT) && ((0, LT.y)(performance.now()), this.samples = dT, (0, jT.d)(this.registryOf(TT)))
      }
      async beginSession() {
        var TT;
        let wT = () => {};
        const NT = new Promise((TT => {
          wT = TT
        }));
        this.binding = {
          done: NT,
          release: wT
        }, await (null === (TT = this.opening) || void 0 === TT ? void 0 : TT.catch((() => null)));
        const dT = this.pageCanvas;
        return this.pageCanvas = null, dT
      }
      endSession(TT) {
        var wT, NT;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = TT, this.endBinding(), TT) {
          try {
            var dT;
            null === (dT = this.host) || void 0 === dT || dT.detach()
          } catch (yT) {
            return void console.warn(`${aT} the session's core kept the page's renderer`, yT)
          }!0 === (null === (wT = this.host) || void 0 === wT ? void 0 : wT.attached()) && console.warn(`${aT} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (NT = this.host) || void 0 === NT ? void 0 : NT.NNT()) && (0, jT.d)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(TT) {
        return this.idleListeners.add(TT), this.noteIdle(), () => {
          this.idleListeners.delete(TT)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const TT = [...this.idleListeners];
        this.idleListeners.clear();
        for (const NT of TT) try {
          NT()
        } catch (wT) {
          console.warn(`${aT} a wait for the previews to close threw`, wT)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const TT = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, jT.d)(null);
        try {
          null === TT || void 0 === TT || TT.free()
        } catch (wT) {
          console.warn(`${aT} the previews' host didn't free as the core recycled`, wT)
        }
        return !0
      }
      endBinding() {
        var TT;
        null === (TT = this.binding) || void 0 === TT || TT.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(TT, wT, NT, dT) {
        const yT = await this.renderingHost(),
          rT = this.module;
        if (null === yT || null === rT) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(yT), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(rT)
        }));
        const xT = this.nextId++,
          YT = this.deps.createCanvas(),
          [GT, oT] = (0, sT.f)(wT, NT, this.deps.dpr(), dT);
        YT.width = GT, YT.height = oT;
        if (!this.guarded((() => (rT.STT(xT, YT), yT.open(xT, GT, oT, TT))))) throw this.hostCall(void 0, (() => {
          rT.MTT(xT)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const VT = new Yw(this, yT, xT, YT, [GT, oT], this.deps);
        return this.previews.set(xT, VT), this.startFrames(), VT
      }
      prefetch(TT) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(TT) : Promise.resolve(this.module)).then((async wT => {
          null !== wT && (await (null === TT || void 0 === TT ? void 0 : TT("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(TT) {
        return this.prefetchedOr(TT, this.deps.fetchModel)
      }
      imageFile(TT) {
        return this.prefetchedOr(TT, dT.L)
      }
      prefetchedOr(TT, wT) {
        const NT = this.prefetchedFiles.get(TT);
        return void 0 === NT ? wT(TT) : NT.catch((() => wT(TT)))
      }
      async prefetchPlayerFiles() {
        const TT = this.deps.playerFile().then((TT => this.deps.files.url(TT))),
          wT = await Promise.all([TT, this.deps.images.lifeformAtlasUrl(gT.d)]).catch((() => null));
        if (null === wT) return;
        const [NT, dT] = wT, yT = (TT, wT) => {
          if (null === TT) return;
          const NT = wT(TT);
          this.prefetchedFiles.set(TT, NT), NT.catch((() => {
            this.prefetchedFiles.delete(TT)
          }))
        };
        yT(NT, (TT => this.modelFile(TT))), yT(dT, (TT => this.imageFile(TT)))
      }
      loadModule(TT) {
        return this.moduleLoad ??= this.deps.loadModule(TT).then((TT => (null === TT && (this.moduleLoad = null), TT)), (TT => {
          throw this.moduleLoad = null, TT
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((TT => {
          throw this.animationTable = null, TT
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((TT => (this.modelsFailed(TT), () => new Promise((() => {})))))
      }
      buildModel(TT, wT) {
        return this.startModels(), this.models.then((NT => NT(TT, wT))).then((TT => this.unavailable ? new Promise((() => {})) : TT))
      }
      restartModelsIfFailed() {
        const TT = [...this.previews.values()].some((TT => !TT.idleParked));
        !this.unavailable || this.modelsRestarted || TT || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(TT) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${aT} the model workers didn't start: models won't draw in the previews`, TT))
      }
      called(TT) {
        return 0 !== TT && this.logError(TT, 0), TT
      }
      closePreview(TT) {
        this.previews.delete(TT.id), null !== this.module && TT.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(TT) {
        if (null !== this.module && this.module !== TT) throw new Error("a second renderer module on one page");
        return this.module = TT, null === this.host && (this.host = this.guarded((() => new TT.WTT)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: TT
        } = this;
        null !== TT && this.outsideCall("the game's start or end", (() => {
          TT.GNT(this.deps.game.inGame())
        }))
      }
      takeShaderPack(TT) {
        return this.shaderPackCall = TT, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: TT,
          shaderPackCall: wT
        } = this;
        null !== TT && null !== wT && (this.outsideCall("the shader pack's hand-over", (() => {
          wT(TT) || console.warn(`${aT} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(TT, wT) {
        try {
          this.hostCall(void 0, wT)
        } catch (NT) {
          this.stop(`${TT} threw: ${(0,qT.f)(NT)}`), console.warn(`${aT} the previews stopped: ${TT} threw`, NT)
        }
      }
      async loadAnimations(TT) {
        const wT = xT(null),
          NT = this.module;
        try {
          wT.wasm = null === NT ? wT.wasm : this.hostCall(wT.wasm, (() => NT.Pm()))
        } catch {}
        let dT, yT;
        try {
          dT = await this.fetchAnimationTable()
        } catch (rT) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: rT
          }, wT)
        }
        if (!this.settleIfTrapped()) {
          try {
            yT = TT.yNT(dT)
          } catch (rT) {
            if (this.stopIfTrapped(rT)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: rT
            }, wT)
          }
          yT || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, wT)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = pT, null;
        const TT = this.host;
        return null !== TT && this.guarded((() => TT.NNT())) ? TT : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var TT;
        const wT = null !== (TT = this.module) && void 0 !== TT ? TT : await this.loadModule();
        if (null === wT) return this.noHostWhy = rw, null;
        const NT = this.hostOf(wT),
          dT = () => this.guarded((() => NT.NNT()));
        if (dT()) return NT;
        const yT = (0, LT.K)();
        if (null !== yT || (0, LT.d)()) return this.noHostWhy = null !== yT ? `its renderer was lost at home: ${yT.why}` : "it is reloading", null;
        const rT = this.deps.createCanvas();
        rT.width = 1, rT.height = 1;
        const xT = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = pT, null;
        const YT = (0, KT.d)().sampleCount;
        let GT;
        try {
          GT = await (0, MT.F)(wT, "previewRenderer", rT, YT, PT.e, xT)
        } catch (oT) {
          throw oT instanceof bT.c ? this.stopForTrap(oT) : (0, MT.E)(oT) && await this.deps.onRenderFailed("start_failed", oT), oT
        }
        return this.guarded((() => NT.qwT(GT))) ? ((0, LT.y)(performance.now()), this.samples = YT, this.pageCanvas = rT, (0, jT.d)(this.registryOf(wT)), NT) : dT() ? NT : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const TT of this.previews.values())
          if (!TT.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(TT, wT) {
        for (const xT of this.previews.values()) xT.feed();
        if (this.stopped) return;
        this.module.fTT(this.deps.heldLow());
        const NT = this.deps.now(),
          dT = TT.frame(wT);
        this.costs.push(this.deps.now() - NT), this.costs.length > 120 && this.costs.shift();
        const yT = 0 !== (256 & dT),
          rT = 255 & dT;
        this.lastFrameDrew = 0 !== (512 & dT);
        for (const xT of this.previews.values()) {
          if (this.stopped) return;
          xT.collect(yT)
        }
        if (!this.stopped) {
          if (0 !== (512 & dT) && this.deps.onDrew(), yT) {
            const wT = TT.WNT();
            for (let TT = 0; TT + 1 < wT.length; TT += 2) wT[TT] === DT.F.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(wT[TT], wT[TT + 1])
          }
          if (rT === ZT) {
            const wT = TT.HwT(),
              NT = wT[2] === DT.fd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${NT})`), void this.deps.onRenderFailed(NT, void 0, wT[1], wT[2] === DT.fd.RESTORE_LOST)
          }
          if (rT === IT) return this.stop(`renderer error ${TT.twT()} (detail ${TT.QwT()})`), void this.deps.onFatal(TT.twT(), TT.QwT());
          if (rT === tT) return this.stop("the page's renderer went with its session"), void console.warn(`${aT} the previews stopped: the page's renderer went with its session`);
          (0, RT.d)(wT), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? pT : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, LT.d)() && null === (0, LT.K)()
      }
      get isTrapped() {
        return null !== this.module && ((0, bT.g)(this.module) || "failed" === (0, BT.x)())
      }
      hostCall(TT, wT) {
        if (this.settleIfTrapped()) return TT;
        try {
          return wT()
        } catch (NT) {
          if (this.stopIfTrapped(NT)) return TT;
          throw NT
        }
      }
      guarded(TT) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return TT()
        } catch (wT) {
          throw this.stopIfTrapped(wT), wT
        }
      }
      registryOf(TT) {
        return {
          FTT: (wT, NT) => {
            this.hostCall(void 0, (() => {
              TT.FTT(wT, NT)
            }))
          },
          DTT: wT => {
            this.hostCall(void 0, (() => {
              TT.DTT(wT)
            }))
          },
          ...void 0 === TT.ATT ? {} : {
            ATT: (wT, NT) => {
              this.hostCall(void 0, (() => {
                var dT;
                null === (dT = TT.ATT) || void 0 === dT || dT.call(TT, wT, NT)
              }))
            }
          },
          ...void 0 === TT.BTT ? {} : {
            BTT: wT => {
              this.hostCall(void 0, (() => {
                var NT;
                null === (NT = TT.BTT) || void 0 === NT || NT.call(TT, wT)
              }))
            }
          },
          ...void 0 === TT.RNT ? {} : {
            RNT: (wT, NT, dT, yT) => {
              this.hostCall(void 0, (() => {
                var rT;
                null === (rT = TT.RNT) || void 0 === rT || rT.call(TT, wT, NT, dT, yT)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(pT), (0, jT.d)(null)), !0)
      }
      stopIfTrapped(TT) {
        return !(null === this.module || !(0, bT.j)(this.module, TT)) && (this.stopForTrap(TT), !0)
      }
      stopForTrap(TT) {
        this.stop(`their module trapped: ${(0,qT.f)(TT)}`), (0, jT.d)(null), (0, zT.e)("previews", TT)
      }
      stop(TT) {
        this.stopped = !0, this.stopCause ??= TT;
        for (const wT of this.previews.values()) wT.abandon();
        this.noteIdle()
      }
      logError(TT, wT) {
        const NT = `${TT}:${wT}`;
        this.loggedErrors.has(NT) || (this.loggedErrors.add(NT), console.warn(`${aT} error ${TT} (detail ${wT})`))
      }
    }
    let ow = null;

    function Vw() {
      return ow ??= new Gw(function() {
        const TT = (0, UT.r)(FT.clientSideServerUrls.staticUrl, {
          packUrl: TT => {
            var wT, NT;
            return null !== (wT = null === (NT = gT.f.current) || void 0 === NT ? void 0 : NT.modelUrl(TT)) && void 0 !== wT ? wT : null
          }
        });
        return {
          loadModule: xw,
          startModels: async TT => {
            const {
              pageModelPool: wT
            } = await NT.e(57).then((() => NT(54438))), {
              pool: dT
            } = wT(TT);
            return (TT, wT) => dT.build(TT, wT)
          },
          fetchAnimations: async () => YT(await (0, dT.L)(Nw())),
          playerFile: async () => (await (0, UT.q)()).PLAYER_FILE,
          onAnimationsFailed: (TT, wT) => {
            GT("previewAnimations", Nw(), TT, wT)
          },
          provideBuiltInAnimationPack: TT => {
            mT().provide(TT)
          },
          openExtras: LT.I,
          files: TT,
          images: (0, gT.i)((0, fT.m)(TT.url), (() => gT.f.current)),
          pack: gT.f,
          game: eT.e,
          fetchModel: TT => (0, UT.k)(TT),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: TT => requestAnimationFrame(TT),
          cancelFrame: TT => {
            cancelAnimationFrame(TT)
          },
          onRenderFailed: dw,
          onFatal: (TT, wT) => {
            console.error(`${aT} the previews stopped: renderer error ${TT} (detail ${wT})`)
          },
          onDeviceLost: () => {
            (0, LT.J)() === cT.b.webgpu && ((0, uT.e)((0, BT.R)() ? (0, MT.eb)((0, BT.B)()) : null), ST.I.lost())
          },
          onDrew: () => {
            ST.I.drew(), (0, kT.p)()
          },
          frameDue: kT.u,
          heldLow: kT.s
        }
      }()), ow
    }
    var hw = NT(716),
      mw = NT(40156);
    const Ww = {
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
      Bw = "[bloxd-previews]";

    function Fw(TT, wT) {
      const {
        canvas: NT
      } = wT;
      NT.style.width = "100%", NT.style.height = "100%", NT.style.display = "block", TT.appendChild(NT)
    }

    function Rw(TT) {
      const wT = TT.getBoundingClientRect();
      return [wT.width, wT.height]
    }
    const Sw = new WeakSet;

    function Aw(TT) {
      const wT = (0, mw.e)(TT),
        NT = null === wT ? -1 : Mw(wT);
      return -1 !== NT ? NT : (Sw.has(TT) || (Sw.add(TT), console.warn(`${Bw} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Dw(TT) {
      return null === TT ? -1 : Mw(TT)
    }

    function Mw(TT) {
      var wT;
      return null !== (wT = Ww[TT]) && void 0 !== wT ? wT : -1
    }
    var uw = NT(43344),
      fw = NT(42568),
      kw = NT(44075);
    class Xw {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(TT, wT) {
        const NT = void 0 === TT ? null : (0, fw.g)(TT),
          dT = void 0 === wT ? null : (0, fw.e)(wT);
        return NT === this.pet && dT === this.aura || (this.pet = NT, this.aura = dT, this.companions = {
          pet: NT && Uw(NT),
          aura: dT && lw(dT)
        }), this.companions
      }
    }

    function Uw(TT) {
      var wT;
      const NT = kw.COSMETIC_MODEL_KEYS.get(TT.model);
      if (void 0 === NT) return console.warn(`[bloxd-previews] pet model ${TT.model} isn't a Player attachment model`), null;
      const {
        scale: dT,
        followOffset: yT,
        yawOffset: rT,
        bobAmplitude: xT,
        bobHz: YT,
        clips: GT
      } = TT;
      return {
        model: NT,
        scale: dT,
        offset: yT,
        yawOffset: rT,
        bobAmplitude: xT,
        bobHz: YT,
        flyClip: null !== (wT = null === GT || void 0 === GT ? void 0 : GT.fly) && void 0 !== wT ? wT : null
      }
    }

    function lw(TT) {
      const {
        opts: wT,
        half: NT
      } = (0, uw.d)(TT);
      return {
        opts: JSON.stringify(wT),
        offset: TT.offset,
        half: NT
      }
    }
    var bw = NT(5278),
      gw = NT(39695),
      ew = NT(43348),
      Lw = NT(5825);
    const Ew = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class iw {
      constructor(TT, wT, NT, dT, yT) {
        this.onDrawn = yT, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, TT(NT.width, dT[1], dT).then((TT => {
          if (this.closed) return void TT.close();
          Fw(wT, TT);
          const {
            style: NT
          } = TT.canvas;
          NT.position = "absolute", NT.top = "0", NT.visibility = "hidden", this.preview = TT, this.apply()
        })).catch((TT => {
          console.error(`${Bw} couldn't open a lineup figure`, TT)
        }))
      }
      isDrawn(TT) {
        return this.loaded && this.given === TT
      }
      update(TT, wT, NT, dT, yT, rT) {
        this.figure = TT, this.emote = wT, this.shown = NT, this.order = dT, this.span = yT, this.lineup = rT, this.apply()
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.preview) || void 0 === TT || TT.close(), this.preview = null
      }
      apply() {
        var TT;
        const {
          preview: wT,
          figure: NT,
          lineup: dT
        } = this;
        if (null === wT || null === NT) return;
        this.given !== NT ? (this.given = NT, this.loaded = !1, this.setFigure(wT, NT), wT.untilSettled().then((() => {
          this.given !== NT || this.closed || wT.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(wT, NT);
        const {
          left: yT,
          width: rT
        } = this.span;
        wT.resize(rT, dT[1], dT);
        const {
          style: xT
        } = wT.canvas;
        xT.top = -(null !== (TT = NT.lift) && void 0 !== TT ? TT : 0) * dT[1] + "px", xT.left = `${yT}px`, xT.width = `${rT}px`, xT.zIndex = this.order, xT.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(TT, wT) {
        var NT;
        this.givenEmote = this.emote;
        const dT = null === wT.uE ? 0 : null !== (NT = (0, Lw.d)(wT.uE)) && void 0 !== NT ? NT : 0,
          yT = null === this.emote ? Aw(wT.animation) : Dw(this.emote);
        TT.setFigure(function(TT) {
          return JSON.stringify(Object.fromEntries(TT.cosmetics))
        }(wT), dT, yT, wT.size)
      }
    }
    class Kw {
      constructor(TT, wT) {
        this.open = wT, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Rw(TT), this.layer = document.createElement("div");
        const {
          style: NT
        } = this.layer;
        NT.position = "relative", NT.isolation = "isolate", NT.overflow = "hidden", NT.width = "100%", NT.height = "100%", NT.pointerEvents = "none", TT.appendChild(this.layer)
      }
      show(TT) {
        this.view = TT, this.place()
      }
      resize(TT, wT) {
        this.size = [TT, wT], this.place()
      }
      close() {
        for (const TT of this.figures) TT.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: TT,
          shown: wT,
          emotes: NT
        } = this.view;
        for (const yT of this.figures.splice(TT.length)) yT.close();
        const {
          size: dT
        } = this;
        TT.forEach(((yT, rT) => {
          var xT, YT;
          const GT = function(TT, wT, NT, dT) {
            let [yT, rT] = dT;
            const xT = (TT + .5) * yT / wT,
              YT = Math.min(Math.max(yT / wT, 2 * NT * rT), 2 * Math.max(xT, yT - xT));
            return {
              left: xT - YT / 2,
              width: YT
            }
          }(rT, TT.length, function(TT) {
            let {
              animation: wT,
              size: NT
            } = TT;
            const {
              aimed: dT,
              ready: yT
            } = Ew;
            return (Aw(wT) === Ww.gunAimed ? dT : yT) * NT
          }(yT), dT);
          this.figures[rT] ??= new iw(this.open, this.layer, GT, dT, (() => {
            this.checkDrawn()
          })), this.figures[rT].update(yT, null !== (xT = null === NT || void 0 === NT ? void 0 : NT[rT]) && void 0 !== xT ? xT : null, null !== (YT = wT[rT]) && void 0 !== YT && YT, function(TT, wT) {
            return String(Math.round(1e3 * TT) + wT)
          }(yT.size, rT), GT, dT)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: TT
        } = this;
        var wT;
        TT.figures.every(((wT, NT) => !TT.shown[NT] || this.figures[NT].isDrawn(wT))) && this.drawnView !== TT && (this.drawnView = TT, null === (wT = TT.onDrawn) || void 0 === wT || wT.call(TT))
      }
    }
    const jw = new Uint32Array(5);

    function Pw(TT) {
      return hw.g.indexOf(TT)
    }
    class qw {
      constructor(TT, wT) {
        this.preview = TT, this.showView = wT
      }
      show(TT) {
        this.showView(this.preview, TT)
      }
      resize(TT, wT) {
        this.preview.resize(TT, wT)
      }
      close() {
        this.preview.close()
      }
    }
    class zw {
      constructor(TT) {
        this.preview = TT, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = jw, this.tunings = new Xw, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, bw.d)(TT), this.dev = {
          canvas: () => TT.canvas,
          captureFrame: wT => (0, ew.c)((() => TT.isClosed ? null : TT.canvas), kT.e, wT),
          isolateHead: () => {
            console.warn(`${Bw} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${Bw} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${Bw} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = TT.untilSettled().then((() => {
          if (TT.isStopped) throw new Error(`${Bw} the previews stopped before the character drew: ${TT.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(TT, wT) {
        this.cosmetics[TT] = wT, this.apply()
      }
      setArmour(TT) {
        TT.length === this.armour.length && TT.every(((TT, wT) => TT === this.armour[wT])) || (this.armour = TT, this.apply())
      }
      setParked(TT) {
        this.preview.setParked(TT)
      }
      setStill(TT) {
        this.preview.setStill(TT)
      }
      setNametag(TT) {
        var wT;
        if (this.nametag = TT, null === (wT = this.stopRasteringNametag) || void 0 === wT || wT.call(this), this.stopRasteringNametag = null, null === TT || void 0 === TT || !TT.name) return void this.preview.setNametag("", "null", "null");
        const NT = () => {
          this.preview.setNametag(TT.name, JSON.stringify(TT.nameColour), JSON.stringify(TT.ranks))
        };
        gw.i.untilLoadedFor(TT.name).then((() => {
          this.nametag !== TT || this.preview.isClosed || (NT(), this.stopRasteringNametag = (0, gw.g)(NT))
        }))
      }
      playEmote(TT) {
        null === TT || TT !== this.emote ? (this.emote = TT, this.apply()) : this.preview.replay()
      }
      untilDrawn(TT) {
        return this.preview.untilSettled()
      }
      setOrbit(TT) {
        let {
          yaw: wT,
          pitch: NT,
          radius: dT
        } = TT;
        const yT = this.preview.orbit;
        null !== yT && this.preview.setOrbit({
          alpha: wT,
          beta: NT,
          radius: null !== dT && void 0 !== dT ? dT : yT.radius
        })
      }
      resetCamera() {}
      resize(TT, wT, NT) {
        this.preview.resize(TT, wT, void 0, NT)
      }
      close() {
        var TT;
        null === (TT = this.stopRasteringNametag) || void 0 === TT || TT.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, Dw(this.emote));
        const TT = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        TT !== this.companions && (this.companions = TT, this.preview.setCompanions(TT))
      }
    }

    function sw(TT, wT) {
      let {
        mobType: NT,
        variation: dT,
        animation: yT
      } = wT;
      TT.setMob(Pw(NT), null !== dT && void 0 !== dT ? dT : "", 1, Aw(yT))
    }

    function aw(TT, wT) {
      let {
        mobType: NT,
        variation: dT,
        metaInfo: yT,
        tamed: rT
      } = wT;
      TT.setPet(Pw(NT), dT, yT, rT)
    }
    const pw = {
      player: JT,
      store: OT,
      showcase: CT
    };
    class nw {
      constructor(TT) {
        this.page = TT, this.client = "wasm"
      }
      async openMob(TT) {
        return new qw(await this.open(TT, vT), sw)
      }
      async openPet(TT) {
        return new qw(await this.open(TT, vT), aw)
      }
      openMobLineup(TT) {
        return new Kw(TT, ((TT, wT, NT) => this.page.openPreview(vT, TT, wT, NT)))
      }
      async openCharacter(TT, wT) {
        return new zw(await this.open(TT, pw[wT]))
      }
      async open(TT, wT) {
        const [NT, dT] = Rw(TT), yT = await this.page.openPreview(wT, NT, dT);
        return Fw(TT, yT), yT
      }
    }
  },
  53335: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  53339: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  42110: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42097: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42100: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42090: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42106: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);