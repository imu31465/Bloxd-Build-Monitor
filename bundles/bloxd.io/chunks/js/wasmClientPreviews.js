export const id = 76;
export const ids = [76];
export const modules = {
  41747: (ee, Me, Pe) => {
    function Be(ee) {
      return void 0 === ee ? void 0 : [ee[0], ee[1], ee[2]]
    }

    function fe(ee) {
      const Me = ee.particles;
      return {
        opts: {
          texture: Me.texture,
          TK: Me.TK,
          minLifeTime: Me.minLifeTime,
          maxLifeTime: Me.maxLifeTime,
          minSize: Me.minSize,
          maxSize: Me.maxSize,
          minEmitPower: Me.minEmitPower,
          maxEmitPower: Me.maxEmitPower,
          emitRate: Me.emitRate,
          gravity: Be(Me.gravity),
          dir1: Be(Me.dir1),
          dir2: Be(Me.dir2),
          colorGradients: Me.colorGradients,
          blendMode: Me.blendMode
        },
        half: [Me.width / 2, Me.height / 2, Me.depth / 2]
      }
    }
    Pe.d(Me, {
      d: () => fe
    })
  },
  41714: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => ge,
      j: () => Fe,
      k: () => Ne
    });
    var Be = Pe(228);
    const fe = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ee = "PetRoot";
    let Ne = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Qe = fe;
    new Map, new Map;

    function Fe(ee) {
      var Me;
      return null !== (Me = (0, Be.c)(Ne, ee)) && void 0 !== Me ? Me : null
    }

    function ge(ee) {
      var Me;
      return null !== (Me = (0, Be.c)(Qe, ee)) && void 0 !== Me ? Me : null
    }
  },
  41247: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ee
    });
    const Be = new WeakMap;

    function fe(ee, Me) {
      return Be.set(ee, Me), ee
    }

    function Ee(ee) {
      var Me;
      return null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
    }
  },
  43978: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      return new Promise((Be => {
        const fe = setTimeout((() => {
            Ee(), Be(null)
          }), Pe),
          Ee = Me((() => {
            clearTimeout(fe);
            const Me = ee();
            Be(null === Me ? null : function(ee) {
              if (0 === ee.width || 0 === ee.height) return null;
              const Me = document.createElement("canvas");
              Me.width = ee.width, Me.height = ee.height;
              const Pe = Me.getContext("2d");
              return Pe ? (Pe.drawImage(ee, 0, 0), Me) : null
            }(Me))
          }))
      }))
    }
    Pe.d(Me, {
      b: () => Be
    })
  },
  38424: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      d: () => Ee
    });
    const Be = 4e5,
      fe = 2;

    function Ee(ee, Me, Pe) {
      let [Ee, Ne] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Me], Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Be, Fe = Math.min(Number.isFinite(Pe) && Pe > 0 ? Pe : 1, fe);
      const ge = Math.max(0, Ee, ee) * Math.max(0, Ne, Me) * Fe * Fe;
      return ge > Qe && (Fe *= Math.sqrt(Qe / ge)), [Math.max(1, Math.floor(Math.max(0, ee) * Fe)), Math.max(1, Math.floor(Math.max(0, Me) * Fe))]
    }
  },
  36176: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      g: () => Ke,
      h: () => Ue
    });
    const Be = .01,
      fe = .08,
      Ee = .01,
      Ne = 5,
      Qe = 100,
      Fe = 40,
      ge = 800;

    function Ue(ee, Me, Pe) {
      return {
        ...ee,
        alpha: ee.alpha - Me * Be,
        beta: Math.min(Math.PI - Ee, Math.max(Ee, ee.beta - Pe * Be))
      }
    }

    function Ke(ee) {
      const {
        canvas: Me
      } = ee;
      let Pe = null;
      const Be = ee => {
          var Be;
          Pe = {
            pointer: ee.pointerId,
            x: ee.clientX,
            y: ee.clientY
          }, null === (Be = Me.setPointerCapture) || void 0 === Be || Be.call(Me, ee.pointerId)
        },
        Ee = Me => {
          var Be;
          const fe = ee.orbit;
          if ((null === (Be = Pe) || void 0 === Be ? void 0 : Be.pointer) !== Me.pointerId || null === fe) return;
          const Ee = Me.clientX - Pe.x,
            Ne = Me.clientY - Pe.y;
          Pe = {
            ...Pe,
            x: Me.clientX,
            y: Me.clientY
          }, ee.setOrbit({
            ...Ue(fe, Ee, Ne),
            radius: fe.radius
          })
        },
        Ke = ee => {
          var Me;
          (null === (Me = Pe) || void 0 === Me ? void 0 : Me.pointer) === ee.pointerId && (Pe = null)
        },
        ke = Me => {
          const Pe = ee.orbit;
          if (null === Pe) return;
          Me.preventDefault();
          const Be = Me.deltaY * (Me.deltaMode === WheelEvent.DOM_DELTA_LINE ? Fe : Me.deltaMode === WheelEvent.DOM_DELTA_PAGE ? ge : 1),
            Ee = Math.min(Qe, Math.max(Ne, Pe.radius + Be * fe));
          ee.setOrbit({
            ...Pe,
            radius: Ee
          })
        };
      return Me.style.touchAction = "none", Me.addEventListener("pointerdown", Be), Me.addEventListener("pointermove", Ee), Me.addEventListener("pointerup", Ke), Me.addEventListener("pointercancel", Ke), Me.addEventListener("wheel", ke, {
        passive: !1
      }), () => {
        Me.removeEventListener("pointerdown", Be), Me.removeEventListener("pointermove", Ee), Me.removeEventListener("pointerup", Ke), Me.removeEventListener("pointercancel", Ke), Me.removeEventListener("wheel", ke)
      }
    }
  },
  54928: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      WasmPreviewHost: () => LM,
      pageBuiltInAnimationPack: () => ke,
      pagePreviews: () => QM,
      previewModule: () => te
    });
    var Be = Pe(2614),
      fe = Pe(669);
    const Ee = "[bloxd-wasm-client]";

    function Ne(ee) {
      const Me = {
        wasm: "unknown",
        client: String(fe.d)
      };
      try {
        var Pe;
        Me.wasm = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.CK()) && void 0 !== Pe ? Pe : Me.wasm
      } catch {}
      return Me
    }
    async function Qe(ee) {
      if (ee.length < 2 || 31 !== ee[0] || 139 !== ee[1]) return ee;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Me
        } = await Promise.resolve().then((() => Pe(4123)));
        return Me(ee)
      }
      const Me = new Blob([ee]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Me).arrayBuffer())
    }

    function Fe(ee, Me, Be, fe) {
      Promise.resolve().then((() => Pe(38640))).then((Pe => {
        let {
          reportDataLoadFailure: Ee
        } = Pe;
        Ee(ee, Me, Be, fe)
      }), (Me => {
        console.warn(`${Ee} ${ee} didn't load, and the report couldn't be sent`, Be.error, Me)
      }))
    }
    const ge = [3e4, 12e4, 3e5];
    class Ue {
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
        const Me = Ne(ee),
          Pe = await async function(ee, Me) {
            let Pe;
            try {
              Pe = await ee()
            } catch (Be) {
              return {
                stage: "fetch",
                error: Be
              }
            }
            try {
              return Me(Pe) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Be) {
              return {
                stage: "decode",
                error: Be
              }
            }
          }((() => this.deps.fetch()), (Me => {
            const Pe = ee.HEe(Me);
            return Pe && this.resolveSet(Me), Pe
          }));
        if (null !== Pe) {
          if ("fetch" === Pe.stage) {
            this.loading = null;
            const Me = ge[this.retries++];
            void 0 !== Me && this.deps.later((() => {
              this.provide(ee)
            }), Me)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Pe, Me))
        }
      }
    }
    let Ke = null;

    function ke() {
      return Ke ??= new Ue({
        fetch: async () => Qe(await (0, Be.C)(ie(), {
          priority: "low"
        })),
        onFailed: (ee, Me) => {
          Fe("builtInAnimations", ie(), ee, Me)
        },
        later: (ee, Me) => {
          setTimeout(ee, Me)
        }
      }), Ke
    }

    function ie() {
      return Pe(54936)
    }
    var de = Pe(2610),
      me = Pe(1363),
      Oe = Pe(336),
      Re = Pe(333),
      ue = Pe(696),
      Ze = Pe(5944),
      Se = Pe(38573),
      re = Pe(38592),
      Ie = Pe(43771),
      De = (Pe(38680), Pe(38421)),
      be = Pe(38748),
      ve = Pe(38757),
      ne = Pe(38759),
      Ae = Pe(38577),
      ae = Pe(43784),
      oe = Pe(43786),
      we = Pe(38569),
      Je = Pe(43675),
      Xe = Pe(43693),
      le = Pe(38781),
      Ge = Pe(43705),
      Ve = Pe(43779),
      ye = Pe(38428),
      Le = Pe(38361),
      Ce = Pe(2604),
      We = Pe(38424);
    const Ye = "[bloxd-previews]",
      Te = 0,
      xe = 1,
      He = 2,
      qe = 3,
      ze = 1,
      pe = 2,
      ce = 3,
      je = 0,
      se = 1,
      he = 2;

    function te(ee) {
      const Me = ee,
        Pe = (0, Se.Q)(ee),
        Be = (0, Se.l)(ee);
      return null !== Pe && null !== Be && "function" === typeof Me.yEe && "function" === typeof Me.WEe && "function" === typeof Me.xEe && "function" === typeof Me.tC ? Me : null
    }

    function eM() {
      return Pe(54945)
    }
    async function MM(ee, Me, Be) {
      var fe;
      let Ee = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ee && (0, we.v)();
      const Qe = await (0, we.K)();
      if (null === Qe || (0, Se.p)(Qe) || (0, we.b)()) return;
      const Fe = "webgpu" === Qe.backend;
      if (!Fe && "lost" !== ee) return;
      const ge = Fe && (0, Re.o)(Qe.adapter, null !== Be && void 0 !== Be ? Be : null, "lost" === ee, Ee),
        Ue = null !== (fe = "lost" === ee ? (0, re.m)((0, de.V)() ? (0, Se.Q)((0, de.C)()) : null) : void 0) && void 0 !== fe ? fe : Me,
        Ke = Fe ? (0, Se.db)(ee, void 0, (0, re.e)(Ue)) : (0, ue.q)() ? null : ue.f;
      if (null === Ke) {
        (0, we.p)();
        try {
          await async function(ee, Me, Be, fe, Ee) {
            let {
              restoreLost: Qe,
              adapterRemembered: Fe
            } = Ee;
            const ge = (0, de.V)(),
              {
                flushCrashReports: Ue,
                reportRenderReload: Ke
              } = await Promise.resolve().then((() => Pe(38640)));
            Ke(ee.backend, fe, Ne(ge ? (0, de.C)() : null), {
              from: "home",
              cause: Me,
              restoreLost: Qe,
              adapterRemembered: Fe,
              ...PM(ee, Me, Be)
            }), await Ue(Xe.e)
          }(Qe, ee, Ue, null !== Be && void 0 !== Be ? Be : "start_failed" === ee ? 0 : 1, {
            restoreLost: Ee,
            adapterRemembered: ge
          })
        } catch (ie) {
          console.warn(`${Ye} ${Qe.backend} failed at home (${ee}), and its report couldn't be sent`, ie)
        }(0, Xe.k)()
      } else {
        var ke;
        const Me = PM(Qe, ee, Ue),
          Be = `${Fe?"WebGPU":"WebGL"} failed at home (${ee}${void 0===Me.error?"":`: ${Me.error instanceof Error?Me.error.message:(0,Le.k)(Me.error)}`}) and ${Ke}`;
        console.warn(`${Ye} ${Be}: the previews stop`, null !== (ke = Me.error) && void 0 !== ke ? ke : ""), (0, we.q)({
          why: Be,
          webgpu: Fe
        });
        try {
          const {
            countRenderLost: Be
          } = await Promise.resolve().then((() => Pe(38640)));
          Be(ee, Me.error, Me.context)
        } catch (me) {
          console.warn(`${Ye} ${Qe.backend} failed at home (${ee}), and its count couldn't be sent`, me)
        }
      }
    }

    function PM(ee, Me, Pe) {
      let {
        adapter: Be
      } = ee;
      return {
        error: Pe,
        context: {
          adapter: Be,
          boundAtMs: "start_failed" === Me ? null : (0, we.G)(),
          indirectHangs: (0, we.y)(),
          restoresSkipped: (0, we.I)()
        }
      }
    }
    async function BM(ee) {
      if (!(0, de.V)()) {
        await (null === ee || void 0 === ee ? void 0 : ee("renderer pick", {
          longStep: !0
        }));
        const Me = await (0, we.K)();
        if (null === Me || (0, Se.p)(Me)) return null;
        const Pe = await Me.load();
        if (await (null === ee || void 0 === ee ? void 0 : ee("renderer instantiation", {
            longStep: !0
          })), await (0, Je.e)(Pe), !(0, de.V)()) return null
      }
      return te((0, de.C)())
    }
    class fM {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.page = ee, this.host = Me, this.id = Pe, this.canvas = Be, this.size = fe, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const Ne = {
            ...Ee.images,
            glbUrl: ee => {
              var Me;
              return null !== (Me = this.models.drawnUrl(ee)) && void 0 !== Me ? Me : Ee.images.glbUrl(ee)
            }
          },
          Qe = Me => ee.modelFile(Me);
        this.images = new Ie.d(Ne, (ee => {
          console.warn(`${Ye} image ${ee.key.kind}:${ee.key.index}:${ee.key.word} failed`, ee.error)
        }), {
          fetchFile: Qe,
          fetchImage: Me => ee.imageFile(Me)
        }), ee.startModels(), this.models = new be.g(Ee.files, ((Me, Pe) => ee.buildModel(Me, Pe)), (ee => {
          console.warn(`${Ye} model file ${ee.file} (${ee.url}) failed`, ee.error)
        }), {
          fetchFile: Qe,
          onWritten: (ee, Me) => {
            this.images.glbWritten(ee, Me)
          },
          onTaken: (ee, Me) => {
            this.images.glbTaken(ee, Me)
          }
        }), this.write = (ee, Me, Pe) => {
          if (this.closed) return !0;
          if (ee === be.b) {
            const ee = new DataView(Pe.buffer, Pe.byteOffset, ne.e),
              Be = ee.getUint32(0, !0),
              fe = ee.getUint32(ne.g, !0),
              Ee = this.page.hostCall(he, (() => this.host.DQe(this.id, Be, Me, Pe.subarray(ne.e))));
            return this.outcomes.push([fe, Ee]), !0
          }
          return ee === Ie.b && (this.page.hostCall(void 0, (() => {
            this.host.vQe(this.id, Pe)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(ee, Me, Pe, Be) {
        if (this.closed) return;
        const [fe, Ee] = (0, We.d)(ee, Me, this.page.dpr(), Pe, Be);
        fe === this.size[0] && Ee === this.size[1] || (this.size = [fe, Ee], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, fe, Ee)
        })))
      }
      setMob(ee, Me, Pe, Be) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.XQe(this.id, ee, Me, Pe, Be))))
      }
      setPet(ee, Me, Pe, Be) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.VQe(this.id, ee, Me, Pe, Be))))
      }
      setPlayer(ee, Me, Pe) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.aQe(this.id, ee, Me, Pe))))
      }
      setCompanions(ee) {
        var Me;
        let {
          pet: Pe,
          aura: Be
        } = ee;
        if (this.closed) return;
        const fe = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.model) && void 0 !== Me ? Me : -1,
          Ee = new Float64Array(Pe ? [Pe.scale, ...Pe.offset, Pe.yawOffset, Pe.bobAmplitude, Pe.bobHz] : []),
          Ne = new Float64Array(Be ? [...Be.offset, ...Be.half] : []);
        this.page.hostCall(void 0, (() => {
          var ee, Me;
          this.host.AQe(this.id, fe, Ee, null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.flyClip) && void 0 !== ee ? ee : "", null !== (Me = null === Be || void 0 === Be ? void 0 : Be.opts) && void 0 !== Me ? Me : "", Ne)
        }))
      }
      setNametag(ee, Me, Pe) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.lQe(this.id, ee, Me, Pe)
        }))
      }
      setFigure(ee, Me, Pe, Be) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.oQe(this.id, ee, Me, Pe, Be))))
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
          alpha: Me,
          beta: Pe,
          radius: Be
        } = ee;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.GQe(this.id, Me, Pe, Be)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((ee => {
          this.settled.push(ee)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, ae.i)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [ee, Me] of this.outcomes) {
          const Pe = Me === je ? [] : [Me === se ? ee : (ee | be.e) >>> 0];
          this.models.taken(ee, Pe)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ee) {
        let Me = !1;
        if (ee) {
          const ee = this.host.CQe(this.id);
          for (const Me of ee) this.models.request(Me);
          const Pe = this.host.LQe(this.id);
          Pe.length > 0 && this.images.onEvent(Pe), Me = ee.length > 0 || Pe.length > 0
        }
        const Pe = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          Be = Me || Pe > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = Be ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(ee) {
        this.page.hostCall(void 0, (() => {
          const Me = this.host.close(this.id);
          Me.length > 0 && this.images.onEvent(Me), this.page.isTrapped || ee.xEe(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ee = this.settled;
        this.settled = [];
        for (const Me of ee) Me()
      }
    }
    class EM {
      constructor(ee) {
        this.deps = ee, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ee => {
            this.modelsFailed(ee)
          },
          onWorkerLost: ee => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Ye} a model worker was lost: ${ee}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.rd = {
          setShaderPack: (ee, Me, Pe, Be, fe) => (this.shaderPackArgs = [ee, Me, Pe, Be, fe], this.handOverShaderPack(), !0)
        }, this.frame = ee => {
          this.frameId = null;
          const Me = this.host;
          if (null !== Me && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(ee)) try {
              this.drawFrame(Me, ee)
            } catch (Pe) {
              if (!this.stopIfTrapped(Pe) && (this.stop(), (0, Se.r)(Pe))) return void this.deps.onRenderFailed("frames_refused", Pe);
              console.warn(`${Ye} the previews stopped: their frame threw`, Pe)
            } else this.startFrames()
        }, ee.pack.onChange((() => {
          this.packChanged()
        })), ee.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const ee of this.previews.values()) ee.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ee, Me;
        return null !== (ee = null === (Me = this.host) || void 0 === Me ? void 0 : Me.attached()) && void 0 !== ee && ee
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ee, Me) => ee + Me), 0) / this.costs.length
      }
      async bindSession(ee, Me, Pe) {
        const Be = this.binding,
          fe = this.sessionEnds;
        try {
          const Ee = this.hostOf(ee);
          if (!Ee.bQe()) {
            const Me = (0, Ge.d)().sampleCount,
              Ne = await Pe(Me);
            if (this.sessionEnds !== fe) return this.keepRendererOfEndedSession(ee, Ee, Ne, Me, Be), Me;
            if (!Ee.QQe(Ne)) throw new Error("the page has a renderer already");
            (0, we.s)(performance.now()), this.samples = Me, (0, Ve.g)((0, Se.l)(ee))
          }
          if (!Ee.attach(Me)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Be && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ee, Me, Pe, Be, fe) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== fe) try {
          Pe.free()
        } catch (Ee) {
          console.warn(`${Ye} an ended session's renderer didn't free`, Ee)
        } else Me.QQe(Pe) && ((0, we.s)(performance.now()), this.samples = Be, (0, Ve.g)(this.registryOf(ee)))
      }
      async beginSession() {
        var ee;
        let Me = () => {};
        const Pe = new Promise((ee => {
          Me = ee
        }));
        this.binding = {
          done: Pe,
          release: Me
        }, await (null === (ee = this.opening) || void 0 === ee ? void 0 : ee.catch((() => null)));
        const Be = this.pageCanvas;
        return this.pageCanvas = null, Be
      }
      endSession(ee) {
        var Me, Pe;
        if (this.sessionEnds++, this.lastEndReturned = ee, this.endBinding(), ee) {
          try {
            var Be;
            null === (Be = this.host) || void 0 === Be || Be.detach()
          } catch (fe) {
            return void console.warn(`${Ye} the session's core kept the page's renderer`, fe)
          }!0 === (null === (Me = this.host) || void 0 === Me ? void 0 : Me.attached()) && console.warn(`${Ye} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Pe = this.host) || void 0 === Pe ? void 0 : Pe.bQe()) && (0, Ve.g)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var ee;
        null === (ee = this.binding) || void 0 === ee || ee.release(), this.binding = null
      }
      async openPreview(ee, Me, Pe, Be) {
        const fe = await this.renderingHost(),
          Ee = this.module;
        if (null === fe || null === Ee) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(fe), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Ee)
        }));
        const Ne = this.nextId++,
          Qe = this.deps.createCanvas(),
          [Fe, ge] = (0, We.d)(Me, Pe, this.deps.dpr(), Be);
        Qe.width = Fe, Qe.height = ge;
        if (!this.guarded((() => (Ee.WEe(Ne, Qe), fe.open(Ne, Fe, ge, ee))))) throw this.hostCall(void 0, (() => {
          Ee.xEe(Ne)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Ue = new fM(this, fe, Ne, Qe, [Fe, ge], this.deps);
        return this.previews.set(Ne, Ue), this.startFrames(), Ue
      }
      prefetch(ee) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ee) : Promise.resolve(this.module)).then((async Me => {
          null !== Me && (await (null === ee || void 0 === ee ? void 0 : ee("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ee) {
        return this.prefetchedOr(ee, this.deps.fetchModel)
      }
      imageFile(ee) {
        return this.prefetchedOr(ee, Be.C)
      }
      prefetchedOr(ee, Me) {
        const Pe = this.prefetchedFiles.get(ee);
        return void 0 === Pe ? Me(ee) : Pe.catch((() => Me(ee)))
      }
      async prefetchPlayerFiles() {
        const ee = this.deps.playerFile().then((ee => this.deps.files.url(ee))),
          Me = await Promise.all([ee, this.deps.images.lifeformAtlasUrl(ae.b)]).catch((() => null));
        if (null === Me) return;
        const [Pe, Be] = Me, fe = (ee, Me) => {
          if (null === ee) return;
          const Pe = Me(ee);
          this.prefetchedFiles.set(ee, Pe), Pe.catch((() => {
            this.prefetchedFiles.delete(ee)
          }))
        };
        fe(Pe, (ee => this.modelFile(ee))), fe(Be, (ee => this.imageFile(ee)))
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
      buildModel(ee, Me) {
        return this.startModels(), this.models.then((Pe => Pe(ee, Me))).then((ee => this.unavailable ? new Promise((() => {})) : ee))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ee) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Ye} the model workers didn't start: models won't draw in the previews`, ee))
      }
      called(ee) {
        return 0 !== ee && this.logError(ee, 0), ee
      }
      closePreview(ee) {
        this.previews.delete(ee.id), null !== this.module && ee.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(ee) {
        if (null !== this.module && this.module !== ee) throw new Error("a second renderer module on one page");
        return this.module = ee, null === this.host && (this.host = this.guarded((() => new ee.yEe)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ee
        } = this;
        null !== ee && this.outsideCall("the game's start or end", (() => {
          ee.JQe(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: ee,
          shaderPackArgs: Me
        } = this;
        null !== ee && null !== Me && this.outsideCall("the shader pack's hand-over", (() => {
          ee.FQe(...Me) || console.warn(`${Ye} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(ee, Me) {
        try {
          this.hostCall(void 0, Me)
        } catch (Pe) {
          this.stop(), console.warn(`${Ye} the previews stopped: ${ee} threw`, Pe)
        }
      }
      async loadAnimations(ee) {
        const Me = Ne(null),
          Pe = this.module;
        try {
          Me.wasm = null === Pe ? Me.wasm : this.hostCall(Me.wasm, (() => Pe.CK()))
        } catch {}
        let Be, fe;
        try {
          Be = await this.fetchAnimationTable()
        } catch (Ee) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Ee
          }, Me)
        }
        if (!this.settleIfTrapped()) {
          try {
            fe = ee.nQe(Be)
          } catch (Ee) {
            if (this.stopIfTrapped(Ee)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Ee
            }, Me)
          }
          fe || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Me)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const ee = this.host;
        return null !== ee && this.guarded((() => ee.bQe())) ? ee : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var ee;
        const Me = null !== (ee = this.module) && void 0 !== ee ? ee : await this.loadModule();
        if (null === Me) return null;
        const Pe = this.hostOf(Me),
          Be = () => this.guarded((() => Pe.bQe()));
        if (Be()) return Pe;
        if (null !== (0, we.D)() || (0, we.b)()) return null;
        const fe = this.deps.createCanvas();
        fe.width = 1, fe.height = 1;
        const Ee = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const Ne = (0, Ge.d)().sampleCount;
        let Qe;
        try {
          Qe = await (0, Se.x)(Me, "previewRenderer", fe, Ne, ye.d, Ee)
        } catch (Fe) {
          throw Fe instanceof Ae.e ? this.stopForTrap(Fe) : (0, Se.u)(Fe) && await this.deps.onRenderFailed("start_failed", Fe), Fe
        }
        return this.guarded((() => Pe.QQe(Qe))) ? ((0, we.s)(performance.now()), this.samples = Ne, this.pageCanvas = fe, (0, Ve.g)(this.registryOf(Me)), Pe) : Be() ? Pe : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ee, Me) {
        for (const Ne of this.previews.values()) Ne.feed();
        if (this.stopped) return;
        this.module.tC(this.deps.heldLow());
        const Pe = this.deps.now(),
          Be = ee.frame(Me);
        this.costs.push(this.deps.now() - Pe), this.costs.length > 120 && this.costs.shift();
        const fe = 0 !== (256 & Be),
          Ee = 255 & Be;
        for (const Ne of this.previews.values()) {
          if (this.stopped) return;
          Ne.collect(fe)
        }
        if (!this.stopped) {
          if (0 !== (512 & Be) && this.deps.onDrew(), fe) {
            const Me = ee.yQe();
            for (let ee = 0; ee + 1 < Me.length; ee += 2) Me[ee] === Ze.B.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(Me[ee], Me[ee + 1])
          }
          if (Ee !== ze) {
            if (Ee === pe) return this.stop(), void this.deps.onFatal(ee.SQe(), ee.rQe());
            if (Ee === ce) return this.stop(), void console.warn(`${Ye} the previews stopped: the page's renderer went with its session`);
            (0, Oe.e)(Me), this.startFrames()
          } else {
            const Me = ee.IQe();
            this.stop();
            const Pe = Me[2] === Ze.Mc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(Pe, void 0, Me[1], Me[2] === Ze.Mc.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, we.b)() && null === (0, we.D)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Ae.l)(this.module) || "failed" === (0, de.z)())
      }
      hostCall(ee, Me) {
        if (this.settleIfTrapped()) return ee;
        try {
          return Me()
        } catch (Pe) {
          if (this.stopIfTrapped(Pe)) return ee;
          throw Pe
        }
      }
      guarded(ee) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ee()
        } catch (Me) {
          throw this.stopIfTrapped(Me), Me
        }
      }
      registryOf(ee) {
        return {
          CEe: (Me, Pe) => {
            this.hostCall(void 0, (() => {
              ee.CEe(Me, Pe)
            }))
          },
          TEe: Me => {
            this.hostCall(void 0, (() => {
              ee.TEe(Me)
            }))
          },
          ...void 0 === ee.YEe ? {} : {
            YEe: (Me, Pe) => {
              this.hostCall(void 0, (() => {
                var Be;
                null === (Be = ee.YEe) || void 0 === Be || Be.call(ee, Me, Pe)
              }))
            }
          },
          ...void 0 === ee.LEe ? {} : {
            LEe: Me => {
              this.hostCall(void 0, (() => {
                var Pe;
                null === (Pe = ee.LEe) || void 0 === Pe || Pe.call(ee, Me)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, Ve.g)(null)), !0)
      }
      stopIfTrapped(ee) {
        return !(null === this.module || !(0, Ae.p)(this.module, ee)) && (this.stopForTrap(ee), !0)
      }
      stopForTrap(ee) {
        this.stop(), (0, Ve.g)(null), (0, Ce.e)("previews", ee)
      }
      stop() {
        this.stopped = !0;
        for (const ee of this.previews.values()) ee.abandon()
      }
      logError(ee, Me) {
        const Pe = `${ee}:${Me}`;
        this.loggedErrors.has(Pe) || (this.loggedErrors.add(Pe), console.warn(`${Ye} error ${ee} (detail ${Me})`))
      }
    }
    let NM = null;

    function QM() {
      return NM ??= new EM(function() {
        const ee = (0, ve.q)(me.clientSideServerUrls.staticUrl, {
          packUrl: ee => {
            var Me, Pe;
            return null !== (Me = null === (Pe = ae.f.current) || void 0 === Pe ? void 0 : Pe.modelUrl(ee)) && void 0 !== Me ? Me : null
          }
        });
        return {
          loadModule: BM,
          startModels: async ee => {
            const {
              pageModelPool: Me
            } = await Pe.e(54).then((() => Pe(56358))), {
              pool: Be
            } = Me(ee);
            return (ee, Me) => Be.build(ee, Me)
          },
          fetchAnimations: async () => Qe(await (0, Be.C)(eM())),
          playerFile: async () => (await (0, ve.o)()).PLAYER_FILE,
          onAnimationsFailed: (ee, Me) => {
            Fe("previewAnimations", eM(), ee, Me)
          },
          provideBuiltInAnimationPack: ee => {
            ke().provide(ee)
          },
          openExtras: we.z,
          files: ee,
          images: (0, ae.k)((0, Ie.i)(ee.url), (() => ae.f.current)),
          pack: ae.f,
          game: oe.d,
          fetchModel: ee => (0, ve.j)(ee),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ee => requestAnimationFrame(ee),
          cancelFrame: ee => {
            cancelAnimationFrame(ee)
          },
          onRenderFailed: MM,
          onFatal: (ee, Me) => {
            console.error(`${Ye} the previews stopped: renderer error ${ee} (detail ${Me})`)
          },
          onDeviceLost: () => {
            (0, we.C)() === le.e.webgpu && ((0, re.f)((0, de.V)() ? (0, Se.Q)((0, de.C)()) : null), Re.E.lost())
          },
          onDrew: () => {
            Re.E.drew(), (0, De.l)()
          },
          frameDue: De.p,
          heldLow: De.o
        }
      }()), NM
    }
    var FM = Pe(659),
      gM = Pe(41247),
      UM = Pe(4737);
    const KM = {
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
    var kM = Pe(41747),
      iM = Pe(41714),
      dM = Pe(44680);
    class mM {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ee, Me) {
        const Pe = void 0 === ee ? null : (0, iM.j)(ee),
          Be = void 0 === Me ? null : (0, iM.h)(Me);
        return Pe === this.pet && Be === this.aura || (this.pet = Pe, this.aura = Be, this.companions = {
          pet: Pe && OM(Pe),
          aura: Be && RM(Be)
        }), this.companions
      }
    }

    function OM(ee) {
      var Me;
      const Pe = dM.COSMETIC_MODEL_KEYS.get(ee.model);
      if (void 0 === Pe) return console.warn(`[bloxd-previews] pet model ${ee.model} isn't a Player attachment model`), null;
      const {
        scale: Be,
        followOffset: fe,
        yawOffset: Ee,
        bobAmplitude: Ne,
        bobHz: Qe,
        clips: Fe
      } = ee;
      return {
        model: Pe,
        scale: Be,
        offset: fe,
        yawOffset: Ee,
        bobAmplitude: Ne,
        bobHz: Qe,
        flyClip: null !== (Me = null === Fe || void 0 === Fe ? void 0 : Fe.fly) && void 0 !== Me ? Me : null
      }
    }

    function RM(ee) {
      const {
        opts: Me,
        half: Pe
      } = (0, kM.d)(ee);
      return {
        opts: JSON.stringify(Me),
        offset: ee.offset,
        half: Pe
      }
    }
    var uM = Pe(36176),
      ZM = Pe(38531),
      SM = Pe(43978);
    const rM = "[bloxd-previews]",
      IM = new Uint32Array(5);

    function DM(ee) {
      return FM.g.indexOf(ee)
    }
    const bM = new WeakSet;

    function vM(ee) {
      const Me = (0, gM.d)(ee),
        Pe = null === Me ? -1 : nM(Me);
      return -1 !== Pe ? Pe : (bM.has(ee) || (bM.add(ee), console.warn(`${rM} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function nM(ee) {
      var Me;
      return null !== (Me = KM[ee]) && void 0 !== Me ? Me : -1
    }

    function AM(ee, Me) {
      const {
        canvas: Pe
      } = Me;
      Pe.style.width = "100%", Pe.style.height = "100%", Pe.style.display = "block", ee.appendChild(Pe)
    }

    function aM(ee) {
      const Me = ee.getBoundingClientRect();
      return [Me.width, Me.height]
    }
    class oM {
      constructor(ee, Me) {
        this.preview = ee, this.showView = Me
      }
      show(ee) {
        this.showView(this.preview, ee)
      }
      resize(ee, Me) {
        this.preview.resize(ee, Me)
      }
      close() {
        this.preview.close()
      }
    }
    class wM {
      constructor(ee) {
        this.preview = ee, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new mM, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, uM.g)(ee), this.dev = {
          canvas: () => ee.canvas,
          captureFrame: Me => (0, SM.b)((() => ee.isClosed ? null : ee.canvas), De.b, Me),
          isolateHead: () => {
            console.warn(`${rM} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${rM} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${rM} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = ee.untilSettled().then((() => {
          if (ee.isStopped) throw new Error(`${rM} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ee, Me) {
        this.cosmetics[ee] = Me, this.apply()
      }
      setNametag(ee) {
        var Me;
        if (this.nametag = ee, null === (Me = this.stopRasteringNametag) || void 0 === Me || Me.call(this), this.stopRasteringNametag = null, null === ee || void 0 === ee || !ee.name) return void this.preview.setNametag("", "null", "null");
        const Pe = () => {
          this.preview.setNametag(ee.name, JSON.stringify(ee.nameColour), JSON.stringify(ee.ranks))
        };
        ZM.m.untilLoadedFor(ee.name).then((() => {
          this.nametag !== ee || this.preview.isClosed || (Pe(), this.stopRasteringNametag = (0, ZM.k)(Pe))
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
          yaw: Me,
          pitch: Pe,
          radius: Be
        } = ee;
        const fe = this.preview.orbit;
        null !== fe && this.preview.setOrbit({
          alpha: Me,
          beta: Pe,
          radius: null !== Be && void 0 !== Be ? Be : fe.radius
        })
      }
      resetCamera() {}
      resize(ee, Me, Pe) {
        this.preview.resize(ee, Me, void 0, Pe)
      }
      close() {
        var ee;
        null === (ee = this.stopRasteringNametag) || void 0 === ee || ee.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var ee;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), IM, null === (ee = this.emote) ? -1 : nM(ee));
        const Me = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        Me !== this.companions && (this.companions = Me, this.preview.setCompanions(Me))
      }
    }

    function JM(ee, Me) {
      let {
        mobType: Pe,
        variation: Be,
        animation: fe
      } = Me;
      ee.setMob(DM(Pe), null !== Be && void 0 !== Be ? Be : "", 1, vM(fe))
    }

    function XM(ee, Me) {
      let {
        mobType: Pe,
        variation: Be,
        metaInfo: fe,
        tamed: Ee
      } = Me;
      ee.setPet(DM(Pe), Be, fe, Ee)
    }
    const lM = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class GM {
      constructor(ee, Me, Pe, Be) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, ee(Pe.width, Be[1], Be).then((ee => {
          if (this.closed) return void ee.close();
          const {
            style: Pe
          } = ee.canvas;
          Pe.position = "absolute", Pe.top = "0", Pe.visibility = "hidden", AM(Me, ee), this.preview = ee, this.apply()
        })).catch((ee => {
          console.error(`${rM} couldn't open a lineup figure`, ee)
        }))
      }
      update(ee, Me, Pe, Be, fe) {
        this.figure = ee, this.shown = Me, this.order = Pe, this.span = Be, this.lineup = fe, this.apply()
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.preview) || void 0 === ee || ee.close(), this.preview = null
      }
      apply() {
        var ee;
        const {
          preview: Me,
          figure: Pe,
          lineup: Be
        } = this;
        if (null === Me || null === Pe) return;
        if (this.given !== Pe) {
          var fe;
          this.given = Pe, this.loaded = !1;
          const ee = null === Pe.eJ ? 0 : null !== (fe = (0, UM.e)(Pe.eJ)) && void 0 !== fe ? fe : 0;
          Me.setFigure(function(ee) {
            return JSON.stringify(Object.fromEntries(ee.cosmetics))
          }(Pe), ee, vM(Pe.animation), Pe.size), Me.untilSettled().then((() => {
            this.given === Pe && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: Ee,
          width: Ne
        } = this.span;
        Me.resize(Ne, Be[1], Be);
        const {
          style: Qe
        } = Me.canvas;
        Qe.top = -(null !== (ee = Pe.lift) && void 0 !== ee ? ee : 0) * Be[1] + "px", Qe.left = `${Ee}px`, Qe.width = `${Ne}px`, Qe.zIndex = this.order, Qe.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class VM {
      constructor(ee, Me) {
        this.open = Me, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = aM(ee), this.layer = document.createElement("div");
        const {
          style: Pe
        } = this.layer;
        Pe.position = "relative", Pe.isolation = "isolate", Pe.overflow = "hidden", Pe.width = "100%", Pe.height = "100%", Pe.pointerEvents = "none", ee.appendChild(this.layer)
      }
      show(ee) {
        this.view = ee, this.place()
      }
      resize(ee, Me) {
        this.size = [ee, Me], this.place()
      }
      close() {
        for (const ee of this.figures) ee.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ee,
          shown: Me
        } = this.view;
        for (const Be of this.figures.splice(ee.length)) Be.close();
        const {
          size: Pe
        } = this;
        ee.forEach(((Be, fe) => {
          var Ee;
          const Ne = function(ee, Me, Pe, Be) {
            let [fe, Ee] = Be;
            const Ne = (ee + .5) * fe / Me,
              Qe = Math.min(Math.max(fe / Me, 2 * Pe * Ee), 2 * Math.max(Ne, fe - Ne));
            return {
              left: Ne - Qe / 2,
              width: Qe
            }
          }(fe, ee.length, function(ee) {
            let {
              animation: Me,
              size: Pe
            } = ee;
            const {
              aimed: Be,
              ready: fe
            } = lM;
            return (vM(Me) === KM.gunAimed ? Be : fe) * Pe
          }(Be), Pe);
          this.figures[fe] ??= new GM(this.open, this.layer, Ne, Pe), this.figures[fe].update(Be, null !== (Ee = Me[fe]) && void 0 !== Ee && Ee, function(ee, Me) {
            return String(Math.round(1e3 * ee) + Me)
          }(Be.size, fe), Ne, Pe)
        }))
      }
    }
    const yM = {
      player: xe,
      store: He,
      showcase: qe
    };
    class LM {
      constructor(ee) {
        this.page = ee
      }
      async openMob(ee) {
        return new oM(await this.open(ee, Te), JM)
      }
      async openPet(ee) {
        return new oM(await this.open(ee, Te), XM)
      }
      openMobLineup(ee) {
        return new VM(ee, ((ee, Me, Pe) => this.page.openPreview(Te, ee, Me, Pe)))
      }
      async openCharacter(ee, Me) {
        return new wM(await this.open(ee, yM[Me]))
      }
      async open(ee, Me) {
        const [Pe, Be] = aM(ee), fe = await this.page.openPreview(Me, Pe, Be);
        return AM(ee, fe), fe
      }
    }
  },
  54936: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/builtInAnimations.anim.a799d4fc90a954add3d0.gz"
  },
  54945: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);