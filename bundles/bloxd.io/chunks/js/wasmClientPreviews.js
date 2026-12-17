export const id = 87;
export const ids = [87];
export const modules = {
  45730: (OO, DO, MO) => {
    function TO(OO) {
      return void 0 === OO ? void 0 : [OO[0], OO[1], OO[2]]
    }

    function SO(OO) {
      const DO = OO.particles;
      return {
        opts: {
          texture: DO.texture,
          capacity: DO.capacity,
          minLifeTime: DO.minLifeTime,
          maxLifeTime: DO.maxLifeTime,
          minSize: DO.minSize,
          maxSize: DO.maxSize,
          minEmitPower: DO.minEmitPower,
          maxEmitPower: DO.maxEmitPower,
          emitRate: DO.emitRate,
          gravity: TO(DO.gravity),
          dir1: TO(DO.dir1),
          dir2: TO(DO.dir2),
          colorGradients: DO.colorGradients,
          blendMode: DO.blendMode
        },
        half: [DO.width / 2, DO.height / 2, DO.depth / 2]
      }
    }
    MO.d(DO, {
      b: () => SO
    })
  },
  44901: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      d: () => kO,
      h: () => uO
    });
    var TO = MO(115);
    const SO = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let HO = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      IO = SO;
    new Map, new Map, new Map;

    function uO(OO) {
      var DO;
      return null !== (DO = (0, TO.e)(HO, OO)) && void 0 !== DO ? DO : null
    }

    function kO(OO) {
      var DO;
      return null !== (DO = (0, TO.e)(IO, OO)) && void 0 !== DO ? DO : null
    }

    function aO(OO, DO) {
      const MO = OO[DO];
      return void 0 === MO || null === ("pet" === DO ? uO(MO) : kO(MO)) ? null : MO
    }
  },
  41749: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      e: () => HO
    });
    const TO = new WeakMap;

    function SO(OO, DO) {
      return TO.set(OO, DO), OO
    }

    function HO(OO) {
      var DO;
      return null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
    }
  },
  45736: (OO, DO, MO) => {
    function TO(OO, DO, MO) {
      return new Promise((TO => {
        const SO = setTimeout((() => {
            HO(), TO(null)
          }), MO),
          HO = DO((() => {
            clearTimeout(SO);
            const DO = OO();
            TO(null === DO ? null : function(OO) {
              if (0 === OO.width || 0 === OO.height) return null;
              const DO = document.createElement("canvas");
              DO.width = OO.width, DO.height = OO.height;
              const MO = DO.getContext("2d");
              return MO ? (MO.drawImage(OO, 0, 0), DO) : null
            }(DO))
          }))
      }))
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  41196: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      c: () => HO
    });
    const TO = 4e5,
      SO = 2;

    function HO(OO, DO, MO) {
      let [HO, IO] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [OO, DO], uO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TO, kO = Math.min(Number.isFinite(MO) && MO > 0 ? MO : 1, SO);
      const aO = Math.max(0, HO, OO) * Math.max(0, IO, DO) * kO * kO;
      return aO > uO && (kO *= Math.sqrt(uO / aO)), [Math.max(1, Math.floor(Math.max(0, OO) * kO)), Math.max(1, Math.floor(Math.max(0, DO) * kO))]
    }
  },
  41194: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => KO,
      E: () => sO,
      d: () => YO,
      f: () => wO,
      j: () => iO,
      k: () => AO,
      o: () => ZO,
      p: () => UO,
      r: () => CO,
      u: () => WO,
      x: () => RO,
      z: () => jO
    });
    var TO = MO(7162);
    const SO = 30,
      HO = 4,
      IO = 10,
      uO = 5,
      kO = 3;
    let aO = 0,
      QO = [],
      LO = !1,
      gO = !1,
      zO = null,
      EO = !1,
      PO = Number.NEGATIVE_INFINITY,
      xO = [],
      XO = [],
      pO = [];

    function wO() {
      0 === aO && (LO = !1, gO = !1, zO = null, EO = !1), aO++;
      let OO = !1;
      return () => {
        OO || (OO = !0, aO--)
      }
    }

    function CO() {
      var OO;
      let DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO,
        MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      aO + QO.length === 0 && (LO = !1);
      const TO = {
        fps: DO,
        costAware: null !== (OO = MO.costAware) && void 0 !== OO && OO
      };
      return TO.costAware && !QO.some(eO) && (XO = []), QO.push(TO), () => {
        const OO = QO.indexOf(TO);
        OO >= 0 && QO.splice(OO, 1)
      }
    }

    function ZO(OO) {
      OO && !gO && (gO = !0, zO = performance.now())
    }

    function KO() {
      return zO
    }

    function UO(OO) {
      EO = OO
    }

    function sO() {
      return EO
    }

    function AO(OO) {
      LO = OO
    }

    function RO() {
      return aO > 0
    }

    function jO(OO) {
      if ((0, TO.b)(OO), aO + QO.length > 0) {
        const DO = yO() ? XO.length < kO ? 0 : Math.min(...XO) : 0;
        if (LO || OO - PO < function(OO, DO) {
            return Math.max(1e3 / OO, IO * DO)
          }(Math.min(aO > 0 ? SO : 1 / 0, ...QO.map((OO => OO.fps))), DO) - HO) return !1
      }
      return PO = OO, !0
    }

    function eO(OO) {
      return OO.costAware
    }

    function yO() {
      return 0 === aO && QO.length > 0 && QO.every(eO)
    }

    function iO() {
      const OO = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return pO.push(OO), () => (pO = pO.filter((DO => DO !== OO)), OO)
    }

    function YO(OO) {
      return xO.push(OO), () => {
        xO = xO.filter((DO => DO !== OO))
      }
    }

    function WO(OO) {
      yO() && (XO.push(OO), XO.length > uO && XO.shift());
      for (const TO of pO) TO.draws++, TO.costMs += OO, TO.maxMs = Math.max(TO.maxMs, OO);
      if (0 === xO.length) return;
      const DO = xO;
      xO = [];
      for (const TO of DO) try {
        TO()
      } catch (MO) {
        console.warn("[bloxd-previews] an after-draw callback threw", MO)
      }
    }
  },
  55448: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      WasmPreviewHost: () => BD,
      pageBuiltInAnimationPack: () => gO,
      pagePreviews: () => LD,
      previewModule: () => MD
    });
    var TO = MO(3338),
      SO = MO(679);
    const HO = "[bloxd-wasm-client]";

    function IO(OO) {
      const DO = {
        wasm: "unknown",
        client: String(SO.b)
      };
      try {
        var MO;
        DO.wasm = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.Pg()) && void 0 !== MO ? MO : DO.wasm
      } catch {}
      return DO
    }
    async function uO(OO) {
      if (OO.length < 2 || 31 !== OO[0] || 139 !== OO[1]) return OO;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: DO
        } = await Promise.resolve().then((() => MO(5755)));
        return DO(OO)
      }
      const DO = new Blob([OO]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(DO).arrayBuffer())
    }

    function kO(OO, DO, TO, SO) {
      Promise.resolve().then((() => MO(41468))).then((MO => {
        let {
          reportDataLoadFailure: HO
        } = MO;
        HO(OO, DO, TO, SO)
      }), (DO => {
        console.warn(`${HO} ${OO} didn't load, and the report couldn't be sent`, TO.error, DO)
      }))
    }
    const aO = [3e4, 12e4, 3e5];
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
          if (OO.I5(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const DO = this.instance,
          MO = IO(OO),
          TO = await async function(OO, DO) {
            let MO;
            try {
              MO = await OO()
            } catch (TO) {
              return {
                stage: "fetch",
                error: TO
              }
            }
            try {
              return DO(MO) ? null : {
                stage: "decode",
                error: null
              }
            } catch (TO) {
              return {
                stage: "decode",
                error: TO
              }
            }
          }((() => this.deps.fetch()), (MO => {
            if (DO !== this.instance) return this.setBytes = MO, !0;
            const TO = OO.I5(MO);
            return TO && (this.setBytes = MO, this.resolveSet(MO)), TO
          }));
        if (null !== TO && DO === this.instance) {
          if ("fetch" === TO.stage) {
            this.loading = null;
            const MO = aO[this.retries++];
            void 0 !== MO && this.deps.later((() => {
              DO === this.instance && this.provide(OO)
            }), MO)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(TO, MO))
        }
      }
    }
    let LO = null;

    function gO() {
      return LO ??= new QO({
        fetch: async () => uO(await (0, TO.F)(zO(), {
          priority: "low"
        })),
        onFailed: (OO, DO) => {
          kO("builtInAnimations", zO(), OO, DO)
        },
        later: (OO, DO) => {
          setTimeout(OO, DO)
        }
      }), LO
    }

    function zO() {
      return MO(55454)
    }
    var EO = MO(3330),
      PO = MO(1501),
      xO = MO(972),
      XO = MO(964),
      pO = MO(2444),
      wO = MO(7734),
      CO = MO(41373),
      ZO = MO(41418),
      KO = MO(44031),
      UO = (MO(41500), MO(41194));
    var sO = MO(41583),
      AO = MO(41589),
      RO = MO(41598),
      jO = MO(41394),
      eO = MO(44079),
      yO = MO(44083),
      iO = MO(41369),
      YO = MO(43900),
      WO = MO(43953),
      fO = MO(41627),
      NO = MO(43970),
      lO = MO(43964),
      dO = MO(44046),
      qO = MO(41225),
      hO = MO(41164),
      rO = MO(3323),
      cO = MO(41196);
    const JO = "[bloxd-previews]",
      BO = "their module trapped elsewhere",
      mO = "it has no renderer build",
      FO = 0,
      tO = 1,
      oO = 2,
      vO = 3,
      VO = 1,
      bO = 2,
      GO = 3,
      nO = 0,
      OD = 1,
      DD = 2;

    function MD(OO) {
      const DO = OO,
        MO = (0, CO.ib)(OO),
        TO = (0, CO.E)(OO);
      return null !== MO && null !== TO && "function" === typeof DO.fn && "function" === typeof DO.B3 && "function" === typeof DO.Z2 && "function" === typeof DO.Y5 ? DO : null
    }

    function TD() {
      return MO(55457)
    }
    async function SD(OO, DO, TO) {
      var SO;
      let HO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === OO && (0, iO.s)();
      const uO = await (0, iO.J)();
      if (null === uO || (0, CO.F)(uO) || (0, iO.d)()) return;
      const kO = "webgpu" === uO.backend;
      if (!kO && "lost" !== OO) return;
      const aO = kO && (0, XO.p)(uO.adapter, null !== TO && void 0 !== TO ? TO : null, "lost" === OO, HO),
        QO = null !== (SO = "lost" === OO ? (0, ZO.l)((0, EO.L)() ? (0, CO.ib)((0, EO.z)()) : null) : void 0) && void 0 !== SO ? SO : DO,
        LO = kO ? (0, CO.Ab)(OO, void 0, (0, ZO.c)(QO)) : (0, pO.k)() ? null : pO.i;
      if (null === LO) {
        (0, iO.n)();
        try {
          await async function(OO, DO, TO, SO, HO) {
            let {
              restoreLost: uO,
              adapterRemembered: kO
            } = HO;
            const aO = (0, EO.L)(),
              {
                flushCrashReports: QO,
                reportRenderReload: LO
              } = await Promise.resolve().then((() => MO(41468)));
            LO(OO.backend, SO, IO(aO ? (0, EO.z)() : null), {
              from: "home",
              cause: DO,
              restoreLost: uO,
              adapterRemembered: kO,
              hiddenRestores: lO.c.restored,
              ...HD(OO, DO, TO)
            }), await QO(WO.e)
          }(uO, OO, QO, null !== TO && void 0 !== TO ? TO : "start_failed" === OO ? 0 : 1, {
            restoreLost: HO,
            adapterRemembered: aO
          })
        } catch (zO) {
          console.warn(`${JO} ${uO.backend} failed at home (${OO}), and its report couldn't be sent`, zO)
        }(0, WO.k)()
      } else {
        var gO;
        const DO = HD(uO, OO, QO),
          TO = `${kO?"WebGPU":"WebGL"} failed at home (${OO}${void 0===DO.error?"":`: ${DO.error instanceof Error?DO.error.message:(0,hO.l)(DO.error)}`}) and ${LO}`;
        console.warn(`${JO} ${TO}: the previews stop`, null !== (gO = DO.error) && void 0 !== gO ? gO : ""), (0, iO.q)({
          why: TO,
          webgpu: kO
        });
        try {
          const {
            countRenderLost: TO
          } = await Promise.resolve().then((() => MO(41468)));
          TO(OO, DO.error, DO.context)
        } catch (PO) {
          console.warn(`${JO} ${uO.backend} failed at home (${OO}), and its count couldn't be sent`, PO)
        }
      }
    }

    function HD(OO, DO, MO) {
      let {
        adapter: TO
      } = OO;
      return {
        error: MO,
        context: {
          adapter: TO,
          boundAtMs: "start_failed" === DO ? null : (0, iO.G)(),
          indirectHangs: (0, iO.v)(),
          restoresSkipped: (0, iO.H)()
        }
      }
    }
    let ID = mO;
    async function uD(OO) {
      if (!(0, EO.L)()) {
        await (null === OO || void 0 === OO ? void 0 : OO("renderer pick", {
          longStep: !0
        }));
        const DO = await (0, iO.J)();
        if (null === DO) return ID = mO, null;
        if ((0, CO.F)(DO)) return ID = function(OO) {
          return (0, CO.G)(OO) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${OO.missing.join(", ")}`
        }(DO), null;
        const MO = await DO.load();
        if (await (null === OO || void 0 === OO ? void 0 : OO("renderer instantiation", {
            longStep: !0
          })), await (0, YO.c)(MO), !(0, EO.L)()) return ID = `its ${DO.backend} renderer build didn't load`, null
      }
      const DO = MD((0, EO.z)());
      return null === DO && (ID = "its module has no previews"), DO
    }
    class kD {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.page = OO, this.host = DO, this.id = MO, this.canvas = TO, this.size = SO, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const IO = {
            ...HO.images,
            glbUrl: OO => {
              var DO;
              return null !== (DO = this.models.drawnUrl(OO)) && void 0 !== DO ? DO : HO.images.glbUrl(OO)
            }
          },
          uO = DO => OO.modelFile(DO);
        this.images = new KO.f(IO, (OO => {
          console.warn(`${JO} image ${OO.key.kind}:${OO.key.index}:${OO.key.word} failed`, OO.error)
        }), {
          fetchFile: uO,
          fetchImage: DO => OO.imageFile(DO)
        }), OO.startModels(), this.models = new sO.e(HO.files, ((DO, MO) => OO.buildModel(DO, MO)), (OO => {
          console.warn(`${JO} model file ${OO.file} (${OO.url}) failed`, OO.error)
        }), {
          fetchFile: uO,
          onWritten: (OO, DO) => {
            this.images.glbWritten(OO, DO)
          },
          onTaken: (OO, DO) => {
            this.images.glbTaken(OO, DO)
          }
        }), this.write = (OO, DO, MO) => {
          if (this.closed) return !0;
          if (OO === sO.b) {
            const OO = new DataView(MO.buffer, MO.byteOffset, RO.d),
              TO = OO.getUint32(0, !0),
              SO = OO.getUint32(RO.h, !0),
              HO = this.page.hostCall(DD, (() => this.host.DDO(this.id, TO, DO, MO.subarray(RO.d))));
            return this.outcomes.push([SO, HO]), !0
          }
          return OO === KO.d && (this.page.hostCall(void 0, (() => {
            this.host.TDO(this.id, MO)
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
      resize(OO, DO, MO, TO) {
        if (this.closed) return;
        this.shownAt = [OO, DO, MO, TO];
        const SO = this.drawScale,
          [HO, IO] = null === SO ? (0, cO.c)(OO, DO, this.page.dpr(), MO, TO) : [Math.max(1, Math.floor(OO * SO)), Math.max(1, Math.floor(DO * SO))];
        HO === this.size[0] && IO === this.size[1] || (this.size = [HO, IO], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, HO, IO)
        })), this.changed())
      }
      drawAt(OO) {
        this.drawScale = OO, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(OO, DO, MO, TO) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.aDO(this.id, OO, DO, MO, TO))))
      }
      setPet(OO, DO, MO, TO) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.gDO(this.id, OO, DO, MO, TO))))
      }
      setPlayer(OO, DO, MO) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.IDO(this.id, OO, DO, MO))))
      }
      setCompanions(OO) {
        var DO;
        let {
          pet: MO,
          aura: TO
        } = OO;
        if (this.closed) return;
        const SO = null !== (DO = null === MO || void 0 === MO ? void 0 : MO.model) && void 0 !== DO ? DO : -1,
          HO = new Float64Array(MO ? [MO.scale, ...MO.offset, MO.yawOffset, MO.bobAmplitude, MO.bobHz] : []),
          IO = new Float64Array(TO ? [...TO.offset, ...TO.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var OO, DO;
          this.host.HDO(this.id, SO, HO, null !== (OO = null === MO || void 0 === MO ? void 0 : MO.flyClip) && void 0 !== OO ? OO : "", null !== (DO = null === TO || void 0 === TO ? void 0 : TO.opts) && void 0 !== DO ? DO : "", IO)
        }))
      }
      setNametag(OO, DO, MO) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.QDO(this.id, OO, DO, MO)
        })))
      }
      setFigure(OO, DO, MO, TO) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.uDO(this.id, OO, DO, MO, TO))))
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
          alpha: DO,
          beta: MO,
          radius: TO
        } = OO;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.LDO(this.id, DO, MO, TO)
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
      setParked(OO) {
        this.closed || OO === this.parked || (this.parked = OO, OO ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(OO) {
        this.closed || OO === this.still || (this.still = OO, OO || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((OO => {
          this.settled.push(OO)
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, eO.h)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, UO.r)(), this.page.wake()
      }
      endRestage() {
        var OO;
        this.restaging = !1, null === (OO = this.restageHold) || void 0 === OO || OO.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [OO, DO] of this.outcomes) {
          const MO = DO === nO ? [] : [DO === OD ? OO : (OO | sO.d) >>> 0];
          this.models.taken(OO, MO)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(OO) {
        let DO = !1;
        if (OO) {
          const OO = this.host.PDO(this.id);
          for (const DO of OO) this.models.request(DO);
          const MO = this.host.EDO(this.id);
          MO.length > 0 && this.images.onEvent(MO), DO = OO.length > 0 || MO.length > 0
        }
        this.changedSinceFrame = !1;
        const MO = DO || this.loading;
        this.quiet = MO ? 0 : this.quiet + 1;
        const TO = performance.now(),
          SO = null === this.collectedAt ? 0 : Math.min(Math.max(TO - this.collectedAt, 0), 100);
        this.collectedAt = TO, MO ? (this.shownWhole = !1, this.unshownMs = 0) : this.page.lastFrameShown ? (this.shownWhole = !0, this.unshownMs = 0) : (this.shownWhole = !1, this.page.lastFrameDrew && (this.unshownMs += SO)), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(OO) {
        this.page.hostCall(void 0, (() => {
          const DO = this.host.close(this.id);
          DO.length > 0 && this.images.onEvent(DO), this.page.isTrapped || OO.Z2(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const OO = this.settled;
        this.settled = [];
        for (const DO of OO) DO()
      }
    }
    class aD {
      constructor(OO) {
        this.deps = OO, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = mO, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: OO => {
            this.modelsFailed(OO)
          },
          onWorkerLost: OO => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${JO} a model worker was lost: ${OO}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.Xg = {
          setShaderPack: (OO, DO, MO, TO, SO) => this.takeShaderPack((HO => HO.lOO(OO, DO, MO, TO, SO))),
          setShaderPackPreset: (OO, DO) => this.takeShaderPack((MO => MO.iR(OO, DO)))
        }, this.frame = OO => {
          this.frameId = null;
          const DO = this.host;
          if (!(null === DO || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(OO)) try {
              this.drawFrame(DO, OO)
            } catch (MO) {
              if (!this.stopIfTrapped(MO) && (this.stop(`their frame threw: ${(0,hO.l)(MO)}`), (0, CO.K)(MO))) return void this.deps.onRenderFailed("frames_refused", MO);
              console.warn(`${JO} the previews stopped: their frame threw`, MO)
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
        var OO, DO;
        return null !== (OO = null === (DO = this.host) || void 0 === DO ? void 0 : DO.attached()) && void 0 !== OO && OO
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((OO, DO) => OO + DO), 0) / this.costs.length
      }
      async bindSession(OO, DO, MO) {
        const TO = this.binding,
          SO = this.sessionEnds;
        try {
          const HO = this.hostOf(OO);
          if (!HO.MDO()) {
            const DO = (0, NO.e)().sampleCount,
              IO = await MO(DO);
            if (this.sessionEnds !== SO) return this.keepRendererOfEndedSession(OO, HO, IO, DO, TO), DO;
            if (!HO.NOO(IO)) throw new Error("the page has a renderer already");
            (0, iO.r)(performance.now()), this.samples = DO, (0, dO.d)((0, CO.E)(OO))
          }
          if (!HO.attach(DO)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === TO && this.endBinding()
        }
      }
      keepRendererOfEndedSession(OO, DO, MO, TO, SO) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== SO) try {
          MO.free()
        } catch (HO) {
          console.warn(`${JO} an ended session's renderer didn't free`, HO)
        } else DO.NOO(MO) && ((0, iO.r)(performance.now()), this.samples = TO, (0, dO.d)(this.registryOf(OO)))
      }
      async beginSession() {
        var OO;
        let DO = () => {};
        const MO = new Promise((OO => {
          DO = OO
        }));
        this.binding = {
          done: MO,
          release: DO
        }, await (null === (OO = this.opening) || void 0 === OO ? void 0 : OO.catch((() => null)));
        const TO = this.pageCanvas;
        return this.pageCanvas = null, TO
      }
      endSession(OO) {
        var DO, MO;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = OO, this.endBinding(), OO) {
          try {
            var TO;
            null === (TO = this.host) || void 0 === TO || TO.detach()
          } catch (SO) {
            return void console.warn(`${JO} the session's core kept the page's renderer`, SO)
          }!0 === (null === (DO = this.host) || void 0 === DO ? void 0 : DO.attached()) && console.warn(`${JO} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (MO = this.host) || void 0 === MO ? void 0 : MO.MDO()) && (0, dO.d)(this.registryOf(this.module))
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
        for (const MO of OO) try {
          MO()
        } catch (DO) {
          console.warn(`${JO} a wait for the previews to close threw`, DO)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const OO = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, dO.d)(null);
        try {
          null === OO || void 0 === OO || OO.free()
        } catch (DO) {
          console.warn(`${JO} the previews' host didn't free as the core recycled`, DO)
        }
        return !0
      }
      endBinding() {
        var OO;
        null === (OO = this.binding) || void 0 === OO || OO.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(OO, DO, MO, TO) {
        const SO = await this.renderingHost(),
          HO = this.module;
        if (null === SO || null === HO) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(SO), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(HO)
        }));
        const IO = this.nextId++,
          uO = this.deps.createCanvas(),
          [kO, aO] = (0, cO.c)(DO, MO, this.deps.dpr(), TO);
        uO.width = kO, uO.height = aO;
        if (!this.guarded((() => (HO.B3(IO, uO), SO.open(IO, kO, aO, OO))))) throw this.hostCall(void 0, (() => {
          HO.Z2(IO)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const QO = new kD(this, SO, IO, uO, [kO, aO], this.deps);
        return this.previews.set(IO, QO), this.startFrames(), QO
      }
      prefetch(OO) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(OO) : Promise.resolve(this.module)).then((async DO => {
          null !== DO && (await (null === OO || void 0 === OO ? void 0 : OO("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(OO) {
        return this.prefetchedOr(OO, this.deps.fetchModel)
      }
      imageFile(OO) {
        return this.prefetchedOr(OO, TO.F)
      }
      prefetchedOr(OO, DO) {
        const MO = this.prefetchedFiles.get(OO);
        return void 0 === MO ? DO(OO) : MO.catch((() => DO(OO)))
      }
      async prefetchPlayerFiles() {
        const OO = this.deps.playerFile().then((OO => this.deps.files.url(OO))),
          DO = await Promise.all([OO, this.deps.images.lifeformAtlasUrl(eO.e)]).catch((() => null));
        if (null === DO) return;
        const [MO, TO] = DO, SO = (OO, DO) => {
          if (null === OO) return;
          const MO = DO(OO);
          this.prefetchedFiles.set(OO, MO), MO.catch((() => {
            this.prefetchedFiles.delete(OO)
          }))
        };
        SO(MO, (OO => this.modelFile(OO))), SO(TO, (OO => this.imageFile(OO)))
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
      buildModel(OO, DO) {
        return this.startModels(), this.models.then((MO => MO(OO, DO))).then((OO => this.unavailable ? new Promise((() => {})) : OO))
      }
      restartModelsIfFailed() {
        const OO = [...this.previews.values()].some((OO => !OO.idleParked));
        !this.unavailable || this.modelsRestarted || OO || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(OO) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${JO} the model workers didn't start: models won't draw in the previews`, OO))
      }
      called(OO) {
        return 0 !== OO && this.logError(OO, 0), OO
      }
      closePreview(OO) {
        this.previews.delete(OO.id), null !== this.module && OO.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(OO) {
        if (null !== this.module && this.module !== OO) throw new Error("a second renderer module on one page");
        return this.module = OO, null === this.host && (this.host = this.guarded((() => new OO.fn)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: OO
        } = this;
        null !== OO && this.outsideCall("the game's start or end", (() => {
          OO.kDO(this.deps.game.inGame())
        }))
      }
      takeShaderPack(OO) {
        return this.shaderPackCall = OO, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: OO,
          shaderPackCall: DO
        } = this;
        null !== OO && null !== DO && (this.outsideCall("the shader pack's hand-over", (() => {
          DO(OO) || console.warn(`${JO} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(OO, DO) {
        try {
          this.hostCall(void 0, DO)
        } catch (MO) {
          this.stop(`${OO} threw: ${(0,hO.l)(MO)}`), console.warn(`${JO} the previews stopped: ${OO} threw`, MO)
        }
      }
      async loadAnimations(OO) {
        const DO = IO(null),
          MO = this.module;
        try {
          DO.wasm = null === MO ? DO.wasm : this.hostCall(DO.wasm, (() => MO.Pg()))
        } catch {}
        let TO, SO;
        try {
          TO = await this.fetchAnimationTable()
        } catch (HO) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: HO
          }, DO)
        }
        if (!this.settleIfTrapped()) {
          try {
            SO = OO.SDO(TO)
          } catch (HO) {
            if (this.stopIfTrapped(HO)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: HO
            }, DO)
          }
          SO || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, DO)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = BO, null;
        const OO = this.host;
        return null !== OO && this.guarded((() => OO.MDO())) ? OO : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var OO;
        const DO = null !== (OO = this.module) && void 0 !== OO ? OO : await this.loadModule();
        if (null === DO) return this.noHostWhy = ID, null;
        const MO = this.hostOf(DO),
          TO = () => this.guarded((() => MO.MDO()));
        if (TO()) return MO;
        const SO = (0, iO.D)();
        if (null !== SO || (0, iO.d)()) return this.noHostWhy = null !== SO ? `its renderer was lost at home: ${SO.why}` : "it is reloading", null;
        const HO = this.deps.createCanvas();
        HO.width = 1, HO.height = 1;
        const IO = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = BO, null;
        const uO = (0, NO.e)().sampleCount;
        let kO;
        try {
          kO = await (0, CO.R)(DO, "previewRenderer", HO, uO, qO.c, IO)
        } catch (aO) {
          throw aO instanceof jO.d ? this.stopForTrap(aO) : (0, CO.O)(aO) && await this.deps.onRenderFailed("start_failed", aO), aO
        }
        return this.guarded((() => MO.NOO(kO))) ? ((0, iO.r)(performance.now()), this.samples = uO, this.pageCanvas = HO, (0, dO.d)(this.registryOf(DO)), MO) : TO() ? MO : (this.noHostWhy = "its host refused the renderer it opened", null)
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
      drawFrame(OO, DO) {
        for (const uO of this.previews.values()) uO.feed();
        if (this.stopped) return;
        this.module.Y5(this.deps.heldLow()), lO.c.beforeFrame(this.module, DO);
        const MO = this.deps.now(),
          TO = OO.frame(DO),
          SO = this.deps.now() - MO + OO.bOO();
        this.costs.push(SO), this.costs.length > 120 && this.costs.shift();
        const HO = 0 !== (256 & TO),
          IO = 255 & TO;
        this.lastFrameDrew = 0 !== (512 & TO), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & TO);
        for (const uO of this.previews.values()) {
          if (this.stopped) return;
          uO.collect(HO)
        }
        if (!this.stopped) {
          if (0 !== (512 & TO) && this.deps.onDrew(SO), HO) {
            const DO = OO.zDO();
            for (let OO = 0; OO + 1 < DO.length; OO += 2) DO[OO] === wO.I.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(DO[OO], DO[OO + 1])
          }
          if (IO === VO) {
            const DO = OO.ODO(),
              MO = DO[2] === wO.Wc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${MO})`), void this.deps.onRenderFailed(MO, void 0, DO[1], DO[2] === wO.Wc.RESTORE_LOST)
          }
          if (IO === bO) return this.stop(`renderer error ${OO.GOO()} (detail ${OO.nOO()})`), void this.deps.onFatal(OO.GOO(), OO.nOO());
          if (IO === GO) return this.stop("the page's renderer went with its session"), void console.warn(`${JO} the previews stopped: the page's renderer went with its session`);
          (0, xO.e)(DO), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? BO : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, iO.d)() && null === (0, iO.D)()
      }
      get isTrapped() {
        return null !== this.module && ((0, jO.g)(this.module) || "failed" === (0, EO.w)())
      }
      hostCall(OO, DO) {
        if (this.settleIfTrapped()) return OO;
        try {
          return DO()
        } catch (MO) {
          if (this.stopIfTrapped(MO)) return OO;
          throw MO
        }
      }
      guarded(OO) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return OO()
        } catch (DO) {
          throw this.stopIfTrapped(DO), DO
        }
      }
      registryOf(OO) {
        return {
          J3: (DO, MO) => {
            this.hostCall(void 0, (() => {
              OO.J3(DO, MO)
            }))
          },
          G9: DO => {
            this.hostCall(void 0, (() => {
              OO.G9(DO)
            }))
          },
          ...void 0 === OO.i9 ? {} : {
            i9: (DO, MO) => {
              this.hostCall(void 0, (() => {
                var TO;
                null === (TO = OO.i9) || void 0 === TO || TO.call(OO, DO, MO)
              }))
            }
          },
          ...void 0 === OO.K3 ? {} : {
            K3: DO => {
              this.hostCall(void 0, (() => {
                var MO;
                null === (MO = OO.K3) || void 0 === MO || MO.call(OO, DO)
              }))
            }
          },
          ...void 0 === OO.pDO ? {} : {
            pDO: (DO, MO, TO, SO) => {
              this.hostCall(void 0, (() => {
                var HO;
                null === (HO = OO.pDO) || void 0 === HO || HO.call(OO, DO, MO, TO, SO)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(BO), (0, dO.d)(null)), !0)
      }
      stopIfTrapped(OO) {
        return !(null === this.module || !(0, jO.k)(this.module, OO)) && (this.stopForTrap(OO), !0)
      }
      stopForTrap(OO) {
        this.stop(`their module trapped: ${(0,hO.l)(OO)}`), (0, dO.d)(null), (0, rO.b)("previews", OO)
      }
      stop(OO) {
        this.stopped = !0, this.stopCause ??= OO;
        for (const DO of this.previews.values()) DO.abandon();
        this.noteIdle()
      }
      logError(OO, DO) {
        const MO = `${OO}:${DO}`;
        this.loggedErrors.has(MO) || (this.loggedErrors.add(MO), console.warn(`${JO} error ${OO} (detail ${DO})`))
      }
    }
    let QD = null;

    function LD() {
      return QD ??= new aD(function() {
        const OO = (0, AO.m)(PO.clientSideServerUrls.staticUrl, {
          packUrl: OO => {
            var DO, MO;
            return null !== (DO = null === (MO = eO.g.current) || void 0 === MO ? void 0 : MO.modelUrl(OO)) && void 0 !== DO ? DO : null
          }
        });
        return {
          loadModule: uD,
          startModels: async OO => {
            const {
              pageModelPool: DO
            } = await MO.e(62).then((() => MO(56587))), {
              pool: TO
            } = DO(OO);
            return (OO, DO) => TO.build(OO, DO)
          },
          fetchAnimations: async () => uO(await (0, TO.F)(TD())),
          playerFile: async () => (await (0, AO.k)()).PLAYER_FILE,
          onAnimationsFailed: (OO, DO) => {
            kO("previewAnimations", TD(), OO, DO)
          },
          provideBuiltInAnimationPack: OO => {
            gO().provide(OO)
          },
          openExtras: iO.y,
          files: OO,
          images: (0, eO.j)((0, KO.l)(OO.url), (() => eO.g.current)),
          pack: eO.g,
          game: yO.e,
          fetchModel: OO => (0, AO.f)(OO),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: OO => requestAnimationFrame(OO),
          cancelFrame: OO => {
            cancelAnimationFrame(OO)
          },
          onRenderFailed: SD,
          onFatal: (OO, DO) => {
            console.error(`${JO} the previews stopped: renderer error ${OO} (detail ${DO})`)
          },
          onDeviceLost: () => {
            (0, iO.C)() === fO.d.webgpu && ((0, ZO.f)((0, EO.L)() ? (0, CO.ib)((0, EO.z)()) : null), XO.J.lost(), lO.c.lost((0, EO.L)() ? (0, EO.z)() : null))
          },
          onDrew: OO => {
            XO.J.drew(), (0, UO.u)(OO)
          },
          frameDue: UO.z,
          heldLow: UO.x
        }
      }()), QD
    }
    var gD = MO(664),
      zD = MO(41749);
    const ED = {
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
      PD = "[bloxd-previews]";

    function xD(OO, DO) {
      const {
        canvas: MO
      } = DO;
      MO.style.width = "100%", MO.style.height = "100%", MO.style.display = "block", OO.appendChild(MO)
    }

    function XD(OO) {
      const DO = OO.getBoundingClientRect();
      return [DO.width, DO.height]
    }
    const pD = new WeakSet;

    function wD(OO) {
      const DO = (0, zD.e)(OO),
        MO = null === DO ? -1 : ZD(DO);
      return -1 !== MO ? MO : (pD.has(OO) || (pD.add(OO), console.warn(`${PD} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function CD(OO) {
      return null === OO ? -1 : ZD(OO)
    }

    function ZD(OO) {
      var DO;
      return null !== (DO = ED[OO]) && void 0 !== DO ? DO : -1
    }
    var KD = MO(45730),
      UD = MO(44901),
      sD = MO(46452);
    class AD {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(OO, DO) {
        const MO = void 0 === OO ? null : (0, UD.h)(OO),
          TO = void 0 === DO ? null : (0, UD.d)(DO);
        return MO === this.pet && TO === this.aura || (this.pet = MO, this.aura = TO, this.companions = {
          pet: MO && RD(MO),
          aura: TO && jD(TO)
        }), this.companions
      }
    }

    function RD(OO) {
      var DO;
      const MO = sD.COSMETIC_MODEL_KEYS.get(OO.model);
      if (void 0 === MO) return console.warn(`[bloxd-previews] pet model ${OO.model} isn't a Player attachment model`), null;
      const {
        scale: TO,
        followOffset: SO,
        yawOffset: HO,
        bobAmplitude: IO,
        bobHz: uO,
        clips: kO
      } = OO;
      return {
        model: MO,
        scale: TO,
        offset: SO,
        yawOffset: HO,
        bobAmplitude: IO,
        bobHz: uO,
        flyClip: null !== (DO = null === kO || void 0 === kO ? void 0 : kO.fly) && void 0 !== DO ? DO : null
      }
    }

    function jD(OO) {
      const {
        opts: DO,
        half: MO
      } = (0, KD.b)(OO);
      return {
        opts: JSON.stringify(DO),
        offset: OO.offset,
        half: MO
      }
    }
    var eD = MO(5547),
      yD = MO(41316),
      iD = MO(45736),
      YD = MO(6199);
    const WD = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class fD {
      constructor(OO, DO, MO, TO, SO) {
        this.onDrawn = SO, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, OO(MO.width, TO[1], TO).then((OO => {
          if (this.closed) return void OO.close();
          xD(DO, OO);
          const {
            style: MO
          } = OO.canvas;
          MO.position = "absolute", MO.top = "0", MO.visibility = "hidden", this.preview = OO, this.apply()
        })).catch((OO => {
          console.error(`${PD} couldn't open a lineup figure`, OO)
        }))
      }
      isDrawn(OO) {
        return this.loaded && this.given === OO
      }
      update(OO, DO, MO, TO, SO, HO) {
        this.figure = OO, this.emote = DO, this.shown = MO, this.order = TO, this.span = SO, this.lineup = HO, this.apply()
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.preview) || void 0 === OO || OO.close(), this.preview = null
      }
      apply() {
        var OO;
        const {
          preview: DO,
          figure: MO,
          lineup: TO
        } = this;
        if (null === DO || null === MO) return;
        this.given !== MO ? (this.given = MO, this.loaded = !1, this.setFigure(DO, MO), DO.untilSettled().then((() => {
          this.given !== MO || this.closed || DO.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(DO, MO);
        const {
          left: SO,
          width: HO
        } = this.span;
        DO.resize(HO, TO[1], TO);
        const {
          style: IO
        } = DO.canvas;
        IO.top = -(null !== (OO = MO.lift) && void 0 !== OO ? OO : 0) * TO[1] + "px", IO.left = `${SO}px`, IO.width = `${HO}px`, IO.zIndex = this.order, IO.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(OO, DO) {
        var MO;
        this.givenEmote = this.emote;
        const TO = null === DO.lK ? 0 : null !== (MO = (0, YD.e)(DO.lK)) && void 0 !== MO ? MO : 0,
          SO = null === this.emote ? wD(DO.animation) : CD(this.emote);
        OO.setFigure(function(OO) {
          return JSON.stringify(Object.fromEntries(OO.cosmetics))
        }(DO), TO, SO, DO.size)
      }
    }
    class ND {
      constructor(OO, DO) {
        this.open = DO, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = XD(OO), this.layer = document.createElement("div");
        const {
          style: MO
        } = this.layer;
        MO.position = "relative", MO.isolation = "isolate", MO.overflow = "hidden", MO.width = "100%", MO.height = "100%", MO.pointerEvents = "none", OO.appendChild(this.layer)
      }
      show(OO) {
        this.view = OO, this.place()
      }
      resize(OO, DO) {
        this.size = [OO, DO], this.place()
      }
      close() {
        for (const OO of this.figures) OO.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: OO,
          shown: DO,
          emotes: MO
        } = this.view;
        for (const SO of this.figures.splice(OO.length)) SO.close();
        const {
          size: TO
        } = this;
        OO.forEach(((SO, HO) => {
          var IO, uO;
          const kO = function(OO, DO, MO, TO) {
            let [SO, HO] = TO;
            const IO = (OO + .5) * SO / DO,
              uO = Math.min(Math.max(SO / DO, 2 * MO * HO), 2 * Math.max(IO, SO - IO));
            return {
              left: IO - uO / 2,
              width: uO
            }
          }(HO, OO.length, function(OO) {
            let {
              animation: DO,
              size: MO
            } = OO;
            const {
              aimed: TO,
              ready: SO
            } = WD;
            return (wD(DO) === ED.gunAimed ? TO : SO) * MO
          }(SO), TO);
          this.figures[HO] ??= new fD(this.open, this.layer, kO, TO, (() => {
            this.checkDrawn()
          })), this.figures[HO].update(SO, null !== (IO = null === MO || void 0 === MO ? void 0 : MO[HO]) && void 0 !== IO ? IO : null, null !== (uO = DO[HO]) && void 0 !== uO && uO, function(OO, DO) {
            return String(Math.round(1e3 * OO) + DO)
          }(SO.size, HO), kO, TO)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: OO
        } = this;
        var DO;
        OO.figures.every(((DO, MO) => !OO.shown[MO] || this.figures[MO].isDrawn(DO))) && this.drawnView !== OO && (this.drawnView = OO, null === (DO = OO.onDrawn) || void 0 === DO || DO.call(OO))
      }
    }
    const lD = new Uint32Array(5);

    function dD(OO) {
      return gD.j.indexOf(OO)
    }
    class qD {
      constructor(OO, DO) {
        this.preview = OO, this.showView = DO
      }
      show(OO) {
        this.showView(this.preview, OO)
      }
      resize(OO, DO) {
        this.preview.resize(OO, DO)
      }
      close() {
        this.preview.close()
      }
    }
    class hD {
      constructor(OO) {
        this.preview = OO, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = lD, this.tunings = new AD, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.detachControls = (0, eD.h)(OO, (() => {
          var OO;
          return null !== (OO = this.zoom) && void 0 !== OO ? OO : eD.g
        })), this.dev = {
          canvas: () => OO.canvas,
          captureFrame: DO => (0, iD.d)((() => OO.isClosed ? null : OO.canvas), UO.d, DO),
          isolateHead: () => {
            console.warn(`${PD} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${PD} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${PD} fitOutfit: noa's character preview only`)
          },
          drawAt: DO => {
            OO.drawAt(DO)
          }
        }, this.apply(), this.ready = OO.untilSettled().then((() => {
          if (OO.isStopped) throw new Error(`${PD} the previews stopped before the character drew: ${OO.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(OO, DO) {
        this.cosmetics[OO] = DO, this.apply()
      }
      setArmour(OO) {
        OO.length === this.armour.length && OO.every(((OO, DO) => OO === this.armour[DO])) || (this.armour = OO, this.apply())
      }
      setParked(OO) {
        this.preview.setParked(OO)
      }
      setStill(OO) {
        this.preview.setStill(OO)
      }
      setNametag(OO) {
        var DO;
        if (this.nametag = OO, null === (DO = this.stopRasteringNametag) || void 0 === DO || DO.call(this), this.stopRasteringNametag = null, null === OO || void 0 === OO || !OO.name) return void this.preview.setNametag("", "null", "null");
        const MO = () => {
          this.preview.setNametag(OO.name, JSON.stringify(OO.nameColour), JSON.stringify(OO.ranks))
        };
        yD.l.untilLoadedFor(OO.name).then((() => {
          this.nametag !== OO || this.preview.isClosed || (MO(), this.stopRasteringNametag = (0, yD.k)(MO))
        }))
      }
      playEmote(OO) {
        null === OO || OO !== this.emote ? (this.emote = OO, this.apply()) : this.preview.replay()
      }
      untilDrawn(OO) {
        return this.preview.untilSettled()
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(OO) {
        let {
          yaw: DO,
          pitch: MO,
          radius: TO
        } = OO;
        const SO = this.preview.orbit;
        null !== SO && this.preview.setOrbit({
          alpha: DO,
          beta: MO,
          radius: null !== TO && void 0 !== TO ? TO : SO.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(OO) {
        this.zoom = OO;
        const DO = this.preview.orbit;
        null !== OO && null !== DO && this.preview.setOrbit({
          ...DO,
          radius: OO.radius
        })
      }
      resize(OO, DO, MO) {
        this.preview.resize(OO, DO, void 0, MO)
      }
      close() {
        var OO;
        null === (OO = this.stopRasteringNametag) || void 0 === OO || OO.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, CD(this.emote));
        const OO = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        OO !== this.companions && (this.companions = OO, this.preview.setCompanions(OO))
      }
    }

    function rD(OO, DO) {
      let {
        mobType: MO,
        variation: TO,
        animation: SO
      } = DO;
      OO.setMob(dD(MO), null !== TO && void 0 !== TO ? TO : "", 1, wD(SO))
    }

    function cD(OO, DO) {
      let {
        mobType: MO,
        variation: TO,
        metaInfo: SO,
        tamed: HO
      } = DO;
      OO.setPet(dD(MO), TO, SO, HO)
    }
    const JD = {
      player: tO,
      store: oO,
      showcase: vO
    };
    class BD {
      constructor(OO) {
        this.page = OO, this.client = "wasm"
      }
      async openMob(OO) {
        return new qD(await this.open(OO, FO), rD)
      }
      async openPet(OO) {
        return new qD(await this.open(OO, FO), cD)
      }
      openMobLineup(OO) {
        return new ND(OO, ((OO, DO, MO) => this.page.openPreview(FO, OO, DO, MO)))
      }
      async openCharacter(OO, DO) {
        return new hD(await this.open(OO, JD[DO]))
      }
      async open(OO, DO) {
        const [MO, TO] = XD(OO), SO = await this.page.openPreview(DO, MO, TO);
        return xD(OO, SO), SO
      }
    }
  },
  55454: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55457: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  44073: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44056: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44062: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44050: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44070: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);