export const id = 87;
export const ids = [87];
export const modules = {
  45523: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => Ye
    });
    var Me = Ne(3955);

    function qe(ee) {
      return void 0 === ee ? void 0 : [ee[0], ee[1], ee[2]]
    }

    function ye(ee) {
      const Pe = ee.particles;
      return {
        opts: {
          texture: Pe.texture,
          capacity: Pe.capacity,
          minLifeTime: Pe.minLifeTime,
          maxLifeTime: Pe.maxLifeTime,
          minSize: Pe.minSize,
          maxSize: Pe.maxSize,
          minEmitPower: Pe.minEmitPower,
          maxEmitPower: Pe.maxEmitPower,
          emitRate: Pe.emitRate,
          gravity: qe(Pe.gravity),
          dir1: qe(Pe.dir1),
          dir2: qe(Pe.dir2),
          colorGradients: Pe.colorGradients,
          blendMode: Pe.blendMode
        },
        half: [Pe.width / 2, Pe.height / 2, Pe.depth / 2]
      }
    }

    function Ye(ee, Pe) {
      const Ne = Ne => {
        switch (ee.blendMode) {
          case Me.i.OneOne:
            return [Ne[0] * Pe, Ne[1] * Pe, Ne[2] * Pe, Ne[3]];
          case Me.i.Multiply:
            return [255 - (255 - Ne[0]) * Pe, 255 - (255 - Ne[1]) * Pe, 255 - (255 - Ne[2]) * Pe, Ne[3]];
          default:
            return [Ne[0], Ne[1], Ne[2], Ne[3] * Pe]
        }
      };
      return {
        ...ee,
        colorGradients: ee.colorGradients.map((ee => ({
          ...ee,
          minColor: Ne(ee.minColor),
          ...ee.maxColor && {
            maxColor: Ne(ee.maxColor)
          }
        })))
      }
    }
  },
  38968: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se,
      d: () => le,
      g: () => te
    });
    var Me = Ne(141);
    const qe = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ye = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Ye = qe;
    new Map, new Map, new Map;

    function te(ee) {
      var Pe;
      return null !== (Pe = (0, Me.e)(ye, ee)) && void 0 !== Pe ? Pe : null
    }

    function le(ee) {
      var Pe;
      return null !== (Pe = (0, Me.e)(Ye, ee)) && void 0 !== Pe ? Pe : null
    }

    function se(ee, Pe) {
      const Ne = ee[Pe];
      return void 0 === Ne || null === ("pet" === Pe ? te(Ne) : le(Ne)) ? null : Ne
    }
  },
  41709: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      i: () => ye
    });
    const Me = new WeakMap;

    function qe(ee, Pe) {
      return Me.set(ee, Pe), ee
    }

    function ye(ee) {
      var Pe;
      return null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : null
    }
  },
  45526: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne) {
      return new Promise((Me => {
        const qe = setTimeout((() => {
            ye(), Me(null)
          }), Ne),
          ye = Pe((() => {
            clearTimeout(qe);
            const Pe = ee();
            Me(null === Pe ? null : function(ee) {
              if (0 === ee.width || 0 === ee.height) return null;
              const Pe = document.createElement("canvas");
              Pe.width = ee.width, Pe.height = ee.height;
              const Ne = Pe.getContext("2d");
              return Ne ? (Ne.drawImage(ee, 0, 0), Pe) : null
            }(Pe))
          }))
      }))
    }
    Ne.d(Pe, {
      d: () => Me
    })
  },
  41137: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      d: () => ye
    });
    const Me = 4e5,
      qe = 2;

    function ye(ee, Pe, Ne) {
      let [ye, Ye] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Pe], te = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me, le = Math.min(Number.isFinite(Ne) && Ne > 0 ? Ne : 1, qe);
      const se = Math.max(0, ye, ee) * Math.max(0, Ye, Pe) * le * le;
      return se > te && (le *= Math.sqrt(te / se)), [Math.max(1, Math.floor(Math.max(0, ee) * le)), Math.max(1, Math.floor(Math.max(0, Pe) * le))]
    }
  },
  41129: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => We,
      C: () => Se,
      G: () => je,
      c: () => ve,
      d: () => de,
      g: () => Je,
      j: () => Ke,
      n: () => Fe,
      q: () => Ze,
      s: () => Ve,
      v: () => pe,
      z: () => ze
    });
    var Me = Ne(7228);
    const qe = 30,
      ye = 4,
      Ye = 10,
      te = 5,
      le = 3;
    let se = 0,
      Qe = [],
      xe = !1,
      Re = !1,
      Le = null,
      me = !1,
      he = Number.NEGATIVE_INFINITY,
      ue = [],
      He = [],
      Xe = [];

    function de() {
      0 === se && (xe = !1, Re = !1, Le = null, me = !1), se++;
      let ee = !1;
      return () => {
        ee || (ee = !0, se--)
      }
    }

    function Ve() {
      var ee;
      let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qe,
        Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      se + Qe.length === 0 && (xe = !1);
      const Me = {
        fps: Pe,
        costAware: null !== (ee = Ne.costAware) && void 0 !== ee && ee
      };
      return Me.costAware && !Qe.some(ke) && (He = []), Qe.push(Me), () => {
        const ee = Qe.indexOf(Me);
        ee >= 0 && Qe.splice(ee, 1)
      }
    }

    function Fe(ee) {
      ee && !Re && (Re = !0, Le = performance.now())
    }

    function Se() {
      return Le
    }

    function Ze(ee) {
      me = ee
    }

    function je() {
      return me
    }

    function Ke(ee) {
      xe = ee
    }

    function ze() {
      return se > 0
    }

    function We(ee) {
      if ((0, Me.c)(ee), se + Qe.length > 0) {
        const Pe = De() ? He.length < le ? 0 : Math.min(...He) : 0;
        if (xe || ee - he < function(ee, Pe) {
            return Math.max(1e3 / ee, Ye * Pe)
          }(Math.min(se > 0 ? qe : 1 / 0, ...Qe.map((ee => ee.fps))), Pe) - ye) return !1
      }
      return he = ee, !0
    }

    function ke(ee) {
      return ee.costAware
    }

    function De() {
      return 0 === se && Qe.length > 0 && Qe.every(ke)
    }

    function Je() {
      const ee = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Xe.push(ee), () => (Xe = Xe.filter((Pe => Pe !== ee)), ee)
    }

    function ve(ee) {
      return ue.push(ee), () => {
        ue = ue.filter((Pe => Pe !== ee))
      }
    }

    function pe(ee) {
      De() && (He.push(ee), He.length > te && He.shift());
      for (const Me of Xe) Me.draws++, Me.costMs += ee, Me.maxMs = Math.max(Me.maxMs, ee);
      if (0 === ue.length) return;
      const Pe = ue;
      ue = [];
      for (const Me of Pe) try {
        Me()
      } catch (Ne) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ne)
      }
    }
  },
  55020: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      WasmPreviewHost: () => CP,
      pageBuiltInAnimationPack: () => Re,
      pagePreviews: () => xP,
      previewModule: () => NP
    });
    var Me = Ne(3402),
      qe = Ne(760);
    const ye = "[bloxd-wasm-client]";

    function Ye(ee) {
      const Pe = {
        wasm: "unknown",
        client: String(qe.b)
      };
      try {
        var Ne;
        Pe.wasm = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.gR()) && void 0 !== Ne ? Ne : Pe.wasm
      } catch {}
      return Pe
    }
    async function te(ee) {
      if (ee.length < 2 || 31 !== ee[0] || 139 !== ee[1]) return ee;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Pe
        } = await Promise.resolve().then((() => Ne(5876)));
        return Pe(ee)
      }
      const Pe = new Blob([ee]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Pe).arrayBuffer())
    }

    function le(ee, Pe, Me, qe) {
      Promise.resolve().then((() => Ne(41408))).then((Ne => {
        let {
          reportDataLoadFailure: ye
        } = Ne;
        ye(ee, Pe, Me, qe)
      }), (Pe => {
        console.warn(`${ye} ${ee} didn't load, and the report couldn't be sent`, Me.error, Pe)
      }))
    }
    const se = [3e4, 12e4, 3e5];
    class Qe {
      constructor(ee) {
        this.deps = ee, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((ee => {
          this.resolveSet = ee
        }))
      }
      provide(ee) {
        return this.loading ??= this.load(ee), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(ee) {
        if (null !== this.setBytes) {
          if (ee.Q_(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const Pe = this.instance,
          Ne = Ye(ee),
          Me = await async function(ee, Pe) {
            let Ne;
            try {
              Ne = await ee()
            } catch (Me) {
              return {
                stage: "fetch",
                error: Me
              }
            }
            try {
              return Pe(Ne) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Me) {
              return {
                stage: "decode",
                error: Me
              }
            }
          }((() => this.deps.fetch()), (Ne => {
            if (Pe !== this.instance) return this.setBytes = Ne, !0;
            const Me = ee.Q_(Ne);
            return Me && (this.setBytes = Ne, this.resolveSet(Ne)), Me
          }));
        if (null !== Me && Pe === this.instance) {
          if ("fetch" === Me.stage) {
            this.loading = null;
            const Ne = se[this.retries++];
            void 0 !== Ne && this.deps.later((() => {
              Pe === this.instance && this.provide(ee)
            }), Ne)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Me, Ne))
        }
      }
    }
    let xe = null;

    function Re() {
      return xe ??= new Qe({
        fetch: async () => te(await (0, Me.y)(Le(), {
          priority: "low"
        })),
        onFailed: (ee, Pe) => {
          le("builtInAnimations", Le(), ee, Pe)
        },
        later: (ee, Pe) => {
          setTimeout(ee, Pe)
        }
      }), xe
    }

    function Le() {
      return Ne(55025)
    }
    var me = Ne(3393),
      he = Ne(1541),
      ue = Ne(1033),
      He = Ne(1024),
      Xe = Ne(2488),
      de = Ne(7847),
      Ve = Ne(41311),
      Fe = Ne(41361),
      Se = Ne(43948),
      Ze = (Ne(41455), Ne(41129));
    var je = Ne(41541),
      Ke = Ne(41553),
      ze = Ne(41555),
      We = Ne(41330),
      ke = Ne(43986),
      De = Ne(43992),
      Je = Ne(41307),
      ve = Ne(43815),
      pe = Ne(43864),
      Ae = Ne(41590),
      ne = Ne(43888),
      Ue = Ne(43879),
      we = Ne(43960),
      Ee = Ne(41175),
      Te = Ne(41100),
      oe = Ne(3384),
      ge = Ne(41137);
    const Ge = "[bloxd-previews]",
      re = "their module trapped elsewhere",
      Be = "it has no renderer build",
      Ce = 0,
      fe = 1,
      Ie = 2,
      ie = 3,
      Oe = 1,
      ce = 2,
      ae = 3,
      be = 0,
      eP = 1,
      PP = 2;

    function NP(ee) {
      const Pe = ee,
        Ne = (0, Ve.gb)(ee),
        Me = (0, Ve.x)(ee);
      return null !== Ne && null !== Me && "function" === typeof Pe.B5 && "function" === typeof Pe.q_ && "function" === typeof Pe.l_ && "function" === typeof Pe.R_ ? Pe : null
    }

    function MP() {
      return Ne(55033)
    }
    async function qP(ee, Pe, Me) {
      var qe;
      let ye = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ee && (0, Je.F)();
      const te = await (0, Je.cb)();
      if (null === te || (0, Ve.z)(te) || (0, Je.g)()) return;
      const le = "webgpu" === te.backend;
      if (!le && "lost" !== ee) return;
      const se = le && (0, He.j)(te.adapter, null !== Me && void 0 !== Me ? Me : null, "lost" === ee, ye),
        Qe = null !== (qe = "lost" === ee ? (0, Fe.h)((0, me.N)() ? (0, Ve.gb)((0, me.A)()) : null) : void 0) && void 0 !== qe ? qe : Pe,
        xe = le ? (0, Ve.Ab)(ee, void 0, (0, Fe.b)(Qe)) : (0, Xe.n)() ? null : Xe.i;
      if (null === xe) {
        (0, Je.x)();
        try {
          await async function(ee, Pe, Me, qe, ye) {
            let {
              restoreLost: te,
              adapterRemembered: le
            } = ye;
            const se = (0, me.N)(),
              {
                flushCrashReports: Qe,
                reportRenderReload: xe
              } = await Promise.resolve().then((() => Ne(41408)));
            xe(ee.backend, qe, Ye(se ? (0, me.A)() : null), {
              from: "home",
              cause: Pe,
              restoreLost: te,
              adapterRemembered: le,
              hiddenRestores: Ue.d.restored,
              ...yP(ee, Pe, Me)
            }), await Qe(pe.c)
          }(te, ee, Qe, null !== Me && void 0 !== Me ? Me : "start_failed" === ee ? 0 : 1, {
            restoreLost: ye,
            adapterRemembered: se
          })
        } catch (Le) {
          console.warn(`${Ge} ${te.backend} failed at home (${ee}), and its report couldn't be sent`, Le)
        }(0, pe.i)()
      } else {
        var Re;
        const Pe = yP(te, ee, Qe),
          Me = `${le?"WebGPU":"WebGL"} failed at home (${ee}${void 0===Pe.error?"":`: ${Pe.error instanceof Error?Pe.error.message:(0,Te.l)(Pe.error)}`}) and ${xe}`;
        console.warn(`${Ge} ${Me}: the previews stop`, null !== (Re = Pe.error) && void 0 !== Re ? Re : ""), (0, Je.A)({
          why: Me,
          webgpu: le
        });
        try {
          const {
            countRenderLost: Me
          } = await Promise.resolve().then((() => Ne(41408)));
          Me(ee, Pe.error, Pe.context)
        } catch (he) {
          console.warn(`${Ge} ${te.backend} failed at home (${ee}), and its count couldn't be sent`, he)
        }
      }
    }

    function yP(ee, Pe, Ne) {
      let {
        adapter: Me
      } = ee;
      return {
        error: Ne,
        context: {
          adapter: Me,
          boundAtMs: "start_failed" === Pe ? null : (0, Je.W)(),
          indirectHangs: (0, Je.J)(),
          restoresSkipped: (0, Je._)()
        }
      }
    }
    let YP = Be;
    async function tP(ee) {
      if (!(0, me.N)()) {
        await (null === ee || void 0 === ee ? void 0 : ee("renderer pick", {
          longStep: !0
        }));
        const Pe = await (0, Je.cb)();
        if (null === Pe) return YP = Be, null;
        if ((0, Ve.z)(Pe)) return YP = function(ee) {
          return (0, Ve.A)(ee) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ee.missing.join(", ")}`
        }(Pe), null;
        const Ne = await Pe.load();
        if (await (null === ee || void 0 === ee ? void 0 : ee("renderer instantiation", {
            longStep: !0
          })), await (0, ve.c)(Ne), !(0, me.N)()) return YP = `its ${Pe.backend} renderer build didn't load`, null
      }
      const Pe = NP((0, me.A)());
      return null === Pe && (YP = "its module has no previews"), Pe
    }
    class lP {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.page = ee, this.host = Pe, this.id = Ne, this.canvas = Me, this.size = qe, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const Ye = {
            ...ye.images,
            glbUrl: ee => {
              var Pe;
              return null !== (Pe = this.models.drawnUrl(ee)) && void 0 !== Pe ? Pe : ye.images.glbUrl(ee)
            }
          },
          te = Pe => ee.modelFile(Pe);
        this.images = new Se.g(Ye, (ee => {
          console.warn(`${Ge} image ${ee.key.kind}:${ee.key.index}:${ee.key.word} failed`, ee.error)
        }), {
          fetchFile: te,
          fetchImage: Pe => ee.imageFile(Pe)
        }), ee.startModels(), this.models = new je.h(ye.files, ((Pe, Ne) => ee.buildModel(Pe, Ne)), (ee => {
          console.warn(`${Ge} model file ${ee.file} (${ee.url}) failed`, ee.error)
        }), {
          fetchFile: te,
          onWritten: (ee, Pe) => {
            this.images.glbWritten(ee, Pe)
          },
          onTaken: (ee, Pe) => {
            this.images.glbTaken(ee, Pe)
          }
        }), this.write = (ee, Pe, Ne) => {
          if (this.closed) return !0;
          if (ee === je.b) {
            const ee = new DataView(Ne.buffer, Ne.byteOffset, ze.e),
              Me = ee.getUint32(0, !0),
              qe = ee.getUint32(ze.h, !0),
              ye = this.page.hostCall(PP, (() => this.host.jPe(this.id, Me, Pe, Ne.subarray(ze.e))));
            return this.outcomes.push([qe, ye]), !0
          }
          return ee === Se.e && (this.page.hostCall(void 0, (() => {
            this.host.zPe(this.id, Ne)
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
      resize(ee, Pe, Ne, Me) {
        if (this.closed) return;
        this.shownAt = [ee, Pe, Ne, Me];
        const qe = this.drawScale,
          [ye, Ye] = null === qe ? (0, ge.d)(ee, Pe, this.page.dpr(), Ne, Me) : [Math.max(1, Math.floor(ee * qe)), Math.max(1, Math.floor(Pe * qe))];
        ye === this.size[0] && Ye === this.size[1] || (this.size = [ye, Ye], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, ye, Ye)
        })), this.changed())
      }
      drawAt(ee) {
        this.drawScale = ee, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(ee, Pe, Ne, Me) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.pPe(this.id, ee, Pe, Ne, Me))))
      }
      setPet(ee, Pe, Ne, Me) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.wPe(this.id, ee, Pe, Ne, Me))))
      }
      setPlayer(ee, Pe, Ne) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.DPe(this.id, ee, Pe, Ne))))
      }
      setCompanions(ee) {
        var Pe;
        let {
          pet: Ne,
          aura: Me
        } = ee;
        if (this.closed) return;
        const qe = null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.model) && void 0 !== Pe ? Pe : -1,
          ye = new Float64Array(Ne ? [Ne.scale, ...Ne.offset, Ne.yawOffset, Ne.bobAmplitude, Ne.bobHz] : []),
          Ye = new Float64Array(Me ? [...Me.offset, ...Me.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var ee, Pe;
          this.host.kPe(this.id, qe, ye, null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.flyClip) && void 0 !== ee ? ee : "", null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.opts) && void 0 !== Pe ? Pe : "", Ye)
        }))
      }
      setScene(ee) {
        if (this.closed) return;
        const Pe = new Float64Array(ee ? [ee.scale, ...ee.offset, ee.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var Ne;
          this.host.EPe(this.id, null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.model) && void 0 !== Ne ? Ne : -1, Pe)
        }))
      }
      turn(ee) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, ee)
        })))
      }
      setNametag(ee, Pe, Ne) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.nPe(this.id, ee, Pe, Ne)
        })))
      }
      setFigure(ee, Pe, Ne, Me) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.JPe(this.id, ee, Pe, Ne, Me))))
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
          alpha: Pe,
          beta: Ne,
          radius: Me
        } = ee;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.UPe(this.id, Pe, Ne, Me)
        })))
      }
      get skipsFrames() {
        return this.parked && !this.restaging || this.still && !this.parked && this.holdsPicture
      }
      get isSettled() {
        return this.quiet >= 3 && !this.changedSinceFrame
      }
      get holdsPicture() {
        return !!this.isSettled && (this.shownWhole || this.page.lastFrameDrew && this.unshownMs >= 1e4)
      }
      get idleParked() {
        return this.skipsFrames && !this.loading
      }
      get loading() {
        return (this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered) > 0 || this.images.waiting > 0 || this.images.inFlight > 0
      }
      setParked(ee) {
        this.closed || ee === this.parked || (this.parked = ee, ee ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(ee) {
        this.closed || ee === this.still || (this.still = ee, ee || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((ee => {
          this.settled.push(ee)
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
          lastFrameShown: String(this.page.lastFrameShown),
          unshownMs: String(Math.round(this.unshownMs)),
          parked: String(this.parked),
          still: String(this.still),
          stopped: String(this.page.isStopped),
          closed: String(this.closed)
        }
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, ke.g)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Ze.s)(), this.page.wake()
      }
      endRestage() {
        var ee;
        this.restaging = !1, null === (ee = this.restageHold) || void 0 === ee || ee.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [ee, Pe] of this.outcomes) {
          const Ne = Pe === be ? [] : [Pe === eP ? ee : (ee | je.d) >>> 0];
          this.models.taken(ee, Ne)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ee) {
        let Pe = !1;
        if (ee) {
          const ee = this.host.rPe(this.id);
          for (const Pe of ee) this.models.request(Pe);
          const Ne = this.host.GPe(this.id);
          Ne.length > 0 && this.images.onEvent(Ne), Pe = ee.length > 0 || Ne.length > 0
        }
        this.changedSinceFrame = !1;
        const Ne = Pe || this.loading;
        this.quiet = Ne ? 0 : this.quiet + 1;
        const Me = performance.now(),
          qe = null === this.collectedAt ? 0 : Math.min(Math.max(Me - this.collectedAt, 0), 100);
        this.collectedAt = Me, Ne ? (this.shownWhole = !1, this.unshownMs = 0) : this.page.lastFrameShown ? (this.shownWhole = !0, this.unshownMs = 0) : (this.shownWhole = !1, this.page.lastFrameDrew && (this.unshownMs += qe)), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(ee) {
        this.page.hostCall(void 0, (() => {
          const Pe = this.host.close(this.id);
          Pe.length > 0 && this.images.onEvent(Pe), this.page.isTrapped || ee.l_(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ee = this.settled;
        this.settled = [];
        for (const Pe of ee) Pe()
      }
    }
    class sP {
      constructor(ee) {
        this.deps = ee, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = Be, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ee => {
            this.modelsFailed(ee)
          },
          onWorkerLost: ee => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Ge} a model worker was lost: ${ee}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.fR = {
          setShaderPack: (ee, Pe, Ne, Me, qe) => this.takeShaderPack((ye => ye.tPe(ee, Pe, Ne, Me, qe))),
          setShaderPackPreset: (ee, Pe) => this.takeShaderPack((Ne => Ne.Zk(ee, Pe)))
        }, this.frame = ee => {
          this.frameId = null;
          const Pe = this.host;
          if (!(null === Pe || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(ee)) try {
              this.drawFrame(Pe, ee)
            } catch (Ne) {
              if (!this.stopIfTrapped(Ne) && (this.stop(`their frame threw: ${(0,Te.l)(Ne)}`), (0, Ve.D)(Ne))) return void this.deps.onRenderFailed("frames_refused", Ne);
              console.warn(`${Ge} the previews stopped: their frame threw`, Ne)
            } else this.startFrames()
        }, ee.pack.onChange((() => {
          this.packChanged()
        })), ee.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const ee of this.previews.values()) ee.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const ee of this.previews.values()) ee.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.host) || void 0 === Pe ? void 0 : Pe.attached()) && void 0 !== ee && ee
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ee, Pe) => ee + Pe), 0) / this.costs.length
      }
      async bindSession(ee, Pe, Ne) {
        const Me = this.binding,
          qe = this.sessionEnds;
        try {
          const ye = this.hostOf(ee);
          if (!ye.KPe()) {
            const Pe = (0, ne.d)().sampleCount,
              Ye = await Ne(Pe);
            if (this.sessionEnds !== qe) return this.keepRendererOfEndedSession(ee, ye, Ye, Pe, Me), Pe;
            if (!ye.YPe(Ye)) throw new Error("the page has a renderer already");
            (0, Je.D)(performance.now()), this.samples = Pe, (0, we.e)((0, Ve.x)(ee))
          }
          if (!ye.attach(Pe)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Me && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ee, Pe, Ne, Me, qe) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== qe) try {
          Ne.free()
        } catch (ye) {
          console.warn(`${Ge} an ended session's renderer didn't free`, ye)
        } else Pe.YPe(Ne) && ((0, Je.D)(performance.now()), this.samples = Me, (0, we.e)(this.registryOf(ee)))
      }
      async beginSession() {
        var ee;
        let Pe = () => {};
        const Ne = new Promise((ee => {
          Pe = ee
        }));
        this.binding = {
          done: Ne,
          release: Pe
        }, await (null === (ee = this.opening) || void 0 === ee ? void 0 : ee.catch((() => null)));
        const Me = this.pageCanvas;
        return this.pageCanvas = null, Me
      }
      endSession(ee) {
        var Pe, Ne;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = ee, this.endBinding(), ee) {
          try {
            var Me;
            null === (Me = this.host) || void 0 === Me || Me.detach()
          } catch (qe) {
            return void console.warn(`${Ge} the session's core kept the page's renderer`, qe)
          }!0 === (null === (Pe = this.host) || void 0 === Pe ? void 0 : Pe.attached()) && console.warn(`${Ge} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Ne = this.host) || void 0 === Ne ? void 0 : Ne.KPe()) && (0, we.e)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(ee) {
        return this.idleListeners.add(ee), this.noteIdle(), () => {
          this.idleListeners.delete(ee)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const ee = [...this.idleListeners];
        this.idleListeners.clear();
        for (const Ne of ee) try {
          Ne()
        } catch (Pe) {
          console.warn(`${Ge} a wait for the previews to close threw`, Pe)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const ee = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, we.e)(null);
        try {
          null === ee || void 0 === ee || ee.free()
        } catch (Pe) {
          console.warn(`${Ge} the previews' host didn't free as the core recycled`, Pe)
        }
        return !0
      }
      endBinding() {
        var ee;
        null === (ee = this.binding) || void 0 === ee || ee.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(ee, Pe, Ne, Me) {
        const qe = await this.renderingHost(),
          ye = this.module;
        if (null === qe || null === ye) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(qe), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(ye)
        }));
        const Ye = this.nextId++,
          te = this.deps.createCanvas(),
          [le, se] = (0, ge.d)(Pe, Ne, this.deps.dpr(), Me);
        te.width = le, te.height = se;
        if (!this.guarded((() => (ye.q_(Ye, te), qe.open(Ye, le, se, ee))))) throw this.hostCall(void 0, (() => {
          ye.l_(Ye)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Qe = new lP(this, qe, Ye, te, [le, se], this.deps);
        return this.previews.set(Ye, Qe), this.startFrames(), Qe
      }
      prefetch(ee) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ee) : Promise.resolve(this.module)).then((async Pe => {
          null !== Pe && (await (null === ee || void 0 === ee ? void 0 : ee("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ee) {
        return this.prefetchedOr(ee, this.deps.fetchModel)
      }
      imageFile(ee) {
        return this.prefetchedOr(ee, Me.y)
      }
      prefetchedOr(ee, Pe) {
        const Ne = this.prefetchedFiles.get(ee);
        return void 0 === Ne ? Pe(ee) : Ne.catch((() => Pe(ee)))
      }
      async prefetchPlayerFiles() {
        const ee = this.deps.playerFile().then((ee => this.deps.files.url(ee))),
          Pe = await Promise.all([ee, this.deps.images.lifeformAtlasUrl(ke.c)]).catch((() => null));
        if (null === Pe) return;
        const [Ne, Me] = Pe, qe = (ee, Pe) => {
          if (null === ee) return;
          const Ne = Pe(ee);
          this.prefetchedFiles.set(ee, Ne), Ne.catch((() => {
            this.prefetchedFiles.delete(ee)
          }))
        };
        qe(Ne, (ee => this.modelFile(ee))), qe(Me, (ee => this.imageFile(ee)))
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
      buildModel(ee, Pe) {
        return this.startModels(), this.models.then((Ne => Ne(ee, Pe))).then((ee => this.unavailable ? new Promise((() => {})) : ee))
      }
      restartModelsIfFailed() {
        const ee = [...this.previews.values()].some((ee => !ee.idleParked));
        !this.unavailable || this.modelsRestarted || ee || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ee) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Ge} the model workers didn't start: models won't draw in the previews`, ee))
      }
      called(ee) {
        return 0 !== ee && this.logError(ee, 0), ee
      }
      closePreview(ee) {
        this.previews.delete(ee.id), null !== this.module && ee.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(ee) {
        if (null !== this.module && this.module !== ee) throw new Error("a second renderer module on one page");
        return this.module = ee, null === this.host && (this.host = this.guarded((() => new ee.B5)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ee
        } = this;
        null !== ee && this.outsideCall("the game's start or end", (() => {
          ee.vPe(this.deps.game.inGame())
        }))
      }
      takeShaderPack(ee) {
        return this.shaderPackCall = ee, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: ee,
          shaderPackCall: Pe
        } = this;
        null !== ee && null !== Pe && (this.outsideCall("the shader pack's hand-over", (() => {
          Pe(ee) || console.warn(`${Ge} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(ee, Pe) {
        try {
          this.hostCall(void 0, Pe)
        } catch (Ne) {
          this.stop(`${ee} threw: ${(0,Te.l)(Ne)}`), console.warn(`${Ge} the previews stopped: ${ee} threw`, Ne)
        }
      }
      async loadAnimations(ee) {
        const Pe = Ye(null),
          Ne = this.module;
        try {
          Pe.wasm = null === Ne ? Pe.wasm : this.hostCall(Pe.wasm, (() => Ne.gR()))
        } catch {}
        let Me, qe;
        try {
          Me = await this.fetchAnimationTable()
        } catch (ye) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: ye
          }, Pe)
        }
        if (!this.settleIfTrapped()) {
          try {
            qe = ee.WPe(Me)
          } catch (ye) {
            if (this.stopIfTrapped(ye)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: ye
            }, Pe)
          }
          qe || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Pe)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = re, null;
        const ee = this.host;
        return null !== ee && this.guarded((() => ee.KPe())) ? ee : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var ee;
        const Pe = null !== (ee = this.module) && void 0 !== ee ? ee : await this.loadModule();
        if (null === Pe) return this.noHostWhy = YP, null;
        const Ne = this.hostOf(Pe),
          Me = () => this.guarded((() => Ne.KPe()));
        if (Me()) return Ne;
        const qe = (0, Je.U)();
        if (null !== qe || (0, Je.g)()) return this.noHostWhy = null !== qe ? `its renderer was lost at home: ${qe.why}` : "it is reloading", null;
        const ye = this.deps.createCanvas();
        ye.width = 1, ye.height = 1;
        const Ye = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = re, null;
        const te = (0, ne.d)().sampleCount;
        let le;
        try {
          le = await (0, Ve.H)(Pe, "previewRenderer", ye, te, Ee.c, Ye)
        } catch (se) {
          throw se instanceof We.d ? this.stopForTrap(se) : (0, Ve.F)(se) && await this.deps.onRenderFailed("start_failed", se), se
        }
        return this.guarded((() => Ne.YPe(le))) ? ((0, Je.D)(performance.now()), this.samples = te, this.pageCanvas = ye, (0, we.e)(this.registryOf(Pe)), Ne) : Me() ? Ne : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const ee of this.previews.values())
          if (!ee.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ee, Pe) {
        for (const te of this.previews.values()) te.feed();
        if (this.stopped) return;
        this.module.R_(this.deps.heldLow()), Ue.d.beforeFrame(this.module, Pe);
        const Ne = this.deps.now(),
          Me = ee.frame(Pe),
          qe = this.deps.now() - Ne + ee.VPe();
        this.costs.push(qe), this.costs.length > 120 && this.costs.shift();
        const ye = 0 !== (256 & Me),
          Ye = 255 & Me;
        this.lastFrameDrew = 0 !== (512 & Me), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & Me);
        for (const te of this.previews.values()) {
          if (this.stopped) return;
          te.collect(ye)
        }
        if (!this.stopped) {
          if (0 !== (512 & Me) && this.deps.onDrew(qe), ye) {
            const Pe = ee.TPe();
            for (let ee = 0; ee + 1 < Pe.length; ee += 2) Pe[ee] === de.K.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(Pe[ee], Pe[ee + 1])
          }
          if (Ye === Oe) {
            const Pe = ee.ZPe(),
              Ne = Pe[2] === de.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Ne})`), void this.deps.onRenderFailed(Ne, void 0, Pe[1], Pe[2] === de.ed.RESTORE_LOST)
          }
          if (Ye === ce) return this.stop(`renderer error ${ee.FPe()} (detail ${ee.SPe()})`), void this.deps.onFatal(ee.FPe(), ee.SPe());
          if (Ye === ae) return this.stop("the page's renderer went with its session"), void console.warn(`${Ge} the previews stopped: the page's renderer went with its session`);
          (0, ue.e)(Pe), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? re : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Je.g)() && null === (0, Je.U)()
      }
      get isTrapped() {
        return null !== this.module && ((0, We.h)(this.module) || "failed" === (0, me.w)())
      }
      hostCall(ee, Pe) {
        if (this.settleIfTrapped()) return ee;
        try {
          return Pe()
        } catch (Ne) {
          if (this.stopIfTrapped(Ne)) return ee;
          throw Ne
        }
      }
      guarded(ee) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ee()
        } catch (Pe) {
          throw this.stopIfTrapped(Pe), Pe
        }
      }
      registryOf(ee) {
        return {
          N_: (Pe, Ne) => {
            this.hostCall(void 0, (() => {
              ee.N_(Pe, Ne)
            }))
          },
          Y_: Pe => {
            this.hostCall(void 0, (() => {
              ee.Y_(Pe)
            }))
          },
          ...void 0 === ee.y_ ? {} : {
            y_: (Pe, Ne) => {
              this.hostCall(void 0, (() => {
                var Me;
                null === (Me = ee.y_) || void 0 === Me || Me.call(ee, Pe, Ne)
              }))
            }
          },
          ...void 0 === ee.I5 ? {} : {
            I5: Pe => {
              this.hostCall(void 0, (() => {
                var Ne;
                null === (Ne = ee.I5) || void 0 === Ne || Ne.call(ee, Pe)
              }))
            }
          },
          ...void 0 === ee.fPe ? {} : {
            fPe: (Pe, Ne, Me, qe) => {
              this.hostCall(void 0, (() => {
                var ye;
                null === (ye = ee.fPe) || void 0 === ye || ye.call(ee, Pe, Ne, Me, qe)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(re), (0, we.e)(null)), !0)
      }
      stopIfTrapped(ee) {
        return !(null === this.module || !(0, We.k)(this.module, ee)) && (this.stopForTrap(ee), !0)
      }
      stopForTrap(ee) {
        this.stop(`their module trapped: ${(0,Te.l)(ee)}`), (0, we.e)(null), (0, oe.c)("previews", ee)
      }
      stop(ee) {
        this.stopped = !0, this.stopCause ??= ee;
        for (const Pe of this.previews.values()) Pe.abandon();
        this.noteIdle()
      }
      logError(ee, Pe) {
        const Ne = `${ee}:${Pe}`;
        this.loggedErrors.has(Ne) || (this.loggedErrors.add(Ne), console.warn(`${Ge} error ${ee} (detail ${Pe})`))
      }
    }
    let QP = null;

    function xP() {
      return QP ??= new sP(function() {
        const ee = (0, Ke.s)(he.clientSideServerUrls.staticUrl, {
          packUrl: ee => {
            var Pe, Ne;
            return null !== (Pe = null === (Ne = ke.e.current) || void 0 === Ne ? void 0 : Ne.modelUrl(ee)) && void 0 !== Pe ? Pe : null
          }
        });
        return {
          loadModule: tP,
          startModels: async ee => {
            const {
              pageModelPool: Pe
            } = await Ne.e(62).then((() => Ne(56078))), {
              pool: Me
            } = Pe(ee);
            return (ee, Pe) => Me.build(ee, Pe)
          },
          fetchAnimations: async () => te(await (0, Me.y)(MP())),
          playerFile: async () => (await (0, Ke.p)()).PLAYER_FILE,
          onAnimationsFailed: (ee, Pe) => {
            le("previewAnimations", MP(), ee, Pe)
          },
          provideBuiltInAnimationPack: ee => {
            Re().provide(ee)
          },
          openExtras: Je.M,
          files: ee,
          images: (0, ke.h)((0, Se.l)(ee.url), (() => ke.e.current)),
          pack: ke.e,
          game: De.d,
          fetchModel: ee => (0, Ke.i)(ee),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ee => requestAnimationFrame(ee),
          cancelFrame: ee => {
            cancelAnimationFrame(ee)
          },
          onRenderFailed: qP,
          onFatal: (ee, Pe) => {
            console.error(`${Ge} the previews stopped: renderer error ${ee} (detail ${Pe})`)
          },
          onDeviceLost: () => {
            (0, Je.Q)() === Ae.d.webgpu && ((0, Fe.e)((0, me.N)() ? (0, Ve.gb)((0, me.A)()) : null), He.C.lost(), Ue.d.lost((0, me.N)() ? (0, me.A)() : null))
          },
          onDrew: ee => {
            He.C.drew(), (0, Ze.v)(ee)
          },
          frameDue: Ze.A,
          heldLow: Ze.z
        }
      }()), QP
    }
    var RP = Ne(746),
      LP = Ne(41709);
    const mP = {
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
      hP = "[bloxd-previews]";

    function uP(ee, Pe) {
      const {
        canvas: Ne
      } = Pe;
      Ne.style.width = "100%", Ne.style.height = "100%", Ne.style.display = "block", ee.appendChild(Ne)
    }

    function HP(ee) {
      const Pe = ee.getBoundingClientRect();
      return [Pe.width, Pe.height]
    }
    const XP = new WeakSet;

    function dP(ee) {
      const Pe = (0, LP.i)(ee),
        Ne = null === Pe ? -1 : FP(Pe);
      return -1 !== Ne ? Ne : (XP.has(ee) || (XP.add(ee), console.warn(`${hP} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function VP(ee) {
      return null === ee ? -1 : FP(ee)
    }

    function FP(ee) {
      var Pe;
      return null !== (Pe = mP[ee]) && void 0 !== Pe ? Pe : -1
    }
    var SP = Ne(45523),
      ZP = Ne(38968),
      jP = Ne(46251);
    const KP = function(ee, Pe) {
        const Ne = jP.COSMETIC_MODEL_KEYS.get(ee);
        if (void 0 === Ne) return console.warn(`[bloxd-previews] scene model ${ee} isn't a Player attachment model`), null;
        return {
          model: Ne,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: Pe
        }
      }("preview_scene", -.35),
      zP = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class WP {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ee, Pe) {
        const Ne = void 0 === ee ? null : (0, ZP.g)(ee),
          Me = void 0 === Pe ? null : (0, ZP.d)(Pe);
        return Ne === this.pet && Me === this.aura || (this.pet = Ne, this.aura = Me, this.companions = {
          pet: Ne && kP(Ne),
          aura: Me && DP(Me)
        }), this.companions
      }
    }

    function kP(ee) {
      var Pe;
      const Ne = jP.COSMETIC_MODEL_KEYS.get(ee.model);
      if (void 0 === Ne) return console.warn(`[bloxd-previews] pet model ${ee.model} isn't a Player attachment model`), null;
      const {
        scale: Me,
        followOffset: qe,
        yawOffset: ye,
        bobAmplitude: Ye,
        bobHz: te,
        clips: le
      } = ee;
      return {
        model: Ne,
        scale: Me,
        offset: qe,
        yawOffset: ye,
        bobAmplitude: Ye,
        bobHz: te,
        flyClip: null !== (Pe = null === le || void 0 === le ? void 0 : le.fly) && void 0 !== Pe ? Pe : null
      }
    }

    function DP(ee) {
      const {
        opts: Pe,
        half: Ne
      } = (0, SP.b)(ee);
      return {
        opts: JSON.stringify(Pe),
        offset: ee.offset,
        half: Ne
      }
    }
    var JP = Ne(5667),
      vP = Ne(41278),
      pP = Ne(45526),
      AP = Ne(6316);
    const nP = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class UP {
      constructor(ee, Pe, Ne, Me, qe) {
        this.onDrawn = qe, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, ee(Ne.width, Me[1], Me).then((ee => {
          if (this.closed) return void ee.close();
          uP(Pe, ee);
          const {
            style: Ne
          } = ee.canvas;
          Ne.position = "absolute", Ne.top = "0", Ne.visibility = "hidden", this.preview = ee, this.apply()
        })).catch((ee => {
          console.error(`${hP} couldn't open a lineup figure`, ee)
        }))
      }
      isDrawn(ee) {
        return this.loaded && this.given === ee
      }
      update(ee, Pe, Ne, Me, qe, ye) {
        this.figure = ee, this.emote = Pe, this.shown = Ne, this.order = Me, this.span = qe, this.lineup = ye, this.apply()
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.preview) || void 0 === ee || ee.close(), this.preview = null
      }
      apply() {
        var ee;
        const {
          preview: Pe,
          figure: Ne,
          lineup: Me
        } = this;
        if (null === Pe || null === Ne) return;
        this.given !== Ne ? (this.given = Ne, this.loaded = !1, this.setFigure(Pe, Ne), Pe.untilSettled().then((() => {
          this.given !== Ne || this.closed || Pe.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(Pe, Ne);
        const {
          left: qe,
          width: ye
        } = this.span;
        Pe.resize(ye, Me[1], Me);
        const {
          style: Ye
        } = Pe.canvas;
        Ye.top = -(null !== (ee = Ne.lift) && void 0 !== ee ? ee : 0) * Me[1] + "px", Ye.left = `${qe}px`, Ye.width = `${ye}px`, Ye.zIndex = this.order, Ye.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(ee, Pe) {
        var Ne;
        this.givenEmote = this.emote;
        const Me = null === Pe.aK ? 0 : null !== (Ne = (0, AP.c)(Pe.aK)) && void 0 !== Ne ? Ne : 0,
          qe = null === this.emote ? dP(Pe.animation) : VP(this.emote);
        ee.setFigure(function(ee) {
          return JSON.stringify(Object.fromEntries(ee.cosmetics))
        }(Pe), Me, qe, Pe.size)
      }
    }
    class wP {
      constructor(ee, Pe) {
        this.open = Pe, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = HP(ee), this.layer = document.createElement("div");
        const {
          style: Ne
        } = this.layer;
        Ne.position = "relative", Ne.isolation = "isolate", Ne.overflow = "hidden", Ne.width = "100%", Ne.height = "100%", Ne.pointerEvents = "none", ee.appendChild(this.layer)
      }
      show(ee) {
        this.view = ee, this.place()
      }
      resize(ee, Pe) {
        this.size = [ee, Pe], this.place()
      }
      close() {
        for (const ee of this.figures) ee.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ee,
          shown: Pe,
          emotes: Ne
        } = this.view;
        for (const qe of this.figures.splice(ee.length)) qe.close();
        const {
          size: Me
        } = this;
        ee.forEach(((qe, ye) => {
          var Ye, te;
          const le = function(ee, Pe, Ne, Me) {
            let [qe, ye] = Me;
            const Ye = (ee + .5) * qe / Pe,
              te = Math.min(Math.max(qe / Pe, 2 * Ne * ye), 2 * Math.max(Ye, qe - Ye));
            return {
              left: Ye - te / 2,
              width: te
            }
          }(ye, ee.length, function(ee) {
            let {
              animation: Pe,
              size: Ne
            } = ee;
            const {
              aimed: Me,
              ready: qe
            } = nP;
            return (dP(Pe) === mP.gunAimed ? Me : qe) * Ne
          }(qe), Me);
          this.figures[ye] ??= new UP(this.open, this.layer, le, Me, (() => {
            this.checkDrawn()
          })), this.figures[ye].update(qe, null !== (Ye = null === Ne || void 0 === Ne ? void 0 : Ne[ye]) && void 0 !== Ye ? Ye : null, null !== (te = Pe[ye]) && void 0 !== te && te, function(ee, Pe) {
            return String(Math.round(1e3 * ee) + Pe)
          }(qe.size, ye), le, Me)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ee
        } = this;
        var Pe;
        ee.figures.every(((Pe, Ne) => !ee.shown[Ne] || this.figures[Ne].isDrawn(Pe))) && this.drawnView !== ee && (this.drawnView = ee, null === (Pe = ee.onDrawn) || void 0 === Pe || Pe.call(ee))
      }
    }
    const EP = new Uint32Array(5);

    function TP(ee) {
      return RP.f.indexOf(ee)
    }
    class oP {
      constructor(ee, Pe) {
        this.preview = ee, this.showView = Pe
      }
      show(ee) {
        this.showView(this.preview, ee)
      }
      resize(ee, Pe) {
        this.preview.resize(ee, Pe)
      }
      close() {
        this.preview.close()
      }
    }
    class gP {
      constructor(ee) {
        this.preview = ee, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = EP, this.tunings = new WP, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, JP.e)(ee, (() => {
          var ee;
          return null !== (ee = this.zoom) && void 0 !== ee ? ee : JP.d
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => ee.canvas,
          captureFrame: Pe => (0, pP.d)((() => ee.isClosed ? null : ee.canvas), Ze.c, Pe),
          isolateHead: () => {
            console.warn(`${hP} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${hP} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${hP} fitOutfit: noa's character preview only`)
          },
          drawAt: Pe => {
            ee.drawAt(Pe)
          }
        }, this.apply(), this.ready = ee.untilSettled().then((() => {
          if (ee.isStopped) throw new Error(`${hP} the previews stopped before the character drew: ${ee.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ee, Pe) {
        this.cosmetics[ee] = Pe, this.apply()
      }
      setArmour(ee) {
        ee.length === this.armour.length && ee.every(((ee, Pe) => ee === this.armour[Pe])) || (this.armour = ee, this.apply())
      }
      showScene(ee) {
        if (ee !== this.sceneShown && (this.sceneShown = ee, this.preview.setScene(ee ? KP : null), ee)) {
          const {
            alpha: ee,
            beta: Pe,
            radius: Ne
          } = zP;
          this.preview.setOrbit({
            alpha: ee,
            beta: Pe,
            radius: Ne
          })
        }
      }
      setParked(ee) {
        this.preview.setParked(ee)
      }
      setStill(ee) {
        this.preview.setStill(ee)
      }
      setNametag(ee) {
        var Pe;
        if (this.nametag = ee, null === (Pe = this.stopRasteringNametag) || void 0 === Pe || Pe.call(this), this.stopRasteringNametag = null, null === ee || void 0 === ee || !ee.name) return void this.preview.setNametag("", "null", "null");
        const Ne = () => {
          this.preview.setNametag(ee.name, JSON.stringify(ee.nameColour), JSON.stringify(ee.ranks))
        };
        vP.k.untilLoadedFor(ee.name).then((() => {
          this.nametag !== ee || this.preview.isClosed || (Ne(), this.stopRasteringNametag = (0, vP.h)(Ne))
        }))
      }
      playEmote(ee) {
        null === ee || ee !== this.emote ? (this.emote = ee, this.apply()) : this.preview.replay()
      }
      untilDrawn(ee) {
        return this.preview.untilSettled()
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(ee) {
        let {
          yaw: Pe,
          pitch: Ne,
          radius: Me
        } = ee;
        const qe = this.preview.orbit;
        null !== qe && this.preview.setOrbit({
          alpha: Pe,
          beta: Ne,
          radius: null !== Me && void 0 !== Me ? Me : qe.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(ee) {
        this.zoom = ee;
        const Pe = this.preview.orbit;
        null !== ee && null !== Pe && this.preview.setOrbit({
          ...Pe,
          radius: ee.radius
        })
      }
      resize(ee, Pe, Ne) {
        this.preview.resize(ee, Pe, void 0, Ne)
      }
      close() {
        var ee;
        null === (ee = this.stopRasteringNametag) || void 0 === ee || ee.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, VP(this.emote));
        const ee = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        ee !== this.companions && (this.companions = ee, this.preview.setCompanions(ee))
      }
    }

    function GP(ee, Pe) {
      let {
        mobType: Ne,
        variation: Me,
        animation: qe
      } = Pe;
      ee.setMob(TP(Ne), null !== Me && void 0 !== Me ? Me : "", 1, dP(qe))
    }

    function rP(ee, Pe) {
      let {
        mobType: Ne,
        variation: Me,
        metaInfo: qe,
        tamed: ye
      } = Pe;
      ee.setPet(TP(Ne), Me, qe, ye)
    }
    const BP = {
      player: fe,
      store: Ie,
      showcase: ie
    };
    class CP {
      constructor(ee) {
        this.page = ee, this.client = "wasm"
      }
      async openMob(ee) {
        return new oP(await this.open(ee, Ce), GP)
      }
      async openPet(ee) {
        return new oP(await this.open(ee, Ce), rP)
      }
      openMobLineup(ee) {
        return new wP(ee, ((ee, Pe, Ne) => this.page.openPreview(Ce, ee, Pe, Ne)))
      }
      async openCharacter(ee, Pe) {
        return new gP(await this.open(ee, BP[Pe]))
      }
      async open(ee, Pe) {
        const [Ne, Me] = HP(ee), qe = await this.page.openPreview(Pe, Ne, Me);
        return uP(ee, qe), qe
      }
    }
  },
  55025: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55033: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  43978: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43965: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43970: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43962: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43974: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);