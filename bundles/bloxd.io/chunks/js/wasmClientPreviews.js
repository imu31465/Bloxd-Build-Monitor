export const id = 72;
export const ids = [72];
export const modules = {
  40772: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return void 0 === JJ ? void 0 : [JJ[0], JJ[1], JJ[2]]
    }

    function sJ(JJ) {
      const ZJ = JJ.particles;
      return {
        opts: {
          texture: ZJ.texture,
          tS: ZJ.tS,
          minLifeTime: ZJ.minLifeTime,
          maxLifeTime: ZJ.maxLifeTime,
          minSize: ZJ.minSize,
          maxSize: ZJ.maxSize,
          minEmitPower: ZJ.minEmitPower,
          maxEmitPower: ZJ.maxEmitPower,
          emitRate: ZJ.emitRate,
          gravity: eJ(ZJ.gravity),
          dir1: eJ(ZJ.dir1),
          dir2: eJ(ZJ.dir2),
          colorGradients: ZJ.colorGradients,
          blendMode: ZJ.blendMode
        },
        half: [ZJ.width / 2, ZJ.height / 2, ZJ.depth / 2]
      }
    }
    cJ.d(ZJ, {
      c: () => sJ
    })
  },
  40730: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => FJ,
      i: () => xJ,
      l: () => WJ
    });
    var eJ = cJ(202);
    const sJ = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      nJ = "PetRoot";
    let WJ = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      PJ = sJ;
    new Map, new Map;

    function xJ(JJ) {
      var ZJ;
      return null !== (ZJ = (0, eJ.b)(WJ, JJ)) && void 0 !== ZJ ? ZJ : null
    }

    function FJ(JJ) {
      var ZJ;
      return null !== (ZJ = (0, eJ.b)(PJ, JJ)) && void 0 !== ZJ ? ZJ : null
    }
  },
  40206: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    const eJ = new WeakMap;

    function sJ(JJ, ZJ) {
      return eJ.set(JJ, ZJ), JJ
    }

    function nJ(JJ) {
      var ZJ;
      return null !== (ZJ = eJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
    }
  },
  43174: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      return new Promise((eJ => {
        const sJ = setTimeout((() => {
            nJ(), eJ(null)
          }), cJ),
          nJ = ZJ((() => {
            clearTimeout(sJ);
            const ZJ = JJ();
            eJ(null === ZJ ? null : function(JJ) {
              if (0 === JJ.width || 0 === JJ.height) return null;
              const ZJ = document.createElement("canvas");
              ZJ.width = JJ.width, ZJ.height = JJ.height;
              const cJ = ZJ.getContext("2d");
              return cJ ? (cJ.drawImage(JJ, 0, 0), ZJ) : null
            }(ZJ))
          }))
      }))
    }
    cJ.d(ZJ, {
      b: () => eJ
    })
  },
  37647: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ
    });
    const eJ = 4e5,
      sJ = 2;

    function nJ(JJ, ZJ, cJ) {
      let [nJ, WJ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [JJ, ZJ], PJ = Math.min(Number.isFinite(cJ) && cJ > 0 ? cJ : 1, sJ);
      const xJ = Math.max(0, nJ, JJ) * Math.max(0, WJ, ZJ) * PJ * PJ;
      return xJ > eJ && (PJ *= Math.sqrt(eJ / xJ)), [Math.max(1, Math.floor(Math.max(0, JJ) * PJ)), Math.max(1, Math.floor(Math.max(0, ZJ) * PJ))]
    }
  },
  35499: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      d: () => iJ
    });
    const eJ = .01,
      sJ = .08,
      nJ = .01,
      WJ = 5,
      PJ = 100,
      xJ = 40,
      FJ = 800;

    function iJ(JJ) {
      const {
        canvas: ZJ
      } = JJ;
      let cJ = null;
      const iJ = JJ => {
          var eJ;
          cJ = {
            pointer: JJ.pointerId,
            x: JJ.clientX,
            y: JJ.clientY
          }, null === (eJ = ZJ.setPointerCapture) || void 0 === eJ || eJ.call(ZJ, JJ.pointerId)
        },
        hJ = ZJ => {
          var sJ;
          const WJ = JJ.orbit;
          if ((null === (sJ = cJ) || void 0 === sJ ? void 0 : sJ.pointer) !== ZJ.pointerId || null === WJ) return;
          const PJ = ZJ.clientX - cJ.x,
            xJ = ZJ.clientY - cJ.y;
          cJ = {
            ...cJ,
            x: ZJ.clientX,
            y: ZJ.clientY
          }, JJ.setOrbit({
            alpha: WJ.alpha - PJ * eJ,
            beta: Math.min(Math.PI - nJ, Math.max(nJ, WJ.beta - xJ * eJ)),
            radius: WJ.radius
          })
        },
        SJ = JJ => {
          var ZJ;
          (null === (ZJ = cJ) || void 0 === ZJ ? void 0 : ZJ.pointer) === JJ.pointerId && (cJ = null)
        },
        RJ = ZJ => {
          const cJ = JJ.orbit;
          if (null === cJ) return;
          ZJ.preventDefault();
          const eJ = ZJ.deltaY * (ZJ.deltaMode === WheelEvent.DOM_DELTA_LINE ? xJ : ZJ.deltaMode === WheelEvent.DOM_DELTA_PAGE ? FJ : 1),
            nJ = Math.min(PJ, Math.max(WJ, cJ.radius + eJ * sJ));
          JJ.setOrbit({
            ...cJ,
            radius: nJ
          })
        };
      return ZJ.style.touchAction = "none", ZJ.addEventListener("pointerdown", iJ), ZJ.addEventListener("pointermove", hJ), ZJ.addEventListener("pointerup", SJ), ZJ.addEventListener("pointercancel", SJ), ZJ.addEventListener("wheel", RJ, {
        passive: !1
      }), () => {
        ZJ.removeEventListener("pointerdown", iJ), ZJ.removeEventListener("pointermove", hJ), ZJ.removeEventListener("pointerup", SJ), ZJ.removeEventListener("pointercancel", SJ), ZJ.removeEventListener("wheel", RJ)
      }
    }
  },
  45433: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      WasmPreviewHost: () => uZ,
      pageBuiltInAnimationPack: () => SJ,
      pagePreviews: () => PZ,
      previewModule: () => oJ
    });
    var eJ = cJ(2414),
      sJ = cJ(646);
    const nJ = "[bloxd-wasm-client]";

    function WJ(JJ) {
      const ZJ = {
        wasm: "unknown",
        client: String(sJ.d)
      };
      try {
        var cJ;
        ZJ.wasm = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.SS()) && void 0 !== cJ ? cJ : ZJ.wasm
      } catch {}
      return ZJ
    }
    async function PJ(JJ) {
      if (JJ.length < 2 || 31 !== JJ[0] || 139 !== JJ[1]) return JJ;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: ZJ
        } = await Promise.resolve().then((() => cJ(4026)));
        return ZJ(JJ)
      }
      const ZJ = new Blob([JJ]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(ZJ).arrayBuffer())
    }

    function xJ(JJ, ZJ, eJ, sJ) {
      Promise.resolve().then((() => cJ(42728))).then((cJ => {
        let {
          reportDataLoadFailure: nJ
        } = cJ;
        nJ(JJ, ZJ, eJ, sJ)
      }), (ZJ => {
        console.warn(`${nJ} ${JJ} didn't load, and the report couldn't be sent`, eJ.error, ZJ)
      }))
    }
    const FJ = [3e4, 12e4, 3e5];
    class iJ {
      constructor(JJ) {
        this.deps = JJ, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((JJ => {
          this.resolveSet = JJ
        }))
      }
      provide(JJ) {
        return this.loading ??= this.load(JJ), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(JJ) {
        const ZJ = WJ(JJ),
          cJ = await async function(JJ, ZJ) {
            let cJ;
            try {
              cJ = await JJ()
            } catch (eJ) {
              return {
                stage: "fetch",
                error: eJ
              }
            }
            try {
              return ZJ(cJ) ? null : {
                stage: "decode",
                error: null
              }
            } catch (eJ) {
              return {
                stage: "decode",
                error: eJ
              }
            }
          }((() => this.deps.fetch()), (ZJ => {
            const cJ = JJ.OeJ(ZJ);
            return cJ && this.resolveSet(ZJ), cJ
          }));
        if (null !== cJ) {
          if ("fetch" === cJ.stage) {
            this.loading = null;
            const ZJ = FJ[this.retries++];
            void 0 !== ZJ && this.deps.later((() => {
              this.provide(JJ)
            }), ZJ)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(cJ, ZJ))
        }
      }
    }
    let hJ = null;

    function SJ() {
      return hJ ??= new iJ({
        fetch: async () => PJ(await (0, eJ.G)(RJ(), {
          priority: "low"
        })),
        onFailed: (JJ, ZJ) => {
          xJ("builtInAnimations", RJ(), JJ, ZJ)
        },
        later: (JJ, ZJ) => {
          setTimeout(JJ, ZJ)
        }
      }), hJ
    }

    function RJ() {
      return cJ(45440)
    }
    var CJ = cJ(2407),
      tJ = cJ(1215),
      gJ = cJ(360),
      pJ = cJ(351),
      qJ = cJ(676),
      jJ = cJ(5680),
      IJ = cJ(42664),
      wJ = cJ(42698),
      LJ = cJ(42917),
      AJ = (cJ(42707), cJ(37642)),
      bJ = cJ(42792),
      EJ = cJ(42801),
      HJ = cJ(42810),
      aJ = cJ(42682),
      vJ = cJ(42939),
      zJ = cJ(42944),
      QJ = cJ(42715),
      VJ = cJ(42838),
      GJ = cJ(42858),
      kJ = cJ(42835),
      dJ = cJ(42870),
      MJ = cJ(42932),
      YJ = cJ(37656),
      uJ = cJ(37587),
      OJ = cJ(2404),
      KJ = cJ(37647);
    const lJ = "[bloxd-previews]",
      NJ = 0,
      yJ = 1,
      DJ = 2,
      BJ = 3,
      rJ = 1,
      mJ = 2,
      fJ = 3,
      XJ = 0,
      UJ = 1,
      TJ = 2;

    function oJ(JJ) {
      const ZJ = JJ,
        cJ = (0, IJ.P)(JJ),
        eJ = (0, IJ.m)(JJ);
      return null !== cJ && null !== eJ && "function" === typeof ZJ.KeJ && "function" === typeof ZJ.leJ && "function" === typeof ZJ.NeJ && "function" === typeof ZJ.Rk ? ZJ : null
    }

    function JZ() {
      return cJ(45442)
    }
    async function ZZ(JJ, ZJ, eJ) {
      var sJ;
      let nJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === JJ && (0, QJ.u)();
      const PJ = await (0, QJ.F)();
      if (null === PJ || (0, IJ.q)(PJ) || (0, QJ.d)()) return;
      const xJ = "webgpu" === PJ.backend;
      if (!xJ && "lost" !== JJ) return;
      const FJ = xJ && (0, pJ.s)(PJ.adapter, null !== eJ && void 0 !== eJ ? eJ : null, "lost" === JJ, nJ),
        iJ = null !== (sJ = "lost" === JJ ? (0, wJ.n)((0, CJ.P)() ? (0, IJ.P)((0, CJ.D)()) : null) : void 0) && void 0 !== sJ ? sJ : ZJ,
        hJ = xJ ? (0, IJ.bb)(JJ, void 0, (0, wJ.e)(iJ)) : (0, qJ.n)() ? null : qJ.e;
      if (null === hJ) {
        (0, QJ.n)();
        try {
          await async function(JJ, ZJ, eJ, sJ, nJ) {
            let {
              restoreLost: PJ,
              adapterRemembered: xJ
            } = nJ;
            const FJ = (0, CJ.P)(),
              {
                flushCrashReports: iJ,
                reportRenderReload: hJ
              } = await Promise.resolve().then((() => cJ(42728)));
            hJ(JJ.backend, sJ, WJ(FJ ? (0, CJ.D)() : null), {
              from: "home",
              cause: ZJ,
              restoreLost: PJ,
              adapterRemembered: xJ,
              ...cZ(JJ, ZJ, eJ)
            }), await iJ(GJ.d)
          }(PJ, JJ, iJ, null !== eJ && void 0 !== eJ ? eJ : "start_failed" === JJ ? 0 : 1, {
            restoreLost: nJ,
            adapterRemembered: FJ
          })
        } catch (RJ) {
          console.warn(`${lJ} ${PJ.backend} failed at home (${JJ}), and its report couldn't be sent`, RJ)
        }(0, GJ.k)()
      } else {
        var SJ;
        const ZJ = cZ(PJ, JJ, iJ),
          eJ = `${xJ?"WebGPU":"WebGL"} failed at home (${JJ}${void 0===ZJ.error?"":`: ${ZJ.error instanceof Error?ZJ.error.message:(0,uJ.k)(ZJ.error)}`}) and ${hJ}`;
        console.warn(`${lJ} ${eJ}: the previews stop`, null !== (SJ = ZJ.error) && void 0 !== SJ ? SJ : ""), (0, QJ.q)({
          why: eJ,
          webgpu: xJ
        });
        try {
          const {
            countRenderLost: eJ
          } = await Promise.resolve().then((() => cJ(42728)));
          eJ(JJ, ZJ.error, ZJ.context)
        } catch (tJ) {
          console.warn(`${lJ} ${PJ.backend} failed at home (${JJ}), and its count couldn't be sent`, tJ)
        }
      }
    }

    function cZ(JJ, ZJ, cJ) {
      let {
        adapter: eJ
      } = JJ;
      return {
        error: cJ,
        context: {
          adapter: eJ,
          boundAtMs: "start_failed" === ZJ ? null : (0, QJ.C)(),
          indirectHangs: (0, QJ.w)(),
          restoresSkipped: (0, QJ.E)()
        }
      }
    }
    async function eZ(JJ) {
      if (!(0, CJ.P)()) {
        await (null === JJ || void 0 === JJ ? void 0 : JJ("renderer pick", {
          longStep: !0
        }));
        const ZJ = await (0, QJ.F)();
        if (null === ZJ || (0, IJ.q)(ZJ)) return null;
        const cJ = await ZJ.load();
        if (await (null === JJ || void 0 === JJ ? void 0 : JJ("renderer instantiation", {
            longStep: !0
          })), await (0, VJ.d)(cJ), !(0, CJ.P)()) return null
      }
      return oJ((0, CJ.D)())
    }
    class sZ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.page = JJ, this.host = ZJ, this.id = cJ, this.canvas = eJ, this.size = sJ, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const WJ = {
            ...nJ.images,
            glbUrl: JJ => {
              var ZJ;
              return null !== (ZJ = this.models.drawnUrl(JJ)) && void 0 !== ZJ ? ZJ : nJ.images.glbUrl(JJ)
            }
          },
          PJ = ZJ => JJ.modelFile(ZJ);
        this.images = new LJ.e(WJ, (JJ => {
          console.warn(`${lJ} image ${JJ.key.kind}:${JJ.key.index}:${JJ.key.word} failed`, JJ.error)
        }), {
          fetchFile: PJ,
          fetchImage: ZJ => JJ.imageFile(ZJ)
        }), JJ.startModels(), this.models = new bJ.j(nJ.files, ((ZJ, cJ) => JJ.buildModel(ZJ, cJ)), (JJ => {
          console.warn(`${lJ} model file ${JJ.file} (${JJ.url}) failed`, JJ.error)
        }), {
          fetchFile: PJ,
          onWritten: (JJ, ZJ) => {
            this.images.glbWritten(JJ, ZJ)
          },
          onTaken: (JJ, ZJ) => {
            this.images.glbTaken(JJ, ZJ)
          }
        }), this.write = (JJ, ZJ, cJ) => {
          if (this.closed) return !0;
          if (JJ === bJ.c) {
            const JJ = new DataView(cJ.buffer, cJ.byteOffset, HJ.e),
              eJ = JJ.getUint32(0, !0),
              sJ = JJ.getUint32(HJ.i, !0),
              nJ = this.page.hostCall(TJ, (() => this.host.yeJ(this.id, eJ, ZJ, cJ.subarray(HJ.e))));
            return this.outcomes.push([sJ, nJ]), !0
          }
          return JJ === LJ.c && (this.page.hostCall(void 0, (() => {
            this.host.DeJ(this.id, cJ)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(JJ, ZJ, cJ) {
        if (this.closed) return;
        const [eJ, sJ] = (0, KJ.d)(JJ, ZJ, this.page.dpr(), cJ);
        eJ === this.size[0] && sJ === this.size[1] || (this.size = [eJ, sJ], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, eJ, sJ)
        })))
      }
      setMob(JJ, ZJ, cJ, eJ) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.BeJ(this.id, JJ, ZJ, cJ, eJ))))
      }
      setPet(JJ, ZJ, cJ, eJ) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.reJ(this.id, JJ, ZJ, cJ, eJ))))
      }
      setPlayer(JJ, ZJ, cJ) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.meJ(this.id, JJ, ZJ, cJ))))
      }
      setCompanions(JJ) {
        var ZJ;
        let {
          pet: cJ,
          aura: eJ
        } = JJ;
        if (this.closed) return;
        const sJ = null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.model) && void 0 !== ZJ ? ZJ : -1,
          nJ = new Float64Array(cJ ? [cJ.scale, ...cJ.offset, cJ.yawOffset, cJ.bobAmplitude, cJ.bobHz] : []),
          WJ = new Float64Array(eJ ? [...eJ.offset, ...eJ.half] : []);
        this.page.hostCall(void 0, (() => {
          var JJ, ZJ;
          this.host.feJ(this.id, sJ, nJ, null !== (JJ = null === cJ || void 0 === cJ ? void 0 : cJ.flyClip) && void 0 !== JJ ? JJ : "", null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.opts) && void 0 !== ZJ ? ZJ : "", WJ)
        }))
      }
      setNametag(JJ, ZJ, cJ) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.XeJ(this.id, JJ, ZJ, cJ)
        }))
      }
      setFigure(JJ, ZJ, cJ, eJ) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.UeJ(this.id, JJ, ZJ, cJ, eJ))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const JJ = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === JJ || JJ.length < 3 ? null : {
          alpha: JJ[0],
          beta: JJ[1],
          radius: JJ[2]
        }
      }
      setOrbit(JJ) {
        let {
          alpha: ZJ,
          beta: cJ,
          radius: eJ
        } = JJ;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.TeJ(this.id, ZJ, cJ, eJ)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((JJ => {
          this.settled.push(JJ)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, vJ.e)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [JJ, ZJ] of this.outcomes) {
          const cJ = ZJ === XJ ? [] : [ZJ === UJ ? JJ : (JJ | bJ.f) >>> 0];
          this.models.taken(JJ, cJ)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(JJ) {
        let ZJ = !1;
        if (JJ) {
          const JJ = this.host.oeJ(this.id);
          for (const ZJ of JJ) this.models.request(ZJ);
          const cJ = this.host.JsJ(this.id);
          cJ.length > 0 && this.images.onEvent(cJ), ZJ = JJ.length > 0 || cJ.length > 0
        }
        const cJ = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          eJ = ZJ || cJ > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = eJ ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(JJ) {
        this.page.hostCall(void 0, (() => {
          const ZJ = this.host.close(this.id);
          ZJ.length > 0 && this.images.onEvent(ZJ), this.page.isTrapped || JJ.NeJ(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const JJ = this.settled;
        this.settled = [];
        for (const ZJ of JJ) ZJ()
      }
    }
    class nZ {
      constructor(JJ) {
        this.deps = JJ, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: JJ => {
            this.modelsFailed(JJ)
          },
          onWorkerLost: JJ => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${lJ} a model worker was lost: ${JJ}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.QC = {
          setShaderPack: (JJ, ZJ, cJ, eJ, sJ) => (this.shaderPackArgs = [JJ, ZJ, cJ, eJ, sJ], this.handOverShaderPack(), !0)
        }, this.frame = JJ => {
          this.frameId = null;
          const ZJ = this.host;
          if (null !== ZJ && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(JJ)) try {
              this.drawFrame(ZJ, JJ)
            } catch (cJ) {
              if (!this.stopIfTrapped(cJ) && (this.stop(), (0, IJ.t)(cJ))) return void this.deps.onRenderFailed("frames_refused", cJ);
              console.warn(`${lJ} the previews stopped: their frame threw`, cJ)
            } else this.startFrames()
        }, JJ.pack.onChange((() => {
          this.packChanged()
        })), JJ.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const JJ of this.previews.values()) JJ.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.host) || void 0 === ZJ ? void 0 : ZJ.attached()) && void 0 !== JJ && JJ
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((JJ, ZJ) => JJ + ZJ), 0) / this.costs.length
      }
      async bindSession(JJ, ZJ, cJ) {
        const eJ = this.binding,
          sJ = this.sessionEnds;
        try {
          const nJ = this.hostOf(JJ);
          if (!nJ.ZsJ()) {
            const ZJ = (0, dJ.f)().sampleCount,
              WJ = await cJ(ZJ);
            if (this.sessionEnds !== sJ) return this.keepRendererOfEndedSession(JJ, nJ, WJ, ZJ, eJ), ZJ;
            if (!nJ.csJ(WJ)) throw new Error("the page has a renderer already");
            (0, QJ.r)(performance.now()), this.samples = ZJ, (0, MJ.i)((0, IJ.m)(JJ))
          }
          if (!nJ.attach(ZJ)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === eJ && this.endBinding()
        }
      }
      keepRendererOfEndedSession(JJ, ZJ, cJ, eJ, sJ) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== sJ) try {
          cJ.free()
        } catch (nJ) {
          console.warn(`${lJ} an ended session's renderer didn't free`, nJ)
        } else ZJ.csJ(cJ) && ((0, QJ.r)(performance.now()), this.samples = eJ, (0, MJ.i)(this.registryOf(JJ)))
      }
      async beginSession() {
        var JJ;
        let ZJ = () => {};
        const cJ = new Promise((JJ => {
          ZJ = JJ
        }));
        this.binding = {
          done: cJ,
          release: ZJ
        }, await (null === (JJ = this.opening) || void 0 === JJ ? void 0 : JJ.catch((() => null)));
        const eJ = this.pageCanvas;
        return this.pageCanvas = null, eJ
      }
      endSession(JJ) {
        var ZJ, cJ;
        if (this.sessionEnds++, this.lastEndReturned = JJ, this.endBinding(), JJ) {
          try {
            var eJ;
            null === (eJ = this.host) || void 0 === eJ || eJ.detach()
          } catch (sJ) {
            return void console.warn(`${lJ} the session's core kept the page's renderer`, sJ)
          }!0 === (null === (ZJ = this.host) || void 0 === ZJ ? void 0 : ZJ.attached()) && console.warn(`${lJ} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (cJ = this.host) || void 0 === cJ ? void 0 : cJ.ZsJ()) && (0, MJ.i)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var JJ;
        null === (JJ = this.binding) || void 0 === JJ || JJ.release(), this.binding = null
      }
      async openPreview(JJ, ZJ, cJ, eJ) {
        const sJ = await this.renderingHost(),
          nJ = this.module;
        if (null === sJ || null === nJ) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(sJ), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(nJ)
        }));
        const WJ = this.nextId++,
          PJ = this.deps.createCanvas(),
          [xJ, FJ] = (0, KJ.d)(ZJ, cJ, this.deps.dpr(), eJ);
        PJ.width = xJ, PJ.height = FJ;
        if (!this.guarded((() => (nJ.leJ(WJ, PJ), sJ.open(WJ, xJ, FJ, JJ))))) throw this.hostCall(void 0, (() => {
          nJ.NeJ(WJ)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const iJ = new sZ(this, sJ, WJ, PJ, [xJ, FJ], this.deps);
        return this.previews.set(WJ, iJ), this.startFrames(), iJ
      }
      prefetch(JJ) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(JJ) : Promise.resolve(this.module)).then((async ZJ => {
          null !== ZJ && (await (null === JJ || void 0 === JJ ? void 0 : JJ("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(JJ) {
        return this.prefetchedOr(JJ, this.deps.fetchModel)
      }
      imageFile(JJ) {
        return this.prefetchedOr(JJ, eJ.G)
      }
      prefetchedOr(JJ, ZJ) {
        const cJ = this.prefetchedFiles.get(JJ);
        return void 0 === cJ ? ZJ(JJ) : cJ.catch((() => ZJ(JJ)))
      }
      async prefetchPlayerFiles() {
        const JJ = this.deps.playerFile().then((JJ => this.deps.files.url(JJ))),
          ZJ = await Promise.all([JJ, this.deps.images.lifeformAtlasUrl(vJ.c)]).catch((() => null));
        if (null === ZJ) return;
        const [cJ, eJ] = ZJ, sJ = (JJ, ZJ) => {
          if (null === JJ) return;
          const cJ = ZJ(JJ);
          this.prefetchedFiles.set(JJ, cJ), cJ.catch((() => {
            this.prefetchedFiles.delete(JJ)
          }))
        };
        sJ(cJ, (JJ => this.modelFile(JJ))), sJ(eJ, (JJ => this.imageFile(JJ)))
      }
      loadModule(JJ) {
        return this.moduleLoad ??= this.deps.loadModule(JJ).then((JJ => (null === JJ && (this.moduleLoad = null), JJ)), (JJ => {
          throw this.moduleLoad = null, JJ
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((JJ => {
          throw this.animationTable = null, JJ
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((JJ => (this.modelsFailed(JJ), () => new Promise((() => {})))))
      }
      buildModel(JJ, ZJ) {
        return this.startModels(), this.models.then((cJ => cJ(JJ, ZJ))).then((JJ => this.unavailable ? new Promise((() => {})) : JJ))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(JJ) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${lJ} the model workers didn't start: models won't draw in the previews`, JJ))
      }
      called(JJ) {
        return 0 !== JJ && this.logError(JJ, 0), JJ
      }
      closePreview(JJ) {
        this.previews.delete(JJ.id), null !== this.module && JJ.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(JJ) {
        if (null !== this.module && this.module !== JJ) throw new Error("a second renderer module on one page");
        return this.module = JJ, null === this.host && (this.host = this.guarded((() => new JJ.KeJ)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: JJ
        } = this;
        null !== JJ && this.outsideCall("the game's start or end", (() => {
          JJ.esJ(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: JJ,
          shaderPackArgs: ZJ
        } = this;
        null !== JJ && null !== ZJ && this.outsideCall("the shader pack's hand-over", (() => {
          JJ.ueJ(...ZJ) || console.warn(`${lJ} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(JJ, ZJ) {
        try {
          this.hostCall(void 0, ZJ)
        } catch (cJ) {
          this.stop(), console.warn(`${lJ} the previews stopped: ${JJ} threw`, cJ)
        }
      }
      async loadAnimations(JJ) {
        const ZJ = WJ(null),
          cJ = this.module;
        try {
          ZJ.wasm = null === cJ ? ZJ.wasm : this.hostCall(ZJ.wasm, (() => cJ.SS()))
        } catch {}
        let eJ, sJ;
        try {
          eJ = await this.fetchAnimationTable()
        } catch (nJ) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: nJ
          }, ZJ)
        }
        if (!this.settleIfTrapped()) {
          try {
            sJ = JJ.ssJ(eJ)
          } catch (nJ) {
            if (this.stopIfTrapped(nJ)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: nJ
            }, ZJ)
          }
          sJ || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, ZJ)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const JJ = this.host;
        return null !== JJ && this.guarded((() => JJ.ZsJ())) ? JJ : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var JJ;
        const ZJ = null !== (JJ = this.module) && void 0 !== JJ ? JJ : await this.loadModule();
        if (null === ZJ) return null;
        const cJ = this.hostOf(ZJ),
          eJ = () => this.guarded((() => cJ.ZsJ()));
        if (eJ()) return cJ;
        if (null !== (0, QJ.z)() || (0, QJ.d)()) return null;
        const sJ = this.deps.createCanvas();
        sJ.width = 1, sJ.height = 1;
        const nJ = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const WJ = (0, dJ.f)().sampleCount;
        let PJ;
        try {
          PJ = await (0, IJ.x)(ZJ, "previewRenderer", sJ, WJ, YJ.i, nJ)
        } catch (xJ) {
          throw xJ instanceof aJ.d ? this.stopForTrap(xJ) : (0, IJ.w)(xJ) && await this.deps.onRenderFailed("start_failed", xJ), xJ
        }
        return this.guarded((() => cJ.csJ(PJ))) ? ((0, QJ.r)(performance.now()), this.samples = WJ, this.pageCanvas = sJ, (0, MJ.i)(this.registryOf(ZJ)), cJ) : eJ() ? cJ : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(JJ, ZJ) {
        for (const WJ of this.previews.values()) WJ.feed();
        if (this.stopped) return;
        this.module.Rk(this.deps.heldLow());
        const cJ = this.deps.now(),
          eJ = JJ.frame(ZJ);
        this.costs.push(this.deps.now() - cJ), this.costs.length > 120 && this.costs.shift();
        const sJ = 0 !== (256 & eJ),
          nJ = 255 & eJ;
        for (const WJ of this.previews.values()) {
          if (this.stopped) return;
          WJ.collect(sJ)
        }
        if (!this.stopped) {
          if (0 !== (512 & eJ) && this.deps.onDrew(), sJ) {
            const ZJ = JJ.nsJ();
            for (let JJ = 0; JJ + 1 < ZJ.length; JJ += 2) ZJ[JJ] === jJ.G.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(ZJ[JJ], ZJ[JJ + 1])
          }
          if (nJ !== rJ) {
            if (nJ === mJ) return this.stop(), void this.deps.onFatal(JJ.xsJ(), JJ.FsJ());
            if (nJ === fJ) return this.stop(), void console.warn(`${lJ} the previews stopped: the page's renderer went with its session`);
            (0, gJ.d)(ZJ), this.startFrames()
          } else {
            const ZJ = JJ.WsJ();
            this.stop();
            const cJ = ZJ[2] === jJ.ad.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(cJ, void 0, ZJ[1], ZJ[2] === jJ.ad.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, QJ.d)() && null === (0, QJ.z)()
      }
      get isTrapped() {
        return null !== this.module && ((0, aJ.g)(this.module) || "failed" === (0, CJ.z)())
      }
      hostCall(JJ, ZJ) {
        if (this.settleIfTrapped()) return JJ;
        try {
          return ZJ()
        } catch (cJ) {
          if (this.stopIfTrapped(cJ)) return JJ;
          throw cJ
        }
      }
      guarded(JJ) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return JJ()
        } catch (ZJ) {
          throw this.stopIfTrapped(ZJ), ZJ
        }
      }
      registryOf(JJ) {
        return {
          isJ: (ZJ, cJ) => {
            this.hostCall(void 0, (() => {
              JJ.isJ(ZJ, cJ)
            }))
          },
          hsJ: ZJ => {
            this.hostCall(void 0, (() => {
              JJ.hsJ(ZJ)
            }))
          },
          ...void 0 === JJ.SsJ ? {} : {
            SsJ: (ZJ, cJ) => {
              this.hostCall(void 0, (() => {
                var eJ;
                null === (eJ = JJ.SsJ) || void 0 === eJ || eJ.call(JJ, ZJ, cJ)
              }))
            }
          },
          ...void 0 === JJ.RsJ ? {} : {
            RsJ: ZJ => {
              this.hostCall(void 0, (() => {
                var cJ;
                null === (cJ = JJ.RsJ) || void 0 === cJ || cJ.call(JJ, ZJ)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, MJ.i)(null)), !0)
      }
      stopIfTrapped(JJ) {
        return !(null === this.module || !(0, aJ.i)(this.module, JJ)) && (this.stopForTrap(JJ), !0)
      }
      stopForTrap(JJ) {
        this.stop(), (0, MJ.i)(null), (0, OJ.g)("previews", JJ)
      }
      stop() {
        this.stopped = !0;
        for (const JJ of this.previews.values()) JJ.abandon()
      }
      logError(JJ, ZJ) {
        const cJ = `${JJ}:${ZJ}`;
        this.loggedErrors.has(cJ) || (this.loggedErrors.add(cJ), console.warn(`${lJ} error ${JJ} (detail ${ZJ})`))
      }
    }
    let WZ = null;

    function PZ() {
      return WZ ??= new nZ(function() {
        const JJ = (0, EJ.n)(tJ.clientSideServerUrls.staticUrl, {
          packUrl: JJ => {
            var ZJ, cJ;
            return null !== (ZJ = null === (cJ = vJ.d.current) || void 0 === cJ ? void 0 : cJ.modelUrl(JJ)) && void 0 !== ZJ ? ZJ : null
          }
        });
        return {
          loadModule: eZ,
          startModels: async JJ => {
            const {
              pageModelPool: ZJ
            } = await cJ.e(51).then((() => cJ(55316))), {
              pool: eJ
            } = ZJ(JJ);
            return (JJ, ZJ) => eJ.build(JJ, ZJ)
          },
          fetchAnimations: async () => PJ(await (0, eJ.G)(JZ())),
          playerFile: async () => (await (0, EJ.l)()).PLAYER_FILE,
          onAnimationsFailed: (JJ, ZJ) => {
            xJ("previewAnimations", JZ(), JJ, ZJ)
          },
          provideBuiltInAnimationPack: JJ => {
            SJ().provide(JJ)
          },
          openExtras: QJ.x,
          files: JJ,
          images: (0, vJ.h)((0, LJ.p)(JJ.url), (() => vJ.d.current)),
          pack: vJ.d,
          game: zJ.b,
          fetchModel: JJ => (0, EJ.f)(JJ),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: JJ => requestAnimationFrame(JJ),
          cancelFrame: JJ => {
            cancelAnimationFrame(JJ)
          },
          onRenderFailed: ZZ,
          onFatal: (JJ, ZJ) => {
            console.error(`${lJ} the previews stopped: renderer error ${JJ} (detail ${ZJ})`)
          },
          onDeviceLost: () => {
            (0, QJ.y)() === kJ.b.webgpu && ((0, wJ.h)((0, CJ.P)() ? (0, IJ.P)((0, CJ.D)()) : null), pJ.I.lost())
          },
          onDrew: () => {
            pJ.I.drew(), (0, AJ.m)()
          },
          frameDue: AJ.u,
          heldLow: AJ.q
        }
      }()), WZ
    }
    var xZ = cJ(636),
      FZ = cJ(40206),
      iZ = cJ(4588);
    const hZ = {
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
    var SZ = cJ(40772),
      RZ = cJ(40730),
      CZ = cJ(45445);
    class tZ {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(JJ, ZJ) {
        const cJ = void 0 === JJ ? null : (0, RZ.i)(JJ),
          eJ = void 0 === ZJ ? null : (0, RZ.f)(ZJ);
        return cJ === this.pet && eJ === this.aura || (this.pet = cJ, this.aura = eJ, this.companions = {
          pet: cJ && gZ(cJ),
          aura: eJ && pZ(eJ)
        }), this.companions
      }
    }

    function gZ(JJ) {
      var ZJ;
      const cJ = CZ.COSMETIC_MODEL_KEYS.get(JJ.model);
      if (void 0 === cJ) return console.warn(`[bloxd-previews] pet model ${JJ.model} isn't a Player attachment model`), null;
      const {
        scale: eJ,
        followOffset: sJ,
        yawOffset: nJ,
        bobAmplitude: WJ,
        bobHz: PJ,
        clips: xJ
      } = JJ;
      return {
        model: cJ,
        scale: eJ,
        offset: sJ,
        yawOffset: nJ,
        bobAmplitude: WJ,
        bobHz: PJ,
        flyClip: null !== (ZJ = null === xJ || void 0 === xJ ? void 0 : xJ.fly) && void 0 !== ZJ ? ZJ : null
      }
    }

    function pZ(JJ) {
      const {
        opts: ZJ,
        half: cJ
      } = (0, SZ.c)(JJ);
      return {
        opts: JSON.stringify(ZJ),
        offset: JJ.offset,
        half: cJ
      }
    }
    var qZ = cJ(35499),
      jZ = cJ(37758),
      IZ = cJ(43174);
    const wZ = "[bloxd-previews]",
      LZ = new Uint32Array(5);

    function AZ(JJ) {
      return xZ.i.indexOf(JJ)
    }
    const bZ = new WeakSet;

    function EZ(JJ) {
      const ZJ = (0, FZ.f)(JJ),
        cJ = null === ZJ ? -1 : HZ(ZJ);
      return -1 !== cJ ? cJ : (bZ.has(JJ) || (bZ.add(JJ), console.warn(`${wZ} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function HZ(JJ) {
      var ZJ;
      return null !== (ZJ = hZ[JJ]) && void 0 !== ZJ ? ZJ : -1
    }

    function aZ(JJ, ZJ) {
      const {
        canvas: cJ
      } = ZJ;
      cJ.style.width = "100%", cJ.style.height = "100%", cJ.style.display = "block", JJ.appendChild(cJ)
    }

    function vZ(JJ) {
      const ZJ = JJ.getBoundingClientRect();
      return [ZJ.width, ZJ.height]
    }
    class zZ {
      constructor(JJ, ZJ) {
        this.preview = JJ, this.showView = ZJ
      }
      show(JJ) {
        this.showView(this.preview, JJ)
      }
      resize(JJ, ZJ) {
        this.preview.resize(JJ, ZJ)
      }
      close() {
        this.preview.close()
      }
    }
    class QZ {
      constructor(JJ) {
        this.preview = JJ, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new tZ, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, qZ.d)(JJ), this.dev = {
          canvas: () => JJ.canvas,
          captureFrame: ZJ => (0, IZ.b)((() => JJ.isClosed ? null : JJ.canvas), AJ.c, ZJ),
          isolateHead: () => {
            console.warn(`${wZ} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${wZ} isolatePet: noa's character preview only`)
          }
        }, this.apply(), this.ready = JJ.untilSettled().then((() => {
          if (JJ.isStopped) throw new Error(`${wZ} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(JJ, ZJ) {
        this.cosmetics[JJ] = ZJ, this.apply()
      }
      setNametag(JJ) {
        var ZJ;
        if (this.nametag = JJ, null === (ZJ = this.stopRasteringNametag) || void 0 === ZJ || ZJ.call(this), this.stopRasteringNametag = null, null === JJ || void 0 === JJ || !JJ.name) return void this.preview.setNametag("", "null", "null");
        const cJ = () => {
          this.preview.setNametag(JJ.name, JSON.stringify(JJ.nameColour), JSON.stringify(JJ.ranks))
        };
        jZ.i.untilLoadedFor(JJ.name).then((() => {
          this.nametag !== JJ || this.preview.isClosed || (cJ(), this.stopRasteringNametag = (0, jZ.f)(cJ))
        }))
      }
      playEmote(JJ) {
        null === JJ || JJ !== this.emote ? (this.emote = JJ, this.apply()) : this.preview.replay()
      }
      untilDrawn(JJ) {
        return this.preview.untilSettled()
      }
      setOrbit(JJ) {
        let {
          yaw: ZJ,
          pitch: cJ,
          radius: eJ
        } = JJ;
        const sJ = this.preview.orbit;
        null !== sJ && this.preview.setOrbit({
          alpha: ZJ,
          beta: cJ,
          radius: null !== eJ && void 0 !== eJ ? eJ : sJ.radius
        })
      }
      resetCamera() {}
      resize(JJ, ZJ) {
        this.preview.resize(JJ, ZJ)
      }
      close() {
        var JJ;
        null === (JJ = this.stopRasteringNametag) || void 0 === JJ || JJ.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var JJ;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), LZ, null === (JJ = this.emote) ? -1 : HZ(JJ));
        const ZJ = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        ZJ !== this.companions && (this.companions = ZJ, this.preview.setCompanions(ZJ))
      }
    }

    function VZ(JJ, ZJ) {
      let {
        mobType: cJ,
        variation: eJ,
        animation: sJ
      } = ZJ;
      JJ.setMob(AZ(cJ), null !== eJ && void 0 !== eJ ? eJ : "", 1, EZ(sJ))
    }

    function GZ(JJ, ZJ) {
      let {
        mobType: cJ,
        variation: eJ,
        metaInfo: sJ,
        tamed: nJ
      } = ZJ;
      JJ.setPet(AZ(cJ), eJ, sJ, nJ)
    }
    const kZ = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class dZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, JJ(cJ.width, eJ[1], eJ).then((JJ => {
          if (this.closed) return void JJ.close();
          const {
            style: cJ
          } = JJ.canvas;
          cJ.position = "absolute", cJ.top = "0", cJ.visibility = "hidden", aZ(ZJ, JJ), this.preview = JJ, this.apply()
        })).catch((JJ => {
          console.error(`${wZ} couldn't open a lineup figure`, JJ)
        }))
      }
      update(JJ, ZJ, cJ, eJ, sJ) {
        this.figure = JJ, this.shown = ZJ, this.order = cJ, this.span = eJ, this.lineup = sJ, this.apply()
      }
      close() {
        var JJ;
        this.closed = !0, null === (JJ = this.preview) || void 0 === JJ || JJ.close(), this.preview = null
      }
      apply() {
        var JJ;
        const {
          preview: ZJ,
          figure: cJ,
          lineup: eJ
        } = this;
        if (null === ZJ || null === cJ) return;
        if (this.given !== cJ) {
          var sJ;
          this.given = cJ, this.loaded = !1;
          const JJ = null === cJ.WE ? 0 : null !== (sJ = (0, iZ.d)(cJ.WE)) && void 0 !== sJ ? sJ : 0;
          ZJ.setFigure(function(JJ) {
            return JSON.stringify(Object.fromEntries(JJ.cosmetics))
          }(cJ), JJ, EZ(cJ.animation), cJ.size), ZJ.untilSettled().then((() => {
            this.given === cJ && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: nJ,
          width: WJ
        } = this.span;
        ZJ.resize(WJ, eJ[1], eJ);
        const {
          style: PJ
        } = ZJ.canvas;
        PJ.top = -(null !== (JJ = cJ.lift) && void 0 !== JJ ? JJ : 0) * eJ[1] + "px", PJ.left = `${nJ}px`, PJ.width = `${WJ}px`, PJ.zIndex = this.order, PJ.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class MZ {
      constructor(JJ, ZJ) {
        this.open = ZJ, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = vZ(JJ), this.layer = document.createElement("div");
        const {
          style: cJ
        } = this.layer;
        cJ.position = "relative", cJ.isolation = "isolate", cJ.overflow = "hidden", cJ.width = "100%", cJ.height = "100%", cJ.pointerEvents = "none", JJ.appendChild(this.layer)
      }
      show(JJ) {
        this.view = JJ, this.place()
      }
      resize(JJ, ZJ) {
        this.size = [JJ, ZJ], this.place()
      }
      close() {
        for (const JJ of this.figures) JJ.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: JJ,
          shown: ZJ
        } = this.view;
        for (const eJ of this.figures.splice(JJ.length)) eJ.close();
        const {
          size: cJ
        } = this;
        JJ.forEach(((eJ, sJ) => {
          var nJ;
          const WJ = function(JJ, ZJ, cJ, eJ) {
            let [sJ, nJ] = eJ;
            const WJ = (JJ + .5) * sJ / ZJ,
              PJ = Math.min(Math.max(sJ / ZJ, 2 * cJ * nJ), 2 * Math.max(WJ, sJ - WJ));
            return {
              left: WJ - PJ / 2,
              width: PJ
            }
          }(sJ, JJ.length, function(JJ) {
            let {
              animation: ZJ,
              size: cJ
            } = JJ;
            const {
              aimed: eJ,
              ready: sJ
            } = kZ;
            return (EZ(ZJ) === hZ.gunAimed ? eJ : sJ) * cJ
          }(eJ), cJ);
          this.figures[sJ] ??= new dZ(this.open, this.layer, WJ, cJ), this.figures[sJ].update(eJ, null !== (nJ = ZJ[sJ]) && void 0 !== nJ && nJ, function(JJ, ZJ) {
            return String(Math.round(1e3 * JJ) + ZJ)
          }(eJ.size, sJ), WJ, cJ)
        }))
      }
    }
    const YZ = {
      player: yJ,
      store: DJ,
      showcase: BJ
    };
    class uZ {
      constructor(JJ) {
        this.page = JJ
      }
      async openMob(JJ) {
        return new zZ(await this.open(JJ, NJ), VZ)
      }
      async openPet(JJ) {
        return new zZ(await this.open(JJ, NJ), GZ)
      }
      openMobLineup(JJ) {
        return new MZ(JJ, ((JJ, ZJ, cJ) => this.page.openPreview(NJ, JJ, ZJ, cJ)))
      }
      async openCharacter(JJ, ZJ) {
        return new QZ(await this.open(JJ, YZ[ZJ]))
      }
      async open(JJ, ZJ) {
        const [cJ, eJ] = vZ(JJ), sJ = await this.page.openPreview(ZJ, cJ, eJ);
        return aZ(JJ, sJ), sJ
      }
    }
  },
  45440: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/builtInAnimations.anim.1876a593a8239b631bf1.gz"
  },
  45442: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/previewAnimations.dat.a9c06de838594e8096c6.gz"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);