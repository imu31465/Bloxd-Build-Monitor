export const id = 73;
export const ids = [73];
export const modules = {
  41257: (CC, DC, lC) => {
    function oC(CC) {
      return void 0 === CC ? void 0 : [CC[0], CC[1], CC[2]]
    }

    function aC(CC) {
      const DC = CC.particles;
      return {
        opts: {
          texture: DC.texture,
          mc: DC.mc,
          minLifeTime: DC.minLifeTime,
          maxLifeTime: DC.maxLifeTime,
          minSize: DC.minSize,
          maxSize: DC.maxSize,
          minEmitPower: DC.minEmitPower,
          maxEmitPower: DC.maxEmitPower,
          emitRate: DC.emitRate,
          gravity: oC(DC.gravity),
          dir1: oC(DC.dir1),
          dir2: oC(DC.dir2),
          colorGradients: DC.colorGradients,
          blendMode: DC.blendMode
        },
        half: [DC.width / 2, DC.height / 2, DC.depth / 2]
      }
    }
    lC.d(DC, {
      c: () => aC
    })
  },
  41239: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      e: () => vC,
      i: () => LC,
      l: () => AC
    });
    var oC = lC(235);
    const aC = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      PC = "PetRoot";
    let AC = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      KC = aC;
    new Map, new Map;

    function LC(CC) {
      var DC;
      return null !== (DC = (0, oC.d)(AC, CC)) && void 0 !== DC ? DC : null
    }

    function vC(CC) {
      var DC;
      return null !== (DC = (0, oC.d)(KC, CC)) && void 0 !== DC ? DC : null
    }
  },
  40763: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      e: () => PC
    });
    const oC = new WeakMap;

    function aC(CC, DC) {
      return oC.set(CC, DC), CC
    }

    function PC(CC) {
      var DC;
      return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
    }
  },
  43526: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      return new Promise((oC => {
        const aC = setTimeout((() => {
            PC(), oC(null)
          }), lC),
          PC = DC((() => {
            clearTimeout(aC);
            const DC = CC();
            oC(null === DC ? null : function(CC) {
              if (0 === CC.width || 0 === CC.height) return null;
              const DC = document.createElement("canvas");
              DC.width = CC.width, DC.height = CC.height;
              const lC = DC.getContext("2d");
              return lC ? (lC.drawImage(CC, 0, 0), DC) : null
            }(DC))
          }))
      }))
    }
    lC.d(DC, {
      b: () => oC
    })
  },
  38044: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      i: () => PC
    });
    const oC = 4e5,
      aC = 2;

    function PC(CC, DC, lC) {
      let [PC, AC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, DC], KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC, LC = Math.min(Number.isFinite(lC) && lC > 0 ? lC : 1, aC);
      const vC = Math.max(0, PC, CC) * Math.max(0, AC, DC) * LC * LC;
      return vC > KC && (LC *= Math.sqrt(KC / vC)), [Math.max(1, Math.floor(Math.max(0, CC) * LC)), Math.max(1, Math.floor(Math.max(0, DC) * LC))]
    }
  },
  35877: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      f: () => cC,
      j: () => bC
    });
    const oC = .01,
      aC = .08,
      PC = .01,
      AC = 5,
      KC = 100,
      LC = 40,
      vC = 800;

    function bC(CC, DC, lC) {
      return {
        ...CC,
        alpha: CC.alpha - DC * oC,
        beta: Math.min(Math.PI - PC, Math.max(PC, CC.beta - lC * oC))
      }
    }

    function cC(CC) {
      const {
        canvas: DC
      } = CC;
      let lC = null;
      const oC = CC => {
          var oC;
          lC = {
            pointer: CC.pointerId,
            x: CC.clientX,
            y: CC.clientY
          }, null === (oC = DC.setPointerCapture) || void 0 === oC || oC.call(DC, CC.pointerId)
        },
        PC = DC => {
          var oC;
          const aC = CC.orbit;
          if ((null === (oC = lC) || void 0 === oC ? void 0 : oC.pointer) !== DC.pointerId || null === aC) return;
          const PC = DC.clientX - lC.x,
            AC = DC.clientY - lC.y;
          lC = {
            ...lC,
            x: DC.clientX,
            y: DC.clientY
          }, CC.setOrbit({
            ...bC(aC, PC, AC),
            radius: aC.radius
          })
        },
        cC = CC => {
          var DC;
          (null === (DC = lC) || void 0 === DC ? void 0 : DC.pointer) === CC.pointerId && (lC = null)
        },
        hC = DC => {
          const lC = CC.orbit;
          if (null === lC) return;
          DC.preventDefault();
          const oC = DC.deltaY * (DC.deltaMode === WheelEvent.DOM_DELTA_LINE ? LC : DC.deltaMode === WheelEvent.DOM_DELTA_PAGE ? vC : 1),
            PC = Math.min(KC, Math.max(AC, lC.radius + oC * aC));
          CC.setOrbit({
            ...lC,
            radius: PC
          })
        };
      return DC.style.touchAction = "none", DC.addEventListener("pointerdown", oC), DC.addEventListener("pointermove", PC), DC.addEventListener("pointerup", cC), DC.addEventListener("pointercancel", cC), DC.addEventListener("wheel", hC, {
        passive: !1
      }), () => {
        DC.removeEventListener("pointerdown", oC), DC.removeEventListener("pointermove", PC), DC.removeEventListener("pointerup", cC), DC.removeEventListener("pointercancel", cC), DC.removeEventListener("wheel", hC)
      }
    }
  },
  54161: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      WasmPreviewHost: () => tD,
      pageBuiltInAnimationPack: () => hC,
      pagePreviews: () => KD,
      previewModule: () => pC
    });
    var oC = lC(2571),
      aC = lC(710);
    const PC = "[bloxd-wasm-client]";

    function AC(CC) {
      const DC = {
        wasm: "unknown",
        client: String(aC.c)
      };
      try {
        var lC;
        DC.wasm = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.Vc()) && void 0 !== lC ? lC : DC.wasm
      } catch {}
      return DC
    }
    async function KC(CC) {
      if (CC.length < 2 || 31 !== CC[0] || 139 !== CC[1]) return CC;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: DC
        } = await Promise.resolve().then((() => lC(4111)));
        return DC(CC)
      }
      const DC = new Blob([CC]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(DC).arrayBuffer())
    }

    function LC(CC, DC, oC, aC) {
      Promise.resolve().then((() => lC(38257))).then((lC => {
        let {
          reportDataLoadFailure: PC
        } = lC;
        PC(CC, DC, oC, aC)
      }), (DC => {
        console.warn(`${PC} ${CC} didn't load, and the report couldn't be sent`, oC.error, DC)
      }))
    }
    const vC = [3e4, 12e4, 3e5];
    class bC {
      constructor(CC) {
        this.deps = CC, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((CC => {
          this.resolveSet = CC
        }))
      }
      provide(CC) {
        return this.loading ??= this.load(CC), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(CC) {
        const DC = AC(CC),
          lC = await async function(CC, DC) {
            let lC;
            try {
              lC = await CC()
            } catch (oC) {
              return {
                stage: "fetch",
                error: oC
              }
            }
            try {
              return DC(lC) ? null : {
                stage: "decode",
                error: null
              }
            } catch (oC) {
              return {
                stage: "decode",
                error: oC
              }
            }
          }((() => this.deps.fetch()), (DC => {
            const lC = CC.NaC(DC);
            return lC && this.resolveSet(DC), lC
          }));
        if (null !== lC) {
          if ("fetch" === lC.stage) {
            this.loading = null;
            const DC = vC[this.retries++];
            void 0 !== DC && this.deps.later((() => {
              this.provide(CC)
            }), DC)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(lC, DC))
        }
      }
    }
    let cC = null;

    function hC() {
      return cC ??= new bC({
        fetch: async () => KC(await (0, oC.R)(kC(), {
          priority: "low"
        })),
        onFailed: (CC, DC) => {
          LC("builtInAnimations", kC(), CC, DC)
        },
        later: (CC, DC) => {
          setTimeout(CC, DC)
        }
      }), cC
    }

    function kC() {
      return lC(54163)
    }
    var QC = lC(2567),
      rC = lC(1321),
      yC = lC(361),
      iC = lC(359),
      XC = lC(728),
      RC = lC(5928),
      EC = lC(38188),
      xC = lC(38213),
      nC = lC(43296),
      wC = (lC(38291), lC(38036)),
      uC = lC(38350),
      jC = lC(38353),
      SC = lC(38355),
      BC = lC(38202),
      sC = lC(43307),
      ZC = lC(43311),
      UC = lC(38179),
      TC = lC(43202),
      dC = lC(43231),
      MC = lC(38373),
      IC = lC(43240),
      eC = lC(43301),
      qC = lC(38047),
      tC = lC(37988),
      FC = lC(2558),
      JC = lC(38044);
    const OC = "[bloxd-previews]",
      VC = 0,
      HC = 1,
      WC = 2,
      mC = 3,
      fC = 1,
      GC = 2,
      gC = 3,
      zC = 0,
      YC = 1,
      NC = 2;

    function pC(CC) {
      const DC = CC,
        lC = (0, EC.P)(CC),
        oC = (0, EC.q)(CC);
      return null !== lC && null !== oC && "function" === typeof DC.HaC && "function" === typeof DC.GaC && "function" === typeof DC.YaC && "function" === typeof DC.hV ? DC : null
    }

    function CD() {
      return lC(54165)
    }
    async function DD(CC, DC, oC) {
      var aC;
      let PC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === CC && (0, UC.u)();
      const KC = await (0, UC.L)();
      if (null === KC || (0, EC.u)(KC) || (0, UC.e)()) return;
      const LC = "webgpu" === KC.backend;
      if (!LC && "lost" !== CC) return;
      const vC = LC && (0, iC.v)(KC.adapter, null !== oC && void 0 !== oC ? oC : null, "lost" === CC, PC),
        bC = null !== (aC = "lost" === CC ? (0, xC.j)((0, QC.U)() ? (0, EC.P)((0, QC.F)()) : null) : void 0) && void 0 !== aC ? aC : DC,
        cC = LC ? (0, EC.Y)(CC, void 0, (0, xC.b)(bC)) : (0, XC.t)() ? null : XC.d;
      if (null === cC) {
        (0, UC.o)();
        try {
          await async function(CC, DC, oC, aC, PC) {
            let {
              restoreLost: KC,
              adapterRemembered: LC
            } = PC;
            const vC = (0, QC.U)(),
              {
                flushCrashReports: bC,
                reportRenderReload: cC
              } = await Promise.resolve().then((() => lC(38257)));
            cC(CC.backend, aC, AC(vC ? (0, QC.F)() : null), {
              from: "home",
              cause: DC,
              restoreLost: KC,
              adapterRemembered: LC,
              ...lD(CC, DC, oC)
            }), await bC(dC.c)
          }(KC, CC, bC, null !== oC && void 0 !== oC ? oC : "start_failed" === CC ? 0 : 1, {
            restoreLost: PC,
            adapterRemembered: vC
          })
        } catch (kC) {
          console.warn(`${OC} ${KC.backend} failed at home (${CC}), and its report couldn't be sent`, kC)
        }(0, dC.h)()
      } else {
        var hC;
        const DC = lD(KC, CC, bC),
          oC = `${LC?"WebGPU":"WebGL"} failed at home (${CC}${void 0===DC.error?"":`: ${DC.error instanceof Error?DC.error.message:(0,tC.l)(DC.error)}`}) and ${cC}`;
        console.warn(`${OC} ${oC}: the previews stop`, null !== (hC = DC.error) && void 0 !== hC ? hC : ""), (0, UC.q)({
          why: oC,
          webgpu: LC
        });
        try {
          const {
            countRenderLost: oC
          } = await Promise.resolve().then((() => lC(38257)));
          oC(CC, DC.error, DC.context)
        } catch (rC) {
          console.warn(`${OC} ${KC.backend} failed at home (${CC}), and its count couldn't be sent`, rC)
        }
      }
    }

    function lD(CC, DC, lC) {
      let {
        adapter: oC
      } = CC;
      return {
        error: lC,
        context: {
          adapter: oC,
          boundAtMs: "start_failed" === DC ? null : (0, UC.H)(),
          indirectHangs: (0, UC.x)(),
          restoresSkipped: (0, UC.J)()
        }
      }
    }
    async function oD(CC) {
      if (!(0, QC.U)()) {
        await (null === CC || void 0 === CC ? void 0 : CC("renderer pick", {
          longStep: !0
        }));
        const DC = await (0, UC.L)();
        if (null === DC || (0, EC.u)(DC)) return null;
        const lC = await DC.load();
        if (await (null === CC || void 0 === CC ? void 0 : CC("renderer instantiation", {
            longStep: !0
          })), await (0, TC.d)(lC), !(0, QC.U)()) return null
      }
      return pC((0, QC.F)())
    }
    class aD {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.page = CC, this.host = DC, this.id = lC, this.canvas = oC, this.size = aC, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const AC = {
            ...PC.images,
            glbUrl: CC => {
              var DC;
              return null !== (DC = this.models.drawnUrl(CC)) && void 0 !== DC ? DC : PC.images.glbUrl(CC)
            }
          },
          KC = DC => CC.modelFile(DC);
        this.images = new nC.g(AC, (CC => {
          console.warn(`${OC} image ${CC.key.kind}:${CC.key.index}:${CC.key.word} failed`, CC.error)
        }), {
          fetchFile: KC,
          fetchImage: DC => CC.imageFile(DC)
        }), CC.startModels(), this.models = new uC.g(PC.files, ((DC, lC) => CC.buildModel(DC, lC)), (CC => {
          console.warn(`${OC} model file ${CC.file} (${CC.url}) failed`, CC.error)
        }), {
          fetchFile: KC,
          onWritten: (CC, DC) => {
            this.images.glbWritten(CC, DC)
          },
          onTaken: (CC, DC) => {
            this.images.glbTaken(CC, DC)
          }
        }), this.write = (CC, DC, lC) => {
          if (this.closed) return !0;
          if (CC === uC.b) {
            const CC = new DataView(lC.buffer, lC.byteOffset, SC.c),
              oC = CC.getUint32(0, !0),
              aC = CC.getUint32(SC.e, !0),
              PC = this.page.hostCall(NC, (() => this.host.JAC(this.id, oC, DC, lC.subarray(SC.c))));
            return this.outcomes.push([aC, PC]), !0
          }
          return CC === nC.e && (this.page.hostCall(void 0, (() => {
            this.host.VAC(this.id, lC)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(CC, DC, lC, oC) {
        if (this.closed) return;
        const [aC, PC] = (0, JC.i)(CC, DC, this.page.dpr(), lC, oC);
        aC === this.size[0] && PC === this.size[1] || (this.size = [aC, PC], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, aC, PC)
        })))
      }
      setMob(CC, DC, lC, oC) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.gAC(this.id, CC, DC, lC, oC))))
      }
      setPet(CC, DC, lC, oC) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.NAC(this.id, CC, DC, lC, oC))))
      }
      setPlayer(CC, DC, lC) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.mAC(this.id, CC, DC, lC))))
      }
      setCompanions(CC) {
        var DC;
        let {
          pet: lC,
          aura: oC
        } = CC;
        if (this.closed) return;
        const aC = null !== (DC = null === lC || void 0 === lC ? void 0 : lC.model) && void 0 !== DC ? DC : -1,
          PC = new Float64Array(lC ? [lC.scale, ...lC.offset, lC.yawOffset, lC.bobAmplitude, lC.bobHz] : []),
          AC = new Float64Array(oC ? [...oC.offset, ...oC.half] : []);
        this.page.hostCall(void 0, (() => {
          var CC, DC;
          this.host.WAC(this.id, aC, PC, null !== (CC = null === lC || void 0 === lC ? void 0 : lC.flyClip) && void 0 !== CC ? CC : "", null !== (DC = null === oC || void 0 === oC ? void 0 : oC.opts) && void 0 !== DC ? DC : "", AC)
        }))
      }
      setNametag(CC, DC, lC) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.zAC(this.id, CC, DC, lC)
        }))
      }
      setFigure(CC, DC, lC, oC) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.fAC(this.id, CC, DC, lC, oC))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const CC = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === CC || CC.length < 3 ? null : {
          alpha: CC[0],
          beta: CC[1],
          radius: CC[2]
        }
      }
      setOrbit(CC) {
        let {
          alpha: DC,
          beta: lC,
          radius: oC
        } = CC;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.YAC(this.id, DC, lC, oC)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((CC => {
          this.settled.push(CC)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, sC.f)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [CC, DC] of this.outcomes) {
          const lC = DC === zC ? [] : [DC === YC ? CC : (CC | uC.e) >>> 0];
          this.models.taken(CC, lC)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(CC) {
        let DC = !1;
        if (CC) {
          const CC = this.host.DKC(this.id);
          for (const DC of CC) this.models.request(DC);
          const lC = this.host.CKC(this.id);
          lC.length > 0 && this.images.onEvent(lC), DC = CC.length > 0 || lC.length > 0
        }
        const lC = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          oC = DC || lC > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = oC ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(CC) {
        this.page.hostCall(void 0, (() => {
          const DC = this.host.close(this.id);
          DC.length > 0 && this.images.onEvent(DC), this.page.isTrapped || CC.YaC(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const CC = this.settled;
        this.settled = [];
        for (const DC of CC) DC()
      }
    }
    class PD {
      constructor(CC) {
        this.deps = CC, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: CC => {
            this.modelsFailed(CC)
          },
          onWorkerLost: CC => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${OC} a model worker was lost: ${CC}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.yQ = {
          setShaderPack: (CC, DC, lC, oC, aC) => (this.shaderPackArgs = [CC, DC, lC, oC, aC], this.handOverShaderPack(), !0)
        }, this.frame = CC => {
          this.frameId = null;
          const DC = this.host;
          if (null !== DC && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(CC)) try {
              this.drawFrame(DC, CC)
            } catch (lC) {
              if (!this.stopIfTrapped(lC) && (this.stop(), (0, EC.v)(lC))) return void this.deps.onRenderFailed("frames_refused", lC);
              console.warn(`${OC} the previews stopped: their frame threw`, lC)
            } else this.startFrames()
        }, CC.pack.onChange((() => {
          this.packChanged()
        })), CC.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const CC of this.previews.values()) CC.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var CC, DC;
        return null !== (CC = null === (DC = this.host) || void 0 === DC ? void 0 : DC.attached()) && void 0 !== CC && CC
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((CC, DC) => CC + DC), 0) / this.costs.length
      }
      async bindSession(CC, DC, lC) {
        const oC = this.binding,
          aC = this.sessionEnds;
        try {
          const PC = this.hostOf(CC);
          if (!PC.OAC()) {
            const DC = (0, IC.h)().sampleCount,
              AC = await lC(DC);
            if (this.sessionEnds !== aC) return this.keepRendererOfEndedSession(CC, PC, AC, DC, oC), DC;
            if (!PC.EAC(AC)) throw new Error("the page has a renderer already");
            (0, UC.t)(performance.now()), this.samples = DC, (0, eC.g)((0, EC.q)(CC))
          }
          if (!PC.attach(DC)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === oC && this.endBinding()
        }
      }
      keepRendererOfEndedSession(CC, DC, lC, oC, aC) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== aC) try {
          lC.free()
        } catch (PC) {
          console.warn(`${OC} an ended session's renderer didn't free`, PC)
        } else DC.EAC(lC) && ((0, UC.t)(performance.now()), this.samples = oC, (0, eC.g)(this.registryOf(CC)))
      }
      async beginSession() {
        var CC;
        let DC = () => {};
        const lC = new Promise((CC => {
          DC = CC
        }));
        this.binding = {
          done: lC,
          release: DC
        }, await (null === (CC = this.opening) || void 0 === CC ? void 0 : CC.catch((() => null)));
        const oC = this.pageCanvas;
        return this.pageCanvas = null, oC
      }
      endSession(CC) {
        var DC, lC;
        if (this.sessionEnds++, this.lastEndReturned = CC, this.endBinding(), CC) {
          try {
            var oC;
            null === (oC = this.host) || void 0 === oC || oC.detach()
          } catch (aC) {
            return void console.warn(`${OC} the session's core kept the page's renderer`, aC)
          }!0 === (null === (DC = this.host) || void 0 === DC ? void 0 : DC.attached()) && console.warn(`${OC} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (lC = this.host) || void 0 === lC ? void 0 : lC.OAC()) && (0, eC.g)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var CC;
        null === (CC = this.binding) || void 0 === CC || CC.release(), this.binding = null
      }
      async openPreview(CC, DC, lC, oC) {
        const aC = await this.renderingHost(),
          PC = this.module;
        if (null === aC || null === PC) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(aC), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(PC)
        }));
        const AC = this.nextId++,
          KC = this.deps.createCanvas(),
          [LC, vC] = (0, JC.i)(DC, lC, this.deps.dpr(), oC);
        KC.width = LC, KC.height = vC;
        if (!this.guarded((() => (PC.GaC(AC, KC), aC.open(AC, LC, vC, CC))))) throw this.hostCall(void 0, (() => {
          PC.YaC(AC)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const bC = new aD(this, aC, AC, KC, [LC, vC], this.deps);
        return this.previews.set(AC, bC), this.startFrames(), bC
      }
      prefetch(CC) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(CC) : Promise.resolve(this.module)).then((async DC => {
          null !== DC && (await (null === CC || void 0 === CC ? void 0 : CC("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(CC) {
        return this.prefetchedOr(CC, this.deps.fetchModel)
      }
      imageFile(CC) {
        return this.prefetchedOr(CC, oC.R)
      }
      prefetchedOr(CC, DC) {
        const lC = this.prefetchedFiles.get(CC);
        return void 0 === lC ? DC(CC) : lC.catch((() => DC(CC)))
      }
      async prefetchPlayerFiles() {
        const CC = this.deps.playerFile().then((CC => this.deps.files.url(CC))),
          DC = await Promise.all([CC, this.deps.images.lifeformAtlasUrl(sC.b)]).catch((() => null));
        if (null === DC) return;
        const [lC, oC] = DC, aC = (CC, DC) => {
          if (null === CC) return;
          const lC = DC(CC);
          this.prefetchedFiles.set(CC, lC), lC.catch((() => {
            this.prefetchedFiles.delete(CC)
          }))
        };
        aC(lC, (CC => this.modelFile(CC))), aC(oC, (CC => this.imageFile(CC)))
      }
      loadModule(CC) {
        return this.moduleLoad ??= this.deps.loadModule(CC).then((CC => (null === CC && (this.moduleLoad = null), CC)), (CC => {
          throw this.moduleLoad = null, CC
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((CC => {
          throw this.animationTable = null, CC
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((CC => (this.modelsFailed(CC), () => new Promise((() => {})))))
      }
      buildModel(CC, DC) {
        return this.startModels(), this.models.then((lC => lC(CC, DC))).then((CC => this.unavailable ? new Promise((() => {})) : CC))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(CC) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${OC} the model workers didn't start: models won't draw in the previews`, CC))
      }
      called(CC) {
        return 0 !== CC && this.logError(CC, 0), CC
      }
      closePreview(CC) {
        this.previews.delete(CC.id), null !== this.module && CC.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(CC) {
        if (null !== this.module && this.module !== CC) throw new Error("a second renderer module on one page");
        return this.module = CC, null === this.host && (this.host = this.guarded((() => new CC.HaC)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: CC
        } = this;
        null !== CC && this.outsideCall("the game's start or end", (() => {
          CC.GAC(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: CC,
          shaderPackArgs: DC
        } = this;
        null !== CC && null !== DC && this.outsideCall("the shader pack's hand-over", (() => {
          CC.nAC(...DC) || console.warn(`${OC} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(CC, DC) {
        try {
          this.hostCall(void 0, DC)
        } catch (lC) {
          this.stop(), console.warn(`${OC} the previews stopped: ${CC} threw`, lC)
        }
      }
      async loadAnimations(CC) {
        const DC = AC(null),
          lC = this.module;
        try {
          DC.wasm = null === lC ? DC.wasm : this.hostCall(DC.wasm, (() => lC.Vc()))
        } catch {}
        let oC, aC;
        try {
          oC = await this.fetchAnimationTable()
        } catch (PC) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: PC
          }, DC)
        }
        if (!this.settleIfTrapped()) {
          try {
            aC = CC.HAC(oC)
          } catch (PC) {
            if (this.stopIfTrapped(PC)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: PC
            }, DC)
          }
          aC || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, DC)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const CC = this.host;
        return null !== CC && this.guarded((() => CC.OAC())) ? CC : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var CC;
        const DC = null !== (CC = this.module) && void 0 !== CC ? CC : await this.loadModule();
        if (null === DC) return null;
        const lC = this.hostOf(DC),
          oC = () => this.guarded((() => lC.OAC()));
        if (oC()) return lC;
        if (null !== (0, UC.F)() || (0, UC.e)()) return null;
        const aC = this.deps.createCanvas();
        aC.width = 1, aC.height = 1;
        const PC = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const AC = (0, IC.h)().sampleCount;
        let KC;
        try {
          KC = await (0, EC.C)(DC, "previewRenderer", aC, AC, qC.i, PC)
        } catch (LC) {
          throw LC instanceof BC.e ? this.stopForTrap(LC) : (0, EC.z)(LC) && await this.deps.onRenderFailed("start_failed", LC), LC
        }
        return this.guarded((() => lC.EAC(KC))) ? ((0, UC.t)(performance.now()), this.samples = AC, this.pageCanvas = aC, (0, eC.g)(this.registryOf(DC)), lC) : oC() ? lC : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(CC, DC) {
        for (const AC of this.previews.values()) AC.feed();
        if (this.stopped) return;
        this.module.hV(this.deps.heldLow());
        const lC = this.deps.now(),
          oC = CC.frame(DC);
        this.costs.push(this.deps.now() - lC), this.costs.length > 120 && this.costs.shift();
        const aC = 0 !== (256 & oC),
          PC = 255 & oC;
        for (const AC of this.previews.values()) {
          if (this.stopped) return;
          AC.collect(aC)
        }
        if (!this.stopped) {
          if (0 !== (512 & oC) && this.deps.onDrew(), aC) {
            const DC = CC.pAC();
            for (let CC = 0; CC + 1 < DC.length; CC += 2) DC[CC] === RC.J.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(DC[CC], DC[CC + 1])
          }
          if (PC !== fC) {
            if (PC === GC) return this.stop(), void this.deps.onFatal(CC.qAC(), CC.tAC());
            if (PC === gC) return this.stop(), void console.warn(`${OC} the previews stopped: the page's renderer went with its session`);
            (0, yC.e)(DC), this.startFrames()
          } else {
            const DC = CC.FAC();
            this.stop();
            const lC = DC[2] === RC.Yc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(lC, void 0, DC[1], DC[2] === RC.Yc.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, UC.e)() && null === (0, UC.F)()
      }
      get isTrapped() {
        return null !== this.module && ((0, BC.k)(this.module) || "failed" === (0, QC.B)())
      }
      hostCall(CC, DC) {
        if (this.settleIfTrapped()) return CC;
        try {
          return DC()
        } catch (lC) {
          if (this.stopIfTrapped(lC)) return CC;
          throw lC
        }
      }
      guarded(CC) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return CC()
        } catch (DC) {
          throw this.stopIfTrapped(DC), DC
        }
      }
      registryOf(CC) {
        return {
          maC: (DC, lC) => {
            this.hostCall(void 0, (() => {
              CC.maC(DC, lC)
            }))
          },
          zaC: DC => {
            this.hostCall(void 0, (() => {
              CC.zaC(DC)
            }))
          },
          ...void 0 === CC.gaC ? {} : {
            gaC: (DC, lC) => {
              this.hostCall(void 0, (() => {
                var oC;
                null === (oC = CC.gaC) || void 0 === oC || oC.call(CC, DC, lC)
              }))
            }
          },
          ...void 0 === CC.WaC ? {} : {
            WaC: DC => {
              this.hostCall(void 0, (() => {
                var lC;
                null === (lC = CC.WaC) || void 0 === lC || lC.call(CC, DC)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, eC.g)(null)), !0)
      }
      stopIfTrapped(CC) {
        return !(null === this.module || !(0, BC.n)(this.module, CC)) && (this.stopForTrap(CC), !0)
      }
      stopForTrap(CC) {
        this.stop(), (0, eC.g)(null), (0, FC.f)("previews", CC)
      }
      stop() {
        this.stopped = !0;
        for (const CC of this.previews.values()) CC.abandon()
      }
      logError(CC, DC) {
        const lC = `${CC}:${DC}`;
        this.loggedErrors.has(lC) || (this.loggedErrors.add(lC), console.warn(`${OC} error ${CC} (detail ${DC})`))
      }
    }
    let AD = null;

    function KD() {
      return AD ??= new PD(function() {
        const CC = (0, jC.s)(rC.clientSideServerUrls.staticUrl, {
          packUrl: CC => {
            var DC, lC;
            return null !== (DC = null === (lC = sC.d.current) || void 0 === lC ? void 0 : lC.modelUrl(CC)) && void 0 !== DC ? DC : null
          }
        });
        return {
          loadModule: oD,
          startModels: async CC => {
            const {
              pageModelPool: DC
            } = await lC.e(52).then((() => lC(55491))), {
              pool: oC
            } = DC(CC);
            return (CC, DC) => oC.build(CC, DC)
          },
          fetchAnimations: async () => KC(await (0, oC.R)(CD())),
          playerFile: async () => (await (0, jC.r)()).PLAYER_FILE,
          onAnimationsFailed: (CC, DC) => {
            LC("previewAnimations", CD(), CC, DC)
          },
          provideBuiltInAnimationPack: CC => {
            hC().provide(CC)
          },
          openExtras: UC.A,
          files: CC,
          images: (0, sC.j)((0, nC.p)(CC.url), (() => sC.d.current)),
          pack: sC.d,
          game: ZC.e,
          fetchModel: CC => (0, jC.k)(CC),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: CC => requestAnimationFrame(CC),
          cancelFrame: CC => {
            cancelAnimationFrame(CC)
          },
          onRenderFailed: DD,
          onFatal: (CC, DC) => {
            console.error(`${OC} the previews stopped: renderer error ${CC} (detail ${DC})`)
          },
          onDeviceLost: () => {
            (0, UC.E)() === MC.d.webgpu && ((0, xC.d)((0, QC.U)() ? (0, EC.P)((0, QC.F)()) : null), iC.K.lost())
          },
          onDrew: () => {
            iC.K.drew(), (0, wC.m)()
          },
          frameDue: wC.s,
          heldLow: wC.q
        }
      }()), AD
    }
    var LD = lC(684),
      vD = lC(40763),
      bD = lC(4738);
    const cD = {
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
    var hD = lC(41257),
      kD = lC(41239),
      QD = lC(44257);
    class rD {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(CC, DC) {
        const lC = void 0 === CC ? null : (0, kD.i)(CC),
          oC = void 0 === DC ? null : (0, kD.e)(DC);
        return lC === this.pet && oC === this.aura || (this.pet = lC, this.aura = oC, this.companions = {
          pet: lC && yD(lC),
          aura: oC && iD(oC)
        }), this.companions
      }
    }

    function yD(CC) {
      var DC;
      const lC = QD.COSMETIC_MODEL_KEYS.get(CC.model);
      if (void 0 === lC) return console.warn(`[bloxd-previews] pet model ${CC.model} isn't a Player attachment model`), null;
      const {
        scale: oC,
        followOffset: aC,
        yawOffset: PC,
        bobAmplitude: AC,
        bobHz: KC,
        clips: LC
      } = CC;
      return {
        model: lC,
        scale: oC,
        offset: aC,
        yawOffset: PC,
        bobAmplitude: AC,
        bobHz: KC,
        flyClip: null !== (DC = null === LC || void 0 === LC ? void 0 : LC.fly) && void 0 !== DC ? DC : null
      }
    }

    function iD(CC) {
      const {
        opts: DC,
        half: lC
      } = (0, hD.c)(CC);
      return {
        opts: JSON.stringify(DC),
        offset: CC.offset,
        half: lC
      }
    }
    var XD = lC(35877),
      RD = lC(38131),
      ED = lC(43526);
    const xD = "[bloxd-previews]",
      nD = new Uint32Array(5);

    function wD(CC) {
      return LD.k.indexOf(CC)
    }
    const uD = new WeakSet;

    function jD(CC) {
      const DC = (0, vD.e)(CC),
        lC = null === DC ? -1 : SD(DC);
      return -1 !== lC ? lC : (uD.has(CC) || (uD.add(CC), console.warn(`${xD} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function SD(CC) {
      var DC;
      return null !== (DC = cD[CC]) && void 0 !== DC ? DC : -1
    }

    function BD(CC, DC) {
      const {
        canvas: lC
      } = DC;
      lC.style.width = "100%", lC.style.height = "100%", lC.style.display = "block", CC.appendChild(lC)
    }

    function sD(CC) {
      const DC = CC.getBoundingClientRect();
      return [DC.width, DC.height]
    }
    class ZD {
      constructor(CC, DC) {
        this.preview = CC, this.showView = DC
      }
      show(CC) {
        this.showView(this.preview, CC)
      }
      resize(CC, DC) {
        this.preview.resize(CC, DC)
      }
      close() {
        this.preview.close()
      }
    }
    class UD {
      constructor(CC) {
        this.preview = CC, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new rD, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, XD.f)(CC), this.dev = {
          canvas: () => CC.canvas,
          captureFrame: DC => (0, ED.b)((() => CC.isClosed ? null : CC.canvas), wC.c, DC),
          isolateHead: () => {
            console.warn(`${xD} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${xD} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${xD} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = CC.untilSettled().then((() => {
          if (CC.isStopped) throw new Error(`${xD} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(CC, DC) {
        this.cosmetics[CC] = DC, this.apply()
      }
      setNametag(CC) {
        var DC;
        if (this.nametag = CC, null === (DC = this.stopRasteringNametag) || void 0 === DC || DC.call(this), this.stopRasteringNametag = null, null === CC || void 0 === CC || !CC.name) return void this.preview.setNametag("", "null", "null");
        const lC = () => {
          this.preview.setNametag(CC.name, JSON.stringify(CC.nameColour), JSON.stringify(CC.ranks))
        };
        RD.k.untilLoadedFor(CC.name).then((() => {
          this.nametag !== CC || this.preview.isClosed || (lC(), this.stopRasteringNametag = (0, RD.i)(lC))
        }))
      }
      playEmote(CC) {
        null === CC || CC !== this.emote ? (this.emote = CC, this.apply()) : this.preview.replay()
      }
      untilDrawn(CC) {
        return this.preview.untilSettled()
      }
      setOrbit(CC) {
        let {
          yaw: DC,
          pitch: lC,
          radius: oC
        } = CC;
        const aC = this.preview.orbit;
        null !== aC && this.preview.setOrbit({
          alpha: DC,
          beta: lC,
          radius: null !== oC && void 0 !== oC ? oC : aC.radius
        })
      }
      resetCamera() {}
      resize(CC, DC, lC) {
        this.preview.resize(CC, DC, void 0, lC)
      }
      close() {
        var CC;
        null === (CC = this.stopRasteringNametag) || void 0 === CC || CC.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var CC;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), nD, null === (CC = this.emote) ? -1 : SD(CC));
        const DC = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        DC !== this.companions && (this.companions = DC, this.preview.setCompanions(DC))
      }
    }

    function TD(CC, DC) {
      let {
        mobType: lC,
        variation: oC,
        animation: aC
      } = DC;
      CC.setMob(wD(lC), null !== oC && void 0 !== oC ? oC : "", 1, jD(aC))
    }

    function dD(CC, DC) {
      let {
        mobType: lC,
        variation: oC,
        metaInfo: aC,
        tamed: PC
      } = DC;
      CC.setPet(wD(lC), oC, aC, PC)
    }
    const MD = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class ID {
      constructor(CC, DC, lC, oC) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, CC(lC.width, oC[1], oC).then((CC => {
          if (this.closed) return void CC.close();
          const {
            style: lC
          } = CC.canvas;
          lC.position = "absolute", lC.top = "0", lC.visibility = "hidden", BD(DC, CC), this.preview = CC, this.apply()
        })).catch((CC => {
          console.error(`${xD} couldn't open a lineup figure`, CC)
        }))
      }
      update(CC, DC, lC, oC, aC) {
        this.figure = CC, this.shown = DC, this.order = lC, this.span = oC, this.lineup = aC, this.apply()
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.preview) || void 0 === CC || CC.close(), this.preview = null
      }
      apply() {
        var CC;
        const {
          preview: DC,
          figure: lC,
          lineup: oC
        } = this;
        if (null === DC || null === lC) return;
        if (this.given !== lC) {
          var aC;
          this.given = lC, this.loaded = !1;
          const CC = null === lC.qB ? 0 : null !== (aC = (0, bD.c)(lC.qB)) && void 0 !== aC ? aC : 0;
          DC.setFigure(function(CC) {
            return JSON.stringify(Object.fromEntries(CC.cosmetics))
          }(lC), CC, jD(lC.animation), lC.size), DC.untilSettled().then((() => {
            this.given === lC && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: PC,
          width: AC
        } = this.span;
        DC.resize(AC, oC[1], oC);
        const {
          style: KC
        } = DC.canvas;
        KC.top = -(null !== (CC = lC.lift) && void 0 !== CC ? CC : 0) * oC[1] + "px", KC.left = `${PC}px`, KC.width = `${AC}px`, KC.zIndex = this.order, KC.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class eD {
      constructor(CC, DC) {
        this.open = DC, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = sD(CC), this.layer = document.createElement("div");
        const {
          style: lC
        } = this.layer;
        lC.position = "relative", lC.isolation = "isolate", lC.overflow = "hidden", lC.width = "100%", lC.height = "100%", lC.pointerEvents = "none", CC.appendChild(this.layer)
      }
      show(CC) {
        this.view = CC, this.place()
      }
      resize(CC, DC) {
        this.size = [CC, DC], this.place()
      }
      close() {
        for (const CC of this.figures) CC.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: CC,
          shown: DC
        } = this.view;
        for (const oC of this.figures.splice(CC.length)) oC.close();
        const {
          size: lC
        } = this;
        CC.forEach(((oC, aC) => {
          var PC;
          const AC = function(CC, DC, lC, oC) {
            let [aC, PC] = oC;
            const AC = (CC + .5) * aC / DC,
              KC = Math.min(Math.max(aC / DC, 2 * lC * PC), 2 * Math.max(AC, aC - AC));
            return {
              left: AC - KC / 2,
              width: KC
            }
          }(aC, CC.length, function(CC) {
            let {
              animation: DC,
              size: lC
            } = CC;
            const {
              aimed: oC,
              ready: aC
            } = MD;
            return (jD(DC) === cD.gunAimed ? oC : aC) * lC
          }(oC), lC);
          this.figures[aC] ??= new ID(this.open, this.layer, AC, lC), this.figures[aC].update(oC, null !== (PC = DC[aC]) && void 0 !== PC && PC, function(CC, DC) {
            return String(Math.round(1e3 * CC) + DC)
          }(oC.size, aC), AC, lC)
        }))
      }
    }
    const qD = {
      player: HC,
      store: WC,
      showcase: mC
    };
    class tD {
      constructor(CC) {
        this.page = CC
      }
      async openMob(CC) {
        return new ZD(await this.open(CC, VC), TD)
      }
      async openPet(CC) {
        return new ZD(await this.open(CC, VC), dD)
      }
      openMobLineup(CC) {
        return new eD(CC, ((CC, DC, lC) => this.page.openPreview(VC, CC, DC, lC)))
      }
      async openCharacter(CC, DC) {
        return new UD(await this.open(CC, qD[DC]))
      }
      async open(CC, DC) {
        const [lC, oC] = sD(CC), aC = await this.page.openPreview(DC, lC, oC);
        return BD(CC, aC), aC
      }
    }
  },
  54163: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/builtInAnimations.anim.a799d4fc90a954add3d0.gz"
  },
  54165: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/previewAnimations.dat.a9c06de838594e8096c6.gz"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);