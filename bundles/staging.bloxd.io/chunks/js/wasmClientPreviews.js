export const id = 87;
export const ids = [87];
export const modules = {
  46026: (UU, jU, eU) => {
    function nU(UU) {
      return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
    }

    function FU(UU) {
      const jU = UU.particles;
      return {
        opts: {
          texture: jU.texture,
          capacity: jU.capacity,
          minLifeTime: jU.minLifeTime,
          maxLifeTime: jU.maxLifeTime,
          minSize: jU.minSize,
          maxSize: jU.maxSize,
          minEmitPower: jU.minEmitPower,
          maxEmitPower: jU.maxEmitPower,
          emitRate: jU.emitRate,
          gravity: nU(jU.gravity),
          dir1: nU(jU.dir1),
          dir2: nU(jU.dir2),
          colorGradients: jU.colorGradients,
          blendMode: jU.blendMode
        },
        half: [jU.width / 2, jU.height / 2, jU.depth / 2]
      }
    }
    eU.d(jU, {
      e: () => FU
    })
  },
  45227: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU,
      f: () => TU,
      h: () => KU
    });
    var nU = eU(144);
    const FU = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let OU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      pU = FU;
    new Map, new Map, new Map;

    function KU(UU) {
      var jU;
      return null !== (jU = (0, nU.c)(OU, UU)) && void 0 !== jU ? jU : null
    }

    function TU(UU) {
      var jU;
      return null !== (jU = (0, nU.c)(pU, UU)) && void 0 !== jU ? jU : null
    }

    function wU(UU, jU) {
      const eU = UU[jU];
      return void 0 === eU || null === ("pet" === jU ? KU(eU) : TU(eU)) ? null : eU
    }
  },
  42143: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => OU
    });
    const nU = new WeakMap;

    function FU(UU, jU) {
      return nU.set(UU, jU), UU
    }

    function OU(UU) {
      var jU;
      return null !== (jU = nU.get(UU)) && void 0 !== jU ? jU : null
    }
  },
  46033: (UU, jU, eU) => {
    function nU(UU, jU, eU) {
      return new Promise((nU => {
        const FU = setTimeout((() => {
            OU(), nU(null)
          }), eU),
          OU = jU((() => {
            clearTimeout(FU);
            const jU = UU();
            nU(null === jU ? null : function(UU) {
              if (0 === UU.width || 0 === UU.height) return null;
              const jU = document.createElement("canvas");
              jU.width = UU.width, jU.height = UU.height;
              const eU = jU.getContext("2d");
              return eU ? (eU.drawImage(UU, 0, 0), jU) : null
            }(jU))
          }))
      }))
    }
    eU.d(jU, {
      c: () => nU
    })
  },
  41631: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      c: () => OU
    });
    const nU = 4e5,
      FU = 2;

    function OU(UU, jU, eU) {
      let [OU, pU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, jU], KU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nU, TU = Math.min(Number.isFinite(eU) && eU > 0 ? eU : 1, FU);
      const wU = Math.max(0, OU, UU) * Math.max(0, pU, jU) * TU * TU;
      return wU > KU && (TU *= Math.sqrt(KU / wU)), [Math.max(1, Math.floor(Math.max(0, UU) * TU)), Math.max(1, Math.floor(Math.max(0, jU) * TU))]
    }
  },
  41626: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => RU,
      E: () => SU,
      d: () => ZU,
      e: () => tU,
      g: () => BU,
      h: () => cU,
      k: () => DU,
      o: () => LU,
      p: () => HU,
      t: () => rU,
      x: () => NU,
      z: () => XU
    });
    var nU = eU(7332);
    const FU = 30,
      OU = 4,
      pU = 10,
      KU = 5,
      TU = 3;
    let wU = 0,
      qU = [],
      uU = !1,
      AU = !1,
      lU = null,
      JU = !1,
      WU = Number.NEGATIVE_INFINITY,
      aU = [],
      zU = [],
      fU = [];

    function tU() {
      0 === wU && (uU = !1, AU = !1, lU = null, JU = !1), wU++;
      let UU = !1;
      return () => {
        UU || (UU = !0, wU--)
      }
    }

    function HU() {
      var UU;
      let jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FU,
        eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      wU + qU.length === 0 && (uU = !1);
      const nU = {
        fps: jU,
        costAware: null !== (UU = eU.costAware) && void 0 !== UU && UU
      };
      return nU.costAware && !qU.some(oU) && (zU = []), qU.push(nU), () => {
        const UU = qU.indexOf(nU);
        UU >= 0 && qU.splice(UU, 1)
      }
    }

    function DU(UU) {
      UU && !AU && (AU = !0, lU = performance.now())
    }

    function RU() {
      return lU
    }

    function LU(UU) {
      JU = UU
    }

    function SU() {
      return JU
    }

    function cU(UU) {
      uU = UU
    }

    function NU() {
      return wU > 0
    }

    function XU(UU) {
      if ((0, nU.d)(UU), wU + qU.length > 0) {
        const jU = EU() ? zU.length < TU ? 0 : Math.min(...zU) : 0;
        if (uU || UU - WU < function(UU, jU) {
            return Math.max(1e3 / UU, pU * jU)
          }(Math.min(wU > 0 ? FU : 1 / 0, ...qU.map((UU => UU.fps))), jU) - OU) return !1
      }
      return WU = UU, !0
    }

    function oU(UU) {
      return UU.costAware
    }

    function EU() {
      return 0 === wU && qU.length > 0 && qU.every(oU)
    }

    function BU() {
      const UU = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return fU.push(UU), () => (fU = fU.filter((jU => jU !== UU)), UU)
    }

    function ZU(UU) {
      return aU.push(UU), () => {
        aU = aU.filter((jU => jU !== UU))
      }
    }

    function rU(UU) {
      EU() && (zU.push(UU), zU.length > KU && zU.shift());
      for (const nU of fU) nU.draws++, nU.costMs += UU, nU.maxMs = Math.max(nU.maxMs, UU);
      if (0 === aU.length) return;
      const jU = aU;
      aU = [];
      for (const nU of jU) try {
        nU()
      } catch (eU) {
        console.warn("[bloxd-previews] an after-draw callback threw", eU)
      }
    }
  },
  55708: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      WasmPreviewHost: () => Cj,
      pageBuiltInAnimationPack: () => AU,
      pagePreviews: () => uj,
      previewModule: () => ej
    });
    var nU = eU(3470),
      FU = eU(785);
    const OU = "[bloxd-wasm-client]";

    function pU(UU) {
      const jU = {
        wasm: "unknown",
        client: String(FU.b)
      };
      try {
        var eU;
        jU.wasm = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.RA()) && void 0 !== eU ? eU : jU.wasm
      } catch {}
      return jU
    }
    async function KU(UU) {
      if (UU.length < 2 || 31 !== UU[0] || 139 !== UU[1]) return UU;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: jU
        } = await Promise.resolve().then((() => eU(5943)));
        return jU(UU)
      }
      const jU = new Blob([UU]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(jU).arrayBuffer())
    }

    function TU(UU, jU, nU, FU) {
      Promise.resolve().then((() => eU(41900))).then((eU => {
        let {
          reportDataLoadFailure: OU
        } = eU;
        OU(UU, jU, nU, FU)
      }), (jU => {
        console.warn(`${OU} ${UU} didn't load, and the report couldn't be sent`, nU.error, jU)
      }))
    }
    const wU = [3e4, 12e4, 3e5];
    class qU {
      constructor(UU) {
        this.deps = UU, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((UU => {
          this.resolveSet = UU
        }))
      }
      provide(UU) {
        return this.loading ??= this.load(UU), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(UU) {
        if (null !== this.setBytes) {
          if (UU.r_(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const jU = this.instance,
          eU = pU(UU),
          nU = await async function(UU, jU) {
            let eU;
            try {
              eU = await UU()
            } catch (nU) {
              return {
                stage: "fetch",
                error: nU
              }
            }
            try {
              return jU(eU) ? null : {
                stage: "decode",
                error: null
              }
            } catch (nU) {
              return {
                stage: "decode",
                error: nU
              }
            }
          }((() => this.deps.fetch()), (eU => {
            if (jU !== this.instance) return this.setBytes = eU, !0;
            const nU = UU.r_(eU);
            return nU && (this.setBytes = eU, this.resolveSet(eU)), nU
          }));
        if (null !== nU && jU === this.instance) {
          if ("fetch" === nU.stage) {
            this.loading = null;
            const eU = wU[this.retries++];
            void 0 !== eU && this.deps.later((() => {
              jU === this.instance && this.provide(UU)
            }), eU)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(nU, eU))
        }
      }
    }
    let uU = null;

    function AU() {
      return uU ??= new qU({
        fetch: async () => KU(await (0, nU.x)(lU(), {
          priority: "low"
        })),
        onFailed: (UU, jU) => {
          TU("builtInAnimations", lU(), UU, jU)
        },
        later: (UU, jU) => {
          setTimeout(UU, jU)
        }
      }), uU
    }

    function lU() {
      return eU(55717)
    }
    var JU = eU(3467),
      WU = eU(1538),
      aU = eU(1040),
      zU = eU(1032),
      fU = eU(2534),
      tU = eU(7964),
      HU = eU(41807),
      DU = eU(41858),
      RU = eU(44363),
      LU = (eU(41928), eU(41626));
    var SU = eU(41988),
      cU = eU(41998),
      NU = eU(42001),
      XU = eU(41826),
      oU = eU(44403),
      EU = eU(44411),
      BU = eU(41801),
      ZU = eU(44247),
      rU = eU(44298),
      YU = eU(42025),
      IU = eU(44312),
      GU = eU(44304),
      hU = eU(44370),
      VU = eU(41670),
      yU = eU(41593),
      iU = eU(3462),
      gU = eU(41631);
    const QU = "[bloxd-previews]",
      CU = "their module trapped elsewhere",
      mU = "it has no renderer build",
      kU = 0,
      sU = 1,
      bU = 2,
      MU = 3,
      xU = 1,
      vU = 2,
      PU = 3,
      dU = 0,
      Uj = 1,
      jj = 2;

    function ej(UU) {
      const jU = UU,
        eU = (0, HU.lb)(UU),
        nU = (0, HU.E)(UU);
      return null !== eU && null !== nU && "function" === typeof jU.R_ && "function" === typeof jU.N_ && "function" === typeof jU.B_ && "function" === typeof jU.Y_ ? jU : null
    }

    function nj() {
      return eU(55725)
    }
    async function Fj(UU, jU, nU) {
      var FU;
      let OU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === UU && (0, BU.H)();
      const KU = await (0, BU.Y)();
      if (null === KU || (0, HU.G)(KU) || (0, BU.g)()) return;
      const TU = "webgpu" === KU.backend;
      if (!TU && "lost" !== UU) return;
      const wU = TU && (0, zU.s)(KU.adapter, null !== nU && void 0 !== nU ? nU : null, "lost" === UU, OU),
        qU = null !== (FU = "lost" === UU ? (0, DU.n)((0, JU.R)() ? (0, HU.lb)((0, JU.D)()) : null) : void 0) && void 0 !== FU ? FU : jU,
        uU = TU ? (0, HU.Ab)(UU, void 0, (0, DU.e)(qU)) : (0, fU.m)() ? null : fU.e;
      if (null === uU) {
        (0, BU.A)();
        try {
          await async function(UU, jU, nU, FU, OU) {
            let {
              restoreLost: KU,
              adapterRemembered: TU
            } = OU;
            const wU = (0, JU.R)(),
              {
                flushCrashReports: qU,
                reportRenderReload: uU
              } = await Promise.resolve().then((() => eU(41900)));
            uU(UU.backend, FU, pU(wU ? (0, JU.D)() : null), {
              from: "home",
              cause: jU,
              restoreLost: KU,
              adapterRemembered: TU,
              hiddenRestores: GU.b.restored,
              ...Oj(UU, jU, nU)
            }), await qU(rU.c)
          }(KU, UU, qU, null !== nU && void 0 !== nU ? nU : "start_failed" === UU ? 0 : 1, {
            restoreLost: OU,
            adapterRemembered: wU
          })
        } catch (lU) {
          console.warn(`${QU} ${KU.backend} failed at home (${UU}), and its report couldn't be sent`, lU)
        }(0, rU.i)()
      } else {
        var AU;
        const jU = Oj(KU, UU, qU),
          nU = `${TU?"WebGPU":"WebGL"} failed at home (${UU}${void 0===jU.error?"":`: ${jU.error instanceof Error?jU.error.message:(0,yU.i)(jU.error)}`}) and ${uU}`;
        console.warn(`${QU} ${nU}: the previews stop`, null !== (AU = jU.error) && void 0 !== AU ? AU : ""), (0, BU.C)({
          why: nU,
          webgpu: TU
        });
        try {
          const {
            countRenderLost: nU
          } = await Promise.resolve().then((() => eU(41900)));
          nU(UU, jU.error, jU.context)
        } catch (WU) {
          console.warn(`${QU} ${KU.backend} failed at home (${UU}), and its count couldn't be sent`, WU)
        }
      }
    }

    function Oj(UU, jU, eU) {
      let {
        adapter: nU
      } = UU;
      return {
        error: eU,
        context: {
          adapter: nU,
          boundAtMs: "start_failed" === jU ? null : (0, BU.S)(),
          indirectHangs: (0, BU.L)(),
          restoresSkipped: (0, BU.U)()
        }
      }
    }
    let pj = mU;
    async function Kj(UU) {
      if (!(0, JU.R)()) {
        await (null === UU || void 0 === UU ? void 0 : UU("renderer pick", {
          longStep: !0
        }));
        const jU = await (0, BU.Y)();
        if (null === jU) return pj = mU, null;
        if ((0, HU.G)(jU)) return pj = function(UU) {
          return (0, HU.J)(UU) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${UU.missing.join(", ")}`
        }(jU), null;
        const eU = await jU.load();
        if (await (null === UU || void 0 === UU ? void 0 : UU("renderer instantiation", {
            longStep: !0
          })), await (0, ZU.b)(eU), !(0, JU.R)()) return pj = `its ${jU.backend} renderer build didn't load`, null
      }
      const jU = ej((0, JU.D)());
      return null === jU && (pj = "its module has no previews"), jU
    }
    class Tj {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.page = UU, this.host = jU, this.id = eU, this.canvas = nU, this.size = FU, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const pU = {
            ...OU.images,
            glbUrl: UU => {
              var jU;
              return null !== (jU = this.models.drawnUrl(UU)) && void 0 !== jU ? jU : OU.images.glbUrl(UU)
            }
          },
          KU = jU => UU.modelFile(jU);
        this.images = new RU.e(pU, (UU => {
          console.warn(`${QU} image ${UU.key.kind}:${UU.key.index}:${UU.key.word} failed`, UU.error)
        }), {
          fetchFile: KU,
          fetchImage: jU => UU.imageFile(jU)
        }), UU.startModels(), this.models = new SU.k(OU.files, ((jU, eU) => UU.buildModel(jU, eU)), (UU => {
          console.warn(`${QU} model file ${UU.file} (${UU.url}) failed`, UU.error)
        }), {
          fetchFile: KU,
          onWritten: (UU, jU) => {
            this.images.glbWritten(UU, jU)
          },
          onTaken: (UU, jU) => {
            this.images.glbTaken(UU, jU)
          }
        }), this.write = (UU, jU, eU) => {
          if (this.closed) return !0;
          if (UU === SU.e) {
            const UU = new DataView(eU.buffer, eU.byteOffset, NU.d),
              nU = UU.getUint32(0, !0),
              FU = UU.getUint32(NU.e, !0),
              OU = this.page.hostCall(jj, (() => this.host.ljU(this.id, nU, jU, eU.subarray(NU.d))));
            return this.outcomes.push([FU, OU]), !0
          }
          return UU === RU.d && (this.page.hostCall(void 0, (() => {
            this.host.WjU(this.id, eU)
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
      resize(UU, jU, eU, nU) {
        if (this.closed) return;
        this.shownAt = [UU, jU, eU, nU];
        const FU = this.drawScale,
          [OU, pU] = null === FU ? (0, gU.c)(UU, jU, this.page.dpr(), eU, nU) : [Math.max(1, Math.floor(UU * FU)), Math.max(1, Math.floor(jU * FU))];
        OU === this.size[0] && pU === this.size[1] || (this.size = [OU, pU], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, OU, pU)
        })), this.changed())
      }
      drawAt(UU) {
        this.drawScale = UU, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(UU, jU, eU, nU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.DjU(this.id, UU, jU, eU, nU))))
      }
      setPet(UU, jU, eU, nU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.SjU(this.id, UU, jU, eU, nU))))
      }
      setPlayer(UU, jU, eU) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.fjU(this.id, UU, jU, eU))))
      }
      setCompanions(UU) {
        var jU;
        let {
          pet: eU,
          aura: nU
        } = UU;
        if (this.closed) return;
        const FU = null !== (jU = null === eU || void 0 === eU ? void 0 : eU.model) && void 0 !== jU ? jU : -1,
          OU = new Float64Array(eU ? [eU.scale, ...eU.offset, eU.yawOffset, eU.bobAmplitude, eU.bobHz] : []),
          pU = new Float64Array(nU ? [...nU.offset, ...nU.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var UU, jU;
          this.host.zjU(this.id, FU, OU, null !== (UU = null === eU || void 0 === eU ? void 0 : eU.flyClip) && void 0 !== UU ? UU : "", null !== (jU = null === nU || void 0 === nU ? void 0 : nU.opts) && void 0 !== jU ? jU : "", pU)
        }))
      }
      setNametag(UU, jU, eU) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.RjU(this.id, UU, jU, eU)
        })))
      }
      setFigure(UU, jU, eU, nU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.tjU(this.id, UU, jU, eU, nU))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const UU = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === UU || UU.length < 3 ? null : {
          alpha: UU[0],
          beta: UU[1],
          radius: UU[2]
        }
      }
      setOrbit(UU) {
        let {
          alpha: jU,
          beta: eU,
          radius: nU
        } = UU;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.LjU(this.id, jU, eU, nU)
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
      setParked(UU) {
        this.closed || UU === this.parked || (this.parked = UU, UU ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(UU) {
        this.closed || UU === this.still || (this.still = UU, UU || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((UU => {
          this.settled.push(UU)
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, oU.i)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, LU.p)(), this.page.wake()
      }
      endRestage() {
        var UU;
        this.restaging = !1, null === (UU = this.restageHold) || void 0 === UU || UU.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [UU, jU] of this.outcomes) {
          const eU = jU === dU ? [] : [jU === Uj ? UU : (UU | SU.g) >>> 0];
          this.models.taken(UU, eU)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(UU) {
        let jU = !1;
        if (UU) {
          const UU = this.host.XjU(this.id);
          for (const jU of UU) this.models.request(jU);
          const eU = this.host.NjU(this.id);
          eU.length > 0 && this.images.onEvent(eU), jU = UU.length > 0 || eU.length > 0
        }
        this.changedSinceFrame = !1;
        const eU = jU || this.loading;
        this.quiet = eU ? 0 : this.quiet + 1;
        const nU = performance.now(),
          FU = null === this.collectedAt ? 0 : Math.min(Math.max(nU - this.collectedAt, 0), 100);
        this.collectedAt = nU, eU ? (this.shownWhole = !1, this.unshownMs = 0) : this.page.lastFrameShown ? (this.shownWhole = !0, this.unshownMs = 0) : (this.shownWhole = !1, this.page.lastFrameDrew && (this.unshownMs += FU)), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(UU) {
        this.page.hostCall(void 0, (() => {
          const jU = this.host.close(this.id);
          jU.length > 0 && this.images.onEvent(jU), this.page.isTrapped || UU.B_(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const UU = this.settled;
        this.settled = [];
        for (const jU of UU) jU()
      }
    }
    class wj {
      constructor(UU) {
        this.deps = UU, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = mU, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: UU => {
            this.modelsFailed(UU)
          },
          onWorkerLost: UU => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${QU} a model worker was lost: ${UU}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.XA = {
          setShaderPack: (UU, jU, eU, nU, FU) => this.takeShaderPack((OU => OU.xUU(UU, jU, eU, nU, FU))),
          setShaderPackPreset: (UU, jU) => this.takeShaderPack((eU => eU.pB(UU, jU)))
        }, this.frame = UU => {
          this.frameId = null;
          const jU = this.host;
          if (!(null === jU || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(UU)) try {
              this.drawFrame(jU, UU)
            } catch (eU) {
              if (!this.stopIfTrapped(eU) && (this.stop(`their frame threw: ${(0,yU.i)(eU)}`), (0, HU.N)(eU))) return void this.deps.onRenderFailed("frames_refused", eU);
              console.warn(`${QU} the previews stopped: their frame threw`, eU)
            } else this.startFrames()
        }, UU.pack.onChange((() => {
          this.packChanged()
        })), UU.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const UU of this.previews.values()) UU.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const UU of this.previews.values()) UU.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var UU, jU;
        return null !== (UU = null === (jU = this.host) || void 0 === jU ? void 0 : jU.attached()) && void 0 !== UU && UU
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((UU, jU) => UU + jU), 0) / this.costs.length
      }
      async bindSession(UU, jU, eU) {
        const nU = this.binding,
          FU = this.sessionEnds;
        try {
          const OU = this.hostOf(UU);
          if (!OU.JjU()) {
            const jU = (0, IU.d)().sampleCount,
              pU = await eU(jU);
            if (this.sessionEnds !== FU) return this.keepRendererOfEndedSession(UU, OU, pU, jU, nU), jU;
            if (!OU.MUU(pU)) throw new Error("the page has a renderer already");
            (0, BU.F)(performance.now()), this.samples = jU, (0, hU.f)((0, HU.E)(UU))
          }
          if (!OU.attach(jU)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === nU && this.endBinding()
        }
      }
      keepRendererOfEndedSession(UU, jU, eU, nU, FU) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== FU) try {
          eU.free()
        } catch (OU) {
          console.warn(`${QU} an ended session's renderer didn't free`, OU)
        } else jU.MUU(eU) && ((0, BU.F)(performance.now()), this.samples = nU, (0, hU.f)(this.registryOf(UU)))
      }
      async beginSession() {
        var UU;
        let jU = () => {};
        const eU = new Promise((UU => {
          jU = UU
        }));
        this.binding = {
          done: eU,
          release: jU
        }, await (null === (UU = this.opening) || void 0 === UU ? void 0 : UU.catch((() => null)));
        const nU = this.pageCanvas;
        return this.pageCanvas = null, nU
      }
      endSession(UU) {
        var jU, eU;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = UU, this.endBinding(), UU) {
          try {
            var nU;
            null === (nU = this.host) || void 0 === nU || nU.detach()
          } catch (FU) {
            return void console.warn(`${QU} the session's core kept the page's renderer`, FU)
          }!0 === (null === (jU = this.host) || void 0 === jU ? void 0 : jU.attached()) && console.warn(`${QU} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (eU = this.host) || void 0 === eU ? void 0 : eU.JjU()) && (0, hU.f)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(UU) {
        return this.idleListeners.add(UU), this.noteIdle(), () => {
          this.idleListeners.delete(UU)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const UU = [...this.idleListeners];
        this.idleListeners.clear();
        for (const eU of UU) try {
          eU()
        } catch (jU) {
          console.warn(`${QU} a wait for the previews to close threw`, jU)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const UU = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, hU.f)(null);
        try {
          null === UU || void 0 === UU || UU.free()
        } catch (jU) {
          console.warn(`${QU} the previews' host didn't free as the core recycled`, jU)
        }
        return !0
      }
      endBinding() {
        var UU;
        null === (UU = this.binding) || void 0 === UU || UU.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(UU, jU, eU, nU) {
        const FU = await this.renderingHost(),
          OU = this.module;
        if (null === FU || null === OU) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(FU), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(OU)
        }));
        const pU = this.nextId++,
          KU = this.deps.createCanvas(),
          [TU, wU] = (0, gU.c)(jU, eU, this.deps.dpr(), nU);
        KU.width = TU, KU.height = wU;
        if (!this.guarded((() => (OU.N_(pU, KU), FU.open(pU, TU, wU, UU))))) throw this.hostCall(void 0, (() => {
          OU.B_(pU)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const qU = new Tj(this, FU, pU, KU, [TU, wU], this.deps);
        return this.previews.set(pU, qU), this.startFrames(), qU
      }
      prefetch(UU) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(UU) : Promise.resolve(this.module)).then((async jU => {
          null !== jU && (await (null === UU || void 0 === UU ? void 0 : UU("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(UU) {
        return this.prefetchedOr(UU, this.deps.fetchModel)
      }
      imageFile(UU) {
        return this.prefetchedOr(UU, nU.x)
      }
      prefetchedOr(UU, jU) {
        const eU = this.prefetchedFiles.get(UU);
        return void 0 === eU ? jU(UU) : eU.catch((() => jU(UU)))
      }
      async prefetchPlayerFiles() {
        const UU = this.deps.playerFile().then((UU => this.deps.files.url(UU))),
          jU = await Promise.all([UU, this.deps.images.lifeformAtlasUrl(oU.e)]).catch((() => null));
        if (null === jU) return;
        const [eU, nU] = jU, FU = (UU, jU) => {
          if (null === UU) return;
          const eU = jU(UU);
          this.prefetchedFiles.set(UU, eU), eU.catch((() => {
            this.prefetchedFiles.delete(UU)
          }))
        };
        FU(eU, (UU => this.modelFile(UU))), FU(nU, (UU => this.imageFile(UU)))
      }
      loadModule(UU) {
        return this.moduleLoad ??= this.deps.loadModule(UU).then((UU => (null === UU && (this.moduleLoad = null), UU)), (UU => {
          throw this.moduleLoad = null, UU
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((UU => {
          throw this.animationTable = null, UU
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((UU => (this.modelsFailed(UU), () => new Promise((() => {})))))
      }
      buildModel(UU, jU) {
        return this.startModels(), this.models.then((eU => eU(UU, jU))).then((UU => this.unavailable ? new Promise((() => {})) : UU))
      }
      restartModelsIfFailed() {
        const UU = [...this.previews.values()].some((UU => !UU.idleParked));
        !this.unavailable || this.modelsRestarted || UU || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(UU) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${QU} the model workers didn't start: models won't draw in the previews`, UU))
      }
      called(UU) {
        return 0 !== UU && this.logError(UU, 0), UU
      }
      closePreview(UU) {
        this.previews.delete(UU.id), null !== this.module && UU.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(UU) {
        if (null !== this.module && this.module !== UU) throw new Error("a second renderer module on one page");
        return this.module = UU, null === this.host && (this.host = this.guarded((() => new UU.R_)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: UU
        } = this;
        null !== UU && this.outsideCall("the game's start or end", (() => {
          UU.HjU(this.deps.game.inGame())
        }))
      }
      takeShaderPack(UU) {
        return this.shaderPackCall = UU, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: UU,
          shaderPackCall: jU
        } = this;
        null !== UU && null !== jU && (this.outsideCall("the shader pack's hand-over", (() => {
          jU(UU) || console.warn(`${QU} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(UU, jU) {
        try {
          this.hostCall(void 0, jU)
        } catch (eU) {
          this.stop(`${UU} threw: ${(0,yU.i)(eU)}`), console.warn(`${QU} the previews stopped: ${UU} threw`, eU)
        }
      }
      async loadAnimations(UU) {
        const jU = pU(null),
          eU = this.module;
        try {
          jU.wasm = null === eU ? jU.wasm : this.hostCall(jU.wasm, (() => eU.RA()))
        } catch {}
        let nU, FU;
        try {
          nU = await this.fetchAnimationTable()
        } catch (OU) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: OU
          }, jU)
        }
        if (!this.settleIfTrapped()) {
          try {
            FU = UU.ajU(nU)
          } catch (OU) {
            if (this.stopIfTrapped(OU)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: OU
            }, jU)
          }
          FU || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, jU)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = CU, null;
        const UU = this.host;
        return null !== UU && this.guarded((() => UU.JjU())) ? UU : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var UU;
        const jU = null !== (UU = this.module) && void 0 !== UU ? UU : await this.loadModule();
        if (null === jU) return this.noHostWhy = pj, null;
        const eU = this.hostOf(jU),
          nU = () => this.guarded((() => eU.JjU()));
        if (nU()) return eU;
        const FU = (0, BU.R)();
        if (null !== FU || (0, BU.g)()) return this.noHostWhy = null !== FU ? `its renderer was lost at home: ${FU.why}` : "it is reloading", null;
        const OU = this.deps.createCanvas();
        OU.width = 1, OU.height = 1;
        const pU = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = CU, null;
        const KU = (0, IU.d)().sampleCount;
        let TU;
        try {
          TU = await (0, HU.S)(jU, "previewRenderer", OU, KU, VU.d, pU)
        } catch (wU) {
          throw wU instanceof XU.d ? this.stopForTrap(wU) : (0, HU.O)(wU) && await this.deps.onRenderFailed("start_failed", wU), wU
        }
        return this.guarded((() => eU.MUU(TU))) ? ((0, BU.F)(performance.now()), this.samples = KU, this.pageCanvas = OU, (0, hU.f)(this.registryOf(jU)), eU) : nU() ? eU : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const UU of this.previews.values())
          if (!UU.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(UU, jU) {
        for (const KU of this.previews.values()) KU.feed();
        if (this.stopped) return;
        this.module.Y_(this.deps.heldLow()), GU.b.beforeFrame(this.module, jU);
        const eU = this.deps.now(),
          nU = UU.frame(jU),
          FU = this.deps.now() - eU + UU.wjU();
        this.costs.push(FU), this.costs.length > 120 && this.costs.shift();
        const OU = 0 !== (256 & nU),
          pU = 255 & nU;
        this.lastFrameDrew = 0 !== (512 & nU), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & nU);
        for (const KU of this.previews.values()) {
          if (this.stopped) return;
          KU.collect(OU)
        }
        if (!this.stopped) {
          if (0 !== (512 & nU) && this.deps.onDrew(FU), OU) {
            const jU = UU.cjU();
            for (let UU = 0; UU + 1 < jU.length; UU += 2) jU[UU] === tU.M.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(jU[UU], jU[UU + 1])
          }
          if (pU === xU) {
            const jU = UU.AjU(),
              eU = jU[2] === tU.jd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${eU})`), void this.deps.onRenderFailed(eU, void 0, jU[1], jU[2] === tU.jd.RESTORE_LOST)
          }
          if (pU === vU) return this.stop(`renderer error ${UU.qjU()} (detail ${UU.ujU()})`), void this.deps.onFatal(UU.qjU(), UU.ujU());
          if (pU === PU) return this.stop("the page's renderer went with its session"), void console.warn(`${QU} the previews stopped: the page's renderer went with its session`);
          (0, aU.c)(jU), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? CU : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, BU.g)() && null === (0, BU.R)()
      }
      get isTrapped() {
        return null !== this.module && ((0, XU.i)(this.module) || "failed" === (0, JU.A)())
      }
      hostCall(UU, jU) {
        if (this.settleIfTrapped()) return UU;
        try {
          return jU()
        } catch (eU) {
          if (this.stopIfTrapped(eU)) return UU;
          throw eU
        }
      }
      guarded(UU) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return UU()
        } catch (jU) {
          throw this.stopIfTrapped(jU), jU
        }
      }
      registryOf(UU) {
        return {
          S_: (jU, eU) => {
            this.hostCall(void 0, (() => {
              UU.S_(jU, eU)
            }))
          },
          E_: jU => {
            this.hostCall(void 0, (() => {
              UU.E_(jU)
            }))
          },
          ...void 0 === UU.o_ ? {} : {
            o_: (jU, eU) => {
              this.hostCall(void 0, (() => {
                var nU;
                null === (nU = UU.o_) || void 0 === nU || nU.call(UU, jU, eU)
              }))
            }
          },
          ...void 0 === UU.L_ ? {} : {
            L_: jU => {
              this.hostCall(void 0, (() => {
                var eU;
                null === (eU = UU.L_) || void 0 === eU || eU.call(UU, jU)
              }))
            }
          },
          ...void 0 === UU.BjU ? {} : {
            BjU: (jU, eU, nU, FU) => {
              this.hostCall(void 0, (() => {
                var OU;
                null === (OU = UU.BjU) || void 0 === OU || OU.call(UU, jU, eU, nU, FU)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(CU), (0, hU.f)(null)), !0)
      }
      stopIfTrapped(UU) {
        return !(null === this.module || !(0, XU.l)(this.module, UU)) && (this.stopForTrap(UU), !0)
      }
      stopForTrap(UU) {
        this.stop(`their module trapped: ${(0,yU.i)(UU)}`), (0, hU.f)(null), (0, iU.b)("previews", UU)
      }
      stop(UU) {
        this.stopped = !0, this.stopCause ??= UU;
        for (const jU of this.previews.values()) jU.abandon();
        this.noteIdle()
      }
      logError(UU, jU) {
        const eU = `${UU}:${jU}`;
        this.loggedErrors.has(eU) || (this.loggedErrors.add(eU), console.warn(`${QU} error ${UU} (detail ${jU})`))
      }
    }
    let qj = null;

    function uj() {
      return qj ??= new wj(function() {
        const UU = (0, cU.p)(WU.clientSideServerUrls.staticUrl, {
          packUrl: UU => {
            var jU, eU;
            return null !== (jU = null === (eU = oU.h.current) || void 0 === eU ? void 0 : eU.modelUrl(UU)) && void 0 !== jU ? jU : null
          }
        });
        return {
          loadModule: Kj,
          startModels: async UU => {
            const {
              pageModelPool: jU
            } = await eU.e(62).then((() => eU(56806))), {
              pool: nU
            } = jU(UU);
            return (UU, jU) => nU.build(UU, jU)
          },
          fetchAnimations: async () => KU(await (0, nU.x)(nj())),
          playerFile: async () => (await (0, cU.l)()).PLAYER_FILE,
          onAnimationsFailed: (UU, jU) => {
            TU("previewAnimations", nj(), UU, jU)
          },
          provideBuiltInAnimationPack: UU => {
            AU().provide(UU)
          },
          openExtras: BU.M,
          files: UU,
          images: (0, oU.j)((0, RU.p)(UU.url), (() => oU.h.current)),
          pack: oU.h,
          game: EU.c,
          fetchModel: UU => (0, cU.h)(UU),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: UU => requestAnimationFrame(UU),
          cancelFrame: UU => {
            cancelAnimationFrame(UU)
          },
          onRenderFailed: Fj,
          onFatal: (UU, jU) => {
            console.error(`${QU} the previews stopped: renderer error ${UU} (detail ${jU})`)
          },
          onDeviceLost: () => {
            (0, BU.N)() === YU.c.webgpu && ((0, DU.h)((0, JU.R)() ? (0, HU.lb)((0, JU.D)()) : null), zU.O.lost(), GU.b.lost((0, JU.R)() ? (0, JU.D)() : null))
          },
          onDrew: UU => {
            zU.O.drew(), (0, LU.t)(UU)
          },
          frameDue: LU.z,
          heldLow: LU.x
        }
      }()), qj
    }
    var Aj = eU(773),
      lj = eU(42143);
    const Jj = {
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
      Wj = "[bloxd-previews]";

    function aj(UU, jU) {
      const {
        canvas: eU
      } = jU;
      eU.style.width = "100%", eU.style.height = "100%", eU.style.display = "block", UU.appendChild(eU)
    }

    function zj(UU) {
      const jU = UU.getBoundingClientRect();
      return [jU.width, jU.height]
    }
    const fj = new WeakSet;

    function tj(UU) {
      const jU = (0, lj.g)(UU),
        eU = null === jU ? -1 : Dj(jU);
      return -1 !== eU ? eU : (fj.has(UU) || (fj.add(UU), console.warn(`${Wj} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Hj(UU) {
      return null === UU ? -1 : Dj(UU)
    }

    function Dj(UU) {
      var jU;
      return null !== (jU = Jj[UU]) && void 0 !== jU ? jU : -1
    }
    var Rj = eU(46026),
      Lj = eU(45227),
      Sj = eU(46769);
    class cj {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(UU, jU) {
        const eU = void 0 === UU ? null : (0, Lj.h)(UU),
          nU = void 0 === jU ? null : (0, Lj.f)(jU);
        return eU === this.pet && nU === this.aura || (this.pet = eU, this.aura = nU, this.companions = {
          pet: eU && Nj(eU),
          aura: nU && Xj(nU)
        }), this.companions
      }
    }

    function Nj(UU) {
      var jU;
      const eU = Sj.COSMETIC_MODEL_KEYS.get(UU.model);
      if (void 0 === eU) return console.warn(`[bloxd-previews] pet model ${UU.model} isn't a Player attachment model`), null;
      const {
        scale: nU,
        followOffset: FU,
        yawOffset: OU,
        bobAmplitude: pU,
        bobHz: KU,
        clips: TU
      } = UU;
      return {
        model: eU,
        scale: nU,
        offset: FU,
        yawOffset: OU,
        bobAmplitude: pU,
        bobHz: KU,
        flyClip: null !== (jU = null === TU || void 0 === TU ? void 0 : TU.fly) && void 0 !== jU ? jU : null
      }
    }

    function Xj(UU) {
      const {
        opts: jU,
        half: eU
      } = (0, Rj.e)(UU);
      return {
        opts: JSON.stringify(jU),
        offset: UU.offset,
        half: eU
      }
    }
    var oj = eU(5745),
      Ej = eU(41756),
      Bj = eU(46033),
      Zj = eU(6426);
    const rj = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Yj {
      constructor(UU, jU, eU, nU, FU) {
        this.onDrawn = FU, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, UU(eU.width, nU[1], nU).then((UU => {
          if (this.closed) return void UU.close();
          aj(jU, UU);
          const {
            style: eU
          } = UU.canvas;
          eU.position = "absolute", eU.top = "0", eU.visibility = "hidden", this.preview = UU, this.apply()
        })).catch((UU => {
          console.error(`${Wj} couldn't open a lineup figure`, UU)
        }))
      }
      isDrawn(UU) {
        return this.loaded && this.given === UU
      }
      update(UU, jU, eU, nU, FU, OU) {
        this.figure = UU, this.emote = jU, this.shown = eU, this.order = nU, this.span = FU, this.lineup = OU, this.apply()
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.preview) || void 0 === UU || UU.close(), this.preview = null
      }
      apply() {
        var UU;
        const {
          preview: jU,
          figure: eU,
          lineup: nU
        } = this;
        if (null === jU || null === eU) return;
        this.given !== eU ? (this.given = eU, this.loaded = !1, this.setFigure(jU, eU), jU.untilSettled().then((() => {
          this.given !== eU || this.closed || jU.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(jU, eU);
        const {
          left: FU,
          width: OU
        } = this.span;
        jU.resize(OU, nU[1], nU);
        const {
          style: pU
        } = jU.canvas;
        pU.top = -(null !== (UU = eU.lift) && void 0 !== UU ? UU : 0) * nU[1] + "px", pU.left = `${FU}px`, pU.width = `${OU}px`, pU.zIndex = this.order, pU.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(UU, jU) {
        var eU;
        this.givenEmote = this.emote;
        const nU = null === jU.yN ? 0 : null !== (eU = (0, Zj.d)(jU.yN)) && void 0 !== eU ? eU : 0,
          FU = null === this.emote ? tj(jU.animation) : Hj(this.emote);
        UU.setFigure(function(UU) {
          return JSON.stringify(Object.fromEntries(UU.cosmetics))
        }(jU), nU, FU, jU.size)
      }
    }
    class Ij {
      constructor(UU, jU) {
        this.open = jU, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = zj(UU), this.layer = document.createElement("div");
        const {
          style: eU
        } = this.layer;
        eU.position = "relative", eU.isolation = "isolate", eU.overflow = "hidden", eU.width = "100%", eU.height = "100%", eU.pointerEvents = "none", UU.appendChild(this.layer)
      }
      show(UU) {
        this.view = UU, this.place()
      }
      resize(UU, jU) {
        this.size = [UU, jU], this.place()
      }
      close() {
        for (const UU of this.figures) UU.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: UU,
          shown: jU,
          emotes: eU
        } = this.view;
        for (const FU of this.figures.splice(UU.length)) FU.close();
        const {
          size: nU
        } = this;
        UU.forEach(((FU, OU) => {
          var pU, KU;
          const TU = function(UU, jU, eU, nU) {
            let [FU, OU] = nU;
            const pU = (UU + .5) * FU / jU,
              KU = Math.min(Math.max(FU / jU, 2 * eU * OU), 2 * Math.max(pU, FU - pU));
            return {
              left: pU - KU / 2,
              width: KU
            }
          }(OU, UU.length, function(UU) {
            let {
              animation: jU,
              size: eU
            } = UU;
            const {
              aimed: nU,
              ready: FU
            } = rj;
            return (tj(jU) === Jj.gunAimed ? nU : FU) * eU
          }(FU), nU);
          this.figures[OU] ??= new Yj(this.open, this.layer, TU, nU, (() => {
            this.checkDrawn()
          })), this.figures[OU].update(FU, null !== (pU = null === eU || void 0 === eU ? void 0 : eU[OU]) && void 0 !== pU ? pU : null, null !== (KU = jU[OU]) && void 0 !== KU && KU, function(UU, jU) {
            return String(Math.round(1e3 * UU) + jU)
          }(FU.size, OU), TU, nU)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: UU
        } = this;
        var jU;
        UU.figures.every(((jU, eU) => !UU.shown[eU] || this.figures[eU].isDrawn(jU))) && this.drawnView !== UU && (this.drawnView = UU, null === (jU = UU.onDrawn) || void 0 === jU || jU.call(UU))
      }
    }
    const Gj = new Uint32Array(5);

    function hj(UU) {
      return Aj.i.indexOf(UU)
    }
    class Vj {
      constructor(UU, jU) {
        this.preview = UU, this.showView = jU
      }
      show(UU) {
        this.showView(this.preview, UU)
      }
      resize(UU, jU) {
        this.preview.resize(UU, jU)
      }
      close() {
        this.preview.close()
      }
    }
    class yj {
      constructor(UU) {
        this.preview = UU, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Gj, this.tunings = new cj, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.detachControls = (0, oj.h)(UU, (() => {
          var UU;
          return null !== (UU = this.zoom) && void 0 !== UU ? UU : oj.f
        })), this.dev = {
          canvas: () => UU.canvas,
          captureFrame: jU => (0, Bj.c)((() => UU.isClosed ? null : UU.canvas), LU.d, jU),
          isolateHead: () => {
            console.warn(`${Wj} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${Wj} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${Wj} fitOutfit: noa's character preview only`)
          },
          drawAt: jU => {
            UU.drawAt(jU)
          }
        }, this.apply(), this.ready = UU.untilSettled().then((() => {
          if (UU.isStopped) throw new Error(`${Wj} the previews stopped before the character drew: ${UU.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(UU, jU) {
        this.cosmetics[UU] = jU, this.apply()
      }
      setArmour(UU) {
        UU.length === this.armour.length && UU.every(((UU, jU) => UU === this.armour[jU])) || (this.armour = UU, this.apply())
      }
      setParked(UU) {
        this.preview.setParked(UU)
      }
      setStill(UU) {
        this.preview.setStill(UU)
      }
      setNametag(UU) {
        var jU;
        if (this.nametag = UU, null === (jU = this.stopRasteringNametag) || void 0 === jU || jU.call(this), this.stopRasteringNametag = null, null === UU || void 0 === UU || !UU.name) return void this.preview.setNametag("", "null", "null");
        const eU = () => {
          this.preview.setNametag(UU.name, JSON.stringify(UU.nameColour), JSON.stringify(UU.ranks))
        };
        Ej.l.untilLoadedFor(UU.name).then((() => {
          this.nametag !== UU || this.preview.isClosed || (eU(), this.stopRasteringNametag = (0, Ej.h)(eU))
        }))
      }
      playEmote(UU) {
        null === UU || UU !== this.emote ? (this.emote = UU, this.apply()) : this.preview.replay()
      }
      untilDrawn(UU) {
        return this.preview.untilSettled()
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(UU) {
        let {
          yaw: jU,
          pitch: eU,
          radius: nU
        } = UU;
        const FU = this.preview.orbit;
        null !== FU && this.preview.setOrbit({
          alpha: jU,
          beta: eU,
          radius: null !== nU && void 0 !== nU ? nU : FU.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(UU) {
        this.zoom = UU;
        const jU = this.preview.orbit;
        null !== UU && null !== jU && this.preview.setOrbit({
          ...jU,
          radius: UU.radius
        })
      }
      resize(UU, jU, eU) {
        this.preview.resize(UU, jU, void 0, eU)
      }
      close() {
        var UU;
        null === (UU = this.stopRasteringNametag) || void 0 === UU || UU.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, Hj(this.emote));
        const UU = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        UU !== this.companions && (this.companions = UU, this.preview.setCompanions(UU))
      }
    }

    function ij(UU, jU) {
      let {
        mobType: eU,
        variation: nU,
        animation: FU
      } = jU;
      UU.setMob(hj(eU), null !== nU && void 0 !== nU ? nU : "", 1, tj(FU))
    }

    function gj(UU, jU) {
      let {
        mobType: eU,
        variation: nU,
        metaInfo: FU,
        tamed: OU
      } = jU;
      UU.setPet(hj(eU), nU, FU, OU)
    }
    const Qj = {
      player: sU,
      store: bU,
      showcase: MU
    };
    class Cj {
      constructor(UU) {
        this.page = UU, this.client = "wasm"
      }
      async openMob(UU) {
        return new Vj(await this.open(UU, kU), ij)
      }
      async openPet(UU) {
        return new Vj(await this.open(UU, kU), gj)
      }
      openMobLineup(UU) {
        return new Ij(UU, ((UU, jU, eU) => this.page.openPreview(kU, UU, jU, eU)))
      }
      async openCharacter(UU, jU) {
        return new yj(await this.open(UU, Qj[jU]))
      }
      async open(UU, jU) {
        const [eU, nU] = zj(UU), FU = await this.page.openPreview(jU, eU, nU);
        return aj(UU, FU), FU
      }
    }
  },
  55717: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55725: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  44396: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44380: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44385: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44373: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44390: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);