export const id = 79;
export const ids = [79];
export const modules = {
  42382: (II, RI, sI) => {
    function WI(II) {
      return void 0 === II ? void 0 : [II[0], II[1], II[2]]
    }

    function QI(II) {
      const RI = II.particles;
      return {
        opts: {
          texture: RI.texture,
          capacity: RI.capacity,
          minLifeTime: RI.minLifeTime,
          maxLifeTime: RI.maxLifeTime,
          minSize: RI.minSize,
          maxSize: RI.maxSize,
          minEmitPower: RI.minEmitPower,
          maxEmitPower: RI.maxEmitPower,
          emitRate: RI.emitRate,
          gravity: WI(RI.gravity),
          dir1: WI(RI.dir1),
          dir2: WI(RI.dir2),
          colorGradients: RI.colorGradients,
          blendMode: RI.blendMode
        },
        half: [RI.width / 2, RI.height / 2, RI.depth / 2]
      }
    }
    sI.d(RI, {
      d: () => QI
    })
  },
  42349: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      g: () => OI,
      i: () => MI,
      m: () => eI
    });
    var WI = sI(252);
    const QI = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      TI = "PetRoot";
    let eI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gI = QI;
    new Map, new Map;

    function MI(II) {
      var RI;
      return null !== (RI = (0, WI.c)(eI, II)) && void 0 !== RI ? RI : null
    }

    function OI(II) {
      var RI;
      return null !== (RI = (0, WI.c)(gI, II)) && void 0 !== RI ? RI : null
    }
  },
  41869: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      f: () => TI
    });
    const WI = new WeakMap;

    function QI(II, RI) {
      return WI.set(II, RI), II
    }

    function TI(II) {
      var RI;
      return null !== (RI = WI.get(II)) && void 0 !== RI ? RI : null
    }
  },
  44797: (II, RI, sI) => {
    function WI(II, RI, sI) {
      return new Promise((WI => {
        const QI = setTimeout((() => {
            TI(), WI(null)
          }), sI),
          TI = RI((() => {
            clearTimeout(QI);
            const RI = II();
            WI(null === RI ? null : function(II) {
              if (0 === II.width || 0 === II.height) return null;
              const RI = document.createElement("canvas");
              RI.width = II.width, RI.height = II.height;
              const sI = RI.getContext("2d");
              return sI ? (sI.drawImage(II, 0, 0), RI) : null
            }(RI))
          }))
      }))
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  38968: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      g: () => TI
    });
    const WI = 4e5,
      QI = 2;

    function TI(II, RI, sI) {
      let [TI, eI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, RI], gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WI, MI = Math.min(Number.isFinite(sI) && sI > 0 ? sI : 1, QI);
      const OI = Math.max(0, TI, II) * Math.max(0, eI, RI) * MI * MI;
      return OI > gI && (MI *= Math.sqrt(gI / OI)), [Math.max(1, Math.floor(Math.max(0, II) * MI)), Math.max(1, Math.floor(Math.max(0, RI) * MI))]
    }
  },
  56016: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      WasmPreviewHost: () => DR,
      pageBuiltInAnimationPack: () => cI,
      pagePreviews: () => MR,
      previewModule: () => IR
    });
    var WI = sI(2872),
      QI = sI(747);
    const TI = "[bloxd-wasm-client]";

    function eI(II) {
      const RI = {
        wasm: "unknown",
        client: String(QI.e)
      };
      try {
        var sI;
        RI.wasm = null !== (sI = null === II || void 0 === II ? void 0 : II.uA()) && void 0 !== sI ? sI : RI.wasm
      } catch {}
      return RI
    }
    async function gI(II) {
      if (II.length < 2 || 31 !== II[0] || 139 !== II[1]) return II;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: RI
        } = await Promise.resolve().then((() => sI(4590)));
        return RI(II)
      }
      const RI = new Blob([II]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(RI).arrayBuffer())
    }

    function MI(II, RI, WI, QI) {
      Promise.resolve().then((() => sI(39186))).then((sI => {
        let {
          reportDataLoadFailure: TI
        } = sI;
        TI(II, RI, WI, QI)
      }), (RI => {
        console.warn(`${TI} ${II} didn't load, and the report couldn't be sent`, WI.error, RI)
      }))
    }
    const OI = [3e4, 12e4, 3e5];
    class lI {
      constructor(II) {
        this.deps = II, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((II => {
          this.resolveSet = II
        }))
      }
      provide(II) {
        return this.loading ??= this.load(II), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(II) {
        const RI = eI(II),
          sI = await async function(II, RI) {
            let sI;
            try {
              sI = await II()
            } catch (WI) {
              return {
                stage: "fetch",
                error: WI
              }
            }
            try {
              return RI(sI) ? null : {
                stage: "decode",
                error: null
              }
            } catch (WI) {
              return {
                stage: "decode",
                error: WI
              }
            }
          }((() => this.deps.fetch()), (RI => {
            const sI = II.beI(RI);
            return sI && this.resolveSet(RI), sI
          }));
        if (null !== sI) {
          if ("fetch" === sI.stage) {
            this.loading = null;
            const RI = OI[this.retries++];
            void 0 !== RI && this.deps.later((() => {
              this.provide(II)
            }), RI)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(sI, RI))
        }
      }
    }
    let AI = null;

    function cI() {
      return AI ??= new lI({
        fetch: async () => gI(await (0, WI.O)(zI(), {
          priority: "low"
        })),
        onFailed: (II, RI) => {
          MI("builtInAnimations", zI(), II, RI)
        },
        later: (II, RI) => {
          setTimeout(II, RI)
        }
      }), AI
    }

    function zI() {
      return sI(56024)
    }
    var JI = sI(2868),
      qI = sI(1475),
      XI = sI(404),
      wI = sI(397),
      EI = sI(777),
      kI = sI(6446),
      bI = sI(39124),
      xI = sI(39149),
      SI = sI(44398),
      HI = (sI(39229), sI(38959)),
      pI = sI(39275),
      vI = sI(39277),
      KI = sI(39286),
      rI = sI(39134),
      dI = sI(44417),
      jI = sI(44419),
      nI = sI(39115),
      ZI = sI(44305),
      LI = sI(44331),
      CI = sI(39306),
      FI = sI(44339),
      iI = sI(44411),
      mI = sI(38975),
      VI = sI(38888),
      DI = sI(2862),
      BI = sI(38968);
    const tI = "[bloxd-previews]",
      fI = "their module trapped elsewhere",
      YI = 0,
      UI = 1,
      GI = 2,
      uI = 3,
      NI = 1,
      aI = 2,
      oI = 3,
      PI = 0,
      yI = 1,
      hI = 2;

    function IR(II) {
      const RI = II,
        sI = (0, bI.S)(II),
        WI = (0, bI.k)(II);
      return null !== sI && null !== WI && "function" === typeof RI.zeI && "function" === typeof RI.XeI && "function" === typeof RI.keI && "function" === typeof RI.rY ? RI : null
    }

    function RR() {
      return sI(56029)
    }
    async function sR(II, RI, WI) {
      var QI;
      let TI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === II && (0, nI.B)();
      const gI = await (0, nI.V)();
      if (null === gI || (0, bI.o)(gI) || (0, nI.e)()) return;
      const MI = "webgpu" === gI.backend;
      if (!MI && "lost" !== II) return;
      const OI = MI && (0, wI.k)(gI.adapter, null !== WI && void 0 !== WI ? WI : null, "lost" === II, TI),
        lI = null !== (QI = "lost" === II ? (0, xI.k)((0, JI.H)() ? (0, bI.S)((0, JI.t)()) : null) : void 0) && void 0 !== QI ? QI : RI,
        AI = MI ? (0, bI.fb)(II, void 0, (0, xI.e)(lI)) : (0, EI.n)() ? null : EI.e;
      if (null === AI) {
        (0, nI.t)();
        try {
          await async function(II, RI, WI, QI, TI) {
            let {
              restoreLost: gI,
              adapterRemembered: MI
            } = TI;
            const OI = (0, JI.H)(),
              {
                flushCrashReports: lI,
                reportRenderReload: AI
              } = await Promise.resolve().then((() => sI(39186)));
            AI(II.backend, QI, eI(OI ? (0, JI.t)() : null), {
              from: "home",
              cause: RI,
              restoreLost: gI,
              adapterRemembered: MI,
              ...WR(II, RI, WI)
            }), await lI(LI.e)
          }(gI, II, lI, null !== WI && void 0 !== WI ? WI : "start_failed" === II ? 0 : 1, {
            restoreLost: TI,
            adapterRemembered: OI
          })
        } catch (zI) {
          console.warn(`${tI} ${gI.backend} failed at home (${II}), and its report couldn't be sent`, zI)
        }(0, LI.g)()
      } else {
        var cI;
        const RI = WR(gI, II, lI),
          WI = `${MI?"WebGPU":"WebGL"} failed at home (${II}${void 0===RI.error?"":`: ${RI.error instanceof Error?RI.error.message:(0,VI.k)(RI.error)}`}) and ${AI}`;
        console.warn(`${tI} ${WI}: the previews stop`, null !== (cI = RI.error) && void 0 !== cI ? cI : ""), (0, nI.v)({
          why: WI,
          webgpu: MI
        });
        try {
          const {
            countRenderLost: WI
          } = await Promise.resolve().then((() => sI(39186)));
          WI(II, RI.error, RI.context)
        } catch (qI) {
          console.warn(`${tI} ${gI.backend} failed at home (${II}), and its count couldn't be sent`, qI)
        }
      }
    }

    function WR(II, RI, sI) {
      let {
        adapter: WI
      } = II;
      return {
        error: sI,
        context: {
          adapter: WI,
          boundAtMs: "start_failed" === RI ? null : (0, nI.P)(),
          indirectHangs: (0, nI.E)(),
          restoresSkipped: (0, nI.T)()
        }
      }
    }
    async function QR(II) {
      if (!(0, JI.H)()) {
        await (null === II || void 0 === II ? void 0 : II("renderer pick", {
          longStep: !0
        }));
        const RI = await (0, nI.V)();
        if (null === RI || (0, bI.o)(RI)) return null;
        const sI = await RI.load();
        if (await (null === II || void 0 === II ? void 0 : II("renderer instantiation", {
            longStep: !0
          })), await (0, ZI.e)(sI), !(0, JI.H)()) return null
      }
      return IR((0, JI.t)())
    }
    class TR {
      constructor(II, RI, sI, WI, QI, TI) {
        this.page = II, this.host = RI, this.id = sI, this.canvas = WI, this.size = QI, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const eI = {
            ...TI.images,
            glbUrl: II => {
              var RI;
              return null !== (RI = this.models.drawnUrl(II)) && void 0 !== RI ? RI : TI.images.glbUrl(II)
            }
          },
          gI = RI => II.modelFile(RI);
        this.images = new SI.i(eI, (II => {
          console.warn(`${tI} image ${II.key.kind}:${II.key.index}:${II.key.word} failed`, II.error)
        }), {
          fetchFile: gI,
          fetchImage: RI => II.imageFile(RI)
        }), II.startModels(), this.models = new pI.g(TI.files, ((RI, sI) => II.buildModel(RI, sI)), (II => {
          console.warn(`${tI} model file ${II.file} (${II.url}) failed`, II.error)
        }), {
          fetchFile: gI,
          onWritten: (II, RI) => {
            this.images.glbWritten(II, RI)
          },
          onTaken: (II, RI) => {
            this.images.glbTaken(II, RI)
          }
        }), this.write = (II, RI, sI) => {
          if (this.closed) return !0;
          if (II === pI.c) {
            const II = new DataView(sI.buffer, sI.byteOffset, KI.d),
              WI = II.getUint32(0, !0),
              QI = II.getUint32(KI.e, !0),
              TI = this.page.hostCall(hI, (() => this.host.RMI(this.id, WI, RI, sI.subarray(KI.d))));
            return this.outcomes.push([QI, TI]), !0
          }
          return II === SI.e && (this.page.hostCall(void 0, (() => {
            this.host.WMI(this.id, sI)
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
      resize(II, RI, sI, WI) {
        if (this.closed) return;
        const [QI, TI] = (0, BI.g)(II, RI, this.page.dpr(), sI, WI);
        QI === this.size[0] && TI === this.size[1] || (this.size = [QI, TI], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, QI, TI)
        })))
      }
      setMob(II, RI, sI, WI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.OMI(this.id, II, RI, sI, WI))))
      }
      setPet(II, RI, sI, WI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.cMI(this.id, II, RI, sI, WI))))
      }
      setPlayer(II, RI, sI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.eMI(this.id, II, RI, sI))))
      }
      setCompanions(II) {
        var RI;
        let {
          pet: sI,
          aura: WI
        } = II;
        if (this.closed) return;
        const QI = null !== (RI = null === sI || void 0 === sI ? void 0 : sI.model) && void 0 !== RI ? RI : -1,
          TI = new Float64Array(sI ? [sI.scale, ...sI.offset, sI.yawOffset, sI.bobAmplitude, sI.bobHz] : []),
          eI = new Float64Array(WI ? [...WI.offset, ...WI.half] : []);
        this.page.hostCall(void 0, (() => {
          var II, RI;
          this.host.TMI(this.id, QI, TI, null !== (II = null === sI || void 0 === sI ? void 0 : sI.flyClip) && void 0 !== II ? II : "", null !== (RI = null === WI || void 0 === WI ? void 0 : WI.opts) && void 0 !== RI ? RI : "", eI)
        }))
      }
      setNametag(II, RI, sI) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.lMI(this.id, II, RI, sI)
        }))
      }
      setFigure(II, RI, sI, WI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.gMI(this.id, II, RI, sI, WI))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const II = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === II || II.length < 3 ? null : {
          alpha: II[0],
          beta: II[1],
          radius: II[2]
        }
      }
      setOrbit(II) {
        let {
          alpha: RI,
          beta: sI,
          radius: WI
        } = II;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.AMI(this.id, RI, sI, WI)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((II => {
          this.settled.push(II)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, dI.i)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [II, RI] of this.outcomes) {
          const sI = RI === PI ? [] : [RI === yI ? II : (II | pI.d) >>> 0];
          this.models.taken(II, sI)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(II) {
        let RI = !1;
        if (II) {
          const II = this.host.qMI(this.id);
          for (const RI of II) this.models.request(RI);
          const sI = this.host.JMI(this.id);
          sI.length > 0 && this.images.onEvent(sI), RI = II.length > 0 || sI.length > 0
        }
        const sI = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          WI = RI || sI > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = WI ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(II) {
        this.page.hostCall(void 0, (() => {
          const RI = this.host.close(this.id);
          RI.length > 0 && this.images.onEvent(RI), this.page.isTrapped || II.keI(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const II = this.settled;
        this.settled = [];
        for (const RI of II) RI()
      }
    }
    class eR {
      constructor(II) {
        this.deps = II, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: II => {
            this.modelsFailed(II)
          },
          onWorkerLost: II => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${tI} a model worker was lost: ${II}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.XJ = {
          setShaderPack: (II, RI, sI, WI, QI) => (this.shaderPackArgs = [II, RI, sI, WI, QI], this.handOverShaderPack(), !0)
        }, this.frame = II => {
          this.frameId = null;
          const RI = this.host;
          if (null !== RI && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(II)) try {
              this.drawFrame(RI, II)
            } catch (sI) {
              if (!this.stopIfTrapped(sI) && (this.stop(`their frame threw: ${(0,VI.k)(sI)}`), (0, bI.q)(sI))) return void this.deps.onRenderFailed("frames_refused", sI);
              console.warn(`${tI} the previews stopped: their frame threw`, sI)
            } else this.startFrames()
        }, II.pack.onChange((() => {
          this.packChanged()
        })), II.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const II of this.previews.values()) II.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var II, RI;
        return null !== (II = null === (RI = this.host) || void 0 === RI ? void 0 : RI.attached()) && void 0 !== II && II
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((II, RI) => II + RI), 0) / this.costs.length
      }
      async bindSession(II, RI, sI) {
        const WI = this.binding,
          QI = this.sessionEnds;
        try {
          const TI = this.hostOf(II);
          if (!TI.sMI()) {
            const RI = (0, FI.c)().sampleCount,
              eI = await sI(RI);
            if (this.sessionEnds !== QI) return this.keepRendererOfEndedSession(II, TI, eI, RI, WI), RI;
            if (!TI.VgI(eI)) throw new Error("the page has a renderer already");
            (0, nI.y)(performance.now()), this.samples = RI, (0, iI.h)((0, bI.k)(II))
          }
          if (!TI.attach(RI)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === WI && this.endBinding()
        }
      }
      keepRendererOfEndedSession(II, RI, sI, WI, QI) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== QI) try {
          sI.free()
        } catch (TI) {
          console.warn(`${tI} an ended session's renderer didn't free`, TI)
        } else RI.VgI(sI) && ((0, nI.y)(performance.now()), this.samples = WI, (0, iI.h)(this.registryOf(II)))
      }
      async beginSession() {
        var II;
        let RI = () => {};
        const sI = new Promise((II => {
          RI = II
        }));
        this.binding = {
          done: sI,
          release: RI
        }, await (null === (II = this.opening) || void 0 === II ? void 0 : II.catch((() => null)));
        const WI = this.pageCanvas;
        return this.pageCanvas = null, WI
      }
      endSession(II) {
        var RI, sI;
        if (this.sessionEnds++, this.lastEndReturned = II, this.endBinding(), II) {
          try {
            var WI;
            null === (WI = this.host) || void 0 === WI || WI.detach()
          } catch (QI) {
            return void console.warn(`${tI} the session's core kept the page's renderer`, QI)
          }!0 === (null === (RI = this.host) || void 0 === RI ? void 0 : RI.attached()) && console.warn(`${tI} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (sI = this.host) || void 0 === sI ? void 0 : sI.sMI()) && (0, iI.h)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var II;
        null === (II = this.binding) || void 0 === II || II.release(), this.binding = null
      }
      async openPreview(II, RI, sI, WI) {
        const QI = await this.renderingHost(),
          TI = this.module;
        if (null === QI || null === TI) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(QI), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(TI)
        }));
        const eI = this.nextId++,
          gI = this.deps.createCanvas(),
          [MI, OI] = (0, BI.g)(RI, sI, this.deps.dpr(), WI);
        gI.width = MI, gI.height = OI;
        if (!this.guarded((() => (TI.XeI(eI, gI), QI.open(eI, MI, OI, II))))) throw this.hostCall(void 0, (() => {
          TI.keI(eI)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const lI = new TR(this, QI, eI, gI, [MI, OI], this.deps);
        return this.previews.set(eI, lI), this.startFrames(), lI
      }
      prefetch(II) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(II) : Promise.resolve(this.module)).then((async RI => {
          null !== RI && (await (null === II || void 0 === II ? void 0 : II("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(II) {
        return this.prefetchedOr(II, this.deps.fetchModel)
      }
      imageFile(II) {
        return this.prefetchedOr(II, WI.O)
      }
      prefetchedOr(II, RI) {
        const sI = this.prefetchedFiles.get(II);
        return void 0 === sI ? RI(II) : sI.catch((() => RI(II)))
      }
      async prefetchPlayerFiles() {
        const II = this.deps.playerFile().then((II => this.deps.files.url(II))),
          RI = await Promise.all([II, this.deps.images.lifeformAtlasUrl(dI.b)]).catch((() => null));
        if (null === RI) return;
        const [sI, WI] = RI, QI = (II, RI) => {
          if (null === II) return;
          const sI = RI(II);
          this.prefetchedFiles.set(II, sI), sI.catch((() => {
            this.prefetchedFiles.delete(II)
          }))
        };
        QI(sI, (II => this.modelFile(II))), QI(WI, (II => this.imageFile(II)))
      }
      loadModule(II) {
        return this.moduleLoad ??= this.deps.loadModule(II).then((II => (null === II && (this.moduleLoad = null), II)), (II => {
          throw this.moduleLoad = null, II
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((II => {
          throw this.animationTable = null, II
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((II => (this.modelsFailed(II), () => new Promise((() => {})))))
      }
      buildModel(II, RI) {
        return this.startModels(), this.models.then((sI => sI(II, RI))).then((II => this.unavailable ? new Promise((() => {})) : II))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(II) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${tI} the model workers didn't start: models won't draw in the previews`, II))
      }
      called(II) {
        return 0 !== II && this.logError(II, 0), II
      }
      closePreview(II) {
        this.previews.delete(II.id), null !== this.module && II.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(II) {
        if (null !== this.module && this.module !== II) throw new Error("a second renderer module on one page");
        return this.module = II, null === this.host && (this.host = this.guarded((() => new II.zeI)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: II
        } = this;
        null !== II && this.outsideCall("the game's start or end", (() => {
          II.MMI(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: II,
          shaderPackArgs: RI
        } = this;
        null !== II && null !== RI && this.outsideCall("the shader pack's hand-over", (() => {
          II.DgI(...RI) || console.warn(`${tI} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(II, RI) {
        try {
          this.hostCall(void 0, RI)
        } catch (sI) {
          this.stop(`${II} threw: ${(0,VI.k)(sI)}`), console.warn(`${tI} the previews stopped: ${II} threw`, sI)
        }
      }
      async loadAnimations(II) {
        const RI = eI(null),
          sI = this.module;
        try {
          RI.wasm = null === sI ? RI.wasm : this.hostCall(RI.wasm, (() => sI.uA()))
        } catch {}
        let WI, QI;
        try {
          WI = await this.fetchAnimationTable()
        } catch (TI) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: TI
          }, RI)
        }
        if (!this.settleIfTrapped()) {
          try {
            QI = II.QMI(WI)
          } catch (TI) {
            if (this.stopIfTrapped(TI)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: TI
            }, RI)
          }
          QI || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, RI)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const II = this.host;
        return null !== II && this.guarded((() => II.sMI())) ? II : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var II;
        const RI = null !== (II = this.module) && void 0 !== II ? II : await this.loadModule();
        if (null === RI) return null;
        const sI = this.hostOf(RI),
          WI = () => this.guarded((() => sI.sMI()));
        if (WI()) return sI;
        if (null !== (0, nI.N)() || (0, nI.e)()) return null;
        const QI = this.deps.createCanvas();
        QI.width = 1, QI.height = 1;
        const TI = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const eI = (0, FI.c)().sampleCount;
        let gI;
        try {
          gI = await (0, bI.w)(RI, "previewRenderer", QI, eI, mI.b, TI)
        } catch (MI) {
          throw MI instanceof rI.d ? this.stopForTrap(MI) : (0, bI.s)(MI) && await this.deps.onRenderFailed("start_failed", MI), MI
        }
        return this.guarded((() => sI.VgI(gI))) ? ((0, nI.y)(performance.now()), this.samples = eI, this.pageCanvas = QI, (0, iI.h)(this.registryOf(RI)), sI) : WI() ? sI : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(II, RI) {
        for (const eI of this.previews.values()) eI.feed();
        if (this.stopped) return;
        this.module.rY(this.deps.heldLow());
        const sI = this.deps.now(),
          WI = II.frame(RI);
        this.costs.push(this.deps.now() - sI), this.costs.length > 120 && this.costs.shift();
        const QI = 0 !== (256 & WI),
          TI = 255 & WI;
        for (const eI of this.previews.values()) {
          if (this.stopped) return;
          eI.collect(QI)
        }
        if (!this.stopped) {
          if (0 !== (512 & WI) && this.deps.onDrew(), QI) {
            const RI = II.zMI();
            for (let II = 0; II + 1 < RI.length; II += 2) RI[II] === kI.G.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(RI[II], RI[II + 1])
          }
          if (TI === NI) {
            const RI = II.IMI(),
              sI = RI[2] === kI.jd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${sI})`), void this.deps.onRenderFailed(sI, void 0, RI[1], RI[2] === kI.jd.RESTORE_LOST)
          }
          if (TI === aI) return this.stop(`renderer error ${II.ygI()} (detail ${II.hgI()})`), void this.deps.onFatal(II.ygI(), II.hgI());
          if (TI === oI) return this.stop("the page's renderer went with its session"), void console.warn(`${tI} the previews stopped: the page's renderer went with its session`);
          (0, XI.b)(RI), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? fI : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, nI.e)() && null === (0, nI.N)()
      }
      get isTrapped() {
        return null !== this.module && ((0, rI.i)(this.module) || "failed" === (0, JI.s)())
      }
      hostCall(II, RI) {
        if (this.settleIfTrapped()) return II;
        try {
          return RI()
        } catch (sI) {
          if (this.stopIfTrapped(sI)) return II;
          throw sI
        }
      }
      guarded(II) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return II()
        } catch (RI) {
          throw this.stopIfTrapped(RI), RI
        }
      }
      registryOf(II) {
        return {
          qeI: (RI, sI) => {
            this.hostCall(void 0, (() => {
              II.qeI(RI, sI)
            }))
          },
          EeI: RI => {
            this.hostCall(void 0, (() => {
              II.EeI(RI)
            }))
          },
          ...void 0 === II.weI ? {} : {
            weI: (RI, sI) => {
              this.hostCall(void 0, (() => {
                var WI;
                null === (WI = II.weI) || void 0 === WI || WI.call(II, RI, sI)
              }))
            }
          },
          ...void 0 === II.JeI ? {} : {
            JeI: RI => {
              this.hostCall(void 0, (() => {
                var sI;
                null === (sI = II.JeI) || void 0 === sI || sI.call(II, RI)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(fI), (0, iI.h)(null)), !0)
      }
      stopIfTrapped(II) {
        return !(null === this.module || !(0, rI.j)(this.module, II)) && (this.stopForTrap(II), !0)
      }
      stopForTrap(II) {
        this.stop(`their module trapped: ${(0,VI.k)(II)}`), (0, iI.h)(null), (0, DI.c)("previews", II)
      }
      stop(II) {
        this.stopped = !0, this.stopCause ??= II;
        for (const RI of this.previews.values()) RI.abandon()
      }
      logError(II, RI) {
        const sI = `${II}:${RI}`;
        this.loggedErrors.has(sI) || (this.loggedErrors.add(sI), console.warn(`${tI} error ${II} (detail ${RI})`))
      }
    }
    let gR = null;

    function MR() {
      return gR ??= new eR(function() {
        const II = (0, vI.p)(qI.clientSideServerUrls.staticUrl, {
          packUrl: II => {
            var RI, sI;
            return null !== (RI = null === (sI = dI.e.current) || void 0 === sI ? void 0 : sI.modelUrl(II)) && void 0 !== RI ? RI : null
          }
        });
        return {
          loadModule: QR,
          startModels: async II => {
            const {
              pageModelPool: RI
            } = await sI.e(56).then((() => sI(57525))), {
              pool: WI
            } = RI(II);
            return (II, RI) => WI.build(II, RI)
          },
          fetchAnimations: async () => gI(await (0, WI.O)(RR())),
          playerFile: async () => (await (0, vI.o)()).PLAYER_FILE,
          onAnimationsFailed: (II, RI) => {
            MI("previewAnimations", RR(), II, RI)
          },
          provideBuiltInAnimationPack: II => {
            cI().provide(II)
          },
          openExtras: nI.F,
          files: II,
          images: (0, dI.l)((0, SI.p)(II.url), (() => dI.e.current)),
          pack: dI.e,
          game: jI.e,
          fetchModel: II => (0, vI.h)(II),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: II => requestAnimationFrame(II),
          cancelFrame: II => {
            cancelAnimationFrame(II)
          },
          onRenderFailed: sR,
          onFatal: (II, RI) => {
            console.error(`${tI} the previews stopped: renderer error ${II} (detail ${RI})`)
          },
          onDeviceLost: () => {
            (0, nI.J)() === CI.b.webgpu && ((0, xI.i)((0, JI.H)() ? (0, bI.S)((0, JI.t)()) : null), wI.A.lost())
          },
          onDrew: () => {
            wI.A.drew(), (0, HI.p)()
          },
          frameDue: HI.u,
          heldLow: HI.r
        }
      }()), gR
    }
    var OR = sI(727),
      lR = sI(41869),
      AR = sI(5214);
    const cR = {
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
    var zR = sI(42382),
      JR = sI(42349),
      qR = sI(45508);
    class XR {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(II, RI) {
        const sI = void 0 === II ? null : (0, JR.i)(II),
          WI = void 0 === RI ? null : (0, JR.g)(RI);
        return sI === this.pet && WI === this.aura || (this.pet = sI, this.aura = WI, this.companions = {
          pet: sI && wR(sI),
          aura: WI && ER(WI)
        }), this.companions
      }
    }

    function wR(II) {
      var RI;
      const sI = qR.COSMETIC_MODEL_KEYS.get(II.model);
      if (void 0 === sI) return console.warn(`[bloxd-previews] pet model ${II.model} isn't a Player attachment model`), null;
      const {
        scale: WI,
        followOffset: QI,
        yawOffset: TI,
        bobAmplitude: eI,
        bobHz: gI,
        clips: MI
      } = II;
      return {
        model: sI,
        scale: WI,
        offset: QI,
        yawOffset: TI,
        bobAmplitude: eI,
        bobHz: gI,
        flyClip: null !== (RI = null === MI || void 0 === MI ? void 0 : MI.fly) && void 0 !== RI ? RI : null
      }
    }

    function ER(II) {
      const {
        opts: RI,
        half: sI
      } = (0, zR.d)(II);
      return {
        opts: JSON.stringify(RI),
        offset: II.offset,
        half: sI
      }
    }
    var kR = sI(4380),
      bR = sI(39074),
      xR = sI(44797);
    const SR = "[bloxd-previews]",
      HR = new Uint32Array(5);

    function pR(II) {
      return OR.m.indexOf(II)
    }
    const vR = new WeakSet;

    function KR(II) {
      const RI = (0, lR.f)(II),
        sI = null === RI ? -1 : rR(RI);
      return -1 !== sI ? sI : (vR.has(II) || (vR.add(II), console.warn(`${SR} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function rR(II) {
      var RI;
      return null !== (RI = cR[II]) && void 0 !== RI ? RI : -1
    }

    function dR(II, RI) {
      const {
        canvas: sI
      } = RI;
      sI.style.width = "100%", sI.style.height = "100%", sI.style.display = "block", II.appendChild(sI)
    }

    function jR(II) {
      const RI = II.getBoundingClientRect();
      return [RI.width, RI.height]
    }
    class nR {
      constructor(II, RI) {
        this.preview = II, this.showView = RI
      }
      show(II) {
        this.showView(this.preview, II)
      }
      resize(II, RI) {
        this.preview.resize(II, RI)
      }
      close() {
        this.preview.close()
      }
    }
    class ZR {
      constructor(II) {
        this.preview = II, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new XR, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, kR.d)(II), this.dev = {
          canvas: () => II.canvas,
          captureFrame: RI => (0, xR.b)((() => II.isClosed ? null : II.canvas), HI.e, RI),
          isolateHead: () => {
            console.warn(`${SR} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${SR} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${SR} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = II.untilSettled().then((() => {
          if (II.isStopped) throw new Error(`${SR} the previews stopped before the character drew: ${II.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(II, RI) {
        this.cosmetics[II] = RI, this.apply()
      }
      setNametag(II) {
        var RI;
        if (this.nametag = II, null === (RI = this.stopRasteringNametag) || void 0 === RI || RI.call(this), this.stopRasteringNametag = null, null === II || void 0 === II || !II.name) return void this.preview.setNametag("", "null", "null");
        const sI = () => {
          this.preview.setNametag(II.name, JSON.stringify(II.nameColour), JSON.stringify(II.ranks))
        };
        bR.k.untilLoadedFor(II.name).then((() => {
          this.nametag !== II || this.preview.isClosed || (sI(), this.stopRasteringNametag = (0, bR.j)(sI))
        }))
      }
      playEmote(II) {
        null === II || II !== this.emote ? (this.emote = II, this.apply()) : this.preview.replay()
      }
      untilDrawn(II) {
        return this.preview.untilSettled()
      }
      setOrbit(II) {
        let {
          yaw: RI,
          pitch: sI,
          radius: WI
        } = II;
        const QI = this.preview.orbit;
        null !== QI && this.preview.setOrbit({
          alpha: RI,
          beta: sI,
          radius: null !== WI && void 0 !== WI ? WI : QI.radius
        })
      }
      resetCamera() {}
      resize(II, RI, sI) {
        this.preview.resize(II, RI, void 0, sI)
      }
      close() {
        var II;
        null === (II = this.stopRasteringNametag) || void 0 === II || II.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var II;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), HR, null === (II = this.emote) ? -1 : rR(II));
        const RI = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        RI !== this.companions && (this.companions = RI, this.preview.setCompanions(RI))
      }
    }

    function LR(II, RI) {
      let {
        mobType: sI,
        variation: WI,
        animation: QI
      } = RI;
      II.setMob(pR(sI), null !== WI && void 0 !== WI ? WI : "", 1, KR(QI))
    }

    function CR(II, RI) {
      let {
        mobType: sI,
        variation: WI,
        metaInfo: QI,
        tamed: TI
      } = RI;
      II.setPet(pR(sI), WI, QI, TI)
    }
    const FR = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class iR {
      constructor(II, RI, sI, WI) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, II(sI.width, WI[1], WI).then((II => {
          if (this.closed) return void II.close();
          const {
            style: sI
          } = II.canvas;
          sI.position = "absolute", sI.top = "0", sI.visibility = "hidden", dR(RI, II), this.preview = II, this.apply()
        })).catch((II => {
          console.error(`${SR} couldn't open a lineup figure`, II)
        }))
      }
      update(II, RI, sI, WI, QI) {
        this.figure = II, this.shown = RI, this.order = sI, this.span = WI, this.lineup = QI, this.apply()
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.preview) || void 0 === II || II.close(), this.preview = null
      }
      apply() {
        var II;
        const {
          preview: RI,
          figure: sI,
          lineup: WI
        } = this;
        if (null === RI || null === sI) return;
        if (this.given !== sI) {
          var QI;
          this.given = sI, this.loaded = !1;
          const II = null === sI.Av ? 0 : null !== (QI = (0, AR.d)(sI.Av)) && void 0 !== QI ? QI : 0;
          RI.setFigure(function(II) {
            return JSON.stringify(Object.fromEntries(II.cosmetics))
          }(sI), II, KR(sI.animation), sI.size), RI.untilSettled().then((() => {
            this.given === sI && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: TI,
          width: eI
        } = this.span;
        RI.resize(eI, WI[1], WI);
        const {
          style: gI
        } = RI.canvas;
        gI.top = -(null !== (II = sI.lift) && void 0 !== II ? II : 0) * WI[1] + "px", gI.left = `${TI}px`, gI.width = `${eI}px`, gI.zIndex = this.order, gI.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class mR {
      constructor(II, RI) {
        this.open = RI, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = jR(II), this.layer = document.createElement("div");
        const {
          style: sI
        } = this.layer;
        sI.position = "relative", sI.isolation = "isolate", sI.overflow = "hidden", sI.width = "100%", sI.height = "100%", sI.pointerEvents = "none", II.appendChild(this.layer)
      }
      show(II) {
        this.view = II, this.place()
      }
      resize(II, RI) {
        this.size = [II, RI], this.place()
      }
      close() {
        for (const II of this.figures) II.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: II,
          shown: RI
        } = this.view;
        for (const WI of this.figures.splice(II.length)) WI.close();
        const {
          size: sI
        } = this;
        II.forEach(((WI, QI) => {
          var TI;
          const eI = function(II, RI, sI, WI) {
            let [QI, TI] = WI;
            const eI = (II + .5) * QI / RI,
              gI = Math.min(Math.max(QI / RI, 2 * sI * TI), 2 * Math.max(eI, QI - eI));
            return {
              left: eI - gI / 2,
              width: gI
            }
          }(QI, II.length, function(II) {
            let {
              animation: RI,
              size: sI
            } = II;
            const {
              aimed: WI,
              ready: QI
            } = FR;
            return (KR(RI) === cR.gunAimed ? WI : QI) * sI
          }(WI), sI);
          this.figures[QI] ??= new iR(this.open, this.layer, eI, sI), this.figures[QI].update(WI, null !== (TI = RI[QI]) && void 0 !== TI && TI, function(II, RI) {
            return String(Math.round(1e3 * II) + RI)
          }(WI.size, QI), eI, sI)
        }))
      }
    }
    const VR = {
      player: UI,
      store: GI,
      showcase: uI
    };
    class DR {
      constructor(II) {
        this.page = II, this.client = "wasm"
      }
      async openMob(II) {
        return new nR(await this.open(II, YI), LR)
      }
      async openPet(II) {
        return new nR(await this.open(II, YI), CR)
      }
      openMobLineup(II) {
        return new mR(II, ((II, RI, sI) => this.page.openPreview(YI, II, RI, sI)))
      }
      async openCharacter(II, RI) {
        return new ZR(await this.open(II, VR[RI]))
      }
      async open(II, RI) {
        const [sI, WI] = jR(II), QI = await this.page.openPreview(RI, sI, WI);
        return dR(II, QI), QI
      }
    }
  },
  56024: (II, RI, sI) => {
    II.exports = sI.p + "static/media/builtInAnimations.anim.a54a5a80da30384f359b.gz"
  },
  56029: (II, RI, sI) => {
    II.exports = sI.p + "static/media/previewAnimations.dat.58e635794ca8c841f28b.gz"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);