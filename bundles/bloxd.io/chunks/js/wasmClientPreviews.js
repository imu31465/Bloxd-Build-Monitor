export const id = 82;
export const ids = [82];
export const modules = {
  44799: (YY, QY, bY) => {
    function lY(YY) {
      return void 0 === YY ? void 0 : [YY[0], YY[1], YY[2]]
    }

    function HY(YY) {
      const QY = YY.particles;
      return {
        opts: {
          texture: QY.texture,
          capacity: QY.capacity,
          minLifeTime: QY.minLifeTime,
          maxLifeTime: QY.maxLifeTime,
          minSize: QY.minSize,
          maxSize: QY.maxSize,
          minEmitPower: QY.minEmitPower,
          maxEmitPower: QY.maxEmitPower,
          emitRate: QY.emitRate,
          gravity: lY(QY.gravity),
          dir1: lY(QY.dir1),
          dir2: lY(QY.dir2),
          colorGradients: QY.colorGradients,
          blendMode: QY.blendMode
        },
        half: [QY.width / 2, QY.height / 2, QY.depth / 2]
      }
    }
    bY.d(QY, {
      d: () => HY
    })
  },
  43953: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      f: () => BY
    });
    var lY = bY(139);
    const HY = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let vY = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      qY = HY;
    new Map, new Map, new Map;

    function BY(YY) {
      var QY;
      return null !== (QY = (0, lY.e)(vY, YY)) && void 0 !== QY ? QY : null
    }

    function VY(YY) {
      var QY;
      return null !== (QY = (0, lY.e)(qY, YY)) && void 0 !== QY ? QY : null
    }
  },
  41385: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      d: () => vY
    });
    const lY = new WeakMap;

    function HY(YY, QY) {
      return lY.set(YY, QY), YY
    }

    function vY(YY) {
      var QY;
      return null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : null
    }
  },
  44807: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      return new Promise((lY => {
        const HY = setTimeout((() => {
            vY(), lY(null)
          }), bY),
          vY = QY((() => {
            clearTimeout(HY);
            const QY = YY();
            lY(null === QY ? null : function(YY) {
              if (0 === YY.width || 0 === YY.height) return null;
              const QY = document.createElement("canvas");
              QY.width = YY.width, QY.height = YY.height;
              const bY = QY.getContext("2d");
              return bY ? (bY.drawImage(YY, 0, 0), QY) : null
            }(QY))
          }))
      }))
    }
    bY.d(QY, {
      d: () => lY
    })
  },
  40844: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY,
      f: () => vY
    });
    const lY = 4e5,
      HY = 2;

    function vY(YY, QY, bY) {
      let [vY, qY] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [YY, QY], BY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lY, VY = Math.min(Number.isFinite(bY) && bY > 0 ? bY : 1, HY);
      const yY = Math.max(0, vY, YY) * Math.max(0, qY, QY) * VY * VY;
      return yY > BY && (VY *= Math.sqrt(BY / yY)), [Math.max(1, Math.floor(Math.max(0, YY) * VY)), Math.max(1, Math.floor(Math.max(0, QY) * VY))]
    }
  },
  54759: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      WasmPreviewHost: () => IQ,
      pageBuiltInAnimationPack: () => fY,
      pagePreviews: () => pQ,
      previewModule: () => QQ
    });
    var lY = bY(3230),
      HY = bY(745);
    const vY = "[bloxd-wasm-client]";

    function qY(YY) {
      const QY = {
        wasm: "unknown",
        client: String(HY.e)
      };
      try {
        var bY;
        QY.wasm = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.Zf()) && void 0 !== bY ? bY : QY.wasm
      } catch {}
      return QY
    }
    async function BY(YY) {
      if (YY.length < 2 || 31 !== YY[0] || 139 !== YY[1]) return YY;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: QY
        } = await Promise.resolve().then((() => bY(5593)));
        return QY(YY)
      }
      const QY = new Blob([YY]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(QY).arrayBuffer())
    }

    function VY(YY, QY, lY, HY) {
      Promise.resolve().then((() => bY(41063))).then((bY => {
        let {
          reportDataLoadFailure: vY
        } = bY;
        vY(YY, QY, lY, HY)
      }), (QY => {
        console.warn(`${vY} ${YY} didn't load, and the report couldn't be sent`, lY.error, QY)
      }))
    }
    const yY = [3e4, 12e4, 3e5];
    class pY {
      constructor(YY) {
        this.deps = YY, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((YY => {
          this.resolveSet = YY
        }))
      }
      provide(YY) {
        return this.loading ??= this.load(YY), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(YY) {
        if (null !== this.setBytes) {
          if (YY.VYY(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const QY = this.instance,
          bY = qY(YY),
          lY = await async function(YY, QY) {
            let bY;
            try {
              bY = await YY()
            } catch (lY) {
              return {
                stage: "fetch",
                error: lY
              }
            }
            try {
              return QY(bY) ? null : {
                stage: "decode",
                error: null
              }
            } catch (lY) {
              return {
                stage: "decode",
                error: lY
              }
            }
          }((() => this.deps.fetch()), (bY => {
            if (QY !== this.instance) return this.setBytes = bY, !0;
            const lY = YY.VYY(bY);
            return lY && (this.setBytes = bY, this.resolveSet(bY)), lY
          }));
        if (null !== lY && QY === this.instance) {
          if ("fetch" === lY.stage) {
            this.loading = null;
            const bY = yY[this.retries++];
            void 0 !== bY && this.deps.later((() => {
              QY === this.instance && this.provide(YY)
            }), bY)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(lY, bY))
        }
      }
    }
    let ZY = null;

    function fY() {
      return ZY ??= new pY({
        fetch: async () => BY(await (0, lY.E)(CY(), {
          priority: "low"
        })),
        onFailed: (YY, QY) => {
          VY("builtInAnimations", CY(), YY, QY)
        },
        later: (YY, QY) => {
          setTimeout(YY, QY)
        }
      }), ZY
    }

    function CY() {
      return bY(54767)
    }
    var oY = bY(3224),
      FY = bY(1521),
      xY = bY(1041),
      KY = bY(1033),
      eY = bY(2393),
      DY = bY(7455),
      GY = bY(40989),
      AY = bY(41037),
      LY = bY(43372),
      mY = (bY(41094), bY(40842)),
      PY = bY(41183),
      rY = bY(41190),
      jY = bY(41197),
      cY = bY(41010),
      hY = bY(43421),
      wY = bY(43428),
      dY = bY(40987),
      gY = bY(43257),
      zY = bY(43290),
      iY = bY(41216),
      uY = bY(43302),
      OY = bY(43383),
      WY = bY(40878),
      tY = bY(40810),
      EY = bY(3216),
      UY = bY(40844);
    const NY = "[bloxd-previews]",
      IY = "their module trapped elsewhere",
      sY = "it has no renderer build",
      nY = 0,
      MY = 1,
      aY = 2,
      XY = 3,
      TY = 1,
      RY = 2,
      SY = 3,
      JY = 0,
      kY = 1,
      YQ = 2;

    function QQ(YY) {
      const QY = YY,
        bY = (0, GY.jb)(YY),
        lY = (0, GY.z)(YY);
      return null !== bY && null !== lY && "function" === typeof QY.QYY && "function" === typeof QY.HYY && "function" === typeof QY.BYY && "function" === typeof QY.yYY ? QY : null
    }

    function bQ() {
      return bY(54770)
    }
    async function lQ(YY, QY, lY) {
      var HY;
      let vY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === YY && (0, dY.F)();
      const BY = await (0, dY.X)();
      if (null === BY || (0, GY.D)(BY) || (0, dY.h)()) return;
      const VY = "webgpu" === BY.backend;
      if (!VY && "lost" !== YY) return;
      const yY = VY && (0, KY.n)(BY.adapter, null !== lY && void 0 !== lY ? lY : null, "lost" === YY, vY),
        pY = null !== (HY = "lost" === YY ? (0, AY.l)((0, oY.I)() ? (0, GY.jb)((0, oY.v)()) : null) : void 0) && void 0 !== HY ? HY : QY,
        ZY = VY ? (0, GY.Fb)(YY, void 0, (0, AY.d)(pY)) : (0, eY.l)() ? null : eY.f;
      if (null === ZY) {
        (0, dY.w)();
        try {
          await async function(YY, QY, lY, HY, vY) {
            let {
              restoreLost: BY,
              adapterRemembered: VY
            } = vY;
            const yY = (0, oY.I)(),
              {
                flushCrashReports: pY,
                reportRenderReload: ZY
              } = await Promise.resolve().then((() => bY(41063)));
            ZY(YY.backend, HY, qY(yY ? (0, oY.v)() : null), {
              from: "home",
              cause: QY,
              restoreLost: BY,
              adapterRemembered: VY,
              ...HQ(YY, QY, lY)
            }), await pY(zY.b)
          }(BY, YY, pY, null !== lY && void 0 !== lY ? lY : "start_failed" === YY ? 0 : 1, {
            restoreLost: vY,
            adapterRemembered: yY
          })
        } catch (CY) {
          console.warn(`${NY} ${BY.backend} failed at home (${YY}), and its report couldn't be sent`, CY)
        }(0, zY.i)()
      } else {
        var fY;
        const QY = HQ(BY, YY, pY),
          lY = `${VY?"WebGPU":"WebGL"} failed at home (${YY}${void 0===QY.error?"":`: ${QY.error instanceof Error?QY.error.message:(0,tY.j)(QY.error)}`}) and ${ZY}`;
        console.warn(`${NY} ${lY}: the previews stop`, null !== (fY = QY.error) && void 0 !== fY ? fY : ""), (0, dY.y)({
          why: lY,
          webgpu: VY
        });
        try {
          const {
            countRenderLost: lY
          } = await Promise.resolve().then((() => bY(41063)));
          lY(YY, QY.error, QY.context)
        } catch (FY) {
          console.warn(`${NY} ${BY.backend} failed at home (${YY}), and its count couldn't be sent`, FY)
        }
      }
    }

    function HQ(YY, QY, bY) {
      let {
        adapter: lY
      } = YY;
      return {
        error: bY,
        context: {
          adapter: lY,
          boundAtMs: "start_failed" === QY ? null : (0, dY.T)(),
          indirectHangs: (0, dY.I)(),
          restoresSkipped: (0, dY.W)()
        }
      }
    }
    let vQ = sY;
    async function qQ(YY) {
      if (!(0, oY.I)()) {
        await (null === YY || void 0 === YY ? void 0 : YY("renderer pick", {
          longStep: !0
        }));
        const QY = await (0, dY.X)();
        if (null === QY) return vQ = sY, null;
        if ((0, GY.D)(QY)) return vQ = function(YY) {
          return (0, GY.F)(YY) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${YY.missing.join(", ")}`
        }(QY), null;
        const bY = await QY.load();
        if (await (null === YY || void 0 === YY ? void 0 : YY("renderer instantiation", {
            longStep: !0
          })), await (0, gY.c)(bY), !(0, oY.I)()) return vQ = `its ${QY.backend} renderer build didn't load`, null
      }
      const QY = QQ((0, oY.v)());
      return null === QY && (vQ = "its module has no previews"), QY
    }
    class BQ {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.page = YY, this.host = QY, this.id = bY, this.canvas = lY, this.size = HY, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const qY = {
            ...vY.images,
            glbUrl: YY => {
              var QY;
              return null !== (QY = this.models.drawnUrl(YY)) && void 0 !== QY ? QY : vY.images.glbUrl(YY)
            }
          },
          BY = QY => YY.modelFile(QY);
        this.images = new LY.h(qY, (YY => {
          console.warn(`${NY} image ${YY.key.kind}:${YY.key.index}:${YY.key.word} failed`, YY.error)
        }), {
          fetchFile: BY,
          fetchImage: QY => YY.imageFile(QY)
        }), YY.startModels(), this.models = new PY.i(vY.files, ((QY, bY) => YY.buildModel(QY, bY)), (YY => {
          console.warn(`${NY} model file ${YY.file} (${YY.url}) failed`, YY.error)
        }), {
          fetchFile: BY,
          onWritten: (YY, QY) => {
            this.images.glbWritten(YY, QY)
          },
          onTaken: (YY, QY) => {
            this.images.glbTaken(YY, QY)
          }
        }), this.write = (YY, QY, bY) => {
          if (this.closed) return !0;
          if (YY === PY.d) {
            const YY = new DataView(bY.buffer, bY.byteOffset, jY.b),
              lY = YY.getUint32(0, !0),
              HY = YY.getUint32(jY.d, !0),
              vY = this.page.hostCall(YQ, (() => this.host.UQY(this.id, lY, QY, bY.subarray(jY.b))));
            return this.outcomes.push([HY, vY]), !0
          }
          return YY === LY.e && (this.page.hostCall(void 0, (() => {
            this.host.IQY(this.id, bY)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      get whyStopped() {
        return this.page.whyStopped
      }
      resize(YY, QY, bY, lY) {
        if (this.closed) return;
        this.shownAt = [YY, QY, bY, lY];
        const HY = this.drawScale,
          [vY, qY] = null === HY ? (0, UY.f)(YY, QY, this.page.dpr(), bY, lY) : [Math.max(1, Math.floor(YY * HY)), Math.max(1, Math.floor(QY * HY))];
        vY === this.size[0] && qY === this.size[1] || (this.size = [vY, qY], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, vY, qY)
        })), this.changed())
      }
      drawAt(YY) {
        this.drawScale = YY, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(YY, QY, bY, lY) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.TQY(this.id, YY, QY, bY, lY))))
      }
      setPet(YY, QY, bY, lY) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.JQY(this.id, YY, QY, bY, lY))))
      }
      setPlayer(YY, QY, bY) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.MQY(this.id, YY, QY, bY))))
      }
      setCompanions(YY) {
        var QY;
        let {
          pet: bY,
          aura: lY
        } = YY;
        if (this.closed) return;
        const HY = null !== (QY = null === bY || void 0 === bY ? void 0 : bY.model) && void 0 !== QY ? QY : -1,
          vY = new Float64Array(bY ? [bY.scale, ...bY.offset, bY.yawOffset, bY.bobAmplitude, bY.bobHz] : []),
          qY = new Float64Array(lY ? [...lY.offset, ...lY.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var YY, QY;
          this.host.nQY(this.id, HY, vY, null !== (YY = null === bY || void 0 === bY ? void 0 : bY.flyClip) && void 0 !== YY ? YY : "", null !== (QY = null === lY || void 0 === lY ? void 0 : lY.opts) && void 0 !== QY ? QY : "", qY)
        }))
      }
      setNametag(YY, QY, bY) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.RQY(this.id, YY, QY, bY)
        })))
      }
      setFigure(YY, QY, bY, lY) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.aQY(this.id, YY, QY, bY, lY))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const YY = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === YY || YY.length < 3 ? null : {
          alpha: YY[0],
          beta: YY[1],
          radius: YY[2]
        }
      }
      setOrbit(YY) {
        let {
          alpha: QY,
          beta: bY,
          radius: lY
        } = YY;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.SQY(this.id, QY, bY, lY)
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
      setParked(YY) {
        this.closed || YY === this.parked || (this.parked = YY, YY ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(YY) {
        this.closed || YY === this.still || (this.still = YY, YY || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((YY => {
          this.settled.push(YY)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, hY.f)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, mY.l)(), this.page.wake()
      }
      endRestage() {
        var YY;
        this.restaging = !1, null === (YY = this.restageHold) || void 0 === YY || YY.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [YY, QY] of this.outcomes) {
          const bY = QY === JY ? [] : [QY === kY ? YY : (YY | PY.h) >>> 0];
          this.models.taken(YY, bY)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(YY) {
        let QY = !1;
        if (YY) {
          const YY = this.host.QbY(this.id);
          for (const QY of YY) this.models.request(QY);
          const bY = this.host.YbY(this.id);
          bY.length > 0 && this.images.onEvent(bY), QY = YY.length > 0 || bY.length > 0
        }
        this.changedSinceFrame = !1;
        const bY = QY || this.loading;
        this.quiet = bY ? 0 : this.quiet + 1, bY ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(YY) {
        this.page.hostCall(void 0, (() => {
          const QY = this.host.close(this.id);
          QY.length > 0 && this.images.onEvent(QY), this.page.isTrapped || YY.BYY(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const YY = this.settled;
        this.settled = [];
        for (const QY of YY) QY()
      }
    }
    class VQ {
      constructor(YY) {
        this.deps = YY, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = sY, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: YY => {
            this.modelsFailed(YY)
          },
          onWorkerLost: YY => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${NY} a model worker was lost: ${YY}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.Cf = {
          setShaderPack: (YY, QY, bY, lY, HY) => this.takeShaderPack((vY => vY.f4(YY, QY, bY, lY, HY))),
          setShaderPackPreset: (YY, QY) => this.takeShaderPack((bY => bY.iW(YY, QY)))
        }, this.frame = YY => {
          this.frameId = null;
          const QY = this.host;
          if (!(null === QY || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(YY)) try {
              this.drawFrame(QY, YY)
            } catch (bY) {
              if (!this.stopIfTrapped(bY) && (this.stop(`their frame threw: ${(0,tY.j)(bY)}`), (0, GY.H)(bY))) return void this.deps.onRenderFailed("frames_refused", bY);
              console.warn(`${NY} the previews stopped: their frame threw`, bY)
            } else this.startFrames()
        }, YY.pack.onChange((() => {
          this.packChanged()
        })), YY.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const YY of this.previews.values()) YY.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const YY of this.previews.values()) YY.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var YY, QY;
        return null !== (YY = null === (QY = this.host) || void 0 === QY ? void 0 : QY.attached()) && void 0 !== YY && YY
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((YY, QY) => YY + QY), 0) / this.costs.length
      }
      async bindSession(YY, QY, bY) {
        const lY = this.binding,
          HY = this.sessionEnds;
        try {
          const vY = this.hostOf(YY);
          if (!vY.NQY()) {
            const QY = (0, uY.g)().sampleCount,
              qY = await bY(QY);
            if (this.sessionEnds !== HY) return this.keepRendererOfEndedSession(YY, vY, qY, QY, lY), QY;
            if (!vY.PQY(qY)) throw new Error("the page has a renderer already");
            (0, dY.B)(performance.now()), this.samples = QY, (0, OY.c)((0, GY.z)(YY))
          }
          if (!vY.attach(QY)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === lY && this.endBinding()
        }
      }
      keepRendererOfEndedSession(YY, QY, bY, lY, HY) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== HY) try {
          bY.free()
        } catch (vY) {
          console.warn(`${NY} an ended session's renderer didn't free`, vY)
        } else QY.PQY(bY) && ((0, dY.B)(performance.now()), this.samples = lY, (0, OY.c)(this.registryOf(YY)))
      }
      async beginSession() {
        var YY;
        let QY = () => {};
        const bY = new Promise((YY => {
          QY = YY
        }));
        this.binding = {
          done: bY,
          release: QY
        }, await (null === (YY = this.opening) || void 0 === YY ? void 0 : YY.catch((() => null)));
        const lY = this.pageCanvas;
        return this.pageCanvas = null, lY
      }
      endSession(YY) {
        var QY, bY;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = YY, this.endBinding(), YY) {
          try {
            var lY;
            null === (lY = this.host) || void 0 === lY || lY.detach()
          } catch (HY) {
            return void console.warn(`${NY} the session's core kept the page's renderer`, HY)
          }!0 === (null === (QY = this.host) || void 0 === QY ? void 0 : QY.attached()) && console.warn(`${NY} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (bY = this.host) || void 0 === bY ? void 0 : bY.NQY()) && (0, OY.c)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(YY) {
        return this.idleListeners.add(YY), this.noteIdle(), () => {
          this.idleListeners.delete(YY)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const YY = [...this.idleListeners];
        this.idleListeners.clear();
        for (const bY of YY) try {
          bY()
        } catch (QY) {
          console.warn(`${NY} a wait for the previews to close threw`, QY)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const YY = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, OY.c)(null);
        try {
          null === YY || void 0 === YY || YY.free()
        } catch (QY) {
          console.warn(`${NY} the previews' host didn't free as the core recycled`, QY)
        }
        return !0
      }
      endBinding() {
        var YY;
        null === (YY = this.binding) || void 0 === YY || YY.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(YY, QY, bY, lY) {
        const HY = await this.renderingHost(),
          vY = this.module;
        if (null === HY || null === vY) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(HY), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(vY)
        }));
        const qY = this.nextId++,
          BY = this.deps.createCanvas(),
          [VY, yY] = (0, UY.f)(QY, bY, this.deps.dpr(), lY);
        BY.width = VY, BY.height = yY;
        if (!this.guarded((() => (vY.HYY(qY, BY), HY.open(qY, VY, yY, YY))))) throw this.hostCall(void 0, (() => {
          vY.BYY(qY)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const pY = new BQ(this, HY, qY, BY, [VY, yY], this.deps);
        return this.previews.set(qY, pY), this.startFrames(), pY
      }
      prefetch(YY) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(YY) : Promise.resolve(this.module)).then((async QY => {
          null !== QY && (await (null === YY || void 0 === YY ? void 0 : YY("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(YY) {
        return this.prefetchedOr(YY, this.deps.fetchModel)
      }
      imageFile(YY) {
        return this.prefetchedOr(YY, lY.E)
      }
      prefetchedOr(YY, QY) {
        const bY = this.prefetchedFiles.get(YY);
        return void 0 === bY ? QY(YY) : bY.catch((() => QY(YY)))
      }
      async prefetchPlayerFiles() {
        const YY = this.deps.playerFile().then((YY => this.deps.files.url(YY))),
          QY = await Promise.all([YY, this.deps.images.lifeformAtlasUrl(hY.c)]).catch((() => null));
        if (null === QY) return;
        const [bY, lY] = QY, HY = (YY, QY) => {
          if (null === YY) return;
          const bY = QY(YY);
          this.prefetchedFiles.set(YY, bY), bY.catch((() => {
            this.prefetchedFiles.delete(YY)
          }))
        };
        HY(bY, (YY => this.modelFile(YY))), HY(lY, (YY => this.imageFile(YY)))
      }
      loadModule(YY) {
        return this.moduleLoad ??= this.deps.loadModule(YY).then((YY => (null === YY && (this.moduleLoad = null), YY)), (YY => {
          throw this.moduleLoad = null, YY
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((YY => {
          throw this.animationTable = null, YY
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((YY => (this.modelsFailed(YY), () => new Promise((() => {})))))
      }
      buildModel(YY, QY) {
        return this.startModels(), this.models.then((bY => bY(YY, QY))).then((YY => this.unavailable ? new Promise((() => {})) : YY))
      }
      restartModelsIfFailed() {
        const YY = [...this.previews.values()].some((YY => !YY.idleParked));
        !this.unavailable || this.modelsRestarted || YY || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(YY) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${NY} the model workers didn't start: models won't draw in the previews`, YY))
      }
      called(YY) {
        return 0 !== YY && this.logError(YY, 0), YY
      }
      closePreview(YY) {
        this.previews.delete(YY.id), null !== this.module && YY.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(YY) {
        if (null !== this.module && this.module !== YY) throw new Error("a second renderer module on one page");
        return this.module = YY, null === this.host && (this.host = this.guarded((() => new YY.QYY)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: YY
        } = this;
        null !== YY && this.outsideCall("the game's start or end", (() => {
          YY.XQY(this.deps.game.inGame())
        }))
      }
      takeShaderPack(YY) {
        return this.shaderPackCall = YY, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: YY,
          shaderPackCall: QY
        } = this;
        null !== YY && null !== QY && (this.outsideCall("the shader pack's hand-over", (() => {
          QY(YY) || console.warn(`${NY} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(YY, QY) {
        try {
          this.hostCall(void 0, QY)
        } catch (bY) {
          this.stop(`${YY} threw: ${(0,tY.j)(bY)}`), console.warn(`${NY} the previews stopped: ${YY} threw`, bY)
        }
      }
      async loadAnimations(YY) {
        const QY = qY(null),
          bY = this.module;
        try {
          QY.wasm = null === bY ? QY.wasm : this.hostCall(QY.wasm, (() => bY.Zf()))
        } catch {}
        let lY, HY;
        try {
          lY = await this.fetchAnimationTable()
        } catch (vY) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: vY
          }, QY)
        }
        if (!this.settleIfTrapped()) {
          try {
            HY = YY.sQY(lY)
          } catch (vY) {
            if (this.stopIfTrapped(vY)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: vY
            }, QY)
          }
          HY || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, QY)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = IY, null;
        const YY = this.host;
        return null !== YY && this.guarded((() => YY.NQY())) ? YY : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var YY;
        const QY = null !== (YY = this.module) && void 0 !== YY ? YY : await this.loadModule();
        if (null === QY) return this.noHostWhy = vQ, null;
        const bY = this.hostOf(QY),
          lY = () => this.guarded((() => bY.NQY()));
        if (lY()) return bY;
        const HY = (0, dY.P)();
        if (null !== HY || (0, dY.h)()) return this.noHostWhy = null !== HY ? `its renderer was lost at home: ${HY.why}` : "it is reloading", null;
        const vY = this.deps.createCanvas();
        vY.width = 1, vY.height = 1;
        const qY = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = IY, null;
        const BY = (0, uY.g)().sampleCount;
        let VY;
        try {
          VY = await (0, GY.O)(QY, "previewRenderer", vY, BY, WY.b, qY)
        } catch (yY) {
          throw yY instanceof cY.d ? this.stopForTrap(yY) : (0, GY.L)(yY) && await this.deps.onRenderFailed("start_failed", yY), yY
        }
        return this.guarded((() => bY.PQY(VY))) ? ((0, dY.B)(performance.now()), this.samples = BY, this.pageCanvas = vY, (0, OY.c)(this.registryOf(QY)), bY) : lY() ? bY : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const YY of this.previews.values())
          if (!YY.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(YY, QY) {
        for (const qY of this.previews.values()) qY.feed();
        if (this.stopped) return;
        this.module.yYY(this.deps.heldLow());
        const bY = this.deps.now(),
          lY = YY.frame(QY);
        this.costs.push(this.deps.now() - bY), this.costs.length > 120 && this.costs.shift();
        const HY = 0 !== (256 & lY),
          vY = 255 & lY;
        this.lastFrameDrew = 0 !== (512 & lY);
        for (const qY of this.previews.values()) {
          if (this.stopped) return;
          qY.collect(HY)
        }
        if (!this.stopped) {
          if (0 !== (512 & lY) && this.deps.onDrew(), HY) {
            const QY = YY.kQY();
            for (let YY = 0; YY + 1 < QY.length; YY += 2) QY[YY] === DY.F.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(QY[YY], QY[YY + 1])
          }
          if (vY === TY) {
            const QY = YY.EQY(),
              bY = QY[2] === DY._c.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${bY})`), void this.deps.onRenderFailed(bY, void 0, QY[1], QY[2] === DY._c.RESTORE_LOST)
          }
          if (vY === RY) return this.stop(`renderer error ${YY.WQY()} (detail ${YY.tQY()})`), void this.deps.onFatal(YY.WQY(), YY.tQY());
          if (vY === SY) return this.stop("the page's renderer went with its session"), void console.warn(`${NY} the previews stopped: the page's renderer went with its session`);
          (0, xY.e)(QY), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? IY : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, dY.h)() && null === (0, dY.P)()
      }
      get isTrapped() {
        return null !== this.module && ((0, cY.k)(this.module) || "failed" === (0, oY.r)())
      }
      hostCall(YY, QY) {
        if (this.settleIfTrapped()) return YY;
        try {
          return QY()
        } catch (bY) {
          if (this.stopIfTrapped(bY)) return YY;
          throw bY
        }
      }
      guarded(YY) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return YY()
        } catch (QY) {
          throw this.stopIfTrapped(QY), QY
        }
      }
      registryOf(YY) {
        return {
          lYY: (QY, bY) => {
            this.hostCall(void 0, (() => {
              YY.lYY(QY, bY)
            }))
          },
          qYY: QY => {
            this.hostCall(void 0, (() => {
              YY.qYY(QY)
            }))
          },
          ...void 0 === YY.vYY ? {} : {
            vYY: (QY, bY) => {
              this.hostCall(void 0, (() => {
                var lY;
                null === (lY = YY.vYY) || void 0 === lY || lY.call(YY, QY, bY)
              }))
            }
          },
          ...void 0 === YY.bYY ? {} : {
            bYY: QY => {
              this.hostCall(void 0, (() => {
                var bY;
                null === (bY = YY.bYY) || void 0 === bY || bY.call(YY, QY)
              }))
            }
          },
          ...void 0 === YY.bbY ? {} : {
            bbY: (QY, bY, lY, HY) => {
              this.hostCall(void 0, (() => {
                var vY;
                null === (vY = YY.bbY) || void 0 === vY || vY.call(YY, QY, bY, lY, HY)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(IY), (0, OY.c)(null)), !0)
      }
      stopIfTrapped(YY) {
        return !(null === this.module || !(0, cY.n)(this.module, YY)) && (this.stopForTrap(YY), !0)
      }
      stopForTrap(YY) {
        this.stop(`their module trapped: ${(0,tY.j)(YY)}`), (0, OY.c)(null), (0, EY.b)("previews", YY)
      }
      stop(YY) {
        this.stopped = !0, this.stopCause ??= YY;
        for (const QY of this.previews.values()) QY.abandon();
        this.noteIdle()
      }
      logError(YY, QY) {
        const bY = `${YY}:${QY}`;
        this.loggedErrors.has(bY) || (this.loggedErrors.add(bY), console.warn(`${NY} error ${YY} (detail ${QY})`))
      }
    }
    let yQ = null;

    function pQ() {
      return yQ ??= new VQ(function() {
        const YY = (0, rY.q)(FY.clientSideServerUrls.staticUrl, {
          packUrl: YY => {
            var QY, bY;
            return null !== (QY = null === (bY = hY.d.current) || void 0 === bY ? void 0 : bY.modelUrl(YY)) && void 0 !== QY ? QY : null
          }
        });
        return {
          loadModule: qQ,
          startModels: async YY => {
            const {
              pageModelPool: QY
            } = await bY.e(57).then((() => bY(55820))), {
              pool: lY
            } = QY(YY);
            return (YY, QY) => lY.build(YY, QY)
          },
          fetchAnimations: async () => BY(await (0, lY.E)(bQ())),
          playerFile: async () => (await (0, rY.n)()).PLAYER_FILE,
          onAnimationsFailed: (YY, QY) => {
            VY("previewAnimations", bQ(), YY, QY)
          },
          provideBuiltInAnimationPack: YY => {
            fY().provide(YY)
          },
          openExtras: dY.J,
          files: YY,
          images: (0, hY.i)((0, LY.n)(YY.url), (() => hY.d.current)),
          pack: hY.d,
          game: wY.d,
          fetchModel: YY => (0, rY.h)(YY),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: YY => requestAnimationFrame(YY),
          cancelFrame: YY => {
            cancelAnimationFrame(YY)
          },
          onRenderFailed: lQ,
          onFatal: (YY, QY) => {
            console.error(`${NY} the previews stopped: renderer error ${YY} (detail ${QY})`)
          },
          onDeviceLost: () => {
            (0, dY.M)() === iY.c.webgpu && ((0, AY.h)((0, oY.I)() ? (0, GY.jb)((0, oY.v)()) : null), KY.I.lost())
          },
          onDrew: () => {
            KY.I.drew(), (0, mY.p)()
          },
          frameDue: mY.v,
          heldLow: mY.r
        }
      }()), yQ
    }
    var ZQ = bY(722),
      fQ = bY(41385);
    const CQ = {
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
      oQ = "[bloxd-previews]";

    function FQ(YY, QY) {
      const {
        canvas: bY
      } = QY;
      bY.style.width = "100%", bY.style.height = "100%", bY.style.display = "block", YY.appendChild(bY)
    }

    function xQ(YY) {
      const QY = YY.getBoundingClientRect();
      return [QY.width, QY.height]
    }
    const KQ = new WeakSet;

    function eQ(YY) {
      const QY = (0, fQ.d)(YY),
        bY = null === QY ? -1 : GQ(QY);
      return -1 !== bY ? bY : (KQ.has(YY) || (KQ.add(YY), console.warn(`${oQ} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function DQ(YY) {
      return null === YY ? -1 : GQ(YY)
    }

    function GQ(YY) {
      var QY;
      return null !== (QY = CQ[YY]) && void 0 !== QY ? QY : -1
    }
    var AQ = bY(44799),
      LQ = bY(43953),
      mQ = bY(45550);
    class PQ {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(YY, QY) {
        const bY = void 0 === YY ? null : (0, LQ.f)(YY),
          lY = void 0 === QY ? null : (0, LQ.e)(QY);
        return bY === this.pet && lY === this.aura || (this.pet = bY, this.aura = lY, this.companions = {
          pet: bY && rQ(bY),
          aura: lY && jQ(lY)
        }), this.companions
      }
    }

    function rQ(YY) {
      var QY;
      const bY = mQ.COSMETIC_MODEL_KEYS.get(YY.model);
      if (void 0 === bY) return console.warn(`[bloxd-previews] pet model ${YY.model} isn't a Player attachment model`), null;
      const {
        scale: lY,
        followOffset: HY,
        yawOffset: vY,
        bobAmplitude: qY,
        bobHz: BY,
        clips: VY
      } = YY;
      return {
        model: bY,
        scale: lY,
        offset: HY,
        yawOffset: vY,
        bobAmplitude: qY,
        bobHz: BY,
        flyClip: null !== (QY = null === VY || void 0 === VY ? void 0 : VY.fly) && void 0 !== QY ? QY : null
      }
    }

    function jQ(YY) {
      const {
        opts: QY,
        half: bY
      } = (0, AQ.d)(YY);
      return {
        opts: JSON.stringify(QY),
        offset: YY.offset,
        half: bY
      }
    }
    var cQ = bY(5383),
      hQ = bY(40951),
      wQ = bY(44807),
      dQ = bY(5916);
    const gQ = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class zQ {
      constructor(YY, QY, bY, lY, HY) {
        this.onDrawn = HY, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, YY(bY.width, lY[1], lY).then((YY => {
          if (this.closed) return void YY.close();
          FQ(QY, YY);
          const {
            style: bY
          } = YY.canvas;
          bY.position = "absolute", bY.top = "0", bY.visibility = "hidden", this.preview = YY, this.apply()
        })).catch((YY => {
          console.error(`${oQ} couldn't open a lineup figure`, YY)
        }))
      }
      isDrawn(YY) {
        return this.loaded && this.given === YY
      }
      update(YY, QY, bY, lY, HY, vY) {
        this.figure = YY, this.emote = QY, this.shown = bY, this.order = lY, this.span = HY, this.lineup = vY, this.apply()
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.preview) || void 0 === YY || YY.close(), this.preview = null
      }
      apply() {
        var YY;
        const {
          preview: QY,
          figure: bY,
          lineup: lY
        } = this;
        if (null === QY || null === bY) return;
        this.given !== bY ? (this.given = bY, this.loaded = !1, this.setFigure(QY, bY), QY.untilSettled().then((() => {
          this.given !== bY || this.closed || QY.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(QY, bY);
        const {
          left: HY,
          width: vY
        } = this.span;
        QY.resize(vY, lY[1], lY);
        const {
          style: qY
        } = QY.canvas;
        qY.top = -(null !== (YY = bY.lift) && void 0 !== YY ? YY : 0) * lY[1] + "px", qY.left = `${HY}px`, qY.width = `${vY}px`, qY.zIndex = this.order, qY.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(YY, QY) {
        var bY;
        this.givenEmote = this.emote;
        const lY = null === QY.Um ? 0 : null !== (bY = (0, dQ.c)(QY.Um)) && void 0 !== bY ? bY : 0,
          HY = null === this.emote ? eQ(QY.animation) : DQ(this.emote);
        YY.setFigure(function(YY) {
          return JSON.stringify(Object.fromEntries(YY.cosmetics))
        }(QY), lY, HY, QY.size)
      }
    }
    class iQ {
      constructor(YY, QY) {
        this.open = QY, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = xQ(YY), this.layer = document.createElement("div");
        const {
          style: bY
        } = this.layer;
        bY.position = "relative", bY.isolation = "isolate", bY.overflow = "hidden", bY.width = "100%", bY.height = "100%", bY.pointerEvents = "none", YY.appendChild(this.layer)
      }
      show(YY) {
        this.view = YY, this.place()
      }
      resize(YY, QY) {
        this.size = [YY, QY], this.place()
      }
      close() {
        for (const YY of this.figures) YY.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: YY,
          shown: QY,
          emotes: bY
        } = this.view;
        for (const HY of this.figures.splice(YY.length)) HY.close();
        const {
          size: lY
        } = this;
        YY.forEach(((HY, vY) => {
          var qY, BY;
          const VY = function(YY, QY, bY, lY) {
            let [HY, vY] = lY;
            const qY = (YY + .5) * HY / QY,
              BY = Math.min(Math.max(HY / QY, 2 * bY * vY), 2 * Math.max(qY, HY - qY));
            return {
              left: qY - BY / 2,
              width: BY
            }
          }(vY, YY.length, function(YY) {
            let {
              animation: QY,
              size: bY
            } = YY;
            const {
              aimed: lY,
              ready: HY
            } = gQ;
            return (eQ(QY) === CQ.gunAimed ? lY : HY) * bY
          }(HY), lY);
          this.figures[vY] ??= new zQ(this.open, this.layer, VY, lY, (() => {
            this.checkDrawn()
          })), this.figures[vY].update(HY, null !== (qY = null === bY || void 0 === bY ? void 0 : bY[vY]) && void 0 !== qY ? qY : null, null !== (BY = QY[vY]) && void 0 !== BY && BY, function(YY, QY) {
            return String(Math.round(1e3 * YY) + QY)
          }(HY.size, vY), VY, lY)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: YY
        } = this;
        var QY;
        YY.figures.every(((QY, bY) => !YY.shown[bY] || this.figures[bY].isDrawn(QY))) && this.drawnView !== YY && (this.drawnView = YY, null === (QY = YY.onDrawn) || void 0 === QY || QY.call(YY))
      }
    }
    const uQ = new Uint32Array(5);

    function OQ(YY) {
      return ZQ.g.indexOf(YY)
    }
    class WQ {
      constructor(YY, QY) {
        this.preview = YY, this.showView = QY
      }
      show(YY) {
        this.showView(this.preview, YY)
      }
      resize(YY, QY) {
        this.preview.resize(YY, QY)
      }
      close() {
        this.preview.close()
      }
    }
    class tQ {
      constructor(YY) {
        this.preview = YY, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = uQ, this.tunings = new PQ, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.detachControls = (0, cQ.e)(YY, (() => {
          var YY;
          return null !== (YY = this.zoom) && void 0 !== YY ? YY : cQ.c
        })), this.dev = {
          canvas: () => YY.canvas,
          captureFrame: QY => (0, wQ.d)((() => YY.isClosed ? null : YY.canvas), mY.b, QY),
          isolateHead: () => {
            console.warn(`${oQ} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${oQ} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${oQ} fitOutfit: noa's character preview only`)
          },
          drawAt: QY => {
            YY.drawAt(QY)
          }
        }, this.apply(), this.ready = YY.untilSettled().then((() => {
          if (YY.isStopped) throw new Error(`${oQ} the previews stopped before the character drew: ${YY.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(YY, QY) {
        this.cosmetics[YY] = QY, this.apply()
      }
      setArmour(YY) {
        YY.length === this.armour.length && YY.every(((YY, QY) => YY === this.armour[QY])) || (this.armour = YY, this.apply())
      }
      setParked(YY) {
        this.preview.setParked(YY)
      }
      setStill(YY) {
        this.preview.setStill(YY)
      }
      setNametag(YY) {
        var QY;
        if (this.nametag = YY, null === (QY = this.stopRasteringNametag) || void 0 === QY || QY.call(this), this.stopRasteringNametag = null, null === YY || void 0 === YY || !YY.name) return void this.preview.setNametag("", "null", "null");
        const bY = () => {
          this.preview.setNametag(YY.name, JSON.stringify(YY.nameColour), JSON.stringify(YY.ranks))
        };
        hQ.j.untilLoadedFor(YY.name).then((() => {
          this.nametag !== YY || this.preview.isClosed || (bY(), this.stopRasteringNametag = (0, hQ.f)(bY))
        }))
      }
      playEmote(YY) {
        null === YY || YY !== this.emote ? (this.emote = YY, this.apply()) : this.preview.replay()
      }
      untilDrawn(YY) {
        return this.preview.untilSettled()
      }
      setOrbit(YY) {
        let {
          yaw: QY,
          pitch: bY,
          radius: lY
        } = YY;
        const HY = this.preview.orbit;
        null !== HY && this.preview.setOrbit({
          alpha: QY,
          beta: bY,
          radius: null !== lY && void 0 !== lY ? lY : HY.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(YY) {
        this.zoom = YY;
        const QY = this.preview.orbit;
        null !== YY && null !== QY && this.preview.setOrbit({
          ...QY,
          radius: YY.radius
        })
      }
      resize(YY, QY, bY) {
        this.preview.resize(YY, QY, void 0, bY)
      }
      close() {
        var YY;
        null === (YY = this.stopRasteringNametag) || void 0 === YY || YY.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, DQ(this.emote));
        const YY = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        YY !== this.companions && (this.companions = YY, this.preview.setCompanions(YY))
      }
    }

    function EQ(YY, QY) {
      let {
        mobType: bY,
        variation: lY,
        animation: HY
      } = QY;
      YY.setMob(OQ(bY), null !== lY && void 0 !== lY ? lY : "", 1, eQ(HY))
    }

    function UQ(YY, QY) {
      let {
        mobType: bY,
        variation: lY,
        metaInfo: HY,
        tamed: vY
      } = QY;
      YY.setPet(OQ(bY), lY, HY, vY)
    }
    const NQ = {
      player: MY,
      store: aY,
      showcase: XY
    };
    class IQ {
      constructor(YY) {
        this.page = YY, this.client = "wasm"
      }
      async openMob(YY) {
        return new WQ(await this.open(YY, nY), EQ)
      }
      async openPet(YY) {
        return new WQ(await this.open(YY, nY), UQ)
      }
      openMobLineup(YY) {
        return new iQ(YY, ((YY, QY, bY) => this.page.openPreview(nY, YY, QY, bY)))
      }
      async openCharacter(YY, QY) {
        return new tQ(await this.open(YY, NQ[QY]))
      }
      async open(YY, QY) {
        const [bY, lY] = xQ(YY), HY = await this.page.openPreview(QY, bY, lY);
        return FQ(YY, HY), HY
      }
    }
  },
  54767: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  54770: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  43413: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43394: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43399: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43392: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43404: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);