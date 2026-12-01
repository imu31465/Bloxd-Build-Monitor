export const id = 76;
export const ids = [76];
export const modules = {
  41585: (FF, jF, pF) => {
    function HF(FF) {
      return void 0 === FF ? void 0 : [FF[0], FF[1], FF[2]]
    }

    function oF(FF) {
      const jF = FF.particles;
      return {
        opts: {
          texture: jF.texture,
          Nq: jF.Nq,
          minLifeTime: jF.minLifeTime,
          maxLifeTime: jF.maxLifeTime,
          minSize: jF.minSize,
          maxSize: jF.maxSize,
          minEmitPower: jF.minEmitPower,
          maxEmitPower: jF.maxEmitPower,
          emitRate: jF.emitRate,
          gravity: HF(jF.gravity),
          dir1: HF(jF.dir1),
          dir2: HF(jF.dir2),
          colorGradients: jF.colorGradients,
          blendMode: jF.blendMode
        },
        half: [jF.width / 2, jF.height / 2, jF.depth / 2]
      }
    }
    pF.d(jF, {
      b: () => oF
    })
  },
  41542: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => zF,
      f: () => KF,
      i: () => WF
    });
    var HF = pF(192);
    const oF = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      vF = "PetRoot";
    let WF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      tF = oF;
    new Map, new Map;

    function KF(FF) {
      var jF;
      return null !== (jF = (0, HF.b)(WF, FF)) && void 0 !== jF ? jF : null
    }

    function zF(FF) {
      var jF;
      return null !== (jF = (0, HF.b)(tF, FF)) && void 0 !== jF ? jF : null
    }
  },
  41045: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => vF
    });
    const HF = new WeakMap;

    function oF(FF, jF) {
      return HF.set(FF, jF), FF
    }

    function vF(FF) {
      var jF;
      return null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : null
    }
  },
  43794: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      return new Promise((HF => {
        const oF = setTimeout((() => {
            vF(), HF(null)
          }), pF),
          vF = jF((() => {
            clearTimeout(oF);
            const jF = FF();
            HF(null === jF ? null : function(FF) {
              if (0 === FF.width || 0 === FF.height) return null;
              const jF = document.createElement("canvas");
              jF.width = FF.width, jF.height = FF.height;
              const pF = jF.getContext("2d");
              return pF ? (pF.drawImage(FF, 0, 0), jF) : null
            }(jF))
          }))
      }))
    }
    pF.d(jF, {
      e: () => HF
    })
  },
  38307: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      d: () => vF
    });
    const HF = 4e5,
      oF = 2;

    function vF(FF, jF, pF) {
      let [vF, WF] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [FF, jF], tF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HF, KF = Math.min(Number.isFinite(pF) && pF > 0 ? pF : 1, oF);
      const zF = Math.max(0, vF, FF) * Math.max(0, WF, jF) * KF * KF;
      return zF > tF && (KF *= Math.sqrt(tF / zF)), [Math.max(1, Math.floor(Math.max(0, FF) * KF)), Math.max(1, Math.floor(Math.max(0, jF) * KF))]
    }
  },
  36091: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      g: () => qF,
      k: () => CF
    });
    const HF = .01,
      oF = .08,
      vF = .01,
      WF = 5,
      tF = 100,
      KF = 40,
      zF = 800;

    function CF(FF, jF, pF) {
      return {
        ...FF,
        alpha: FF.alpha - jF * HF,
        beta: Math.min(Math.PI - vF, Math.max(vF, FF.beta - pF * HF))
      }
    }

    function qF(FF) {
      const {
        canvas: jF
      } = FF;
      let pF = null;
      const HF = FF => {
          var HF;
          pF = {
            pointer: FF.pointerId,
            x: FF.clientX,
            y: FF.clientY
          }, null === (HF = jF.setPointerCapture) || void 0 === HF || HF.call(jF, FF.pointerId)
        },
        vF = jF => {
          var HF;
          const oF = FF.orbit;
          if ((null === (HF = pF) || void 0 === HF ? void 0 : HF.pointer) !== jF.pointerId || null === oF) return;
          const vF = jF.clientX - pF.x,
            WF = jF.clientY - pF.y;
          pF = {
            ...pF,
            x: jF.clientX,
            y: jF.clientY
          }, FF.setOrbit({
            ...CF(oF, vF, WF),
            radius: oF.radius
          })
        },
        qF = FF => {
          var jF;
          (null === (jF = pF) || void 0 === jF ? void 0 : jF.pointer) === FF.pointerId && (pF = null)
        },
        gF = jF => {
          const pF = FF.orbit;
          if (null === pF) return;
          jF.preventDefault();
          const HF = jF.deltaY * (jF.deltaMode === WheelEvent.DOM_DELTA_LINE ? KF : jF.deltaMode === WheelEvent.DOM_DELTA_PAGE ? zF : 1),
            vF = Math.min(tF, Math.max(WF, pF.radius + HF * oF));
          FF.setOrbit({
            ...pF,
            radius: vF
          })
        };
      return jF.style.touchAction = "none", jF.addEventListener("pointerdown", HF), jF.addEventListener("pointermove", vF), jF.addEventListener("pointerup", qF), jF.addEventListener("pointercancel", qF), jF.addEventListener("wheel", gF, {
        passive: !1
      }), () => {
        jF.removeEventListener("pointerdown", HF), jF.removeEventListener("pointermove", vF), jF.removeEventListener("pointerup", qF), jF.removeEventListener("pointercancel", qF), jF.removeEventListener("wheel", gF)
      }
    }
  },
  54660: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      WasmPreviewHost: () => dj,
      pageBuiltInAnimationPack: () => gF,
      pagePreviews: () => tj,
      previewModule: () => NF
    });
    var HF = pF(2533),
      oF = pF(657);
    const vF = "[bloxd-wasm-client]";

    function WF(FF) {
      const jF = {
        wasm: "unknown",
        client: String(oF.e)
      };
      try {
        var pF;
        jF.wasm = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.rq()) && void 0 !== pF ? pF : jF.wasm
      } catch {}
      return jF
    }
    async function tF(FF) {
      if (FF.length < 2 || 31 !== FF[0] || 139 !== FF[1]) return FF;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: jF
        } = await Promise.resolve().then((() => pF(4159)));
        return jF(FF)
      }
      const jF = new Blob([FF]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(jF).arrayBuffer())
    }

    function KF(FF, jF, HF, oF) {
      Promise.resolve().then((() => pF(38525))).then((pF => {
        let {
          reportDataLoadFailure: vF
        } = pF;
        vF(FF, jF, HF, oF)
      }), (jF => {
        console.warn(`${vF} ${FF} didn't load, and the report couldn't be sent`, HF.error, jF)
      }))
    }
    const zF = [3e4, 12e4, 3e5];
    class CF {
      constructor(FF) {
        this.deps = FF, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((FF => {
          this.resolveSet = FF
        }))
      }
      provide(FF) {
        return this.loading ??= this.load(FF), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(FF) {
        const jF = WF(FF),
          pF = await async function(FF, jF) {
            let pF;
            try {
              pF = await FF()
            } catch (HF) {
              return {
                stage: "fetch",
                error: HF
              }
            }
            try {
              return jF(pF) ? null : {
                stage: "decode",
                error: null
              }
            } catch (HF) {
              return {
                stage: "decode",
                error: HF
              }
            }
          }((() => this.deps.fetch()), (jF => {
            const pF = FF.IvF(jF);
            return pF && this.resolveSet(jF), pF
          }));
        if (null !== pF) {
          if ("fetch" === pF.stage) {
            this.loading = null;
            const jF = zF[this.retries++];
            void 0 !== jF && this.deps.later((() => {
              this.provide(FF)
            }), jF)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(pF, jF))
        }
      }
    }
    let qF = null;

    function gF() {
      return qF ??= new CF({
        fetch: async () => tF(await (0, HF.J)(iF(), {
          priority: "low"
        })),
        onFailed: (FF, jF) => {
          KF("builtInAnimations", iF(), FF, jF)
        },
        later: (FF, jF) => {
          setTimeout(FF, jF)
        }
      }), qF
    }

    function iF() {
      return pF(54665)
    }
    var lF = pF(2530),
      sF = pF(1324),
      ZF = pF(336),
      yF = pF(332),
      JF = pF(691),
      RF = pF(6064),
      DF = pF(38456),
      hF = pF(38488),
      bF = pF(43565),
      OF = (pF(38555), pF(38305)),
      YF = pF(38634),
      XF = pF(38637),
      QF = pF(38640),
      mF = pF(38471),
      IF = pF(43589),
      MF = pF(43593),
      TF = pF(38449),
      LF = pF(43461),
      xF = pF(43490),
      fF = pF(38660),
      aF = pF(43503),
      VF = pF(43582),
      EF = pF(38309),
      dF = pF(38253),
      nF = pF(2528),
      BF = pF(38307);
    const AF = "[bloxd-previews]",
      UF = 0,
      eF = 1,
      GF = 2,
      SF = 3,
      wF = 1,
      cF = 2,
      uF = 3,
      rF = 0,
      kF = 1,
      PF = 2;

    function NF(FF) {
      const jF = FF,
        pF = (0, DF.S)(FF),
        HF = (0, DF.n)(FF);
      return null !== pF && null !== HF && "function" === typeof jF.hvF && "function" === typeof jF.YvF && "function" === typeof jF.mvF && "function" === typeof jF.wV ? jF : null
    }

    function Fj() {
      return pF(54672)
    }
    async function jj(FF, jF, HF) {
      var oF;
      let vF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === FF && (0, TF.w)();
      const tF = await (0, TF.L)();
      if (null === tF || (0, DF.r)(tF) || (0, TF.e)()) return;
      const KF = "webgpu" === tF.backend;
      if (!KF && "lost" !== FF) return;
      const zF = KF && (0, yF.t)(tF.adapter, null !== HF && void 0 !== HF ? HF : null, "lost" === FF, vF),
        CF = null !== (oF = "lost" === FF ? (0, hF.l)((0, lF.S)() ? (0, DF.S)((0, lF.A)()) : null) : void 0) && void 0 !== oF ? oF : jF,
        qF = KF ? (0, DF.$)(FF, void 0, (0, hF.d)(CF)) : (0, JF.p)() ? null : JF.d;
      if (null === qF) {
        (0, TF.q)();
        try {
          await async function(FF, jF, HF, oF, vF) {
            let {
              restoreLost: tF,
              adapterRemembered: KF
            } = vF;
            const zF = (0, lF.S)(),
              {
                flushCrashReports: CF,
                reportRenderReload: qF
              } = await Promise.resolve().then((() => pF(38525)));
            qF(FF.backend, oF, WF(zF ? (0, lF.A)() : null), {
              from: "home",
              cause: jF,
              restoreLost: tF,
              adapterRemembered: KF,
              ...pj(FF, jF, HF)
            }), await CF(xF.d)
          }(tF, FF, CF, null !== HF && void 0 !== HF ? HF : "start_failed" === FF ? 0 : 1, {
            restoreLost: vF,
            adapterRemembered: zF
          })
        } catch (iF) {
          console.warn(`${AF} ${tF.backend} failed at home (${FF}), and its report couldn't be sent`, iF)
        }(0, xF.h)()
      } else {
        var gF;
        const jF = pj(tF, FF, CF),
          HF = `${KF?"WebGPU":"WebGL"} failed at home (${FF}${void 0===jF.error?"":`: ${jF.error instanceof Error?jF.error.message:(0,dF.l)(jF.error)}`}) and ${qF}`;
        console.warn(`${AF} ${HF}: the previews stop`, null !== (gF = jF.error) && void 0 !== gF ? gF : ""), (0, TF.s)({
          why: HF,
          webgpu: KF
        });
        try {
          const {
            countRenderLost: HF
          } = await Promise.resolve().then((() => pF(38525)));
          HF(FF, jF.error, jF.context)
        } catch (sF) {
          console.warn(`${AF} ${tF.backend} failed at home (${FF}), and its count couldn't be sent`, sF)
        }
      }
    }

    function pj(FF, jF, pF) {
      let {
        adapter: HF
      } = FF;
      return {
        error: pF,
        context: {
          adapter: HF,
          boundAtMs: "start_failed" === jF ? null : (0, TF.F)(),
          indirectHangs: (0, TF.A)(),
          restoresSkipped: (0, TF.I)()
        }
      }
    }
    async function Hj(FF) {
      if (!(0, lF.S)()) {
        await (null === FF || void 0 === FF ? void 0 : FF("renderer pick", {
          longStep: !0
        }));
        const jF = await (0, TF.L)();
        if (null === jF || (0, DF.r)(jF)) return null;
        const pF = await jF.load();
        if (await (null === FF || void 0 === FF ? void 0 : FF("renderer instantiation", {
            longStep: !0
          })), await (0, LF.c)(pF), !(0, lF.S)()) return null
      }
      return NF((0, lF.A)())
    }
    class oj {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.page = FF, this.host = jF, this.id = pF, this.canvas = HF, this.size = oF, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const WF = {
            ...vF.images,
            glbUrl: FF => {
              var jF;
              return null !== (jF = this.models.drawnUrl(FF)) && void 0 !== jF ? jF : vF.images.glbUrl(FF)
            }
          },
          tF = jF => FF.modelFile(jF);
        this.images = new bF.e(WF, (FF => {
          console.warn(`${AF} image ${FF.key.kind}:${FF.key.index}:${FF.key.word} failed`, FF.error)
        }), {
          fetchFile: tF,
          fetchImage: jF => FF.imageFile(jF)
        }), FF.startModels(), this.models = new YF.h(vF.files, ((jF, pF) => FF.buildModel(jF, pF)), (FF => {
          console.warn(`${AF} model file ${FF.file} (${FF.url}) failed`, FF.error)
        }), {
          fetchFile: tF,
          onWritten: (FF, jF) => {
            this.images.glbWritten(FF, jF)
          },
          onTaken: (FF, jF) => {
            this.images.glbTaken(FF, jF)
          }
        }), this.write = (FF, jF, pF) => {
          if (this.closed) return !0;
          if (FF === YF.c) {
            const FF = new DataView(pF.buffer, pF.byteOffset, QF.e),
              HF = FF.getUint32(0, !0),
              oF = FF.getUint32(QF.h, !0),
              vF = this.page.hostCall(PF, (() => this.host.CtF(this.id, HF, jF, pF.subarray(QF.e))));
            return this.outcomes.push([oF, vF]), !0
          }
          return FF === bF.c && (this.page.hostCall(void 0, (() => {
            this.host.gtF(this.id, pF)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(FF, jF, pF, HF) {
        if (this.closed) return;
        const [oF, vF] = (0, BF.d)(FF, jF, this.page.dpr(), pF, HF);
        oF === this.size[0] && vF === this.size[1] || (this.size = [oF, vF], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, oF, vF)
        })))
      }
      setMob(FF, jF, pF, HF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.JtF(this.id, FF, jF, pF, HF))))
      }
      setPet(FF, jF, pF, HF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.htF(this.id, FF, jF, pF, HF))))
      }
      setPlayer(FF, jF, pF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.stF(this.id, FF, jF, pF))))
      }
      setCompanions(FF) {
        var jF;
        let {
          pet: pF,
          aura: HF
        } = FF;
        if (this.closed) return;
        const oF = null !== (jF = null === pF || void 0 === pF ? void 0 : pF.model) && void 0 !== jF ? jF : -1,
          vF = new Float64Array(pF ? [pF.scale, ...pF.offset, pF.yawOffset, pF.bobAmplitude, pF.bobHz] : []),
          WF = new Float64Array(HF ? [...HF.offset, ...HF.half] : []);
        this.page.hostCall(void 0, (() => {
          var FF, jF;
          this.host.ltF(this.id, oF, vF, null !== (FF = null === pF || void 0 === pF ? void 0 : pF.flyClip) && void 0 !== FF ? FF : "", null !== (jF = null === HF || void 0 === HF ? void 0 : HF.opts) && void 0 !== jF ? jF : "", WF)
        }))
      }
      setNametag(FF, jF, pF) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.RtF(this.id, FF, jF, pF)
        }))
      }
      setFigure(FF, jF, pF, HF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.ZtF(this.id, FF, jF, pF, HF))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const FF = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === FF || FF.length < 3 ? null : {
          alpha: FF[0],
          beta: FF[1],
          radius: FF[2]
        }
      }
      setOrbit(FF) {
        let {
          alpha: jF,
          beta: pF,
          radius: HF
        } = FF;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.DtF(this.id, jF, pF, HF)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((FF => {
          this.settled.push(FF)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, IF.f)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [FF, jF] of this.outcomes) {
          const pF = jF === rF ? [] : [jF === kF ? FF : (FF | YF.d) >>> 0];
          this.models.taken(FF, pF)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(FF) {
        let jF = !1;
        if (FF) {
          const FF = this.host.YtF(this.id);
          for (const jF of FF) this.models.request(jF);
          const pF = this.host.OtF(this.id);
          pF.length > 0 && this.images.onEvent(pF), jF = FF.length > 0 || pF.length > 0
        }
        const pF = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          HF = jF || pF > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = HF ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(FF) {
        this.page.hostCall(void 0, (() => {
          const jF = this.host.close(this.id);
          jF.length > 0 && this.images.onEvent(jF), this.page.isTrapped || FF.mvF(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const FF = this.settled;
        this.settled = [];
        for (const jF of FF) jF()
      }
    }
    class vj {
      constructor(FF) {
        this.deps = FF, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: FF => {
            this.modelsFailed(FF)
          },
          onWorkerLost: FF => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${AF} a model worker was lost: ${FF}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.Yl = {
          setShaderPack: (FF, jF, pF, HF, oF) => (this.shaderPackArgs = [FF, jF, pF, HF, oF], this.handOverShaderPack(), !0)
        }, this.frame = FF => {
          this.frameId = null;
          const jF = this.host;
          if (null !== jF && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(FF)) try {
              this.drawFrame(jF, FF)
            } catch (pF) {
              if (!this.stopIfTrapped(pF) && (this.stop(), (0, DF.v)(pF))) return void this.deps.onRenderFailed("frames_refused", pF);
              console.warn(`${AF} the previews stopped: their frame threw`, pF)
            } else this.startFrames()
        }, FF.pack.onChange((() => {
          this.packChanged()
        })), FF.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const FF of this.previews.values()) FF.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var FF, jF;
        return null !== (FF = null === (jF = this.host) || void 0 === jF ? void 0 : jF.attached()) && void 0 !== FF && FF
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((FF, jF) => FF + jF), 0) / this.costs.length
      }
      async bindSession(FF, jF, pF) {
        const HF = this.binding,
          oF = this.sessionEnds;
        try {
          const vF = this.hostOf(FF);
          if (!vF.qtF()) {
            const jF = (0, aF.f)().sampleCount,
              WF = await pF(jF);
            if (this.sessionEnds !== oF) return this.keepRendererOfEndedSession(FF, vF, WF, jF, HF), jF;
            if (!vF.cWF(WF)) throw new Error("the page has a renderer already");
            (0, TF.v)(performance.now()), this.samples = jF, (0, VF.g)((0, DF.n)(FF))
          }
          if (!vF.attach(jF)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === HF && this.endBinding()
        }
      }
      keepRendererOfEndedSession(FF, jF, pF, HF, oF) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== oF) try {
          pF.free()
        } catch (vF) {
          console.warn(`${AF} an ended session's renderer didn't free`, vF)
        } else jF.cWF(pF) && ((0, TF.v)(performance.now()), this.samples = HF, (0, VF.g)(this.registryOf(FF)))
      }
      async beginSession() {
        var FF;
        let jF = () => {};
        const pF = new Promise((FF => {
          jF = FF
        }));
        this.binding = {
          done: pF,
          release: jF
        }, await (null === (FF = this.opening) || void 0 === FF ? void 0 : FF.catch((() => null)));
        const HF = this.pageCanvas;
        return this.pageCanvas = null, HF
      }
      endSession(FF) {
        var jF, pF;
        if (this.sessionEnds++, this.lastEndReturned = FF, this.endBinding(), FF) {
          try {
            var HF;
            null === (HF = this.host) || void 0 === HF || HF.detach()
          } catch (oF) {
            return void console.warn(`${AF} the session's core kept the page's renderer`, oF)
          }!0 === (null === (jF = this.host) || void 0 === jF ? void 0 : jF.attached()) && console.warn(`${AF} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (pF = this.host) || void 0 === pF ? void 0 : pF.qtF()) && (0, VF.g)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var FF;
        null === (FF = this.binding) || void 0 === FF || FF.release(), this.binding = null
      }
      async openPreview(FF, jF, pF, HF) {
        const oF = await this.renderingHost(),
          vF = this.module;
        if (null === oF || null === vF) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(oF), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(vF)
        }));
        const WF = this.nextId++,
          tF = this.deps.createCanvas(),
          [KF, zF] = (0, BF.d)(jF, pF, this.deps.dpr(), HF);
        tF.width = KF, tF.height = zF;
        if (!this.guarded((() => (vF.YvF(WF, tF), oF.open(WF, KF, zF, FF))))) throw this.hostCall(void 0, (() => {
          vF.mvF(WF)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const CF = new oj(this, oF, WF, tF, [KF, zF], this.deps);
        return this.previews.set(WF, CF), this.startFrames(), CF
      }
      prefetch(FF) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(FF) : Promise.resolve(this.module)).then((async jF => {
          null !== jF && (await (null === FF || void 0 === FF ? void 0 : FF("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(FF) {
        return this.prefetchedOr(FF, this.deps.fetchModel)
      }
      imageFile(FF) {
        return this.prefetchedOr(FF, HF.J)
      }
      prefetchedOr(FF, jF) {
        const pF = this.prefetchedFiles.get(FF);
        return void 0 === pF ? jF(FF) : pF.catch((() => jF(FF)))
      }
      async prefetchPlayerFiles() {
        const FF = this.deps.playerFile().then((FF => this.deps.files.url(FF))),
          jF = await Promise.all([FF, this.deps.images.lifeformAtlasUrl(IF.b)]).catch((() => null));
        if (null === jF) return;
        const [pF, HF] = jF, oF = (FF, jF) => {
          if (null === FF) return;
          const pF = jF(FF);
          this.prefetchedFiles.set(FF, pF), pF.catch((() => {
            this.prefetchedFiles.delete(FF)
          }))
        };
        oF(pF, (FF => this.modelFile(FF))), oF(HF, (FF => this.imageFile(FF)))
      }
      loadModule(FF) {
        return this.moduleLoad ??= this.deps.loadModule(FF).then((FF => (null === FF && (this.moduleLoad = null), FF)), (FF => {
          throw this.moduleLoad = null, FF
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((FF => {
          throw this.animationTable = null, FF
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((FF => (this.modelsFailed(FF), () => new Promise((() => {})))))
      }
      buildModel(FF, jF) {
        return this.startModels(), this.models.then((pF => pF(FF, jF))).then((FF => this.unavailable ? new Promise((() => {})) : FF))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(FF) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${AF} the model workers didn't start: models won't draw in the previews`, FF))
      }
      called(FF) {
        return 0 !== FF && this.logError(FF, 0), FF
      }
      closePreview(FF) {
        this.previews.delete(FF.id), null !== this.module && FF.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(FF) {
        if (null !== this.module && this.module !== FF) throw new Error("a second renderer module on one page");
        return this.module = FF, null === this.host && (this.host = this.guarded((() => new FF.hvF)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: FF
        } = this;
        null !== FF && this.outsideCall("the game's start or end", (() => {
          FF.ytF(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: FF,
          shaderPackArgs: jF
        } = this;
        null !== FF && null !== jF && this.outsideCall("the shader pack's hand-over", (() => {
          FF.uWF(...jF) || console.warn(`${AF} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(FF, jF) {
        try {
          this.hostCall(void 0, jF)
        } catch (pF) {
          this.stop(), console.warn(`${AF} the previews stopped: ${FF} threw`, pF)
        }
      }
      async loadAnimations(FF) {
        const jF = WF(null),
          pF = this.module;
        try {
          jF.wasm = null === pF ? jF.wasm : this.hostCall(jF.wasm, (() => pF.rq()))
        } catch {}
        let HF, oF;
        try {
          HF = await this.fetchAnimationTable()
        } catch (vF) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: vF
          }, jF)
        }
        if (!this.settleIfTrapped()) {
          try {
            oF = FF.itF(HF)
          } catch (vF) {
            if (this.stopIfTrapped(vF)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: vF
            }, jF)
          }
          oF || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, jF)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const FF = this.host;
        return null !== FF && this.guarded((() => FF.qtF())) ? FF : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var FF;
        const jF = null !== (FF = this.module) && void 0 !== FF ? FF : await this.loadModule();
        if (null === jF) return null;
        const pF = this.hostOf(jF),
          HF = () => this.guarded((() => pF.qtF()));
        if (HF()) return pF;
        if (null !== (0, TF.E)() || (0, TF.e)()) return null;
        const oF = this.deps.createCanvas();
        oF.width = 1, oF.height = 1;
        const vF = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const WF = (0, aF.f)().sampleCount;
        let tF;
        try {
          tF = await (0, DF.z)(jF, "previewRenderer", oF, WF, EF.d, vF)
        } catch (KF) {
          throw KF instanceof mF.b ? this.stopForTrap(KF) : (0, DF.x)(KF) && await this.deps.onRenderFailed("start_failed", KF), KF
        }
        return this.guarded((() => pF.cWF(tF))) ? ((0, TF.v)(performance.now()), this.samples = WF, this.pageCanvas = oF, (0, VF.g)(this.registryOf(jF)), pF) : HF() ? pF : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(FF, jF) {
        for (const WF of this.previews.values()) WF.feed();
        if (this.stopped) return;
        this.module.wV(this.deps.heldLow());
        const pF = this.deps.now(),
          HF = FF.frame(jF);
        this.costs.push(this.deps.now() - pF), this.costs.length > 120 && this.costs.shift();
        const oF = 0 !== (256 & HF),
          vF = 255 & HF;
        for (const WF of this.previews.values()) {
          if (this.stopped) return;
          WF.collect(oF)
        }
        if (!this.stopped) {
          if (0 !== (512 & HF) && this.deps.onDrew(), oF) {
            const jF = FF.btF();
            for (let FF = 0; FF + 1 < jF.length; FF += 2) jF[FF] === RF.E.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(jF[FF], jF[FF + 1])
          }
          if (vF !== wF) {
            if (vF === cF) return this.stop(), void this.deps.onFatal(FF.ttF(), FF.KtF());
            if (vF === uF) return this.stop(), void console.warn(`${AF} the previews stopped: the page's renderer went with its session`);
            (0, ZF.e)(jF), this.startFrames()
          } else {
            const jF = FF.ztF();
            this.stop();
            const pF = jF[2] === RF.ad.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(pF, void 0, jF[1], jF[2] === RF.ad.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, TF.e)() && null === (0, TF.E)()
      }
      get isTrapped() {
        return null !== this.module && ((0, mF.g)(this.module) || "failed" === (0, lF.y)())
      }
      hostCall(FF, jF) {
        if (this.settleIfTrapped()) return FF;
        try {
          return jF()
        } catch (pF) {
          if (this.stopIfTrapped(pF)) return FF;
          throw pF
        }
      }
      guarded(FF) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return FF()
        } catch (jF) {
          throw this.stopIfTrapped(jF), jF
        }
      }
      registryOf(FF) {
        return {
          OvF: (jF, pF) => {
            this.hostCall(void 0, (() => {
              FF.OvF(jF, pF)
            }))
          },
          QvF: jF => {
            this.hostCall(void 0, (() => {
              FF.QvF(jF)
            }))
          },
          ...void 0 === FF.XvF ? {} : {
            XvF: (jF, pF) => {
              this.hostCall(void 0, (() => {
                var HF;
                null === (HF = FF.XvF) || void 0 === HF || HF.call(FF, jF, pF)
              }))
            }
          },
          ...void 0 === FF.bvF ? {} : {
            bvF: jF => {
              this.hostCall(void 0, (() => {
                var pF;
                null === (pF = FF.bvF) || void 0 === pF || pF.call(FF, jF)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, VF.g)(null)), !0)
      }
      stopIfTrapped(FF) {
        return !(null === this.module || !(0, mF.k)(this.module, FF)) && (this.stopForTrap(FF), !0)
      }
      stopForTrap(FF) {
        this.stop(), (0, VF.g)(null), (0, nF.f)("previews", FF)
      }
      stop() {
        this.stopped = !0;
        for (const FF of this.previews.values()) FF.abandon()
      }
      logError(FF, jF) {
        const pF = `${FF}:${jF}`;
        this.loggedErrors.has(pF) || (this.loggedErrors.add(pF), console.warn(`${AF} error ${FF} (detail ${jF})`))
      }
    }
    let Wj = null;

    function tj() {
      return Wj ??= new vj(function() {
        const FF = (0, XF.l)(sF.clientSideServerUrls.staticUrl, {
          packUrl: FF => {
            var jF, pF;
            return null !== (jF = null === (pF = IF.d.current) || void 0 === pF ? void 0 : pF.modelUrl(FF)) && void 0 !== jF ? jF : null
          }
        });
        return {
          loadModule: Hj,
          startModels: async FF => {
            const {
              pageModelPool: jF
            } = await pF.e(54).then((() => pF(56078))), {
              pool: HF
            } = jF(FF);
            return (FF, jF) => HF.build(FF, jF)
          },
          fetchAnimations: async () => tF(await (0, HF.J)(Fj())),
          playerFile: async () => (await (0, XF.k)()).PLAYER_FILE,
          onAnimationsFailed: (FF, jF) => {
            KF("previewAnimations", Fj(), FF, jF)
          },
          provideBuiltInAnimationPack: FF => {
            gF().provide(FF)
          },
          openExtras: TF.B,
          files: FF,
          images: (0, IF.j)((0, bF.j)(FF.url), (() => IF.d.current)),
          pack: IF.d,
          game: MF.b,
          fetchModel: FF => (0, XF.f)(FF),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: FF => requestAnimationFrame(FF),
          cancelFrame: FF => {
            cancelAnimationFrame(FF)
          },
          onRenderFailed: jj,
          onFatal: (FF, jF) => {
            console.error(`${AF} the previews stopped: renderer error ${FF} (detail ${jF})`)
          },
          onDeviceLost: () => {
            (0, TF.D)() === fF.b.webgpu && ((0, hF.g)((0, lF.S)() ? (0, DF.S)((0, lF.A)()) : null), yF.G.lost())
          },
          onDrew: () => {
            yF.G.drew(), (0, OF.k)()
          },
          frameDue: OF.p,
          heldLow: OF.o
        }
      }()), Wj
    }
    var Kj = pF(640),
      zj = pF(41045),
      Cj = pF(4842);
    const qj = {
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
    var gj = pF(41585),
      ij = pF(41542),
      lj = pF(44468);
    class sj {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(FF, jF) {
        const pF = void 0 === FF ? null : (0, ij.f)(FF),
          HF = void 0 === jF ? null : (0, ij.d)(jF);
        return pF === this.pet && HF === this.aura || (this.pet = pF, this.aura = HF, this.companions = {
          pet: pF && Zj(pF),
          aura: HF && yj(HF)
        }), this.companions
      }
    }

    function Zj(FF) {
      var jF;
      const pF = lj.COSMETIC_MODEL_KEYS.get(FF.model);
      if (void 0 === pF) return console.warn(`[bloxd-previews] pet model ${FF.model} isn't a Player attachment model`), null;
      const {
        scale: HF,
        followOffset: oF,
        yawOffset: vF,
        bobAmplitude: WF,
        bobHz: tF,
        clips: KF
      } = FF;
      return {
        model: pF,
        scale: HF,
        offset: oF,
        yawOffset: vF,
        bobAmplitude: WF,
        bobHz: tF,
        flyClip: null !== (jF = null === KF || void 0 === KF ? void 0 : KF.fly) && void 0 !== jF ? jF : null
      }
    }

    function yj(FF) {
      const {
        opts: jF,
        half: pF
      } = (0, gj.b)(FF);
      return {
        opts: JSON.stringify(jF),
        offset: FF.offset,
        half: pF
      }
    }
    var Jj = pF(36091),
      Rj = pF(38405),
      Dj = pF(43794);
    const hj = "[bloxd-previews]",
      bj = new Uint32Array(5);

    function Oj(FF) {
      return Kj.h.indexOf(FF)
    }
    const Yj = new WeakSet;

    function Xj(FF) {
      const jF = (0, zj.i)(FF),
        pF = null === jF ? -1 : Qj(jF);
      return -1 !== pF ? pF : (Yj.has(FF) || (Yj.add(FF), console.warn(`${hj} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Qj(FF) {
      var jF;
      return null !== (jF = qj[FF]) && void 0 !== jF ? jF : -1
    }

    function mj(FF, jF) {
      const {
        canvas: pF
      } = jF;
      pF.style.width = "100%", pF.style.height = "100%", pF.style.display = "block", FF.appendChild(pF)
    }

    function Ij(FF) {
      const jF = FF.getBoundingClientRect();
      return [jF.width, jF.height]
    }
    class Mj {
      constructor(FF, jF) {
        this.preview = FF, this.showView = jF
      }
      show(FF) {
        this.showView(this.preview, FF)
      }
      resize(FF, jF) {
        this.preview.resize(FF, jF)
      }
      close() {
        this.preview.close()
      }
    }
    class Tj {
      constructor(FF) {
        this.preview = FF, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new sj, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, Jj.g)(FF), this.dev = {
          canvas: () => FF.canvas,
          captureFrame: jF => (0, Dj.e)((() => FF.isClosed ? null : FF.canvas), OF.d, jF),
          isolateHead: () => {
            console.warn(`${hj} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${hj} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${hj} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = FF.untilSettled().then((() => {
          if (FF.isStopped) throw new Error(`${hj} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(FF, jF) {
        this.cosmetics[FF] = jF, this.apply()
      }
      setNametag(FF) {
        var jF;
        if (this.nametag = FF, null === (jF = this.stopRasteringNametag) || void 0 === jF || jF.call(this), this.stopRasteringNametag = null, null === FF || void 0 === FF || !FF.name) return void this.preview.setNametag("", "null", "null");
        const pF = () => {
          this.preview.setNametag(FF.name, JSON.stringify(FF.nameColour), JSON.stringify(FF.ranks))
        };
        Rj.o.untilLoadedFor(FF.name).then((() => {
          this.nametag !== FF || this.preview.isClosed || (pF(), this.stopRasteringNametag = (0, Rj.m)(pF))
        }))
      }
      playEmote(FF) {
        null === FF || FF !== this.emote ? (this.emote = FF, this.apply()) : this.preview.replay()
      }
      untilDrawn(FF) {
        return this.preview.untilSettled()
      }
      setOrbit(FF) {
        let {
          yaw: jF,
          pitch: pF,
          radius: HF
        } = FF;
        const oF = this.preview.orbit;
        null !== oF && this.preview.setOrbit({
          alpha: jF,
          beta: pF,
          radius: null !== HF && void 0 !== HF ? HF : oF.radius
        })
      }
      resetCamera() {}
      resize(FF, jF, pF) {
        this.preview.resize(FF, jF, void 0, pF)
      }
      close() {
        var FF;
        null === (FF = this.stopRasteringNametag) || void 0 === FF || FF.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var FF;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), bj, null === (FF = this.emote) ? -1 : Qj(FF));
        const jF = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        jF !== this.companions && (this.companions = jF, this.preview.setCompanions(jF))
      }
    }

    function Lj(FF, jF) {
      let {
        mobType: pF,
        variation: HF,
        animation: oF
      } = jF;
      FF.setMob(Oj(pF), null !== HF && void 0 !== HF ? HF : "", 1, Xj(oF))
    }

    function xj(FF, jF) {
      let {
        mobType: pF,
        variation: HF,
        metaInfo: oF,
        tamed: vF
      } = jF;
      FF.setPet(Oj(pF), HF, oF, vF)
    }
    const fj = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class aj {
      constructor(FF, jF, pF, HF) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, FF(pF.width, HF[1], HF).then((FF => {
          if (this.closed) return void FF.close();
          const {
            style: pF
          } = FF.canvas;
          pF.position = "absolute", pF.top = "0", pF.visibility = "hidden", mj(jF, FF), this.preview = FF, this.apply()
        })).catch((FF => {
          console.error(`${hj} couldn't open a lineup figure`, FF)
        }))
      }
      update(FF, jF, pF, HF, oF) {
        this.figure = FF, this.shown = jF, this.order = pF, this.span = HF, this.lineup = oF, this.apply()
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.preview) || void 0 === FF || FF.close(), this.preview = null
      }
      apply() {
        var FF;
        const {
          preview: jF,
          figure: pF,
          lineup: HF
        } = this;
        if (null === jF || null === pF) return;
        if (this.given !== pF) {
          var oF;
          this.given = pF, this.loaded = !1;
          const FF = null === pF.nD ? 0 : null !== (oF = (0, Cj.e)(pF.nD)) && void 0 !== oF ? oF : 0;
          jF.setFigure(function(FF) {
            return JSON.stringify(Object.fromEntries(FF.cosmetics))
          }(pF), FF, Xj(pF.animation), pF.size), jF.untilSettled().then((() => {
            this.given === pF && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: vF,
          width: WF
        } = this.span;
        jF.resize(WF, HF[1], HF);
        const {
          style: tF
        } = jF.canvas;
        tF.top = -(null !== (FF = pF.lift) && void 0 !== FF ? FF : 0) * HF[1] + "px", tF.left = `${vF}px`, tF.width = `${WF}px`, tF.zIndex = this.order, tF.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class Vj {
      constructor(FF, jF) {
        this.open = jF, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = Ij(FF), this.layer = document.createElement("div");
        const {
          style: pF
        } = this.layer;
        pF.position = "relative", pF.isolation = "isolate", pF.overflow = "hidden", pF.width = "100%", pF.height = "100%", pF.pointerEvents = "none", FF.appendChild(this.layer)
      }
      show(FF) {
        this.view = FF, this.place()
      }
      resize(FF, jF) {
        this.size = [FF, jF], this.place()
      }
      close() {
        for (const FF of this.figures) FF.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: FF,
          shown: jF
        } = this.view;
        for (const HF of this.figures.splice(FF.length)) HF.close();
        const {
          size: pF
        } = this;
        FF.forEach(((HF, oF) => {
          var vF;
          const WF = function(FF, jF, pF, HF) {
            let [oF, vF] = HF;
            const WF = (FF + .5) * oF / jF,
              tF = Math.min(Math.max(oF / jF, 2 * pF * vF), 2 * Math.max(WF, oF - WF));
            return {
              left: WF - tF / 2,
              width: tF
            }
          }(oF, FF.length, function(FF) {
            let {
              animation: jF,
              size: pF
            } = FF;
            const {
              aimed: HF,
              ready: oF
            } = fj;
            return (Xj(jF) === qj.gunAimed ? HF : oF) * pF
          }(HF), pF);
          this.figures[oF] ??= new aj(this.open, this.layer, WF, pF), this.figures[oF].update(HF, null !== (vF = jF[oF]) && void 0 !== vF && vF, function(FF, jF) {
            return String(Math.round(1e3 * FF) + jF)
          }(HF.size, oF), WF, pF)
        }))
      }
    }
    const Ej = {
      player: eF,
      store: GF,
      showcase: SF
    };
    class dj {
      constructor(FF) {
        this.page = FF
      }
      async openMob(FF) {
        return new Mj(await this.open(FF, UF), Lj)
      }
      async openPet(FF) {
        return new Mj(await this.open(FF, UF), xj)
      }
      openMobLineup(FF) {
        return new Vj(FF, ((FF, jF, pF) => this.page.openPreview(UF, FF, jF, pF)))
      }
      async openCharacter(FF, jF) {
        return new Tj(await this.open(FF, Ej[jF]))
      }
      async open(FF, jF) {
        const [pF, HF] = Ij(FF), oF = await this.page.openPreview(jF, pF, HF);
        return mj(FF, oF), oF
      }
    }
  },
  54665: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/builtInAnimations.anim.a799d4fc90a954add3d0.gz"
  },
  54672: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);