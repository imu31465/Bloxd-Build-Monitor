export const id = 190;
export const ids = [190];
export const modules = {
  38191: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      i: () => uw
    });
    var Fw = Uw(997),
      Dw = Uw(38195);

    function uw() {
      var ww;
      return null !== (ww = (0, Fw.v)()) && void 0 !== ww ? ww : "unknown"
    }

    function jw(ww, Pw, Uw, Fw, uw) {
      const jw = null === Pw ? "untimed" : `${Math.round(Pw)} ms`;
      return `frames stalled, ${Uw}, gpu ${(0,Dw.e)(uw)}, blocking ${jw}, drawn ${Math.round(ww)} ms apart, timers ${Fw.timers}, timer gap ${Math.round(Fw.longestGapMs)} ms`
    }
  },
  12439: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => ow,
      h: () => jw,
      k: () => Kw,
      l: () => tw,
      m: () => Qw,
      p: () => ew
    });
    var Fw = Uw(958),
      Dw = Uw(7080);

    function uw(ww) {
      return jw(ww) === Fw.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function jw(ww) {
      return "object" === typeof ww && null !== ww ? ww.code : void 0
    }
    const pw = new Set([Fw.e.failedConnectionArgs.code, Fw.e.failedConnectionArgs2.code, Fw.e.failedConnectionArgs4.code, Fw.e.failedConnectionArgs5.code]);

    function ow(ww) {
      return "refused" === (null === ww || void 0 === ww ? void 0 : ww.at) && pw.has(ww.code)
    }
    let Lw = 0;

    function Kw() {
      return Lw++, 1 === Lw ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function tw(ww) {
      var Pw;
      return null !== (Pw = Object.keys(Dw.d).find((Pw => Dw.d[Pw] === ww))) && void 0 !== Pw ? Pw : null
    }

    function ew(ww) {
      return "notWhitelisted" === ww ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Qw = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38195: (ww, Pw, Uw) => {
    function Fw(ww) {
      return String(ww).replace(/\d/g, (ww => String.fromCharCode(97 + Number(ww))))
    }
    Uw.d(Pw, {
      e: () => Fw
    })
  },
  41457: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      d: () => jw
    });
    var Fw = Uw(41442);
    const Dw = ["boot", "core_ready", "joined"];
    class uw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = ww, this.frames = Pw, this.onOver = Uw, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = ww, this.step = Uw, this.stepAtMs = ww, Pw || this.show(ww), !0)
      }
      reach(ww, Pw) {
        !this.open || Dw.indexOf(ww) <= Dw.indexOf(this.step) || (this.step = ww, this.stepAtMs = Pw, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(Pw - this.visibleFromMs, 0), this.visibleFromMs = Pw, this.gap.restart(Pw)))
      }
      pageShown(ww) {
        this.open && null === this.visibleFromMs && this.show(ww)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(ww, Pw) {
        var Uw, Fw, Dw, uw;
        const jw = this.startMs;
        if (null === jw || this.over) return null;
        const pw = null === this.visibleFromMs ? 0 : Math.max(Pw - this.visibleFromMs, 0);
        if (this.visibleMs + pw < 2e3) return "hidden" !== ww ? this.done() : null !== this.visibleFromMs && (this.hide(Pw), this.hides++), null;
        const ow = null === this.visibleFromMs ? null : this.gap.seen(Pw),
          Lw = {
            end: ww,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + pw,
            visibleMs: this.visibleMs + pw,
            waitedMs: Math.max(Pw - jw, 0),
            stepWaitedMs: Math.max(Pw - this.stepAtMs, 0),
            hides: this.hides,
            page: null === ow ? "" : this.gap.words(!1, Pw),
            seenMs: null !== (Uw = null === ow || void 0 === ow ? void 0 : ow.spanMs) && void 0 !== Uw ? Uw : 0,
            rafs: null !== (Fw = null === ow || void 0 === ow ? void 0 : ow.rafs) && void 0 !== Fw ? Fw : 0,
            timers: null !== (Dw = null === ow || void 0 === ow ? void 0 : ow.timers) && void 0 !== Dw ? Dw : 0,
            timerGapMs: null !== (uw = null === ow || void 0 === ow ? void 0 : ow.longestGapMs) && void 0 !== uw ? uw : 0
          };
        return this.done(), Lw
      }
      show(ww) {
        this.visibleFromMs = ww, this.gap.restart(ww), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(ww) {
        if (null === this.visibleFromMs) return;
        const Pw = Math.max(ww - this.visibleFromMs, 0);
        this.visibleMs += Pw, this.stepVisibleMs += Pw, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function jw(ww, Pw) {
      const Uw = [
        ["", `boot unshown, ${ww.step}, ended ${ww.end}`], ...Pw.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...Pw.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === Pw.videoAd ? [] : [
          [", ", `ad:${Pw.videoAd}`]
        ],
        [", ", `step visible ${(0,Fw.n)(ww.stepVisibleMs)}`],
        [", ", `visible ${(0,Fw.n)(ww.visibleMs)}`], ...ww.page.split(" ").filter((ww => "" !== ww)).map(((ww, Pw) => [0 === Pw ? ", " : " ", ww])), [", ", `waited ${(0,Fw.n)(ww.waitedMs)}`], ...ww.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, Fw.h)(Uw)
    }
  },
  41487: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      e: () => Lw,
      i: () => pw,
      l: () => uw
    });
    var Fw = Uw(958),
      Dw = Uw(3461);

    function uw(ww) {
      const Pw = ww.endsWith(Fw.m);
      return {
        text: (Pw ? ww.slice(0, -Fw.m.length) : ww) || null,
        dropsCache: Pw
      }
    }
    const jw = "Either your internet isn't working or this is a bug.";

    function pw(ww, Pw) {
      const Uw = Lw(ww);
      return null !== Uw.name && "" === Fw.e[Uw.name].text && null !== Pw ? Pw : Uw.reason
    }
    const ow = "You were removed from the game.";

    function Lw(ww) {
      var Pw;
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const uw = null !== (Pw = Object.keys(Fw.e).find((Pw => Fw.e[Pw].code === ww))) && void 0 !== Pw ? Pw : null;
      if (null === uw) return {
        code: ww,
        name: uw,
        reason: null !== Uw && void 0 !== Uw ? Uw : `${jw}\nCode: ${ww}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: pw,
        canReconnect: Lw = !1
      } = Fw.e[uw], Kw = ww === Fw.e.outdatedVersion.code || ww === Fw.e.loadRecaptchaError.code;
      return {
        code: ww,
        name: uw,
        reason: "" !== pw ? pw : null !== Uw && void 0 !== Uw ? Uw : ww === Fw.e.gameOrPluginKick.code ? ow : `Code: ${ww}`,
        canReconnect: Lw,
        automaticallyReconnect: (0, Dw.x)(ww),
        requiresRefresh: Kw
      }
    }
  },
  41417: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      f: () => Kw,
      i: () => jw,
      l: () => Dw,
      o: () => pw,
      p: () => Lw
    });
    class Fw extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Dw(ww) {
      return ww instanceof RangeError && /call stack/i.test(ww.message) || ww instanceof Error && "InternalError" === ww.name && /recursion/i.test(ww.message)
    }
    const uw = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function jw(ww) {
      var Pw;
      return ww instanceof WebAssembly.RuntimeError || ww instanceof Fw || Dw(ww) && uw.test(null !== (Pw = ww.stack) && void 0 !== Pw ? Pw : "")
    }

    function pw(ww, Pw) {
      if (jw(ww)) throw ww;
      console.error(Pw, ww)
    }

    function ow(ww, Pw, Uw, Dw, uw) {
      if (Pw % Dw !== 0 || Pw + Uw > ww.byteLength) throw new Fw(`${uw}: ${Uw} bytes at ${Pw}, ${Dw}-aligned, outside ${ww.byteLength} bytes of memory`)
    }

    function Lw(ww, Pw, Uw, Fw, Dw) {
      return 0 === Uw ? null : (ow(Pw, Uw, Fw * ww.BYTES_PER_ELEMENT, ww.BYTES_PER_ELEMENT, Dw), new ww(Pw, Uw, Fw))
    }

    function Kw(ww, Pw, Uw, Fw, Dw) {
      return 0 === Pw ? null : (ow(ww, Pw, Uw, Fw, Dw), new DataView(ww, Pw, Uw))
    }
  },
  41552: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw
    });
    const Fw = {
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
  41395: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => hw,
      e: () => Ew,
      g: () => ew,
      h: () => tw
    });
    const Fw = 2e3,
      Dw = "unavailable";
    let uw = () => Promise.resolve().then((() => Uw(2420))),
      jw = null,
      pw = null,
      ow = Lw();

    function Lw() {
      let ww = () => {};
      return {
        promise: new Promise((Pw => {
          ww = () => {
            Pw(null)
          }
        })),
        resolve: ww
      }
    }

    function Kw() {
      if (null === jw) {
        const ww = uw();
        jw = ww, ww.then((Pw => {
          jw === ww && (pw = Pw)
        }), (() => {
          jw === ww && (jw = null)
        }))
      }
      return jw
    }

    function tw() {
      Kw().catch((() => {}))
    }

    function ew() {
      ow.resolve()
    }

    function Qw(ww, Pw, Uw, Fw) {
      if (null === ww) return {
        errorKind: Pw,
        fingerprint: Dw,
        dedupe: `${Pw}|${Fw}`
      };
      const {
        fingerprint: uw
      } = ww.clientErrorKey(Pw, Uw, Fw);
      return {
        errorKind: Pw,
        fingerprint: uw,
        dedupe: uw
      }
    }

    function hw(ww, Pw, Uw, Fw) {
      return null === pw ? Fw ? (tw(), Qw(null, ww, Pw, Uw)) : null : Qw(pw, ww, Pw, Uw)
    }
    async function Ew(ww, Pw, Uw) {
      let Dw;
      const uw = new Promise((ww => {
        Dw = setTimeout((() => {
          ww(null)
        }), Fw)
      }));
      try {
        return Qw(await Promise.race([Kw(), uw, ow.promise]), ww, Pw, Uw)
      } catch {
        return Qw(null, ww, Pw, Uw)
      } finally {
        clearTimeout(Dw)
      }
    }
  },
  41390: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      BUILT_IN_ANIMATIONS_SITE: () => FP,
      CAMERA_DIRECTOR_SITE: () => LP,
      CORE_ERRORS_SITE: () => Jw,
      EVENT_OVERFLOW_SITE: () => UP,
      FIRST_VIEW_SITE: () => jP,
      GraphicsLostError: () => KU,
      HIDDEN_KILL_RETRY_WORDS: () => jF,
      JOIN_SITE: () => rw,
      LEAVE_SITE: () => Iw,
      MAIN_THREAD_SITE: () => pP,
      MODEL_FEED_SITE: () => Xw,
      MODEL_POOL_SITE: () => Nw,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => QP,
      NON_FATAL_REPORTS_PER_SESSION: () => iP,
      PIXEL_N_CHANGE_MEASUREMENT: () => IU,
      PREVIEW_ANIMATIONS_SITE: () => PP,
      QUALITY_STEPS_SITE: () => KP,
      RENDER_RELOAD_SITE: () => wP,
      REQUEST_DEVICE_SITE: () => oP,
      TEXTURE_NAMES_SITE: () => bw,
      TEXTURE_PACK_FEED_SITE: () => DP,
      TEXTURE_PACK_SWAP_SITE: () => uP,
      TurnstilePageError: () => AU,
      WASM_LOAD_SITE: () => Vw,
      countRenderLost: () => KF,
      crashError: () => yP,
      crashReportsSettled: () => NP,
      deviceLossFields: () => FU,
      deviceLossWords: () => uF,
      flushCrashReports: () => IP,
      joinFailureCode: () => lU,
      loadRecoveryCode: () => EU,
      lokiTransport: () => ZP,
      modelFailureCode: () => BU,
      readTrap: () => jU,
      renderLoss: () => LF,
      renderReloadMessage: () => pF,
      reportBootUnshown: () => VU,
      reportCameraDirectorFault: () => wF,
      reportCoreErrors: () => PU,
      reportCrash: () => RP,
      reportDataLoadFailure: () => ZF,
      reportDisconnect: () => mU,
      reportDroppedRequiredLimits: () => gU,
      reportEventOverflow: () => GU,
      reportFirstViewNoTerrain: () => TU,
      reportFirstViewUnshown: () => JU,
      reportGlOpenReload: () => WU,
      reportLightFault: () => yU,
      reportLoadRecovery: () => ZU,
      reportLoadReload: () => sU,
      reportMainStall: () => rU,
      reportMemoryShed: () => OU,
      reportModelFailure: () => zU,
      reportModelPoolFailure: () => YU,
      reportModelsModuleRetry: () => SU,
      reportNoBackendRetry: () => QU,
      reportPageJoinFailure: () => HU,
      reportPixelNChange: () => XU,
      reportReconnectGaveUp: () => fU,
      reportRenderRecovery: () => JP,
      reportRenderReload: () => QF,
      reportReplayFault: () => bU,
      reportStaleBuildReload: () => WF,
      reportStoppedCore: () => oU,
      reportTerrainTextureFailure: () => hF,
      reportTexturePackFeedLoadFailure: () => kU,
      reportTexturePackKeptOut: () => xU,
      reportUnstreamedCoreLoad: () => aU,
      reportUnusedSeat: () => MU,
      reportWorkerLost: () => vU,
      reportWorkerStartTimeout: () => NU,
      reportWorldgenGaveUp: () => RU,
      reportWorldgenLoadFailure: () => iU,
      reportWorldgenWorkerLost: () => CU,
      resetCrashReports: () => bP,
      setCrashAdPreload: () => qP,
      setCrashBackend: () => HP,
      setCrashCoreRecycles: () => MP,
      setCrashScreen: () => aP,
      setCrashTransport: () => nP,
      showCrash: () => pU,
      showJoinFailure: () => dU,
      showUnsupported: () => tU,
      unknownSkyWords: () => wU,
      unsupportedCrashScreen: () => eU,
      warmCrashCounts: () => cP
    });
    var Fw = Uw(810),
      Dw = Uw(148),
      uw = Uw(941),
      jw = Uw(1784),
      pw = Uw(1647),
      ow = Uw(2432),
      Lw = Uw(997),
      Kw = Uw(6924),
      tw = Uw(2429),
      ew = Uw(6666),
      Qw = Uw(41395),
      hw = Uw(7773),
      Ew = Uw(41400),
      Zw = Uw(38195),
      gw = Uw(3461),
      Ww = Uw(38191),
      nw = Uw(6851),
      sw = Uw(868),
      aw = Uw(840),
      Aw = Uw(3464),
      lw = Uw(9423),
      dw = Uw(1161),
      Hw = Uw(41411),
      qw = Uw(41442),
      Mw = Uw(41457),
      mw = Uw(41463),
      fw = Uw(41472),
      Bw = Uw(41478),
      zw = Uw(41380),
      Yw = Uw(3392),
      Sw = Uw(3395),
      iw = Uw(41516),
      kw = Uw(41449),
      xw = Uw(41545),
      Gw = Uw(41555),
      vw = Uw(6149),
      Cw = Uw(41563),
      yw = Uw(41311),
      Rw = Uw(41119),
      Ow = Uw(41570);
    const Tw = "[bloxd-wasm-client]",
      Jw = "coreErrors",
      Vw = "wasmLoad",
      rw = "join",
      Iw = "leave",
      Xw = "modelFeed",
      Nw = "modelWorkerPool",
      bw = "textureNames",
      wP = "renderReload",
      PP = "previewAnimations",
      UP = "eventOverflow",
      FP = "builtInAnimations",
      DP = "texturePackFeed",
      uP = "texturePackSwap",
      jP = "firstView",
      pP = "mainThread",
      oP = "requestDevice",
      LP = "cameraDirector",
      KP = "qualitySteps",
      tP = 300,
      eP = 64,
      QP = 8;
    let hP = 0;
    const EP = new Set,
      ZP = (ww, Pw) => {
        const Uw = mP[ww.kind],
          Fw = {
            backend: AP,
            adPreload: lP,
            coreRecycles: dP
          };
        if (null === Uw) return void gP(ww, Pw, Fw, null);
        const Dw = (0, Qw.d)(Uw, ww.message, ww.code, ww.fatal);
        null === Dw ? rP("Loki", (async () => {
          gP(ww, Pw, Fw, await (0, Qw.e)(Uw, ww.message, ww.code))
        })) : gP(ww, Pw, Fw, Dw)
      };

    function gP(ww, Pw, Uw, Fw) {
      let {
        backend: Dw,
        adPreload: uw,
        coreRecycles: jw
      } = Uw;
      const {
        kind: ow,
        code: Lw,
        site: Kw,
        fatal: ew,
        details: Qw
      } = ww;
      if (!ew)
        if (null === Fw || (0, tw.c)(Fw.errorKind) || EP.has(Fw.dedupe)) {
          if (hP >= QP) return;
          hP++
        } else EP.add(Fw.dedupe);
      const hw = {
        ...Qw,
        kind: ow,
        code: Lw,
        site: Kw,
        fatal: String(ew),
        backend: Dw
      };
      uw && (hw.adPreload = "true"), jw > 0 && (hw.coreRecycles = String(jw)), null !== Fw && (hw.errorKind = Fw.errorKind, hw.fingerprint = Fw.fingerprint), Pw instanceof Error && "string" === typeof Pw.stack && (hw.causeStack = Pw.stack.slice(0, 2e3)), (0, pw.UH)(yP(ww, Pw), hw)
    }
    let WP = ZP;

    function nP(ww) {
      const Pw = WP;
      return WP = ww, Pw
    }
    let sP = () => {};

    function aP(ww) {
      const Pw = sP;
      return sP = ww, Pw
    }
    let AP = "unpicked",
      lP = !1,
      dP = 0;

    function HP(ww) {
      AP = ww
    }

    function qP(ww) {
      lP = ww
    }

    function MP(ww) {
      dP = ww
    }
    const mP = {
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
      fP = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      BP = new Set(["unstreamedLoad"]),
      zP = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function YP(ww) {
      return zP.has(ww) || BP.has(ww)
    }
    let SP = !1;
    const iP = 20,
      kP = new Map;
    let xP = 0,
      GP = 0;
    const vP = new Set,
      CP = new Set;

    function yP(ww, Pw) {
      const Uw = Object.assign(new Error(`${ww.code}: ${ww.message}`), {
        name: "WasmClientCrash",
        cause: null !== Pw && void 0 !== Pw ? Pw : void 0
      });
      return Pw instanceof Error && Pw.stack && (Uw.stack = Pw.stack), Uw
    }

    function RP(ww) {
      var Pw, Fw;
      const {
        kind: Dw,
        code: uw,
        site: jw,
        fatal: pw,
        message: Lw,
        error: Kw
      } = ww, tw = !1 !== ww.toTransport && !BP.has(Dw), ew = !pw && tw && !zP.has(Dw), Qw = {
        kind: Dw,
        code: uw,
        site: jw,
        fatal: pw,
        message: Lw,
        details: null !== (Pw = ww.details) && void 0 !== Pw ? Pw : {}
      }, hw = `${uw}@${jw}${void 0===ww.instance?"":`#${ww.instance}`}${pw?"!":""}`, Ew = (null !== (Fw = kP.get(hw)) && void 0 !== Fw ? Fw : 0) + 1;
      if (kP.set(hw, Ew), 1 === Ew && (YP(Dw) || VP((() => {
          const Pw = ww.countAs;
          void 0 === Pw || vP.has(Pw.errorKind) ? (0, ow.o)(Dw, uw, Lw) : (0, ow.k)(Pw.errorKind, Pw.code, `${Pw.error.name}: ${Pw.error.message}`)
        }))), void 0 !== ww.countAs && 1 === Ew && TP(ww.countAs), Ew > 1 ? 0 === (Ew & Ew - 1) && VP((() => {
          console.warn(`${Tw} ${uw} at ${jw} reported ${Ew} times`)
        })) : ew && xP >= iP ? VP((() => {
          console.warn(`${Tw} ${Dw} ${uw} at ${jw}: ${Lw} (not sent: the session's ${iP} went)`, Qw.details, null !== Kw && void 0 !== Kw ? Kw : "")
        })) : (ew && xP++, function(ww, Pw, Fw, Dw) {
          var uw, jw;
          const {
            kind: pw,
            code: Lw,
            site: Kw,
            fatal: tw,
            message: ew,
            details: Qw
          } = ww;
          VP((() => {
            (tw ? console.error : console.warn)(`${Tw} ${pw} ${Lw} at ${Kw}: ${ew}`, Qw, null !== Pw && void 0 !== Pw ? Pw : "")
          }));
          const hw = fP[pw],
            Ew = null !== (uw = null !== (jw = mP[pw]) && void 0 !== jw ? jw : hw) && void 0 !== uw ? uw : null;
          Dw || null === Ew || OP((async () => {
            const {
              reportCappedWasmFailure: Pw,
              reportUncappedWasmFailure: Fw,
              reportWasmFailure: Dw
            } = await Uw.e(284).then((() => Uw(38184))), uw = zP.has(pw) ? Fw : void 0 === hw ? Dw : Pw, jw = function(ww) {
              let {
                kind: Pw,
                site: Uw,
                fatal: Fw,
                details: Dw
              } = ww;
              if ("crash" !== Pw) return;
              return {
                ...Dw,
                site: Uw,
                fatal: String(Fw)
              }
            }(ww), Kw = () => {
              void 0 === jw ? uw(Ew, ew, Lw) : uw(Ew, ew, Lw, jw)
            };
            YP(pw) ? (0, ow.e)(Kw) : Kw()
          }));
          Fw && VP((() => {
            WP(ww, Pw)
          }))
        }(Qw, Kw, tw, void 0 !== ww.countAs)), pw) {
        var Zw;
        const Pw = null !== (Zw = ww.screen) && void 0 !== Zw ? Zw : {
          text: (0, Gw.d)(Qw, !0),
          reload: !0,
          stillBlocked: null
        };
        VP((() => {
          sP(Pw)
        }))
      }
      return Qw
    }

    function OP(ww) {
      rP("counts", (async () => {
        const {
          peekVisitSessionId: Pw
        } = await Promise.resolve().then((() => Uw(1235)));
        null !== Pw() && (await ww(), SP = !0)
      }))
    }

    function cP() {
      Promise.all([Promise.resolve().then((() => Uw(1235))), Uw.e(284).then((() => Uw(38184)))]).catch((ww => {
        console.warn(`${Tw} the counts' modules didn't load ahead`, ww)
      }))
    }

    function TP(ww) {
      vP.has(ww.errorKind) || (vP.add(ww.errorKind), OP((async () => {
        const {
          reportClientError: Pw
        } = await Promise.resolve().then((() => Uw(2414)));
        Pw(ww.errorKind, ww.error, ww.code, !0, void 0, ww.fields)
      })))
    }

    function JP(ww, Pw) {
      rP("render_lost", (async () => {
        const [{
          reportClientError: Fw
        }, {
          CAPPED_COUNTS_VISIT_CAP: Dw
        }] = await Promise.all([Promise.resolve().then((() => Uw(2414))), Uw.e(284).then((() => Uw(38184)))]);
        Fw("render_lost", Pw, ww, !0, Dw)
      }))
    }

    function VP(ww) {
      try {
        ww()
      } catch (Pw) {
        try {
          console.warn(`${Tw} could not send a report`, Pw)
        } catch {}
      }
    }

    function rP(ww, Pw) {
      try {
        const Uw = Pw().catch((Pw => {
          console.warn(`${Tw} could not send the report to ${ww}`, Pw)
        })).finally((() => {
          CP.delete(Uw)
        }));
        CP.add(Uw)
      } catch (Uw) {
        console.warn(`${Tw} could not send the report to ${ww}`, Uw)
      }
    }
    async function IP(ww) {
      let Pw;
      (0, Qw.g)();
      const Uw = new Promise((Uw => {
        Pw = setTimeout(Uw, ww)
      }));
      await Promise.race([XP(), Uw]), clearTimeout(Pw)
    }
    async function XP() {
      if (await Promise.allSettled([...CP]), SP) try {
        const {
          flushClientAnalyticsEvents: ww
        } = await Promise.resolve().then((() => Uw(1993)));
        await ww()
      } catch (ww) {
        console.warn(`${Tw} could not send the counts`, ww)
      }
    }
    async function NP() {
      for (; CP.size > 0;) await Promise.allSettled([...CP])
    }

    function bP() {
      kP.clear(), xP = 0, SP = !1, hP = 0, EP.clear(), GP = 0, vP.clear(), (0, Ew.K)()
    }

    function wU(ww) {
      const Pw = "object" === typeof ww && null !== ww ? ww.type : ww;
      return "string" !== typeof Pw ? "sky not named" : `sky ${JSON.stringify(Array.from(Pw).slice(0,eP).join(""))}`
    }

    function PU(ww, Pw, Uw, Fw, Dw) {
      GP += Pw;
      for (const {
          code: ow,
          detail: Lw
        }
        of ww) {
        var uw, jw, pw;
        const ww = (0, hw.$d)(ow),
          Pw = (0, Ew.n)(ow, Lw),
          tw = Pw || (0, Ew.j)(ow, Lw),
          ew = (0, Ew.y)(ow, Lw),
          Qw = Pw ? "CORE-RenderPreviewLinkPending" : tw ? "CORE-RenderLinkPending" : null !== ew ? (0, Ew.v)(ew) : `CORE-${ww}`,
          gw = (0, Ew.g)(ow, Lw),
          Ww = null === Fw || void 0 === Fw ? void 0 : Fw(ow, Lw),
          nw = void 0 !== (null === gw || void 0 === gw ? void 0 : gw.gpuDetails),
          sw = nw ? null === (uw = (0, aw.D)()) || void 0 === uw ? void 0 : uw.renderer : void 0,
          Aw = nw ? ` ${(0,Ew.G)()}` : "",
          lw = Array.from([sw && `gpu ${(0,Zw.e)(sw)}`, Ww].filter(Boolean).join("; ")).slice(0, tP).join(""),
          dw = `core error ${ww}${null!==(jw=null===gw||void 0===gw?void 0:gw.words)&&void 0!==jw?jw:""}${Aw}${lw?`: ${lw}`:""}`,
          Hw = {
            errorCode: String(ow),
            detail: String(Lw),
            droppedBefore: String(GP),
            wasmBuild: Uw.wasm,
            clientVersion: Uw.client,
            ...null === gw || void 0 === gw ? void 0 : gw.gpuDetails,
            ...FU(ow, Lw)
          };
        if ((0, Ew.s)(ow, Lw) && (0, Kw.j)(), (0, Ew.q)(ow, Lw)) {
          const ww = (0, Ew.M)(ow, Lw, Ew.c);
          null !== ww && (0, Kw.c)(ww);
          const Pw = (0, Ew.M)(ow, Lw, Ew.e);
          null !== Pw && (0, Kw.f)(Pw), VP((() => {
            console.info(`${Tw} coreError ${Qw}: ${dw} (not sent: a session's underwater twins note, no failure)`, Hw)
          }))
        } else null !== gw && (0, Ew.J)(gw) ? VP((() => {
          console.warn(`${Tw} coreError ${Qw}: ${dw} (not sent: the session's render warnings of its kind went)`, Hw)
        })) : UU(ow) ? VP((() => {
          console.warn(`${Tw} coreError ${Qw}: ${dw} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Hw)
        })) : RP({
          kind: tw || "recovered" === ew ? "recovered" : uU(ow, Lw),
          code: Qw,
          site: Jw,
          fatal: !1,
          message: dw,
          details: Hw,
          instance: null !== (pw = null === gw || void 0 === gw ? void 0 : gw.instance) && void 0 !== pw ? pw : DU(ow, Lw, Dw)
        })
      }
    }

    function UU(ww) {
      if (ww !== hw.H.AudioUnknownSound && ww !== hw.H.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Pw,
        lobbyName: Uw
      } = (0, jw.e)();
      return null !== Pw && (!!(0, Fw.j)(Pw) || ww === hw.H.AudioUnknownSound && (0, Dw.f)(Pw, Uw))
    }

    function FU(ww, Pw) {
      if (ww !== hw.H.RenderDeviceLost) return;
      const Uw = Pw >>> hw.P.LINKS_IN_FLIGHT_SHIFT & hw.P.LINKS_IN_FLIGHT_MAX,
        Fw = Pw >>> hw.P.OLDEST_LINK_SHIFT & hw.P.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Uw),
        oldestLinkMs: String(Fw * hw.P.OLDEST_LINK_UNIT_MS)
      }
    }

    function DU(ww, Pw, Uw) {
      if (ww === hw.H.RenderDeviceLost) return null !== Uw && void 0 !== Uw ? Uw : 0 !== (Pw & hw.P.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function uU(ww, Pw) {
      return ww === hw.H.JobsHeapGaveUp ? "meshHeap" : (0, Ew.k)(ww, Pw) ? "linksReadAfterView" : (0, Ew.i)(ww, Pw) ? "linkCensus" : "coreError"
    }

    function jU(ww) {
      return (0, Cw.k)(ww instanceof yw.e ? ww.trap : ww, Yw.z, Yw.ab)
    }

    function pU(ww, Pw, Uw) {
      return LU(ww, Pw, Uw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function oU(ww, Pw, Uw) {
      return LU(ww, Pw, Uw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function LU(ww, Pw, Uw, Fw, Dw) {
      let {
        memoryDetails: uw = {},
        memoryStep: jw
      } = Fw;
      const {
        code: pw,
        details: ow,
        message: Lw
      } = (0, Hw.E)(ww, Pw), Kw = [];
      Object.assign(ow, (0, Rw.e)(ww.error)), null !== Uw && (ow.trapKind = Uw.kind, null !== Uw.panic && (ow.panic = (0, Cw.j)(Uw.panic)), Uw.refusedBytes > 0 && (ow.refusedAllocation = String(Uw.refusedBytes)), Kw.push((0, Cw.n)(Uw.kind, Uw.refusedBytes))), void 0 !== jw && Kw.push(`memory=${jw}`);
      const tw = ww.error instanceof KU;
      return RP({
        kind: "crash",
        code: pw,
        site: ww.site,
        fatal: Dw,
        message: [...Kw, Lw].join("; "),
        details: {
          ...ow,
          ...uw,
          ...void 0 === jw ? {} : {
            memoryStep: jw
          }
        },
        error: ww.error,
        screen: tw ? eU("graphicsLost") : void 0 !== jw ? eU("memory") : void 0
      })
    }
    class KU extends Error {}

    function tU(ww, Pw, Uw) {
      return RP({
        kind: "unsupported",
        code: Pw,
        site: Vw,
        fatal: !0,
        message: Uw,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: ww,
          status: Pw
        },
        screen: eU(ww)
      })
    }

    function eU(ww) {
      const Pw = (0, uw.w)(sw.siteUsed),
        Uw = (0, Gw.o)(ww, Pw),
        Fw = "noContext" === ww || "graphicsLost" === ww ? (0, Gw.i)(ww, Pw) : null;
      return {
        text: Uw,
        reload: "general:tryAgain" === Uw.confirm,
        stillBlocked: Fw
      }
    }

    function QU(ww, Pw, Uw) {
      return RP({
        kind: "recovered",
        code: "reprobed" === ww ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Vw,
        fatal: !1,
        message: Uw,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Pw,
          step: ww
        }
      })
    }
    const hU = 9;

    function EU(ww) {
      const Pw = "recovered" === ww.outcome ? "recovered" : "gave_up",
        Uw = "load" === ww.step ? `wasm_load_${Pw}${ww.oom?"_oom":""}` : `no_context_${Pw}`;
      return "recovered" === ww.outcome ? `${Uw}_t${Math.min(ww.tries,hU)}` : "load" === ww.step ? `${Uw}_${ww.stage}` : Uw
    }

    function ZU(ww) {
      const {
        step: Pw,
        outcome: Uw,
        tries: Fw,
        detail: Dw,
        details: uw = {}
      } = ww, jw = "load" === ww.step ? {
        stage: ww.stage,
        ...ww.oom ? {
          oom: "true"
        } : {}
      } : {};
      return RP({
        kind: "recovered",
        code: EU(ww),
        site: Vw,
        fatal: !1,
        message: Dw,
        details: {
          ...uw,
          step: Pw,
          outcome: Uw,
          tries: String(Fw),
          ...jw
        }
      })
    }

    function gU(ww) {
      return RP({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: oP,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ww.join(",")
        }
      })
    }

    function WU(ww) {
      return RP({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Vw,
        fatal: !1,
        message: ww
      })
    }
    const nU = "reload=wasm";

    function sU(ww, Pw, Uw) {
      return RP({
        kind: "unsupported",
        code: Pw,
        site: Vw,
        fatal: !1,
        message: [nU, Uw].join("; "),
        details: {
          cause: ww,
          status: Pw,
          fallback: "wasmReload"
        }
      })
    }

    function aU() {
      const {
        code: ww,
        message: Pw
      } = vw.c;
      return RP({
        kind: "unstreamedLoad",
        code: ww,
        site: Vw,
        fatal: !1,
        message: Pw
      })
    }
    class AU extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function lU(ww) {
      return ww instanceof fw.o ? 0 === ww.code ? "JOIN-matchmake" : `JOIN-${ww.code}` : ww instanceof fw.d ? 0 === ww.code ? `JOIN-${ww.stage}` : `JOIN-${ww.stage}-${ww.code}` : ww instanceof mw.e ? "JOIN-gameCode" : ww instanceof AU ? "JOIN-turnstilePage" : ww instanceof fw.x ? "JOIN-trafficCheck" : ww instanceof lw.g ? "JOIN-timeout" : "JOIN-network"
    }

    function dU(ww, Pw) {
      const Uw = (0, Rw.j)(ww),
        Fw = {
          wasmBuild: Pw.wasm,
          clientVersion: Pw.client
        },
        Dw = ww instanceof AU ? {
          text: (0, Gw.k)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        uw = (0, Bw.c)(ww),
        jw = "expected" !== uw;
      return RP({
        kind: "join",
        code: lU(ww),
        site: rw,
        fatal: !0,
        message: Uw,
        details: Fw,
        error: ww,
        screen: Dw,
        toTransport: jw,
        instance: uw
      })
    }

    function HU(ww, Pw, Uw) {
      var Fw;
      const Dw = (0, Bw.c)(ww),
        uw = {
          cause: (ww instanceof fw.d || ww instanceof fw.o) && null !== (Fw = ww.serverText) && void 0 !== Fw ? Fw : "",
          sinceJoinStart: (0, Aw.c)(Uw.sinceJoinStartMs),
          game: Uw.game,
          ...(0, Aw.g)(),
          wasmBuild: Pw.wasm,
          clientVersion: Pw.client
        };
      return RP({
        kind: "pageJoin",
        code: lU(ww),
        site: rw,
        fatal: !1,
        message: (0, Rw.j)(ww),
        details: uw,
        error: ww,
        toTransport: "unrecognised" === Dw,
        instance: Dw
      })
    }
    const qU = {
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

    function MU(ww, Pw) {
      let {
        unused: Uw,
        answered: Fw,
        Qv: Dw
      } = ww;
      const {
        code: uw,
        message: jw
      } = qU[Uw], pw = {
        unused: Uw,
        answered: String(Fw),
        Qv: String(Dw),
        wasmBuild: Pw.wasm,
        clientVersion: Pw.client
      };
      return RP({
        kind: "seat",
        code: uw,
        site: rw,
        fatal: !1,
        message: jw,
        details: pw
      })
    }

    function mU(ww, Pw, Uw) {
      var Fw;
      let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Fw = ww.name) && void 0 !== Fw ? Fw : String(ww.code);
      const uw = {
          closeCode: String(ww.code),
          recognised: String(null !== ww.name),
          closeReason: Uw.closeReason,
          sinceJoined: (0, Aw.c)(Uw.sinceJoinedMs),
          game: Uw.game,
          ...(0, Aw.g)(),
          wasmBuild: Pw.wasm,
          clientVersion: Pw.client
        },
        jw = null === ww.name && !(0, Aw.f)(ww.code);
      return RP({
        kind: "disconnect",
        code: Dw,
        site: Iw,
        fatal: !1,
        message: "Left room",
        details: uw,
        toTransport: jw
      })
    }

    function fU(ww, Pw) {
      const Uw = {
        ...(0, gw.A)(ww),
        wasmBuild: Pw.wasm,
        clientVersion: Pw.client
      };
      return RP({
        kind: "disconnect",
        code: `reconnect-${(0,gw.y)(ww)}`,
        site: rw,
        fatal: !1,
        message: "Reconnect failed",
        details: Uw
      })
    }

    function BU(ww) {
      return ww.error instanceof Sw.g ? `MODEL-${ww.error.status}` : ww.error instanceof iw.n ? "MODEL-ring" : "MODEL-network"
    }

    function zU(ww, Pw) {
      const Uw = BU(ww),
        Fw = `model file ${ww.file} ${ww.startup?"(startup) ":""}could not load`,
        Dw = {
          file: String(ww.file),
          url: ww.url,
          wasmBuild: Pw.wasm,
          clientVersion: Pw.client
        };
      return RP({
        kind: ww.startup ? "model" : "modelLate",
        code: Uw,
        site: Xw,
        fatal: ww.startup,
        message: Fw,
        details: Dw,
        error: ww.error
      })
    }

    function YU(ww, Pw) {
      const Uw = {
        wasmBuild: Pw.wasm,
        clientVersion: Pw.client
      };
      return RP({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Nw,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Uw,
        error: ww
      })
    }

    function SU(ww, Pw, Uw) {
      const Fw = {
        delayMs: String(Pw),
        wasmBuild: Uw.wasm,
        clientVersion: Uw.client
      };
      ww instanceof Sw.g && (Fw.status = String(ww.status));
      return RP({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Nw,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Fw,
        error: ww
      })
    }

    function iU(ww, Pw) {
      const Uw = {
        wasmBuild: Pw.wasm,
        clientVersion: Pw.client
      };
      return RP({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Hw.C,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Uw,
        error: ww
      })
    }

    function kU(ww, Pw) {
      const Uw = {
        wasmBuild: Pw.wasm,
        clientVersion: Pw.client
      };
      return RP({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: DP,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Uw,
        error: ww
      })
    }

    function xU(ww, Pw, Uw, Fw) {
      const Dw = {
        wasmBuild: Fw.wasm,
        clientVersion: Fw.client
      };
      return RP({
        kind: "texturePackKeptOut",
        code: (0, ew.c)("wasm", ww, Pw),
        site: uP,
        fatal: !1,
        message: Pw.detail,
        details: Dw,
        error: Uw
      })
    }

    function GU(ww, Pw) {
      const {
        frames: Uw,
        acks: Fw,
        mask: Dw,
        outcome: uw
      } = ww, jw = {
        frames: String(Uw),
        acks: String(Fw),
        mask: String(Dw),
        outcome: null !== uw && void 0 !== uw ? uw : "resynced",
        wasmBuild: Pw.wasm,
        clientVersion: Pw.client
      };
      return RP({
        kind: "recovered",
        code: "rejoined" === uw ? "CORE-eventOverflowRejoin" : "failed" === uw ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: UP,
        fatal: !1,
        message: `the event buffer refused records in ${Uw} frames`,
        details: jw
      })
    }

    function vU(ww, Pw, Uw) {
      return RP({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ww,
        fatal: !1,
        message: `a ${ww} worker was lost`,
        details: {
          reason: Pw,
          wasmBuild: Uw.wasm,
          clientVersion: Uw.client
        }
      })
    }

    function CU(ww, Pw, Uw, Fw) {
      const Dw = {
          reason: ww,
          pageBuild: Fw.build,
          pageAgeMin: String(Math.floor(Fw.ageMs / 6e4)),
          wasmBuild: Uw.wasm,
          clientVersion: Uw.client
        },
        uw = Pw ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return RP({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Hw.C,
        fatal: !1,
        message: uw,
        details: Dw
      })
    }

    function yU(ww, Pw, Uw) {
      const Fw = {
        wasmBuild: Uw.wasm,
        clientVersion: Uw.client
      };
      return RP({
        kind: "recovered",
        code: ww,
        site: Hw.o,
        fatal: !1,
        message: Pw,
        details: Fw
      })
    }

    function RU(ww, Pw) {
      const Uw = {
        lastReason: ww,
        wasmBuild: Pw.wasm,
        clientVersion: Pw.client
      };
      return RP({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Hw.C,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Uw
      })
    }

    function OU(ww, Pw, Uw) {
      return RP({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Hw.l,
        fatal: !1,
        message: `${(0,zw.v)(ww)}: the session shed load`,
        details: {
          cause: ww,
          ...Pw,
          wasmBuild: Uw.wasm,
          clientVersion: Uw.client
        }
      })
    }

    function cU(ww, Pw, Uw, Fw) {
      var Dw, uw;
      return {
        game: ww,
        cause: Pw,
        census: null === Uw ? "none" : JSON.stringify(Uw),
        gpu: null !== (Dw = null === (uw = (0, aw.D)()) || void 0 === uw ? void 0 : uw.renderer) && void 0 !== Dw ? Dw : "",
        browser: (0, Ew.G)(),
        wasmBuild: Fw.wasm,
        clientVersion: Fw.client
      }
    }

    function TU(ww, Pw, Uw, Fw) {
      const Dw = (0, Ew.H)(),
        uw = {
          ...cU(ww, Pw, Uw, Fw),
          renderWarned: String(Dw)
        },
        jw = `first view drew no whole terrain in ${kw.i/1e3} s, ${Pw}${Dw?", render warned":""}`;
      return RP({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: jP,
        fatal: !1,
        message: jw,
        details: uw
      })
    }

    function JU(ww, Pw, Uw, Fw, Dw) {
      const uw = {
          ...cU(ww, Uw.cause, Fw, Dw),
          waitedMs: String(Math.round(Pw.waitedMs)),
          visibleMs: String(Math.round(Pw.visibleMs)),
          drawnMs: String(Math.round(Pw.drawnMs)),
          frames: String(Pw.frames),
          renderPending: String(Uw.renderPending),
          viewWait: null === Uw.wait ? "none" : Uw.wait.slice(0, 6).join(",")
        },
        jw = (0, qw.j)(Pw, Uw);
      return RP({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: jP,
        fatal: !1,
        message: jw,
        details: uw
      })
    }

    function VU(ww, Pw, Uw, Fw) {
      var Dw, uw;
      const jw = {
          game: ww,
          step: Pw.step,
          end: Pw.end,
          matchmaking: String(Uw.matchmaking),
          pack: String(Uw.pack),
          videoAd: Uw.videoAd,
          stepVisibleMs: String(Math.round(Pw.stepVisibleMs)),
          visibleMs: String(Math.round(Pw.visibleMs)),
          stepWaitedMs: String(Math.round(Pw.stepWaitedMs)),
          waitedMs: String(Math.round(Pw.waitedMs)),
          hides: String(Pw.hides),
          seenMs: String(Math.round(Pw.seenMs)),
          rafs: String(Pw.rafs),
          timers: String(Pw.timers),
          timerGapMs: String(Math.round(Pw.timerGapMs)),
          gpu: null !== (Dw = null === (uw = (0, aw.D)()) || void 0 === uw ? void 0 : uw.renderer) && void 0 !== Dw ? Dw : "",
          browser: (0, Ew.G)(),
          wasmBuild: Fw.wasm,
          clientVersion: Fw.client
        },
        pw = (0, Mw.d)(Pw, Uw);
      return RP({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: jP,
        fatal: !1,
        message: pw,
        details: jw
      })
    }

    function rU(ww, Pw, Uw, Fw, Dw) {
      const uw = (0, Ww.i)(),
        jw = (0, Ww.e)(ww, Pw, Uw, Fw, uw),
        pw = {
          gpuModel: uw,
          wasmBuild: Dw.wasm,
          clientVersion: Dw.client
        };
      return RP({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: pP,
        fatal: !1,
        message: jw,
        details: pw
      })
    }
    const IU = "pixel_n_change";

    function XU(ww, Pw, Uw, Fw) {
      const Dw = "CORE-pixelNChange";
      (0, pw.logClientMeasurement)(IU, Fw, {
        ...Uw,
        code: Dw,
        message: Pw
      });
      const uw = {
        ...Uw,
        ...Object.fromEntries(Object.entries(Fw).map((ww => {
          let [Pw, Uw] = ww;
          return [Pw, String(Uw)]
        })))
      };
      return RP({
        kind: "pixelNChange",
        code: Dw,
        site: KP,
        fatal: !1,
        message: Pw,
        details: uw,
        instance: ww,
        toTransport: !1
      })
    }

    function NU(ww, Pw, Uw) {
      return RP({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ww,
        fatal: !1,
        message: `a ${ww} worker did not start`,
        details: {
          waitedMs: String(Math.round(Pw)),
          wasmBuild: Uw.wasm,
          clientVersion: Uw.client
        }
      })
    }

    function bU(ww, Pw, Uw) {
      return RP({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ww,
        fatal: !1,
        message: `the replay's ${ww} failed`,
        details: {
          wasmBuild: Uw.wasm,
          clientVersion: Uw.client
        },
        error: Pw
      })
    }

    function wF(ww, Pw) {
      const Uw = {
          wasmBuild: Pw.wasm,
          clientVersion: Pw.client
        },
        Fw = ww instanceof Error ? ww.message : String(ww);
      return RP({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: LP,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Uw,
        instance: Fw,
        error: ww
      })
    }
    const PF = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function UF(ww) {
      if (0 === ww) return "none";
      const Pw = [60, 600, 3600].find((Pw => ww < Pw));
      return void 0 === Pw ? "ge3600" : `lt${Pw}`
    }

    function FF(ww, Pw) {
      return null === ww ? "unbound" : (0, nw.h)(Pw - ww)
    }
    const DF = ["first", "second", "third"];

    function uF(ww, Pw) {
      var Uw;
      let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [Dw > 0 ? `hidden restore ${null!==(Uw=DF[Dw-1])&&void 0!==Uw?Uw:(0,Zw.e)(String(Dw))}` : "", 0 !== (ww & hw.P.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ww & hw.P.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Zw.e)(UF(ww&hw.P.FRAMES))}`, `up ${(0,Zw.e)(FF(Pw,Fw))}`].filter(Boolean).join(", ")
    }
    const jF = ", reloading on webgpu after a hidden gpu process kill";

    function pF(ww, Pw, Uw) {
      const Fw = "lost" === Pw && void 0 !== Uw ? ` (${Uw})` : "";
      return `the ${ww} ${PF[Pw]}${Fw}`
    }
    const oF = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function LF(ww, Pw, Uw, Fw) {
      var Dw;
      let {
        restoreLost: uw = !1,
        adapterRemembered: jw = !1,
        hiddenKillRetry: pw = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Lw = null === Uw || void 0 === Uw ? void 0 : Uw.message,
        Kw = "pipeline_failed" === Pw ? Pw : Uw instanceof dw.h ? "timeout" : (0, nw.p)("frames_refused" === Pw, "string" === typeof Lw ? Lw : "", "destroyed" === eF(Uw)),
        tw = null === Fw.boundAtMs ? "unbound" : `up${(0,nw.f)(ow-Fw.boundAtMs)}`,
        ew = null === Fw.adapter ? "no adapter" : (0, nw.n)(Fw.adapter),
        Qw = `${!0===Fw.indirectHangs?" ih":""}${!0===Fw.restoresSkipped?" nr":""}${uw?" rl":""}${jw?" ar":""}${pw?" hk":""}`,
        hw = `${Kw} ${(0,dw.l)()?"hidden":"visible"} ${tw}${Qw} ${ew}`;
      if ("webgpu" !== ww || "lost" !== Pw && "frames_refused" !== Pw) return {
        detail: hw,
        count: void 0
      };
      return {
        detail: hw,
        count: {
          errorKind: "render_lost",
          error: new Error(hw),
          code: (0, nw.v)(Kw, null !== (Dw = Fw.boundAtMs) && void 0 !== Dw ? Dw : ow, ow).code,
          fields: {
            renderBackend: Ow.c.webgpu
          }
        }
      }
    }

    function KF(ww, Pw, Uw) {
      const {
        count: Fw
      } = LF("webgpu", ww, Pw, Uw);
      void 0 !== Fw && TP(Fw)
    }
    const tF = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function eF(ww) {
      var Pw;
      return null !== (Pw = ww instanceof Error ? ww.reason : void 0) && void 0 !== Pw ? Pw : ""
    }

    function QF(ww, Pw, Fw) {
      var Dw, uw, jw, pw, ow;
      let {
        from: Kw,
        cause: tw = "lost",
        restoreLost: ew = !1,
        adapterRemembered: Qw = !1,
        error: hw,
        context: gw = oF,
        session: Ww = tF,
        hiddenRestores: aw = 0,
        hiddenKillRetry: Aw = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, lw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: dw,
        count: Hw
      } = LF(ww, tw, hw, gw, {
        restoreLost: ew,
        adapterRemembered: Qw,
        hiddenKillRetry: Aw
      }, lw), qw = {
        reloadFrom: null !== Kw && void 0 !== Kw ? Kw : "",
        losses: String(Pw),
        cause: tw,
        detail: dw,
        vendor: null !== (Dw = null === (uw = gw.adapter) || void 0 === uw ? void 0 : uw.vendor) && void 0 !== Dw ? Dw : "",
        architecture: null !== (jw = null === (pw = gw.adapter) || void 0 === pw ? void 0 : pw.architecture) && void 0 !== jw ? jw : "",
        indirectHangs: String(gw.indirectHangs),
        restoresSkipped: String(gw.restoresSkipped),
        restoreLost: String(ew),
        adapterRemembered: String(Qw),
        lossReason: eF(hw),
        hiddenRestores: String(aw),
        hiddenKillRetry: String(Aw),
        samples: String(Ww.samples),
        sunShadows: String(Ww.sunShadows),
        renderDistance: String(Ww.renderDistance),
        gpuFamily: null !== (ow = (0, Lw.d)()) && void 0 !== ow ? ow : "",
        browser: (0, Ew.G)(),
        siteUsed: sw.siteUsed,
        wasmBuild: Fw.wasm,
        clientVersion: Fw.client
      }, Mw = "webgpu" !== ww && void 0 !== Kw ? function(ww, Pw, Uw, Fw) {
        return `: ${ww}, ${Pw?"restore lost":"not restored"}, up ${(0,Zw.e)(FF(Uw,Fw))}`
      }(Kw, ew, gw.boundAtMs, lw) : "", mw = Aw ? jF : "", fw = `${pF(ww,tw)}${Mw}${mw}`, Bw = RP({
        kind: "recovered",
        code: "CORE-renderLost",
        site: wP,
        fatal: !1,
        message: fw,
        details: qw,
        error: hw,
        countAs: Hw
      });
      return rP("ga", (async () => {
        const {
          logError: Pw
        } = await Promise.resolve().then((() => Uw(5843))), Fw = `${nw.c["webgpu"===ww?"WebGPU":"WebGL2"]}\n Error: ${dw}`;
        Pw("warning", Fw), Pw("error", Fw)
      })), Bw
    }

    function hF(ww, Pw) {
      var Uw, Fw;
      const Dw = null === ww.name ? "TEXTURE-sources" : null === ww.url ? "TEXTURE-nourl" : ww.error instanceof xw.e ? `TEXTURE-${ww.error.status}` : "TEXTURE-network",
        uw = null === ww.name ? "terrain textures could not load" : `terrain texture ${ww.name} could not load`,
        jw = {
          texture: null !== (Uw = ww.name) && void 0 !== Uw ? Uw : "",
          url: null !== (Fw = ww.url) && void 0 !== Fw ? Fw : "",
          wasmBuild: Pw.wasm,
          clientVersion: Pw.client
        };
      return RP({
        kind: "terrainTexture",
        code: Dw,
        site: Hw.z,
        fatal: !1,
        message: uw,
        details: jw,
        error: ww.error
      })
    }
    const EF = {
      previewAnimations: {
        site: PP,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: FP,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function ZF(ww, Pw, Uw, Fw) {
      const {
        site: Dw,
        prefix: uw,
        name: jw
      } = EF[ww], {
        stage: pw,
        error: ow
      } = Uw;
      return RP({
        kind: ww,
        code: "decode" === pw ? null === ow ? `${uw}-decode` : `${uw}-trap` : ow instanceof Sw.g ? `${uw}-${ow.status}` : `${uw}-network`,
        site: Dw,
        fatal: !1,
        message: "decode" === pw ? `${jw} did not decode` : `${jw} could not load`,
        details: {
          url: Pw,
          wasmBuild: Fw.wasm,
          clientVersion: Fw.client
        },
        error: ow
      })
    }
    const gF = "staleBuild";

    function WF(ww, Pw, Uw) {
      const Fw = {
          failedSite: ww.site,
          url: ww.url,
          from: ww.from,
          sameBuild: String(ww.from === Pw),
          reloadMs: String(Math.max(0, Date.now() - ww.at)),
          wasmBuild: Uw.wasm,
          clientVersion: Uw.client
        },
        Dw = `reloaded into a newer build after ${ww.site} failed to load: ${ww.error}`;
      return RP({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: gF,
        fatal: !1,
        message: Dw,
        details: Fw
      })
    }
  },
  41525: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      f: () => uw,
      h: () => jw
    });
    var Fw = Uw(41112);
    const Dw = {
      horizontal: 2,
      vertical: 2
    };

    function uw(ww) {
      return ww()
    }

    function jw(ww, Pw) {
      return null === Pw ? ww : {
        horizontal: Math.min(ww.horizontal, Pw.horizontal),
        vertical: Math.min(ww.vertical, Pw.vertical)
      }
    }
    class pw {
      constructor(ww, Pw, Uw, Fw) {
        let uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ww, this.signals = Pw, this.clock = Uw, this.onCeiling = Fw, this.log = uw, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ww => this.pacing() || this.held ? new Promise(((Pw, Uw) => {
          this.queue.push((() => {
            let Fw;
            try {
              Fw = ww()
            } catch (Dw) {
              Fw = Promise.reject(Dw)
            }
            return Fw.then(Pw, Uw)
          })), this.pump()
        })) : ww(), this.ceiling = ww ? {
          ...Dw
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ww = this.reachableTarget();
        this.setCeiling(null !== ww && ow(Dw, ww) ? null : {
          ...Dw
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ww ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ww) {
        this.target = {
          ...ww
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
          generation: ww
        } = this;
        return Pw => ww !== this.generation ? new Promise((() => {})) : this.pace(Pw)
      }
      check() {
        if (null === this.joinedAt) return;
        const ww = this.clock.now(),
          Pw = ww - this.joinedAt,
          Uw = Pw >= 36e4,
          Fw = Uw ? !this.gcHigh() : this.calm();
        Pw >= 3e4 && this.signals.markBaseline(), ww - this.lastLogAt >= 3e4 && (this.lastLogAt = ww, this.logState(Pw)), !this.loadsReleased && Pw >= 18e4 && Fw && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Pw/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Dw
        } = this, uw = this.reachableTarget(), jw = this.signals.sheds() > this.shedsAtJoin;
        if (jw && null !== Dw && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(Pw/1e3)} s after the join`)), null !== Dw && null !== uw && !jw && Fw && Pw >= 9e4 && ww - this.lastStepAt >= 3e4) {
          var pw;
          const Fw = function(ww, Pw) {
            return ww.horizontal < Pw.horizontal ? {
              horizontal: ww.horizontal + 1,
              vertical: ww.vertical
            } : ww.vertical < Pw.vertical ? {
              horizontal: ww.horizontal,
              vertical: ww.vertical + 1
            } : null
          }(Dw, uw);
          null === Fw ? (this.lastStepAt = ww, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(Pw/1e3)} s after the join`)) : (Uw || (null !== (pw = this.signals.headroomBytes()) && void 0 !== pw ? pw : 1) > 0) && (this.lastStepAt = ww, this.rings++, this.setCeiling(ow(Fw, uw) ? null : Fw), this.log(`ring ${this.rings} up: render distance [${Fw.horizontal}, ${Fw.vertical}] of [${uw.horizontal}, ${uw.vertical}], ${Math.round(Pw/1e3)} s after the join${Uw?" (backstop)":""}`))
        }
        var Lw;
        if (this.loadsReleased && (null === this.ceiling || jw)) return this.log(`done ${Math.round(Pw/1e3)} s after the join: rings ${this.rings}`), null === (Lw = this.stopCheck) || void 0 === Lw || Lw.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ww;
        null === (ww = this.stopCheck) || void 0 === ww || ww.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ww) {
        const Pw = this.signals.gc(),
          Uw = this.signals.headroomBytes(),
          Dw = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ww/1e3)} s: rings ${this.rings}, ceiling ${Dw}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Pw?"-":Pw.full30s}${!0===(null===Pw||void 0===Pw?void 0:Pw.high)?" high":""}, headroom ` + (null === Uw ? "-" : `${Math.round(Uw/Fw.f)} MiB`))
      }
      snapshot() {
        var ww, Pw;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ww = null === (Pw = this.ceiling) || void 0 === Pw ? void 0 : Pw.horizontal) && void 0 !== ww ? ww : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ww = this.signals.gc();
        return null === ww || ww.full30s <= 1 && !ww.high
      }
      gcHigh() {
        var ww;
        return !0 === (null === (ww = this.signals.gc()) || void 0 === ww ? void 0 : ww.high)
      }
      setCeiling(ww) {
        this.ceiling = ww, this.onCeiling(null === ww ? null : {
          ...ww
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ww, Pw, Uw;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ww = this.stopCheck) || void 0 === ww || ww.call(this), this.stopCheck = null, null !== this.ceiling && (Pw = this.ceiling, Uw = Dw, Pw.horizontal === Uw.horizontal && Pw.vertical === Uw.vertical) || this.setCeiling({
          ...Dw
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
        const ww = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ww || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ww = this.clock.now();
            if (this.pressureSince ??= ww, ww - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ww = this.queue.shift();
          if (void 0 === ww) return;
          this.start(ww)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ww;
        null === (ww = this.stopPump) || void 0 === ww || ww.call(this), this.stopPump = null
      }
      start(ww) {
        this.running++;
        const {
          generation: Pw
        } = this;
        let Uw = !1,
          Fw = null;
        const Dw = () => {
          var ww;
          Uw || (Uw = !0, null === (ww = Fw) || void 0 === ww || ww(), Pw === this.generation && (this.running--, this.pump()))
        };
        Fw = this.clock.after(1e4, Dw), ww().finally(Dw)
      }
    }

    function ow(ww, Pw) {
      return Pw.horizontal <= ww.horizontal && Pw.vertical <= ww.vertical
    }
  },
  41449: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      i: () => Dw,
      k: () => jw,
      o: () => ow
    });
    var Fw = Uw(7782);
    const Dw = 3e4,
      uw = 900;

    function jw(ww, Pw) {
      const Uw = null === ww ? 0 : Pw - ww;
      return Uw <= uw ? Uw : 0
    }
    class pw {
      constructor(ww) {
        this.Wt = ww, this.waitedMs = 0, this.lastMs = null
      }
      frame(ww, Pw) {
        return !!Pw || (this.waitedMs += jw(this.lastMs, ww), this.lastMs = ww, !(this.waitedMs < Dw) && (this.Wt(), !0))
      }
    }

    function ow(ww, Pw) {
      return 0 === (ww & Fw._.ChunkRequested) ? "no_chunk_request" : 0 === (ww & Fw._.ChunkStored) ? "chunk_not_stored" : 0 === (ww & Fw._.MeshLanded) ? "not_meshed" : null === Pw ? "no_frame_drawn" : 0 === Pw.terrainParts ? "no_terrain_parts" : Pw.terrainCompiling > 0 ? "terrain_compiling" : Pw.terrainOpaque + Pw.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41442: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      f: () => jw,
      h: () => tw,
      j: () => Kw,
      n: () => Lw
    });
    var Fw = Uw(943),
      Dw = Uw(41449);
    const uw = ["view", "startup", "skipped"];

    function jw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
      return 0 === ww.clientWidth || 0 === ww.clientHeight || 0 === Pw.width || 0 === Pw.height
    }

    function pw(ww) {
      if (null === ww) return "none";
      const [Pw, Uw, Fw, Dw] = ww, uw = [
        ["link", Pw],
        ["terrain", Uw],
        ["held", Fw],
        ["other", Dw]
      ];
      let jw = "none",
        pw = 0;
      for (const [ow, Lw] of uw) Lw > pw && (jw = ow, pw = Lw);
      return jw
    }
    class ow {
      constructor(ww) {
        this.gap = ww, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(ww, Pw) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ww, Pw || this.pageShown(ww))
      }
      pageShown(ww) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ww, this.gap.restart(ww))
      }
      animationFrame(ww, Pw, Uw) {
        !this.open || null === this.visibleFromMs || ww <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Pw ? this.gap.paced() : "skipped" === Pw ? this.undrawn.skipped++ : "none" === Pw && this.undrawn[Uw ? "startup" : "view"]++)
      }
      frame(ww) {
        this.open && (this.drawnMs += (0, Dw.k)(this.lastFrameMs, ww), this.lastFrameMs = ww, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ww, Pw) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === ww) return this.gap.stop(), null;
        const Uw = null === this.visibleFromMs ? null : this.gap.words(!1, Pw);
        return this.gap.stop(), {
          end: ww,
          waitedMs: Math.max(Pw - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Pw - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Uw
        }
      }
    }

    function Lw(ww) {
      return ww < 5e3 ? "brief" : ww < 15e3 ? "short" : ww < 6e4 ? "long" : "very_long"
    }

    function Kw(ww, Pw) {
      var Uw, Fw;
      const Dw = [...null === ww.page ? [] : ww.page.split(" "), ...uw.filter((Pw => ww.undrawn[Pw] > 0)).map((ww => `undrawn:${ww}`)), ...Pw.canvasEmpty ? ["canvas:empty"] : []];
      return tw([
        ["", `first view unshown, ${Pw.cause}, ended ${ww.end}`],
        [", ", 0 === ww.visibleMs ? "visible none" : `visible ${Lw(ww.visibleMs)}`],
        [", ", 0 === ww.frames ? "no frames" : `drew ${Lw(ww.drawnMs)}`], ...Dw.map(((ww, Pw) => [0 === Pw ? ", " : " ", ww])), [", ", `waited ${Lw(ww.waitedMs)}`],
        [", ", Pw.bound ? "bound" : "unbound"], ...Pw.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", Pw.startupLoaded ? "startup in" : "startup out"],
        [", ", Pw.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${pw(Pw.wait)}${(null!==(Uw=null===(Fw=Pw.wait)||void 0===Fw?void 0:Fw[4])&&void 0!==Uw?Uw:0)>0?" gapped":""}`]
      ])
    }

    function tw(ww) {
      let Pw = "";
      for (const [Uw, Dw] of ww) {
        const ww = Pw + Uw + Dw;
        if (ww.length > Fw.ib) break;
        Pw = ww
      }
      return Pw
    }
  },
  41463: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      h: () => gw,
      k: () => Ew,
      m: () => Zw,
      o: () => ew,
      s: () => Qw,
      u: () => Kw,
      w: () => tw,
      z: () => hw
    });
    class Fw extends Error {
      constructor(ww) {
        super(`the join's code did not load: ${ww instanceof Error?ww.message:String(ww)}`, {
          cause: ww
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ww || void 0 === ww ? void 0 : ww.request
      }
    }
    let Dw = null,
      uw = null,
      jw = null;
    const pw = [];
    let ow = null;

    function Lw(ww, Pw) {
      try {
        ww(Pw)
      } catch (Uw) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Uw)
      }
    }

    function Kw() {
      return ow
    }

    function tw(ww) {
      null === ow ? pw.push(ww) : Lw(ww, ow)
    }

    function ew(ww) {
      return Dw ??= Promise.all([Uw.e(137), Uw.e(103), Uw.e(211), Uw.e(110), Uw.e(253), Uw.e(292), Uw.e(135), Uw.e(310), Uw.e(290), Uw.e(130), Uw.e(349), Uw.e(350), Uw.e(114), Uw.e(115), Uw.e(61), Uw.e(128), Uw.e(220), Uw.e(335), Uw.e(166), Uw.e(329), Uw.e(351), Uw.e(84)]).then((() => Uw(46416))).then((Pw => {
        Pw.loadAudio(ww), ow = Pw;
        for (const ww of pw.splice(0)) Lw(ww, Pw);
        return Pw
      })).catch((ww => {
        throw Dw = null, ww
      })), Dw
    }
    async function Qw(ww, Pw) {
      try {
        const Uw = await ew(ww);
        await Uw.loadClientGame(Pw)
      } catch (Uw) {
        throw new Fw(Uw)
      }
    }

    function hw(ww, Pw) {
      uw = {
        running: ww,
        shell: Pw
      }
    }

    function Ew() {
      return jw
    }
    async function Zw(ww) {
      const Pw = uw;
      if ((null === Pw || void 0 === Pw ? void 0 : Pw.running) !== ww) throw new Error("the core's session has ended");
      const Uw = await ew(Pw.shell.audio).catch((ww => {
        throw new Fw(ww)
      }));
      if (null !== jw) return jw;
      if (uw !== Pw || ww.isStopped) throw new Error("the core stopped while the game code loaded");
      if (jw = Uw.startGameHost(ww, Pw.shell), null === jw) throw new Error("the core's shared tables didn't read, so the game can't start");
      return jw
    }

    function gw() {
      null !== jw && (null !== ow ? ow.endGameHost(jw) : jw.closeGame()), jw = null, uw = null
    }
  },
  41472: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => pw,
      d: () => Lw,
      h: () => uw,
      l: () => jw,
      m: () => Dw,
      o: () => Qw,
      p: () => Kw,
      t: () => ow,
      v: () => ew,
      x: () => tw
    });
    var Fw = Uw(2481);
    const Dw = new Uint8Array([12]),
      uw = 2e3,
      jw = 257;

    function pw(ww) {
      const Pw = new Uint8Array(4);
      return new DataView(Pw.buffer).setUint32(0, ww, !0), Pw
    }
    class ow extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Lw extends Error {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ww), this.stage = Pw, this.code = Uw, this.serverText = Fw, this.socketOpened = Dw, this.name = "JoinError"
      }
    }
    class Kw extends Error {
      constructor(ww) {
        super(ww), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class tw extends Error {
      constructor(ww) {
        super((0, Fw.e)(ww), {
          cause: ww
        }), this.name = "TrafficCheckError"
      }
    }
    class ew extends Error {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ww, {
          cause: Uw
        }), this.networkLost = Pw, this.httpStatus = Fw, this.name = "SeatRequestError"
      }
    }
    class Qw extends Error {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ww), this.code = Pw, this.serverText = Uw, this.name = "MatchmakeError"
      }
    }
  },
  41478: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Zw,
      g: () => gw,
      c: () => Ew
    });
    var Fw = Uw(4933),
      Dw = Uw(3464),
      uw = Uw(12439),
      jw = Uw(9423),
      pw = Uw(41487);
    const ow = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Lw = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Kw(ww, Pw) {
      if (ww instanceof jw.g) return {
        at: ow[Pw],
        code: 0
      };
      const Uw = (0, uw.h)(ww),
        Fw = "number" === typeof Uw ? Uw : 0;
      return null !== (0, pw.e)(Fw).name ? {
        at: "refused",
        code: Fw
      } : {
        at: Lw[Pw],
        code: Fw
      }
    }
    var tw = Uw(41472),
      ew = Uw(41494);
    const Qw = "seat reservation expired.",
      hw = "early_leave";

    function Ew(ww) {
      if (ww instanceof jw.g) return "expected";
      if (ww instanceof tw.v) return ww.networkLost ? "expected" : "unrecognised";
      if (ww instanceof tw.d) {
        if ("closed" === ww.stage && (0 === ww.code || (0, Dw.f)(ww.code))) return "expected";
        if ("roomError" === ww.stage && (ww.serverText === Qw || ww.serverText === hw)) return "expected"
      }
      return ww instanceof tw.d || ww instanceof tw.o ? null === (0, pw.e)(ww.code).name ? "unrecognised" : "known" : (0, Fw.h)(ww) ? "expected" : ww instanceof tw.x || ww instanceof ew.d ? "known" : "unrecognised"
    }

    function Zw(ww) {
      return ww instanceof jw.g ? "timedOut" : "expected" !== Ew(ww) || (0, Fw.h)(ww) || ww instanceof tw.d && 1001 === ww.code ? void 0 : "failed"
    }

    function gw(ww) {
      return ww instanceof tw.d && "attach" !== ww.stage ? Kw(ww, "closed" !== ww.stage || ww.socketOpened ? "socket" : "socket_unopened") : ww instanceof tw.v ? {
        at: "seat_lost",
        code: ww.httpStatus
      } : ww instanceof tw.o || ww instanceof jw.g ? Kw(ww, ww instanceof jw.g ? ww.leg : "seat") : void 0
    }
  },
  41498: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => ew,
      h: () => tw
    });
    var Fw = Uw(36);
    const Dw = "wasmJoinWarm",
      uw = 8,
      jw = 64;

    function pw(ww) {
      return "number" === typeof ww && Number.isInteger(ww) && ww >= 0 && ww <= 4294967295
    }

    function ow(ww) {
      if ("object" !== typeof ww || null === ww) return !1;
      const {
        game: Pw,
        codes: Uw
      } = ww;
      return "string" === typeof Pw && "" !== Pw && Array.isArray(Uw) && Uw.every(pw)
    }

    function Lw(ww) {
      const Pw = ww.getItem(Dw);
      return Array.isArray(Pw) ? Pw.filter(ow).slice(0, uw) : []
    }

    function Kw(ww) {
      var Pw;
      const Uw = Lw(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fw.h),
        Dw = null === ww ? Uw[0] : Uw.find((Pw => Pw.game === ww));
      return Uint32Array.from(null !== (Pw = null === Dw || void 0 === Dw ? void 0 : Dw.codes.slice(0, jw)) && void 0 !== Pw ? Pw : [])
    }

    function tw() {
      var ww, Pw;
      return null !== (ww = null === (Pw = Lw(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fw.h)[0]) || void 0 === Pw ? void 0 : Pw.game) && void 0 !== ww ? ww : null
    }

    function ew(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw.h;
      const ow = Array.from(Pw).filter(pw).slice(0, jw);
      if ("" === ww || 0 === ow.length) return;
      const Kw = Lw(Uw).filter((Pw => Pw.game !== ww));
      Uw.setItem(Dw, [{
        game: ww,
        codes: ow
      }, ...Kw].slice(0, uw))
    }
  },
  41516: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Lw,
      g: () => Kw,
      j: () => hw,
      n: () => ew
    });
    var Fw = Uw(3395),
      Dw = Uw(7773),
      uw = Uw(41525),
      jw = Uw(41530),
      pw = Uw(41536),
      ow = Uw(41119);
    const Lw = 395,
      Kw = 2147483648,
      tw = new Uint8Array(0);
    class ew extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Qw extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class hw {
      constructor(ww, Pw, Uw) {
        var Fw, Dw, pw, ow, Lw;
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ww, this.onFailure = Uw, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Qt = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const tw = null !== (Fw = Kw.pace) && void 0 !== Fw ? Fw : uw.f,
          ew = null !== (Dw = Kw.fetchFile) && void 0 !== Dw ? Dw : ww => (0, jw.i)(ww);
        this.fetchFile = ww => tw((() => ew(ww))), this.build = (ww, Uw) => tw((() => Pw(ww, Uw))), this.onWritten = null !== (pw = Kw.onWritten) && void 0 !== pw ? pw : null, this.onTaken = null !== (ow = Kw.onTaken) && void 0 !== ow ? ow : null, this.onPackFileFailed = null !== (Lw = Kw.onPackFileFailed) && void 0 !== Lw ? Lw : null, this.startupLeft = new Set(ww.startup);
        for (const uw of ww.startup) this.request(uw)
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
      drawnUrl(ww) {
        return this.drawn.get(ww)
      }
      request(ww) {
        const Pw = this.pending.get(ww);
        if (!0 === (null === Pw || void 0 === Pw ? void 0 : Pw.ask)) return;
        const Uw = this.zt(ww, !0);
        Uw.recheck = void 0 !== Pw;
        const Fw = this.drawn.get(ww);
        if (void 0 !== Fw) return Uw.held = !0, Uw.recheck = !0, void this.fetch(ww, Uw, Fw);
        this.fetchWanted(ww, Uw)
      }
      async refresh() {
        const ww = ++this.refreshes,
          Pw = new Set;
        for (const uw of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ww of uw) 0 === (ww & jw.f) && Pw.add(ww);
        const Uw = [...Pw];
        let Fw;
        try {
          Fw = await Promise.all(Uw.map((ww => this.wanted(ww))))
        } catch {
          return null
        }
        if (ww !== this.refreshes) return null;
        const Dw = {
          resent: 0,
          refetched: 0,
          delivered: Uw.filter((ww => this.drawn.has(ww))).length
        };
        return Uw.forEach(((ww, Pw) => {
          const {
            url: Uw,
            inPlaceOf: uw
          } = Fw[Pw], jw = this.pending.get(ww);
          if (void 0 !== jw) {
            if (jw.held || void 0 === jw.url) return void(jw.recheck = !0);
            if (jw.url === Uw) return;
            Dw.refetched++;
            const Pw = this.zt(ww, jw.ask);
            return Pw.recheck = jw.recheck, void this.fetch(ww, Pw, Uw, uw)
          }
          const pw = this.written.get(ww);
          void 0 === pw ? this.drawn.get(ww) !== (null !== Uw && void 0 !== Uw ? Uw : void 0) && (Dw.resent++, this.fetch(ww, this.zt(ww, !1), Uw, uw)) : pw.url !== (null !== Uw && void 0 !== Uw ? Uw : "") && (pw.attempt.recheck = !0)
        })), Dw
      }
      taken(ww, Pw) {
        const Uw = new Set,
          Fw = new Set;
        for (const Dw of Array.from(Pw)) 0 === (Dw & Kw) ? Uw.add(Dw) : Fw.add((Dw & ~Kw) >>> 0);
        for (const [Dw, uw] of this.written) uw.seq > ww || (this.written.delete(Dw), Uw.has(uw.seq) ? this.refusedFile(Dw, uw) : this.takenFile(Dw, uw, !uw.empty && !Fw.has(uw.seq)))
      }
      takenFile(ww, Pw, Uw) {
        const {
          attempt: Fw
        } = Pw;
        if (Uw) {
          var Dw;
          this.drawn.set(ww, Pw.url), this.undrawn.delete(ww), void 0 !== Fw.inPlaceOf ? this.refusedPack.set(ww, Fw.inPlaceOf) : Fw.held || this.refusedPack.delete(ww), null === (Dw = this.onTaken) || void 0 === Dw || Dw.call(this, ww, !0);
          const Uw = this.pending.get(ww);
          if (!0 === (null === Uw || void 0 === Uw ? void 0 : Uw.held) && Uw.url !== Pw.url) {
            const Uw = this.zt(ww, !0);
            Uw.held = !0, Uw.recheck = !0, this.fetch(ww, Uw, Pw.url)
          }
        } else {
          var uw;
          this.drawn.has(ww) || this.undrawn.add(ww), null === (uw = this.onTaken) || void 0 === uw || uw.call(this, ww, !1)
        }
        Fw.recheck && this.resendIfChanged(ww)
      }
      refusedFile(ww, Pw) {
        var Uw, Fw;
        if (null === (Uw = this.onTaken) || void 0 === Uw || Uw.call(this, ww, !1), this.refusedPack.set(ww, Pw.url), this.pending.has(ww)) return void(null === (Fw = this.onPackFileFailed) || void 0 === Fw || Fw.call(this, ww, Ew(Pw.url)));
        const Dw = this.zt(ww, Pw.attempt.ask);
        Dw.recheck = Pw.attempt.recheck, this.afterRefusal(ww, Dw, Pw.url)
      }
      async afterRefusal(ww, Pw, Uw) {
        var Fw;
        let Dw;
        try {
          Dw = await this.wanted(ww)
        } catch (uw) {
          return void(this.pending.get(ww) === Pw && this.giveUp(ww, Pw, Uw, uw))
        }
        this.pending.get(ww) === Pw && (Dw.inPlaceOf !== Uw ? Pw.ask || (null !== (Fw = Dw.url) && void 0 !== Fw ? Fw : void 0) !== this.drawn.get(ww) ? this.fetch(ww, Pw, Dw.url, Dw.inPlaceOf) : this.pending.delete(ww) : this.fallBack(ww, Pw, Uw, Ew(Uw)))
      }
      zt(ww, Pw) {
        const Uw = {
          url: void 0,
          ask: Pw,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ww, Uw);
        for (let Fw = this.ready.length - 1; Fw >= 0; Fw--) this.ready[Fw].file === ww && this.ready.splice(Fw, 1);
        return Uw
      }
      async wanted(ww) {
        const Pw = await this.files.url(ww);
        return null !== Pw && this.refusedPack.get(ww) === Pw ? {
          url: await this.files.shippedUrl(ww),
          inPlaceOf: Pw
        } : {
          url: Pw,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ww, Pw) {
        const Uw = this.files.url(ww);
        Uw instanceof Promise ? Uw.then((Uw => {
          this.fetchFound(ww, Pw, Uw)
        }), (Uw => {
          this.pending.get(ww) === Pw && this.giveUp(ww, Pw, "", Uw)
        })) : this.fetchFound(ww, Pw, Uw)
      }
      fetchFound(ww, Pw, Uw) {
        null !== Uw && this.refusedPack.get(ww) === Uw ? Promise.resolve(this.files.shippedUrl(ww)).then((Fw => {
          this.fetch(ww, Pw, Fw, Uw)
        }), (Fw => {
          this.pending.get(ww) === Pw && this.giveUp(ww, Pw, Uw, Fw)
        })) : this.fetch(ww, Pw, Uw)
      }
      fetch(ww, Pw, Uw, Fw) {
        this.pending.get(ww) === Pw && (Pw.url = Uw, Pw.inPlaceOf = Fw, null !== Uw ? this.load(ww, Pw, Uw) : this.buildFile(ww, Pw, "", tw))
      }
      load(ww, Pw, Uw) {
        const Fw = this.Qt.get(ww);
        (null === Fw || void 0 === Fw ? void 0 : Fw.url) !== Uw ? this.fetchFile(Uw).then((Fw => {
          var Dw, uw;
          this.pending.get(ww) === Pw && (this.keptTotal += Fw.byteLength - (null !== (Dw = null === (uw = this.Qt.get(ww)) || void 0 === uw ? void 0 : uw.glb.byteLength) && void 0 !== Dw ? Dw : 0), this.Qt.set(ww, {
            url: Uw,
            glb: Fw
          }), this.buildFile(ww, Pw, Uw, Fw))
        }), (Fw => {
          this.pending.get(ww) === Pw && this.fallBack(ww, Pw, Uw, Fw)
        })) : this.buildFile(ww, Pw, Uw, Fw.glb)
      }
      buildFile(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const uw = Fw.byteLength > 0 && (0, jw.j)(Uw) ? (ww | jw.b) >>> 0 : ww;
        this.queueRecord(ww, Pw, Uw, Fw, this.build(uw, Fw), Dw)
      }
      queueRecord(ww, Pw, Uw, Fw, uw, jw) {
        uw.then((uw => {
          if (this.pending.get(ww) !== Pw) return;
          if (Dw.q + (0, Dw.we)(uw.byteLength) > Dw.Gc) return void this.ringRefused(ww, Pw, Uw, new ew(`${Zw(Uw)}'s record is ${uw.byteLength-pw.d} bytes, past the cmd ring's ${Dw.Gc}`), jw);
          const ow = {
            file: ww,
            url: Uw,
            payload: uw,
            glb: Fw,
            attempt: Pw
          };
          jw ? this.ready.unshift(ow) : this.ready.push(ow)
        }))
      }
      async fallBack(ww, Pw, Uw, Fw) {
        var Dw;
        let uw = null,
          jw = Fw;
        try {
          uw = await this.files.shippedUrl(ww)
        } catch (pw) {
          jw = pw
        }
        this.pending.get(ww) === Pw && (null !== uw && uw !== Uw ? (null === (Dw = this.onPackFileFailed) || void 0 === Dw || Dw.call(this, ww, Fw), Pw.ask || this.drawn.get(ww) !== uw ? (Pw.url = uw, Pw.inPlaceOf = Uw, this.load(ww, Pw, uw)) : this.pending.delete(ww)) : this.giveUp(ww, Pw, Uw, jw))
      }
      ringRefused(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, jw.j)(Uw) ? this.fallBack(ww, Pw, Uw, Fw): this.giveUp(ww, Pw, Uw, Fw, Dw)
      }
      giveUp(ww, Pw, Uw, Dw) {
        let uw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ww,
          url: Zw(Uw),
          error: Dw,
          startup: this.startupLeft.has(ww)
        }), Pw.ask || !this.drawn.has(ww) ? (0, Fw.K)(Dw) ? this.queueRecord(ww, Pw, Uw, tw, Promise.resolve((0, pw.m)(ww, (0, ow.j)(Dw))), uw) : this.buildFile(ww, Pw, Uw, tw, uw) : this.pending.delete(ww)
      }
      async resendIfChanged(ww) {
        var Pw;
        if (0 !== (ww & jw.f)) return;
        let Uw;
        try {
          Uw = await this.wanted(ww)
        } catch {
          return
        }(null !== (Pw = Uw.url) && void 0 !== Pw ? Pw : void 0) === this.drawn.get(ww) || this.pending.has(ww) || this.written.has(ww) || this.fetch(ww, this.zt(ww, !1), Uw.url, Uw.inPlaceOf)
      }
      drain(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ww) return;
        let Uw = 0,
          Fw = 0;
        for (; Fw < this.ready.length && Uw < 262144;) {
          const jw = this.ready[Fw];
          if (this.written.has(jw.file)) {
            Fw++;
            continue
          }
          const ow = this.nextSeq;
          new DataView(jw.payload.buffer, jw.payload.byteOffset, jw.payload.byteLength).setUint32(pw.h, ow, !0);
          const tw = jw.attempt.held && jw.glb.byteLength > 0 && this.drawn.get(jw.file) === jw.url;
          if (ww(Lw, tw ? 1 : 0, jw.payload)) {
            if (this.nextSeq = ow >= Kw - 1 ? 1 : ow + 1, this.ready.splice(Fw, 1), Uw += jw.payload.byteLength, this.pending.delete(jw.file), this.startupLeft.delete(jw.file), this.written.set(jw.file, {
                seq: ow,
                url: jw.url,
                empty: 0 === jw.glb.byteLength,
                attempt: jw.attempt
              }), jw.glb.byteLength > 0) try {
              var Dw;
              null === (Dw = this.onWritten) || void 0 === Dw || Dw.call(this, jw.file, jw.glb)
            } catch (uw) {
              console.warn("ModelFeed: reading the file's images failed", uw)
            }
          } else {
            if (null === Pw || 0 === jw.glb.byteLength || Pw(jw.payload.byteLength)) return;
            this.ready.splice(Fw, 1);
            const ww = new ew(`${Zw(jw.url)}'s record is ${jw.payload.byteLength-pw.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(jw.file, jw.attempt, jw.url, ww, !0)
          }
        }
      }
    }

    function Ew(ww) {
      return new Qw(`presentation refused ${Zw(ww)}`)
    }

    function Zw(ww) {
      return ww.startsWith("data:") ? `${ww.slice(0,Math.min(Math.max(ww.indexOf(","),5),64))},...` : ww
    }
  },
  41530: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      f: () => uw,
      i: () => Kw,
      j: () => pw,
      l: () => Lw,
      m: () => ow
    });
    var Fw = Uw(3395),
      Dw = Uw(6114);
    const uw = 2147483648,
      jw = 1073741824;

    function pw(ww) {
      return ww.startsWith("data:")
    }

    function ow(ww) {
      let {
        onTableFailed: Pw,
        packUrl: Uw
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Fw = Lw();
      Fw.catch((ww => {
        null === Pw || void 0 === Pw || Pw(ww)
      }));
      const Dw = async Pw => (await Fw).fileUrl((Pw & ~uw) >>> 0, ww);
      return {
        startup: [],
        url: async ww => {
          if (Uw && 0 === (ww & uw)) {
            const Pw = await Fw,
              Dw = Pw.filePackName(ww),
              uw = null === Dw || "lifeform" === Pw.fileSource(ww) ? null : Uw(Dw);
            if (null !== uw) return uw
          }
          return Dw(ww)
        },
        shippedUrl: Dw
      }
    }

    function Lw() {
      return Uw.e(61).then((() => Uw(46434)))
    }
    async function Kw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ww.startsWith("data:") ? (0, Dw.d)(ww.slice(ww.indexOf(",") + 1), Pw) : (0, Fw.z)(ww, {
        spare: Pw
      })
    }
  },
  41536: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow,
      h: () => Lw,
      l: () => hw,
      m: () => ew,
      q: () => tw,
      t: () => Qw
    });
    const Fw = 826427981,
      Dw = 1,
      uw = 2,
      jw = 44,
      pw = 58,
      ow = 8,
      Lw = 4;

    function Kw(ww, Pw, Uw) {
      const Dw = (new TextEncoder).encode(Uw),
        uw = ow + 4 * (Pw.length + 2),
        jw = new Uint8Array(uw + (Dw.byteLength + 3 & -4)),
        pw = new DataView(jw.buffer);
      return pw.setUint32(0, ww, !0), pw.setUint32(ow, Fw, !0), Pw.forEach(((ww, Pw) => {
        pw.setUint32(ow + 4 * (Pw + 1), ww, !0)
      })), pw.setUint32(uw - 4, Dw.byteLength, !0), jw.set(Dw, uw), jw
    }

    function tw(ww, Pw) {
      return Kw(ww, [uw], Pw)
    }

    function ew(ww, Pw) {
      return Kw(ww, [Dw, pw], Pw)
    }

    function Qw(ww, Pw) {
      return Kw(ww, [Dw, jw], Pw)
    }

    function hw(ww) {
      const Pw = ow;
      if (ww.byteLength < Pw + 12) return !1;
      const Uw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
      return Uw.getUint32(Pw, !0) === Fw && Uw.getUint32(Pw + 4, !0) === Dw && Uw.getUint32(Pw + 8, !0) === jw
    }
  },
  41311: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      h: () => Kw,
      l: () => jw,
      n: () => ow
    });
    var Fw = Uw(41119);
    class Dw extends Error {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ww}: the module trapped${Uw?" in an earlier call":""}: ${String(Pw)}`, {
          cause: Pw
        }), this.site = ww, this.trap = Pw, this.earlier = Uw, this.name = "ModuleTrapError", Pw instanceof Error && void 0 !== Pw.stack && (this.stack = `${this.name}: ${this.message}\n${Pw.stack}`)
      }
    }
    const uw = new WeakMap;

    function jw(ww) {
      return uw.has(ww)
    }

    function pw(ww, Pw) {
      uw.has(ww) || uw.set(ww, Pw)
    }

    function ow(ww, Pw) {
      return !!(0, Fw.i)(Pw) && (pw(ww, Pw), !0)
    }
    const Lw = [
      ["error", ww => ww.error],
      ["unhandledrejection", ww => ww.reason]
    ];

    function Kw(ww, Pw, Uw) {
      let jw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return uw.has(ww) ? Promise.reject(new Dw(Pw, uw.get(ww), !0)) : new Promise(((uw, ow) => {
        const Kw = Uw => {
            pw(ww, Uw), Qw(), ow(new Dw(Pw, Uw))
          },
          tw = ww => {
            ww instanceof WebAssembly.RuntimeError ? Kw(ww) : (Qw(), ow(ww))
          },
          ew = Lw.map((ww => {
            let [Pw, Uw] = ww;
            return [Pw, ww => {
              const Pw = Uw(ww);
              (0, Fw.i)(Pw) && Kw(Pw)
            }]
          })),
          Qw = () => {
            for (const [ww, Pw] of ew) null === jw || void 0 === jw || jw.removeEventListener(ww, Pw)
          };
        for (const [ww, Pw] of ew) null === jw || void 0 === jw || jw.addEventListener(ww, Pw);
        let hw;
        try {
          hw = Uw()
        } catch (Ew) {
          return void tw(Ew)
        }
        hw.then((ww => {
          Qw(), uw(ww)
        }), tw)
      }))
    }
  },
  41400: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => aw,
      G: () => Ow,
      H: () => Iw,
      J: () => rw,
      K: () => Xw,
      M: () => Yw,
      c: () => fw,
      e: () => Bw,
      g: () => Tw,
      i: () => Cw,
      j: () => Gw,
      k: () => xw,
      n: () => vw,
      q: () => iw,
      s: () => Sw,
      v: () => Aw,
      y: () => sw
    });
    var Fw = Uw(7782),
      Dw = Uw(41402),
      uw = Uw(38195);
    const jw = 1,
      pw = 18,
      ow = 19,
      Lw = 20,
      Kw = 21,
      tw = 22,
      ew = 25,
      Qw = 23,
      hw = 24,
      Ew = {
        [jw]: "link",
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
        [pw]: "retry linked",
        [ow]: "fallback linked",
        [Lw]: "fallback failed",
        [Kw]: "link stalled",
        [tw]: "link left pending",
        [Qw]: "moved to general",
        [hw]: "moved to unlit",
        [ew]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Zw(ww, Pw, Uw) {
      return ww === pw ? "program retry" : ww === jw ? "program link" : ww === Kw ? "program link stall" : ww === tw ? "program link pending" : ww === ew ? "program preview link pending" : ww === ow || ww === Lw || ww === Qw || ww === hw ? `program ${Pw} ${Uw}` : "program"
    }
    const gw = 6,
      Ww = 7,
      nw = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [gw]: "meshes pack retry recovered",
        [Ww]: "meshes pack retry failed"
      };

    function sw(ww, Pw) {
      return ww !== Fw.o.RenderInternal ? null : Pw === gw ? "recovered" : Pw === Ww ? "failed" : null
    }

    function aw(ww, Pw) {
      return void 0 !== ww && null !== Pw && ww.includes("model code") ? `${Pw} pack: ${ww}` : ww
    }

    function Aw(ww) {
      return "recovered" === ww ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const lw = {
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
      dw = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Hw = 14,
      qw = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      Mw = {
        11: "none read after view",
        12: "some read after view"
      },
      mw = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Mw,
        ...qw,
        [Hw]: "underwater twins tripped"
      },
      fw = 16,
      Bw = 17,
      zw = 5;

    function Yw(ww, Pw, Uw) {
      return ww === Fw.o.RenderSerialLinks && (Pw & (1 << zw) - 1) === Uw ? Pw >>> zw : null
    }

    function Sw(ww, Pw) {
      return ww === Fw.o.RenderSerialLinks && Pw === Hw
    }

    function iw(ww, Pw) {
      return ww === Fw.o.RenderSerialLinks && (void 0 !== qw[Pw] || null !== Yw(ww, Pw, fw) || null !== Yw(ww, Pw, Bw))
    }
    const kw = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function xw(ww, Pw) {
      return ww === Fw.o.RenderSerialLinks && void 0 !== Mw[Pw]
    }

    function Gw(ww, Pw) {
      return ww === Fw.o.RenderInternal && (Pw >>> 8 & 255) === tw
    }

    function vw(ww, Pw) {
      return ww === Fw.o.RenderInternal && (Pw >>> 8 & 255) === ew
    }

    function Cw(ww, Pw) {
      return ww === Fw.o.RenderSerialLinks && void 0 !== kw[15 & Pw]
    }
    const yw = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Rw(ww, Pw) {
      var Uw;
      return null !== (Uw = ww[Pw]) && void 0 !== Uw ? Uw : (0, uw.e)(Pw)
    }

    function Ow() {
      return (0, uw.e)((0, Dw.c)())
    }

    function Tw(ww, Pw) {
      switch (ww) {
        case Fw.o.RenderSceneRowNotDrawn:
          return {
            words: ` ${Rw(lw,Pw)}`, instance: String(Pw), group: String(ww)
          };
        case Fw.o.RenderChunkMeshNotDrawn: {
          const Uw = 0 === (128 & Pw) ? "" : " shortage",
            Fw = Pw >>> 8;
          return {
            words: ` ${Rw(dw,127&Pw)}${Uw}${0===Fw?"":` kind ${(0,uw.e)(Fw)}`}`,
            instance: String(Pw),
            group: String(ww)
          }
        }
        case Fw.o.RenderInternal: {
          const Uw = Rw(nw, 255 & Pw),
            Fw = Pw >>> 8 & 255;
          if (0 === Fw) {
            const Fw = sw(ww, Pw);
            return null !== Fw ? {
              words: ` ${Uw}`,
              instance: String(Pw),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: Fw
              }
            } : {
              words: ` ${Uw}`,
              instance: String(Pw),
              group: String(ww)
            }
          }
          const Dw = Rw(Ew, Fw),
            jw = Pw >>> 16;
          return {
            words: ` ${Uw} ${Dw} program ${(0,uw.e)(jw)}`,
            instance: `${Uw} ${Dw} ${jw}`,
            group: Zw(Fw, Dw, Uw),
            gpuDetails: {
              programFailure: Dw,
              program: String(jw)
            }
          }
        }
        case Fw.o.RenderSerialLinks: {
          if (Cw(ww, Pw)) {
            const ww = function(ww) {
              const Pw = (Pw, Uw) => (0, uw.e)(ww >>> Pw & (1 << Uw) - 1),
                Uw = ww >>> 30 & 1 ? " restored" : "";
              return `link census ${kw[15&ww]} linked ${Pw(22,8)} failed ${Pw(4,6)} retried ${Pw(10,6)} fallback ${Pw(16,6)}${Uw}`
            }(Pw);
            return {
              words: ` ${ww}`,
              instance: String(15 & Pw),
              group: "link census",
              gpuDetails: {
                linkCensus: ww
              }
            }
          }
          const Uw = Yw(ww, Pw, fw),
            Fw = Yw(ww, Pw, Bw),
            Dw = null !== Uw ? `underwater twins ready ${Uw} ms after view` : null !== Fw ? `underwater twins slowest step ${Fw} ms` : Rw(mw, Pw);
          return {
            words: ` ${Dw}`,
            instance: String(Pw),
            group: String(ww),
            gpuDetails: {
              serialLinks: Dw
            }
          }
        }
        case Fw.o.RenderGlErrorAfterRestore: {
          const Uw = Rw(yw, 65535 & Pw),
            Fw = Pw >>> 16,
            Dw = 65535 !== Fw;
          return {
            words: ` ${Uw}${Dw?` program ${(0,uw.e)(Fw)}`:""}`,
            instance: String(Pw),
            group: String(ww),
            gpuDetails: Dw ? {
              glError: Uw,
              program: String(Fw)
            } : {
              glError: Uw
            }
          }
        }
        default:
          return null
      }
    }
    const Jw = 2,
      Vw = new Map;

    function rw(ww) {
      let {
        group: Pw,
        instance: Uw
      } = ww, Fw = Vw.get(Pw);
      return void 0 === Fw && (Fw = [], Vw.set(Pw, Fw)), !Fw.includes(Uw) && (Fw.length >= Jw || (Fw.push(Uw), !1))
    }

    function Iw() {
      return Vw.size > 0
    }

    function Xw() {
      Vw.clear()
    }
  },
  41494: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => qw,
      h: () => Sw
    });
    var Fw = Uw(5708),
      Dw = Uw(5715),
      uw = Uw(2506),
      jw = Uw(25),
      pw = Uw(6656),
      ow = Uw(5872),
      Lw = Uw(997),
      Kw = Uw(36);
    Uw(5692);
    const tw = {
        adreno_6: 1,
        adreno_7: .1
      },
      ew = "lowFullModelDraw";

    function Qw() {
      const ww = (0, Lw.s)(),
        Pw = null === ww ? void 0 : tw[ww];
      return void 0 !== Pw && function() {
        const ww = Kw.h.getItem(ew);
        if ("number" === typeof ww && ww >= 0 && ww < 1) return ww;
        const Pw = Math.random();
        return Kw.h.setItem(ew, Pw), Pw
      }() >= Pw
    }
    var hw = Uw(7782),
      Ew = Uw(41498),
      Zw = Uw(41505),
      gw = Uw(9654);

    function Ww(ww, Pw) {
      const Uw = Zw.q[Pw.policy];
      if (void 0 !== Pw.builtIn) return ww.setShaderPackPreset((0, Fw.h)(Pw.builtIn, Pw.plantless), Uw);
      const Dw = (0, gw.b)(Pw.variants);
      return ww.setShaderPack(Dw.variantFlags, Dw.hooks, Dw.moduleCodes, (0, Zw.H)(Pw.layers), Uw, Pw.keepCircleShadows)
    }
    var nw = Uw(41510);
    const sw = 0,
      aw = 1,
      Aw = 2,
      lw = 3,
      dw = 4,
      Hw = "shaderPack:failedToCompile";
    class qw extends Error {
      constructor(ww) {
        super(`the shader pack can't run in this game: ${ww}`), this.messageKey = ww, this.name = "ShaderPackJoinError"
      }
    }
    let Mw = !1;
    const mw = "strict";

    function fw(ww) {
      var Pw;
      return null !== (Pw = ww.harnessPolicy) && void 0 !== Pw ? Pw : mw
    }
    class Bw {
      constructor(ww) {
        this.deps = ww, this.pagePack = void 0, this.loaded = null, this.policy = mw, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ww.load().catch((Pw => (ww.warn("the shader pack could not load: the game draws without it", Pw), {
          status: "none"
        }))).then((async ww => (this.loaded = ww, "active" === ww.status && (this.handOverToPreviews(ww.pack, fw(ww)), this.policy = await this.homePolicy(ww), this.handOver()), ww)))
      }
      async join(ww) {
        this.leave();
        const Pw = this.game,
          [Uw, uw] = await Promise.all([this.pagePack, this.policyOf(ww)]);
        if (Pw !== this.game || "none" === Uw.status || Mw) return null;
        const jw = "active" === Uw.status ? (0, Fw.w)(Uw.pack, uw) : (0, Dw.q)(Uw.variants, uw);
        if (jw && "active" === Uw.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (jw) {
          const ww = this.cantRun(Uw, uw);
          if (null !== ww) return ww
        } else if ("blocked" === Uw.status || null === this.deps.core) return null;
        return this.policy = uw, this.handOver(), jw && this.refused ? Hw : (this.joined = !0, this.offInThisGame = !jw, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ww = await this.pagePack;
        if ("active" !== ww.status || Mw) return;
        const Pw = fw(ww);
        Pw !== this.policy && (this.policy = Pw, this.handOver())
      }
      async replay(ww) {
        var Pw;
        const Uw = this.join(ww);
        this.replayGame = this.game;
        const Fw = await Uw;
        null === Fw ? (await (null === (Pw = this.deps.looks) || void 0 === Pw ? void 0 : Pw.ensure(this.joinedGlLook()).catch((ww => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", ww)
        }))), this.playable()) : this.deps.failInGame(Fw, !1)
      }
      cantRun(ww, Pw) {
        const {
          core: Uw,
          noWebGpu: Fw
        } = this.deps;
        if ("blocked" === ww.status) {
          return "shaderPack:failedUnchecked" === ww.messageKey && null === Uw && Fw.noAdapter ? Fw.messageKey : ww.messageKey
        }
        return this.refused || this.failedPolicies.has(Pw) ? Hw : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !Mw
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const ww = this.codeInJoinedGame();
        return null === ww ? null : (0, nw.c)(ww, this.policy)
      }
      implInJoinedGame() {
        const ww = this.codeInJoinedGame();
        return null === ww ? null : (0, nw.b)(ww)
      }
      codeInJoinedGame() {
        var ww;
        return this.runsInJoinedGame() && "active" === (null === (ww = this.loaded) || void 0 === ww ? void 0 : ww.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Hw);
          else {
            null !== this.couldntRun ? this.notify(pw.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ww, Pw] of this.fallbackPolicies) Pw.has(this.policy) && this.notifyFallback(ww)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ww) {
        for (const {
            code: Pw,
            detail: Uw
          }
          of ww) {
          if (Pw !== hw.o.RenderShaderPackNotRun) continue;
          const ww = 255 & Uw;
          if (null === this.deps.looks || ww === lw) switch (ww) {
            case sw:
              this.refused = !0, this.failed();
              break;
            case aw:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Aw:
            case dw: {
              const Pw = ww === dw ? "sky" : "model";
              let Uw = this.fallbackPolicies.get(Pw);
              Uw || (Uw = new Set, this.fallbackPolicies.set(Pw, Uw)), Uw.add(this.policy), this.playing && this.notifyFallback(Pw);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (Mw) return;
        Mw = !0, this.deps.droppedToClassic();
        const {
          looks: ww,
          core: Pw,
          previews: Uw
        } = this.deps, Fw = () => {
          for (const ww of [Pw, Uw]) null !== ww && ww.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === ww) return void Fw();
        (async () => {
          for (let Uw = 1;; Uw++) try {
            return void await ww.ensure("classic")
          } catch (Pw) {
            if (3 === Uw) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", Pw);
            await (0, uw.d)(2e3)
          }
        })().finally(Fw)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(Hw) : this.failedWhileJoining = !0)
      }
      fail(ww) {
        const Pw = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ww, Pw)
      }
      notifyFallback(ww) {
        this.notified.has(ww) || (this.notified.add(ww), this.notify(pw.g[ww].notice))
      }
      notify(ww, Pw) {
        const Uw = this.game;
        this.deps.notify(ww, (() => Uw === this.game && this.joined), Pw)
      }
      handOver() {
        var ww;
        const {
          core: Pw
        } = this.deps;
        null !== Pw && "active" === (null === (ww = this.loaded) || void 0 === ww ? void 0 : ww.status) && (Ww(Pw, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ww, Pw) {
        const {
          previews: Uw
        } = this.deps;
        null !== Uw && Ww(Uw, {
          ...ww,
          policy: Pw
        })
      }
      homePolicy(ww) {
        const Pw = this.deps.likelyGame();
        return null !== ww.harnessPolicy || null === Pw ? Promise.resolve(fw(ww)) : this.policyOf(Pw)
      }
      policyOf(ww) {
        return this.deps.policyOf(ww).catch((ww => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ww), mw)))
      }
    }
    const zw = "wasmShaderPackNotice";
    let Yw = !1;

    function Sw(ww, Pw, Dw, uw) {
      let Lw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      return Promise.resolve().then((() => Uw(5758))).then((Pw => {
        let {
          noteShaderPackPresetRenderer: Uw
        } = Pw;
        Uw((() => Promise.resolve(null !== ww)))
      })).catch((ww => {
        uw("the shader pack preset test could not load", ww)
      })), Yw || (Yw = !0, jw.l.subscribe(zw, (ww => {
        let {
          translationKey: Pw,
          stillCurrent: Uw,
          reasonKey: Fw
        } = ww;
        Uw() && jw.l.Kt("chat", (0, pw.i)(Pw, Fw))
      }))), new Bw({
        load: () => async function(ww, Pw) {
          const {
            shaderPackPage: Dw,
            harnessShaderPackMode: uw
          } = await Promise.resolve().then((() => Uw(5685))), jw = await Dw.load();
          if ("active" !== jw.status) return jw;
          const {
            pack: pw
          } = jw;
          if (void 0 !== pw.builtIn) {
            if (null !== ww) {
              if (Mw) return {
                status: "none"
              };
              try {
                await ww.ensure("low")
              } catch (Lw) {
                return Pw("WebGL2's built-in Low look did not load: the page draws the default's", Lw), {
                  status: "none"
                }
              }
            }
            const Uw = (0, Fw.r)(pw.builtIn) && Qw();
            return {
              status: "active",
              pack: {
                builtIn: pw.builtIn,
                plantless: Uw
              },
              harnessPolicy: uw()
            }
          }
          const {
            shaderPackTextures: ow
          } = await Promise.resolve().then((() => Uw(5770)));
          return {
            status: "active",
            pack: {
              variants: pw.variants,
              layers: ow().layers,
              keepCircleShadows: pw.keepCircleShadows
            },
            harnessPolicy: uw()
          }
        }(Lw, uw),
        policyOf: iw,
        likelyGame: Ew.h,
        core: ww,
        previews: Pw,
        noWebGpu: Dw,
        notify: (ww, Pw, Uw) => {
          const Fw = {
            translationKey: ww,
            stillCurrent: Pw,
            reasonKey: Uw
          };
          jw.l.Kt(zw, Fw, !0)
        },
        failInGame: (ww, Pw) => {
          Pw && Uw.e(327).then((() => Uw(43811))).then((ww => {
            let {
              reportShaderPackFailedInGame: Pw
            } = ww;
            Pw()
          })).catch((ww => {
            uw("the shader pack's failure could not be reported", ww)
          })), jw.l.Kt(pw.e, ww)
        },
        looks: Lw,
        droppedToClassic: () => {
          (0, ow.e)(), Uw.e(327).then((() => Uw(43811))).then((ww => {
            let {
              reportLowDroppedToClassic: Pw
            } = ww;
            Pw()
          })).catch((ww => {
            uw("the built-in Low's drop to the default look could not be reported", ww)
          }))
        },
        warn: uw
      })
    }
    async function iw(ww) {
      var Pw;
      const [{
        shaderPackPage: Fw,
        harnessShaderPackMode: Dw
      }, {
        getShaderPackPolicy: uw
      }] = await Promise.all([Promise.resolve().then((() => Uw(5685))), Uw.e(328).then((() => Uw(55288)))]);
      return await Fw.load(), null !== (Pw = Dw()) && void 0 !== Pw ? Pw : uw(ww)
    }
  },
  41545: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      g: () => Zw,
      k: () => ow,
      n: () => Lw,
      o: () => Kw,
      q: () => ew
    });
    var Fw = Uw(41179),
      Dw = Uw(41552);
    const uw = "atlas:",
      jw = 3e4;
    class pw extends Error {
      constructor(ww, Pw) {
        super(`fetching ${ww} answered HTTP ${Pw}`), this.url = ww, this.status = Pw, this.name = "TerrainTextureFetchError"
      }
    }

    function ow(ww) {
      if (!ww.startsWith(uw)) return null;
      const Pw = Number(ww.slice(uw.length));
      return Number.isInteger(Pw) && Pw >= 0 ? Pw : null
    }
    async function Lw() {
      const ww = await Uw.e(10).then((() => Uw(39122)));
      return {
        atlasSheets: ww.blockAtlasUrls,
        texture: Pw => {
          var Uw, Fw, uw;
          return null !== (Uw = null !== (Fw = null !== (uw = ww.animatedBlockTextures[Pw]) && void 0 !== uw ? uw : ww.rotatedBlockTextures[Pw]) && void 0 !== Fw ? Fw : Dw.c[Pw]) && void 0 !== Uw ? Uw : null
        }
      }
    }
    async function Kw(ww) {
      const Pw = new AbortController,
        Uw = setTimeout((() => {
          Pw.abort(new DOMException(`${ww} took over ${jw} ms`, "TimeoutError"))
        }), jw);
      let Fw;
      try {
        const Uw = await fetch(ww, {
          signal: Pw.signal
        });
        if (!Uw.ok) throw new pw(ww, Uw.status);
        Fw = await Uw.blob()
      } finally {
        clearTimeout(Uw)
      }
      const Dw = await createImageBitmap(Fw, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return ew(Dw)
      } finally {
        Dw.close()
      }
    }
    const tw = 8192;

    function ew(ww) {
      const {
        width: Pw,
        height: Uw
      } = ww, Dw = Math.max(1, Math.min(Uw, tw)), uw = (0, Fw.c)(Pw, Dw, {
        willReadFrequently: !0
      });
      if (!uw) throw new Error("no 2D context to read the texture back");
      uw.globalCompositeOperation = "copy";
      const jw = new Uint8Array(Pw * Uw * 4);
      for (let Fw = 0; Fw < Uw; Fw += Dw) {
        const pw = Math.min(Dw, Uw - Fw);
        uw.drawImage(ww, 0, Fw, Pw, pw, 0, 0, Pw, pw), jw.set(uw.getImageData(0, 0, Pw, pw).data, Fw * Pw * 4)
      }
      return {
        width: Pw,
        height: Uw,
        pixels: jw
      }
    }
    async function Qw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kw;
      const Fw = [],
        Dw = await Promise.all(ww.map((async ww => {
          var Dw, jw;
          const pw = null !== (Dw = null === (jw = Pw.decoded) || void 0 === jw ? void 0 : jw.call(Pw, ww)) && void 0 !== Dw ? Dw : null,
            Lw = null === pw ? function(ww, Pw) {
              if (ww.startsWith(uw)) {
                var Uw;
                const Fw = ow(ww);
                return null === Fw ? null : null !== (Uw = Pw.atlasSheets[Fw]) && void 0 !== Uw ? Uw : null
              }
              return Pw.texture(ww)
            }(ww, Pw) : null,
            Kw = null !== pw && void 0 !== pw ? pw : null === Lw ? null : Uw(Lw);
          if (null === Kw) return Fw.push({
            name: ww,
            url: Lw,
            error: new Error(`no URL for terrain texture ${ww}`)
          }), null;
          try {
            const Pw = await Kw;
            if (Pw.pixels.byteLength !== Pw.width * Pw.height * 4) throw new Error(`decoded ${Pw.pixels.byteLength} bytes for ${Pw.width}x${Pw.height} texels`);
            return {
              name: ww,
              texture: Pw
            }
          } catch (tw) {
            return Fw.push({
              name: ww,
              url: Lw,
              error: tw
            }), null
          }
        }))),
        jw = Dw.filter((ww => null !== ww)),
        pw = new Uint32Array(2 * jw.length);
      jw.forEach(((ww, Pw) => {
        let {
          texture: Uw
        } = ww;
        pw[2 * Pw] = Uw.width, pw[2 * Pw + 1] = Uw.height
      }));
      return {
        handOver: {
          names: jw.map((ww => {
            let {
              name: Pw
            } = ww;
            return Pw
          })),
          textures: jw.map((ww => {
            let {
              texture: Pw
            } = ww;
            return Pw.pixels
          })),
          sizes: pw
        },
        failures: Fw
      }
    }
    const hw = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Ew() {}
    class Zw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hw,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ww, this.retryMs = Pw, this.keepBelow = Uw, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lw,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Fw = ++this.started,
          Dw = {
            decode: Uw.decode,
            wholeAtlas: Uw.wholeAtlas
          };
        return this.loadAndHandOver(Pw, Dw, ww, (() => {
          var ww;
          return Fw < this.landed || !1 === (null === (ww = Uw.wanted) || void 0 === ww ? void 0 : ww.call(Uw))
        }), {
          onTaken: (ww, Uw) => {
            this.landed = Fw, this.current = {
              mine: Fw,
              sources: Pw,
              load: Dw,
              Qt: ww,
              failed: Uw
            }
          }
        })
      }
      restore(ww) {
        var Pw;
        const Uw = this.current;
        if (null === Uw) return Promise.resolve(null);
        if ((null === (Pw = this.restoring) || void 0 === Pw ? void 0 : Pw.mine) === Uw.mine) return this.restoring.done;
        const Fw = {
          mine: Uw.mine,
          done: this.restoreLanded(Uw, ww).finally((() => {
            this.restoring === Fw && (this.restoring = null)
          }))
        };
        return this.restoring = Fw, Fw.done
      }
      async restoreLanded(ww, Pw) {
        const Uw = () => this.landed !== ww.mine,
          {
            Qt: Fw
          } = ww;
        if (null !== Fw) return this.stopped() ? null : this.core.setTerrainTextures(Fw.names, Fw.textures, Fw.sizes);
        let Dw = Pw;
        for (let uw = 0;; uw++) {
          const Pw = this.retryMs.at(uw),
            Fw = {
              allOrNothingExcept: void 0 === Pw ? void 0 : ww.failed
            },
            jw = await this.loadAndHandOver(ww.sources, ww.load, Dw, Uw, Fw);
          if (!1 !== jw || void 0 === Pw || this.stopped()) return jw;
          if (Dw = Ew, await new Promise((ww => {
              setTimeout(ww, Pw)
            })), Uw()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const uw = this.core.terrainTextureNames();
        var jw;
        if (0 === uw.length) return null === (jw = Dw.onTaken) || void 0 === jw || jw.call(Dw, null, new Set), !0;
        let pw, Lw;
        try {
          pw = await ww(), Lw = await Qw(uw, pw, Pw.decode)
        } catch (Zw) {
          return Fw() ? null : (Uw({
            name: null,
            url: null,
            error: Zw
          }), !1)
        }
        if (Fw() || this.stopped()) return null;
        for (const ow of Lw.failures) Uw(ow);
        const Kw = Dw.allOrNothingExcept;
        if (void 0 !== Kw && Lw.failures.some((ww => {
            let {
              name: Pw
            } = ww;
            return null === Pw || !Kw.has(Pw)
          })) || !0 === Pw.wholeAtlas && Lw.failures.some((ww => {
            let {
              name: Pw
            } = ww;
            return null === Pw || null !== ow(Pw)
          }))) return !1;
        const {
          handOver: tw
        } = Lw, ew = function(ww) {
          return ww.textures.reduce(((ww, Pw) => ww + Pw.byteLength), 0)
        }(tw) < this.keepBelow, hw = this.core.setTerrainTextures(tw.names, tw.textures, tw.sizes, ew ? void 0 : () => {
          !async function(ww, Pw) {
            await Pw;
            for (const {
                buffer: Fw
              }
              of ww) {
              const ww = Fw;
              var Uw;
              if (!ww.detached) null === (Uw = ww.transfer) || void 0 === Uw || Uw.call(ww, 0)
            }
          }(tw.textures, pw.heldUntil)
        });
        if (hw) {
          var Ew;
          const ww = new Set(Lw.failures.flatMap((ww => {
            let {
              name: Pw
            } = ww;
            return null === Pw ? [] : [Pw]
          })));
          null === (Ew = Dw.onTaken) || void 0 === Ew || Ew.call(Dw, ew ? tw : null, ww)
        }
        return hw
      }
    }
  },
  41555: (ww, Pw, Uw) => {
    function Fw(ww) {
      return "fetch" === ww || "timeout" === ww || "integrity" === ww ? "download" : "browser"
    }
    Uw.d(Pw, {
      b: () => Dw,
      d: () => ow,
      g: () => Kw,
      h: () => pw,
      i: () => jw,
      k: () => Lw,
      l: () => Fw,
      o: () => uw
    });
    const Dw = "https://discord.gg/playbloxd";

    function uw(ww, Pw) {
      return "download" === ww ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ww || "noContext" === ww || "graphicsLost" === ww ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ww}Title`,
        help: `wasmUnsupported:${ww}Help${Pw?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Pw ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Pw ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ww ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function jw(ww, Pw) {
      return {
        ...uw(ww, Pw),
        help: Pw ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ww}StillHelp`
      }
    }

    function pw(ww) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ww}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function ow(ww, Pw) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Pw ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ww.code
        },
        discordLink: Pw,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Lw() {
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

    function Kw(ww, Pw, Uw) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Uw ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ww.reason
        },
        discordLink: null === ww.name,
        confirm: Pw ? "general:reconnect" : ww.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41402: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      d: () => Lw
    });
    var Fw = Uw(127),
      Dw = Uw(6851);
    const uw = "webgpuPipeline";

    function jw(ww) {
      return ww.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let pw = null;

    function ow() {
      if (null === pw) try {
        ww = (0, Fw.getBrowserName)(), Pw = (0, Fw.getBrowserVersion)(), Uw = (0, Fw.getOperatingSystem)(), Dw = (0, Fw.getOperatingSystemVersion)(), pw = `${ww.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Pw?"unknown":jw(Pw)}-${Uw}${void 0===Dw?"":`_${jw(Dw)}`}`
      } catch (uw) {
        console.warn("The user agent couldn't be read for its browser code", uw), pw = "unknown"
      }
      var ww, Pw, Uw, Dw;
      return pw
    }

    function Lw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Pw = `WGPU-${ow()}`,
        Fw = (ww, Fw) => {
          const {
            reason: jw,
            message: pw
          } = Fw, ow = String(pw);
          if ((0, Dw.s)(jw, ow)) return;
          const Lw = {
            pipeline: null !== ww && void 0 !== ww ? ww : "",
            reason: String(jw),
            browserMessage: ow
          };
          Promise.resolve().then((() => Uw(41390))).then((ww => {
            let {
              reportCrash: Uw
            } = ww;
            Uw({
              kind: "coreError",
              code: Pw,
              site: uw,
              fatal: !1,
              message: `${Lw.pipeline} ${Lw.reason}: ${Lw.browserMessage}`,
              details: Lw,
              error: Fw
            })
          })).catch((ww => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ww)
          }))
        },
        jw = ww.createRenderPipelineAsync;
      ww.createRenderPipelineAsync = function(ww) {
        return jw.call(this, ww).catch((Pw => {
          throw Fw(ww.label, Pw), Pw
        }))
      };
      const pw = ww.createComputePipelineAsync;
      ww.createComputePipelineAsync = function(ww) {
        return pw.call(this, ww).catch((Pw => {
          throw Fw(ww.label, Pw), Pw
        }))
      }
    }
  },
  9654: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Mw,
      f: () => mw,
      g: () => dw,
      i: () => lw
    });
    var Fw = Uw(5715);
    const Dw = 8,
      uw = 3,
      jw = 1,
      pw = 2,
      ow = 4,
      Lw = 8,
      Kw = 16,
      tw = 32,
      ew = 64,
      Qw = 128,
      hw = 256,
      Ew = 512,
      Zw = 1024,
      gw = 2048,
      Ww = 16384,
      nw = 32768,
      sw = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Fw.n, Fw.j];

    function aw(ww) {
      if (!ww) return 0;
      const Pw = sw.indexOf(ww);
      if (Pw <= 0) throw new Error(`"${ww}" is not a shader pack hook function`);
      return Pw
    }

    function Aw(ww) {
      if (0 === ww) return null;
      const Pw = sw[ww];
      if (void 0 === Pw) throw new Error(`${ww} is not a shader pack hook function id`);
      return Pw
    }

    function lw(ww) {
      const Pw = Fw.b.length;
      return {
        strict: ww >= Pw,
        program: Fw.b[ww % Pw]
      }
    }

    function dw(ww) {
      return Number(ww.strict) * Fw.b.length + Fw.b.indexOf(ww.program)
    }

    function Hw(ww) {
      return "" === ww ? [] : ww.split(" ")
    }

    function qw(ww) {
      if (null === ww) return 0;
      if (ww === Fw.n) return hw;
      if (ww === Fw.j) return Ew;
      throw new Error(`"${ww}" is not what bloxdSky calls`)
    }

    function Mw(ww) {
      const Pw = {
        variantFlags: new Uint16Array(Dw),
        hooks: new Uint8Array(Dw * uw),
        moduleCodes: Array(Dw).fill(""),
        reads: Array(2 * Dw).fill("")
      };
      for (const Uw of ww) {
        const ww = dw(Uw.key),
          Fw = (ww, Pw) => null === Uw.hooks.surface || Uw.reads.fragment.includes(ww) ? 0 : Pw;
        Pw.variantFlags[ww] = (Uw.sceneDepth ? jw : 0) | (Uw.movesVertices ? pw : 0) | (Uw.sunShadow ? ow : 0) | (Uw.airShadow ? Lw : 0) | (Uw.discards ? Kw : 0) | Fw("localPosition", tw) | Fw("enchantSpeed", ew) | Fw("enchantTier", Qw) | qw(Uw.sky) | (Uw.noise ? Zw : 0) | (Uw.stars ? gw : 0) | (Uw.texel ? Ww : 0) | (Uw.skyCells ? nw : 0), Pw.hooks[ww * uw] = aw(Uw.hooks.vertex), Pw.hooks[ww * uw + 1] = aw(Uw.hooks.surface), Pw.hooks[ww * uw + 2] = aw(Uw.hooks.light), Pw.moduleCodes[ww] = Uw.moduleCode, Pw.reads[2 * ww] = Uw.reads.vertex.join(" "), Pw.reads[2 * ww + 1] = Uw.reads.fragment.join(" ")
      }
      if (ww.some((ww => void 0 !== ww.retryModuleCode))) {
        const Uw = Array(Dw).fill("");
        for (const Pw of ww) Uw[dw(Pw.key)] = Pw.retryModuleCode ?? "";
        Pw.moduleCodes.push(...Uw)
      }
      return Pw
    }

    function mw(ww) {
      const {
        hooks: Pw,
        moduleCodes: Uw,
        reads: tw
      } = ww;
      return Array.from(ww.variantFlags, ((ww, ew) => {
        const Qw = ew * uw,
          sw = Uw[Dw + ew];
        return {
          key: lw(ew),
          hooks: {
            vertex: Aw(Pw[Qw]),
            surface: Aw(Pw[Qw + 1]),
            light: Aw(Pw[Qw + 2])
          },
          moduleCode: Uw[ew],
          sceneDepth: 0 !== (ww & jw),
          sunShadow: 0 !== (ww & ow),
          airShadow: 0 !== (ww & Lw),
          movesVertices: 0 !== (ww & pw),
          discards: 0 !== (ww & Kw),
          sky: 0 !== (ww & hw) ? Fw.n : 0 !== (ww & Ew) ? Fw.j : null,
          noise: 0 !== (ww & Zw),
          stars: 0 !== (ww & gw),
          texel: 0 !== (ww & Ww),
          skyCells: 0 !== (ww & nw),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Uw[ew]),
          reads: {
            vertex: Hw(tw[2 * ew]),
            fragment: Hw(tw[2 * ew + 1])
          },
          ...sw ? {
            retryModuleCode: sw
          } : {}
        }
      }))
    }
  },
  41505: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => pw,
      D: () => ow,
      E: () => jw,
      H: () => nw,
      L: () => Zw,
      M: () => gw,
      N: () => Ww,
      d: () => Dw,
      h: () => Fw,
      j: () => Ew,
      n: () => Qw,
      q: () => sw,
      r: () => Kw,
      v: () => tw,
      w: () => uw,
      z: () => Lw
    });
    const Fw = 3,
      Dw = 0,
      uw = 1,
      jw = 2,
      pw = {
        uniform: 3,
        Be: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      ow = 10,
      Lw = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Kw = {
        texture: 14,
        sampler: 15
      },
      tw = 256,
      ew = "BloxdPackInputs",
      Qw = "bloxdPackInputs",
      hw = [{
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
      Ew = 80;

    function Zw() {
      const ww = hw.map((ww => {
          let {
            name: Pw,
            type: Uw
          } = ww;
          return `    ${Pw}: ${Uw},\n`
        })).join(""),
        Pw = `@group(${Fw})`,
        Uw = Kw;
      return `struct ${ew} {\n${ww}}\n${Pw} @binding(${Dw}) var<uniform> ${Qw}: ${ew};\n${Pw} @binding(${Uw.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Pw} @binding(${Uw.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function gw() {
      const ww = new Uint8Array(tw * tw * 4);
      for (let Pw = 0; Pw < ww.length; Pw++) {
        let Uw = Pw ^ Pw >>> 16;
        Uw = Math.imul(Uw, 2146121005), Uw ^= Uw >>> 15, Uw = Math.imul(Uw, 2221713035), ww[Pw] = (Uw ^ Uw >>> 16) >>> 24
      }
      return ww
    }

    function Ww(ww, Pw) {
      const Uw = new DataView(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Ew),
        [Fw, Dw, uw, jw, pw, ow] = hw;
      Uw.setFloat32(Fw.offset, Pw.seconds, !0), Uw.setUint32(Dw.offset, Pw.lit ? 1 : 0, !0);
      for (let Lw = 0; Lw < 3; Lw++) Uw.setInt32(uw.offset + 4 * Lw, Pw.renderOffset[Lw], !0), Uw.setFloat32(jw.offset + 4 * Lw, Pw.sunDirection[Lw], !0), Uw.setFloat32(pw.offset + 4 * Lw, Pw.eyePosition[Lw], !0), Uw.setFloat32(ow.offset + 4 * Lw, Pw.shadowDirection[Lw], !0)
    }

    function nw(ww) {
      const Pw = new Uint32Array(Math.max(1, ww.length));
      return ww.forEach(((ww, Uw) => {
        let {
          id: Fw,
          rotation: Dw
        } = ww;
        Pw[Uw] = 65535 & Fw | (3 & Dw) << 16
      })), Pw
    }
    const sw = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41563: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw,
      g: () => uw,
      j: () => ow,
      k: () => jw,
      n: () => Dw
    });
    const Fw = /^alloc_failed (\d+) bytes$/;

    function Dw(ww, Pw) {
      return uw(ww, Pw) ? `trap=alloc_failed ${Pw} bytes` : `trap=${ww}`
    }

    function uw(ww, Pw) {
      return "unreachable" === ww && Pw > 0
    }

    function jw(ww, Pw, Uw) {
      const Fw = function(ww) {
        return ww instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ww.message) ? "unreachable" : /out of bounds/i.test(ww.message) ? "out_of_bounds" : "runtime_error" : (ww instanceof RangeError || ww instanceof Error && "InternalError" === ww.name) && /call stack|recursion/i.test(ww.message) ? "stack_overflow" : "js_error"
      }(ww);
      if ("unreachable" !== Fw) return {
        kind: Fw,
        panic: null,
        refusedBytes: 0
      };
      const Dw = Pw(),
        uw = Uw();
      return {
        kind: Fw,
        panic: uw > 0 ? null : Dw,
        refusedBytes: uw
      }
    }
    const pw = 300;

    function ow(ww) {
      return ww.replace(/\s*\n\s*/g, " / ").slice(0, pw)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);