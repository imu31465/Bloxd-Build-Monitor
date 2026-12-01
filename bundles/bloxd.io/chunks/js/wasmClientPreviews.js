export const id = 76;
export const ids = [76];
export const modules = {
  41526: (rr, Lr, tr) => {
    function pr(rr) {
      return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
    }

    function sr(rr) {
      const Lr = rr.particles;
      return {
        opts: {
          texture: Lr.texture,
          Ky: Lr.Ky,
          minLifeTime: Lr.minLifeTime,
          maxLifeTime: Lr.maxLifeTime,
          minSize: Lr.minSize,
          maxSize: Lr.maxSize,
          minEmitPower: Lr.minEmitPower,
          maxEmitPower: Lr.maxEmitPower,
          emitRate: Lr.emitRate,
          gravity: pr(Lr.gravity),
          dir1: pr(Lr.dir1),
          dir2: pr(Lr.dir2),
          colorGradients: Lr.colorGradients,
          blendMode: Lr.blendMode
        },
        half: [Lr.width / 2, Lr.height / 2, Lr.depth / 2]
      }
    }
    tr.d(Lr, {
      d: () => sr
    })
  },
  41480: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      f: () => Sr,
      h: () => kr,
      j: () => Cr
    });
    var pr = tr(205);
    const sr = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Kr = "PetRoot";
    let Cr = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      br = sr;
    new Map, new Map;

    function kr(rr) {
      var Lr;
      return null !== (Lr = (0, pr.c)(Cr, rr)) && void 0 !== Lr ? Lr : null
    }

    function Sr(rr) {
      var Lr;
      return null !== (Lr = (0, pr.c)(br, rr)) && void 0 !== Lr ? Lr : null
    }
  },
  40987: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => Kr
    });
    const pr = new WeakMap;

    function sr(rr, Lr) {
      return pr.set(rr, Lr), rr
    }

    function Kr(rr) {
      var Lr;
      return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
    }
  },
  43785: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      return new Promise((pr => {
        const sr = setTimeout((() => {
            Kr(), pr(null)
          }), tr),
          Kr = Lr((() => {
            clearTimeout(sr);
            const Lr = rr();
            pr(null === Lr ? null : function(rr) {
              if (0 === rr.width || 0 === rr.height) return null;
              const Lr = document.createElement("canvas");
              Lr.width = rr.width, Lr.height = rr.height;
              const tr = Lr.getContext("2d");
              return tr ? (tr.drawImage(rr, 0, 0), Lr) : null
            }(Lr))
          }))
      }))
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  38127: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      g: () => Kr
    });
    const pr = 4e5,
      sr = 2;

    function Kr(rr, Lr, tr) {
      let [Kr, Cr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Lr], br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pr, kr = Math.min(Number.isFinite(tr) && tr > 0 ? tr : 1, sr);
      const Sr = Math.max(0, Kr, rr) * Math.max(0, Cr, Lr) * kr * kr;
      return Sr > br && (kr *= Math.sqrt(br / Sr)), [Math.max(1, Math.floor(Math.max(0, rr) * kr)), Math.max(1, Math.floor(Math.max(0, Lr) * kr))]
    }
  },
  35995: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      f: () => Nr,
      i: () => Rr
    });
    const pr = .01,
      sr = .08,
      Kr = .01,
      Cr = 5,
      br = 100,
      kr = 40,
      Sr = 800;

    function Rr(rr, Lr, tr) {
      return {
        ...rr,
        alpha: rr.alpha - Lr * pr,
        beta: Math.min(Math.PI - Kr, Math.max(Kr, rr.beta - tr * pr))
      }
    }

    function Nr(rr) {
      const {
        canvas: Lr
      } = rr;
      let tr = null;
      const pr = rr => {
          var pr;
          tr = {
            pointer: rr.pointerId,
            x: rr.clientX,
            y: rr.clientY
          }, null === (pr = Lr.setPointerCapture) || void 0 === pr || pr.call(Lr, rr.pointerId)
        },
        Kr = Lr => {
          var pr;
          const sr = rr.orbit;
          if ((null === (pr = tr) || void 0 === pr ? void 0 : pr.pointer) !== Lr.pointerId || null === sr) return;
          const Kr = Lr.clientX - tr.x,
            Cr = Lr.clientY - tr.y;
          tr = {
            ...tr,
            x: Lr.clientX,
            y: Lr.clientY
          }, rr.setOrbit({
            ...Rr(sr, Kr, Cr),
            radius: sr.radius
          })
        },
        Nr = rr => {
          var Lr;
          (null === (Lr = tr) || void 0 === Lr ? void 0 : Lr.pointer) === rr.pointerId && (tr = null)
        },
        yr = Lr => {
          const tr = rr.orbit;
          if (null === tr) return;
          Lr.preventDefault();
          const pr = Lr.deltaY * (Lr.deltaMode === WheelEvent.DOM_DELTA_LINE ? kr : Lr.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Sr : 1),
            Kr = Math.min(br, Math.max(Cr, tr.radius + pr * sr));
          rr.setOrbit({
            ...tr,
            radius: Kr
          })
        };
      return Lr.style.touchAction = "none", Lr.addEventListener("pointerdown", pr), Lr.addEventListener("pointermove", Kr), Lr.addEventListener("pointerup", Nr), Lr.addEventListener("pointercancel", Nr), Lr.addEventListener("wheel", yr, {
        passive: !1
      }), () => {
        Lr.removeEventListener("pointerdown", pr), Lr.removeEventListener("pointermove", Kr), Lr.removeEventListener("pointerup", Nr), Lr.removeEventListener("pointercancel", Nr), Lr.removeEventListener("wheel", yr)
      }
    }
  },
  54585: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      WasmPreviewHost: () => PL,
      pageBuiltInAnimationPack: () => yr,
      pagePreviews: () => bL,
      previewModule: () => Ur
    });
    var pr = tr(2627),
      sr = tr(677);
    const Kr = "[bloxd-wasm-client]";

    function Cr(rr) {
      const Lr = {
        wasm: "unknown",
        client: String(sr.c)
      };
      try {
        var tr;
        Lr.wasm = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.ty()) && void 0 !== tr ? tr : Lr.wasm
      } catch {}
      return Lr
    }
    async function br(rr) {
      if (rr.length < 2 || 31 !== rr[0] || 139 !== rr[1]) return rr;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Lr
        } = await Promise.resolve().then((() => tr(4233)));
        return Lr(rr)
      }
      const Lr = new Blob([rr]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Lr).arrayBuffer())
    }

    function kr(rr, Lr, pr, sr) {
      Promise.resolve().then((() => tr(38343))).then((tr => {
        let {
          reportDataLoadFailure: Kr
        } = tr;
        Kr(rr, Lr, pr, sr)
      }), (Lr => {
        console.warn(`${Kr} ${rr} didn't load, and the report couldn't be sent`, pr.error, Lr)
      }))
    }
    const Sr = [3e4, 12e4, 3e5];
    class Rr {
      constructor(rr) {
        this.deps = rr, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((rr => {
          this.resolveSet = rr
        }))
      }
      provide(rr) {
        return this.loading ??= this.load(rr), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(rr) {
        const Lr = Cr(rr),
          tr = await async function(rr, Lr) {
            let tr;
            try {
              tr = await rr()
            } catch (pr) {
              return {
                stage: "fetch",
                error: pr
              }
            }
            try {
              return Lr(tr) ? null : {
                stage: "decode",
                error: null
              }
            } catch (pr) {
              return {
                stage: "decode",
                error: pr
              }
            }
          }((() => this.deps.fetch()), (Lr => {
            const tr = rr.bCr(Lr);
            return tr && this.resolveSet(Lr), tr
          }));
        if (null !== tr) {
          if ("fetch" === tr.stage) {
            this.loading = null;
            const Lr = Sr[this.retries++];
            void 0 !== Lr && this.deps.later((() => {
              this.provide(rr)
            }), Lr)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(tr, Lr))
        }
      }
    }
    let Nr = null;

    function yr() {
      return Nr ??= new Rr({
        fetch: async () => br(await (0, pr.E)(qr(), {
          priority: "low"
        })),
        onFailed: (rr, Lr) => {
          kr("builtInAnimations", qr(), rr, Lr)
        },
        later: (rr, Lr) => {
          setTimeout(rr, Lr)
        }
      }), Nr
    }

    function qr() {
      return tr(54587)
    }
    var Br = tr(2622),
      ar = tr(1330),
      er = tr(367),
      Zr = tr(359),
      vr = tr(693),
      wr = tr(6077),
      xr = tr(38273),
      jr = tr(38299),
      gr = tr(43544),
      cr = (tr(38385), tr(38125)),
      lr = tr(38457),
      fr = tr(38463),
      ur = tr(38470),
      Hr = tr(38277),
      Er = tr(43563),
      Yr = tr(43572),
      Fr = tr(38271),
      ir = tr(43466),
      nr = tr(43490),
      Dr = tr(38490),
      Tr = tr(43496),
      Jr = tr(43555),
      Wr = tr(38132),
      Pr = tr(38070),
      or = tr(2617),
      Or = tr(38127);
    const Ar = "[bloxd-previews]",
      dr = 0,
      Ir = 1,
      Xr = 2,
      Mr = 3,
      hr = 1,
      mr = 2,
      Gr = 3,
      Qr = 0,
      Vr = 1,
      zr = 2;

    function Ur(rr) {
      const Lr = rr,
        tr = (0, xr.V)(rr),
        pr = (0, xr.p)(rr);
      return null !== tr && null !== pr && "function" === typeof Lr.UKr && "function" === typeof Lr.pCr && "function" === typeof Lr.CCr && "function" === typeof Lr.pI ? Lr : null
    }

    function rL() {
      return tr(54593)
    }
    async function LL(rr, Lr, pr) {
      var sr;
      let Kr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === rr && (0, Fr.u)();
      const br = await (0, Fr.H)();
      if (null === br || (0, xr.t)(br) || (0, Fr.d)()) return;
      const kr = "webgpu" === br.backend;
      if (!kr && "lost" !== rr) return;
      const Sr = kr && (0, Zr.q)(br.adapter, null !== pr && void 0 !== pr ? pr : null, "lost" === rr, Kr),
        Rr = null !== (sr = "lost" === rr ? (0, jr.k)((0, Br.T)() ? (0, xr.V)((0, Br.F)()) : null) : void 0) && void 0 !== sr ? sr : Lr,
        Nr = kr ? (0, xr.db)(rr, void 0, (0, jr.d)(Rr)) : (0, vr.p)() ? null : vr.f;
      if (null === Nr) {
        (0, Fr.p)();
        try {
          await async function(rr, Lr, pr, sr, Kr) {
            let {
              restoreLost: br,
              adapterRemembered: kr
            } = Kr;
            const Sr = (0, Br.T)(),
              {
                flushCrashReports: Rr,
                reportRenderReload: Nr
              } = await Promise.resolve().then((() => tr(38343)));
            Nr(rr.backend, sr, Cr(Sr ? (0, Br.F)() : null), {
              from: "home",
              cause: Lr,
              restoreLost: br,
              adapterRemembered: kr,
              ...tL(rr, Lr, pr)
            }), await Rr(nr.b)
          }(br, rr, Rr, null !== pr && void 0 !== pr ? pr : "start_failed" === rr ? 0 : 1, {
            restoreLost: Kr,
            adapterRemembered: Sr
          })
        } catch (qr) {
          console.warn(`${Ar} ${br.backend} failed at home (${rr}), and its report couldn't be sent`, qr)
        }(0, nr.e)()
      } else {
        var yr;
        const Lr = tL(br, rr, Rr),
          pr = `${kr?"WebGPU":"WebGL"} failed at home (${rr}${void 0===Lr.error?"":`: ${Lr.error instanceof Error?Lr.error.message:(0,Pr.n)(Lr.error)}`}) and ${Nr}`;
        console.warn(`${Ar} ${pr}: the previews stop`, null !== (yr = Lr.error) && void 0 !== yr ? yr : ""), (0, Fr.r)({
          why: pr,
          webgpu: kr
        });
        try {
          const {
            countRenderLost: pr
          } = await Promise.resolve().then((() => tr(38343)));
          pr(rr, Lr.error, Lr.context)
        } catch (ar) {
          console.warn(`${Ar} ${br.backend} failed at home (${rr}), and its count couldn't be sent`, ar)
        }
      }
    }

    function tL(rr, Lr, tr) {
      let {
        adapter: pr
      } = rr;
      return {
        error: tr,
        context: {
          adapter: pr,
          boundAtMs: "start_failed" === Lr ? null : (0, Fr.E)(),
          indirectHangs: (0, Fr.v)(),
          restoresSkipped: (0, Fr.F)()
        }
      }
    }
    async function pL(rr) {
      if (!(0, Br.T)()) {
        await (null === rr || void 0 === rr ? void 0 : rr("renderer pick", {
          longStep: !0
        }));
        const Lr = await (0, Fr.H)();
        if (null === Lr || (0, xr.t)(Lr)) return null;
        const tr = await Lr.load();
        if (await (null === rr || void 0 === rr ? void 0 : rr("renderer instantiation", {
            longStep: !0
          })), await (0, ir.b)(tr), !(0, Br.T)()) return null
      }
      return Ur((0, Br.F)())
    }
    class sL {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.page = rr, this.host = Lr, this.id = tr, this.canvas = pr, this.size = sr, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const Cr = {
            ...Kr.images,
            glbUrl: rr => {
              var Lr;
              return null !== (Lr = this.models.drawnUrl(rr)) && void 0 !== Lr ? Lr : Kr.images.glbUrl(rr)
            }
          },
          br = Lr => rr.modelFile(Lr);
        this.images = new gr.g(Cr, (rr => {
          console.warn(`${Ar} image ${rr.key.kind}:${rr.key.index}:${rr.key.word} failed`, rr.error)
        }), {
          fetchFile: br,
          fetchImage: Lr => rr.imageFile(Lr)
        }), rr.startModels(), this.models = new lr.h(Kr.files, ((Lr, tr) => rr.buildModel(Lr, tr)), (rr => {
          console.warn(`${Ar} model file ${rr.file} (${rr.url}) failed`, rr.error)
        }), {
          fetchFile: br,
          onWritten: (rr, Lr) => {
            this.images.glbWritten(rr, Lr)
          },
          onTaken: (rr, Lr) => {
            this.images.glbTaken(rr, Lr)
          }
        }), this.write = (rr, Lr, tr) => {
          if (this.closed) return !0;
          if (rr === lr.d) {
            const rr = new DataView(tr.buffer, tr.byteOffset, ur.b),
              pr = rr.getUint32(0, !0),
              sr = rr.getUint32(ur.d, !0),
              Kr = this.page.hostCall(zr, (() => this.host.Xbr(this.id, pr, Lr, tr.subarray(ur.b))));
            return this.outcomes.push([sr, Kr]), !0
          }
          return rr === gr.c && (this.page.hostCall(void 0, (() => {
            this.host.hbr(this.id, tr)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(rr, Lr, tr, pr) {
        if (this.closed) return;
        const [sr, Kr] = (0, Or.g)(rr, Lr, this.page.dpr(), tr, pr);
        sr === this.size[0] && Kr === this.size[1] || (this.size = [sr, Kr], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, sr, Kr)
        })))
      }
      setMob(rr, Lr, tr, pr) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.rkr(this.id, rr, Lr, tr, pr))))
      }
      setPet(rr, Lr, tr, pr) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.skr(this.id, rr, Lr, tr, pr))))
      }
      setPlayer(rr, Lr, tr) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Vbr(this.id, rr, Lr, tr))))
      }
      setCompanions(rr) {
        var Lr;
        let {
          pet: tr,
          aura: pr
        } = rr;
        if (this.closed) return;
        const sr = null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.model) && void 0 !== Lr ? Lr : -1,
          Kr = new Float64Array(tr ? [tr.scale, ...tr.offset, tr.yawOffset, tr.bobAmplitude, tr.bobHz] : []),
          Cr = new Float64Array(pr ? [...pr.offset, ...pr.half] : []);
        this.page.hostCall(void 0, (() => {
          var rr, Lr;
          this.host.Qbr(this.id, sr, Kr, null !== (rr = null === tr || void 0 === tr ? void 0 : tr.flyClip) && void 0 !== rr ? rr : "", null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.opts) && void 0 !== Lr ? Lr : "", Cr)
        }))
      }
      setNametag(rr, Lr, tr) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.Lkr(this.id, rr, Lr, tr)
        }))
      }
      setFigure(rr, Lr, tr, pr) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.zbr(this.id, rr, Lr, tr, pr))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const rr = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === rr || rr.length < 3 ? null : {
          alpha: rr[0],
          beta: rr[1],
          radius: rr[2]
        }
      }
      setOrbit(rr) {
        let {
          alpha: Lr,
          beta: tr,
          radius: pr
        } = rr;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.tkr(this.id, Lr, tr, pr)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((rr => {
          this.settled.push(rr)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, Er.i)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [rr, Lr] of this.outcomes) {
          const tr = Lr === Qr ? [] : [Lr === Vr ? rr : (rr | lr.f) >>> 0];
          this.models.taken(rr, tr)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(rr) {
        let Lr = !1;
        if (rr) {
          const rr = this.host.kkr(this.id);
          for (const Lr of rr) this.models.request(Lr);
          const tr = this.host.Ckr(this.id);
          tr.length > 0 && this.images.onEvent(tr), Lr = rr.length > 0 || tr.length > 0
        }
        const tr = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          pr = Lr || tr > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = pr ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(rr) {
        this.page.hostCall(void 0, (() => {
          const Lr = this.host.close(this.id);
          Lr.length > 0 && this.images.onEvent(Lr), this.page.isTrapped || rr.CCr(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const rr = this.settled;
        this.settled = [];
        for (const Lr of rr) Lr()
      }
    }
    class KL {
      constructor(rr) {
        this.deps = rr, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: rr => {
            this.modelsFailed(rr)
          },
          onWorkerLost: rr => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Ar} a model worker was lost: ${rr}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.FB = {
          setShaderPack: (rr, Lr, tr, pr, sr) => (this.shaderPackArgs = [rr, Lr, tr, pr, sr], this.handOverShaderPack(), !0)
        }, this.frame = rr => {
          this.frameId = null;
          const Lr = this.host;
          if (null !== Lr && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(rr)) try {
              this.drawFrame(Lr, rr)
            } catch (tr) {
              if (!this.stopIfTrapped(tr) && (this.stop(), (0, xr.u)(tr))) return void this.deps.onRenderFailed("frames_refused", tr);
              console.warn(`${Ar} the previews stopped: their frame threw`, tr)
            } else this.startFrames()
        }, rr.pack.onChange((() => {
          this.packChanged()
        })), rr.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const rr of this.previews.values()) rr.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.host) || void 0 === Lr ? void 0 : Lr.attached()) && void 0 !== rr && rr
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((rr, Lr) => rr + Lr), 0) / this.costs.length
      }
      async bindSession(rr, Lr, tr) {
        const pr = this.binding,
          sr = this.sessionEnds;
        try {
          const Kr = this.hostOf(rr);
          if (!Kr.Mbr()) {
            const Lr = (0, Tr.f)().sampleCount,
              Cr = await tr(Lr);
            if (this.sessionEnds !== sr) return this.keepRendererOfEndedSession(rr, Kr, Cr, Lr, pr), Lr;
            if (!Kr.Hbr(Cr)) throw new Error("the page has a renderer already");
            (0, Fr.s)(performance.now()), this.samples = Lr, (0, Jr.h)((0, xr.p)(rr))
          }
          if (!Kr.attach(Lr)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === pr && this.endBinding()
        }
      }
      keepRendererOfEndedSession(rr, Lr, tr, pr, sr) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== sr) try {
          tr.free()
        } catch (Kr) {
          console.warn(`${Ar} an ended session's renderer didn't free`, Kr)
        } else Lr.Hbr(tr) && ((0, Fr.s)(performance.now()), this.samples = pr, (0, Jr.h)(this.registryOf(rr)))
      }
      async beginSession() {
        var rr;
        let Lr = () => {};
        const tr = new Promise((rr => {
          Lr = rr
        }));
        this.binding = {
          done: tr,
          release: Lr
        }, await (null === (rr = this.opening) || void 0 === rr ? void 0 : rr.catch((() => null)));
        const pr = this.pageCanvas;
        return this.pageCanvas = null, pr
      }
      endSession(rr) {
        var Lr, tr;
        if (this.sessionEnds++, this.lastEndReturned = rr, this.endBinding(), rr) {
          try {
            var pr;
            null === (pr = this.host) || void 0 === pr || pr.detach()
          } catch (sr) {
            return void console.warn(`${Ar} the session's core kept the page's renderer`, sr)
          }!0 === (null === (Lr = this.host) || void 0 === Lr ? void 0 : Lr.attached()) && console.warn(`${Ar} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (tr = this.host) || void 0 === tr ? void 0 : tr.Mbr()) && (0, Jr.h)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var rr;
        null === (rr = this.binding) || void 0 === rr || rr.release(), this.binding = null
      }
      async openPreview(rr, Lr, tr, pr) {
        const sr = await this.renderingHost(),
          Kr = this.module;
        if (null === sr || null === Kr) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(sr), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Kr)
        }));
        const Cr = this.nextId++,
          br = this.deps.createCanvas(),
          [kr, Sr] = (0, Or.g)(Lr, tr, this.deps.dpr(), pr);
        br.width = kr, br.height = Sr;
        if (!this.guarded((() => (Kr.pCr(Cr, br), sr.open(Cr, kr, Sr, rr))))) throw this.hostCall(void 0, (() => {
          Kr.CCr(Cr)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Rr = new sL(this, sr, Cr, br, [kr, Sr], this.deps);
        return this.previews.set(Cr, Rr), this.startFrames(), Rr
      }
      prefetch(rr) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(rr) : Promise.resolve(this.module)).then((async Lr => {
          null !== Lr && (await (null === rr || void 0 === rr ? void 0 : rr("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(rr) {
        return this.prefetchedOr(rr, this.deps.fetchModel)
      }
      imageFile(rr) {
        return this.prefetchedOr(rr, pr.E)
      }
      prefetchedOr(rr, Lr) {
        const tr = this.prefetchedFiles.get(rr);
        return void 0 === tr ? Lr(rr) : tr.catch((() => Lr(rr)))
      }
      async prefetchPlayerFiles() {
        const rr = this.deps.playerFile().then((rr => this.deps.files.url(rr))),
          Lr = await Promise.all([rr, this.deps.images.lifeformAtlasUrl(Er.e)]).catch((() => null));
        if (null === Lr) return;
        const [tr, pr] = Lr, sr = (rr, Lr) => {
          if (null === rr) return;
          const tr = Lr(rr);
          this.prefetchedFiles.set(rr, tr), tr.catch((() => {
            this.prefetchedFiles.delete(rr)
          }))
        };
        sr(tr, (rr => this.modelFile(rr))), sr(pr, (rr => this.imageFile(rr)))
      }
      loadModule(rr) {
        return this.moduleLoad ??= this.deps.loadModule(rr).then((rr => (null === rr && (this.moduleLoad = null), rr)), (rr => {
          throw this.moduleLoad = null, rr
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((rr => {
          throw this.animationTable = null, rr
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((rr => (this.modelsFailed(rr), () => new Promise((() => {})))))
      }
      buildModel(rr, Lr) {
        return this.startModels(), this.models.then((tr => tr(rr, Lr))).then((rr => this.unavailable ? new Promise((() => {})) : rr))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(rr) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Ar} the model workers didn't start: models won't draw in the previews`, rr))
      }
      called(rr) {
        return 0 !== rr && this.logError(rr, 0), rr
      }
      closePreview(rr) {
        this.previews.delete(rr.id), null !== this.module && rr.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(rr) {
        if (null !== this.module && this.module !== rr) throw new Error("a second renderer module on one page");
        return this.module = rr, null === this.host && (this.host = this.guarded((() => new rr.UKr)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: rr
        } = this;
        null !== rr && this.outsideCall("the game's start or end", (() => {
          rr.Ubr(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: rr,
          shaderPackArgs: Lr
        } = this;
        null !== rr && null !== Lr && this.outsideCall("the shader pack's hand-over", (() => {
          rr.Ebr(...Lr) || console.warn(`${Ar} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(rr, Lr) {
        try {
          this.hostCall(void 0, Lr)
        } catch (tr) {
          this.stop(), console.warn(`${Ar} the previews stopped: ${rr} threw`, tr)
        }
      }
      async loadAnimations(rr) {
        const Lr = Cr(null),
          tr = this.module;
        try {
          Lr.wasm = null === tr ? Lr.wasm : this.hostCall(Lr.wasm, (() => tr.ty()))
        } catch {}
        let pr, sr;
        try {
          pr = await this.fetchAnimationTable()
        } catch (Kr) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Kr
          }, Lr)
        }
        if (!this.settleIfTrapped()) {
          try {
            sr = rr.mbr(pr)
          } catch (Kr) {
            if (this.stopIfTrapped(Kr)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Kr
            }, Lr)
          }
          sr || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Lr)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const rr = this.host;
        return null !== rr && this.guarded((() => rr.Mbr())) ? rr : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var rr;
        const Lr = null !== (rr = this.module) && void 0 !== rr ? rr : await this.loadModule();
        if (null === Lr) return null;
        const tr = this.hostOf(Lr),
          pr = () => this.guarded((() => tr.Mbr()));
        if (pr()) return tr;
        if (null !== (0, Fr.C)() || (0, Fr.d)()) return null;
        const sr = this.deps.createCanvas();
        sr.width = 1, sr.height = 1;
        const Kr = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const Cr = (0, Tr.f)().sampleCount;
        let br;
        try {
          br = await (0, xr.B)(Lr, "previewRenderer", sr, Cr, Wr.e, Kr)
        } catch (kr) {
          throw kr instanceof Hr.e ? this.stopForTrap(kr) : (0, xr.y)(kr) && await this.deps.onRenderFailed("start_failed", kr), kr
        }
        return this.guarded((() => tr.Hbr(br))) ? ((0, Fr.s)(performance.now()), this.samples = Cr, this.pageCanvas = sr, (0, Jr.h)(this.registryOf(Lr)), tr) : pr() ? tr : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(rr, Lr) {
        for (const Cr of this.previews.values()) Cr.feed();
        if (this.stopped) return;
        this.module.pI(this.deps.heldLow());
        const tr = this.deps.now(),
          pr = rr.frame(Lr);
        this.costs.push(this.deps.now() - tr), this.costs.length > 120 && this.costs.shift();
        const sr = 0 !== (256 & pr),
          Kr = 255 & pr;
        for (const Cr of this.previews.values()) {
          if (this.stopped) return;
          Cr.collect(sr)
        }
        if (!this.stopped) {
          if (0 !== (512 & pr) && this.deps.onDrew(), sr) {
            const Lr = rr.Kkr();
            for (let rr = 0; rr + 1 < Lr.length; rr += 2) Lr[rr] === wr.R.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(Lr[rr], Lr[rr + 1])
          }
          if (Kr !== hr) {
            if (Kr === mr) return this.stop(), void this.deps.onFatal(rr.Abr(), rr.dbr());
            if (Kr === Gr) return this.stop(), void console.warn(`${Ar} the previews stopped: the page's renderer went with its session`);
            (0, er.c)(Lr), this.startFrames()
          } else {
            const Lr = rr.Ibr();
            this.stop();
            const tr = Lr[2] === wr.id.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(tr, void 0, Lr[1], Lr[2] === wr.id.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Fr.d)() && null === (0, Fr.C)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Hr.i)(this.module) || "failed" === (0, Br.E)())
      }
      hostCall(rr, Lr) {
        if (this.settleIfTrapped()) return rr;
        try {
          return Lr()
        } catch (tr) {
          if (this.stopIfTrapped(tr)) return rr;
          throw tr
        }
      }
      guarded(rr) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return rr()
        } catch (Lr) {
          throw this.stopIfTrapped(Lr), Lr
        }
      }
      registryOf(rr) {
        return {
          LCr: (Lr, tr) => {
            this.hostCall(void 0, (() => {
              rr.LCr(Lr, tr)
            }))
          },
          KCr: Lr => {
            this.hostCall(void 0, (() => {
              rr.KCr(Lr)
            }))
          },
          ...void 0 === rr.sCr ? {} : {
            sCr: (Lr, tr) => {
              this.hostCall(void 0, (() => {
                var pr;
                null === (pr = rr.sCr) || void 0 === pr || pr.call(rr, Lr, tr)
              }))
            }
          },
          ...void 0 === rr.rCr ? {} : {
            rCr: Lr => {
              this.hostCall(void 0, (() => {
                var tr;
                null === (tr = rr.rCr) || void 0 === tr || tr.call(rr, Lr)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, Jr.h)(null)), !0)
      }
      stopIfTrapped(rr) {
        return !(null === this.module || !(0, Hr.k)(this.module, rr)) && (this.stopForTrap(rr), !0)
      }
      stopForTrap(rr) {
        this.stop(), (0, Jr.h)(null), (0, or.e)("previews", rr)
      }
      stop() {
        this.stopped = !0;
        for (const rr of this.previews.values()) rr.abandon()
      }
      logError(rr, Lr) {
        const tr = `${rr}:${Lr}`;
        this.loggedErrors.has(tr) || (this.loggedErrors.add(tr), console.warn(`${Ar} error ${rr} (detail ${Lr})`))
      }
    }
    let CL = null;

    function bL() {
      return CL ??= new KL(function() {
        const rr = (0, fr.n)(ar.clientSideServerUrls.staticUrl, {
          packUrl: rr => {
            var Lr, tr;
            return null !== (Lr = null === (tr = Er.f.current) || void 0 === tr ? void 0 : tr.modelUrl(rr)) && void 0 !== Lr ? Lr : null
          }
        });
        return {
          loadModule: pL,
          startModels: async rr => {
            const {
              pageModelPool: Lr
            } = await tr.e(54).then((() => tr(55891))), {
              pool: pr
            } = Lr(rr);
            return (rr, Lr) => pr.build(rr, Lr)
          },
          fetchAnimations: async () => br(await (0, pr.E)(rL())),
          playerFile: async () => (await (0, fr.m)()).PLAYER_FILE,
          onAnimationsFailed: (rr, Lr) => {
            kr("previewAnimations", rL(), rr, Lr)
          },
          provideBuiltInAnimationPack: rr => {
            yr().provide(rr)
          },
          openExtras: Fr.y,
          files: rr,
          images: (0, Er.m)((0, gr.p)(rr.url), (() => Er.f.current)),
          pack: Er.f,
          game: Yr.e,
          fetchModel: rr => (0, fr.i)(rr),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: rr => requestAnimationFrame(rr),
          cancelFrame: rr => {
            cancelAnimationFrame(rr)
          },
          onRenderFailed: LL,
          onFatal: (rr, Lr) => {
            console.error(`${Ar} the previews stopped: renderer error ${rr} (detail ${Lr})`)
          },
          onDeviceLost: () => {
            (0, Fr.z)() === Dr.c.webgpu && ((0, jr.f)((0, Br.T)() ? (0, xr.V)((0, Br.F)()) : null), Zr.B.lost())
          },
          onDrew: () => {
            Zr.B.drew(), (0, cr.p)()
          },
          frameDue: cr.t,
          heldLow: cr.q
        }
      }()), CL
    }
    var kL = tr(663),
      SL = tr(40987),
      RL = tr(4846);
    const NL = {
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
    var yL = tr(41526),
      qL = tr(41480),
      BL = tr(44490);
    class aL {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(rr, Lr) {
        const tr = void 0 === rr ? null : (0, qL.h)(rr),
          pr = void 0 === Lr ? null : (0, qL.f)(Lr);
        return tr === this.pet && pr === this.aura || (this.pet = tr, this.aura = pr, this.companions = {
          pet: tr && eL(tr),
          aura: pr && ZL(pr)
        }), this.companions
      }
    }

    function eL(rr) {
      var Lr;
      const tr = BL.COSMETIC_MODEL_KEYS.get(rr.model);
      if (void 0 === tr) return console.warn(`[bloxd-previews] pet model ${rr.model} isn't a Player attachment model`), null;
      const {
        scale: pr,
        followOffset: sr,
        yawOffset: Kr,
        bobAmplitude: Cr,
        bobHz: br,
        clips: kr
      } = rr;
      return {
        model: tr,
        scale: pr,
        offset: sr,
        yawOffset: Kr,
        bobAmplitude: Cr,
        bobHz: br,
        flyClip: null !== (Lr = null === kr || void 0 === kr ? void 0 : kr.fly) && void 0 !== Lr ? Lr : null
      }
    }

    function ZL(rr) {
      const {
        opts: Lr,
        half: tr
      } = (0, yL.d)(rr);
      return {
        opts: JSON.stringify(Lr),
        offset: rr.offset,
        half: tr
      }
    }
    var vL = tr(35995),
      wL = tr(38232),
      xL = tr(43785);
    const jL = "[bloxd-previews]",
      gL = new Uint32Array(5);

    function cL(rr) {
      return kL.n.indexOf(rr)
    }
    const lL = new WeakSet;

    function fL(rr) {
      const Lr = (0, SL.f)(rr),
        tr = null === Lr ? -1 : uL(Lr);
      return -1 !== tr ? tr : (lL.has(rr) || (lL.add(rr), console.warn(`${jL} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function uL(rr) {
      var Lr;
      return null !== (Lr = NL[rr]) && void 0 !== Lr ? Lr : -1
    }

    function HL(rr, Lr) {
      const {
        canvas: tr
      } = Lr;
      tr.style.width = "100%", tr.style.height = "100%", tr.style.display = "block", rr.appendChild(tr)
    }

    function EL(rr) {
      const Lr = rr.getBoundingClientRect();
      return [Lr.width, Lr.height]
    }
    class YL {
      constructor(rr, Lr) {
        this.preview = rr, this.showView = Lr
      }
      show(rr) {
        this.showView(this.preview, rr)
      }
      resize(rr, Lr) {
        this.preview.resize(rr, Lr)
      }
      close() {
        this.preview.close()
      }
    }
    class FL {
      constructor(rr) {
        this.preview = rr, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new aL, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, vL.f)(rr), this.dev = {
          canvas: () => rr.canvas,
          captureFrame: Lr => (0, xL.d)((() => rr.isClosed ? null : rr.canvas), cr.d, Lr),
          isolateHead: () => {
            console.warn(`${jL} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${jL} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${jL} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = rr.untilSettled().then((() => {
          if (rr.isStopped) throw new Error(`${jL} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(rr, Lr) {
        this.cosmetics[rr] = Lr, this.apply()
      }
      setNametag(rr) {
        var Lr;
        if (this.nametag = rr, null === (Lr = this.stopRasteringNametag) || void 0 === Lr || Lr.call(this), this.stopRasteringNametag = null, null === rr || void 0 === rr || !rr.name) return void this.preview.setNametag("", "null", "null");
        const tr = () => {
          this.preview.setNametag(rr.name, JSON.stringify(rr.nameColour), JSON.stringify(rr.ranks))
        };
        wL.n.untilLoadedFor(rr.name).then((() => {
          this.nametag !== rr || this.preview.isClosed || (tr(), this.stopRasteringNametag = (0, wL.j)(tr))
        }))
      }
      playEmote(rr) {
        null === rr || rr !== this.emote ? (this.emote = rr, this.apply()) : this.preview.replay()
      }
      untilDrawn(rr) {
        return this.preview.untilSettled()
      }
      setOrbit(rr) {
        let {
          yaw: Lr,
          pitch: tr,
          radius: pr
        } = rr;
        const sr = this.preview.orbit;
        null !== sr && this.preview.setOrbit({
          alpha: Lr,
          beta: tr,
          radius: null !== pr && void 0 !== pr ? pr : sr.radius
        })
      }
      resetCamera() {}
      resize(rr, Lr, tr) {
        this.preview.resize(rr, Lr, void 0, tr)
      }
      close() {
        var rr;
        null === (rr = this.stopRasteringNametag) || void 0 === rr || rr.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var rr;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), gL, null === (rr = this.emote) ? -1 : uL(rr));
        const Lr = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        Lr !== this.companions && (this.companions = Lr, this.preview.setCompanions(Lr))
      }
    }

    function iL(rr, Lr) {
      let {
        mobType: tr,
        variation: pr,
        animation: sr
      } = Lr;
      rr.setMob(cL(tr), null !== pr && void 0 !== pr ? pr : "", 1, fL(sr))
    }

    function nL(rr, Lr) {
      let {
        mobType: tr,
        variation: pr,
        metaInfo: sr,
        tamed: Kr
      } = Lr;
      rr.setPet(cL(tr), pr, sr, Kr)
    }
    const DL = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class TL {
      constructor(rr, Lr, tr, pr) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, rr(tr.width, pr[1], pr).then((rr => {
          if (this.closed) return void rr.close();
          const {
            style: tr
          } = rr.canvas;
          tr.position = "absolute", tr.top = "0", tr.visibility = "hidden", HL(Lr, rr), this.preview = rr, this.apply()
        })).catch((rr => {
          console.error(`${jL} couldn't open a lineup figure`, rr)
        }))
      }
      update(rr, Lr, tr, pr, sr) {
        this.figure = rr, this.shown = Lr, this.order = tr, this.span = pr, this.lineup = sr, this.apply()
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.preview) || void 0 === rr || rr.close(), this.preview = null
      }
      apply() {
        var rr;
        const {
          preview: Lr,
          figure: tr,
          lineup: pr
        } = this;
        if (null === Lr || null === tr) return;
        if (this.given !== tr) {
          var sr;
          this.given = tr, this.loaded = !1;
          const rr = null === tr.kY ? 0 : null !== (sr = (0, RL.c)(tr.kY)) && void 0 !== sr ? sr : 0;
          Lr.setFigure(function(rr) {
            return JSON.stringify(Object.fromEntries(rr.cosmetics))
          }(tr), rr, fL(tr.animation), tr.size), Lr.untilSettled().then((() => {
            this.given === tr && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: Kr,
          width: Cr
        } = this.span;
        Lr.resize(Cr, pr[1], pr);
        const {
          style: br
        } = Lr.canvas;
        br.top = -(null !== (rr = tr.lift) && void 0 !== rr ? rr : 0) * pr[1] + "px", br.left = `${Kr}px`, br.width = `${Cr}px`, br.zIndex = this.order, br.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class JL {
      constructor(rr, Lr) {
        this.open = Lr, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = EL(rr), this.layer = document.createElement("div");
        const {
          style: tr
        } = this.layer;
        tr.position = "relative", tr.isolation = "isolate", tr.overflow = "hidden", tr.width = "100%", tr.height = "100%", tr.pointerEvents = "none", rr.appendChild(this.layer)
      }
      show(rr) {
        this.view = rr, this.place()
      }
      resize(rr, Lr) {
        this.size = [rr, Lr], this.place()
      }
      close() {
        for (const rr of this.figures) rr.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: rr,
          shown: Lr
        } = this.view;
        for (const pr of this.figures.splice(rr.length)) pr.close();
        const {
          size: tr
        } = this;
        rr.forEach(((pr, sr) => {
          var Kr;
          const Cr = function(rr, Lr, tr, pr) {
            let [sr, Kr] = pr;
            const Cr = (rr + .5) * sr / Lr,
              br = Math.min(Math.max(sr / Lr, 2 * tr * Kr), 2 * Math.max(Cr, sr - Cr));
            return {
              left: Cr - br / 2,
              width: br
            }
          }(sr, rr.length, function(rr) {
            let {
              animation: Lr,
              size: tr
            } = rr;
            const {
              aimed: pr,
              ready: sr
            } = DL;
            return (fL(Lr) === NL.gunAimed ? pr : sr) * tr
          }(pr), tr);
          this.figures[sr] ??= new TL(this.open, this.layer, Cr, tr), this.figures[sr].update(pr, null !== (Kr = Lr[sr]) && void 0 !== Kr && Kr, function(rr, Lr) {
            return String(Math.round(1e3 * rr) + Lr)
          }(pr.size, sr), Cr, tr)
        }))
      }
    }
    const WL = {
      player: Ir,
      store: Xr,
      showcase: Mr
    };
    class PL {
      constructor(rr) {
        this.page = rr
      }
      async openMob(rr) {
        return new YL(await this.open(rr, dr), iL)
      }
      async openPet(rr) {
        return new YL(await this.open(rr, dr), nL)
      }
      openMobLineup(rr) {
        return new JL(rr, ((rr, Lr, tr) => this.page.openPreview(dr, rr, Lr, tr)))
      }
      async openCharacter(rr, Lr) {
        return new FL(await this.open(rr, WL[Lr]))
      }
      async open(rr, Lr) {
        const [tr, pr] = EL(rr), sr = await this.page.openPreview(Lr, tr, pr);
        return HL(rr, sr), sr
      }
    }
  },
  54587: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/builtInAnimations.anim.a799d4fc90a954add3d0.gz"
  },
  54593: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);