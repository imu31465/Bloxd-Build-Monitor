export const id = 82;
export const ids = [82];
export const modules = {
  44460: (OO, yO, EO) => {
    function kO(OO) {
      return void 0 === OO ? void 0 : [OO[0], OO[1], OO[2]]
    }

    function LO(OO) {
      const yO = OO.particles;
      return {
        opts: {
          texture: yO.texture,
          capacity: yO.capacity,
          minLifeTime: yO.minLifeTime,
          maxLifeTime: yO.maxLifeTime,
          minSize: yO.minSize,
          maxSize: yO.maxSize,
          minEmitPower: yO.minEmitPower,
          maxEmitPower: yO.maxEmitPower,
          emitRate: yO.emitRate,
          gravity: kO(yO.gravity),
          dir1: kO(yO.dir1),
          dir2: kO(yO.dir2),
          colorGradients: yO.colorGradients,
          blendMode: yO.blendMode
        },
        half: [yO.width / 2, yO.height / 2, yO.depth / 2]
      }
    }
    EO.d(yO, {
      c: () => LO
    })
  },
  43650: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      g: () => dO
    });
    var kO = EO(118);
    const LO = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let zO = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nO = LO;
    new Map, new Map, new Map;

    function dO(OO) {
      var yO;
      return null !== (yO = (0, kO.e)(zO, OO)) && void 0 !== yO ? yO : null
    }

    function BO(OO) {
      var yO;
      return null !== (yO = (0, kO.e)(nO, OO)) && void 0 !== yO ? yO : null
    }
  },
  41077: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => zO
    });
    const kO = new WeakMap;

    function LO(OO, yO) {
      return kO.set(OO, yO), OO
    }

    function zO(OO) {
      var yO;
      return null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
    }
  },
  44468: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      return new Promise((kO => {
        const LO = setTimeout((() => {
            zO(), kO(null)
          }), EO),
          zO = yO((() => {
            clearTimeout(LO);
            const yO = OO();
            kO(null === yO ? null : function(OO) {
              if (0 === OO.width || 0 === OO.height) return null;
              const yO = document.createElement("canvas");
              yO.width = OO.width, yO.height = OO.height;
              const EO = yO.getContext("2d");
              return EO ? (EO.drawImage(OO, 0, 0), yO) : null
            }(yO))
          }))
      }))
    }
    EO.d(yO, {
      b: () => kO
    })
  },
  40475: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => zO
    });
    const kO = 4e5,
      LO = 2;

    function zO(OO, yO, EO) {
      let [zO, nO] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [OO, yO], dO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kO, BO = Math.min(Number.isFinite(EO) && EO > 0 ? EO : 1, LO);
      const HO = Math.max(0, zO, OO) * Math.max(0, nO, yO) * BO * BO;
      return HO > dO && (BO *= Math.sqrt(dO / HO)), [Math.max(1, Math.floor(Math.max(0, OO) * BO)), Math.max(1, Math.floor(Math.max(0, yO) * BO))]
    }
  },
  54392: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      WasmPreviewHost: () => Yy,
      pageBuiltInAnimationPack: () => VO,
      pagePreviews: () => Qy,
      previewModule: () => yy
    });
    var kO = EO(3174),
      LO = EO(696);
    const zO = "[bloxd-wasm-client]";

    function nO(OO) {
      const yO = {
        wasm: "unknown",
        client: String(LO.b)
      };
      try {
        var EO;
        yO.wasm = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.cV()) && void 0 !== EO ? EO : yO.wasm
      } catch {}
      return yO
    }
    async function dO(OO) {
      if (OO.length < 2 || 31 !== OO[0] || 139 !== OO[1]) return OO;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: yO
        } = await Promise.resolve().then((() => EO(5469)));
        return yO(OO)
      }
      const yO = new Blob([OO]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(yO).arrayBuffer())
    }

    function BO(OO, yO, kO, LO) {
      Promise.resolve().then((() => EO(40734))).then((EO => {
        let {
          reportDataLoadFailure: zO
        } = EO;
        zO(OO, yO, kO, LO)
      }), (yO => {
        console.warn(`${zO} ${OO} didn't load, and the report couldn't be sent`, kO.error, yO)
      }))
    }
    const HO = [3e4, 12e4, 3e5];
    class QO {
      constructor(OO) {
        this.deps = OO, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((OO => {
          this.resolveSet = OO
        }))
      }
      provide(OO) {
        return this.loading ??= this.load(OO), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(OO) {
        if (null !== this.setBytes) {
          if (OO.W4(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const yO = this.instance,
          EO = nO(OO),
          kO = await async function(OO, yO) {
            let EO;
            try {
              EO = await OO()
            } catch (kO) {
              return {
                stage: "fetch",
                error: kO
              }
            }
            try {
              return yO(EO) ? null : {
                stage: "decode",
                error: null
              }
            } catch (kO) {
              return {
                stage: "decode",
                error: kO
              }
            }
          }((() => this.deps.fetch()), (EO => {
            if (yO !== this.instance) return this.setBytes = EO, !0;
            const kO = OO.W4(EO);
            return kO && (this.setBytes = EO, this.resolveSet(EO)), kO
          }));
        if (null !== kO && yO === this.instance) {
          if ("fetch" === kO.stage) {
            this.loading = null;
            const EO = HO[this.retries++];
            void 0 !== EO && this.deps.later((() => {
              yO === this.instance && this.provide(OO)
            }), EO)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(kO, EO))
        }
      }
    }
    let hO = null;

    function VO() {
      return hO ??= new QO({
        fetch: async () => dO(await (0, kO.z)(tO(), {
          priority: "low"
        })),
        onFailed: (OO, yO) => {
          BO("builtInAnimations", tO(), OO, yO)
        },
        later: (OO, yO) => {
          setTimeout(OO, yO)
        }
      }), hO
    }

    function tO() {
      return EO(54395)
    }
    var gO = EO(3171),
      wO = EO(1363),
      bO = EO(928),
      DO = EO(922),
      UO = EO(2264),
      RO = EO(7266),
      KO = EO(40656),
      cO = EO(40686),
      FO = EO(43063),
      fO = (EO(40774), EO(40471)),
      GO = EO(40847),
      ZO = EO(40858),
      vO = EO(40867),
      JO = EO(40665),
      pO = EO(43105),
      mO = EO(43113),
      jO = EO(40648),
      sO = EO(42939),
      oO = EO(42988),
      iO = EO(40896),
      lO = EO(43003),
      TO = EO(43073),
      uO = EO(40519),
      qO = EO(40445),
      xO = EO(3162),
      NO = EO(40475);
    const IO = "[bloxd-previews]",
      YO = "their module trapped elsewhere",
      XO = "it has no renderer build",
      aO = 0,
      CO = 1,
      PO = 2,
      rO = 3,
      WO = 1,
      AO = 2,
      eO = 3,
      SO = 0,
      MO = 1,
      Oy = 2;

    function yy(OO) {
      const yO = OO,
        EO = (0, KO.nb)(OO),
        kO = (0, KO.z)(OO);
      return null !== EO && null !== kO && "function" === typeof yO.Y5 && "function" === typeof yO.O4 && "function" === typeof yO.q4 && "function" === typeof yO.W8 ? yO : null
    }

    function Ey() {
      return EO(54403)
    }
    async function ky(OO, yO, kO) {
      var LO;
      let zO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === OO && (0, jO.B)();
      const dO = await (0, jO.Q)();
      if (null === dO || (0, KO.C)(dO) || (0, jO.i)()) return;
      const BO = "webgpu" === dO.backend;
      if (!BO && "lost" !== OO) return;
      const HO = BO && (0, DO.n)(dO.adapter, null !== kO && void 0 !== kO ? kO : null, "lost" === OO, zO),
        QO = null !== (LO = "lost" === OO ? (0, cO.l)((0, gO.R)() ? (0, KO.nb)((0, gO.D)()) : null) : void 0) && void 0 !== LO ? LO : yO,
        hO = BO ? (0, KO.Eb)(OO, void 0, (0, cO.e)(QO)) : (0, UO.l)() ? null : UO.d;
      if (null === hO) {
        (0, jO.v)();
        try {
          await async function(OO, yO, kO, LO, zO) {
            let {
              restoreLost: dO,
              adapterRemembered: BO
            } = zO;
            const HO = (0, gO.R)(),
              {
                flushCrashReports: QO,
                reportRenderReload: hO
              } = await Promise.resolve().then((() => EO(40734)));
            hO(OO.backend, LO, nO(HO ? (0, gO.D)() : null), {
              from: "home",
              cause: yO,
              restoreLost: dO,
              adapterRemembered: BO,
              ...Ly(OO, yO, kO)
            }), await QO(oO.c)
          }(dO, OO, QO, null !== kO && void 0 !== kO ? kO : "start_failed" === OO ? 0 : 1, {
            restoreLost: zO,
            adapterRemembered: HO
          })
        } catch (tO) {
          console.warn(`${IO} ${dO.backend} failed at home (${OO}), and its report couldn't be sent`, tO)
        }(0, oO.e)()
      } else {
        var VO;
        const yO = Ly(dO, OO, QO),
          kO = `${BO?"WebGPU":"WebGL"} failed at home (${OO}${void 0===yO.error?"":`: ${yO.error instanceof Error?yO.error.message:(0,qO.f)(yO.error)}`}) and ${hO}`;
        console.warn(`${IO} ${kO}: the previews stop`, null !== (VO = yO.error) && void 0 !== VO ? VO : ""), (0, jO.w)({
          why: kO,
          webgpu: BO
        });
        try {
          const {
            countRenderLost: kO
          } = await Promise.resolve().then((() => EO(40734)));
          kO(OO, yO.error, yO.context)
        } catch (wO) {
          console.warn(`${IO} ${dO.backend} failed at home (${OO}), and its count couldn't be sent`, wO)
        }
      }
    }

    function Ly(OO, yO, EO) {
      let {
        adapter: kO
      } = OO;
      return {
        error: EO,
        context: {
          adapter: kO,
          boundAtMs: "start_failed" === yO ? null : (0, jO.N)(),
          indirectHangs: (0, jO.E)(),
          restoresSkipped: (0, jO.O)()
        }
      }
    }
    let zy = XO;
    async function ny(OO) {
      if (!(0, gO.R)()) {
        await (null === OO || void 0 === OO ? void 0 : OO("renderer pick", {
          longStep: !0
        }));
        const yO = await (0, jO.Q)();
        if (null === yO) return zy = XO, null;
        if ((0, KO.C)(yO)) return zy = function(OO) {
          return (0, KO.F)(OO) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${OO.missing.join(", ")}`
        }(yO), null;
        const EO = await yO.load();
        if (await (null === OO || void 0 === OO ? void 0 : OO("renderer instantiation", {
            longStep: !0
          })), await (0, sO.b)(EO), !(0, gO.R)()) return zy = `its ${yO.backend} renderer build didn't load`, null
      }
      const yO = yy((0, gO.D)());
      return null === yO && (zy = "its module has no previews"), yO
    }
    class dy {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.page = OO, this.host = yO, this.id = EO, this.canvas = kO, this.size = LO, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const nO = {
            ...zO.images,
            glbUrl: OO => {
              var yO;
              return null !== (yO = this.models.drawnUrl(OO)) && void 0 !== yO ? yO : zO.images.glbUrl(OO)
            }
          },
          dO = yO => OO.modelFile(yO);
        this.images = new FO.d(nO, (OO => {
          console.warn(`${IO} image ${OO.key.kind}:${OO.key.index}:${OO.key.word} failed`, OO.error)
        }), {
          fetchFile: dO,
          fetchImage: yO => OO.imageFile(yO)
        }), OO.startModels(), this.models = new GO.h(zO.files, ((yO, EO) => OO.buildModel(yO, EO)), (OO => {
          console.warn(`${IO} model file ${OO.file} (${OO.url}) failed`, OO.error)
        }), {
          fetchFile: dO,
          onWritten: (OO, yO) => {
            this.images.glbWritten(OO, yO)
          },
          onTaken: (OO, yO) => {
            this.images.glbTaken(OO, yO)
          }
        }), this.write = (OO, yO, EO) => {
          if (this.closed) return !0;
          if (OO === GO.d) {
            const OO = new DataView(EO.buffer, EO.byteOffset, vO.d),
              kO = OO.getUint32(0, !0),
              LO = OO.getUint32(vO.e, !0),
              zO = this.page.hostCall(Oy, (() => this.host.JyO(this.id, kO, yO, EO.subarray(vO.d))));
            return this.outcomes.push([LO, zO]), !0
          }
          return OO === FO.b && (this.page.hostCall(void 0, (() => {
            this.host.myO(this.id, EO)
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
      resize(OO, yO, EO, kO) {
        if (this.closed) return;
        this.shownAt = [OO, yO, EO, kO];
        const LO = this.drawScale,
          [zO, nO] = null === LO ? (0, NO.f)(OO, yO, this.page.dpr(), EO, kO) : [Math.max(1, Math.floor(OO * LO)), Math.max(1, Math.floor(yO * LO))];
        zO === this.size[0] && nO === this.size[1] || (this.size = [zO, nO], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, zO, nO)
        })), this.changed())
      }
      drawAt(OO) {
        this.drawScale = OO, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(OO, yO, EO, kO) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.TyO(this.id, OO, yO, EO, kO))))
      }
      setPet(OO, yO, EO, kO) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.xyO(this.id, OO, yO, EO, kO))))
      }
      setPlayer(OO, yO, EO) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.oyO(this.id, OO, yO, EO))))
      }
      setCompanions(OO) {
        var yO;
        let {
          pet: EO,
          aura: kO
        } = OO;
        if (this.closed) return;
        const LO = null !== (yO = null === EO || void 0 === EO ? void 0 : EO.model) && void 0 !== yO ? yO : -1,
          zO = new Float64Array(EO ? [EO.scale, ...EO.offset, EO.yawOffset, EO.bobAmplitude, EO.bobHz] : []),
          nO = new Float64Array(kO ? [...kO.offset, ...kO.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var OO, yO;
          this.host.syO(this.id, LO, zO, null !== (OO = null === EO || void 0 === EO ? void 0 : EO.flyClip) && void 0 !== OO ? OO : "", null !== (yO = null === kO || void 0 === kO ? void 0 : kO.opts) && void 0 !== yO ? yO : "", nO)
        }))
      }
      setNametag(OO, yO, EO) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.uyO(this.id, OO, yO, EO)
        })))
      }
      setFigure(OO, yO, EO, kO) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.iyO(this.id, OO, yO, EO, kO))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const OO = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === OO || OO.length < 3 ? null : {
          alpha: OO[0],
          beta: OO[1],
          radius: OO[2]
        }
      }
      setOrbit(OO) {
        let {
          alpha: yO,
          beta: EO,
          radius: kO
        } = OO;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.qyO(this.id, yO, EO, kO)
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
      setParked(OO) {
        this.closed || OO === this.parked || (this.parked = OO, OO ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(OO) {
        this.closed || OO === this.still || (this.still = OO, OO || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((OO => {
          this.settled.push(OO)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, pO.l)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, fO.n)(), this.page.wake()
      }
      endRestage() {
        var OO;
        this.restaging = !1, null === (OO = this.restageHold) || void 0 === OO || OO.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [OO, yO] of this.outcomes) {
          const EO = yO === SO ? [] : [yO === MO ? OO : (OO | GO.f) >>> 0];
          this.models.taken(OO, EO)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(OO) {
        let yO = !1;
        if (OO) {
          const OO = this.host.XyO(this.id);
          for (const yO of OO) this.models.request(yO);
          const EO = this.host.YyO(this.id);
          EO.length > 0 && this.images.onEvent(EO), yO = OO.length > 0 || EO.length > 0
        }
        this.changedSinceFrame = !1;
        const EO = yO || this.loading;
        this.quiet = EO ? 0 : this.quiet + 1, EO ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(OO) {
        this.page.hostCall(void 0, (() => {
          const yO = this.host.close(this.id);
          yO.length > 0 && this.images.onEvent(yO), this.page.isTrapped || OO.q4(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const OO = this.settled;
        this.settled = [];
        for (const yO of OO) yO()
      }
    }
    class By {
      constructor(OO) {
        this.deps = OO, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = XO, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: OO => {
            this.modelsFailed(OO)
          },
          onWorkerLost: OO => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${IO} a model worker was lost: ${OO}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.fV = {
          setShaderPack: (OO, yO, EO, kO, LO) => this.takeShaderPack((zO => zO.fW(OO, yO, EO, kO, LO))),
          setShaderPackPreset: (OO, yO) => this.takeShaderPack((EO => EO.bJ(OO, yO)))
        }, this.frame = OO => {
          this.frameId = null;
          const yO = this.host;
          if (!(null === yO || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(OO)) try {
              this.drawFrame(yO, OO)
            } catch (EO) {
              if (!this.stopIfTrapped(EO) && (this.stop(`their frame threw: ${(0,qO.f)(EO)}`), (0, KO.G)(EO))) return void this.deps.onRenderFailed("frames_refused", EO);
              console.warn(`${IO} the previews stopped: their frame threw`, EO)
            } else this.startFrames()
        }, OO.pack.onChange((() => {
          this.packChanged()
        })), OO.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const OO of this.previews.values()) OO.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const OO of this.previews.values()) OO.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var OO, yO;
        return null !== (OO = null === (yO = this.host) || void 0 === yO ? void 0 : yO.attached()) && void 0 !== OO && OO
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((OO, yO) => OO + yO), 0) / this.costs.length
      }
      async bindSession(OO, yO, EO) {
        const kO = this.binding,
          LO = this.sessionEnds;
        try {
          const zO = this.hostOf(OO);
          if (!zO.pyO()) {
            const yO = (0, lO.f)().sampleCount,
              nO = await EO(yO);
            if (this.sessionEnds !== LO) return this.keepRendererOfEndedSession(OO, zO, nO, yO, kO), yO;
            if (!zO.QyO(nO)) throw new Error("the page has a renderer already");
            (0, jO.A)(performance.now()), this.samples = yO, (0, TO.d)((0, KO.z)(OO))
          }
          if (!zO.attach(yO)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === kO && this.endBinding()
        }
      }
      keepRendererOfEndedSession(OO, yO, EO, kO, LO) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== LO) try {
          EO.free()
        } catch (zO) {
          console.warn(`${IO} an ended session's renderer didn't free`, zO)
        } else yO.QyO(EO) && ((0, jO.A)(performance.now()), this.samples = kO, (0, TO.d)(this.registryOf(OO)))
      }
      async beginSession() {
        var OO;
        let yO = () => {};
        const EO = new Promise((OO => {
          yO = OO
        }));
        this.binding = {
          done: EO,
          release: yO
        }, await (null === (OO = this.opening) || void 0 === OO ? void 0 : OO.catch((() => null)));
        const kO = this.pageCanvas;
        return this.pageCanvas = null, kO
      }
      endSession(OO) {
        var yO, EO;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = OO, this.endBinding(), OO) {
          try {
            var kO;
            null === (kO = this.host) || void 0 === kO || kO.detach()
          } catch (LO) {
            return void console.warn(`${IO} the session's core kept the page's renderer`, LO)
          }!0 === (null === (yO = this.host) || void 0 === yO ? void 0 : yO.attached()) && console.warn(`${IO} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (EO = this.host) || void 0 === EO ? void 0 : EO.pyO()) && (0, TO.d)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(OO) {
        return this.idleListeners.add(OO), this.noteIdle(), () => {
          this.idleListeners.delete(OO)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const OO = [...this.idleListeners];
        this.idleListeners.clear();
        for (const EO of OO) try {
          EO()
        } catch (yO) {
          console.warn(`${IO} a wait for the previews to close threw`, yO)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const OO = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, TO.d)(null);
        try {
          null === OO || void 0 === OO || OO.free()
        } catch (yO) {
          console.warn(`${IO} the previews' host didn't free as the core recycled`, yO)
        }
        return !0
      }
      endBinding() {
        var OO;
        null === (OO = this.binding) || void 0 === OO || OO.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(OO, yO, EO, kO) {
        const LO = await this.renderingHost(),
          zO = this.module;
        if (null === LO || null === zO) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(LO), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(zO)
        }));
        const nO = this.nextId++,
          dO = this.deps.createCanvas(),
          [BO, HO] = (0, NO.f)(yO, EO, this.deps.dpr(), kO);
        dO.width = BO, dO.height = HO;
        if (!this.guarded((() => (zO.O4(nO, dO), LO.open(nO, BO, HO, OO))))) throw this.hostCall(void 0, (() => {
          zO.q4(nO)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const QO = new dy(this, LO, nO, dO, [BO, HO], this.deps);
        return this.previews.set(nO, QO), this.startFrames(), QO
      }
      prefetch(OO) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(OO) : Promise.resolve(this.module)).then((async yO => {
          null !== yO && (await (null === OO || void 0 === OO ? void 0 : OO("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(OO) {
        return this.prefetchedOr(OO, this.deps.fetchModel)
      }
      imageFile(OO) {
        return this.prefetchedOr(OO, kO.z)
      }
      prefetchedOr(OO, yO) {
        const EO = this.prefetchedFiles.get(OO);
        return void 0 === EO ? yO(OO) : EO.catch((() => yO(OO)))
      }
      async prefetchPlayerFiles() {
        const OO = this.deps.playerFile().then((OO => this.deps.files.url(OO))),
          yO = await Promise.all([OO, this.deps.images.lifeformAtlasUrl(pO.e)]).catch((() => null));
        if (null === yO) return;
        const [EO, kO] = yO, LO = (OO, yO) => {
          if (null === OO) return;
          const EO = yO(OO);
          this.prefetchedFiles.set(OO, EO), EO.catch((() => {
            this.prefetchedFiles.delete(OO)
          }))
        };
        LO(EO, (OO => this.modelFile(OO))), LO(kO, (OO => this.imageFile(OO)))
      }
      loadModule(OO) {
        return this.moduleLoad ??= this.deps.loadModule(OO).then((OO => (null === OO && (this.moduleLoad = null), OO)), (OO => {
          throw this.moduleLoad = null, OO
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((OO => {
          throw this.animationTable = null, OO
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((OO => (this.modelsFailed(OO), () => new Promise((() => {})))))
      }
      buildModel(OO, yO) {
        return this.startModels(), this.models.then((EO => EO(OO, yO))).then((OO => this.unavailable ? new Promise((() => {})) : OO))
      }
      restartModelsIfFailed() {
        const OO = [...this.previews.values()].some((OO => !OO.idleParked));
        !this.unavailable || this.modelsRestarted || OO || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(OO) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${IO} the model workers didn't start: models won't draw in the previews`, OO))
      }
      called(OO) {
        return 0 !== OO && this.logError(OO, 0), OO
      }
      closePreview(OO) {
        this.previews.delete(OO.id), null !== this.module && OO.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(OO) {
        if (null !== this.module && this.module !== OO) throw new Error("a second renderer module on one page");
        return this.module = OO, null === this.host && (this.host = this.guarded((() => new OO.Y5)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: OO
        } = this;
        null !== OO && this.outsideCall("the game's start or end", (() => {
          OO.lyO(this.deps.game.inGame())
        }))
      }
      takeShaderPack(OO) {
        return this.shaderPackCall = OO, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: OO,
          shaderPackCall: yO
        } = this;
        null !== OO && null !== yO && (this.outsideCall("the shader pack's hand-over", (() => {
          yO(OO) || console.warn(`${IO} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(OO, yO) {
        try {
          this.hostCall(void 0, yO)
        } catch (EO) {
          this.stop(`${OO} threw: ${(0,qO.f)(EO)}`), console.warn(`${IO} the previews stopped: ${OO} threw`, EO)
        }
      }
      async loadAnimations(OO) {
        const yO = nO(null),
          EO = this.module;
        try {
          yO.wasm = null === EO ? yO.wasm : this.hostCall(yO.wasm, (() => EO.cV()))
        } catch {}
        let kO, LO;
        try {
          kO = await this.fetchAnimationTable()
        } catch (zO) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: zO
          }, yO)
        }
        if (!this.settleIfTrapped()) {
          try {
            LO = OO.jyO(kO)
          } catch (zO) {
            if (this.stopIfTrapped(zO)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: zO
            }, yO)
          }
          LO || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, yO)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = YO, null;
        const OO = this.host;
        return null !== OO && this.guarded((() => OO.pyO())) ? OO : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var OO;
        const yO = null !== (OO = this.module) && void 0 !== OO ? OO : await this.loadModule();
        if (null === yO) return this.noHostWhy = zy, null;
        const EO = this.hostOf(yO),
          kO = () => this.guarded((() => EO.pyO()));
        if (kO()) return EO;
        const LO = (0, jO.J)();
        if (null !== LO || (0, jO.i)()) return this.noHostWhy = null !== LO ? `its renderer was lost at home: ${LO.why}` : "it is reloading", null;
        const zO = this.deps.createCanvas();
        zO.width = 1, zO.height = 1;
        const nO = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = YO, null;
        const dO = (0, lO.f)().sampleCount;
        let BO;
        try {
          BO = await (0, KO.L)(yO, "previewRenderer", zO, dO, uO.e, nO)
        } catch (HO) {
          throw HO instanceof JO.b ? this.stopForTrap(HO) : (0, KO.J)(HO) && await this.deps.onRenderFailed("start_failed", HO), HO
        }
        return this.guarded((() => EO.QyO(BO))) ? ((0, jO.A)(performance.now()), this.samples = dO, this.pageCanvas = zO, (0, TO.d)(this.registryOf(yO)), EO) : kO() ? EO : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const OO of this.previews.values())
          if (!OO.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(OO, yO) {
        for (const nO of this.previews.values()) nO.feed();
        if (this.stopped) return;
        this.module.W8(this.deps.heldLow());
        const EO = this.deps.now(),
          kO = OO.frame(yO);
        this.costs.push(this.deps.now() - EO), this.costs.length > 120 && this.costs.shift();
        const LO = 0 !== (256 & kO),
          zO = 255 & kO;
        this.lastFrameDrew = 0 !== (512 & kO);
        for (const nO of this.previews.values()) {
          if (this.stopped) return;
          nO.collect(LO)
        }
        if (!this.stopped) {
          if (0 !== (512 & kO) && this.deps.onDrew(), LO) {
            const yO = OO.NyO();
            for (let OO = 0; OO + 1 < yO.length; OO += 2) yO[OO] === RO.G.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(yO[OO], yO[OO + 1])
          }
          if (zO === WO) {
            const yO = OO.vyO(),
              EO = yO[2] === RO.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${EO})`), void this.deps.onRenderFailed(EO, void 0, yO[1], yO[2] === RO.ed.RESTORE_LOST)
          }
          if (zO === AO) return this.stop(`renderer error ${OO.GyO()} (detail ${OO.ZyO()})`), void this.deps.onFatal(OO.GyO(), OO.ZyO());
          if (zO === eO) return this.stop("the page's renderer went with its session"), void console.warn(`${IO} the previews stopped: the page's renderer went with its session`);
          (0, bO.d)(yO), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? YO : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, jO.i)() && null === (0, jO.J)()
      }
      get isTrapped() {
        return null !== this.module && ((0, JO.f)(this.module) || "failed" === (0, gO.B)())
      }
      hostCall(OO, yO) {
        if (this.settleIfTrapped()) return OO;
        try {
          return yO()
        } catch (EO) {
          if (this.stopIfTrapped(EO)) return OO;
          throw EO
        }
      }
      guarded(OO) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return OO()
        } catch (yO) {
          throw this.stopIfTrapped(yO), yO
        }
      }
      registryOf(OO) {
        return {
          i9: (yO, EO) => {
            this.hostCall(void 0, (() => {
              OO.i9(yO, EO)
            }))
          },
          o4: yO => {
            this.hostCall(void 0, (() => {
              OO.o4(yO)
            }))
          },
          ...void 0 === OO.K4 ? {} : {
            K4: (yO, EO) => {
              this.hostCall(void 0, (() => {
                var kO;
                null === (kO = OO.K4) || void 0 === kO || kO.call(OO, yO, EO)
              }))
            }
          },
          ...void 0 === OO.J9 ? {} : {
            J9: yO => {
              this.hostCall(void 0, (() => {
                var EO;
                null === (EO = OO.J9) || void 0 === EO || EO.call(OO, yO)
              }))
            }
          },
          ...void 0 === OO.ayO ? {} : {
            ayO: (yO, EO, kO, LO) => {
              this.hostCall(void 0, (() => {
                var zO;
                null === (zO = OO.ayO) || void 0 === zO || zO.call(OO, yO, EO, kO, LO)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(YO), (0, TO.d)(null)), !0)
      }
      stopIfTrapped(OO) {
        return !(null === this.module || !(0, JO.h)(this.module, OO)) && (this.stopForTrap(OO), !0)
      }
      stopForTrap(OO) {
        this.stop(`their module trapped: ${(0,qO.f)(OO)}`), (0, TO.d)(null), (0, xO.c)("previews", OO)
      }
      stop(OO) {
        this.stopped = !0, this.stopCause ??= OO;
        for (const yO of this.previews.values()) yO.abandon();
        this.noteIdle()
      }
      logError(OO, yO) {
        const EO = `${OO}:${yO}`;
        this.loggedErrors.has(EO) || (this.loggedErrors.add(EO), console.warn(`${IO} error ${OO} (detail ${yO})`))
      }
    }
    let Hy = null;

    function Qy() {
      return Hy ??= new By(function() {
        const OO = (0, ZO.m)(wO.clientSideServerUrls.staticUrl, {
          packUrl: OO => {
            var yO, EO;
            return null !== (yO = null === (EO = pO.h.current) || void 0 === EO ? void 0 : EO.modelUrl(OO)) && void 0 !== yO ? yO : null
          }
        });
        return {
          loadModule: ny,
          startModels: async OO => {
            const {
              pageModelPool: yO
            } = await EO.e(57).then((() => EO(55503))), {
              pool: kO
            } = yO(OO);
            return (OO, yO) => kO.build(OO, yO)
          },
          fetchAnimations: async () => dO(await (0, kO.z)(Ey())),
          playerFile: async () => (await (0, ZO.k)()).PLAYER_FILE,
          onAnimationsFailed: (OO, yO) => {
            BO("previewAnimations", Ey(), OO, yO)
          },
          provideBuiltInAnimationPack: OO => {
            VO().provide(OO)
          },
          openExtras: jO.F,
          files: OO,
          images: (0, pO.n)((0, FO.l)(OO.url), (() => pO.h.current)),
          pack: pO.h,
          game: mO.c,
          fetchModel: OO => (0, ZO.f)(OO),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: OO => requestAnimationFrame(OO),
          cancelFrame: OO => {
            cancelAnimationFrame(OO)
          },
          onRenderFailed: ky,
          onFatal: (OO, yO) => {
            console.error(`${IO} the previews stopped: renderer error ${OO} (detail ${yO})`)
          },
          onDeviceLost: () => {
            (0, jO.I)() === iO.b.webgpu && ((0, cO.g)((0, gO.R)() ? (0, KO.nb)((0, gO.D)()) : null), DO.F.lost())
          },
          onDrew: () => {
            DO.F.drew(), (0, fO.o)()
          },
          frameDue: fO.t,
          heldLow: fO.s
        }
      }()), Hy
    }
    var hy = EO(687),
      Vy = EO(41077);
    const ty = {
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
      gy = "[bloxd-previews]";

    function wy(OO, yO) {
      const {
        canvas: EO
      } = yO;
      EO.style.width = "100%", EO.style.height = "100%", EO.style.display = "block", OO.appendChild(EO)
    }

    function by(OO) {
      const yO = OO.getBoundingClientRect();
      return [yO.width, yO.height]
    }
    const Dy = new WeakSet;

    function Uy(OO) {
      const yO = (0, Vy.f)(OO),
        EO = null === yO ? -1 : Ky(yO);
      return -1 !== EO ? EO : (Dy.has(OO) || (Dy.add(OO), console.warn(`${gy} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Ry(OO) {
      return null === OO ? -1 : Ky(OO)
    }

    function Ky(OO) {
      var yO;
      return null !== (yO = ty[OO]) && void 0 !== yO ? yO : -1
    }
    var cy = EO(44460),
      Fy = EO(43650),
      fy = EO(45177);
    class Gy {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(OO, yO) {
        const EO = void 0 === OO ? null : (0, Fy.g)(OO),
          kO = void 0 === yO ? null : (0, Fy.e)(yO);
        return EO === this.pet && kO === this.aura || (this.pet = EO, this.aura = kO, this.companions = {
          pet: EO && Zy(EO),
          aura: kO && vy(kO)
        }), this.companions
      }
    }

    function Zy(OO) {
      var yO;
      const EO = fy.COSMETIC_MODEL_KEYS.get(OO.model);
      if (void 0 === EO) return console.warn(`[bloxd-previews] pet model ${OO.model} isn't a Player attachment model`), null;
      const {
        scale: kO,
        followOffset: LO,
        yawOffset: zO,
        bobAmplitude: nO,
        bobHz: dO,
        clips: BO
      } = OO;
      return {
        model: EO,
        scale: kO,
        offset: LO,
        yawOffset: zO,
        bobAmplitude: nO,
        bobHz: dO,
        flyClip: null !== (yO = null === BO || void 0 === BO ? void 0 : BO.fly) && void 0 !== yO ? yO : null
      }
    }

    function vy(OO) {
      const {
        opts: yO,
        half: EO
      } = (0, cy.c)(OO);
      return {
        opts: JSON.stringify(yO),
        offset: OO.offset,
        half: EO
      }
    }
    var Jy = EO(5270),
      py = EO(40606),
      my = EO(44468),
      jy = EO(5807);
    const sy = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class oy {
      constructor(OO, yO, EO, kO, LO) {
        this.onDrawn = LO, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, OO(EO.width, kO[1], kO).then((OO => {
          if (this.closed) return void OO.close();
          wy(yO, OO);
          const {
            style: EO
          } = OO.canvas;
          EO.position = "absolute", EO.top = "0", EO.visibility = "hidden", this.preview = OO, this.apply()
        })).catch((OO => {
          console.error(`${gy} couldn't open a lineup figure`, OO)
        }))
      }
      isDrawn(OO) {
        return this.loaded && this.given === OO
      }
      update(OO, yO, EO, kO, LO, zO) {
        this.figure = OO, this.emote = yO, this.shown = EO, this.order = kO, this.span = LO, this.lineup = zO, this.apply()
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.preview) || void 0 === OO || OO.close(), this.preview = null
      }
      apply() {
        var OO;
        const {
          preview: yO,
          figure: EO,
          lineup: kO
        } = this;
        if (null === yO || null === EO) return;
        this.given !== EO ? (this.given = EO, this.loaded = !1, this.setFigure(yO, EO), yO.untilSettled().then((() => {
          this.given !== EO || this.closed || yO.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(yO, EO);
        const {
          left: LO,
          width: zO
        } = this.span;
        yO.resize(zO, kO[1], kO);
        const {
          style: nO
        } = yO.canvas;
        nO.top = -(null !== (OO = EO.lift) && void 0 !== OO ? OO : 0) * kO[1] + "px", nO.left = `${LO}px`, nO.width = `${zO}px`, nO.zIndex = this.order, nO.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(OO, yO) {
        var EO;
        this.givenEmote = this.emote;
        const kO = null === yO.JG ? 0 : null !== (EO = (0, jy.b)(yO.JG)) && void 0 !== EO ? EO : 0,
          LO = null === this.emote ? Uy(yO.animation) : Ry(this.emote);
        OO.setFigure(function(OO) {
          return JSON.stringify(Object.fromEntries(OO.cosmetics))
        }(yO), kO, LO, yO.size)
      }
    }
    class iy {
      constructor(OO, yO) {
        this.open = yO, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = by(OO), this.layer = document.createElement("div");
        const {
          style: EO
        } = this.layer;
        EO.position = "relative", EO.isolation = "isolate", EO.overflow = "hidden", EO.width = "100%", EO.height = "100%", EO.pointerEvents = "none", OO.appendChild(this.layer)
      }
      show(OO) {
        this.view = OO, this.place()
      }
      resize(OO, yO) {
        this.size = [OO, yO], this.place()
      }
      close() {
        for (const OO of this.figures) OO.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: OO,
          shown: yO,
          emotes: EO
        } = this.view;
        for (const LO of this.figures.splice(OO.length)) LO.close();
        const {
          size: kO
        } = this;
        OO.forEach(((LO, zO) => {
          var nO, dO;
          const BO = function(OO, yO, EO, kO) {
            let [LO, zO] = kO;
            const nO = (OO + .5) * LO / yO,
              dO = Math.min(Math.max(LO / yO, 2 * EO * zO), 2 * Math.max(nO, LO - nO));
            return {
              left: nO - dO / 2,
              width: dO
            }
          }(zO, OO.length, function(OO) {
            let {
              animation: yO,
              size: EO
            } = OO;
            const {
              aimed: kO,
              ready: LO
            } = sy;
            return (Uy(yO) === ty.gunAimed ? kO : LO) * EO
          }(LO), kO);
          this.figures[zO] ??= new oy(this.open, this.layer, BO, kO, (() => {
            this.checkDrawn()
          })), this.figures[zO].update(LO, null !== (nO = null === EO || void 0 === EO ? void 0 : EO[zO]) && void 0 !== nO ? nO : null, null !== (dO = yO[zO]) && void 0 !== dO && dO, function(OO, yO) {
            return String(Math.round(1e3 * OO) + yO)
          }(LO.size, zO), BO, kO)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: OO
        } = this;
        var yO;
        OO.figures.every(((yO, EO) => !OO.shown[EO] || this.figures[EO].isDrawn(yO))) && this.drawnView !== OO && (this.drawnView = OO, null === (yO = OO.onDrawn) || void 0 === yO || yO.call(OO))
      }
    }
    const ly = new Uint32Array(5);

    function Ty(OO) {
      return hy.j.indexOf(OO)
    }
    class uy {
      constructor(OO, yO) {
        this.preview = OO, this.showView = yO
      }
      show(OO) {
        this.showView(this.preview, OO)
      }
      resize(OO, yO) {
        this.preview.resize(OO, yO)
      }
      close() {
        this.preview.close()
      }
    }
    class qy {
      constructor(OO) {
        this.preview = OO, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = ly, this.tunings = new Gy, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.detachControls = (0, Jy.g)(OO, (() => {
          var OO;
          return null !== (OO = this.zoom) && void 0 !== OO ? OO : Jy.f
        })), this.dev = {
          canvas: () => OO.canvas,
          captureFrame: yO => (0, my.b)((() => OO.isClosed ? null : OO.canvas), fO.b, yO),
          isolateHead: () => {
            console.warn(`${gy} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${gy} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${gy} fitOutfit: noa's character preview only`)
          },
          drawAt: yO => {
            OO.drawAt(yO)
          }
        }, this.apply(), this.ready = OO.untilSettled().then((() => {
          if (OO.isStopped) throw new Error(`${gy} the previews stopped before the character drew: ${OO.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(OO, yO) {
        this.cosmetics[OO] = yO, this.apply()
      }
      setArmour(OO) {
        OO.length === this.armour.length && OO.every(((OO, yO) => OO === this.armour[yO])) || (this.armour = OO, this.apply())
      }
      setParked(OO) {
        this.preview.setParked(OO)
      }
      setStill(OO) {
        this.preview.setStill(OO)
      }
      setNametag(OO) {
        var yO;
        if (this.nametag = OO, null === (yO = this.stopRasteringNametag) || void 0 === yO || yO.call(this), this.stopRasteringNametag = null, null === OO || void 0 === OO || !OO.name) return void this.preview.setNametag("", "null", "null");
        const EO = () => {
          this.preview.setNametag(OO.name, JSON.stringify(OO.nameColour), JSON.stringify(OO.ranks))
        };
        py.i.untilLoadedFor(OO.name).then((() => {
          this.nametag !== OO || this.preview.isClosed || (EO(), this.stopRasteringNametag = (0, py.h)(EO))
        }))
      }
      playEmote(OO) {
        null === OO || OO !== this.emote ? (this.emote = OO, this.apply()) : this.preview.replay()
      }
      untilDrawn(OO) {
        return this.preview.untilSettled()
      }
      setOrbit(OO) {
        let {
          yaw: yO,
          pitch: EO,
          radius: kO
        } = OO;
        const LO = this.preview.orbit;
        null !== LO && this.preview.setOrbit({
          alpha: yO,
          beta: EO,
          radius: null !== kO && void 0 !== kO ? kO : LO.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(OO) {
        this.zoom = OO;
        const yO = this.preview.orbit;
        null !== OO && null !== yO && this.preview.setOrbit({
          ...yO,
          radius: OO.radius
        })
      }
      resize(OO, yO, EO) {
        this.preview.resize(OO, yO, void 0, EO)
      }
      close() {
        var OO;
        null === (OO = this.stopRasteringNametag) || void 0 === OO || OO.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, Ry(this.emote));
        const OO = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        OO !== this.companions && (this.companions = OO, this.preview.setCompanions(OO))
      }
    }

    function xy(OO, yO) {
      let {
        mobType: EO,
        variation: kO,
        animation: LO
      } = yO;
      OO.setMob(Ty(EO), null !== kO && void 0 !== kO ? kO : "", 1, Uy(LO))
    }

    function Ny(OO, yO) {
      let {
        mobType: EO,
        variation: kO,
        metaInfo: LO,
        tamed: zO
      } = yO;
      OO.setPet(Ty(EO), kO, LO, zO)
    }
    const Iy = {
      player: CO,
      store: PO,
      showcase: rO
    };
    class Yy {
      constructor(OO) {
        this.page = OO, this.client = "wasm"
      }
      async openMob(OO) {
        return new uy(await this.open(OO, aO), xy)
      }
      async openPet(OO) {
        return new uy(await this.open(OO, aO), Ny)
      }
      openMobLineup(OO) {
        return new iy(OO, ((OO, yO, EO) => this.page.openPreview(aO, OO, yO, EO)))
      }
      async openCharacter(OO, yO) {
        return new qy(await this.open(OO, Iy[yO]))
      }
      async open(OO, yO) {
        const [EO, kO] = by(OO), LO = await this.page.openPreview(yO, EO, kO);
        return wy(OO, LO), LO
      }
    }
  },
  54395: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  54403: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  43098: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43083: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43088: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43075: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43092: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);