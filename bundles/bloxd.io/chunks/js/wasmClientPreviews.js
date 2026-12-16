export const id = 87;
export const ids = [87];
export const modules = {
  45667: (ww, Pw, Uw) => {
    function Fw(ww) {
      return void 0 === ww ? void 0 : [ww[0], ww[1], ww[2]]
    }

    function Dw(ww) {
      const Pw = ww.particles;
      return {
        opts: {
          texture: Pw.texture,
          capacity: Pw.capacity,
          minLifeTime: Pw.minLifeTime,
          maxLifeTime: Pw.maxLifeTime,
          minSize: Pw.minSize,
          maxSize: Pw.maxSize,
          minEmitPower: Pw.minEmitPower,
          maxEmitPower: Pw.maxEmitPower,
          emitRate: Pw.emitRate,
          gravity: Fw(Pw.gravity),
          dir1: Fw(Pw.dir1),
          dir2: Fw(Pw.dir2),
          colorGradients: Pw.colorGradients,
          blendMode: Pw.blendMode
        },
        half: [Pw.width / 2, Pw.height / 2, Pw.depth / 2]
      }
    }
    Uw.d(Pw, {
      e: () => Dw
    })
  },
  44838: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw,
      f: () => ow,
      i: () => pw
    });
    var Fw = Uw(166);
    const Dw = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let uw = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      jw = Dw;
    new Map, new Map, new Map;

    function pw(ww) {
      var Pw;
      return null !== (Pw = (0, Fw.e)(uw, ww)) && void 0 !== Pw ? Pw : null
    }

    function ow(ww) {
      var Pw;
      return null !== (Pw = (0, Fw.e)(jw, ww)) && void 0 !== Pw ? Pw : null
    }

    function Lw(ww, Pw) {
      const Uw = ww[Pw];
      return void 0 === Uw || null === ("pet" === Pw ? pw(Uw) : ow(Uw)) ? null : Uw
    }
  },
  41695: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      d: () => uw
    });
    const Fw = new WeakMap;

    function Dw(ww, Pw) {
      return Fw.set(ww, Pw), ww
    }

    function uw(ww) {
      var Pw;
      return null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
    }
  },
  45673: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw) {
      return new Promise((Fw => {
        const Dw = setTimeout((() => {
            uw(), Fw(null)
          }), Uw),
          uw = Pw((() => {
            clearTimeout(Dw);
            const Pw = ww();
            Fw(null === Pw ? null : function(ww) {
              if (0 === ww.width || 0 === ww.height) return null;
              const Pw = document.createElement("canvas");
              Pw.width = ww.width, Pw.height = ww.height;
              const Uw = Pw.getContext("2d");
              return Uw ? (Uw.drawImage(ww, 0, 0), Pw) : null
            }(Pw))
          }))
      }))
    }
    Uw.d(Pw, {
      e: () => Fw
    })
  },
  41146: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      e: () => uw
    });
    const Fw = 4e5,
      Dw = 2;

    function uw(ww, Pw, Uw) {
      let [uw, jw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, Pw], pw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Fw, ow = Math.min(Number.isFinite(Uw) && Uw > 0 ? Uw : 1, Dw);
      const Lw = Math.max(0, uw, ww) * Math.max(0, jw, Pw) * ow * ow;
      return Lw > pw && (ow *= Math.sqrt(pw / Lw)), [Math.max(1, Math.floor(Math.max(0, ww) * ow)), Math.max(1, Math.floor(Math.max(0, Pw) * ow))]
    }
  },
  55349: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      WasmPreviewHost: () => cP,
      pageBuiltInAnimationPack: () => ew,
      pagePreviews: () => eP,
      previewModule: () => FP
    });
    var Fw = Uw(3395),
      Dw = Uw(802);
    const uw = "[bloxd-wasm-client]";

    function jw(ww) {
      const Pw = {
        wasm: "unknown",
        client: String(Dw.d)
      };
      try {
        var Uw;
        Pw.wasm = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.qe()) && void 0 !== Uw ? Uw : Pw.wasm
      } catch {}
      return Pw
    }
    async function pw(ww) {
      if (ww.length < 2 || 31 !== ww[0] || 139 !== ww[1]) return ww;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Pw
        } = await Promise.resolve().then((() => Uw(5807)));
        return Pw(ww)
      }
      const Pw = new Blob([ww]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Pw).arrayBuffer())
    }

    function ow(ww, Pw, Fw, Dw) {
      Promise.resolve().then((() => Uw(41390))).then((Uw => {
        let {
          reportDataLoadFailure: uw
        } = Uw;
        uw(ww, Pw, Fw, Dw)
      }), (Pw => {
        console.warn(`${uw} ${ww} didn't load, and the report couldn't be sent`, Fw.error, Pw)
      }))
    }
    const Lw = [3e4, 12e4, 3e5];
    class Kw {
      constructor(ww) {
        this.deps = ww, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((ww => {
          this.resolveSet = ww
        }))
      }
      provide(ww) {
        return this.loading ??= this.load(ww), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(ww) {
        if (null !== this.setBytes) {
          if (ww.q_(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const Pw = this.instance,
          Uw = jw(ww),
          Fw = await async function(ww, Pw) {
            let Uw;
            try {
              Uw = await ww()
            } catch (Fw) {
              return {
                stage: "fetch",
                error: Fw
              }
            }
            try {
              return Pw(Uw) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Fw) {
              return {
                stage: "decode",
                error: Fw
              }
            }
          }((() => this.deps.fetch()), (Uw => {
            if (Pw !== this.instance) return this.setBytes = Uw, !0;
            const Fw = ww.q_(Uw);
            return Fw && (this.setBytes = Uw, this.resolveSet(Uw)), Fw
          }));
        if (null !== Fw && Pw === this.instance) {
          if ("fetch" === Fw.stage) {
            this.loading = null;
            const Uw = Lw[this.retries++];
            void 0 !== Uw && this.deps.later((() => {
              Pw === this.instance && this.provide(ww)
            }), Uw)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Fw, Uw))
        }
      }
    }
    let tw = null;

    function ew() {
      return tw ??= new Kw({
        fetch: async () => pw(await (0, Fw.z)(Qw(), {
          priority: "low"
        })),
        onFailed: (ww, Pw) => {
          ow("builtInAnimations", Qw(), ww, Pw)
        },
        later: (ww, Pw) => {
          setTimeout(ww, Pw)
        }
      }), tw
    }

    function Qw() {
      return Uw(55358)
    }
    var hw = Uw(3392),
      Ew = Uw(1538),
      Zw = Uw(1051),
      gw = Uw(1045),
      Ww = Uw(2464),
      nw = Uw(7773),
      sw = Uw(41297),
      aw = Uw(41347),
      Aw = Uw(43915),
      lw = (Uw(41421), Uw(41143)),
      dw = Uw(41516),
      Hw = Uw(41530),
      qw = Uw(41536),
      Mw = Uw(41311),
      mw = Uw(43969),
      fw = Uw(43973),
      Bw = Uw(41293),
      zw = Uw(43789),
      Yw = Uw(43835),
      Sw = Uw(41570),
      iw = Uw(43851),
      kw = Uw(43848),
      xw = Uw(43931),
      Gw = Uw(41175),
      vw = Uw(41119),
      Cw = Uw(3386),
      yw = Uw(41146);
    const Rw = "[bloxd-previews]",
      Ow = "their module trapped elsewhere",
      Tw = "it has no renderer build",
      Jw = 0,
      Vw = 1,
      rw = 2,
      Iw = 3,
      Xw = 1,
      Nw = 2,
      bw = 3,
      wP = 0,
      PP = 1,
      UP = 2;

    function FP(ww) {
      const Pw = ww,
        Uw = (0, sw.Z)(ww),
        Fw = (0, sw.u)(ww);
      return null !== Uw && null !== Fw && "function" === typeof Pw.L_ && "function" === typeof Pw.E_ && "function" === typeof Pw.l_ && "function" === typeof Pw.M_ ? Pw : null
    }

    function DP() {
      return Uw(55363)
    }
    async function uP(ww, Pw, Fw) {
      var Dw;
      let uw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ww && (0, Bw.C)();
      const pw = await (0, Bw.O)();
      if (null === pw || (0, sw.x)(pw) || (0, Bw.e)()) return;
      const ow = "webgpu" === pw.backend;
      if (!ow && "lost" !== ww) return;
      const Lw = ow && (0, gw.s)(pw.adapter, null !== Fw && void 0 !== Fw ? Fw : null, "lost" === ww, uw),
        Kw = null !== (Dw = "lost" === ww ? (0, aw.j)((0, hw.N)() ? (0, sw.Z)((0, hw.x)()) : null) : void 0) && void 0 !== Dw ? Dw : Pw,
        tw = ow ? (0, sw.pb)(ww, void 0, (0, aw.b)(Kw)) : (0, Ww.k)() ? null : Ww.h;
      if (null === tw) {
        (0, Bw.w)();
        try {
          await async function(ww, Pw, Fw, Dw, uw) {
            let {
              restoreLost: pw,
              adapterRemembered: ow
            } = uw;
            const Lw = (0, hw.N)(),
              {
                flushCrashReports: Kw,
                reportRenderReload: tw
              } = await Promise.resolve().then((() => Uw(41390)));
            tw(ww.backend, Dw, jw(Lw ? (0, hw.x)() : null), {
              from: "home",
              cause: Pw,
              restoreLost: pw,
              adapterRemembered: ow,
              hiddenRestores: kw.d.restored,
              ...jP(ww, Pw, Fw)
            }), await Kw(Yw.c)
          }(pw, ww, Kw, null !== Fw && void 0 !== Fw ? Fw : "start_failed" === ww ? 0 : 1, {
            restoreLost: uw,
            adapterRemembered: Lw
          })
        } catch (Qw) {
          console.warn(`${Rw} ${pw.backend} failed at home (${ww}), and its report couldn't be sent`, Qw)
        }(0, Yw.h)()
      } else {
        var ew;
        const Pw = jP(pw, ww, Kw),
          Fw = `${ow?"WebGPU":"WebGL"} failed at home (${ww}${void 0===Pw.error?"":`: ${Pw.error instanceof Error?Pw.error.message:(0,vw.j)(Pw.error)}`}) and ${tw}`;
        console.warn(`${Rw} ${Fw}: the previews stop`, null !== (ew = Pw.error) && void 0 !== ew ? ew : ""), (0, Bw.x)({
          why: Fw,
          webgpu: ow
        });
        try {
          const {
            countRenderLost: Fw
          } = await Promise.resolve().then((() => Uw(41390)));
          Fw(ww, Pw.error, Pw.context)
        } catch (Ew) {
          console.warn(`${Rw} ${pw.backend} failed at home (${ww}), and its count couldn't be sent`, Ew)
        }
      }
    }

    function jP(ww, Pw, Uw) {
      let {
        adapter: Fw
      } = ww;
      return {
        error: Uw,
        context: {
          adapter: Fw,
          boundAtMs: "start_failed" === Pw ? null : (0, Bw.J)(),
          indirectHangs: (0, Bw.F)(),
          restoresSkipped: (0, Bw.N)()
        }
      }
    }
    let pP = Tw;
    async function oP(ww) {
      if (!(0, hw.N)()) {
        await (null === ww || void 0 === ww ? void 0 : ww("renderer pick", {
          longStep: !0
        }));
        const Pw = await (0, Bw.O)();
        if (null === Pw) return pP = Tw, null;
        if ((0, sw.x)(Pw)) return pP = function(ww) {
          return (0, sw.z)(ww) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ww.missing.join(", ")}`
        }(Pw), null;
        const Uw = await Pw.load();
        if (await (null === ww || void 0 === ww ? void 0 : ww("renderer instantiation", {
            longStep: !0
          })), await (0, zw.c)(Uw), !(0, hw.N)()) return pP = `its ${Pw.backend} renderer build didn't load`, null
      }
      const Pw = FP((0, hw.x)());
      return null === Pw && (pP = "its module has no previews"), Pw
    }
    class LP {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.page = ww, this.host = Pw, this.id = Uw, this.canvas = Fw, this.size = Dw, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const jw = {
            ...uw.images,
            glbUrl: ww => {
              var Pw;
              return null !== (Pw = this.models.drawnUrl(ww)) && void 0 !== Pw ? Pw : uw.images.glbUrl(ww)
            }
          },
          pw = Pw => ww.modelFile(Pw);
        this.images = new Aw.g(jw, (ww => {
          console.warn(`${Rw} image ${ww.key.kind}:${ww.key.index}:${ww.key.word} failed`, ww.error)
        }), {
          fetchFile: pw,
          fetchImage: Pw => ww.imageFile(Pw)
        }), ww.startModels(), this.models = new dw.j(uw.files, ((Pw, Uw) => ww.buildModel(Pw, Uw)), (ww => {
          console.warn(`${Rw} model file ${ww.file} (${ww.url}) failed`, ww.error)
        }), {
          fetchFile: pw,
          onWritten: (ww, Pw) => {
            this.images.glbWritten(ww, Pw)
          },
          onTaken: (ww, Pw) => {
            this.images.glbTaken(ww, Pw)
          }
        }), this.write = (ww, Pw, Uw) => {
          if (this.closed) return !0;
          if (ww === dw.e) {
            const ww = new DataView(Uw.buffer, Uw.byteOffset, qw.d),
              Fw = ww.getUint32(0, !0),
              Dw = ww.getUint32(qw.h, !0),
              uw = this.page.hostCall(UP, (() => this.host.QPw(this.id, Fw, Pw, Uw.subarray(qw.d))));
            return this.outcomes.push([Dw, uw]), !0
          }
          return ww === Aw.e && (this.page.hostCall(void 0, (() => {
            this.host.ZPw(this.id, Uw)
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
      resize(ww, Pw, Uw, Fw) {
        if (this.closed) return;
        this.shownAt = [ww, Pw, Uw, Fw];
        const Dw = this.drawScale,
          [uw, jw] = null === Dw ? (0, yw.e)(ww, Pw, this.page.dpr(), Uw, Fw) : [Math.max(1, Math.floor(ww * Dw)), Math.max(1, Math.floor(Pw * Dw))];
        uw === this.size[0] && jw === this.size[1] || (this.size = [uw, jw], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, uw, jw)
        })), this.changed())
      }
      drawAt(ww) {
        this.drawScale = ww, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(ww, Pw, Uw, Fw) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.APw(this.id, ww, Pw, Uw, Fw))))
      }
      setPet(ww, Pw, Uw, Fw) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.HPw(this.id, ww, Pw, Uw, Fw))))
      }
      setPlayer(ww, Pw, Uw) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.nPw(this.id, ww, Pw, Uw))))
      }
      setCompanions(ww) {
        var Pw;
        let {
          pet: Uw,
          aura: Fw
        } = ww;
        if (this.closed) return;
        const Dw = null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.model) && void 0 !== Pw ? Pw : -1,
          uw = new Float64Array(Uw ? [Uw.scale, ...Uw.offset, Uw.yawOffset, Uw.bobAmplitude, Uw.bobHz] : []),
          jw = new Float64Array(Fw ? [...Fw.offset, ...Fw.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var ww, Pw;
          this.host.WPw(this.id, Dw, uw, null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.flyClip) && void 0 !== ww ? ww : "", null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.opts) && void 0 !== Pw ? Pw : "", jw)
        }))
      }
      setNametag(ww, Pw, Uw) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.lPw(this.id, ww, Pw, Uw)
        })))
      }
      setFigure(ww, Pw, Uw, Fw) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.sPw(this.id, ww, Pw, Uw, Fw))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const ww = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === ww || ww.length < 3 ? null : {
          alpha: ww[0],
          beta: ww[1],
          radius: ww[2]
        }
      }
      setOrbit(ww) {
        let {
          alpha: Pw,
          beta: Uw,
          radius: Fw
        } = ww;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.dPw(this.id, Pw, Uw, Fw)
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
      setParked(ww) {
        this.closed || ww === this.parked || (this.parked = ww, ww ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(ww) {
        this.closed || ww === this.still || (this.still = ww, ww || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((ww => {
          this.settled.push(ww)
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, mw.h)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, lw.r)(), this.page.wake()
      }
      endRestage() {
        var ww;
        this.restaging = !1, null === (ww = this.restageHold) || void 0 === ww || ww.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [ww, Pw] of this.outcomes) {
          const Uw = Pw === wP ? [] : [Pw === PP ? ww : (ww | dw.g) >>> 0];
          this.models.taken(ww, Uw)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ww) {
        let Pw = !1;
        if (ww) {
          const ww = this.host.mPw(this.id);
          for (const Pw of ww) this.models.request(Pw);
          const Uw = this.host.MPw(this.id);
          Uw.length > 0 && this.images.onEvent(Uw), Pw = ww.length > 0 || Uw.length > 0
        }
        this.changedSinceFrame = !1;
        const Uw = Pw || this.loading;
        this.quiet = Uw ? 0 : this.quiet + 1, Uw ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(ww) {
        this.page.hostCall(void 0, (() => {
          const Pw = this.host.close(this.id);
          Pw.length > 0 && this.images.onEvent(Pw), this.page.isTrapped || ww.l_(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ww = this.settled;
        this.settled = [];
        for (const Pw of ww) Pw()
      }
    }
    class KP {
      constructor(ww) {
        this.deps = ww, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = Tw, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ww => {
            this.modelsFailed(ww)
          },
          onWorkerLost: ww => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Rw} a model worker was lost: ${ww}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.me = {
          setShaderPack: (ww, Pw, Uw, Fw, Dw) => this.takeShaderPack((uw => uw.QV(ww, Pw, Uw, Fw, Dw))),
          setShaderPackPreset: (ww, Pw) => this.takeShaderPack((Uw => Uw.zk(ww, Pw)))
        }, this.frame = ww => {
          this.frameId = null;
          const Pw = this.host;
          if (!(null === Pw || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(ww)) try {
              this.drawFrame(Pw, ww)
            } catch (Uw) {
              if (!this.stopIfTrapped(Uw) && (this.stop(`their frame threw: ${(0,vw.j)(Uw)}`), (0, sw.A)(Uw))) return void this.deps.onRenderFailed("frames_refused", Uw);
              console.warn(`${Rw} the previews stopped: their frame threw`, Uw)
            } else this.startFrames()
        }, ww.pack.onChange((() => {
          this.packChanged()
        })), ww.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const ww of this.previews.values()) ww.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const ww of this.previews.values()) ww.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.host) || void 0 === Pw ? void 0 : Pw.attached()) && void 0 !== ww && ww
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ww, Pw) => ww + Pw), 0) / this.costs.length
      }
      async bindSession(ww, Pw, Uw) {
        const Fw = this.binding,
          Dw = this.sessionEnds;
        try {
          const uw = this.hostOf(ww);
          if (!uw.hPw()) {
            const Pw = (0, iw.e)().sampleCount,
              jw = await Uw(Pw);
            if (this.sessionEnds !== Dw) return this.keepRendererOfEndedSession(ww, uw, jw, Pw, Fw), Pw;
            if (!uw.Xww(jw)) throw new Error("the page has a renderer already");
            (0, Bw.B)(performance.now()), this.samples = Pw, (0, xw.f)((0, sw.u)(ww))
          }
          if (!uw.attach(Pw)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Fw && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ww, Pw, Uw, Fw, Dw) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Dw) try {
          Uw.free()
        } catch (uw) {
          console.warn(`${Rw} an ended session's renderer didn't free`, uw)
        } else Pw.Xww(Uw) && ((0, Bw.B)(performance.now()), this.samples = Fw, (0, xw.f)(this.registryOf(ww)))
      }
      async beginSession() {
        var ww;
        let Pw = () => {};
        const Uw = new Promise((ww => {
          Pw = ww
        }));
        this.binding = {
          done: Uw,
          release: Pw
        }, await (null === (ww = this.opening) || void 0 === ww ? void 0 : ww.catch((() => null)));
        const Fw = this.pageCanvas;
        return this.pageCanvas = null, Fw
      }
      endSession(ww) {
        var Pw, Uw;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = ww, this.endBinding(), ww) {
          try {
            var Fw;
            null === (Fw = this.host) || void 0 === Fw || Fw.detach()
          } catch (Dw) {
            return void console.warn(`${Rw} the session's core kept the page's renderer`, Dw)
          }!0 === (null === (Pw = this.host) || void 0 === Pw ? void 0 : Pw.attached()) && console.warn(`${Rw} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Uw = this.host) || void 0 === Uw ? void 0 : Uw.hPw()) && (0, xw.f)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(ww) {
        return this.idleListeners.add(ww), this.noteIdle(), () => {
          this.idleListeners.delete(ww)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const ww = [...this.idleListeners];
        this.idleListeners.clear();
        for (const Uw of ww) try {
          Uw()
        } catch (Pw) {
          console.warn(`${Rw} a wait for the previews to close threw`, Pw)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const ww = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, xw.f)(null);
        try {
          null === ww || void 0 === ww || ww.free()
        } catch (Pw) {
          console.warn(`${Rw} the previews' host didn't free as the core recycled`, Pw)
        }
        return !0
      }
      endBinding() {
        var ww;
        null === (ww = this.binding) || void 0 === ww || ww.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(ww, Pw, Uw, Fw) {
        const Dw = await this.renderingHost(),
          uw = this.module;
        if (null === Dw || null === uw) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Dw), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(uw)
        }));
        const jw = this.nextId++,
          pw = this.deps.createCanvas(),
          [ow, Lw] = (0, yw.e)(Pw, Uw, this.deps.dpr(), Fw);
        pw.width = ow, pw.height = Lw;
        if (!this.guarded((() => (uw.E_(jw, pw), Dw.open(jw, ow, Lw, ww))))) throw this.hostCall(void 0, (() => {
          uw.l_(jw)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Kw = new LP(this, Dw, jw, pw, [ow, Lw], this.deps);
        return this.previews.set(jw, Kw), this.startFrames(), Kw
      }
      prefetch(ww) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ww) : Promise.resolve(this.module)).then((async Pw => {
          null !== Pw && (await (null === ww || void 0 === ww ? void 0 : ww("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ww) {
        return this.prefetchedOr(ww, this.deps.fetchModel)
      }
      imageFile(ww) {
        return this.prefetchedOr(ww, Fw.z)
      }
      prefetchedOr(ww, Pw) {
        const Uw = this.prefetchedFiles.get(ww);
        return void 0 === Uw ? Pw(ww) : Uw.catch((() => Pw(ww)))
      }
      async prefetchPlayerFiles() {
        const ww = this.deps.playerFile().then((ww => this.deps.files.url(ww))),
          Pw = await Promise.all([ww, this.deps.images.lifeformAtlasUrl(mw.e)]).catch((() => null));
        if (null === Pw) return;
        const [Uw, Fw] = Pw, Dw = (ww, Pw) => {
          if (null === ww) return;
          const Uw = Pw(ww);
          this.prefetchedFiles.set(ww, Uw), Uw.catch((() => {
            this.prefetchedFiles.delete(ww)
          }))
        };
        Dw(Uw, (ww => this.modelFile(ww))), Dw(Fw, (ww => this.imageFile(ww)))
      }
      loadModule(ww) {
        return this.moduleLoad ??= this.deps.loadModule(ww).then((ww => (null === ww && (this.moduleLoad = null), ww)), (ww => {
          throw this.moduleLoad = null, ww
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((ww => {
          throw this.animationTable = null, ww
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((ww => (this.modelsFailed(ww), () => new Promise((() => {})))))
      }
      buildModel(ww, Pw) {
        return this.startModels(), this.models.then((Uw => Uw(ww, Pw))).then((ww => this.unavailable ? new Promise((() => {})) : ww))
      }
      restartModelsIfFailed() {
        const ww = [...this.previews.values()].some((ww => !ww.idleParked));
        !this.unavailable || this.modelsRestarted || ww || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ww) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Rw} the model workers didn't start: models won't draw in the previews`, ww))
      }
      called(ww) {
        return 0 !== ww && this.logError(ww, 0), ww
      }
      closePreview(ww) {
        this.previews.delete(ww.id), null !== this.module && ww.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(ww) {
        if (null !== this.module && this.module !== ww) throw new Error("a second renderer module on one page");
        return this.module = ww, null === this.host && (this.host = this.guarded((() => new ww.L_)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ww
        } = this;
        null !== ww && this.outsideCall("the game's start or end", (() => {
          ww.aPw(this.deps.game.inGame())
        }))
      }
      takeShaderPack(ww) {
        return this.shaderPackCall = ww, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: ww,
          shaderPackCall: Pw
        } = this;
        null !== ww && null !== Pw && (this.outsideCall("the shader pack's hand-over", (() => {
          Pw(ww) || console.warn(`${Rw} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(ww, Pw) {
        try {
          this.hostCall(void 0, Pw)
        } catch (Uw) {
          this.stop(`${ww} threw: ${(0,vw.j)(Uw)}`), console.warn(`${Rw} the previews stopped: ${ww} threw`, Uw)
        }
      }
      async loadAnimations(ww) {
        const Pw = jw(null),
          Uw = this.module;
        try {
          Pw.wasm = null === Uw ? Pw.wasm : this.hostCall(Pw.wasm, (() => Uw.qe()))
        } catch {}
        let Fw, Dw;
        try {
          Fw = await this.fetchAnimationTable()
        } catch (uw) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: uw
          }, Pw)
        }
        if (!this.settleIfTrapped()) {
          try {
            Dw = ww.gPw(Fw)
          } catch (uw) {
            if (this.stopIfTrapped(uw)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: uw
            }, Pw)
          }
          Dw || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Pw)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = Ow, null;
        const ww = this.host;
        return null !== ww && this.guarded((() => ww.hPw())) ? ww : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var ww;
        const Pw = null !== (ww = this.module) && void 0 !== ww ? ww : await this.loadModule();
        if (null === Pw) return this.noHostWhy = pP, null;
        const Uw = this.hostOf(Pw),
          Fw = () => this.guarded((() => Uw.hPw()));
        if (Fw()) return Uw;
        const Dw = (0, Bw.I)();
        if (null !== Dw || (0, Bw.e)()) return this.noHostWhy = null !== Dw ? `its renderer was lost at home: ${Dw.why}` : "it is reloading", null;
        const uw = this.deps.createCanvas();
        uw.width = 1, uw.height = 1;
        const jw = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = Ow, null;
        const pw = (0, iw.e)().sampleCount;
        let ow;
        try {
          ow = await (0, sw.F)(Pw, "previewRenderer", uw, pw, Gw.d, jw)
        } catch (Lw) {
          throw Lw instanceof Mw.e ? this.stopForTrap(Lw) : (0, sw.B)(Lw) && await this.deps.onRenderFailed("start_failed", Lw), Lw
        }
        return this.guarded((() => Uw.Xww(ow))) ? ((0, Bw.B)(performance.now()), this.samples = pw, this.pageCanvas = uw, (0, xw.f)(this.registryOf(Pw)), Uw) : Fw() ? Uw : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const ww of this.previews.values())
          if (!ww.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ww, Pw) {
        for (const jw of this.previews.values()) jw.feed();
        if (this.stopped) return;
        this.module.M_(this.deps.heldLow()), kw.d.beforeFrame(this.module, Pw);
        const Uw = this.deps.now(),
          Fw = ww.frame(Pw);
        this.costs.push(this.deps.now() - Uw), this.costs.length > 120 && this.costs.shift();
        const Dw = 0 !== (256 & Fw),
          uw = 255 & Fw;
        this.lastFrameDrew = 0 !== (512 & Fw);
        for (const jw of this.previews.values()) {
          if (this.stopped) return;
          jw.collect(Dw)
        }
        if (!this.stopped) {
          if (0 !== (512 & Fw) && this.deps.onDrew(), Dw) {
            const Pw = ww.qPw();
            for (let ww = 0; ww + 1 < Pw.length; ww += 2) Pw[ww] === nw.H.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(Pw[ww], Pw[ww + 1])
          }
          if (uw === Xw) {
            const Pw = ww.ePw(),
              Uw = Pw[2] === nw.Sc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Uw})`), void this.deps.onRenderFailed(Uw, void 0, Pw[1], Pw[2] === nw.Sc.RESTORE_LOST)
          }
          if (uw === Nw) return this.stop(`renderer error ${ww.KPw()} (detail ${ww.tPw()})`), void this.deps.onFatal(ww.KPw(), ww.tPw());
          if (uw === bw) return this.stop("the page's renderer went with its session"), void console.warn(`${Rw} the previews stopped: the page's renderer went with its session`);
          (0, Zw.d)(Pw), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Ow : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Bw.e)() && null === (0, Bw.I)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Mw.l)(this.module) || "failed" === (0, hw.v)())
      }
      hostCall(ww, Pw) {
        if (this.settleIfTrapped()) return ww;
        try {
          return Pw()
        } catch (Uw) {
          if (this.stopIfTrapped(Uw)) return ww;
          throw Uw
        }
      }
      guarded(ww) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ww()
        } catch (Pw) {
          throw this.stopIfTrapped(Pw), Pw
        }
      }
      registryOf(ww) {
        return {
          h_: (Pw, Uw) => {
            this.hostCall(void 0, (() => {
              ww.h_(Pw, Uw)
            }))
          },
          A_: Pw => {
            this.hostCall(void 0, (() => {
              ww.A_(Pw)
            }))
          },
          ...void 0 === ww.n_ ? {} : {
            n_: (Pw, Uw) => {
              this.hostCall(void 0, (() => {
                var Fw;
                null === (Fw = ww.n_) || void 0 === Fw || Fw.call(ww, Pw, Uw)
              }))
            }
          },
          ...void 0 === ww.Q_ ? {} : {
            Q_: Pw => {
              this.hostCall(void 0, (() => {
                var Uw;
                null === (Uw = ww.Q_) || void 0 === Uw || Uw.call(ww, Pw)
              }))
            }
          },
          ...void 0 === ww.zPw ? {} : {
            zPw: (Pw, Uw, Fw, Dw) => {
              this.hostCall(void 0, (() => {
                var uw;
                null === (uw = ww.zPw) || void 0 === uw || uw.call(ww, Pw, Uw, Fw, Dw)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(Ow), (0, xw.f)(null)), !0)
      }
      stopIfTrapped(ww) {
        return !(null === this.module || !(0, Mw.n)(this.module, ww)) && (this.stopForTrap(ww), !0)
      }
      stopForTrap(ww) {
        this.stop(`their module trapped: ${(0,vw.j)(ww)}`), (0, xw.f)(null), (0, Cw.e)("previews", ww)
      }
      stop(ww) {
        this.stopped = !0, this.stopCause ??= ww;
        for (const Pw of this.previews.values()) Pw.abandon();
        this.noteIdle()
      }
      logError(ww, Pw) {
        const Uw = `${ww}:${Pw}`;
        this.loggedErrors.has(Uw) || (this.loggedErrors.add(Uw), console.warn(`${Rw} error ${ww} (detail ${Pw})`))
      }
    }
    let tP = null;

    function eP() {
      return tP ??= new KP(function() {
        const ww = (0, Hw.m)(Ew.clientSideServerUrls.staticUrl, {
          packUrl: ww => {
            var Pw, Uw;
            return null !== (Pw = null === (Uw = mw.g.current) || void 0 === Uw ? void 0 : Uw.modelUrl(ww)) && void 0 !== Pw ? Pw : null
          }
        });
        return {
          loadModule: oP,
          startModels: async ww => {
            const {
              pageModelPool: Pw
            } = await Uw.e(62).then((() => Uw(56485))), {
              pool: Fw
            } = Pw(ww);
            return (ww, Pw) => Fw.build(ww, Pw)
          },
          fetchAnimations: async () => pw(await (0, Fw.z)(DP())),
          playerFile: async () => (await (0, Hw.l)()).PLAYER_FILE,
          onAnimationsFailed: (ww, Pw) => {
            ow("previewAnimations", DP(), ww, Pw)
          },
          provideBuiltInAnimationPack: ww => {
            ew().provide(ww)
          },
          openExtras: Bw.G,
          files: ww,
          images: (0, mw.k)((0, Aw.m)(ww.url), (() => mw.g.current)),
          pack: mw.g,
          game: fw.c,
          fetchModel: ww => (0, Hw.i)(ww),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ww => requestAnimationFrame(ww),
          cancelFrame: ww => {
            cancelAnimationFrame(ww)
          },
          onRenderFailed: uP,
          onFatal: (ww, Pw) => {
            console.error(`${Rw} the previews stopped: renderer error ${ww} (detail ${Pw})`)
          },
          onDeviceLost: () => {
            (0, Bw.H)() === Sw.c.webgpu && ((0, aw.e)((0, hw.N)() ? (0, sw.Z)((0, hw.x)()) : null), gw.N.lost(), kw.d.lost((0, hw.N)() ? (0, hw.x)() : null))
          },
          onDrew: () => {
            gw.N.drew(), (0, lw.u)()
          },
          frameDue: lw.x,
          heldLow: lw.v
        }
      }()), tP
    }
    var QP = Uw(785),
      hP = Uw(41695);
    const EP = {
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
      ZP = "[bloxd-previews]";

    function gP(ww, Pw) {
      const {
        canvas: Uw
      } = Pw;
      Uw.style.width = "100%", Uw.style.height = "100%", Uw.style.display = "block", ww.appendChild(Uw)
    }

    function WP(ww) {
      const Pw = ww.getBoundingClientRect();
      return [Pw.width, Pw.height]
    }
    const nP = new WeakSet;

    function sP(ww) {
      const Pw = (0, hP.d)(ww),
        Uw = null === Pw ? -1 : AP(Pw);
      return -1 !== Uw ? Uw : (nP.has(ww) || (nP.add(ww), console.warn(`${ZP} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function aP(ww) {
      return null === ww ? -1 : AP(ww)
    }

    function AP(ww) {
      var Pw;
      return null !== (Pw = EP[ww]) && void 0 !== Pw ? Pw : -1
    }
    var lP = Uw(45667),
      dP = Uw(44838),
      HP = Uw(46434);
    class qP {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ww, Pw) {
        const Uw = void 0 === ww ? null : (0, dP.i)(ww),
          Fw = void 0 === Pw ? null : (0, dP.f)(Pw);
        return Uw === this.pet && Fw === this.aura || (this.pet = Uw, this.aura = Fw, this.companions = {
          pet: Uw && MP(Uw),
          aura: Fw && mP(Fw)
        }), this.companions
      }
    }

    function MP(ww) {
      var Pw;
      const Uw = HP.COSMETIC_MODEL_KEYS.get(ww.model);
      if (void 0 === Uw) return console.warn(`[bloxd-previews] pet model ${ww.model} isn't a Player attachment model`), null;
      const {
        scale: Fw,
        followOffset: Dw,
        yawOffset: uw,
        bobAmplitude: jw,
        bobHz: pw,
        clips: ow
      } = ww;
      return {
        model: Uw,
        scale: Fw,
        offset: Dw,
        yawOffset: uw,
        bobAmplitude: jw,
        bobHz: pw,
        flyClip: null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.fly) && void 0 !== Pw ? Pw : null
      }
    }

    function mP(ww) {
      const {
        opts: Pw,
        half: Uw
      } = (0, lP.e)(ww);
      return {
        opts: JSON.stringify(Pw),
        offset: ww.offset,
        half: Uw
      }
    }
    var fP = Uw(5593),
      BP = Uw(41250),
      zP = Uw(45673),
      YP = Uw(6183);
    const SP = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class iP {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.onDrawn = Dw, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, ww(Uw.width, Fw[1], Fw).then((ww => {
          if (this.closed) return void ww.close();
          gP(Pw, ww);
          const {
            style: Uw
          } = ww.canvas;
          Uw.position = "absolute", Uw.top = "0", Uw.visibility = "hidden", this.preview = ww, this.apply()
        })).catch((ww => {
          console.error(`${ZP} couldn't open a lineup figure`, ww)
        }))
      }
      isDrawn(ww) {
        return this.loaded && this.given === ww
      }
      update(ww, Pw, Uw, Fw, Dw, uw) {
        this.figure = ww, this.emote = Pw, this.shown = Uw, this.order = Fw, this.span = Dw, this.lineup = uw, this.apply()
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.preview) || void 0 === ww || ww.close(), this.preview = null
      }
      apply() {
        var ww;
        const {
          preview: Pw,
          figure: Uw,
          lineup: Fw
        } = this;
        if (null === Pw || null === Uw) return;
        this.given !== Uw ? (this.given = Uw, this.loaded = !1, this.setFigure(Pw, Uw), Pw.untilSettled().then((() => {
          this.given !== Uw || this.closed || Pw.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(Pw, Uw);
        const {
          left: Dw,
          width: uw
        } = this.span;
        Pw.resize(uw, Fw[1], Fw);
        const {
          style: jw
        } = Pw.canvas;
        jw.top = -(null !== (ww = Uw.lift) && void 0 !== ww ? ww : 0) * Fw[1] + "px", jw.left = `${Dw}px`, jw.width = `${uw}px`, jw.zIndex = this.order, jw.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(ww, Pw) {
        var Uw;
        this.givenEmote = this.emote;
        const Fw = null === Pw.YB ? 0 : null !== (Uw = (0, YP.d)(Pw.YB)) && void 0 !== Uw ? Uw : 0,
          Dw = null === this.emote ? sP(Pw.animation) : aP(this.emote);
        ww.setFigure(function(ww) {
          return JSON.stringify(Object.fromEntries(ww.cosmetics))
        }(Pw), Fw, Dw, Pw.size)
      }
    }
    class kP {
      constructor(ww, Pw) {
        this.open = Pw, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = WP(ww), this.layer = document.createElement("div");
        const {
          style: Uw
        } = this.layer;
        Uw.position = "relative", Uw.isolation = "isolate", Uw.overflow = "hidden", Uw.width = "100%", Uw.height = "100%", Uw.pointerEvents = "none", ww.appendChild(this.layer)
      }
      show(ww) {
        this.view = ww, this.place()
      }
      resize(ww, Pw) {
        this.size = [ww, Pw], this.place()
      }
      close() {
        for (const ww of this.figures) ww.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ww,
          shown: Pw,
          emotes: Uw
        } = this.view;
        for (const Dw of this.figures.splice(ww.length)) Dw.close();
        const {
          size: Fw
        } = this;
        ww.forEach(((Dw, uw) => {
          var jw, pw;
          const ow = function(ww, Pw, Uw, Fw) {
            let [Dw, uw] = Fw;
            const jw = (ww + .5) * Dw / Pw,
              pw = Math.min(Math.max(Dw / Pw, 2 * Uw * uw), 2 * Math.max(jw, Dw - jw));
            return {
              left: jw - pw / 2,
              width: pw
            }
          }(uw, ww.length, function(ww) {
            let {
              animation: Pw,
              size: Uw
            } = ww;
            const {
              aimed: Fw,
              ready: Dw
            } = SP;
            return (sP(Pw) === EP.gunAimed ? Fw : Dw) * Uw
          }(Dw), Fw);
          this.figures[uw] ??= new iP(this.open, this.layer, ow, Fw, (() => {
            this.checkDrawn()
          })), this.figures[uw].update(Dw, null !== (jw = null === Uw || void 0 === Uw ? void 0 : Uw[uw]) && void 0 !== jw ? jw : null, null !== (pw = Pw[uw]) && void 0 !== pw && pw, function(ww, Pw) {
            return String(Math.round(1e3 * ww) + Pw)
          }(Dw.size, uw), ow, Fw)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ww
        } = this;
        var Pw;
        ww.figures.every(((Pw, Uw) => !ww.shown[Uw] || this.figures[Uw].isDrawn(Pw))) && this.drawnView !== ww && (this.drawnView = ww, null === (Pw = ww.onDrawn) || void 0 === Pw || Pw.call(ww))
      }
    }
    const xP = new Uint32Array(5);

    function GP(ww) {
      return QP.d.indexOf(ww)
    }
    class vP {
      constructor(ww, Pw) {
        this.preview = ww, this.showView = Pw
      }
      show(ww) {
        this.showView(this.preview, ww)
      }
      resize(ww, Pw) {
        this.preview.resize(ww, Pw)
      }
      close() {
        this.preview.close()
      }
    }
    class CP {
      constructor(ww) {
        this.preview = ww, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = xP, this.tunings = new qP, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.detachControls = (0, fP.l)(ww, (() => {
          var ww;
          return null !== (ww = this.zoom) && void 0 !== ww ? ww : fP.h
        })), this.dev = {
          canvas: () => ww.canvas,
          captureFrame: Pw => (0, zP.e)((() => ww.isClosed ? null : ww.canvas), lw.e, Pw),
          isolateHead: () => {
            console.warn(`${ZP} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${ZP} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${ZP} fitOutfit: noa's character preview only`)
          },
          drawAt: Pw => {
            ww.drawAt(Pw)
          }
        }, this.apply(), this.ready = ww.untilSettled().then((() => {
          if (ww.isStopped) throw new Error(`${ZP} the previews stopped before the character drew: ${ww.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ww, Pw) {
        this.cosmetics[ww] = Pw, this.apply()
      }
      setArmour(ww) {
        ww.length === this.armour.length && ww.every(((ww, Pw) => ww === this.armour[Pw])) || (this.armour = ww, this.apply())
      }
      setParked(ww) {
        this.preview.setParked(ww)
      }
      setStill(ww) {
        this.preview.setStill(ww)
      }
      setNametag(ww) {
        var Pw;
        if (this.nametag = ww, null === (Pw = this.stopRasteringNametag) || void 0 === Pw || Pw.call(this), this.stopRasteringNametag = null, null === ww || void 0 === ww || !ww.name) return void this.preview.setNametag("", "null", "null");
        const Uw = () => {
          this.preview.setNametag(ww.name, JSON.stringify(ww.nameColour), JSON.stringify(ww.ranks))
        };
        BP.k.untilLoadedFor(ww.name).then((() => {
          this.nametag !== ww || this.preview.isClosed || (Uw(), this.stopRasteringNametag = (0, BP.i)(Uw))
        }))
      }
      playEmote(ww) {
        null === ww || ww !== this.emote ? (this.emote = ww, this.apply()) : this.preview.replay()
      }
      untilDrawn(ww) {
        return this.preview.untilSettled()
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(ww) {
        let {
          yaw: Pw,
          pitch: Uw,
          radius: Fw
        } = ww;
        const Dw = this.preview.orbit;
        null !== Dw && this.preview.setOrbit({
          alpha: Pw,
          beta: Uw,
          radius: null !== Fw && void 0 !== Fw ? Fw : Dw.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(ww) {
        this.zoom = ww;
        const Pw = this.preview.orbit;
        null !== ww && null !== Pw && this.preview.setOrbit({
          ...Pw,
          radius: ww.radius
        })
      }
      resize(ww, Pw, Uw) {
        this.preview.resize(ww, Pw, void 0, Uw)
      }
      close() {
        var ww;
        null === (ww = this.stopRasteringNametag) || void 0 === ww || ww.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, aP(this.emote));
        const ww = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        ww !== this.companions && (this.companions = ww, this.preview.setCompanions(ww))
      }
    }

    function yP(ww, Pw) {
      let {
        mobType: Uw,
        variation: Fw,
        animation: Dw
      } = Pw;
      ww.setMob(GP(Uw), null !== Fw && void 0 !== Fw ? Fw : "", 1, sP(Dw))
    }

    function RP(ww, Pw) {
      let {
        mobType: Uw,
        variation: Fw,
        metaInfo: Dw,
        tamed: uw
      } = Pw;
      ww.setPet(GP(Uw), Fw, Dw, uw)
    }
    const OP = {
      player: Vw,
      store: rw,
      showcase: Iw
    };
    class cP {
      constructor(ww) {
        this.page = ww, this.client = "wasm"
      }
      async openMob(ww) {
        return new vP(await this.open(ww, Jw), yP)
      }
      async openPet(ww) {
        return new vP(await this.open(ww, Jw), RP)
      }
      openMobLineup(ww) {
        return new kP(ww, ((ww, Pw, Uw) => this.page.openPreview(Jw, ww, Pw, Uw)))
      }
      async openCharacter(ww, Pw) {
        return new CP(await this.open(ww, OP[Pw]))
      }
      async open(ww, Pw) {
        const [Uw, Fw] = WP(ww), Dw = await this.page.openPreview(Pw, Uw, Fw);
        return gP(ww, Dw), Dw
      }
    }
  },
  55358: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55363: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  43962: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43940: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43948: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43934: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43956: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);