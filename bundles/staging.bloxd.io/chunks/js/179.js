export const id = 179;
export const ids = [179];
export const modules = {
  37750: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      e: () => zp
    });
    var Zp = gp(976),
      Tp = gp(37755);

    function zp() {
      var pp;
      return null !== (pp = (0, Zp.y)()) && void 0 !== pp ? pp : "unknown"
    }

    function Op(pp, op, gp, Zp, zp) {
      const Op = null === op ? "untimed" : `${Math.round(op)} ms`;
      return `frames stalled, ${gp}, gpu ${(0,Tp.e)(zp)}, blocking ${Op}, drawn ${Math.round(pp)} ms apart, timers ${Zp.timers}, timer gap ${Math.round(Zp.longestGapMs)} ms`
    }
  },
  11970: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      g: () => ap,
      k: () => Op,
      m: () => Ip,
      o: () => lp,
      q: () => jp,
      t: () => bp
    });
    var Zp = gp(937),
      Tp = gp(6752);

    function zp(pp) {
      return Op(pp) === Zp.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Op(pp) {
      return "object" === typeof pp && null !== pp ? pp.code : void 0
    }
    const Dp = new Set([Zp.d.failedConnectionArgs.code, Zp.d.failedConnectionArgs2.code, Zp.d.failedConnectionArgs4.code, Zp.d.failedConnectionArgs5.code]);

    function ap(pp) {
      return "refused" === (null === pp || void 0 === pp ? void 0 : pp.at) && Dp.has(pp.code)
    }
    let Bp = 0;

    function Ip() {
      return Bp++, 1 === Bp ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function lp(pp) {
      var op;
      return null !== (op = Object.keys(Tp.e).find((op => Tp.e[op] === pp))) && void 0 !== op ? op : null
    }

    function bp(pp) {
      return "notWhitelisted" === pp ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const jp = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37755: (pp, op, gp) => {
    function Zp(pp) {
      return String(pp).replace(/\d/g, (pp => String.fromCharCode(97 + Number(pp))))
    }
    gp.d(op, {
      e: () => Zp
    })
  },
  40916: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      f: () => Op
    });
    var Zp = gp(40908);
    const Tp = ["boot", "core_ready", "joined"];
    class zp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = pp, this.frames = op, this.onOver = gp, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = pp, this.step = gp, this.stepAtMs = pp, op || this.show(pp), !0)
      }
      reach(pp, op) {
        !this.open || Tp.indexOf(pp) <= Tp.indexOf(this.step) || (this.step = pp, this.stepAtMs = op, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(op - this.visibleFromMs, 0), this.visibleFromMs = op, this.gap.restart(op)))
      }
      pageShown(pp) {
        this.open && null === this.visibleFromMs && this.show(pp)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(pp, op) {
        var gp, Zp, Tp, zp;
        const Op = this.startMs;
        if (null === Op || this.over) return null;
        const Dp = null === this.visibleFromMs ? 0 : Math.max(op - this.visibleFromMs, 0);
        if (this.visibleMs + Dp < 2e3) return "hidden" !== pp ? this.done() : null !== this.visibleFromMs && (this.hide(op), this.hides++), null;
        const ap = null === this.visibleFromMs ? null : this.gap.seen(op),
          Bp = {
            end: pp,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + Dp,
            visibleMs: this.visibleMs + Dp,
            waitedMs: Math.max(op - Op, 0),
            stepWaitedMs: Math.max(op - this.stepAtMs, 0),
            hides: this.hides,
            page: null === ap ? "" : this.gap.words(!1, op),
            seenMs: null !== (gp = null === ap || void 0 === ap ? void 0 : ap.spanMs) && void 0 !== gp ? gp : 0,
            rafs: null !== (Zp = null === ap || void 0 === ap ? void 0 : ap.rafs) && void 0 !== Zp ? Zp : 0,
            timers: null !== (Tp = null === ap || void 0 === ap ? void 0 : ap.timers) && void 0 !== Tp ? Tp : 0,
            timerGapMs: null !== (zp = null === ap || void 0 === ap ? void 0 : ap.longestGapMs) && void 0 !== zp ? zp : 0
          };
        return this.done(), Bp
      }
      show(pp) {
        this.visibleFromMs = pp, this.gap.restart(pp), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(pp) {
        if (null === this.visibleFromMs) return;
        const op = Math.max(pp - this.visibleFromMs, 0);
        this.visibleMs += op, this.stepVisibleMs += op, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function Op(pp, op) {
      const gp = [
        ["", `boot unshown, ${pp.step}, ended ${pp.end}`], ...op.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...op.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === op.videoAd ? [] : [
          [", ", `ad:${op.videoAd}`]
        ],
        [", ", `step visible ${(0,Zp.j)(pp.stepVisibleMs)}`],
        [", ", `visible ${(0,Zp.j)(pp.visibleMs)}`], ...pp.page.split(" ").filter((pp => "" !== pp)).map(((pp, op) => [0 === op ? ", " : " ", pp])), [", ", `waited ${(0,Zp.j)(pp.waitedMs)}`], ...pp.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, Zp.f)(gp)
    }
  },
  40945: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      g: () => Bp,
      i: () => Dp,
      m: () => zp
    });
    var Zp = gp(937),
      Tp = gp(3399);

    function zp(pp) {
      const op = pp.endsWith(Zp.k);
      return {
        text: (op ? pp.slice(0, -Zp.k.length) : pp) || null,
        dropsCache: op
      }
    }
    const Op = "Either your internet isn't working or this is a bug.";

    function Dp(pp, op) {
      const gp = Bp(pp);
      return null !== gp.name && "" === Zp.d[gp.name].text && null !== op ? op : gp.reason
    }
    const ap = "You were removed from the game.";

    function Bp(pp) {
      var op;
      let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const zp = null !== (op = Object.keys(Zp.d).find((op => Zp.d[op].code === pp))) && void 0 !== op ? op : null;
      if (null === zp) return {
        code: pp,
        name: zp,
        reason: null !== gp && void 0 !== gp ? gp : `${Op}\nCode: ${pp}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Dp,
        canReconnect: Bp = !1
      } = Zp.d[zp], Ip = pp === Zp.d.outdatedVersion.code || pp === Zp.d.loadRecaptchaError.code;
      return {
        code: pp,
        name: zp,
        reason: "" !== Dp ? Dp : null !== gp && void 0 !== gp ? gp : pp === Zp.d.gameOrPluginKick.code ? ap : `Code: ${pp}`,
        canReconnect: Bp,
        automaticallyReconnect: (0, Tp.t)(pp),
        requiresRefresh: Ip
      }
    }
  },
  40894: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      g: () => Ip,
      i: () => Op,
      k: () => Tp,
      n: () => Dp,
      q: () => Bp
    });
    class Zp extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Tp(pp) {
      return pp instanceof RangeError && /call stack/i.test(pp.message) || pp instanceof Error && "InternalError" === pp.name && /recursion/i.test(pp.message)
    }
    const zp = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Op(pp) {
      var op;
      return pp instanceof WebAssembly.RuntimeError || pp instanceof Zp || Tp(pp) && zp.test(null !== (op = pp.stack) && void 0 !== op ? op : "")
    }

    function Dp(pp, op) {
      if (Op(pp)) throw pp;
      console.error(op, pp)
    }

    function ap(pp, op, gp, Tp, zp) {
      if (op % Tp !== 0 || op + gp > pp.byteLength) throw new Zp(`${zp}: ${gp} bytes at ${op}, ${Tp}-aligned, outside ${pp.byteLength} bytes of memory`)
    }

    function Bp(pp, op, gp, Zp, Tp) {
      return 0 === gp ? null : (ap(op, gp, Zp * pp.BYTES_PER_ELEMENT, pp.BYTES_PER_ELEMENT, Tp), new pp(op, gp, Zp))
    }

    function Ip(pp, op, gp, Zp, Tp) {
      return 0 === op ? null : (ap(pp, op, gp, Zp, Tp), new DataView(pp, op, gp))
    }
  },
  41001: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp
    });
    const Zp = {
      destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
      destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
      destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
      destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
      destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
      destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
      destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
      destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
      destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
      destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
    }
  },
  40867: (pp, op, gp) => {
    gp.d(op, {
      e: () => qp,
      i: () => Cp,
      k: () => bp,
      o: () => lp
    });
    const Zp = 2e3,
      Tp = "unavailable";
    let zp = () => Promise.resolve().then((() => gp(2403))),
      Op = null,
      Dp = null,
      ap = Bp();

    function Bp() {
      let pp = () => {};
      return {
        promise: new Promise((op => {
          pp = () => {
            op(null)
          }
        })),
        resolve: pp
      }
    }

    function Ip() {
      if (null === Op) {
        const pp = zp();
        Op = pp, pp.then((op => {
          Op === pp && (Dp = op)
        }), (() => {
          Op === pp && (Op = null)
        }))
      }
      return Op
    }

    function lp() {
      Ip().catch((() => {}))
    }

    function bp() {
      ap.resolve()
    }

    function jp(pp, op, gp, Zp) {
      if (null === pp) return {
        errorKind: op,
        fingerprint: Tp,
        dedupe: `${op}|${Zp}`
      };
      const {
        fingerprint: zp
      } = pp.clientErrorKey(op, gp, Zp);
      return {
        errorKind: op,
        fingerprint: zp,
        dedupe: zp
      }
    }

    function qp(pp, op, gp, Zp) {
      return null === Dp ? Zp ? (lp(), jp(null, pp, op, gp)) : null : jp(Dp, pp, op, gp)
    }
    async function Cp(pp, op, gp) {
      let Tp;
      const zp = new Promise((pp => {
        Tp = setTimeout((() => {
          pp(null)
        }), Zp)
      }));
      try {
        return jp(await Promise.race([Ip(), zp, ap.promise]), pp, op, gp)
      } catch {
        return jp(null, pp, op, gp)
      } finally {
        clearTimeout(Tp)
      }
    }
  },
  40864: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      BUILT_IN_ANIMATIONS_SITE: () => go,
      CAMERA_DIRECTOR_SITE: () => ao,
      CORE_ERRORS_SITE: () => Qp,
      EVENT_OVERFLOW_SITE: () => oo,
      FIRST_VIEW_SITE: () => zo,
      GraphicsLostError: () => lg,
      JOIN_SITE: () => hp,
      LEAVE_SITE: () => tp,
      MAIN_THREAD_SITE: () => Oo,
      MODEL_FEED_SITE: () => ep,
      MODEL_POOL_SITE: () => fp,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => jo,
      NON_FATAL_REPORTS_PER_SESSION: () => Wo,
      PIXEL_N_CHANGE_MEASUREMENT: () => fg,
      PREVIEW_ANIMATIONS_SITE: () => po,
      QUALITY_STEPS_SITE: () => Bo,
      RENDER_RELOAD_SITE: () => Np,
      REQUEST_DEVICE_SITE: () => Do,
      TEXTURE_NAMES_SITE: () => Kp,
      TEXTURE_PACK_FEED_SITE: () => Zo,
      TEXTURE_PACK_SWAP_SITE: () => To,
      TurnstilePageError: () => Rg,
      WASM_LOAD_SITE: () => Ep,
      countRenderLost: () => BZ,
      crashError: () => uo,
      crashReportsSettled: () => No,
      deviceLossFields: () => Tg,
      deviceLossWords: () => zZ,
      flushCrashReports: () => fo,
      joinFailureCode: () => Fg,
      loadRecoveryCode: () => ig,
      lokiTransport: () => io,
      modelFailureCode: () => Mg,
      readTrap: () => Dg,
      renderLoss: () => aZ,
      renderReloadMessage: () => OZ,
      reportBootUnshown: () => tg,
      reportCameraDirectorFault: () => oZ,
      reportCoreErrors: () => gg,
      reportCrash: () => Yo,
      reportDataLoadFailure: () => CZ,
      reportDisconnect: () => Lg,
      reportDroppedRequiredLimits: () => rg,
      reportEventOverflow: () => wg,
      reportFirstViewNoTerrain: () => Eg,
      reportFirstViewUnshown: () => hg,
      reportGlOpenReload: () => dg,
      reportLightFault: () => ug,
      reportLoadRecovery: () => Ug,
      reportLoadReload: () => vg,
      reportMainStall: () => eg,
      reportMemoryShed: () => xg,
      reportModelFailure: () => ng,
      reportModelPoolFailure: () => Xg,
      reportModelsModuleRetry: () => mg,
      reportNoBackendRetry: () => qg,
      reportPageJoinFailure: () => yg,
      reportPixelNChange: () => Kg,
      reportReconnectGaveUp: () => kg,
      reportRenderRecovery: () => ho,
      reportRenderReload: () => bZ,
      reportReplayFault: () => pZ,
      reportStaleBuildReload: () => UZ,
      reportStoppedCore: () => Bg,
      reportTerrainTextureFailure: () => jZ,
      reportTexturePackFeedLoadFailure: () => cg,
      reportTexturePackKeptOut: () => Gg,
      reportUnstreamedCoreLoad: () => Sg,
      reportUnusedSeat: () => Jg,
      reportWorkerLost: () => Pg,
      reportWorkerStartTimeout: () => Ng,
      reportWorldgenGaveUp: () => Yg,
      reportWorldgenLoadFailure: () => Wg,
      reportWorldgenWorkerLost: () => Hg,
      resetCrashReports: () => pg,
      setCrashAdPreload: () => so,
      setCrashBackend: () => yo,
      setCrashCoreRecycles: () => Jo,
      setCrashScreen: () => So,
      setCrashTransport: () => Vo,
      showCrash: () => ag,
      showJoinFailure: () => Ag,
      showUnsupported: () => bg,
      unknownSkyWords: () => og,
      unsupportedCrashScreen: () => jg,
      warmCrashCounts: () => Qo
    });
    var Zp = gp(792),
      Tp = gp(127),
      zp = gp(914),
      Op = gp(1817),
      Dp = gp(1682),
      ap = gp(2419),
      Bp = gp(976),
      Ip = gp(2416),
      lp = gp(6421),
      bp = gp(40867),
      jp = gp(7417),
      qp = gp(40876),
      Cp = gp(37755),
      ip = gp(3399),
      Up = gp(37750),
      rp = gp(6564),
      dp = gp(848),
      Vp = gp(843),
      vp = gp(3405),
      Sp = gp(9091),
      Rp = gp(1190),
      Fp = gp(40889),
      Ap = gp(40908),
      yp = gp(40916),
      sp = gp(40925),
      Jp = gp(40931),
      Lp = gp(40940),
      kp = gp(40843),
      Mp = gp(3339),
      np = gp(3341),
      Xp = gp(40969),
      mp = gp(40912),
      Wp = gp(40992),
      cp = gp(41006),
      Gp = gp(5995),
      wp = gp(41009),
      Pp = gp(40797),
      Hp = gp(40569),
      Yp = gp(41012);
    const xp = "[bloxd-wasm-client]",
      Qp = "coreErrors",
      Ep = "wasmLoad",
      hp = "join",
      tp = "leave",
      ep = "modelFeed",
      fp = "modelWorkerPool",
      Kp = "textureNames",
      Np = "renderReload",
      po = "previewAnimations",
      oo = "eventOverflow",
      go = "builtInAnimations",
      Zo = "texturePackFeed",
      To = "texturePackSwap",
      zo = "firstView",
      Oo = "mainThread",
      Do = "requestDevice",
      ao = "cameraDirector",
      Bo = "qualitySteps",
      Io = 300,
      bo = 64,
      jo = 8;
    let qo = 0;
    const Co = new Set,
      io = (pp, op) => {
        const gp = Lo[pp.kind],
          Zp = {
            backend: Ro,
            adPreload: Fo,
            coreRecycles: Ao
          };
        if (null === gp) return void Uo(pp, op, Zp, null);
        const Tp = (0, bp.e)(gp, pp.message, pp.code, pp.fatal);
        null === Tp ? eo("Loki", (async () => {
          Uo(pp, op, Zp, await (0, bp.i)(gp, pp.message, pp.code))
        })) : Uo(pp, op, Zp, Tp)
      };

    function Uo(pp, op, gp, Zp) {
      let {
        backend: Tp,
        adPreload: zp,
        coreRecycles: Op
      } = gp;
      const {
        kind: ap,
        code: Bp,
        site: lp,
        fatal: bp,
        details: jp
      } = pp;
      if (!bp)
        if (null === Zp || (0, Ip.b)(Zp.errorKind) || Co.has(Zp.dedupe)) {
          if (qo >= jo) return;
          qo++
        } else Co.add(Zp.dedupe);
      const qp = {
        ...jp,
        kind: ap,
        code: Bp,
        site: lp,
        fatal: String(bp),
        backend: Tp
      };
      zp && (qp.adPreload = "true"), Op > 0 && (qp.coreRecycles = String(Op)), null !== Zp && (qp.errorKind = Zp.errorKind, qp.fingerprint = Zp.fingerprint), op instanceof Error && "string" === typeof op.stack && (qp.causeStack = op.stack.slice(0, 2e3)), (0, Dp.YV)(uo(pp, op), qp)
    }
    let ro = io;

    function Vo(pp) {
      const op = ro;
      return ro = pp, op
    }
    let vo = () => {};

    function So(pp) {
      const op = vo;
      return vo = pp, op
    }
    let Ro = "unpicked",
      Fo = !1,
      Ao = 0;

    function yo(pp) {
      Ro = pp
    }

    function so(pp) {
      Fo = pp
    }

    function Jo(pp) {
      Ao = pp
    }
    const Lo = {
        crash: "wasm_load",
        unsupported: "wasm_load",
        model: "wasm_load",
        join: "matchmake_failed",
        pageJoin: null,
        coreError: null,
        meshHeap: null,
        recovered: null,
        unstreamedLoad: null,
        modelLate: null,
        worldgenLoad: null,
        texturePackLoad: null,
        texturePackKeptOut: null,
        terrainTexture: null,
        previewAnimations: null,
        builtInAnimations: null,
        seat: null,
        noTerrain: null,
        viewUnshown: null,
        bootUnshown: null,
        mainStall: null,
        staleBuild: "wasm_load",
        disconnect: "disconnect",
        linkCensus: "wasm_load",
        linksReadAfterView: "wasm_load",
        pixelNChange: "wasm_load"
      },
      ko = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Mo = new Set(["unstreamedLoad"]),
      no = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function Xo(pp) {
      return no.has(pp) || Mo.has(pp)
    }
    let mo = !1;
    const Wo = 20,
      co = new Map;
    let Go = 0,
      wo = 0;
    const Po = new Set,
      Ho = new Set;

    function uo(pp, op) {
      const gp = Object.assign(new Error(`${pp.code}: ${pp.message}`), {
        name: "WasmClientCrash",
        cause: null !== op && void 0 !== op ? op : void 0
      });
      return op instanceof Error && op.stack && (gp.stack = op.stack), gp
    }

    function Yo(pp) {
      var op, Zp;
      const {
        kind: Tp,
        code: zp,
        site: Op,
        fatal: Dp,
        message: Bp,
        error: Ip
      } = pp, lp = !1 !== pp.toTransport && !Mo.has(Tp), bp = !Dp && lp && !no.has(Tp), jp = {
        kind: Tp,
        code: zp,
        site: Op,
        fatal: Dp,
        message: Bp,
        details: null !== (op = pp.details) && void 0 !== op ? op : {}
      }, qp = `${zp}@${Op}${void 0===pp.instance?"":`#${pp.instance}`}${Dp?"!":""}`, Cp = (null !== (Zp = co.get(qp)) && void 0 !== Zp ? Zp : 0) + 1;
      if (co.set(qp, Cp), 1 === Cp && (Xo(Tp) || to((() => {
          const op = pp.countAs;
          void 0 === op || Po.has(op.errorKind) ? (0, ap.o)(Tp, zp, Bp) : (0, ap.k)(op.errorKind, op.code, `${op.error.name}: ${op.error.message}`)
        }))), void 0 !== pp.countAs && 1 === Cp && Eo(pp.countAs), Cp > 1 ? 0 === (Cp & Cp - 1) && to((() => {
          console.warn(`${xp} ${zp} at ${Op} reported ${Cp} times`)
        })) : bp && Go >= Wo ? to((() => {
          console.warn(`${xp} ${Tp} ${zp} at ${Op}: ${Bp} (not sent: the session's ${Wo} went)`, jp.details, null !== Ip && void 0 !== Ip ? Ip : "")
        })) : (bp && Go++, function(pp, op, Zp, Tp) {
          var zp, Op;
          const {
            kind: Dp,
            code: Bp,
            site: Ip,
            fatal: lp,
            message: bp,
            details: jp
          } = pp;
          to((() => {
            (lp ? console.error : console.warn)(`${xp} ${Dp} ${Bp} at ${Ip}: ${bp}`, jp, null !== op && void 0 !== op ? op : "")
          }));
          const qp = ko[Dp],
            Cp = null !== (zp = null !== (Op = Lo[Dp]) && void 0 !== Op ? Op : qp) && void 0 !== zp ? zp : null;
          Tp || null === Cp || xo((async () => {
            const {
              reportCappedWasmFailure: op,
              reportUncappedWasmFailure: Zp,
              reportWasmFailure: Tp
            } = await gp.e(265).then((() => gp(37741))), zp = no.has(Dp) ? Zp : void 0 === qp ? Tp : op, Op = function(pp) {
              let {
                kind: op,
                site: gp,
                fatal: Zp,
                details: Tp
              } = pp;
              if ("crash" !== op) return;
              return {
                ...Tp,
                site: gp,
                fatal: String(Zp)
              }
            }(pp), Ip = () => {
              void 0 === Op ? zp(Cp, bp, Bp) : zp(Cp, bp, Bp, Op)
            };
            Xo(Dp) ? (0, ap.d)(Ip) : Ip()
          }));
          Zp && to((() => {
            ro(pp, op)
          }))
        }(jp, Ip, lp, void 0 !== pp.countAs)), Dp) {
        var ip;
        const op = null !== (ip = pp.screen) && void 0 !== ip ? ip : {
          text: (0, cp.e)(jp, !0),
          reload: !0,
          stillBlocked: null
        };
        to((() => {
          vo(op)
        }))
      }
      return jp
    }

    function xo(pp) {
      eo("counts", (async () => {
        const {
          peekVisitSessionId: op
        } = await Promise.resolve().then((() => gp(1265)));
        null !== op() && (await pp(), mo = !0)
      }))
    }

    function Qo() {
      Promise.all([Promise.resolve().then((() => gp(1265))), gp.e(265).then((() => gp(37741)))]).catch((pp => {
        console.warn(`${xp} the counts' modules didn't load ahead`, pp)
      }))
    }

    function Eo(pp) {
      Po.has(pp.errorKind) || (Po.add(pp.errorKind), xo((async () => {
        const {
          reportClientError: op
        } = await Promise.resolve().then((() => gp(2397)));
        op(pp.errorKind, pp.error, pp.code, !0, void 0, pp.fields)
      })))
    }

    function ho(pp, op) {
      eo("render_lost", (async () => {
        const [{
          reportClientError: Zp
        }, {
          CAPPED_COUNTS_VISIT_CAP: Tp
        }] = await Promise.all([Promise.resolve().then((() => gp(2397))), gp.e(265).then((() => gp(37741)))]);
        Zp("render_lost", op, pp, !0, Tp)
      }))
    }

    function to(pp) {
      try {
        pp()
      } catch (op) {
        try {
          console.warn(`${xp} could not send a report`, op)
        } catch {}
      }
    }

    function eo(pp, op) {
      try {
        const gp = op().catch((op => {
          console.warn(`${xp} could not send the report to ${pp}`, op)
        })).finally((() => {
          Ho.delete(gp)
        }));
        Ho.add(gp)
      } catch (gp) {
        console.warn(`${xp} could not send the report to ${pp}`, gp)
      }
    }
    async function fo(pp) {
      let op;
      (0, bp.k)();
      const gp = new Promise((gp => {
        op = setTimeout(gp, pp)
      }));
      await Promise.race([Ko(), gp]), clearTimeout(op)
    }
    async function Ko() {
      if (await Promise.allSettled([...Ho]), mo) try {
        const {
          flushClientAnalyticsEvents: pp
        } = await Promise.resolve().then((() => gp(2007)));
        await pp()
      } catch (pp) {
        console.warn(`${xp} could not send the counts`, pp)
      }
    }
    async function No() {
      for (; Ho.size > 0;) await Promise.allSettled([...Ho])
    }

    function pg() {
      co.clear(), Go = 0, mo = !1, qo = 0, Co.clear(), wo = 0, Po.clear(), (0, qp.y)()
    }

    function og(pp) {
      const op = "object" === typeof pp && null !== pp ? pp.type : pp;
      return "string" !== typeof op ? "sky not named" : `sky ${JSON.stringify(Array.from(op).slice(0,bo).join(""))}`
    }

    function gg(pp, op, gp, Zp) {
      wo += op;
      for (const {
          code: Dp,
          detail: ap
        }
        of pp) {
        var Tp, zp, Op;
        const pp = (0, jp.ue)(Dp),
          op = (0, qp.h)(Dp, ap),
          Bp = (0, qp.o)(Dp, ap),
          Ip = op ? "CORE-RenderLinkPending" : null !== Bp ? (0, qp.n)(Bp) : `CORE-${pp}`,
          lp = (0, qp.d)(Dp, ap),
          bp = null === Zp || void 0 === Zp ? void 0 : Zp(Dp, ap),
          ip = void 0 !== (null === lp || void 0 === lp ? void 0 : lp.gpuDetails),
          Up = ip ? null === (Tp = (0, Vp.A)()) || void 0 === Tp ? void 0 : Tp.renderer : void 0,
          rp = ip ? ` ${(0,qp.t)()}` : "",
          dp = Array.from([Up && `gpu ${(0,Cp.e)(Up)}`, bp].filter(Boolean).join("; ")).slice(0, Io).join(""),
          vp = `core error ${pp}${null!==(zp=null===lp||void 0===lp?void 0:lp.words)&&void 0!==zp?zp:""}${rp}${dp?`: ${dp}`:""}`,
          Sp = {
            errorCode: String(Dp),
            detail: String(ap),
            droppedBefore: String(wo),
            wasmBuild: gp.wasm,
            clientVersion: gp.client,
            ...null === lp || void 0 === lp ? void 0 : lp.gpuDetails,
            ...Tg(Dp, ap)
          };
        (0, qp.k)(Dp, ap) ? to((() => {
          console.info(`${xp} coreError ${Ip}: ${vp} (not sent: a session's underwater twins note, no failure)`, Sp)
        })): null !== lp && (0, qp.x)(lp) ? to((() => {
          console.warn(`${xp} coreError ${Ip}: ${vp} (not sent: the session's render warnings of its kind went)`, Sp)
        })) : Zg(Dp) ? to((() => {
          console.warn(`${xp} coreError ${Ip}: ${vp} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Sp)
        })) : Yo({
          kind: op || "recovered" === Bp ? "recovered" : Og(Dp, ap),
          code: Ip,
          site: Qp,
          fatal: !1,
          message: vp,
          details: Sp,
          instance: null !== (Op = null === lp || void 0 === lp ? void 0 : lp.instance) && void 0 !== Op ? Op : zg(Dp, ap)
        })
      }
    }

    function Zg(pp) {
      if (pp !== jp.L.AudioUnknownSound && pp !== jp.L.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: op,
        lobbyName: gp
      } = (0, Op.b)();
      return null !== op && (!!(0, Zp.l)(op) || pp === jp.L.AudioUnknownSound && (0, Tp.g)(op, gp))
    }

    function Tg(pp, op) {
      if (pp !== jp.L.RenderDeviceLost) return;
      const gp = op >>> jp.T.LINKS_IN_FLIGHT_SHIFT & jp.T.LINKS_IN_FLIGHT_MAX,
        Zp = op >>> jp.T.OLDEST_LINK_SHIFT & jp.T.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(gp),
        oldestLinkMs: String(Zp * jp.T.OLDEST_LINK_UNIT_MS)
      }
    }

    function zg(pp, op) {
      return pp === jp.L.RenderDeviceLost && 0 !== (op & jp.T.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Og(pp, op) {
      return pp === jp.L.JobsHeapGaveUp ? "meshHeap" : (0, qp.i)(pp, op) ? "linksReadAfterView" : (0, qp.e)(pp, op) ? "linkCensus" : "coreError"
    }

    function Dg(pp) {
      return (0, wp.k)(pp instanceof Pp.d ? pp.trap : pp, Mp.C, Mp._)
    }

    function ag(pp, op, gp) {
      return Ig(pp, op, gp, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Bg(pp, op, gp) {
      return Ig(pp, op, gp, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Ig(pp, op, gp, Zp, Tp) {
      let {
        memoryDetails: zp = {},
        memoryStep: Op
      } = Zp;
      const {
        code: Dp,
        details: ap,
        message: Bp
      } = (0, Fp.Q)(pp, op), Ip = [];
      Object.assign(ap, (0, Hp.d)(pp.error)), null !== gp && (ap.trapKind = gp.kind, null !== gp.panic && (ap.panic = (0, wp.i)(gp.panic)), gp.refusedBytes > 0 && (ap.refusedAllocation = String(gp.refusedBytes)), Ip.push((0, wp.m)(gp.kind, gp.refusedBytes))), void 0 !== Op && Ip.push(`memory=${Op}`);
      const lp = pp.error instanceof lg;
      return Yo({
        kind: "crash",
        code: Dp,
        site: pp.site,
        fatal: Tp,
        message: [...Ip, Bp].join("; "),
        details: {
          ...ap,
          ...zp,
          ...void 0 === Op ? {} : {
            memoryStep: Op
          }
        },
        error: pp.error,
        screen: lp ? jg("graphicsLost") : void 0
      })
    }
    class lg extends Error {}

    function bg(pp, op, gp) {
      return Yo({
        kind: "unsupported",
        code: op,
        site: Ep,
        fatal: !0,
        message: gp,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: pp,
          status: op
        },
        screen: jg(pp)
      })
    }

    function jg(pp) {
      const op = (0, zp.z)(dp.siteUsed),
        gp = (0, cp.x)(pp, op),
        Zp = "noContext" === pp || "graphicsLost" === pp ? (0, cp.o)(pp, op) : null;
      return {
        text: gp,
        reload: "general:tryAgain" === gp.confirm,
        stillBlocked: Zp
      }
    }

    function qg(pp, op, gp) {
      return Yo({
        kind: "recovered",
        code: "reprobed" === pp ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Ep,
        fatal: !1,
        message: gp,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: op,
          step: pp
        }
      })
    }
    const Cg = 9;

    function ig(pp) {
      const op = "recovered" === pp.outcome ? "recovered" : "gave_up",
        gp = "load" === pp.step ? `wasm_load_${op}${pp.oom?"_oom":""}` : `no_context_${op}`;
      return "recovered" === pp.outcome ? `${gp}_t${Math.min(pp.tries,Cg)}` : "load" === pp.step ? `${gp}_${pp.stage}` : gp
    }

    function Ug(pp) {
      const {
        step: op,
        outcome: gp,
        tries: Zp,
        detail: Tp,
        details: zp = {}
      } = pp, Op = "load" === pp.step ? {
        stage: pp.stage,
        ...pp.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Yo({
        kind: "recovered",
        code: ig(pp),
        site: Ep,
        fatal: !1,
        message: Tp,
        details: {
          ...zp,
          step: op,
          outcome: gp,
          tries: String(Zp),
          ...Op
        }
      })
    }

    function rg(pp) {
      return Yo({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Do,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: pp.join(",")
        }
      })
    }

    function dg(pp) {
      return Yo({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Ep,
        fatal: !1,
        message: pp
      })
    }
    const Vg = "reload=wasm";

    function vg(pp, op, gp) {
      return Yo({
        kind: "unsupported",
        code: op,
        site: Ep,
        fatal: !1,
        message: [Vg, gp].join("; "),
        details: {
          cause: pp,
          status: op,
          fallback: "wasmReload"
        }
      })
    }

    function Sg() {
      const {
        code: pp,
        message: op
      } = Gp.d;
      return Yo({
        kind: "unstreamedLoad",
        code: pp,
        site: Ep,
        fatal: !1,
        message: op
      })
    }
    class Rg extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Fg(pp) {
      return pp instanceof Jp.n ? 0 === pp.code ? "JOIN-matchmake" : `JOIN-${pp.code}` : pp instanceof Jp.b ? 0 === pp.code ? `JOIN-${pp.stage}` : `JOIN-${pp.stage}-${pp.code}` : pp instanceof sp.b ? "JOIN-gameCode" : pp instanceof Rg ? "JOIN-turnstilePage" : pp instanceof Jp.u ? "JOIN-trafficCheck" : pp instanceof Sp.g ? "JOIN-timeout" : "JOIN-network"
    }

    function Ag(pp, op) {
      const gp = (0, Hp.j)(pp),
        Zp = {
          wasmBuild: op.wasm,
          clientVersion: op.client
        },
        Tp = pp instanceof Rg ? {
          text: (0, cp.r)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        zp = (0, Lp.h)(pp),
        Op = "expected" !== zp;
      return Yo({
        kind: "join",
        code: Fg(pp),
        site: hp,
        fatal: !0,
        message: gp,
        details: Zp,
        error: pp,
        screen: Tp,
        toTransport: Op,
        instance: zp
      })
    }

    function yg(pp, op, gp) {
      var Zp;
      const Tp = (0, Lp.h)(pp),
        zp = {
          cause: (pp instanceof Jp.b || pp instanceof Jp.n) && null !== (Zp = pp.serverText) && void 0 !== Zp ? Zp : "",
          sinceJoinStart: (0, vp.b)(gp.sinceJoinStartMs),
          game: gp.game,
          ...(0, vp.j)(),
          wasmBuild: op.wasm,
          clientVersion: op.client
        };
      return Yo({
        kind: "pageJoin",
        code: Fg(pp),
        site: hp,
        fatal: !1,
        message: (0, Hp.j)(pp),
        details: zp,
        error: pp,
        toTransport: "unrecognised" === Tp,
        instance: Tp
      })
    }
    const sg = {
      renewed: {
        code: "CORE-seatRenewed",
        message: "the early seat outlasted the room's hold, so the join reserved another"
      },
      lost: {
        code: "CORE-seatAbandoned",
        message: "the early seat's request failed before the join, so the join reserved another"
      },
      rematched: {
        code: "CORE-seatAbandoned",
        message: "the early seat was for a place matchmaking replaced"
      },
      abandoned: {
        code: "CORE-seatAbandoned",
        message: "the early seat was abandoned by a leave or a failed boot or join"
      }
    };

    function Jg(pp, op) {
      let {
        unused: gp,
        answered: Zp,
        Rm: Tp
      } = pp;
      const {
        code: zp,
        message: Op
      } = sg[gp], Dp = {
        unused: gp,
        answered: String(Zp),
        Rm: String(Tp),
        wasmBuild: op.wasm,
        clientVersion: op.client
      };
      return Yo({
        kind: "seat",
        code: zp,
        site: hp,
        fatal: !1,
        message: Op,
        details: Dp
      })
    }

    function Lg(pp, op, gp) {
      var Zp;
      let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Zp = pp.name) && void 0 !== Zp ? Zp : String(pp.code);
      const zp = {
          closeCode: String(pp.code),
          recognised: String(null !== pp.name),
          closeReason: gp.closeReason,
          sinceJoined: (0, vp.b)(gp.sinceJoinedMs),
          game: gp.game,
          ...(0, vp.j)(),
          wasmBuild: op.wasm,
          clientVersion: op.client
        },
        Op = null === pp.name && !(0, vp.f)(pp.code);
      return Yo({
        kind: "disconnect",
        code: Tp,
        site: tp,
        fatal: !1,
        message: "Left room",
        details: zp,
        toTransport: Op
      })
    }

    function kg(pp, op) {
      const gp = {
        ...(0, ip.x)(pp),
        wasmBuild: op.wasm,
        clientVersion: op.client
      };
      return Yo({
        kind: "disconnect",
        code: `reconnect-${(0,ip.u)(pp)}`,
        site: hp,
        fatal: !1,
        message: "Reconnect failed",
        details: gp
      })
    }

    function Mg(pp) {
      return pp.error instanceof np.f ? `MODEL-${pp.error.status}` : pp.error instanceof Xp.k ? "MODEL-ring" : "MODEL-network"
    }

    function ng(pp, op) {
      const gp = Mg(pp),
        Zp = `model file ${pp.file} ${pp.startup?"(startup) ":""}could not load`,
        Tp = {
          file: String(pp.file),
          url: pp.url,
          wasmBuild: op.wasm,
          clientVersion: op.client
        };
      return Yo({
        kind: pp.startup ? "model" : "modelLate",
        code: gp,
        site: ep,
        fatal: pp.startup,
        message: Zp,
        details: Tp,
        error: pp.error
      })
    }

    function Xg(pp, op) {
      const gp = {
        wasmBuild: op.wasm,
        clientVersion: op.client
      };
      return Yo({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: fp,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: gp,
        error: pp
      })
    }

    function mg(pp, op, gp) {
      const Zp = {
        delayMs: String(op),
        wasmBuild: gp.wasm,
        clientVersion: gp.client
      };
      pp instanceof np.f && (Zp.status = String(pp.status));
      return Yo({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: fp,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Zp,
        error: pp
      })
    }

    function Wg(pp, op) {
      const gp = {
        wasmBuild: op.wasm,
        clientVersion: op.client
      };
      return Yo({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Fp.L,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: gp,
        error: pp
      })
    }

    function cg(pp, op) {
      const gp = {
        wasmBuild: op.wasm,
        clientVersion: op.client
      };
      return Yo({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Zo,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: gp,
        error: pp
      })
    }

    function Gg(pp, op, gp, Zp) {
      const Tp = {
        wasmBuild: Zp.wasm,
        clientVersion: Zp.client
      };
      return Yo({
        kind: "texturePackKeptOut",
        code: (0, lp.f)("wasm", pp, op),
        site: To,
        fatal: !1,
        message: op.detail,
        details: Tp,
        error: gp
      })
    }

    function wg(pp, op) {
      const {
        frames: gp,
        acks: Zp,
        mask: Tp,
        outcome: zp
      } = pp, Op = {
        frames: String(gp),
        acks: String(Zp),
        mask: String(Tp),
        outcome: null !== zp && void 0 !== zp ? zp : "resynced",
        wasmBuild: op.wasm,
        clientVersion: op.client
      };
      return Yo({
        kind: "recovered",
        code: "rejoined" === zp ? "CORE-eventOverflowRejoin" : "failed" === zp ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: oo,
        fatal: !1,
        message: `the event buffer refused records in ${gp} frames`,
        details: Op
      })
    }

    function Pg(pp, op, gp) {
      return Yo({
        kind: "recovered",
        code: "CORE-workerLost",
        site: pp,
        fatal: !1,
        message: `a ${pp} worker was lost`,
        details: {
          reason: op,
          wasmBuild: gp.wasm,
          clientVersion: gp.client
        }
      })
    }

    function Hg(pp, op, gp, Zp) {
      const Tp = {
          reason: pp,
          pageBuild: Zp.build,
          pageAgeMin: String(Math.floor(Zp.ageMs / 6e4)),
          wasmBuild: gp.wasm,
          clientVersion: gp.client
        },
        zp = op ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Yo({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Fp.L,
        fatal: !1,
        message: zp,
        details: Tp
      })
    }

    function ug(pp, op, gp) {
      const Zp = {
        wasmBuild: gp.wasm,
        clientVersion: gp.client
      };
      return Yo({
        kind: "recovered",
        code: pp,
        site: Fp.w,
        fatal: !1,
        message: op,
        details: Zp
      })
    }

    function Yg(pp, op) {
      const gp = {
        lastReason: pp,
        wasmBuild: op.wasm,
        clientVersion: op.client
      };
      return Yo({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Fp.L,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: gp
      })
    }

    function xg(pp, op, gp) {
      return Yo({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Fp.u,
        fatal: !1,
        message: `${(0,kp.w)(pp)}: the session shed load`,
        details: {
          cause: pp,
          ...op,
          wasmBuild: gp.wasm,
          clientVersion: gp.client
        }
      })
    }

    function Qg(pp, op, gp, Zp) {
      var Tp, zp;
      return {
        game: pp,
        cause: op,
        census: null === gp ? "none" : JSON.stringify(gp),
        gpu: null !== (Tp = null === (zp = (0, Vp.A)()) || void 0 === zp ? void 0 : zp.renderer) && void 0 !== Tp ? Tp : "",
        browser: (0, qp.t)(),
        wasmBuild: Zp.wasm,
        clientVersion: Zp.client
      }
    }

    function Eg(pp, op, gp, Zp) {
      const Tp = (0, qp.u)(),
        zp = {
          ...Qg(pp, op, gp, Zp),
          renderWarned: String(Tp)
        },
        Op = `first view drew no whole terrain in ${mp.g/1e3} s, ${op}${Tp?", render warned":""}`;
      return Yo({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: zo,
        fatal: !1,
        message: Op,
        details: zp
      })
    }

    function hg(pp, op, gp, Zp, Tp) {
      const zp = {
          ...Qg(pp, gp.cause, Zp, Tp),
          waitedMs: String(Math.round(op.waitedMs)),
          visibleMs: String(Math.round(op.visibleMs)),
          drawnMs: String(Math.round(op.drawnMs)),
          frames: String(op.frames),
          renderPending: String(gp.renderPending),
          viewWait: null === gp.wait ? "none" : gp.wait.slice(0, 6).join(",")
        },
        Op = (0, Ap.g)(op, gp);
      return Yo({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: zo,
        fatal: !1,
        message: Op,
        details: zp
      })
    }

    function tg(pp, op, gp, Zp) {
      var Tp, zp;
      const Op = {
          game: pp,
          step: op.step,
          end: op.end,
          matchmaking: String(gp.matchmaking),
          pack: String(gp.pack),
          videoAd: gp.videoAd,
          stepVisibleMs: String(Math.round(op.stepVisibleMs)),
          visibleMs: String(Math.round(op.visibleMs)),
          stepWaitedMs: String(Math.round(op.stepWaitedMs)),
          waitedMs: String(Math.round(op.waitedMs)),
          hides: String(op.hides),
          seenMs: String(Math.round(op.seenMs)),
          rafs: String(op.rafs),
          timers: String(op.timers),
          timerGapMs: String(Math.round(op.timerGapMs)),
          gpu: null !== (Tp = null === (zp = (0, Vp.A)()) || void 0 === zp ? void 0 : zp.renderer) && void 0 !== Tp ? Tp : "",
          browser: (0, qp.t)(),
          wasmBuild: Zp.wasm,
          clientVersion: Zp.client
        },
        Dp = (0, yp.f)(op, gp);
      return Yo({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: zo,
        fatal: !1,
        message: Dp,
        details: Op
      })
    }

    function eg(pp, op, gp, Zp, Tp) {
      const zp = (0, Up.e)(),
        Op = (0, Up.b)(pp, op, gp, Zp, zp),
        Dp = {
          gpuModel: zp,
          wasmBuild: Tp.wasm,
          clientVersion: Tp.client
        };
      return Yo({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Oo,
        fatal: !1,
        message: Op,
        details: Dp
      })
    }
    const fg = "pixel_n_change";

    function Kg(pp, op, gp, Zp) {
      const Tp = "CORE-pixelNChange";
      (0, Dp.logClientMeasurement)(fg, Zp, {
        ...gp,
        code: Tp,
        message: op
      });
      const zp = {
        ...gp,
        ...Object.fromEntries(Object.entries(Zp).map((pp => {
          let [op, gp] = pp;
          return [op, String(gp)]
        })))
      };
      return Yo({
        kind: "pixelNChange",
        code: Tp,
        site: Bo,
        fatal: !1,
        message: op,
        details: zp,
        instance: pp,
        toTransport: !1
      })
    }

    function Ng(pp, op, gp) {
      return Yo({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: pp,
        fatal: !1,
        message: `a ${pp} worker did not start`,
        details: {
          waitedMs: String(Math.round(op)),
          wasmBuild: gp.wasm,
          clientVersion: gp.client
        }
      })
    }

    function pZ(pp, op, gp) {
      return Yo({
        kind: "recovered",
        code: "CORE-replayFault",
        site: pp,
        fatal: !1,
        message: `the replay's ${pp} failed`,
        details: {
          wasmBuild: gp.wasm,
          clientVersion: gp.client
        },
        error: op
      })
    }

    function oZ(pp, op) {
      const gp = {
          wasmBuild: op.wasm,
          clientVersion: op.client
        },
        Zp = pp instanceof Error ? pp.message : String(pp);
      return Yo({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: ao,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: gp,
        instance: Zp,
        error: pp
      })
    }
    const gZ = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function ZZ(pp) {
      if (0 === pp) return "none";
      const op = [60, 600, 3600].find((op => pp < op));
      return void 0 === op ? "ge3600" : `lt${op}`
    }

    function TZ(pp, op) {
      return null === pp ? "unbound" : (0, rp.i)(op - pp)
    }

    function zZ(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (pp & jp.T.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (pp & jp.T.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Cp.e)(ZZ(pp&jp.T.FRAMES))}`, `up ${(0,Cp.e)(TZ(op,gp))}`].filter(Boolean).join(", ")
    }

    function OZ(pp, op, gp) {
      const Zp = "lost" === op && void 0 !== gp ? ` (${gp})` : "";
      return `the ${pp} ${gZ[op]}${Zp}`
    }
    const DZ = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function aZ(pp, op, gp, Zp) {
      var Tp;
      let {
        restoreLost: zp = !1,
        adapterRemembered: Op = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Dp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const ap = null === gp || void 0 === gp ? void 0 : gp.message,
        Bp = "pipeline_failed" === op ? op : gp instanceof Rp.f ? "timeout" : (0, rp.q)("frames_refused" === op, "string" === typeof ap ? ap : ""),
        Ip = null === Zp.boundAtMs ? "unbound" : `up${(0,rp.g)(Dp-Zp.boundAtMs)}`,
        lp = null === Zp.adapter ? "no adapter" : (0, rp.p)(Zp.adapter),
        bp = `${!0===Zp.indirectHangs?" ih":""}${!0===Zp.restoresSkipped?" nr":""}${zp?" rl":""}${Op?" ar":""}`,
        jp = `${Bp} ${(0,Rp.i)()?"hidden":"visible"} ${Ip}${bp} ${lp}`;
      if ("webgpu" !== pp || "lost" !== op && "frames_refused" !== op) return {
        detail: jp,
        count: void 0
      };
      return {
        detail: jp,
        count: {
          errorKind: "render_lost",
          error: new Error(jp),
          code: (0, rp.A)(Bp, null !== (Tp = Zp.boundAtMs) && void 0 !== Tp ? Tp : Dp, Dp).code,
          fields: {
            renderBackend: Yp.b.webgpu
          }
        }
      }
    }

    function BZ(pp, op, gp) {
      const {
        count: Zp
      } = aZ("webgpu", pp, op, gp);
      void 0 !== Zp && Eo(Zp)
    }
    const IZ = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function lZ(pp) {
      var op;
      return null !== (op = pp instanceof Error ? pp.reason : void 0) && void 0 !== op ? op : ""
    }

    function bZ(pp, op, Zp) {
      var Tp, zp, Op, Dp, ap;
      let {
        from: Ip,
        cause: lp = "lost",
        restoreLost: bp = !1,
        adapterRemembered: jp = !1,
        error: ip,
        context: Up = DZ,
        session: Vp = IZ
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, vp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Sp,
        count: Rp
      } = aZ(pp, lp, ip, Up, {
        restoreLost: bp,
        adapterRemembered: jp
      }, vp), Fp = {
        reloadFrom: null !== Ip && void 0 !== Ip ? Ip : "",
        losses: String(op),
        cause: lp,
        detail: Sp,
        vendor: null !== (Tp = null === (zp = Up.adapter) || void 0 === zp ? void 0 : zp.vendor) && void 0 !== Tp ? Tp : "",
        architecture: null !== (Op = null === (Dp = Up.adapter) || void 0 === Dp ? void 0 : Dp.architecture) && void 0 !== Op ? Op : "",
        indirectHangs: String(Up.indirectHangs),
        restoresSkipped: String(Up.restoresSkipped),
        restoreLost: String(bp),
        adapterRemembered: String(jp),
        lossReason: lZ(ip),
        samples: String(Vp.samples),
        sunShadows: String(Vp.sunShadows),
        renderDistance: String(Vp.renderDistance),
        gpuFamily: null !== (ap = (0, Bp.i)()) && void 0 !== ap ? ap : "",
        browser: (0, qp.t)(),
        siteUsed: dp.siteUsed,
        wasmBuild: Zp.wasm,
        clientVersion: Zp.client
      }, Ap = "webgpu" !== pp && void 0 !== Ip ? function(pp, op, gp, Zp) {
        return `: ${pp}, ${op?"restore lost":"not restored"}, up ${(0,Cp.e)(TZ(gp,Zp))}`
      }(Ip, bp, Up.boundAtMs, vp) : "", yp = `${OZ(pp,lp)}${Ap}`, sp = Yo({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Np,
        fatal: !1,
        message: yp,
        details: Fp,
        error: ip,
        countAs: Rp
      });
      return eo("ga", (async () => {
        const {
          logError: op
        } = await Promise.resolve().then((() => gp(5724))), Zp = `${rp.e["webgpu"===pp?"WebGPU":"WebGL2"]}\n Error: ${Sp}`;
        op("warning", Zp), op("error", Zp)
      })), sp
    }

    function jZ(pp, op) {
      var gp, Zp;
      const Tp = null === pp.name ? "TEXTURE-sources" : null === pp.url ? "TEXTURE-nourl" : pp.error instanceof Wp.d ? `TEXTURE-${pp.error.status}` : "TEXTURE-network",
        zp = null === pp.name ? "terrain textures could not load" : `terrain texture ${pp.name} could not load`,
        Op = {
          texture: null !== (gp = pp.name) && void 0 !== gp ? gp : "",
          url: null !== (Zp = pp.url) && void 0 !== Zp ? Zp : "",
          wasmBuild: op.wasm,
          clientVersion: op.client
        };
      return Yo({
        kind: "terrainTexture",
        code: Tp,
        site: Fp.H,
        fatal: !1,
        message: zp,
        details: Op,
        error: pp.error
      })
    }
    const qZ = {
      previewAnimations: {
        site: po,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: go,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function CZ(pp, op, gp, Zp) {
      const {
        site: Tp,
        prefix: zp,
        name: Op
      } = qZ[pp], {
        stage: Dp,
        error: ap
      } = gp;
      return Yo({
        kind: pp,
        code: "decode" === Dp ? null === ap ? `${zp}-decode` : `${zp}-trap` : ap instanceof np.f ? `${zp}-${ap.status}` : `${zp}-network`,
        site: Tp,
        fatal: !1,
        message: "decode" === Dp ? `${Op} did not decode` : `${Op} could not load`,
        details: {
          url: op,
          wasmBuild: Zp.wasm,
          clientVersion: Zp.client
        },
        error: ap
      })
    }
    const iZ = "staleBuild";

    function UZ(pp, op, gp) {
      const Zp = {
          failedSite: pp.site,
          url: pp.url,
          from: pp.from,
          sameBuild: String(pp.from === op),
          reloadMs: String(Math.max(0, Date.now() - pp.at)),
          wasmBuild: gp.wasm,
          clientVersion: gp.client
        },
        Tp = `reloaded into a newer build after ${pp.site} failed to load: ${pp.error}`;
      return Yo({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: iZ,
        fatal: !1,
        message: Tp,
        details: Zp
      })
    }
  },
  40976: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      g: () => zp,
      i: () => Op
    });
    var Zp = gp(40561);
    const Tp = {
      horizontal: 2,
      vertical: 2
    };

    function zp(pp) {
      return pp()
    }

    function Op(pp, op) {
      return null === op ? pp : {
        horizontal: Math.min(pp.horizontal, op.horizontal),
        vertical: Math.min(pp.vertical, op.vertical)
      }
    }
    class Dp {
      constructor(pp, op, gp, Zp) {
        let zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = pp, this.signals = op, this.clock = gp, this.onCeiling = Zp, this.log = zp, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = pp => this.pacing() || this.held ? new Promise(((op, gp) => {
          this.queue.push((() => {
            let Zp;
            try {
              Zp = pp()
            } catch (Tp) {
              Zp = Promise.reject(Tp)
            }
            return Zp.then(op, gp)
          })), this.pump()
        })) : pp(), this.ceiling = pp ? {
          ...Tp
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const pp = this.reachableTarget();
        this.setCeiling(null !== pp && ap(Tp, pp) ? null : {
          ...Tp
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (pp ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(pp) {
        this.target = {
          ...pp
        }
      }
      distanceCeiling() {
        return null === this.ceiling ? null : {
          ...this.ceiling
        }
      }
      pacing() {
        return null !== this.joinedAt && this.viewed && !this.loadsReleased
      }
      get waiting() {
        return this.queue.length
      }
      sessionStopped() {
        this.queue.length > 0 && this.log(`${this.queue.length} waiting loads dropped: the session stopped`), this.queue.length = 0, this.held = !1, this.generation++, this.running = 0, this.draining = !1, this.pressureSince = null, this.cancelPump(), null !== this.joinedAt && this.endPacing()
      }
      sessionPace() {
        const {
          generation: pp
        } = this;
        return op => pp !== this.generation ? new Promise((() => {})) : this.pace(op)
      }
      check() {
        if (null === this.joinedAt) return;
        const pp = this.clock.now(),
          op = pp - this.joinedAt,
          gp = op >= 36e4,
          Zp = gp ? !this.gcHigh() : this.calm();
        op >= 3e4 && this.signals.markBaseline(), pp - this.lastLogAt >= 3e4 && (this.lastLogAt = pp, this.logState(op)), !this.loadsReleased && op >= 18e4 && Zp && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(op/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Tp
        } = this, zp = this.reachableTarget(), Op = this.signals.sheds() > this.shedsAtJoin;
        if (Op && null !== Tp && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(op/1e3)} s after the join`)), null !== Tp && null !== zp && !Op && Zp && op >= 9e4 && pp - this.lastStepAt >= 3e4) {
          var Dp;
          const Zp = function(pp, op) {
            return pp.horizontal < op.horizontal ? {
              horizontal: pp.horizontal + 1,
              vertical: pp.vertical
            } : pp.vertical < op.vertical ? {
              horizontal: pp.horizontal,
              vertical: pp.vertical + 1
            } : null
          }(Tp, zp);
          null === Zp ? (this.lastStepAt = pp, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(op/1e3)} s after the join`)) : (gp || (null !== (Dp = this.signals.headroomBytes()) && void 0 !== Dp ? Dp : 1) > 0) && (this.lastStepAt = pp, this.rings++, this.setCeiling(ap(Zp, zp) ? null : Zp), this.log(`ring ${this.rings} up: render distance [${Zp.horizontal}, ${Zp.vertical}] of [${zp.horizontal}, ${zp.vertical}], ${Math.round(op/1e3)} s after the join${gp?" (backstop)":""}`))
        }
        var Bp;
        if (this.loadsReleased && (null === this.ceiling || Op)) return this.log(`done ${Math.round(op/1e3)} s after the join: rings ${this.rings}`), null === (Bp = this.stopCheck) || void 0 === Bp || Bp.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var pp;
        null === (pp = this.stopCheck) || void 0 === pp || pp.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(pp) {
        const op = this.signals.gc(),
          gp = this.signals.headroomBytes(),
          Tp = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(pp/1e3)} s: rings ${this.rings}, ceiling ${Tp}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===op?"-":op.full30s}${!0===(null===op||void 0===op?void 0:op.high)?" high":""}, headroom ` + (null === gp ? "-" : `${Math.round(gp/Zp.f)} MiB`))
      }
      snapshot() {
        var pp, op;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (pp = null === (op = this.ceiling) || void 0 === op ? void 0 : op.horizontal) && void 0 !== pp ? pp : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const pp = this.signals.gc();
        return null === pp || pp.full30s <= 1 && !pp.high
      }
      gcHigh() {
        var pp;
        return !0 === (null === (pp = this.signals.gc()) || void 0 === pp ? void 0 : pp.high)
      }
      setCeiling(pp) {
        this.ceiling = pp, this.onCeiling(null === pp ? null : {
          ...pp
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var pp, op, gp;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (pp = this.stopCheck) || void 0 === pp || pp.call(this), this.stopCheck = null, null !== this.ceiling && (op = this.ceiling, gp = Tp, op.horizontal === gp.horizontal && op.vertical === gp.vertical) || this.setCeiling({
          ...Tp
        })
      }
      drainBacklog() {
        this.held = !1, this.draining = this.queue.length > 0, this.pump()
      }
      reachableTarget() {
        return null === this.target ? null : this.signals.reachable(this.target)
      }
      pump() {
        if (this.cancelPump(), this.held) return;
        const pp = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!pp || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const pp = this.clock.now();
            if (this.pressureSince ??= pp, pp - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const pp = this.queue.shift();
          if (void 0 === pp) return;
          this.start(pp)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var pp;
        null === (pp = this.stopPump) || void 0 === pp || pp.call(this), this.stopPump = null
      }
      start(pp) {
        this.running++;
        const {
          generation: op
        } = this;
        let gp = !1,
          Zp = null;
        const Tp = () => {
          var pp;
          gp || (gp = !0, null === (pp = Zp) || void 0 === pp || pp(), op === this.generation && (this.running--, this.pump()))
        };
        Zp = this.clock.after(1e4, Tp), pp().finally(Tp)
      }
    }

    function ap(pp, op) {
      return op.horizontal <= pp.horizontal && op.vertical <= pp.vertical
    }
  },
  40912: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      g: () => Tp,
      k: () => Op,
      n: () => ap
    });
    var Zp = gp(7419);
    const Tp = 3e4,
      zp = 900;

    function Op(pp, op) {
      const gp = null === pp ? 0 : op - pp;
      return gp <= zp ? gp : 0
    }
    class Dp {
      constructor(pp) {
        this.bl = pp, this.waitedMs = 0, this.lastMs = null
      }
      frame(pp, op) {
        return !!op || (this.waitedMs += Op(this.lastMs, pp), this.lastMs = pp, !(this.waitedMs < Tp) && (this.bl(), !0))
      }
    }

    function ap(pp, op) {
      return 0 === (pp & Zp.Y.ChunkRequested) ? "no_chunk_request" : 0 === (pp & Zp.Y.ChunkStored) ? "chunk_not_stored" : 0 === (pp & Zp.Y.MeshLanded) ? "not_meshed" : null === op ? "no_frame_drawn" : 0 === op.terrainParts ? "no_terrain_parts" : op.terrainCompiling > 0 ? "terrain_compiling" : op.terrainOpaque + op.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  40908: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      e: () => Op,
      f: () => lp,
      g: () => Ip,
      j: () => Bp
    });
    var Zp = gp(923),
      Tp = gp(40912);
    const zp = ["view", "startup", "skipped"];

    function Op(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
      return 0 === pp.clientWidth || 0 === pp.clientHeight || 0 === op.width || 0 === op.height
    }

    function Dp(pp) {
      if (null === pp) return "none";
      const [op, gp, Zp, Tp] = pp, zp = [
        ["link", op],
        ["terrain", gp],
        ["held", Zp],
        ["other", Tp]
      ];
      let Op = "none",
        Dp = 0;
      for (const [ap, Bp] of zp) Bp > Dp && (Op = ap, Dp = Bp);
      return Op
    }
    class ap {
      constructor(pp) {
        this.gap = pp, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(pp, op) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = pp, op || this.pageShown(pp))
      }
      pageShown(pp) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = pp, this.gap.restart(pp))
      }
      animationFrame(pp, op, gp) {
        !this.open || null === this.visibleFromMs || pp <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === op ? this.gap.paced() : "skipped" === op ? this.undrawn.skipped++ : "none" === op && this.undrawn[gp ? "startup" : "view"]++)
      }
      frame(pp) {
        this.open && (this.drawnMs += (0, Tp.k)(this.lastFrameMs, pp), this.lastFrameMs = pp, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(pp, op) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === pp) return this.gap.stop(), null;
        const gp = null === this.visibleFromMs ? null : this.gap.words(!1, op);
        return this.gap.stop(), {
          end: pp,
          waitedMs: Math.max(op - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(op - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: gp
        }
      }
    }

    function Bp(pp) {
      return pp < 5e3 ? "brief" : pp < 15e3 ? "short" : pp < 6e4 ? "long" : "very_long"
    }

    function Ip(pp, op) {
      var gp, Zp;
      const Tp = [...null === pp.page ? [] : pp.page.split(" "), ...zp.filter((op => pp.undrawn[op] > 0)).map((pp => `undrawn:${pp}`)), ...op.canvasEmpty ? ["canvas:empty"] : []];
      return lp([
        ["", `first view unshown, ${op.cause}, ended ${pp.end}`],
        [", ", 0 === pp.visibleMs ? "visible none" : `visible ${Bp(pp.visibleMs)}`],
        [", ", 0 === pp.frames ? "no frames" : `drew ${Bp(pp.drawnMs)}`], ...Tp.map(((pp, op) => [0 === op ? ", " : " ", pp])), [", ", `waited ${Bp(pp.waitedMs)}`],
        [", ", op.bound ? "bound" : "unbound"], ...op.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", op.startupLoaded ? "startup in" : "startup out"],
        [", ", op.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${Dp(op.wait)}${(null!==(gp=null===(Zp=op.wait)||void 0===Zp?void 0:Zp[4])&&void 0!==gp?gp:0)>0?" gapped":""}`]
      ])
    }

    function lp(pp) {
      let op = "";
      for (const [gp, Tp] of pp) {
        const pp = op + gp + Tp;
        if (pp.length > Zp.qb) break;
        op = pp
      }
      return op
    }
  },
  40925: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp,
      d: () => Up,
      h: () => Cp,
      l: () => ip,
      p: () => bp,
      s: () => jp,
      t: () => Ip,
      v: () => lp,
      z: () => qp
    });
    class Zp extends Error {
      constructor(pp) {
        super(`the join's code did not load: ${pp instanceof Error?pp.message:String(pp)}`, {
          cause: pp
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === pp || void 0 === pp ? void 0 : pp.request
      }
    }
    let Tp = null,
      zp = null,
      Op = null;
    const Dp = [];
    let ap = null;

    function Bp(pp, op) {
      try {
        pp(op)
      } catch (gp) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", gp)
      }
    }

    function Ip() {
      return ap
    }

    function lp(pp) {
      null === ap ? Dp.push(pp) : Bp(pp, ap)
    }

    function bp(pp) {
      return Tp ??= Promise.all([gp.e(132), gp.e(97), gp.e(199), gp.e(104), gp.e(241), gp.e(273), gp.e(130), gp.e(292), gp.e(125), gp.e(329), gp.e(270), gp.e(330), gp.e(118), gp.e(107), gp.e(56), gp.e(122), gp.e(208), gp.e(311), gp.e(154), gp.e(331), gp.e(79)]).then((() => gp(45335))).then((op => {
        op.loadAudio(pp), ap = op;
        for (const pp of Dp.splice(0)) Bp(pp, op);
        return op
      })).catch((pp => {
        throw Tp = null, pp
      })), Tp
    }
    async function jp(pp, op) {
      try {
        const gp = await bp(pp);
        await gp.loadClientGame(op)
      } catch (gp) {
        throw new Zp(gp)
      }
    }

    function qp(pp, op) {
      zp = {
        running: pp,
        shell: op
      }
    }

    function Cp() {
      return Op
    }
    async function ip(pp) {
      const op = zp;
      if ((null === op || void 0 === op ? void 0 : op.running) !== pp) throw new Error("the core's session has ended");
      const gp = await bp(op.shell.audio).catch((pp => {
        throw new Zp(pp)
      }));
      if (null !== Op) return Op;
      if (zp !== op || pp.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Op = gp.startGameHost(pp, op.shell), null === Op) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Op
    }

    function Up() {
      null !== Op && (null !== ap ? ap.endGameHost(Op) : Op.closeGame()), Op = null, zp = null
    }
  },
  40931: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      f: () => zp,
      h: () => Op,
      j: () => Tp,
      n: () => jp,
      o: () => Ip,
      p: () => ap,
      t: () => bp,
      u: () => lp,
      y: () => Dp
    });
    var Zp = gp(2468);
    const Tp = new Uint8Array([12]),
      zp = 2e3,
      Op = 257;

    function Dp(pp) {
      const op = new Uint8Array(4);
      return new DataView(op.buffer).setUint32(0, pp, !0), op
    }
    class ap extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Bp extends Error {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(pp), this.stage = op, this.code = gp, this.serverText = Zp, this.socketOpened = Tp, this.name = "JoinError"
      }
    }
    class Ip extends Error {
      constructor(pp) {
        super(pp), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class lp extends Error {
      constructor(pp) {
        super((0, Zp.c)(pp), {
          cause: pp
        }), this.name = "TrafficCheckError"
      }
    }
    class bp extends Error {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(pp, {
          cause: gp
        }), this.networkLost = op, this.httpStatus = Zp, this.name = "SeatRequestError"
      }
    }
    class jp extends Error {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(pp), this.code = op, this.serverText = gp, this.name = "MatchmakeError"
      }
    }
  },
  40940: (pp, op, gp) => {
    gp.d(op, {
      e: () => ip,
      l: () => Up,
      h: () => Cp
    });
    var Zp = gp(4773),
      Tp = gp(3405),
      zp = gp(11970),
      Op = gp(9091),
      Dp = gp(40945);
    const ap = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Bp = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Ip(pp, op) {
      if (pp instanceof Op.g) return {
        at: ap[op],
        code: 0
      };
      const gp = (0, zp.k)(pp),
        Zp = "number" === typeof gp ? gp : 0;
      return null !== (0, Dp.g)(Zp).name ? {
        at: "refused",
        code: Zp
      } : {
        at: Bp[op],
        code: Zp
      }
    }
    var lp = gp(40931),
      bp = gp(40947);
    const jp = "seat reservation expired.",
      qp = "early_leave";

    function Cp(pp) {
      if (pp instanceof Op.g) return "expected";
      if (pp instanceof lp.t) return pp.networkLost ? "expected" : "unrecognised";
      if (pp instanceof lp.b) {
        if ("closed" === pp.stage && (0 === pp.code || (0, Tp.f)(pp.code))) return "expected";
        if ("roomError" === pp.stage && (pp.serverText === jp || pp.serverText === qp)) return "expected"
      }
      return pp instanceof lp.b || pp instanceof lp.n ? null === (0, Dp.g)(pp.code).name ? "unrecognised" : "known" : (0, Zp.f)(pp) ? "expected" : pp instanceof lp.u || pp instanceof bp.e ? "known" : "unrecognised"
    }

    function ip(pp) {
      return pp instanceof Op.g ? "timedOut" : "expected" !== Cp(pp) || (0, Zp.f)(pp) || pp instanceof lp.b && 1001 === pp.code ? void 0 : "failed"
    }

    function Up(pp) {
      return pp instanceof lp.b && "attach" !== pp.stage ? Ip(pp, "closed" !== pp.stage || pp.socketOpened ? "socket" : "socket_unopened") : pp instanceof lp.t ? {
        at: "seat_lost",
        code: pp.httpStatus
      } : pp instanceof lp.n || pp instanceof Op.g ? Ip(pp, pp instanceof Op.g ? pp.leg : "seat") : void 0
    }
  },
  40953: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      i: () => bp,
      l: () => lp
    });
    var Zp = gp(33);
    const Tp = "wasmJoinWarm",
      zp = 8,
      Op = 64;

    function Dp(pp) {
      return "number" === typeof pp && Number.isInteger(pp) && pp >= 0 && pp <= 4294967295
    }

    function ap(pp) {
      if ("object" !== typeof pp || null === pp) return !1;
      const {
        game: op,
        codes: gp
      } = pp;
      return "string" === typeof op && "" !== op && Array.isArray(gp) && gp.every(Dp)
    }

    function Bp(pp) {
      const op = pp.getItem(Tp);
      return Array.isArray(op) ? op.filter(ap).slice(0, zp) : []
    }

    function Ip(pp) {
      var op;
      const gp = Bp(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zp.j),
        Tp = null === pp ? gp[0] : gp.find((op => op.game === pp));
      return Uint32Array.from(null !== (op = null === Tp || void 0 === Tp ? void 0 : Tp.codes.slice(0, Op)) && void 0 !== op ? op : [])
    }

    function lp() {
      var pp, op;
      return null !== (pp = null === (op = Bp(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zp.j)[0]) || void 0 === op ? void 0 : op.game) && void 0 !== pp ? pp : null
    }

    function bp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp.j;
      const ap = Array.from(op).filter(Dp).slice(0, Op);
      if ("" === pp || 0 === ap.length) return;
      const Ip = Bp(gp).filter((op => op.game !== pp));
      gp.setItem(Tp, [{
        game: pp,
        codes: ap
      }, ...Ip].slice(0, zp))
    }
  },
  40969: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      d: () => Ip,
      h: () => qp,
      k: () => bp
    });
    var Zp = gp(3341),
      Tp = gp(7417),
      zp = gp(40976),
      Op = gp(40980),
      Dp = gp(40988),
      ap = gp(40569);
    const Bp = 395,
      Ip = 2147483648,
      lp = new Uint8Array(0);
    class bp extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class jp extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class qp {
      constructor(pp, op, gp) {
        var Zp, Tp, Dp, ap, Bp;
        let Ip = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = pp, this.onFailure = gp, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Ol = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const lp = null !== (Zp = Ip.pace) && void 0 !== Zp ? Zp : zp.g,
          bp = null !== (Tp = Ip.fetchFile) && void 0 !== Tp ? Tp : pp => (0, Op.j)(pp);
        this.fetchFile = pp => lp((() => bp(pp))), this.build = (pp, gp) => lp((() => op(pp, gp))), this.onWritten = null !== (Dp = Ip.onWritten) && void 0 !== Dp ? Dp : null, this.onTaken = null !== (ap = Ip.onTaken) && void 0 !== ap ? ap : null, this.onPackFileFailed = null !== (Bp = Ip.onPackFileFailed) && void 0 !== Bp ? Bp : null, this.startupLeft = new Set(pp.startup);
        for (const zp of pp.startup) this.request(zp)
      }
      get startupDone() {
        return 0 === this.startupLeft.size
      }
      get waiting() {
        return this.ready.length
      }
      get asking() {
        return this.pending.size
      }
      get inFlight() {
        return this.pending.size - this.ready.length
      }
      get unanswered() {
        return this.written.size
      }
      get keptBytes() {
        return this.keptTotal
      }
      drawnUrl(pp) {
        return this.drawn.get(pp)
      }
      request(pp) {
        const op = this.pending.get(pp);
        if (!0 === (null === op || void 0 === op ? void 0 : op.ask)) return;
        const gp = this.vl(pp, !0);
        gp.recheck = void 0 !== op;
        const Zp = this.drawn.get(pp);
        if (void 0 !== Zp) return gp.held = !0, gp.recheck = !0, void this.fetch(pp, gp, Zp);
        this.fetchWanted(pp, gp)
      }
      async refresh() {
        const pp = ++this.refreshes,
          op = new Set;
        for (const zp of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const pp of zp) 0 === (pp & Op.f) && op.add(pp);
        const gp = [...op];
        let Zp;
        try {
          Zp = await Promise.all(gp.map((pp => this.wanted(pp))))
        } catch {
          return null
        }
        if (pp !== this.refreshes) return null;
        const Tp = {
          resent: 0,
          refetched: 0,
          delivered: gp.filter((pp => this.drawn.has(pp))).length
        };
        return gp.forEach(((pp, op) => {
          const {
            url: gp,
            inPlaceOf: zp
          } = Zp[op], Op = this.pending.get(pp);
          if (void 0 !== Op) {
            if (Op.held || void 0 === Op.url) return void(Op.recheck = !0);
            if (Op.url === gp) return;
            Tp.refetched++;
            const op = this.vl(pp, Op.ask);
            return op.recheck = Op.recheck, void this.fetch(pp, op, gp, zp)
          }
          const Dp = this.written.get(pp);
          void 0 === Dp ? this.drawn.get(pp) !== (null !== gp && void 0 !== gp ? gp : void 0) && (Tp.resent++, this.fetch(pp, this.vl(pp, !1), gp, zp)) : Dp.url !== (null !== gp && void 0 !== gp ? gp : "") && (Dp.attempt.recheck = !0)
        })), Tp
      }
      taken(pp, op) {
        const gp = new Set,
          Zp = new Set;
        for (const Tp of Array.from(op)) 0 === (Tp & Ip) ? gp.add(Tp) : Zp.add((Tp & ~Ip) >>> 0);
        for (const [Tp, zp] of this.written) zp.seq > pp || (this.written.delete(Tp), gp.has(zp.seq) ? this.refusedFile(Tp, zp) : this.takenFile(Tp, zp, !zp.empty && !Zp.has(zp.seq)))
      }
      takenFile(pp, op, gp) {
        const {
          attempt: Zp
        } = op;
        if (gp) {
          var Tp;
          this.drawn.set(pp, op.url), this.undrawn.delete(pp), void 0 !== Zp.inPlaceOf ? this.refusedPack.set(pp, Zp.inPlaceOf) : Zp.held || this.refusedPack.delete(pp), null === (Tp = this.onTaken) || void 0 === Tp || Tp.call(this, pp, !0);
          const gp = this.pending.get(pp);
          if (!0 === (null === gp || void 0 === gp ? void 0 : gp.held) && gp.url !== op.url) {
            const gp = this.vl(pp, !0);
            gp.held = !0, gp.recheck = !0, this.fetch(pp, gp, op.url)
          }
        } else {
          var zp;
          this.drawn.has(pp) || this.undrawn.add(pp), null === (zp = this.onTaken) || void 0 === zp || zp.call(this, pp, !1)
        }
        Zp.recheck && this.resendIfChanged(pp)
      }
      refusedFile(pp, op) {
        var gp, Zp;
        if (null === (gp = this.onTaken) || void 0 === gp || gp.call(this, pp, !1), this.refusedPack.set(pp, op.url), this.pending.has(pp)) return void(null === (Zp = this.onPackFileFailed) || void 0 === Zp || Zp.call(this, pp, Cp(op.url)));
        const Tp = this.vl(pp, op.attempt.ask);
        Tp.recheck = op.attempt.recheck, this.afterRefusal(pp, Tp, op.url)
      }
      async afterRefusal(pp, op, gp) {
        var Zp;
        let Tp;
        try {
          Tp = await this.wanted(pp)
        } catch (zp) {
          return void(this.pending.get(pp) === op && this.giveUp(pp, op, gp, zp))
        }
        this.pending.get(pp) === op && (Tp.inPlaceOf !== gp ? op.ask || (null !== (Zp = Tp.url) && void 0 !== Zp ? Zp : void 0) !== this.drawn.get(pp) ? this.fetch(pp, op, Tp.url, Tp.inPlaceOf) : this.pending.delete(pp) : this.fallBack(pp, op, gp, Cp(gp)))
      }
      vl(pp, op) {
        const gp = {
          url: void 0,
          ask: op,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(pp, gp);
        for (let Zp = this.ready.length - 1; Zp >= 0; Zp--) this.ready[Zp].file === pp && this.ready.splice(Zp, 1);
        return gp
      }
      async wanted(pp) {
        const op = await this.files.url(pp);
        return null !== op && this.refusedPack.get(pp) === op ? {
          url: await this.files.shippedUrl(pp),
          inPlaceOf: op
        } : {
          url: op,
          inPlaceOf: void 0
        }
      }
      fetchWanted(pp, op) {
        const gp = this.files.url(pp);
        gp instanceof Promise ? gp.then((gp => {
          this.fetchFound(pp, op, gp)
        }), (gp => {
          this.pending.get(pp) === op && this.giveUp(pp, op, "", gp)
        })) : this.fetchFound(pp, op, gp)
      }
      fetchFound(pp, op, gp) {
        null !== gp && this.refusedPack.get(pp) === gp ? Promise.resolve(this.files.shippedUrl(pp)).then((Zp => {
          this.fetch(pp, op, Zp, gp)
        }), (Zp => {
          this.pending.get(pp) === op && this.giveUp(pp, op, gp, Zp)
        })) : this.fetch(pp, op, gp)
      }
      fetch(pp, op, gp, Zp) {
        this.pending.get(pp) === op && (op.url = gp, op.inPlaceOf = Zp, null !== gp ? this.load(pp, op, gp) : this.buildFile(pp, op, "", lp))
      }
      load(pp, op, gp) {
        const Zp = this.Ol.get(pp);
        (null === Zp || void 0 === Zp ? void 0 : Zp.url) !== gp ? this.fetchFile(gp).then((Zp => {
          var Tp, zp;
          this.pending.get(pp) === op && (this.keptTotal += Zp.byteLength - (null !== (Tp = null === (zp = this.Ol.get(pp)) || void 0 === zp ? void 0 : zp.glb.byteLength) && void 0 !== Tp ? Tp : 0), this.Ol.set(pp, {
            url: gp,
            glb: Zp
          }), this.buildFile(pp, op, gp, Zp))
        }), (Zp => {
          this.pending.get(pp) === op && this.fallBack(pp, op, gp, Zp)
        })) : this.buildFile(pp, op, gp, Zp.glb)
      }
      buildFile(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const zp = Zp.byteLength > 0 && (0, Op.l)(gp) ? (pp | Op.b) >>> 0 : pp;
        this.queueRecord(pp, op, gp, Zp, this.build(zp, Zp), Tp)
      }
      queueRecord(pp, op, gp, Zp, zp, Op) {
        zp.then((zp => {
          if (this.pending.get(pp) !== op) return;
          if (Tp.s + (0, Tp.Fe)(zp.byteLength) > Tp.ad) return void this.ringRefused(pp, op, gp, new bp(`${ip(gp)}'s record is ${zp.byteLength-Dp.c} bytes, past the cmd ring's ${Tp.ad}`), Op);
          const ap = {
            file: pp,
            url: gp,
            payload: zp,
            glb: Zp,
            attempt: op
          };
          Op ? this.ready.unshift(ap) : this.ready.push(ap)
        }))
      }
      async fallBack(pp, op, gp, Zp) {
        var Tp;
        let zp = null,
          Op = Zp;
        try {
          zp = await this.files.shippedUrl(pp)
        } catch (Dp) {
          Op = Dp
        }
        this.pending.get(pp) === op && (null !== zp && zp !== gp ? (null === (Tp = this.onPackFileFailed) || void 0 === Tp || Tp.call(this, pp, Zp), op.ask || this.drawn.get(pp) !== zp ? (op.url = zp, op.inPlaceOf = gp, this.load(pp, op, zp)) : this.pending.delete(pp)) : this.giveUp(pp, op, gp, Op))
      }
      ringRefused(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Op.l)(gp) ? this.fallBack(pp, op, gp, Zp): this.giveUp(pp, op, gp, Zp, Tp)
      }
      giveUp(pp, op, gp, Tp) {
        let zp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: pp,
          url: ip(gp),
          error: Tp,
          startup: this.startupLeft.has(pp)
        }), op.ask || !this.drawn.has(pp) ? (0, Zp.O)(Tp) ? this.queueRecord(pp, op, gp, lp, Promise.resolve((0, Dp.h)(pp, (0, ap.j)(Tp))), zp) : this.buildFile(pp, op, gp, lp, zp) : this.pending.delete(pp)
      }
      async resendIfChanged(pp) {
        var op;
        if (0 !== (pp & Op.f)) return;
        let gp;
        try {
          gp = await this.wanted(pp)
        } catch {
          return
        }(null !== (op = gp.url) && void 0 !== op ? op : void 0) === this.drawn.get(pp) || this.pending.has(pp) || this.written.has(pp) || this.fetch(pp, this.vl(pp, !1), gp.url, gp.inPlaceOf)
      }
      drain(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === pp) return;
        let gp = 0,
          Zp = 0;
        for (; Zp < this.ready.length && gp < 262144;) {
          const Op = this.ready[Zp];
          if (this.written.has(Op.file)) {
            Zp++;
            continue
          }
          const ap = this.nextSeq;
          new DataView(Op.payload.buffer, Op.payload.byteOffset, Op.payload.byteLength).setUint32(Dp.e, ap, !0);
          const lp = Op.attempt.held && Op.glb.byteLength > 0 && this.drawn.get(Op.file) === Op.url;
          if (pp(Bp, lp ? 1 : 0, Op.payload)) {
            if (this.nextSeq = ap >= Ip - 1 ? 1 : ap + 1, this.ready.splice(Zp, 1), gp += Op.payload.byteLength, this.pending.delete(Op.file), this.startupLeft.delete(Op.file), this.written.set(Op.file, {
                seq: ap,
                url: Op.url,
                empty: 0 === Op.glb.byteLength,
                attempt: Op.attempt
              }), Op.glb.byteLength > 0) try {
              var Tp;
              null === (Tp = this.onWritten) || void 0 === Tp || Tp.call(this, Op.file, Op.glb)
            } catch (zp) {
              console.warn("ModelFeed: reading the file's images failed", zp)
            }
          } else {
            if (null === op || 0 === Op.glb.byteLength || op(Op.payload.byteLength)) return;
            this.ready.splice(Zp, 1);
            const pp = new bp(`${ip(Op.url)}'s record is ${Op.payload.byteLength-Dp.c} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Op.file, Op.attempt, Op.url, pp, !0)
          }
        }
      }
    }

    function Cp(pp) {
      return new jp(`presentation refused ${ip(pp)}`)
    }

    function ip(pp) {
      return pp.startsWith("data:") ? `${pp.slice(0,Math.min(Math.max(pp.indexOf(","),5),64))},...` : pp
    }
  },
  40980: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      f: () => zp,
      j: () => Ip,
      l: () => Dp,
      p: () => Bp,
      s: () => ap
    });
    var Zp = gp(3341),
      Tp = gp(5979);
    const zp = 2147483648,
      Op = 1073741824;

    function Dp(pp) {
      return pp.startsWith("data:")
    }

    function ap(pp) {
      let {
        onTableFailed: op,
        packUrl: gp
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Zp = Bp();
      Zp.catch((pp => {
        null === op || void 0 === op || op(pp)
      }));
      const Tp = async op => (await Zp).fileUrl((op & ~zp) >>> 0, pp);
      return {
        startup: [],
        url: async pp => {
          if (gp && 0 === (pp & zp)) {
            const op = await Zp,
              Tp = op.filePackName(pp),
              zp = null === Tp || "lifeform" === op.fileSource(pp) ? null : gp(Tp);
            if (null !== zp) return zp
          }
          return Tp(pp)
        },
        shippedUrl: Tp
      }
    }

    function Bp() {
      return gp.e(56).then((() => gp(45358)))
    }
    async function Ip(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return pp.startsWith("data:") ? (0, Tp.b)(pp.slice(pp.indexOf(",") + 1), op) : (0, Zp.E)(pp, {
        spare: op
      })
    }
  },
  40988: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap,
      e: () => Bp,
      f: () => qp,
      h: () => bp,
      j: () => lp,
      k: () => jp
    });
    const Zp = 826427981,
      Tp = 1,
      zp = 2,
      Op = 44,
      Dp = 58,
      ap = 8,
      Bp = 4;

    function Ip(pp, op, gp) {
      const Tp = (new TextEncoder).encode(gp),
        zp = ap + 4 * (op.length + 2),
        Op = new Uint8Array(zp + (Tp.byteLength + 3 & -4)),
        Dp = new DataView(Op.buffer);
      return Dp.setUint32(0, pp, !0), Dp.setUint32(ap, Zp, !0), op.forEach(((pp, op) => {
        Dp.setUint32(ap + 4 * (op + 1), pp, !0)
      })), Dp.setUint32(zp - 4, Tp.byteLength, !0), Op.set(Tp, zp), Op
    }

    function lp(pp, op) {
      return Ip(pp, [zp], op)
    }

    function bp(pp, op) {
      return Ip(pp, [Tp, Dp], op)
    }

    function jp(pp, op) {
      return Ip(pp, [Tp, Op], op)
    }

    function qp(pp) {
      const op = ap;
      if (pp.byteLength < op + 12) return !1;
      const gp = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
      return gp.getUint32(op, !0) === Zp && gp.getUint32(op + 4, !0) === Tp && gp.getUint32(op + 8, !0) === Op
    }
  },
  40797: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => Ip,
      g: () => Op,
      j: () => ap
    });
    var Zp = gp(40569);
    class Tp extends Error {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${pp}: the module trapped${gp?" in an earlier call":""}: ${String(op)}`, {
          cause: op
        }), this.site = pp, this.trap = op, this.earlier = gp, this.name = "ModuleTrapError", op instanceof Error && void 0 !== op.stack && (this.stack = `${this.name}: ${this.message}\n${op.stack}`)
      }
    }
    const zp = new WeakMap;

    function Op(pp) {
      return zp.has(pp)
    }

    function Dp(pp, op) {
      zp.has(pp) || zp.set(pp, op)
    }

    function ap(pp, op) {
      return !!(0, Zp.h)(op) && (Dp(pp, op), !0)
    }
    const Bp = [
      ["error", pp => pp.error],
      ["unhandledrejection", pp => pp.reason]
    ];

    function Ip(pp, op, gp) {
      let Op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return zp.has(pp) ? Promise.reject(new Tp(op, zp.get(pp), !0)) : new Promise(((zp, ap) => {
        const Ip = gp => {
            Dp(pp, gp), jp(), ap(new Tp(op, gp))
          },
          lp = pp => {
            pp instanceof WebAssembly.RuntimeError ? Ip(pp) : (jp(), ap(pp))
          },
          bp = Bp.map((pp => {
            let [op, gp] = pp;
            return [op, pp => {
              const op = gp(pp);
              (0, Zp.h)(op) && Ip(op)
            }]
          })),
          jp = () => {
            for (const [pp, op] of bp) null === Op || void 0 === Op || Op.removeEventListener(pp, op)
          };
        for (const [pp, op] of bp) null === Op || void 0 === Op || Op.addEventListener(pp, op);
        let qp;
        try {
          qp = gp()
        } catch (Cp) {
          return void lp(Cp)
        }
        qp.then((pp => {
          jp(), zp(pp)
        }), lp)
      }))
    }
  },
  40876: (pp, op, gp) => {
    gp.d(op, {
      d: () => Wp,
      e: () => Mp,
      h: () => kp,
      i: () => Lp,
      k: () => sp,
      n: () => vp,
      o: () => dp,
      p: () => Vp,
      t: () => mp,
      u: () => Pp,
      x: () => wp,
      y: () => Hp
    });
    var Zp = gp(7419),
      Tp = gp(40884),
      zp = gp(37755);
    const Op = 1,
      Dp = 18,
      ap = 19,
      Bp = 20,
      Ip = 21,
      lp = 22,
      bp = 23,
      jp = 24,
      qp = {
        [Op]: "link",
        2: "draw",
        3: "draw base vertex",
        4: "draw no index buffer",
        7: "draw missing block",
        8: "draw small binding",
        9: "draw missing texture",
        10: "draw no texture storage",
        11: "draw missing sampler",
        12: "draw missing vertex buffer",
        13: "draw short constant",
        15: "draw no zero buffer",
        16: "draw feedback loop",
        17: "draw range past end",
        [Dp]: "retry linked",
        [ap]: "fallback linked",
        [Bp]: "fallback failed",
        [Ip]: "link stalled",
        [lp]: "link left pending",
        [bp]: "moved to general",
        [jp]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Cp(pp, op, gp) {
      return pp === Dp ? "program retry" : pp === Op ? "program link" : pp === Ip ? "program link stall" : pp === lp ? "program link pending" : pp === ap || pp === Bp || pp === bp || pp === jp ? `program ${op} ${gp}` : "program"
    }
    const ip = 6,
      Up = 7,
      rp = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [ip]: "meshes pack retry recovered",
        [Up]: "meshes pack retry failed"
      };

    function dp(pp, op) {
      return pp !== Zp.l.RenderInternal ? null : op === ip ? "recovered" : op === Up ? "failed" : null
    }

    function Vp(pp, op) {
      return void 0 !== pp && null !== op && pp.includes("model code") ? `${op} pack: ${pp}` : pp
    }

    function vp(pp) {
      return "recovered" === pp ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Sp = {
        0: "transform",
        1: "object",
        2: "instance batch",
        3: "material",
        4: "terrain part",
        5: "particle system",
        6: "geometry",
        7: "texture",
        9: "shader pack",
        10: "text plane",
        11: "object chunk"
      },
      Rp = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Fp = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      Ap = {
        11: "none read after view",
        12: "some read after view"
      },
      yp = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Ap,
        ...Fp,
        14: "underwater twins tripped"
      };

    function sp(pp, op) {
      return pp === Zp.l.RenderSerialLinks && void 0 !== Fp[op]
    }
    const Jp = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Lp(pp, op) {
      return pp === Zp.l.RenderSerialLinks && void 0 !== Ap[op]
    }

    function kp(pp, op) {
      return pp === Zp.l.RenderInternal && (op >>> 8 & 255) === lp
    }

    function Mp(pp, op) {
      return pp === Zp.l.RenderSerialLinks && void 0 !== Jp[15 & op]
    }
    const np = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Xp(pp, op) {
      var gp;
      return null !== (gp = pp[op]) && void 0 !== gp ? gp : (0, zp.e)(op)
    }

    function mp() {
      return (0, zp.e)((0, Tp.b)())
    }

    function Wp(pp, op) {
      switch (pp) {
        case Zp.l.RenderSceneRowNotDrawn:
          return {
            words: ` ${Xp(Sp,op)}`, instance: String(op), group: String(pp)
          };
        case Zp.l.RenderChunkMeshNotDrawn: {
          const gp = 0 === (128 & op) ? "" : " shortage",
            Zp = op >>> 8;
          return {
            words: ` ${Xp(Rp,127&op)}${gp}${0===Zp?"":` kind ${(0,zp.e)(Zp)}`}`,
            instance: String(op),
            group: String(pp)
          }
        }
        case Zp.l.RenderInternal: {
          const gp = Xp(rp, 255 & op),
            Zp = op >>> 8 & 255;
          if (0 === Zp) {
            const Zp = dp(pp, op);
            return null !== Zp ? {
              words: ` ${gp}`,
              instance: String(op),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: Zp
              }
            } : {
              words: ` ${gp}`,
              instance: String(op),
              group: String(pp)
            }
          }
          const Tp = Xp(qp, Zp),
            Op = op >>> 16;
          return {
            words: ` ${gp} ${Tp} program ${(0,zp.e)(Op)}`,
            instance: `${gp} ${Tp} ${Op}`,
            group: Cp(Zp, Tp, gp),
            gpuDetails: {
              programFailure: Tp,
              program: String(Op)
            }
          }
        }
        case Zp.l.RenderSerialLinks: {
          if (Mp(pp, op)) {
            const pp = function(pp) {
              const op = (op, gp) => (0, zp.e)(pp >>> op & (1 << gp) - 1),
                gp = pp >>> 30 & 1 ? " restored" : "";
              return `link census ${Jp[15&pp]} linked ${op(22,8)} failed ${op(4,6)} retried ${op(10,6)} fallback ${op(16,6)}${gp}`
            }(op);
            return {
              words: ` ${pp}`,
              instance: String(15 & op),
              group: "link census",
              gpuDetails: {
                linkCensus: pp
              }
            }
          }
          const gp = Xp(yp, op);
          return {
            words: ` ${gp}`,
            instance: String(op),
            group: String(pp),
            gpuDetails: {
              serialLinks: gp
            }
          }
        }
        case Zp.l.RenderGlErrorAfterRestore: {
          const gp = Xp(np, 65535 & op),
            Zp = op >>> 16,
            Tp = 65535 !== Zp;
          return {
            words: ` ${gp}${Tp?` program ${(0,zp.e)(Zp)}`:""}`,
            instance: String(op),
            group: String(pp),
            gpuDetails: Tp ? {
              glError: gp,
              program: String(Zp)
            } : {
              glError: gp
            }
          }
        }
        default:
          return null
      }
    }
    const cp = 2,
      Gp = new Map;

    function wp(pp) {
      let {
        group: op,
        instance: gp
      } = pp, Zp = Gp.get(op);
      return void 0 === Zp && (Zp = [], Gp.set(op, Zp)), !Zp.includes(gp) && (Zp.length >= cp || (Zp.push(gp), !1))
    }

    function Pp() {
      return Gp.size > 0
    }

    function Hp() {
      Gp.clear()
    }
  },
  40947: (pp, op, gp) => {
    gp.d(op, {
      e: () => Rp,
      f: () => Lp
    });
    var Zp = gp(5598),
      Tp = gp(5600),
      zp = gp(20),
      Op = gp(6410),
      Dp = gp(976),
      ap = gp(33);
    gp(5576);
    const Bp = {
        adreno_6: 1,
        adreno_7: .1
      },
      Ip = "lowFullModelDraw";

    function lp() {
      const pp = (0, Dp.w)(),
        op = null === pp ? void 0 : Bp[pp];
      return void 0 !== op && function() {
        const pp = ap.j.getItem(Ip);
        if ("number" === typeof pp && pp >= 0 && pp < 1) return pp;
        const op = Math.random();
        return ap.j.setItem(Ip, op), op
      }() >= op
    }
    var bp = gp(7419),
      jp = gp(40953),
      qp = gp(40959),
      Cp = gp(9301);

    function ip(pp, op) {
      const gp = qp.k[op.policy];
      if (void 0 !== op.builtIn) return pp.setShaderPackPreset((0, Zp.f)(op.builtIn, op.plantless), gp);
      const Tp = (0, Cp.c)(op.variants);
      return pp.setShaderPack(Tp.variantFlags, Tp.hooks, Tp.moduleCodes, (0, qp.C)(op.layers), gp, op.keepCircleShadows)
    }
    var Up = gp(40963);
    const rp = 0,
      dp = 1,
      Vp = 2,
      vp = 4,
      Sp = "shaderPack:failedToCompile";
    class Rp extends Error {
      constructor(pp) {
        super(`the shader pack can't run in this game: ${pp}`), this.messageKey = pp, this.name = "ShaderPackJoinError"
      }
    }
    const Fp = "strict";

    function Ap(pp) {
      var op;
      return null !== (op = pp.harnessPolicy) && void 0 !== op ? op : Fp
    }
    class yp {
      constructor(pp) {
        this.deps = pp, this.pagePack = void 0, this.loaded = null, this.policy = Fp, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = pp.load().catch((op => (pp.warn("the shader pack could not load: the game draws without it", op), {
          status: "none"
        }))).then((async pp => (this.loaded = pp, "active" === pp.status && (this.handOverToPreviews(pp.pack, Ap(pp)), this.policy = await this.homePolicy(pp), this.handOver()), pp)))
      }
      async join(pp) {
        this.leave();
        const op = this.game,
          [gp, zp] = await Promise.all([this.pagePack, this.policyOf(pp)]);
        if (op !== this.game || "none" === gp.status) return null;
        const Op = "active" === gp.status ? (0, Zp.r)(gp.pack, zp) : (0, Tp.n)(gp.variants, zp);
        if (Op && "active" === gp.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Op) {
          const pp = this.cantRun(gp, zp);
          if (null !== pp) return pp
        } else if ("blocked" === gp.status || null === this.deps.core) return null;
        return this.policy = zp, this.handOver(), Op && this.refused ? Sp : (this.joined = !0, this.offInThisGame = !Op, null)
      }
      async joinWithoutGame() {
        this.leave();
        const pp = await this.pagePack;
        if ("active" !== pp.status) return;
        const op = Ap(pp);
        op !== this.policy && (this.policy = op, this.handOver())
      }
      async replay(pp) {
        const op = this.join(pp);
        this.replayGame = this.game;
        const gp = await op;
        null === gp ? this.playable() : this.deps.failInGame(gp, !1)
      }
      cantRun(pp, op) {
        const {
          core: gp,
          noWebGpu: Zp
        } = this.deps;
        if ("blocked" === pp.status) {
          return "shaderPack:failedUnchecked" === pp.messageKey && null === gp && Zp.noAdapter ? Zp.messageKey : pp.messageKey
        }
        return this.refused || this.failedPolicies.has(op) ? Sp : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        const pp = this.codeInJoinedGame();
        return null === pp ? null : (0, Up.f)(pp, this.policy)
      }
      implInJoinedGame() {
        const pp = this.codeInJoinedGame();
        return null === pp ? null : (0, Up.d)(pp)
      }
      codeInJoinedGame() {
        var pp;
        return this.runsInJoinedGame() && "active" === (null === (pp = this.loaded) || void 0 === pp ? void 0 : pp.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Sp);
          else {
            null !== this.couldntRun ? this.notify(Op.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [pp, op] of this.fallbackPolicies) op.has(this.policy) && this.notifyFallback(pp)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(pp) {
        for (const {
            code: op,
            detail: gp
          }
          of pp) {
          if (op !== bp.l.RenderShaderPackNotRun) continue;
          const pp = 255 & gp;
          switch (pp) {
            case rp:
              this.refused = !0, this.failed();
              break;
            case dp:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Vp:
            case vp: {
              const op = pp === vp ? "sky" : "model";
              let gp = this.fallbackPolicies.get(op);
              gp || (gp = new Set, this.fallbackPolicies.set(op, gp)), gp.add(this.policy), this.playing && this.notifyFallback(op);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Sp) : this.failedWhileJoining = !0)
      }
      fail(pp) {
        const op = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(pp, op)
      }
      notifyFallback(pp) {
        this.notified.has(pp) || (this.notified.add(pp), this.notify(Op.k[pp].notice))
      }
      notify(pp, op) {
        const gp = this.game;
        this.deps.notify(pp, (() => gp === this.game && this.joined), op)
      }
      handOver() {
        var pp;
        const {
          core: op
        } = this.deps;
        null !== op && "active" === (null === (pp = this.loaded) || void 0 === pp ? void 0 : pp.status) && (ip(op, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(pp, op) {
        const {
          previews: gp
        } = this.deps;
        null !== gp && ip(gp, {
          ...pp,
          policy: op
        })
      }
      homePolicy(pp) {
        const op = this.deps.likelyGame();
        return null !== pp.harnessPolicy || null === op ? Promise.resolve(Ap(pp)) : this.policyOf(op)
      }
      policyOf(pp) {
        return this.deps.policyOf(pp).catch((pp => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", pp), Fp)))
      }
    }
    const sp = "wasmShaderPackNotice";
    let Jp = !1;

    function Lp(pp, op, Zp, Tp) {
      return Promise.resolve().then((() => gp(5626))).then((op => {
        let {
          noteShaderPackPresetRenderer: gp
        } = op;
        gp((() => Promise.resolve(null !== pp)))
      })).catch((pp => {
        Tp("the shader pack preset test could not load", pp)
      })), Jp || (Jp = !0, zp.e.subscribe(sp, (pp => {
        let {
          translationKey: op,
          stillCurrent: gp,
          reasonKey: Zp
        } = pp;
        gp() && zp.e.Zl("chat", (0, Op.o)(op, Zp))
      }))), new yp({
        load: kp,
        policyOf: Mp,
        likelyGame: jp.l,
        core: pp,
        previews: op,
        noWebGpu: Zp,
        notify: (pp, op, gp) => {
          const Zp = {
            translationKey: pp,
            stillCurrent: op,
            reasonKey: gp
          };
          zp.e.Zl(sp, Zp, !0)
        },
        failInGame: (pp, op) => {
          op && gp.e(310).then((() => gp(43042))).then((pp => {
            let {
              reportShaderPackFailedInGame: op
            } = pp;
            op()
          })).catch((pp => {
            Tp("the shader pack's failure could not be reported", pp)
          })), zp.e.Zl(Op.i, pp)
        },
        warn: Tp
      })
    }
    async function kp() {
      const {
        shaderPackPage: pp,
        harnessShaderPackMode: op
      } = await Promise.resolve().then((() => gp(5574))), Tp = await pp.load();
      if ("active" !== Tp.status) return Tp;
      const {
        pack: zp
      } = Tp;
      if (void 0 !== zp.builtIn) {
        const pp = (0, Zp.m)(zp.builtIn) && lp();
        return {
          status: "active",
          pack: {
            builtIn: zp.builtIn,
            plantless: pp
          },
          harnessPolicy: op()
        }
      }
      const {
        shaderPackTextures: Op
      } = await Promise.resolve().then((() => gp(5635)));
      return {
        status: "active",
        pack: {
          variants: zp.variants,
          layers: Op().layers,
          keepCircleShadows: zp.keepCircleShadows
        },
        harnessPolicy: op()
      }
    }
    async function Mp(pp) {
      var op;
      const [{
        shaderPackPage: Zp,
        harnessShaderPackMode: Tp
      }, {
        getShaderPackPolicy: zp
      }] = await Promise.all([Promise.resolve().then((() => gp(5574))), gp.e(124).then((() => gp(54233)))]);
      return await Zp.load(), null !== (op = Tp()) && void 0 !== op ? op : zp(pp)
    }
  },
  40992: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      h: () => ip,
      k: () => ap,
      l: () => Bp,
      o: () => Ip,
      q: () => bp
    });
    var Zp = gp(40646),
      Tp = gp(41001);
    const zp = "atlas:",
      Op = 3e4;
    class Dp extends Error {
      constructor(pp, op) {
        super(`fetching ${pp} answered HTTP ${op}`), this.url = pp, this.status = op, this.name = "TerrainTextureFetchError"
      }
    }

    function ap(pp) {
      if (!pp.startsWith(zp)) return null;
      const op = Number(pp.slice(zp.length));
      return Number.isInteger(op) && op >= 0 ? op : null
    }
    async function Bp() {
      const pp = await gp.e(10).then((() => gp(38640)));
      return {
        atlasSheets: pp.blockAtlasUrls,
        texture: op => {
          var gp, Zp, zp;
          return null !== (gp = null !== (Zp = null !== (zp = pp.animatedBlockTextures[op]) && void 0 !== zp ? zp : pp.rotatedBlockTextures[op]) && void 0 !== Zp ? Zp : Tp.b[op]) && void 0 !== gp ? gp : null
        }
      }
    }
    async function Ip(pp) {
      const op = new AbortController,
        gp = setTimeout((() => {
          op.abort(new DOMException(`${pp} took over ${Op} ms`, "TimeoutError"))
        }), Op);
      let Zp;
      try {
        const gp = await fetch(pp, {
          signal: op.signal
        });
        if (!gp.ok) throw new Dp(pp, gp.status);
        Zp = await gp.blob()
      } finally {
        clearTimeout(gp)
      }
      const Tp = await createImageBitmap(Zp, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return bp(Tp)
      } finally {
        Tp.close()
      }
    }
    const lp = 8192;

    function bp(pp) {
      const {
        width: op,
        height: gp
      } = pp, Tp = Math.max(1, Math.min(gp, lp)), zp = (0, Zp.d)(op, Tp, {
        willReadFrequently: !0
      });
      if (!zp) throw new Error("no 2D context to read the texture back");
      zp.globalCompositeOperation = "copy";
      const Op = new Uint8Array(op * gp * 4);
      for (let Zp = 0; Zp < gp; Zp += Tp) {
        const Dp = Math.min(Tp, gp - Zp);
        zp.drawImage(pp, 0, Zp, op, Dp, 0, 0, op, Dp), Op.set(zp.getImageData(0, 0, op, Dp).data, Zp * op * 4)
      }
      return {
        width: op,
        height: gp,
        pixels: Op
      }
    }
    async function jp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ip;
      const Zp = [],
        Tp = await Promise.all(pp.map((async pp => {
          var Tp, Op;
          const Dp = null !== (Tp = null === (Op = op.decoded) || void 0 === Op ? void 0 : Op.call(op, pp)) && void 0 !== Tp ? Tp : null,
            Bp = null === Dp ? function(pp, op) {
              if (pp.startsWith(zp)) {
                var gp;
                const Zp = ap(pp);
                return null === Zp ? null : null !== (gp = op.atlasSheets[Zp]) && void 0 !== gp ? gp : null
              }
              return op.texture(pp)
            }(pp, op) : null,
            Ip = null !== Dp && void 0 !== Dp ? Dp : null === Bp ? null : gp(Bp);
          if (null === Ip) return Zp.push({
            name: pp,
            url: Bp,
            error: new Error(`no URL for terrain texture ${pp}`)
          }), null;
          try {
            const op = await Ip;
            if (op.pixels.byteLength !== op.width * op.height * 4) throw new Error(`decoded ${op.pixels.byteLength} bytes for ${op.width}x${op.height} texels`);
            return {
              name: pp,
              texture: op
            }
          } catch (lp) {
            return Zp.push({
              name: pp,
              url: Bp,
              error: lp
            }), null
          }
        }))),
        Op = Tp.filter((pp => null !== pp)),
        Dp = new Uint32Array(2 * Op.length);
      Op.forEach(((pp, op) => {
        let {
          texture: gp
        } = pp;
        Dp[2 * op] = gp.width, Dp[2 * op + 1] = gp.height
      }));
      return {
        handOver: {
          names: Op.map((pp => {
            let {
              name: op
            } = pp;
            return op
          })),
          textures: Op.map((pp => {
            let {
              texture: op
            } = pp;
            return op.pixels
          })),
          sizes: Dp
        },
        failures: Zp
      }
    }
    const qp = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Cp() {}
    class ip {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qp,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = pp, this.retryMs = op, this.keepBelow = gp, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bp,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Zp = ++this.started,
          Tp = {
            decode: gp.decode,
            wholeAtlas: gp.wholeAtlas
          };
        return this.loadAndHandOver(op, Tp, pp, (() => {
          var pp;
          return Zp < this.landed || !1 === (null === (pp = gp.wanted) || void 0 === pp ? void 0 : pp.call(gp))
        }), {
          onTaken: (pp, gp) => {
            this.landed = Zp, this.current = {
              mine: Zp,
              sources: op,
              load: Tp,
              Ol: pp,
              failed: gp
            }
          }
        })
      }
      restore(pp) {
        var op;
        const gp = this.current;
        if (null === gp) return Promise.resolve(null);
        if ((null === (op = this.restoring) || void 0 === op ? void 0 : op.mine) === gp.mine) return this.restoring.done;
        const Zp = {
          mine: gp.mine,
          done: this.restoreLanded(gp, pp).finally((() => {
            this.restoring === Zp && (this.restoring = null)
          }))
        };
        return this.restoring = Zp, Zp.done
      }
      async restoreLanded(pp, op) {
        const gp = () => this.landed !== pp.mine,
          {
            Ol: Zp
          } = pp;
        if (null !== Zp) return this.stopped() ? null : this.core.setTerrainTextures(Zp.names, Zp.textures, Zp.sizes);
        let Tp = op;
        for (let zp = 0;; zp++) {
          const op = this.retryMs.at(zp),
            Zp = {
              allOrNothingExcept: void 0 === op ? void 0 : pp.failed
            },
            Op = await this.loadAndHandOver(pp.sources, pp.load, Tp, gp, Zp);
          if (!1 !== Op || void 0 === op || this.stopped()) return Op;
          if (Tp = Cp, await new Promise((pp => {
              setTimeout(pp, op)
            })), gp()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const zp = this.core.terrainTextureNames();
        var Op;
        if (0 === zp.length) return null === (Op = Tp.onTaken) || void 0 === Op || Op.call(Tp, null, new Set), !0;
        let Dp, Bp;
        try {
          Dp = await pp(), Bp = await jp(zp, Dp, op.decode)
        } catch (ip) {
          return Zp() ? null : (gp({
            name: null,
            url: null,
            error: ip
          }), !1)
        }
        if (Zp() || this.stopped()) return null;
        for (const ap of Bp.failures) gp(ap);
        const Ip = Tp.allOrNothingExcept;
        if (void 0 !== Ip && Bp.failures.some((pp => {
            let {
              name: op
            } = pp;
            return null === op || !Ip.has(op)
          })) || !0 === op.wholeAtlas && Bp.failures.some((pp => {
            let {
              name: op
            } = pp;
            return null === op || null !== ap(op)
          }))) return !1;
        const {
          handOver: lp
        } = Bp, bp = function(pp) {
          return pp.textures.reduce(((pp, op) => pp + op.byteLength), 0)
        }(lp) < this.keepBelow, qp = this.core.setTerrainTextures(lp.names, lp.textures, lp.sizes, bp ? void 0 : () => {
          !async function(pp, op) {
            await op;
            for (const {
                buffer: Zp
              }
              of pp) {
              const pp = Zp;
              var gp;
              if (!pp.detached) null === (gp = pp.transfer) || void 0 === gp || gp.call(pp, 0)
            }
          }(lp.textures, Dp.heldUntil)
        });
        if (qp) {
          var Cp;
          const pp = new Set(Bp.failures.flatMap((pp => {
            let {
              name: op
            } = pp;
            return null === op ? [] : [op]
          })));
          null === (Cp = Tp.onTaken) || void 0 === Cp || Cp.call(Tp, bp ? lp : null, pp)
        }
        return qp
      }
    }
  },
  41006: (pp, op, gp) => {
    function Zp(pp) {
      return "fetch" === pp || "timeout" === pp || "integrity" === pp ? "download" : "browser"
    }
    gp.d(op, {
      d: () => Tp,
      e: () => ap,
      h: () => Ip,
      l: () => Dp,
      o: () => Op,
      r: () => Bp,
      t: () => Zp,
      x: () => zp
    });
    const Tp = "https://discord.gg/playbloxd";

    function zp(pp, op) {
      return "download" === pp ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === pp || "noContext" === pp || "graphicsLost" === pp ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${pp}Title`,
        help: `wasmUnsupported:${pp}Help${op?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: op ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: op ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === pp ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Op(pp, op) {
      return {
        ...zp(pp, op),
        help: op ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${pp}StillHelp`
      }
    }

    function Dp(pp) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${pp}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function ap(pp, op) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: op ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: pp.code
        },
        discordLink: op,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Bp() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Ip(pp, op, gp) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: gp ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: pp.reason
        },
        discordLink: null === pp.name,
        confirm: op ? "general:reconnect" : pp.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  40884: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      e: () => Bp
    });
    var Zp = gp(106),
      Tp = gp(6564);
    const zp = "webgpuPipeline";

    function Op(pp) {
      return pp.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Dp = null;

    function ap() {
      if (null === Dp) try {
        pp = (0, Zp.getBrowserName)(), op = (0, Zp.getBrowserVersion)(), gp = (0, Zp.getOperatingSystem)(), Tp = (0, Zp.getOperatingSystemVersion)(), Dp = `${pp.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===op?"unknown":Op(op)}-${gp}${void 0===Tp?"":`_${Op(Tp)}`}`
      } catch (zp) {
        console.warn("The user agent couldn't be read for its browser code", zp), Dp = "unknown"
      }
      var pp, op, gp, Tp;
      return Dp
    }

    function Bp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const op = `WGPU-${ap()}`,
        Zp = (pp, Zp) => {
          const {
            reason: Op,
            message: Dp
          } = Zp, ap = String(Dp);
          if ((0, Tp.w)(Op, ap)) return;
          const Bp = {
            pipeline: null !== pp && void 0 !== pp ? pp : "",
            reason: String(Op),
            browserMessage: ap
          };
          Promise.resolve().then((() => gp(40864))).then((pp => {
            let {
              reportCrash: gp
            } = pp;
            gp({
              kind: "coreError",
              code: op,
              site: zp,
              fatal: !1,
              message: `${Bp.pipeline} ${Bp.reason}: ${Bp.browserMessage}`,
              details: Bp,
              error: Zp
            })
          })).catch((pp => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", pp)
          }))
        },
        Op = pp.createRenderPipelineAsync;
      pp.createRenderPipelineAsync = function(pp) {
        return Op.call(this, pp).catch((op => {
          throw Zp(pp.label, op), op
        }))
      };
      const Dp = pp.createComputePipelineAsync;
      pp.createComputePipelineAsync = function(pp) {
        return Dp.call(this, pp).catch((op => {
          throw Zp(pp.label, op), op
        }))
      }
    }
  },
  9301: (pp, op, gp) => {
    gp.d(op, {
      c: () => sp,
      e: () => Jp,
      g: () => Fp,
      i: () => Rp
    });
    var Zp = gp(5600);
    const Tp = 8,
      zp = 3,
      Op = 1,
      Dp = 2,
      ap = 4,
      Bp = 8,
      Ip = 16,
      lp = 32,
      bp = 64,
      jp = 128,
      qp = 256,
      Cp = 512,
      ip = 1024,
      Up = 2048,
      rp = 16384,
      dp = 32768,
      Vp = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Zp.h, Zp.g];

    function vp(pp) {
      if (!pp) return 0;
      const op = Vp.indexOf(pp);
      if (op <= 0) throw new Error(`"${pp}" is not a shader pack hook function`);
      return op
    }

    function Sp(pp) {
      if (0 === pp) return null;
      const op = Vp[pp];
      if (void 0 === op) throw new Error(`${pp} is not a shader pack hook function id`);
      return op
    }

    function Rp(pp) {
      const op = Zp.c.length;
      return {
        strict: pp >= op,
        program: Zp.c[pp % op]
      }
    }

    function Fp(pp) {
      return Number(pp.strict) * Zp.c.length + Zp.c.indexOf(pp.program)
    }

    function Ap(pp) {
      return "" === pp ? [] : pp.split(" ")
    }

    function yp(pp) {
      if (null === pp) return 0;
      if (pp === Zp.h) return qp;
      if (pp === Zp.g) return Cp;
      throw new Error(`"${pp}" is not what bloxdSky calls`)
    }

    function sp(pp) {
      const op = {
        variantFlags: new Uint16Array(Tp),
        hooks: new Uint8Array(Tp * zp),
        moduleCodes: Array(Tp).fill(""),
        reads: Array(2 * Tp).fill("")
      };
      for (const gp of pp) {
        const pp = Fp(gp.key),
          Zp = (pp, op) => null === gp.hooks.surface || gp.reads.fragment.includes(pp) ? 0 : op;
        op.variantFlags[pp] = (gp.sceneDepth ? Op : 0) | (gp.movesVertices ? Dp : 0) | (gp.sunShadow ? ap : 0) | (gp.airShadow ? Bp : 0) | (gp.discards ? Ip : 0) | Zp("localPosition", lp) | Zp("enchantSpeed", bp) | Zp("enchantTier", jp) | yp(gp.sky) | (gp.noise ? ip : 0) | (gp.stars ? Up : 0) | (gp.texel ? rp : 0) | (gp.skyCells ? dp : 0), op.hooks[pp * zp] = vp(gp.hooks.vertex), op.hooks[pp * zp + 1] = vp(gp.hooks.surface), op.hooks[pp * zp + 2] = vp(gp.hooks.light), op.moduleCodes[pp] = gp.moduleCode, op.reads[2 * pp] = gp.reads.vertex.join(" "), op.reads[2 * pp + 1] = gp.reads.fragment.join(" ")
      }
      if (pp.some((pp => void 0 !== pp.retryModuleCode))) {
        const gp = Array(Tp).fill("");
        for (const op of pp) gp[Fp(op.key)] = op.retryModuleCode ?? "";
        op.moduleCodes.push(...gp)
      }
      return op
    }

    function Jp(pp) {
      const {
        hooks: op,
        moduleCodes: gp,
        reads: lp
      } = pp;
      return Array.from(pp.variantFlags, ((pp, bp) => {
        const jp = bp * zp,
          Vp = gp[Tp + bp];
        return {
          key: Rp(bp),
          hooks: {
            vertex: Sp(op[jp]),
            surface: Sp(op[jp + 1]),
            light: Sp(op[jp + 2])
          },
          moduleCode: gp[bp],
          sceneDepth: 0 !== (pp & Op),
          sunShadow: 0 !== (pp & ap),
          airShadow: 0 !== (pp & Bp),
          movesVertices: 0 !== (pp & Dp),
          discards: 0 !== (pp & Ip),
          sky: 0 !== (pp & qp) ? Zp.h : 0 !== (pp & Cp) ? Zp.g : null,
          noise: 0 !== (pp & ip),
          stars: 0 !== (pp & Up),
          texel: 0 !== (pp & rp),
          skyCells: 0 !== (pp & dp),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(gp[bp]),
          reads: {
            vertex: Ap(lp[2 * bp]),
            fragment: Ap(lp[2 * bp + 1])
          },
          ...Vp ? {
            retryModuleCode: Vp
          } : {}
        }
      }))
    }
  },
  40959: (pp, op, gp) => {
    gp.d(op, {
      C: () => dp,
      F: () => ip,
      H: () => Up,
      J: () => rp,
      d: () => Tp,
      f: () => Zp,
      h: () => Cp,
      j: () => jp,
      k: () => Vp,
      m: () => Ip,
      n: () => lp,
      p: () => zp,
      r: () => Bp,
      u: () => Dp,
      v: () => ap,
      y: () => Op
    });
    const Zp = 3,
      Tp = 0,
      zp = 1,
      Op = 2,
      Dp = {
        uniform: 3,
        Cb: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      ap = 10,
      Bp = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Ip = {
        texture: 14,
        sampler: 15
      },
      lp = 256,
      bp = "BloxdPackInputs",
      jp = "bloxdPackInputs",
      qp = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      Cp = 80;

    function ip() {
      const pp = qp.map((pp => {
          let {
            name: op,
            type: gp
          } = pp;
          return `    ${op}: ${gp},\n`
        })).join(""),
        op = `@group(${Zp})`,
        gp = Ip;
      return `struct ${bp} {\n${pp}}\n${op} @binding(${Tp}) var<uniform> ${jp}: ${bp};\n${op} @binding(${gp.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${op} @binding(${gp.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Up() {
      const pp = new Uint8Array(lp * lp * 4);
      for (let op = 0; op < pp.length; op++) {
        let gp = op ^ op >>> 16;
        gp = Math.imul(gp, 2146121005), gp ^= gp >>> 15, gp = Math.imul(gp, 2221713035), pp[op] = (gp ^ gp >>> 16) >>> 24
      }
      return pp
    }

    function rp(pp, op) {
      const gp = new DataView(pp, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Cp),
        [Zp, Tp, zp, Op, Dp, ap] = qp;
      gp.setFloat32(Zp.offset, op.seconds, !0), gp.setUint32(Tp.offset, op.lit ? 1 : 0, !0);
      for (let Bp = 0; Bp < 3; Bp++) gp.setInt32(zp.offset + 4 * Bp, op.renderOffset[Bp], !0), gp.setFloat32(Op.offset + 4 * Bp, op.sunDirection[Bp], !0), gp.setFloat32(Dp.offset + 4 * Bp, op.eyePosition[Bp], !0), gp.setFloat32(ap.offset + 4 * Bp, op.shadowDirection[Bp], !0)
    }

    function dp(pp) {
      const op = new Uint32Array(Math.max(1, pp.length));
      return pp.forEach(((pp, gp) => {
        let {
          id: Zp,
          rotation: Tp
        } = pp;
        op[gp] = 65535 & Zp | (3 & Tp) << 16
      })), op
    }
    const Vp = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41009: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      e: () => zp,
      i: () => ap,
      k: () => Op,
      m: () => Tp
    });
    const Zp = /^alloc_failed (\d+) bytes$/;

    function Tp(pp, op) {
      return zp(pp, op) ? `trap=alloc_failed ${op} bytes` : `trap=${pp}`
    }

    function zp(pp, op) {
      return "unreachable" === pp && op > 0
    }

    function Op(pp, op, gp) {
      const Zp = function(pp) {
        return pp instanceof WebAssembly.RuntimeError ? /unreachable/i.test(pp.message) ? "unreachable" : /out of bounds/i.test(pp.message) ? "out_of_bounds" : "runtime_error" : (pp instanceof RangeError || pp instanceof Error && "InternalError" === pp.name) && /call stack|recursion/i.test(pp.message) ? "stack_overflow" : "js_error"
      }(pp);
      if ("unreachable" !== Zp) return {
        kind: Zp,
        panic: null,
        refusedBytes: 0
      };
      const Tp = op(),
        zp = gp();
      return {
        kind: Zp,
        panic: zp > 0 ? null : Tp,
        refusedBytes: zp
      }
    }
    const Dp = 300;

    function ap(pp) {
      return pp.replace(/\s*\n\s*/g, " / ").slice(0, Dp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);