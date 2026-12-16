export const id = 87;
export const ids = [87];
export const modules = {
  46243: (II, JI, iI) => {
    function pI(II) {
      return void 0 === II ? void 0 : [II[0], II[1], II[2]]
    }

    function rI(II) {
      const JI = II.particles;
      return {
        opts: {
          texture: JI.texture,
          capacity: JI.capacity,
          minLifeTime: JI.minLifeTime,
          maxLifeTime: JI.maxLifeTime,
          minSize: JI.minSize,
          maxSize: JI.maxSize,
          minEmitPower: JI.minEmitPower,
          maxEmitPower: JI.maxEmitPower,
          emitRate: JI.emitRate,
          gravity: pI(JI.gravity),
          dir1: pI(JI.dir1),
          dir2: pI(JI.dir2),
          colorGradients: JI.colorGradients,
          blendMode: JI.blendMode
        },
        half: [JI.width / 2, JI.height / 2, JI.depth / 2]
      }
    }
    iI.d(JI, {
      e: () => rI
    })
  },
  45392: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI,
      h: () => wI,
      k: () => gI
    });
    var pI = iI(139);
    const rI = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let mI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      EI = rI;
    new Map, new Map, new Map;

    function gI(II) {
      var JI;
      return null !== (JI = (0, pI.b)(mI, II)) && void 0 !== JI ? JI : null
    }

    function wI(II) {
      var JI;
      return null !== (JI = (0, pI.b)(EI, II)) && void 0 !== JI ? JI : null
    }

    function MI(II, JI) {
      const iI = II[JI];
      return void 0 === iI || null === ("pet" === JI ? gI(iI) : wI(iI)) ? null : iI
    }
  },
  42145: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      e: () => mI
    });
    const pI = new WeakMap;

    function rI(II, JI) {
      return pI.set(II, JI), II
    }

    function mI(II) {
      var JI;
      return null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
    }
  },
  46245: (II, JI, iI) => {
    function pI(II, JI, iI) {
      return new Promise((pI => {
        const rI = setTimeout((() => {
            mI(), pI(null)
          }), iI),
          mI = JI((() => {
            clearTimeout(rI);
            const JI = II();
            pI(null === JI ? null : function(II) {
              if (0 === II.width || 0 === II.height) return null;
              const JI = document.createElement("canvas");
              JI.width = II.width, JI.height = II.height;
              const iI = JI.getContext("2d");
              return iI ? (iI.drawImage(II, 0, 0), JI) : null
            }(JI))
          }))
      }))
    }
    iI.d(JI, {
      c: () => pI
    })
  },
  41606: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI,
      h: () => mI
    });
    const pI = 4e5,
      rI = 2;

    function mI(II, JI, iI) {
      let [mI, EI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, JI], gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pI, wI = Math.min(Number.isFinite(iI) && iI > 0 ? iI : 1, rI);
      const MI = Math.max(0, mI, II) * Math.max(0, EI, JI) * wI * wI;
      return MI > gI && (wI *= Math.sqrt(gI / MI)), [Math.max(1, Math.floor(Math.max(0, II) * wI)), Math.max(1, Math.floor(Math.max(0, JI) * wI))]
    }
  },
  56113: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      WasmPreviewHost: () => aJ,
      pageBuiltInAnimationPack: () => kI,
      pagePreviews: () => xJ,
      previewModule: () => iJ
    });
    var pI = iI(3461),
      rI = iI(789);
    const mI = "[bloxd-wasm-client]";

    function EI(II) {
      const JI = {
        wasm: "unknown",
        client: String(rI.c)
      };
      try {
        var iI;
        JI.wasm = null !== (iI = null === II || void 0 === II ? void 0 : II.Wk()) && void 0 !== iI ? iI : JI.wasm
      } catch {}
      return JI
    }
    async function gI(II) {
      if (II.length < 2 || 31 !== II[0] || 139 !== II[1]) return II;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: JI
        } = await Promise.resolve().then((() => iI(5904)));
        return JI(II)
      }
      const JI = new Blob([II]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(JI).arrayBuffer())
    }

    function wI(II, JI, pI, rI) {
      Promise.resolve().then((() => iI(41864))).then((iI => {
        let {
          reportDataLoadFailure: mI
        } = iI;
        mI(II, JI, pI, rI)
      }), (JI => {
        console.warn(`${mI} ${II} didn't load, and the report couldn't be sent`, pI.error, JI)
      }))
    }
    const MI = [3e4, 12e4, 3e5];
    class uI {
      constructor(II) {
        this.deps = II, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((II => {
          this.resolveSet = II
        }))
      }
      provide(II) {
        return this.loading ??= this.load(II), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(II) {
        if (null !== this.setBytes) {
          if (II.K8(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const JI = this.instance,
          iI = EI(II),
          pI = await async function(II, JI) {
            let iI;
            try {
              iI = await II()
            } catch (pI) {
              return {
                stage: "fetch",
                error: pI
              }
            }
            try {
              return JI(iI) ? null : {
                stage: "decode",
                error: null
              }
            } catch (pI) {
              return {
                stage: "decode",
                error: pI
              }
            }
          }((() => this.deps.fetch()), (iI => {
            if (JI !== this.instance) return this.setBytes = iI, !0;
            const pI = II.K8(iI);
            return pI && (this.setBytes = iI, this.resolveSet(iI)), pI
          }));
        if (null !== pI && JI === this.instance) {
          if ("fetch" === pI.stage) {
            this.loading = null;
            const iI = MI[this.retries++];
            void 0 !== iI && this.deps.later((() => {
              JI === this.instance && this.provide(II)
            }), iI)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(pI, iI))
        }
      }
    }
    let xI = null;

    function kI() {
      return xI ??= new uI({
        fetch: async () => gI(await (0, pI.z)(eI(), {
          priority: "low"
        })),
        onFailed: (II, JI) => {
          wI("builtInAnimations", eI(), II, JI)
        },
        later: (II, JI) => {
          setTimeout(II, JI)
        }
      }), xI
    }

    function eI() {
      return iI(56120)
    }
    var PI = iI(3453),
      DI = iI(1574),
      LI = iI(1051),
      XI = iI(1042),
      HI = iI(2513),
      qI = iI(7856),
      hI = iI(41789),
      ZI = iI(41831),
      KI = iI(44429),
      yI = (iI(41903), iI(41604)),
      cI = iI(41984),
      nI = iI(41994),
      CI = iI(42e3),
      FI = iI(41810),
      NI = iI(44471),
      AI = iI(44474),
      VI = iI(41784),
      bI = iI(44320),
      WI = iI(44370),
      GI = iI(42033),
      jI = iI(44381),
      oI = iI(44379),
      fI = iI(44437),
      sI = iI(41638),
      tI = iI(41570),
      SI = iI(3450),
      TI = iI(41606);
    const dI = "[bloxd-previews]",
      aI = "their module trapped elsewhere",
      OI = "it has no renderer build",
      YI = 0,
      RI = 1,
      QI = 2,
      UI = 3,
      lI = 1,
      vI = 2,
      zI = 3,
      BI = 0,
      IJ = 1,
      JJ = 2;

    function iJ(II) {
      const JI = II,
        iI = (0, hI.Z)(II),
        pI = (0, hI.o)(II);
      return null !== iI && null !== pI && "function" === typeof JI.v_ && "function" === typeof JI.E1 && "function" === typeof JI.i9 && "function" === typeof JI.W8 ? JI : null
    }

    function pJ() {
      return iI(56122)
    }
    async function rJ(II, JI, pI) {
      var rI;
      let mI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === II && (0, VI.w)();
      const gI = await (0, VI.I)();
      if (null === gI || (0, hI.s)(gI) || (0, VI.e)()) return;
      const wI = "webgpu" === gI.backend;
      if (!wI && "lost" !== II) return;
      const MI = wI && (0, XI.p)(gI.adapter, null !== pI && void 0 !== pI ? pI : null, "lost" === II, mI),
        uI = null !== (rI = "lost" === II ? (0, ZI.l)((0, PI.R)() ? (0, hI.Z)((0, PI.D)()) : null) : void 0) && void 0 !== rI ? rI : JI,
        xI = wI ? (0, hI.nb)(II, void 0, (0, ZI.b)(uI)) : (0, HI.m)() ? null : HI.g;
      if (null === xI) {
        (0, VI.q)();
        try {
          await async function(II, JI, pI, rI, mI) {
            let {
              restoreLost: gI,
              adapterRemembered: wI
            } = mI;
            const MI = (0, PI.R)(),
              {
                flushCrashReports: uI,
                reportRenderReload: xI
              } = await Promise.resolve().then((() => iI(41864)));
            xI(II.backend, rI, EI(MI ? (0, PI.D)() : null), {
              from: "home",
              cause: JI,
              restoreLost: gI,
              adapterRemembered: wI,
              hiddenRestores: oI.b.restored,
              ...mJ(II, JI, pI)
            }), await uI(WI.d)
          }(gI, II, uI, null !== pI && void 0 !== pI ? pI : "start_failed" === II ? 0 : 1, {
            restoreLost: mI,
            adapterRemembered: MI
          })
        } catch (eI) {
          console.warn(`${dI} ${gI.backend} failed at home (${II}), and its report couldn't be sent`, eI)
        }(0, WI.l)()
      } else {
        var kI;
        const JI = mJ(gI, II, uI),
          pI = `${wI?"WebGPU":"WebGL"} failed at home (${II}${void 0===JI.error?"":`: ${JI.error instanceof Error?JI.error.message:(0,tI.j)(JI.error)}`}) and ${xI}`;
        console.warn(`${dI} ${pI}: the previews stop`, null !== (kI = JI.error) && void 0 !== kI ? kI : ""), (0, VI.r)({
          why: pI,
          webgpu: wI
        });
        try {
          const {
            countRenderLost: pI
          } = await Promise.resolve().then((() => iI(41864)));
          pI(II, JI.error, JI.context)
        } catch (DI) {
          console.warn(`${dI} ${gI.backend} failed at home (${II}), and its count couldn't be sent`, DI)
        }
      }
    }

    function mJ(II, JI, iI) {
      let {
        adapter: pI
      } = II;
      return {
        error: iI,
        context: {
          adapter: pI,
          boundAtMs: "start_failed" === JI ? null : (0, VI.C)(),
          indirectHangs: (0, VI.x)(),
          restoresSkipped: (0, VI.F)()
        }
      }
    }
    let EJ = OI;
    async function gJ(II) {
      if (!(0, PI.R)()) {
        await (null === II || void 0 === II ? void 0 : II("renderer pick", {
          longStep: !0
        }));
        const JI = await (0, VI.I)();
        if (null === JI) return EJ = OI, null;
        if ((0, hI.s)(JI)) return EJ = function(II) {
          return (0, hI.v)(II) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${II.missing.join(", ")}`
        }(JI), null;
        const iI = await JI.load();
        if (await (null === II || void 0 === II ? void 0 : II("renderer instantiation", {
            longStep: !0
          })), await (0, bI.b)(iI), !(0, PI.R)()) return EJ = `its ${JI.backend} renderer build didn't load`, null
      }
      const JI = iJ((0, PI.D)());
      return null === JI && (EJ = "its module has no previews"), JI
    }
    class wJ {
      constructor(II, JI, iI, pI, rI, mI) {
        this.page = II, this.host = JI, this.id = iI, this.canvas = pI, this.size = rI, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const EI = {
            ...mI.images,
            glbUrl: II => {
              var JI;
              return null !== (JI = this.models.drawnUrl(II)) && void 0 !== JI ? JI : mI.images.glbUrl(II)
            }
          },
          gI = JI => II.modelFile(JI);
        this.images = new KI.h(EI, (II => {
          console.warn(`${dI} image ${II.key.kind}:${II.key.index}:${II.key.word} failed`, II.error)
        }), {
          fetchFile: gI,
          fetchImage: JI => II.imageFile(JI)
        }), II.startModels(), this.models = new cI.k(mI.files, ((JI, iI) => II.buildModel(JI, iI)), (II => {
          console.warn(`${dI} model file ${II.file} (${II.url}) failed`, II.error)
        }), {
          fetchFile: gI,
          onWritten: (II, JI) => {
            this.images.glbWritten(II, JI)
          },
          onTaken: (II, JI) => {
            this.images.glbTaken(II, JI)
          }
        }), this.write = (II, JI, iI) => {
          if (this.closed) return !0;
          if (II === cI.d) {
            const II = new DataView(iI.buffer, iI.byteOffset, CI.d),
              pI = II.getUint32(0, !0),
              rI = II.getUint32(CI.g, !0),
              mI = this.page.hostCall(JJ, (() => this.host.ZJI(this.id, pI, JI, iI.subarray(CI.d))));
            return this.outcomes.push([rI, mI]), !0
          }
          return II === KI.e && (this.page.hostCall(void 0, (() => {
            this.host.yJI(this.id, iI)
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
      resize(II, JI, iI, pI) {
        if (this.closed) return;
        this.shownAt = [II, JI, iI, pI];
        const rI = this.drawScale,
          [mI, EI] = null === rI ? (0, TI.h)(II, JI, this.page.dpr(), iI, pI) : [Math.max(1, Math.floor(II * rI)), Math.max(1, Math.floor(JI * rI))];
        mI === this.size[0] && EI === this.size[1] || (this.size = [mI, EI], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, mI, EI)
        })), this.changed())
      }
      drawAt(II) {
        this.drawScale = II, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(II, JI, iI, pI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.AJI(this.id, II, JI, iI, pI))))
      }
      setPet(II, JI, iI, pI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.WJI(this.id, II, JI, iI, pI))))
      }
      setPlayer(II, JI, iI) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.CJI(this.id, II, JI, iI))))
      }
      setCompanions(II) {
        var JI;
        let {
          pet: iI,
          aura: pI
        } = II;
        if (this.closed) return;
        const rI = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.model) && void 0 !== JI ? JI : -1,
          mI = new Float64Array(iI ? [iI.scale, ...iI.offset, iI.yawOffset, iI.bobAmplitude, iI.bobHz] : []),
          EI = new Float64Array(pI ? [...pI.offset, ...pI.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var II, JI;
          this.host.nJI(this.id, rI, mI, null !== (II = null === iI || void 0 === iI ? void 0 : iI.flyClip) && void 0 !== II ? II : "", null !== (JI = null === pI || void 0 === pI ? void 0 : pI.opts) && void 0 !== JI ? JI : "", EI)
        }))
      }
      setNametag(II, JI, iI) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.VJI(this.id, II, JI, iI)
        })))
      }
      setFigure(II, JI, iI, pI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.FJI(this.id, II, JI, iI, pI))))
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
          alpha: JI,
          beta: iI,
          radius: pI
        } = II;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.bJI(this.id, JI, iI, pI)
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
      setParked(II) {
        this.closed || II === this.parked || (this.parked = II, II ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(II) {
        this.closed || II === this.still || (this.still = II, II || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((II => {
          this.settled.push(II)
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, NI.f)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, yI.t)(), this.page.wake()
      }
      endRestage() {
        var II;
        this.restaging = !1, null === (II = this.restageHold) || void 0 === II || II.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [II, JI] of this.outcomes) {
          const iI = JI === BI ? [] : [JI === IJ ? II : (II | cI.g) >>> 0];
          this.models.taken(II, iI)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(II) {
        let JI = !1;
        if (II) {
          const II = this.host.oJI(this.id);
          for (const JI of II) this.models.request(JI);
          const iI = this.host.jJI(this.id);
          iI.length > 0 && this.images.onEvent(iI), JI = II.length > 0 || iI.length > 0
        }
        this.changedSinceFrame = !1;
        const iI = JI || this.loading;
        this.quiet = iI ? 0 : this.quiet + 1, iI ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(II) {
        this.page.hostCall(void 0, (() => {
          const JI = this.host.close(this.id);
          JI.length > 0 && this.images.onEvent(JI), this.page.isTrapped || II.i9(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const II = this.settled;
        this.settled = [];
        for (const JI of II) JI()
      }
    }
    class MJ {
      constructor(II) {
        this.deps = II, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = OI, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: II => {
            this.modelsFailed(II)
          },
          onWorkerLost: II => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${dI} a model worker was lost: ${II}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.jk = {
          setShaderPack: (II, JI, iI, pI, rI) => this.takeShaderPack((mI => mI.IU(II, JI, iI, pI, rI))),
          setShaderPackPreset: (II, JI) => this.takeShaderPack((iI => iI.vF(II, JI)))
        }, this.frame = II => {
          this.frameId = null;
          const JI = this.host;
          if (!(null === JI || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(II)) try {
              this.drawFrame(JI, II)
            } catch (iI) {
              if (!this.stopIfTrapped(iI) && (this.stop(`their frame threw: ${(0,tI.j)(iI)}`), (0, hI.z)(iI))) return void this.deps.onRenderFailed("frames_refused", iI);
              console.warn(`${dI} the previews stopped: their frame threw`, iI)
            } else this.startFrames()
        }, II.pack.onChange((() => {
          this.packChanged()
        })), II.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const II of this.previews.values()) II.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const II of this.previews.values()) II.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var II, JI;
        return null !== (II = null === (JI = this.host) || void 0 === JI ? void 0 : JI.attached()) && void 0 !== II && II
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((II, JI) => II + JI), 0) / this.costs.length
      }
      async bindSession(II, JI, iI) {
        const pI = this.binding,
          rI = this.sessionEnds;
        try {
          const mI = this.hostOf(II);
          if (!mI.KJI()) {
            const JI = (0, jI.g)().sampleCount,
              EI = await iI(JI);
            if (this.sessionEnds !== rI) return this.keepRendererOfEndedSession(II, mI, EI, JI, pI), JI;
            if (!mI.EJI(EI)) throw new Error("the page has a renderer already");
            (0, VI.v)(performance.now()), this.samples = JI, (0, fI.e)((0, hI.o)(II))
          }
          if (!mI.attach(JI)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === pI && this.endBinding()
        }
      }
      keepRendererOfEndedSession(II, JI, iI, pI, rI) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== rI) try {
          iI.free()
        } catch (mI) {
          console.warn(`${dI} an ended session's renderer didn't free`, mI)
        } else JI.EJI(iI) && ((0, VI.v)(performance.now()), this.samples = pI, (0, fI.e)(this.registryOf(II)))
      }
      async beginSession() {
        var II;
        let JI = () => {};
        const iI = new Promise((II => {
          JI = II
        }));
        this.binding = {
          done: iI,
          release: JI
        }, await (null === (II = this.opening) || void 0 === II ? void 0 : II.catch((() => null)));
        const pI = this.pageCanvas;
        return this.pageCanvas = null, pI
      }
      endSession(II) {
        var JI, iI;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = II, this.endBinding(), II) {
          try {
            var pI;
            null === (pI = this.host) || void 0 === pI || pI.detach()
          } catch (rI) {
            return void console.warn(`${dI} the session's core kept the page's renderer`, rI)
          }!0 === (null === (JI = this.host) || void 0 === JI ? void 0 : JI.attached()) && console.warn(`${dI} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (iI = this.host) || void 0 === iI ? void 0 : iI.KJI()) && (0, fI.e)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(II) {
        return this.idleListeners.add(II), this.noteIdle(), () => {
          this.idleListeners.delete(II)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const II = [...this.idleListeners];
        this.idleListeners.clear();
        for (const iI of II) try {
          iI()
        } catch (JI) {
          console.warn(`${dI} a wait for the previews to close threw`, JI)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const II = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, fI.e)(null);
        try {
          null === II || void 0 === II || II.free()
        } catch (JI) {
          console.warn(`${dI} the previews' host didn't free as the core recycled`, JI)
        }
        return !0
      }
      endBinding() {
        var II;
        null === (II = this.binding) || void 0 === II || II.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(II, JI, iI, pI) {
        const rI = await this.renderingHost(),
          mI = this.module;
        if (null === rI || null === mI) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(rI), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(mI)
        }));
        const EI = this.nextId++,
          gI = this.deps.createCanvas(),
          [wI, MI] = (0, TI.h)(JI, iI, this.deps.dpr(), pI);
        gI.width = wI, gI.height = MI;
        if (!this.guarded((() => (mI.E1(EI, gI), rI.open(EI, wI, MI, II))))) throw this.hostCall(void 0, (() => {
          mI.i9(EI)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const uI = new wJ(this, rI, EI, gI, [wI, MI], this.deps);
        return this.previews.set(EI, uI), this.startFrames(), uI
      }
      prefetch(II) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(II) : Promise.resolve(this.module)).then((async JI => {
          null !== JI && (await (null === II || void 0 === II ? void 0 : II("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(II) {
        return this.prefetchedOr(II, this.deps.fetchModel)
      }
      imageFile(II) {
        return this.prefetchedOr(II, pI.z)
      }
      prefetchedOr(II, JI) {
        const iI = this.prefetchedFiles.get(II);
        return void 0 === iI ? JI(II) : iI.catch((() => JI(II)))
      }
      async prefetchPlayerFiles() {
        const II = this.deps.playerFile().then((II => this.deps.files.url(II))),
          JI = await Promise.all([II, this.deps.images.lifeformAtlasUrl(NI.c)]).catch((() => null));
        if (null === JI) return;
        const [iI, pI] = JI, rI = (II, JI) => {
          if (null === II) return;
          const iI = JI(II);
          this.prefetchedFiles.set(II, iI), iI.catch((() => {
            this.prefetchedFiles.delete(II)
          }))
        };
        rI(iI, (II => this.modelFile(II))), rI(pI, (II => this.imageFile(II)))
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
      buildModel(II, JI) {
        return this.startModels(), this.models.then((iI => iI(II, JI))).then((II => this.unavailable ? new Promise((() => {})) : II))
      }
      restartModelsIfFailed() {
        const II = [...this.previews.values()].some((II => !II.idleParked));
        !this.unavailable || this.modelsRestarted || II || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(II) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${dI} the model workers didn't start: models won't draw in the previews`, II))
      }
      called(II) {
        return 0 !== II && this.logError(II, 0), II
      }
      closePreview(II) {
        this.previews.delete(II.id), null !== this.module && II.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(II) {
        if (null !== this.module && this.module !== II) throw new Error("a second renderer module on one page");
        return this.module = II, null === this.host && (this.host = this.guarded((() => new II.v_)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: II
        } = this;
        null !== II && this.outsideCall("the game's start or end", (() => {
          II.NJI(this.deps.game.inGame())
        }))
      }
      takeShaderPack(II) {
        return this.shaderPackCall = II, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: II,
          shaderPackCall: JI
        } = this;
        null !== II && null !== JI && (this.outsideCall("the shader pack's hand-over", (() => {
          JI(II) || console.warn(`${dI} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(II, JI) {
        try {
          this.hostCall(void 0, JI)
        } catch (iI) {
          this.stop(`${II} threw: ${(0,tI.j)(iI)}`), console.warn(`${dI} the previews stopped: ${II} threw`, iI)
        }
      }
      async loadAnimations(II) {
        const JI = EI(null),
          iI = this.module;
        try {
          JI.wasm = null === iI ? JI.wasm : this.hostCall(JI.wasm, (() => iI.Wk()))
        } catch {}
        let pI, rI;
        try {
          pI = await this.fetchAnimationTable()
        } catch (mI) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: mI
          }, JI)
        }
        if (!this.settleIfTrapped()) {
          try {
            rI = II.cJI(pI)
          } catch (mI) {
            if (this.stopIfTrapped(mI)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: mI
            }, JI)
          }
          rI || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, JI)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = aI, null;
        const II = this.host;
        return null !== II && this.guarded((() => II.KJI())) ? II : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var II;
        const JI = null !== (II = this.module) && void 0 !== II ? II : await this.loadModule();
        if (null === JI) return this.noHostWhy = EJ, null;
        const iI = this.hostOf(JI),
          pI = () => this.guarded((() => iI.KJI()));
        if (pI()) return iI;
        const rI = (0, VI.B)();
        if (null !== rI || (0, VI.e)()) return this.noHostWhy = null !== rI ? `its renderer was lost at home: ${rI.why}` : "it is reloading", null;
        const mI = this.deps.createCanvas();
        mI.width = 1, mI.height = 1;
        const EI = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = aI, null;
        const gI = (0, jI.g)().sampleCount;
        let wI;
        try {
          wI = await (0, hI.B)(JI, "previewRenderer", mI, gI, sI.d, EI)
        } catch (MI) {
          throw MI instanceof FI.c ? this.stopForTrap(MI) : (0, hI.A)(MI) && await this.deps.onRenderFailed("start_failed", MI), MI
        }
        return this.guarded((() => iI.EJI(wI))) ? ((0, VI.v)(performance.now()), this.samples = gI, this.pageCanvas = mI, (0, fI.e)(this.registryOf(JI)), iI) : pI() ? iI : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const II of this.previews.values())
          if (!II.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(II, JI) {
        for (const EI of this.previews.values()) EI.feed();
        if (this.stopped) return;
        this.module.W8(this.deps.heldLow()), oI.b.beforeFrame(this.module, JI);
        const iI = this.deps.now(),
          pI = II.frame(JI);
        this.costs.push(this.deps.now() - iI), this.costs.length > 120 && this.costs.shift();
        const rI = 0 !== (256 & pI),
          mI = 255 & pI;
        this.lastFrameDrew = 0 !== (512 & pI);
        for (const EI of this.previews.values()) {
          if (this.stopped) return;
          EI.collect(rI)
        }
        if (!this.stopped) {
          if (0 !== (512 & pI) && this.deps.onDrew(), rI) {
            const JI = II.GJI();
            for (let II = 0; II + 1 < JI.length; II += 2) JI[II] === qI.G.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(JI[II], JI[II + 1])
          }
          if (mI === lI) {
            const JI = II.hJI(),
              iI = JI[2] === qI.jd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${iI})`), void this.deps.onRenderFailed(iI, void 0, JI[1], JI[2] === qI.jd.RESTORE_LOST)
          }
          if (mI === vI) return this.stop(`renderer error ${II.HJI()} (detail ${II.qJI()})`), void this.deps.onFatal(II.HJI(), II.qJI());
          if (mI === zI) return this.stop("the page's renderer went with its session"), void console.warn(`${dI} the previews stopped: the page's renderer went with its session`);
          (0, LI.b)(JI), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? aI : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, VI.e)() && null === (0, VI.B)()
      }
      get isTrapped() {
        return null !== this.module && ((0, FI.i)(this.module) || "failed" === (0, PI.A)())
      }
      hostCall(II, JI) {
        if (this.settleIfTrapped()) return II;
        try {
          return JI()
        } catch (iI) {
          if (this.stopIfTrapped(iI)) return II;
          throw iI
        }
      }
      guarded(II) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return II()
        } catch (JI) {
          throw this.stopIfTrapped(JI), JI
        }
      }
      registryOf(II) {
        return {
          R7: (JI, iI) => {
            this.hostCall(void 0, (() => {
              II.R7(JI, iI)
            }))
          },
          J9: JI => {
            this.hostCall(void 0, (() => {
              II.J9(JI)
            }))
          },
          ...void 0 === II.Y1 ? {} : {
            Y1: (JI, iI) => {
              this.hostCall(void 0, (() => {
                var pI;
                null === (pI = II.Y1) || void 0 === pI || pI.call(II, JI, iI)
              }))
            }
          },
          ...void 0 === II.N7 ? {} : {
            N7: JI => {
              this.hostCall(void 0, (() => {
                var iI;
                null === (iI = II.N7) || void 0 === iI || iI.call(II, JI)
              }))
            }
          },
          ...void 0 === II.tJI ? {} : {
            tJI: (JI, iI, pI, rI) => {
              this.hostCall(void 0, (() => {
                var mI;
                null === (mI = II.tJI) || void 0 === mI || mI.call(II, JI, iI, pI, rI)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(aI), (0, fI.e)(null)), !0)
      }
      stopIfTrapped(II) {
        return !(null === this.module || !(0, FI.l)(this.module, II)) && (this.stopForTrap(II), !0)
      }
      stopForTrap(II) {
        this.stop(`their module trapped: ${(0,tI.j)(II)}`), (0, fI.e)(null), (0, SI.e)("previews", II)
      }
      stop(II) {
        this.stopped = !0, this.stopCause ??= II;
        for (const JI of this.previews.values()) JI.abandon();
        this.noteIdle()
      }
      logError(II, JI) {
        const iI = `${II}:${JI}`;
        this.loggedErrors.has(iI) || (this.loggedErrors.add(iI), console.warn(`${dI} error ${II} (detail ${JI})`))
      }
    }
    let uJ = null;

    function xJ() {
      return uJ ??= new MJ(function() {
        const II = (0, nI.p)(DI.clientSideServerUrls.staticUrl, {
          packUrl: II => {
            var JI, iI;
            return null !== (JI = null === (iI = NI.e.current) || void 0 === iI ? void 0 : iI.modelUrl(II)) && void 0 !== JI ? JI : null
          }
        });
        return {
          loadModule: gJ,
          startModels: async II => {
            const {
              pageModelPool: JI
            } = await iI.e(62).then((() => iI(57232))), {
              pool: pI
            } = JI(II);
            return (II, JI) => pI.build(II, JI)
          },
          fetchAnimations: async () => gI(await (0, pI.z)(pJ())),
          playerFile: async () => (await (0, nI.l)()).PLAYER_FILE,
          onAnimationsFailed: (II, JI) => {
            wI("previewAnimations", pJ(), II, JI)
          },
          provideBuiltInAnimationPack: II => {
            kI().provide(II)
          },
          openExtras: VI.z,
          files: II,
          images: (0, NI.g)((0, KI.o)(II.url), (() => NI.e.current)),
          pack: NI.e,
          game: AI.e,
          fetchModel: II => (0, nI.h)(II),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: II => requestAnimationFrame(II),
          cancelFrame: II => {
            cancelAnimationFrame(II)
          },
          onRenderFailed: rJ,
          onFatal: (II, JI) => {
            console.error(`${dI} the previews stopped: renderer error ${II} (detail ${JI})`)
          },
          onDeviceLost: () => {
            (0, VI.A)() === GI.d.webgpu && ((0, ZI.e)((0, PI.R)() ? (0, hI.Z)((0, PI.D)()) : null), XI.M.lost(), oI.b.lost((0, PI.R)() ? (0, PI.D)() : null))
          },
          onDrew: () => {
            XI.M.drew(), (0, yI.u)()
          },
          frameDue: yI.A,
          heldLow: yI.w
        }
      }()), uJ
    }
    var kJ = iI(773),
      eJ = iI(42145);
    const PJ = {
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
      DJ = "[bloxd-previews]";

    function LJ(II, JI) {
      const {
        canvas: iI
      } = JI;
      iI.style.width = "100%", iI.style.height = "100%", iI.style.display = "block", II.appendChild(iI)
    }

    function XJ(II) {
      const JI = II.getBoundingClientRect();
      return [JI.width, JI.height]
    }
    const HJ = new WeakSet;

    function qJ(II) {
      const JI = (0, eJ.e)(II),
        iI = null === JI ? -1 : ZJ(JI);
      return -1 !== iI ? iI : (HJ.has(II) || (HJ.add(II), console.warn(`${DJ} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function hJ(II) {
      return null === II ? -1 : ZJ(II)
    }

    function ZJ(II) {
      var JI;
      return null !== (JI = PJ[II]) && void 0 !== JI ? JI : -1
    }
    var KJ = iI(46243),
      yJ = iI(45392),
      cJ = iI(47015);
    class nJ {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(II, JI) {
        const iI = void 0 === II ? null : (0, yJ.k)(II),
          pI = void 0 === JI ? null : (0, yJ.h)(JI);
        return iI === this.pet && pI === this.aura || (this.pet = iI, this.aura = pI, this.companions = {
          pet: iI && CJ(iI),
          aura: pI && FJ(pI)
        }), this.companions
      }
    }

    function CJ(II) {
      var JI;
      const iI = cJ.COSMETIC_MODEL_KEYS.get(II.model);
      if (void 0 === iI) return console.warn(`[bloxd-previews] pet model ${II.model} isn't a Player attachment model`), null;
      const {
        scale: pI,
        followOffset: rI,
        yawOffset: mI,
        bobAmplitude: EI,
        bobHz: gI,
        clips: wI
      } = II;
      return {
        model: iI,
        scale: pI,
        offset: rI,
        yawOffset: mI,
        bobAmplitude: EI,
        bobHz: gI,
        flyClip: null !== (JI = null === wI || void 0 === wI ? void 0 : wI.fly) && void 0 !== JI ? JI : null
      }
    }

    function FJ(II) {
      const {
        opts: JI,
        half: iI
      } = (0, KJ.e)(II);
      return {
        opts: JSON.stringify(JI),
        offset: II.offset,
        half: iI
      }
    }
    var NJ = iI(5729),
      AJ = iI(41732),
      VJ = iI(46245),
      bJ = iI(6334);
    const WJ = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class GJ {
      constructor(II, JI, iI, pI, rI) {
        this.onDrawn = rI, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, II(iI.width, pI[1], pI).then((II => {
          if (this.closed) return void II.close();
          LJ(JI, II);
          const {
            style: iI
          } = II.canvas;
          iI.position = "absolute", iI.top = "0", iI.visibility = "hidden", this.preview = II, this.apply()
        })).catch((II => {
          console.error(`${DJ} couldn't open a lineup figure`, II)
        }))
      }
      isDrawn(II) {
        return this.loaded && this.given === II
      }
      update(II, JI, iI, pI, rI, mI) {
        this.figure = II, this.emote = JI, this.shown = iI, this.order = pI, this.span = rI, this.lineup = mI, this.apply()
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.preview) || void 0 === II || II.close(), this.preview = null
      }
      apply() {
        var II;
        const {
          preview: JI,
          figure: iI,
          lineup: pI
        } = this;
        if (null === JI || null === iI) return;
        this.given !== iI ? (this.given = iI, this.loaded = !1, this.setFigure(JI, iI), JI.untilSettled().then((() => {
          this.given !== iI || this.closed || JI.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(JI, iI);
        const {
          left: rI,
          width: mI
        } = this.span;
        JI.resize(mI, pI[1], pI);
        const {
          style: EI
        } = JI.canvas;
        EI.top = -(null !== (II = iI.lift) && void 0 !== II ? II : 0) * pI[1] + "px", EI.left = `${rI}px`, EI.width = `${mI}px`, EI.zIndex = this.order, EI.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(II, JI) {
        var iI;
        this.givenEmote = this.emote;
        const pI = null === JI.fn ? 0 : null !== (iI = (0, bJ.e)(JI.fn)) && void 0 !== iI ? iI : 0,
          rI = null === this.emote ? qJ(JI.animation) : hJ(this.emote);
        II.setFigure(function(II) {
          return JSON.stringify(Object.fromEntries(II.cosmetics))
        }(JI), pI, rI, JI.size)
      }
    }
    class jJ {
      constructor(II, JI) {
        this.open = JI, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = XJ(II), this.layer = document.createElement("div");
        const {
          style: iI
        } = this.layer;
        iI.position = "relative", iI.isolation = "isolate", iI.overflow = "hidden", iI.width = "100%", iI.height = "100%", iI.pointerEvents = "none", II.appendChild(this.layer)
      }
      show(II) {
        this.view = II, this.place()
      }
      resize(II, JI) {
        this.size = [II, JI], this.place()
      }
      close() {
        for (const II of this.figures) II.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: II,
          shown: JI,
          emotes: iI
        } = this.view;
        for (const rI of this.figures.splice(II.length)) rI.close();
        const {
          size: pI
        } = this;
        II.forEach(((rI, mI) => {
          var EI, gI;
          const wI = function(II, JI, iI, pI) {
            let [rI, mI] = pI;
            const EI = (II + .5) * rI / JI,
              gI = Math.min(Math.max(rI / JI, 2 * iI * mI), 2 * Math.max(EI, rI - EI));
            return {
              left: EI - gI / 2,
              width: gI
            }
          }(mI, II.length, function(II) {
            let {
              animation: JI,
              size: iI
            } = II;
            const {
              aimed: pI,
              ready: rI
            } = WJ;
            return (qJ(JI) === PJ.gunAimed ? pI : rI) * iI
          }(rI), pI);
          this.figures[mI] ??= new GJ(this.open, this.layer, wI, pI, (() => {
            this.checkDrawn()
          })), this.figures[mI].update(rI, null !== (EI = null === iI || void 0 === iI ? void 0 : iI[mI]) && void 0 !== EI ? EI : null, null !== (gI = JI[mI]) && void 0 !== gI && gI, function(II, JI) {
            return String(Math.round(1e3 * II) + JI)
          }(rI.size, mI), wI, pI)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: II
        } = this;
        var JI;
        II.figures.every(((JI, iI) => !II.shown[iI] || this.figures[iI].isDrawn(JI))) && this.drawnView !== II && (this.drawnView = II, null === (JI = II.onDrawn) || void 0 === JI || JI.call(II))
      }
    }
    const oJ = new Uint32Array(5);

    function fJ(II) {
      return kJ.g.indexOf(II)
    }
    class sJ {
      constructor(II, JI) {
        this.preview = II, this.showView = JI
      }
      show(II) {
        this.showView(this.preview, II)
      }
      resize(II, JI) {
        this.preview.resize(II, JI)
      }
      close() {
        this.preview.close()
      }
    }
    class tJ {
      constructor(II) {
        this.preview = II, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = oJ, this.tunings = new nJ, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.detachControls = (0, NJ.j)(II, (() => {
          var II;
          return null !== (II = this.zoom) && void 0 !== II ? II : NJ.g
        })), this.dev = {
          canvas: () => II.canvas,
          captureFrame: JI => (0, VJ.c)((() => II.isClosed ? null : II.canvas), yI.e, JI),
          isolateHead: () => {
            console.warn(`${DJ} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${DJ} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${DJ} fitOutfit: noa's character preview only`)
          },
          drawAt: JI => {
            II.drawAt(JI)
          }
        }, this.apply(), this.ready = II.untilSettled().then((() => {
          if (II.isStopped) throw new Error(`${DJ} the previews stopped before the character drew: ${II.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(II, JI) {
        this.cosmetics[II] = JI, this.apply()
      }
      setArmour(II) {
        II.length === this.armour.length && II.every(((II, JI) => II === this.armour[JI])) || (this.armour = II, this.apply())
      }
      setParked(II) {
        this.preview.setParked(II)
      }
      setStill(II) {
        this.preview.setStill(II)
      }
      setNametag(II) {
        var JI;
        if (this.nametag = II, null === (JI = this.stopRasteringNametag) || void 0 === JI || JI.call(this), this.stopRasteringNametag = null, null === II || void 0 === II || !II.name) return void this.preview.setNametag("", "null", "null");
        const iI = () => {
          this.preview.setNametag(II.name, JSON.stringify(II.nameColour), JSON.stringify(II.ranks))
        };
        AJ.l.untilLoadedFor(II.name).then((() => {
          this.nametag !== II || this.preview.isClosed || (iI(), this.stopRasteringNametag = (0, AJ.h)(iI))
        }))
      }
      playEmote(II) {
        null === II || II !== this.emote ? (this.emote = II, this.apply()) : this.preview.replay()
      }
      untilDrawn(II) {
        return this.preview.untilSettled()
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(II) {
        let {
          yaw: JI,
          pitch: iI,
          radius: pI
        } = II;
        const rI = this.preview.orbit;
        null !== rI && this.preview.setOrbit({
          alpha: JI,
          beta: iI,
          radius: null !== pI && void 0 !== pI ? pI : rI.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(II) {
        this.zoom = II;
        const JI = this.preview.orbit;
        null !== II && null !== JI && this.preview.setOrbit({
          ...JI,
          radius: II.radius
        })
      }
      resize(II, JI, iI) {
        this.preview.resize(II, JI, void 0, iI)
      }
      close() {
        var II;
        null === (II = this.stopRasteringNametag) || void 0 === II || II.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, hJ(this.emote));
        const II = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        II !== this.companions && (this.companions = II, this.preview.setCompanions(II))
      }
    }

    function SJ(II, JI) {
      let {
        mobType: iI,
        variation: pI,
        animation: rI
      } = JI;
      II.setMob(fJ(iI), null !== pI && void 0 !== pI ? pI : "", 1, qJ(rI))
    }

    function TJ(II, JI) {
      let {
        mobType: iI,
        variation: pI,
        metaInfo: rI,
        tamed: mI
      } = JI;
      II.setPet(fJ(iI), pI, rI, mI)
    }
    const dJ = {
      player: RI,
      store: QI,
      showcase: UI
    };
    class aJ {
      constructor(II) {
        this.page = II, this.client = "wasm"
      }
      async openMob(II) {
        return new sJ(await this.open(II, YI), SJ)
      }
      async openPet(II) {
        return new sJ(await this.open(II, YI), TJ)
      }
      openMobLineup(II) {
        return new jJ(II, ((II, JI, iI) => this.page.openPreview(YI, II, JI, iI)))
      }
      async openCharacter(II, JI) {
        return new tJ(await this.open(II, dJ[JI]))
      }
      async open(II, JI) {
        const [iI, pI] = XJ(II), rI = await this.page.openPreview(JI, iI, pI);
        return LJ(II, rI), rI
      }
    }
  },
  56120: (II, JI, iI) => {
    II.exports = iI.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  56122: (II, JI, iI) => {
    II.exports = iI.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  44462: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44446: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44453: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44443: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44457: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);