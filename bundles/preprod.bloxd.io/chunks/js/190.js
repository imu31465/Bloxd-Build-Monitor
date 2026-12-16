export const id = 190;
export const ids = [190];
export const modules = {
  38528: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => mI
    });
    var pI = iI(991),
      rI = iI(38534);

    function mI() {
      var II;
      return null !== (II = (0, pI.r)()) && void 0 !== II ? II : "unknown"
    }

    function EI(II, JI, iI, pI, mI) {
      const EI = null === JI ? "untimed" : `${Math.round(JI)} ms`;
      return `frames stalled, ${iI}, gpu ${(0,rI.c)(mI)}, blocking ${EI}, drawn ${Math.round(II)} ms apart, timers ${pI.timers}, timer gap ${Math.round(pI.longestGapMs)} ms`
    }
  },
  12627: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => wI,
      f: () => EI,
      g: () => uI,
      k: () => xI,
      n: () => eI,
      o: () => kI
    });
    var pI = iI(955),
      rI = iI(7172);

    function mI(II) {
      return EI(II) === pI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function EI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }
    const gI = new Set([pI.e.failedConnectionArgs.code, pI.e.failedConnectionArgs2.code, pI.e.failedConnectionArgs4.code, pI.e.failedConnectionArgs5.code]);

    function wI(II) {
      return "refused" === (null === II || void 0 === II ? void 0 : II.at) && gI.has(II.code)
    }
    let MI = 0;

    function uI() {
      return MI++, 1 === MI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xI(II) {
      var JI;
      return null !== (JI = Object.keys(rI.b).find((JI => rI.b[JI] === II))) && void 0 !== JI ? JI : null
    }

    function kI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const eI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38534: (II, JI, iI) => {
    function pI(II) {
      return String(II).replace(/\d/g, (II => String.fromCharCode(97 + Number(II))))
    }
    iI.d(JI, {
      c: () => pI
    })
  },
  41939: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      g: () => EI
    });
    var pI = iI(41921);
    const rI = ["boot", "core_ready", "joined"];
    class mI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = II, this.frames = JI, this.onOver = iI, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = II, this.step = iI, this.stepAtMs = II, JI || this.show(II), !0)
      }
      reach(II, JI) {
        !this.open || rI.indexOf(II) <= rI.indexOf(this.step) || (this.step = II, this.stepAtMs = JI, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(JI - this.visibleFromMs, 0), this.visibleFromMs = JI, this.gap.restart(JI)))
      }
      pageShown(II) {
        this.open && null === this.visibleFromMs && this.show(II)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(II, JI) {
        var iI, pI, rI, mI;
        const EI = this.startMs;
        if (null === EI || this.over) return null;
        const gI = null === this.visibleFromMs ? 0 : Math.max(JI - this.visibleFromMs, 0);
        if (this.visibleMs + gI < 2e3) return "hidden" !== II ? this.done() : null !== this.visibleFromMs && (this.hide(JI), this.hides++), null;
        const wI = null === this.visibleFromMs ? null : this.gap.seen(JI),
          MI = {
            end: II,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + gI,
            visibleMs: this.visibleMs + gI,
            waitedMs: Math.max(JI - EI, 0),
            stepWaitedMs: Math.max(JI - this.stepAtMs, 0),
            hides: this.hides,
            page: null === wI ? "" : this.gap.words(!1, JI),
            seenMs: null !== (iI = null === wI || void 0 === wI ? void 0 : wI.spanMs) && void 0 !== iI ? iI : 0,
            rafs: null !== (pI = null === wI || void 0 === wI ? void 0 : wI.rafs) && void 0 !== pI ? pI : 0,
            timers: null !== (rI = null === wI || void 0 === wI ? void 0 : wI.timers) && void 0 !== rI ? rI : 0,
            timerGapMs: null !== (mI = null === wI || void 0 === wI ? void 0 : wI.longestGapMs) && void 0 !== mI ? mI : 0
          };
        return this.done(), MI
      }
      show(II) {
        this.visibleFromMs = II, this.gap.restart(II), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(II) {
        if (null === this.visibleFromMs) return;
        const JI = Math.max(II - this.visibleFromMs, 0);
        this.visibleMs += JI, this.stepVisibleMs += JI, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function EI(II, JI) {
      const iI = [
        ["", `boot unshown, ${II.step}, ended ${II.end}`], ...JI.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...JI.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === JI.videoAd ? [] : [
          [", ", `ad:${JI.videoAd}`]
        ],
        [", ", `step visible ${(0,pI.j)(II.stepVisibleMs)}`],
        [", ", `visible ${(0,pI.j)(II.visibleMs)}`], ...II.page.split(" ").filter((II => "" !== II)).map(((II, JI) => [0 === JI ? ", " : " ", II])), [", ", `waited ${(0,pI.j)(II.waitedMs)}`], ...II.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, pI.e)(iI)
    }
  },
  41958: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      f: () => MI,
      h: () => gI,
      i: () => mI
    });
    var pI = iI(955),
      rI = iI(3507);

    function mI(II) {
      const JI = II.endsWith(pI.j);
      return {
        text: (JI ? II.slice(0, -pI.j.length) : II) || null,
        dropsCache: JI
      }
    }
    const EI = "Either your internet isn't working or this is a bug.";

    function gI(II, JI) {
      const iI = MI(II);
      return null !== iI.name && "" === pI.e[iI.name].text && null !== JI ? JI : iI.reason
    }
    const wI = "You were removed from the game.";

    function MI(II) {
      var JI;
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const mI = null !== (JI = Object.keys(pI.e).find((JI => pI.e[JI].code === II))) && void 0 !== JI ? JI : null;
      if (null === mI) return {
        code: II,
        name: mI,
        reason: null !== iI && void 0 !== iI ? iI : `${EI}\nCode: ${II}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: gI,
        canReconnect: MI = !1
      } = pI.e[mI], uI = II === pI.e.outdatedVersion.code || II === pI.e.loadRecaptchaError.code;
      return {
        code: II,
        name: mI,
        reason: "" !== gI ? gI : null !== iI && void 0 !== iI ? iI : II === pI.e.gameOrPluginKick.code ? wI : `Code: ${II}`,
        canReconnect: MI,
        automaticallyReconnect: (0, rI.t)(II),
        requiresRefresh: uI
      }
    }
  },
  41896: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      g: () => uI,
      k: () => EI,
      n: () => rI,
      r: () => gI,
      u: () => MI
    });
    class pI extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function rI(II) {
      return II instanceof RangeError && /call stack/i.test(II.message) || II instanceof Error && "InternalError" === II.name && /recursion/i.test(II.message)
    }
    const mI = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function EI(II) {
      var JI;
      return II instanceof WebAssembly.RuntimeError || II instanceof pI || rI(II) && mI.test(null !== (JI = II.stack) && void 0 !== JI ? JI : "")
    }

    function gI(II, JI) {
      if (EI(II)) throw II;
      console.error(JI, II)
    }

    function wI(II, JI, iI, rI, mI) {
      if (JI % rI !== 0 || JI + iI > II.byteLength) throw new pI(`${mI}: ${iI} bytes at ${JI}, ${rI}-aligned, outside ${II.byteLength} bytes of memory`)
    }

    function MI(II, JI, iI, pI, rI) {
      return 0 === iI ? null : (wI(JI, iI, pI * II.BYTES_PER_ELEMENT, II.BYTES_PER_ELEMENT, rI), new II(JI, iI, pI))
    }

    function uI(II, JI, iI, pI, rI) {
      return 0 === JI ? null : (wI(II, JI, iI, pI, rI), new DataView(II, JI, iI))
    }
  },
  42014: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI
    });
    const pI = {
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
  41867: (II, JI, iI) => {
    iI.d(JI, {
      c: () => PI,
      f: () => DI,
      g: () => kI,
      j: () => xI
    });
    const pI = 2e3,
      rI = "unavailable";
    let mI = () => Promise.resolve().then((() => iI(2464))),
      EI = null,
      gI = null,
      wI = MI();

    function MI() {
      let II = () => {};
      return {
        promise: new Promise((JI => {
          II = () => {
            JI(null)
          }
        })),
        resolve: II
      }
    }

    function uI() {
      if (null === EI) {
        const II = mI();
        EI = II, II.then((JI => {
          EI === II && (gI = JI)
        }), (() => {
          EI === II && (EI = null)
        }))
      }
      return EI
    }

    function xI() {
      uI().catch((() => {}))
    }

    function kI() {
      wI.resolve()
    }

    function eI(II, JI, iI, pI) {
      if (null === II) return {
        errorKind: JI,
        fingerprint: rI,
        dedupe: `${JI}|${pI}`
      };
      const {
        fingerprint: mI
      } = II.clientErrorKey(JI, iI, pI);
      return {
        errorKind: JI,
        fingerprint: mI,
        dedupe: mI
      }
    }

    function PI(II, JI, iI, pI) {
      return null === gI ? pI ? (xI(), eI(null, II, JI, iI)) : null : eI(gI, II, JI, iI)
    }
    async function DI(II, JI, iI) {
      let rI;
      const mI = new Promise((II => {
        rI = setTimeout((() => {
          II(null)
        }), pI)
      }));
      try {
        return eI(await Promise.race([uI(), mI, wI.promise]), II, JI, iI)
      } catch {
        return eI(null, II, JI, iI)
      } finally {
        clearTimeout(rI)
      }
    }
  },
  41864: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      BUILT_IN_ANIMATIONS_SITE: () => iJ,
      CAMERA_DIRECTOR_SITE: () => wJ,
      CORE_ERRORS_SITE: () => YI,
      EVENT_OVERFLOW_SITE: () => JJ,
      FIRST_VIEW_SITE: () => mJ,
      GraphicsLostError: () => ui,
      HIDDEN_KILL_RETRY_WORDS: () => gp,
      JOIN_SITE: () => QI,
      LEAVE_SITE: () => UI,
      MAIN_THREAD_SITE: () => EJ,
      MODEL_FEED_SITE: () => lI,
      MODEL_POOL_SITE: () => vI,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => kJ,
      NON_FATAL_REPORTS_PER_SESSION: () => GJ,
      PIXEL_N_CHANGE_MEASUREMENT: () => vi,
      PREVIEW_ANIMATIONS_SITE: () => IJ,
      QUALITY_STEPS_SITE: () => MJ,
      RENDER_RELOAD_SITE: () => BI,
      REQUEST_DEVICE_SITE: () => gJ,
      TEXTURE_NAMES_SITE: () => zI,
      TEXTURE_PACK_FEED_SITE: () => pJ,
      TEXTURE_PACK_SWAP_SITE: () => rJ,
      TurnstilePageError: () => yi,
      WASM_LOAD_SITE: () => RI,
      countRenderLost: () => kp,
      crashError: () => SJ,
      crashReportsSettled: () => vJ,
      deviceLossFields: () => ii,
      deviceLossWords: () => Ep,
      flushCrashReports: () => UJ,
      joinFailureCode: () => ci,
      loadRecoveryCode: () => Di,
      lokiTransport: () => DJ,
      modelFailureCode: () => bi,
      readTrap: () => Ei,
      renderLoss: () => xp,
      renderReloadMessage: () => wp,
      reportBootUnshown: () => Ui,
      reportCameraDirectorFault: () => Jp,
      reportCoreErrors: () => Ii,
      reportCrash: () => TJ,
      reportDataLoadFailure: () => Hp,
      reportDisconnect: () => Ai,
      reportDroppedRequiredLimits: () => Xi,
      reportEventOverflow: () => ti,
      reportFirstViewNoTerrain: () => Ri,
      reportFirstViewUnshown: () => Qi,
      reportGlOpenReload: () => Hi,
      reportLightFault: () => di,
      reportLoadRecovery: () => Li,
      reportLoadReload: () => Zi,
      reportMainStall: () => li,
      reportMemoryShed: () => Oi,
      reportModelFailure: () => Wi,
      reportModelPoolFailure: () => Gi,
      reportModelsModuleRetry: () => ji,
      reportNoBackendRetry: () => ei,
      reportPageJoinFailure: () => Ci,
      reportPixelNChange: () => zi,
      reportReconnectGaveUp: () => Vi,
      reportRenderRecovery: () => YJ,
      reportRenderReload: () => Dp,
      reportReplayFault: () => Ip,
      reportStaleBuildReload: () => hp,
      reportStoppedCore: () => wi,
      reportTerrainTextureFailure: () => Lp,
      reportTexturePackFeedLoadFailure: () => fi,
      reportTexturePackKeptOut: () => si,
      reportUnstreamedCoreLoad: () => Ki,
      reportUnusedSeat: () => Ni,
      reportWorkerLost: () => Si,
      reportWorkerStartTimeout: () => Bi,
      reportWorldgenGaveUp: () => ai,
      reportWorldgenLoadFailure: () => oi,
      reportWorldgenWorkerLost: () => Ti,
      resetCrashReports: () => zJ,
      setCrashAdPreload: () => nJ,
      setCrashBackend: () => cJ,
      setCrashCoreRecycles: () => CJ,
      setCrashScreen: () => hJ,
      setCrashTransport: () => HJ,
      showCrash: () => gi,
      showJoinFailure: () => ni,
      showUnsupported: () => xi,
      unknownSkyWords: () => BJ,
      unsupportedCrashScreen: () => ki,
      warmCrashCounts: () => aJ
    });
    var pI = iI(792),
      rI = iI(128),
      mI = iI(939),
      EI = iI(1829),
      gI = iI(1696),
      wI = iI(2479),
      MI = iI(991),
      uI = iI(7012),
      xI = iI(2477),
      kI = iI(6760),
      eI = iI(41867),
      PI = iI(7856),
      DI = iI(41876),
      LI = iI(38534),
      XI = iI(3507),
      HI = iI(38528),
      qI = iI(6920),
      hI = iI(870),
      ZI = iI(841),
      KI = iI(3512),
      yI = iI(9666),
      cI = iI(1169),
      nI = iI(41890),
      CI = iI(41921),
      FI = iI(41939),
      NI = iI(41948),
      AI = iI(41952),
      VI = iI(41956),
      bI = iI(41854),
      WI = iI(3453),
      GI = iI(3461),
      jI = iI(41984),
      oI = iI(41930),
      fI = iI(42008),
      sI = iI(42023),
      tI = iI(6282),
      SI = iI(42031),
      TI = iI(41810),
      dI = iI(41570),
      aI = iI(42033);
    const OI = "[bloxd-wasm-client]",
      YI = "coreErrors",
      RI = "wasmLoad",
      QI = "join",
      UI = "leave",
      lI = "modelFeed",
      vI = "modelWorkerPool",
      zI = "textureNames",
      BI = "renderReload",
      IJ = "previewAnimations",
      JJ = "eventOverflow",
      iJ = "builtInAnimations",
      pJ = "texturePackFeed",
      rJ = "texturePackSwap",
      mJ = "firstView",
      EJ = "mainThread",
      gJ = "requestDevice",
      wJ = "cameraDirector",
      MJ = "qualitySteps",
      uJ = 300,
      xJ = 64,
      kJ = 8;
    let eJ = 0;
    const PJ = new Set,
      DJ = (II, JI) => {
        const iI = FJ[II.kind],
          pI = {
            backend: ZJ,
            adPreload: KJ,
            coreRecycles: yJ
          };
        if (null === iI) return void LJ(II, JI, pI, null);
        const rI = (0, eI.c)(iI, II.message, II.code, II.fatal);
        null === rI ? QJ("Loki", (async () => {
          LJ(II, JI, pI, await (0, eI.f)(iI, II.message, II.code))
        })) : LJ(II, JI, pI, rI)
      };

    function LJ(II, JI, iI, pI) {
      let {
        backend: rI,
        adPreload: mI,
        coreRecycles: EI
      } = iI;
      const {
        kind: wI,
        code: MI,
        site: uI,
        fatal: kI,
        details: eI
      } = II;
      if (!kI)
        if (null === pI || (0, xI.c)(pI.errorKind) || PJ.has(pI.dedupe)) {
          if (eJ >= kJ) return;
          eJ++
        } else PJ.add(pI.dedupe);
      const PI = {
        ...eI,
        kind: wI,
        code: MI,
        site: uI,
        fatal: String(kI),
        backend: rI
      };
      mI && (PI.adPreload = "true"), EI > 0 && (PI.coreRecycles = String(EI)), null !== pI && (PI.errorKind = pI.errorKind, PI.fingerprint = pI.fingerprint), JI instanceof Error && "string" === typeof JI.stack && (PI.causeStack = JI.stack.slice(0, 2e3)), (0, gI.Aq)(SJ(II, JI), PI)
    }
    let XJ = DJ;

    function HJ(II) {
      const JI = XJ;
      return XJ = II, JI
    }
    let qJ = () => {};

    function hJ(II) {
      const JI = qJ;
      return qJ = II, JI
    }
    let ZJ = "unpicked",
      KJ = !1,
      yJ = 0;

    function cJ(II) {
      ZJ = II
    }

    function nJ(II) {
      KJ = II
    }

    function CJ(II) {
      yJ = II
    }
    const FJ = {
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
      NJ = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      AJ = new Set(["unstreamedLoad"]),
      VJ = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function bJ(II) {
      return VJ.has(II) || AJ.has(II)
    }
    let WJ = !1;
    const GJ = 20,
      jJ = new Map;
    let oJ = 0,
      fJ = 0;
    const sJ = new Set,
      tJ = new Set;

    function SJ(II, JI) {
      const iI = Object.assign(new Error(`${II.code}: ${II.message}`), {
        name: "WasmClientCrash",
        cause: null !== JI && void 0 !== JI ? JI : void 0
      });
      return JI instanceof Error && JI.stack && (iI.stack = JI.stack), iI
    }

    function TJ(II) {
      var JI, pI;
      const {
        kind: rI,
        code: mI,
        site: EI,
        fatal: gI,
        message: MI,
        error: uI
      } = II, xI = !1 !== II.toTransport && !AJ.has(rI), kI = !gI && xI && !VJ.has(rI), eI = {
        kind: rI,
        code: mI,
        site: EI,
        fatal: gI,
        message: MI,
        details: null !== (JI = II.details) && void 0 !== JI ? JI : {}
      }, PI = `${mI}@${EI}${void 0===II.instance?"":`#${II.instance}`}${gI?"!":""}`, DI = (null !== (pI = jJ.get(PI)) && void 0 !== pI ? pI : 0) + 1;
      if (jJ.set(PI, DI), 1 === DI && (bJ(rI) || RJ((() => {
          const JI = II.countAs;
          void 0 === JI || sJ.has(JI.errorKind) ? (0, wI.i)(rI, mI, MI) : (0, wI.h)(JI.errorKind, JI.code, `${JI.error.name}: ${JI.error.message}`)
        }))), void 0 !== II.countAs && 1 === DI && OJ(II.countAs), DI > 1 ? 0 === (DI & DI - 1) && RJ((() => {
          console.warn(`${OI} ${mI} at ${EI} reported ${DI} times`)
        })) : kI && oJ >= GJ ? RJ((() => {
          console.warn(`${OI} ${rI} ${mI} at ${EI}: ${MI} (not sent: the session's ${GJ} went)`, eI.details, null !== uI && void 0 !== uI ? uI : "")
        })) : (kI && oJ++, function(II, JI, pI, rI) {
          var mI, EI;
          const {
            kind: gI,
            code: MI,
            site: uI,
            fatal: xI,
            message: kI,
            details: eI
          } = II;
          RJ((() => {
            (xI ? console.error : console.warn)(`${OI} ${gI} ${MI} at ${uI}: ${kI}`, eI, null !== JI && void 0 !== JI ? JI : "")
          }));
          const PI = NJ[gI],
            DI = null !== (mI = null !== (EI = FJ[gI]) && void 0 !== EI ? EI : PI) && void 0 !== mI ? mI : null;
          rI || null === DI || dJ((async () => {
            const {
              reportCappedWasmFailure: JI,
              reportUncappedWasmFailure: pI,
              reportWasmFailure: rI
            } = await iI.e(284).then((() => iI(38524))), mI = VJ.has(gI) ? pI : void 0 === PI ? rI : JI, EI = function(II) {
              let {
                kind: JI,
                site: iI,
                fatal: pI,
                details: rI
              } = II;
              if ("crash" !== JI) return;
              return {
                ...rI,
                site: iI,
                fatal: String(pI)
              }
            }(II), uI = () => {
              void 0 === EI ? mI(DI, kI, MI) : mI(DI, kI, MI, EI)
            };
            bJ(gI) ? (0, wI.c)(uI) : uI()
          }));
          pI && RJ((() => {
            XJ(II, JI)
          }))
        }(eI, uI, xI, void 0 !== II.countAs)), gI) {
        var LI;
        const JI = null !== (LI = II.screen) && void 0 !== LI ? LI : {
          text: (0, sI.e)(eI, !0),
          reload: !0,
          stillBlocked: null
        };
        RJ((() => {
          qJ(JI)
        }))
      }
      return eI
    }

    function dJ(II) {
      QJ("counts", (async () => {
        const {
          peekVisitSessionId: JI
        } = await Promise.resolve().then((() => iI(1259)));
        null !== JI() && (await II(), WJ = !0)
      }))
    }

    function aJ() {
      Promise.all([Promise.resolve().then((() => iI(1259))), iI.e(284).then((() => iI(38524)))]).catch((II => {
        console.warn(`${OI} the counts' modules didn't load ahead`, II)
      }))
    }

    function OJ(II) {
      sJ.has(II.errorKind) || (sJ.add(II.errorKind), dJ((async () => {
        const {
          reportClientError: JI
        } = await Promise.resolve().then((() => iI(2462)));
        JI(II.errorKind, II.error, II.code, !0, void 0, II.fields)
      })))
    }

    function YJ(II, JI) {
      QJ("render_lost", (async () => {
        const [{
          reportClientError: pI
        }, {
          CAPPED_COUNTS_VISIT_CAP: rI
        }] = await Promise.all([Promise.resolve().then((() => iI(2462))), iI.e(284).then((() => iI(38524)))]);
        pI("render_lost", JI, II, !0, rI)
      }))
    }

    function RJ(II) {
      try {
        II()
      } catch (JI) {
        try {
          console.warn(`${OI} could not send a report`, JI)
        } catch {}
      }
    }

    function QJ(II, JI) {
      try {
        const iI = JI().catch((JI => {
          console.warn(`${OI} could not send the report to ${II}`, JI)
        })).finally((() => {
          tJ.delete(iI)
        }));
        tJ.add(iI)
      } catch (iI) {
        console.warn(`${OI} could not send the report to ${II}`, iI)
      }
    }
    async function UJ(II) {
      let JI;
      (0, eI.g)();
      const iI = new Promise((iI => {
        JI = setTimeout(iI, II)
      }));
      await Promise.race([lJ(), iI]), clearTimeout(JI)
    }
    async function lJ() {
      if (await Promise.allSettled([...tJ]), WJ) try {
        const {
          flushClientAnalyticsEvents: II
        } = await Promise.resolve().then((() => iI(2063)));
        await II()
      } catch (II) {
        console.warn(`${OI} could not send the counts`, II)
      }
    }
    async function vJ() {
      for (; tJ.size > 0;) await Promise.allSettled([...tJ])
    }

    function zJ() {
      jJ.clear(), oJ = 0, WJ = !1, eJ = 0, PJ.clear(), fJ = 0, sJ.clear(), (0, DI.K)()
    }

    function BJ(II) {
      const JI = "object" === typeof II && null !== II ? II.type : II;
      return "string" !== typeof JI ? "sky not named" : `sky ${JSON.stringify(Array.from(JI).slice(0,xJ).join(""))}`
    }

    function Ii(II, JI, iI, pI, rI) {
      fJ += JI;
      for (const {
          code: wI,
          detail: MI
        }
        of II) {
        var mI, EI, gI;
        const II = (0, PI.ie)(wI),
          JI = (0, DI.q)(wI, MI),
          xI = JI || (0, DI.m)(wI, MI),
          kI = (0, DI.x)(wI, MI),
          eI = JI ? "CORE-RenderPreviewLinkPending" : xI ? "CORE-RenderLinkPending" : null !== kI ? (0, DI.w)(kI) : `CORE-${II}`,
          XI = (0, DI.i)(wI, MI),
          HI = null === pI || void 0 === pI ? void 0 : pI(wI, MI),
          qI = void 0 !== (null === XI || void 0 === XI ? void 0 : XI.gpuDetails),
          hI = qI ? null === (mI = (0, ZI.w)()) || void 0 === mI ? void 0 : mI.renderer : void 0,
          KI = qI ? ` ${(0,DI.B)()}` : "",
          yI = Array.from([hI && `gpu ${(0,LI.c)(hI)}`, HI].filter(Boolean).join("; ")).slice(0, uJ).join(""),
          cI = `core error ${II}${null!==(EI=null===XI||void 0===XI?void 0:XI.words)&&void 0!==EI?EI:""}${KI}${yI?`: ${yI}`:""}`,
          nI = {
            errorCode: String(wI),
            detail: String(MI),
            droppedBefore: String(fJ),
            wasmBuild: iI.wasm,
            clientVersion: iI.client,
            ...null === XI || void 0 === XI ? void 0 : XI.gpuDetails,
            ...ii(wI, MI)
          };
        if ((0, DI.v)(wI, MI) && (0, uI.k)(), (0, DI.s)(wI, MI)) {
          const II = (0, DI.O)(wI, MI, DI.d);
          null !== II && (0, uI.e)(II);
          const JI = (0, DI.O)(wI, MI, DI.f);
          null !== JI && (0, uI.h)(JI), RJ((() => {
            console.info(`${OI} coreError ${eI}: ${cI} (not sent: a session's underwater twins note, no failure)`, nI)
          }))
        } else null !== XI && (0, DI.H)(XI) ? RJ((() => {
          console.warn(`${OI} coreError ${eI}: ${cI} (not sent: the session's render warnings of its kind went)`, nI)
        })) : Ji(wI) ? RJ((() => {
          console.warn(`${OI} coreError ${eI}: ${cI} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, nI)
        })) : TJ({
          kind: xI || "recovered" === kI ? "recovered" : mi(wI, MI),
          code: eI,
          site: YI,
          fatal: !1,
          message: cI,
          details: nI,
          instance: null !== (gI = null === XI || void 0 === XI ? void 0 : XI.instance) && void 0 !== gI ? gI : ri(wI, MI, rI)
        })
      }
    }

    function Ji(II) {
      if (II !== PI.G.AudioUnknownSound && II !== PI.G.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: JI,
        lobbyName: iI
      } = (0, EI.c)();
      return null !== JI && (!!(0, pI.k)(JI) || II === PI.G.AudioUnknownSound && (0, rI.f)(JI, iI))
    }

    function ii(II, JI) {
      if (II !== PI.G.RenderDeviceLost) return;
      const iI = JI >>> PI.K.LINKS_IN_FLIGHT_SHIFT & PI.K.LINKS_IN_FLIGHT_MAX,
        pI = JI >>> PI.K.OLDEST_LINK_SHIFT & PI.K.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(iI),
        oldestLinkMs: String(pI * PI.K.OLDEST_LINK_UNIT_MS)
      }
    }

    function ri(II, JI, iI) {
      if (II === PI.G.RenderDeviceLost) return null !== iI && void 0 !== iI ? iI : 0 !== (JI & PI.K.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function mi(II, JI) {
      return II === PI.G.JobsHeapGaveUp ? "meshHeap" : (0, DI.n)(II, JI) ? "linksReadAfterView" : (0, DI.l)(II, JI) ? "linkCensus" : "coreError"
    }

    function Ei(II) {
      return (0, SI.m)(II instanceof TI.c ? II.trap : II, WI.E, WI.hb)
    }

    function gi(II, JI, iI) {
      return Mi(II, JI, iI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function wi(II, JI, iI) {
      return Mi(II, JI, iI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Mi(II, JI, iI, pI, rI) {
      let {
        memoryDetails: mI = {},
        memoryStep: EI
      } = pI;
      const {
        code: gI,
        details: wI,
        message: MI
      } = (0, nI.T)(II, JI), uI = [];
      Object.assign(wI, (0, dI.d)(II.error)), null !== iI && (wI.trapKind = iI.kind, null !== iI.panic && (wI.panic = (0, SI.k)(iI.panic)), iI.refusedBytes > 0 && (wI.refusedAllocation = String(iI.refusedBytes)), uI.push((0, SI.q)(iI.kind, iI.refusedBytes))), void 0 !== EI && uI.push(`memory=${EI}`);
      const xI = II.error instanceof ui;
      return TJ({
        kind: "crash",
        code: gI,
        site: II.site,
        fatal: rI,
        message: [...uI, MI].join("; "),
        details: {
          ...wI,
          ...mI,
          ...void 0 === EI ? {} : {
            memoryStep: EI
          }
        },
        error: II.error,
        screen: xI ? ki("graphicsLost") : void 0 !== EI ? ki("memory") : void 0
      })
    }
    class ui extends Error {}

    function xi(II, JI, iI) {
      return TJ({
        kind: "unsupported",
        code: JI,
        site: RI,
        fatal: !0,
        message: iI,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: II,
          status: JI
        },
        screen: ki(II)
      })
    }

    function ki(II) {
      const JI = (0, mI.x)(hI.siteUsed),
        iI = (0, sI.x)(II, JI),
        pI = "noContext" === II || "graphicsLost" === II ? (0, sI.o)(II, JI) : null;
      return {
        text: iI,
        reload: "general:tryAgain" === iI.confirm,
        stillBlocked: pI
      }
    }

    function ei(II, JI, iI) {
      return TJ({
        kind: "recovered",
        code: "reprobed" === II ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: RI,
        fatal: !1,
        message: iI,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: JI,
          step: II
        }
      })
    }
    const Pi = 9;

    function Di(II) {
      const JI = "recovered" === II.outcome ? "recovered" : "gave_up",
        iI = "load" === II.step ? `wasm_load_${JI}${II.oom?"_oom":""}` : `no_context_${JI}`;
      return "recovered" === II.outcome ? `${iI}_t${Math.min(II.tries,Pi)}` : "load" === II.step ? `${iI}_${II.stage}` : iI
    }

    function Li(II) {
      const {
        step: JI,
        outcome: iI,
        tries: pI,
        detail: rI,
        details: mI = {}
      } = II, EI = "load" === II.step ? {
        stage: II.stage,
        ...II.oom ? {
          oom: "true"
        } : {}
      } : {};
      return TJ({
        kind: "recovered",
        code: Di(II),
        site: RI,
        fatal: !1,
        message: rI,
        details: {
          ...mI,
          step: JI,
          outcome: iI,
          tries: String(pI),
          ...EI
        }
      })
    }

    function Xi(II) {
      return TJ({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: gJ,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: II.join(",")
        }
      })
    }

    function Hi(II) {
      return TJ({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: RI,
        fatal: !1,
        message: II
      })
    }
    const qi = "reload=wasm";

    function Zi(II, JI, iI) {
      return TJ({
        kind: "unsupported",
        code: JI,
        site: RI,
        fatal: !1,
        message: [qi, iI].join("; "),
        details: {
          cause: II,
          status: JI,
          fallback: "wasmReload"
        }
      })
    }

    function Ki() {
      const {
        code: II,
        message: JI
      } = tI.c;
      return TJ({
        kind: "unstreamedLoad",
        code: II,
        site: RI,
        fatal: !1,
        message: JI
      })
    }
    class yi extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function ci(II) {
      return II instanceof AI.j ? 0 === II.code ? "JOIN-matchmake" : `JOIN-${II.code}` : II instanceof AI.b ? 0 === II.code ? `JOIN-${II.stage}` : `JOIN-${II.stage}-${II.code}` : II instanceof NI.c ? "JOIN-gameCode" : II instanceof yi ? "JOIN-turnstilePage" : II instanceof AI.v ? "JOIN-trafficCheck" : II instanceof yI.f ? "JOIN-timeout" : "JOIN-network"
    }

    function ni(II, JI) {
      const iI = (0, dI.j)(II),
        pI = {
          wasmBuild: JI.wasm,
          clientVersion: JI.client
        },
        rI = II instanceof yi ? {
          text: (0, sI.s)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        mI = (0, VI.e)(II),
        EI = "expected" !== mI;
      return TJ({
        kind: "join",
        code: ci(II),
        site: QI,
        fatal: !0,
        message: iI,
        details: pI,
        error: II,
        screen: rI,
        toTransport: EI,
        instance: mI
      })
    }

    function Ci(II, JI, iI) {
      var pI;
      const rI = (0, VI.e)(II),
        mI = {
          cause: (II instanceof AI.b || II instanceof AI.j) && null !== (pI = II.serverText) && void 0 !== pI ? pI : "",
          sinceJoinStart: (0, KI.d)(iI.sinceJoinStartMs),
          game: iI.game,
          ...(0, KI.f)(),
          wasmBuild: JI.wasm,
          clientVersion: JI.client
        };
      return TJ({
        kind: "pageJoin",
        code: ci(II),
        site: QI,
        fatal: !1,
        message: (0, dI.j)(II),
        details: mI,
        error: II,
        toTransport: "unrecognised" === rI,
        instance: rI
      })
    }
    const Fi = {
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

    function Ni(II, JI) {
      let {
        unused: iI,
        answered: pI,
        jW: rI
      } = II;
      const {
        code: mI,
        message: EI
      } = Fi[iI], gI = {
        unused: iI,
        answered: String(pI),
        jW: String(rI),
        wasmBuild: JI.wasm,
        clientVersion: JI.client
      };
      return TJ({
        kind: "seat",
        code: mI,
        site: QI,
        fatal: !1,
        message: EI,
        details: gI
      })
    }

    function Ai(II, JI, iI) {
      var pI;
      let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (pI = II.name) && void 0 !== pI ? pI : String(II.code);
      const mI = {
          closeCode: String(II.code),
          recognised: String(null !== II.name),
          closeReason: iI.closeReason,
          sinceJoined: (0, KI.d)(iI.sinceJoinedMs),
          game: iI.game,
          ...(0, KI.f)(),
          wasmBuild: JI.wasm,
          clientVersion: JI.client
        },
        EI = null === II.name && !(0, KI.e)(II.code);
      return TJ({
        kind: "disconnect",
        code: rI,
        site: UI,
        fatal: !1,
        message: "Left room",
        details: mI,
        toTransport: EI
      })
    }

    function Vi(II, JI) {
      const iI = {
        ...(0, XI.x)(II),
        wasmBuild: JI.wasm,
        clientVersion: JI.client
      };
      return TJ({
        kind: "disconnect",
        code: `reconnect-${(0,XI.w)(II)}`,
        site: QI,
        fatal: !1,
        message: "Reconnect failed",
        details: iI
      })
    }

    function bi(II) {
      return II.error instanceof GI.h ? `MODEL-${II.error.status}` : II.error instanceof jI.o ? "MODEL-ring" : "MODEL-network"
    }

    function Wi(II, JI) {
      const iI = bi(II),
        pI = `model file ${II.file} ${II.startup?"(startup) ":""}could not load`,
        rI = {
          file: String(II.file),
          url: II.url,
          wasmBuild: JI.wasm,
          clientVersion: JI.client
        };
      return TJ({
        kind: II.startup ? "model" : "modelLate",
        code: iI,
        site: lI,
        fatal: II.startup,
        message: pI,
        details: rI,
        error: II.error
      })
    }

    function Gi(II, JI) {
      const iI = {
        wasmBuild: JI.wasm,
        clientVersion: JI.client
      };
      return TJ({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: vI,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: iI,
        error: II
      })
    }

    function ji(II, JI, iI) {
      const pI = {
        delayMs: String(JI),
        wasmBuild: iI.wasm,
        clientVersion: iI.client
      };
      II instanceof GI.h && (pI.status = String(II.status));
      return TJ({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: vI,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: pI,
        error: II
      })
    }

    function oi(II, JI) {
      const iI = {
        wasmBuild: JI.wasm,
        clientVersion: JI.client
      };
      return TJ({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: nI.L,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: iI,
        error: II
      })
    }

    function fi(II, JI) {
      const iI = {
        wasmBuild: JI.wasm,
        clientVersion: JI.client
      };
      return TJ({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: pJ,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: iI,
        error: II
      })
    }

    function si(II, JI, iI, pI) {
      const rI = {
        wasmBuild: pI.wasm,
        clientVersion: pI.client
      };
      return TJ({
        kind: "texturePackKeptOut",
        code: (0, kI.e)("wasm", II, JI),
        site: rJ,
        fatal: !1,
        message: JI.detail,
        details: rI,
        error: iI
      })
    }

    function ti(II, JI) {
      const {
        frames: iI,
        acks: pI,
        mask: rI,
        outcome: mI
      } = II, EI = {
        frames: String(iI),
        acks: String(pI),
        mask: String(rI),
        outcome: null !== mI && void 0 !== mI ? mI : "resynced",
        wasmBuild: JI.wasm,
        clientVersion: JI.client
      };
      return TJ({
        kind: "recovered",
        code: "rejoined" === mI ? "CORE-eventOverflowRejoin" : "failed" === mI ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: JJ,
        fatal: !1,
        message: `the event buffer refused records in ${iI} frames`,
        details: EI
      })
    }

    function Si(II, JI, iI) {
      return TJ({
        kind: "recovered",
        code: "CORE-workerLost",
        site: II,
        fatal: !1,
        message: `a ${II} worker was lost`,
        details: {
          reason: JI,
          wasmBuild: iI.wasm,
          clientVersion: iI.client
        }
      })
    }

    function Ti(II, JI, iI, pI) {
      const rI = {
          reason: II,
          pageBuild: pI.build,
          pageAgeMin: String(Math.floor(pI.ageMs / 6e4)),
          wasmBuild: iI.wasm,
          clientVersion: iI.client
        },
        mI = JI ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return TJ({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: nI.L,
        fatal: !1,
        message: mI,
        details: rI
      })
    }

    function di(II, JI, iI) {
      const pI = {
        wasmBuild: iI.wasm,
        clientVersion: iI.client
      };
      return TJ({
        kind: "recovered",
        code: II,
        site: nI.s,
        fatal: !1,
        message: JI,
        details: pI
      })
    }

    function ai(II, JI) {
      const iI = {
        lastReason: II,
        wasmBuild: JI.wasm,
        clientVersion: JI.client
      };
      return TJ({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: nI.L,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: iI
      })
    }

    function Oi(II, JI, iI) {
      return TJ({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: nI.q,
        fatal: !1,
        message: `${(0,bI.t)(II)}: the session shed load`,
        details: {
          cause: II,
          ...JI,
          wasmBuild: iI.wasm,
          clientVersion: iI.client
        }
      })
    }

    function Yi(II, JI, iI, pI) {
      var rI, mI;
      return {
        game: II,
        cause: JI,
        census: null === iI ? "none" : JSON.stringify(iI),
        gpu: null !== (rI = null === (mI = (0, ZI.w)()) || void 0 === mI ? void 0 : mI.renderer) && void 0 !== rI ? rI : "",
        browser: (0, DI.B)(),
        wasmBuild: pI.wasm,
        clientVersion: pI.client
      }
    }

    function Ri(II, JI, iI, pI) {
      const rI = (0, DI.E)(),
        mI = {
          ...Yi(II, JI, iI, pI),
          renderWarned: String(rI)
        },
        EI = `first view drew no whole terrain in ${oI.e/1e3} s, ${JI}${rI?", render warned":""}`;
      return TJ({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: mJ,
        fatal: !1,
        message: EI,
        details: mI
      })
    }

    function Qi(II, JI, iI, pI, rI) {
      const mI = {
          ...Yi(II, iI.cause, pI, rI),
          waitedMs: String(Math.round(JI.waitedMs)),
          visibleMs: String(Math.round(JI.visibleMs)),
          drawnMs: String(Math.round(JI.drawnMs)),
          frames: String(JI.frames),
          renderPending: String(iI.renderPending),
          viewWait: null === iI.wait ? "none" : iI.wait.slice(0, 6).join(",")
        },
        EI = (0, CI.i)(JI, iI);
      return TJ({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: mJ,
        fatal: !1,
        message: EI,
        details: mI
      })
    }

    function Ui(II, JI, iI, pI) {
      var rI, mI;
      const EI = {
          game: II,
          step: JI.step,
          end: JI.end,
          matchmaking: String(iI.matchmaking),
          pack: String(iI.pack),
          videoAd: iI.videoAd,
          stepVisibleMs: String(Math.round(JI.stepVisibleMs)),
          visibleMs: String(Math.round(JI.visibleMs)),
          stepWaitedMs: String(Math.round(JI.stepWaitedMs)),
          waitedMs: String(Math.round(JI.waitedMs)),
          hides: String(JI.hides),
          seenMs: String(Math.round(JI.seenMs)),
          rafs: String(JI.rafs),
          timers: String(JI.timers),
          timerGapMs: String(Math.round(JI.timerGapMs)),
          gpu: null !== (rI = null === (mI = (0, ZI.w)()) || void 0 === mI ? void 0 : mI.renderer) && void 0 !== rI ? rI : "",
          browser: (0, DI.B)(),
          wasmBuild: pI.wasm,
          clientVersion: pI.client
        },
        gI = (0, FI.g)(JI, iI);
      return TJ({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: mJ,
        fatal: !1,
        message: gI,
        details: EI
      })
    }

    function li(II, JI, iI, pI, rI) {
      const mI = (0, HI.e)(),
        EI = (0, HI.c)(II, JI, iI, pI, mI),
        gI = {
          gpuModel: mI,
          wasmBuild: rI.wasm,
          clientVersion: rI.client
        };
      return TJ({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: EJ,
        fatal: !1,
        message: EI,
        details: gI
      })
    }
    const vi = "pixel_n_change";

    function zi(II, JI, iI, pI) {
      const rI = "CORE-pixelNChange";
      (0, gI.logClientMeasurement)(vi, pI, {
        ...iI,
        code: rI,
        message: JI
      });
      const mI = {
        ...iI,
        ...Object.fromEntries(Object.entries(pI).map((II => {
          let [JI, iI] = II;
          return [JI, String(iI)]
        })))
      };
      return TJ({
        kind: "pixelNChange",
        code: rI,
        site: MJ,
        fatal: !1,
        message: JI,
        details: mI,
        instance: II,
        toTransport: !1
      })
    }

    function Bi(II, JI, iI) {
      return TJ({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: II,
        fatal: !1,
        message: `a ${II} worker did not start`,
        details: {
          waitedMs: String(Math.round(JI)),
          wasmBuild: iI.wasm,
          clientVersion: iI.client
        }
      })
    }

    function Ip(II, JI, iI) {
      return TJ({
        kind: "recovered",
        code: "CORE-replayFault",
        site: II,
        fatal: !1,
        message: `the replay's ${II} failed`,
        details: {
          wasmBuild: iI.wasm,
          clientVersion: iI.client
        },
        error: JI
      })
    }

    function Jp(II, JI) {
      const iI = {
          wasmBuild: JI.wasm,
          clientVersion: JI.client
        },
        pI = II instanceof Error ? II.message : String(II);
      return TJ({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: wJ,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: iI,
        instance: pI,
        error: II
      })
    }
    const ip = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function pp(II) {
      if (0 === II) return "none";
      const JI = [60, 600, 3600].find((JI => II < JI));
      return void 0 === JI ? "ge3600" : `lt${JI}`
    }

    function rp(II, JI) {
      return null === II ? "unbound" : (0, qI.m)(JI - II)
    }
    const mp = ["first", "second", "third"];

    function Ep(II, JI) {
      var iI;
      let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [rI > 0 ? `hidden restore ${null!==(iI=mp[rI-1])&&void 0!==iI?iI:(0,LI.c)(String(rI))}` : "", 0 !== (II & PI.K.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (II & PI.K.LINKS_RUNNING) ? "links running" : "", `frames ${(0,LI.c)(pp(II&PI.K.FRAMES))}`, `up ${(0,LI.c)(rp(JI,pI))}`].filter(Boolean).join(", ")
    }
    const gp = ", reloading on webgpu after a hidden gpu process kill";

    function wp(II, JI, iI) {
      const pI = "lost" === JI && void 0 !== iI ? ` (${iI})` : "";
      return `the ${II} ${ip[JI]}${pI}`
    }
    const Mp = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function xp(II, JI, iI, pI) {
      var rI;
      let {
        restoreLost: mI = !1,
        adapterRemembered: EI = !1,
        hiddenKillRetry: gI = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, wI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const MI = null === iI || void 0 === iI ? void 0 : iI.message,
        uI = "pipeline_failed" === JI ? JI : iI instanceof cI.d ? "timeout" : (0, qI.v)("frames_refused" === JI, "string" === typeof MI ? MI : "", "destroyed" === Pp(iI)),
        xI = null === pI.boundAtMs ? "unbound" : `up${(0,qI.i)(wI-pI.boundAtMs)}`,
        kI = null === pI.adapter ? "no adapter" : (0, qI.s)(pI.adapter),
        eI = `${!0===pI.indirectHangs?" ih":""}${!0===pI.restoresSkipped?" nr":""}${mI?" rl":""}${EI?" ar":""}${gI?" hk":""}`,
        PI = `${uI} ${(0,cI.h)()?"hidden":"visible"} ${xI}${eI} ${kI}`;
      if ("webgpu" !== II || "lost" !== JI && "frames_refused" !== JI) return {
        detail: PI,
        count: void 0
      };
      return {
        detail: PI,
        count: {
          errorKind: "render_lost",
          error: new Error(PI),
          code: (0, qI.B)(uI, null !== (rI = pI.boundAtMs) && void 0 !== rI ? rI : wI, wI).code,
          fields: {
            renderBackend: aI.d.webgpu
          }
        }
      }
    }

    function kp(II, JI, iI) {
      const {
        count: pI
      } = xp("webgpu", II, JI, iI);
      void 0 !== pI && OJ(pI)
    }
    const ep = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Pp(II) {
      var JI;
      return null !== (JI = II instanceof Error ? II.reason : void 0) && void 0 !== JI ? JI : ""
    }

    function Dp(II, JI, pI) {
      var rI, mI, EI, gI, wI;
      let {
        from: uI,
        cause: xI = "lost",
        restoreLost: kI = !1,
        adapterRemembered: eI = !1,
        error: PI,
        context: XI = Mp,
        session: HI = ep,
        hiddenRestores: ZI = 0,
        hiddenKillRetry: KI = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, yI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: cI,
        count: nI
      } = xp(II, xI, PI, XI, {
        restoreLost: kI,
        adapterRemembered: eI,
        hiddenKillRetry: KI
      }, yI), CI = {
        reloadFrom: null !== uI && void 0 !== uI ? uI : "",
        losses: String(JI),
        cause: xI,
        detail: cI,
        vendor: null !== (rI = null === (mI = XI.adapter) || void 0 === mI ? void 0 : mI.vendor) && void 0 !== rI ? rI : "",
        architecture: null !== (EI = null === (gI = XI.adapter) || void 0 === gI ? void 0 : gI.architecture) && void 0 !== EI ? EI : "",
        indirectHangs: String(XI.indirectHangs),
        restoresSkipped: String(XI.restoresSkipped),
        restoreLost: String(kI),
        adapterRemembered: String(eI),
        lossReason: Pp(PI),
        hiddenRestores: String(ZI),
        hiddenKillRetry: String(KI),
        samples: String(HI.samples),
        sunShadows: String(HI.sunShadows),
        renderDistance: String(HI.renderDistance),
        gpuFamily: null !== (wI = (0, MI.g)()) && void 0 !== wI ? wI : "",
        browser: (0, DI.B)(),
        siteUsed: hI.siteUsed,
        wasmBuild: pI.wasm,
        clientVersion: pI.client
      }, FI = "webgpu" !== II && void 0 !== uI ? function(II, JI, iI, pI) {
        return `: ${II}, ${JI?"restore lost":"not restored"}, up ${(0,LI.c)(rp(iI,pI))}`
      }(uI, kI, XI.boundAtMs, yI) : "", NI = KI ? gp : "", AI = `${wp(II,xI)}${FI}${NI}`, VI = TJ({
        kind: "recovered",
        code: "CORE-renderLost",
        site: BI,
        fatal: !1,
        message: AI,
        details: CI,
        error: PI,
        countAs: nI
      });
      return QJ("ga", (async () => {
        const {
          logError: JI
        } = await Promise.resolve().then((() => iI(5944))), pI = `${qI.e["webgpu"===II?"WebGPU":"WebGL2"]}\n Error: ${cI}`;
        JI("warning", pI), JI("error", pI)
      })), VI
    }

    function Lp(II, JI) {
      var iI, pI;
      const rI = null === II.name ? "TEXTURE-sources" : null === II.url ? "TEXTURE-nourl" : II.error instanceof fI.b ? `TEXTURE-${II.error.status}` : "TEXTURE-network",
        mI = null === II.name ? "terrain textures could not load" : `terrain texture ${II.name} could not load`,
        EI = {
          texture: null !== (iI = II.name) && void 0 !== iI ? iI : "",
          url: null !== (pI = II.url) && void 0 !== pI ? pI : "",
          wasmBuild: JI.wasm,
          clientVersion: JI.client
        };
      return TJ({
        kind: "terrainTexture",
        code: rI,
        site: nI.H,
        fatal: !1,
        message: mI,
        details: EI,
        error: II.error
      })
    }
    const Xp = {
      previewAnimations: {
        site: IJ,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: iJ,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Hp(II, JI, iI, pI) {
      const {
        site: rI,
        prefix: mI,
        name: EI
      } = Xp[II], {
        stage: gI,
        error: wI
      } = iI;
      return TJ({
        kind: II,
        code: "decode" === gI ? null === wI ? `${mI}-decode` : `${mI}-trap` : wI instanceof GI.h ? `${mI}-${wI.status}` : `${mI}-network`,
        site: rI,
        fatal: !1,
        message: "decode" === gI ? `${EI} did not decode` : `${EI} could not load`,
        details: {
          url: JI,
          wasmBuild: pI.wasm,
          clientVersion: pI.client
        },
        error: wI
      })
    }
    const qp = "staleBuild";

    function hp(II, JI, iI) {
      const pI = {
          failedSite: II.site,
          url: II.url,
          from: II.from,
          sameBuild: String(II.from === JI),
          reloadMs: String(Math.max(0, Date.now() - II.at)),
          wasmBuild: iI.wasm,
          clientVersion: iI.client
        },
        rI = `reloaded into a newer build after ${II.site} failed to load: ${II.error}`;
      return TJ({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: qp,
        fatal: !1,
        message: rI,
        details: pI
      })
    }
  },
  41991: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      g: () => mI,
      h: () => EI
    });
    var pI = iI(41565);
    const rI = {
      horizontal: 2,
      vertical: 2
    };

    function mI(II) {
      return II()
    }

    function EI(II, JI) {
      return null === JI ? II : {
        horizontal: Math.min(II.horizontal, JI.horizontal),
        vertical: Math.min(II.vertical, JI.vertical)
      }
    }
    class gI {
      constructor(II, JI, iI, pI) {
        let mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = II, this.signals = JI, this.clock = iI, this.onCeiling = pI, this.log = mI, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = II => this.pacing() || this.held ? new Promise(((JI, iI) => {
          this.queue.push((() => {
            let pI;
            try {
              pI = II()
            } catch (rI) {
              pI = Promise.reject(rI)
            }
            return pI.then(JI, iI)
          })), this.pump()
        })) : II(), this.ceiling = II ? {
          ...rI
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const II = this.reachableTarget();
        this.setCeiling(null !== II && wI(rI, II) ? null : {
          ...rI
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (II ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(II) {
        this.target = {
          ...II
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
          generation: II
        } = this;
        return JI => II !== this.generation ? new Promise((() => {})) : this.pace(JI)
      }
      check() {
        if (null === this.joinedAt) return;
        const II = this.clock.now(),
          JI = II - this.joinedAt,
          iI = JI >= 36e4,
          pI = iI ? !this.gcHigh() : this.calm();
        JI >= 3e4 && this.signals.markBaseline(), II - this.lastLogAt >= 3e4 && (this.lastLogAt = II, this.logState(JI)), !this.loadsReleased && JI >= 18e4 && pI && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(JI/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: rI
        } = this, mI = this.reachableTarget(), EI = this.signals.sheds() > this.shedsAtJoin;
        if (EI && null !== rI && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(JI/1e3)} s after the join`)), null !== rI && null !== mI && !EI && pI && JI >= 9e4 && II - this.lastStepAt >= 3e4) {
          var gI;
          const pI = function(II, JI) {
            return II.horizontal < JI.horizontal ? {
              horizontal: II.horizontal + 1,
              vertical: II.vertical
            } : II.vertical < JI.vertical ? {
              horizontal: II.horizontal,
              vertical: II.vertical + 1
            } : null
          }(rI, mI);
          null === pI ? (this.lastStepAt = II, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(JI/1e3)} s after the join`)) : (iI || (null !== (gI = this.signals.headroomBytes()) && void 0 !== gI ? gI : 1) > 0) && (this.lastStepAt = II, this.rings++, this.setCeiling(wI(pI, mI) ? null : pI), this.log(`ring ${this.rings} up: render distance [${pI.horizontal}, ${pI.vertical}] of [${mI.horizontal}, ${mI.vertical}], ${Math.round(JI/1e3)} s after the join${iI?" (backstop)":""}`))
        }
        var MI;
        if (this.loadsReleased && (null === this.ceiling || EI)) return this.log(`done ${Math.round(JI/1e3)} s after the join: rings ${this.rings}`), null === (MI = this.stopCheck) || void 0 === MI || MI.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var II;
        null === (II = this.stopCheck) || void 0 === II || II.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(II) {
        const JI = this.signals.gc(),
          iI = this.signals.headroomBytes(),
          rI = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(II/1e3)} s: rings ${this.rings}, ceiling ${rI}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===JI?"-":JI.full30s}${!0===(null===JI||void 0===JI?void 0:JI.high)?" high":""}, headroom ` + (null === iI ? "-" : `${Math.round(iI/pI.f)} MiB`))
      }
      snapshot() {
        var II, JI;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (II = null === (JI = this.ceiling) || void 0 === JI ? void 0 : JI.horizontal) && void 0 !== II ? II : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const II = this.signals.gc();
        return null === II || II.full30s <= 1 && !II.high
      }
      gcHigh() {
        var II;
        return !0 === (null === (II = this.signals.gc()) || void 0 === II ? void 0 : II.high)
      }
      setCeiling(II) {
        this.ceiling = II, this.onCeiling(null === II ? null : {
          ...II
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var II, JI, iI;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (II = this.stopCheck) || void 0 === II || II.call(this), this.stopCheck = null, null !== this.ceiling && (JI = this.ceiling, iI = rI, JI.horizontal === iI.horizontal && JI.vertical === iI.vertical) || this.setCeiling({
          ...rI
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
        const II = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!II || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const II = this.clock.now();
            if (this.pressureSince ??= II, II - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const II = this.queue.shift();
          if (void 0 === II) return;
          this.start(II)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var II;
        null === (II = this.stopPump) || void 0 === II || II.call(this), this.stopPump = null
      }
      start(II) {
        this.running++;
        const {
          generation: JI
        } = this;
        let iI = !1,
          pI = null;
        const rI = () => {
          var II;
          iI || (iI = !0, null === (II = pI) || void 0 === II || II(), JI === this.generation && (this.running--, this.pump()))
        };
        pI = this.clock.after(1e4, rI), II().finally(rI)
      }
    }

    function wI(II, JI) {
      return JI.horizontal <= II.horizontal && JI.vertical <= II.vertical
    }
  },
  41930: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      e: () => rI,
      g: () => EI,
      k: () => wI
    });
    var pI = iI(7864);
    const rI = 3e4,
      mI = 900;

    function EI(II, JI) {
      const iI = null === II ? 0 : JI - II;
      return iI <= mI ? iI : 0
    }
    class gI {
      constructor(II) {
        this.qx = II, this.waitedMs = 0, this.lastMs = null
      }
      frame(II, JI) {
        return !!JI || (this.waitedMs += EI(this.lastMs, II), this.lastMs = II, !(this.waitedMs < rI) && (this.qx(), !0))
      }
    }

    function wI(II, JI) {
      return 0 === (II & pI.Y.ChunkRequested) ? "no_chunk_request" : 0 === (II & pI.Y.ChunkStored) ? "chunk_not_stored" : 0 === (II & pI.Y.MeshLanded) ? "not_meshed" : null === JI ? "no_frame_drawn" : 0 === JI.terrainParts ? "no_terrain_parts" : JI.terrainCompiling > 0 ? "terrain_compiling" : JI.terrainOpaque + JI.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41921: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      d: () => EI,
      e: () => xI,
      i: () => uI,
      j: () => MI
    });
    var pI = iI(946),
      rI = iI(41930);
    const mI = ["view", "startup", "skipped"];

    function EI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
      return 0 === II.clientWidth || 0 === II.clientHeight || 0 === JI.width || 0 === JI.height
    }

    function gI(II) {
      if (null === II) return "none";
      const [JI, iI, pI, rI] = II, mI = [
        ["link", JI],
        ["terrain", iI],
        ["held", pI],
        ["other", rI]
      ];
      let EI = "none",
        gI = 0;
      for (const [wI, MI] of mI) MI > gI && (EI = wI, gI = MI);
      return EI
    }
    class wI {
      constructor(II) {
        this.gap = II, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(II, JI) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = II, JI || this.pageShown(II))
      }
      pageShown(II) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = II, this.gap.restart(II))
      }
      animationFrame(II, JI, iI) {
        !this.open || null === this.visibleFromMs || II <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === JI ? this.gap.paced() : "skipped" === JI ? this.undrawn.skipped++ : "none" === JI && this.undrawn[iI ? "startup" : "view"]++)
      }
      frame(II) {
        this.open && (this.drawnMs += (0, rI.g)(this.lastFrameMs, II), this.lastFrameMs = II, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(II, JI) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === II) return this.gap.stop(), null;
        const iI = null === this.visibleFromMs ? null : this.gap.words(!1, JI);
        return this.gap.stop(), {
          end: II,
          waitedMs: Math.max(JI - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(JI - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: iI
        }
      }
    }

    function MI(II) {
      return II < 5e3 ? "brief" : II < 15e3 ? "short" : II < 6e4 ? "long" : "very_long"
    }

    function uI(II, JI) {
      var iI, pI;
      const rI = [...null === II.page ? [] : II.page.split(" "), ...mI.filter((JI => II.undrawn[JI] > 0)).map((II => `undrawn:${II}`)), ...JI.canvasEmpty ? ["canvas:empty"] : []];
      return xI([
        ["", `first view unshown, ${JI.cause}, ended ${II.end}`],
        [", ", 0 === II.visibleMs ? "visible none" : `visible ${MI(II.visibleMs)}`],
        [", ", 0 === II.frames ? "no frames" : `drew ${MI(II.drawnMs)}`], ...rI.map(((II, JI) => [0 === JI ? ", " : " ", II])), [", ", `waited ${MI(II.waitedMs)}`],
        [", ", JI.bound ? "bound" : "unbound"], ...JI.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", JI.startupLoaded ? "startup in" : "startup out"],
        [", ", JI.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${gI(JI.wait)}${(null!==(iI=null===(pI=JI.wait)||void 0===pI?void 0:pI[4])&&void 0!==iI?iI:0)>0?" gapped":""}`]
      ])
    }

    function xI(II) {
      let JI = "";
      for (const [iI, rI] of II) {
        const II = JI + iI + rI;
        if (II.length > pI.qb) break;
        JI = II
      }
      return JI
    }
  },
  41948: (II, JI, iI) => {
    iI.d(JI, {
      A: () => PI,
      c: () => pI,
      g: () => XI,
      i: () => DI,
      l: () => LI,
      n: () => kI,
      q: () => eI,
      u: () => uI,
      y: () => xI
    });
    class pI extends Error {
      constructor(II) {
        super(`the join's code did not load: ${II instanceof Error?II.message:String(II)}`, {
          cause: II
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === II || void 0 === II ? void 0 : II.request
      }
    }
    let rI = null,
      mI = null,
      EI = null;
    const gI = [];
    let wI = null;

    function MI(II, JI) {
      try {
        II(JI)
      } catch (iI) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", iI)
      }
    }

    function uI() {
      return wI
    }

    function xI(II) {
      null === wI ? gI.push(II) : MI(II, wI)
    }

    function kI(II) {
      return rI ??= Promise.all([iI.e(137), iI.e(103), iI.e(211), iI.e(110), iI.e(253), iI.e(292), iI.e(135), iI.e(310), iI.e(290), iI.e(130), iI.e(349), iI.e(350), iI.e(114), iI.e(115), iI.e(61), iI.e(128), iI.e(220), iI.e(335), iI.e(166), iI.e(329), iI.e(351), iI.e(84)]).then((() => iI(46996))).then((JI => {
        JI.loadAudio(II), wI = JI;
        for (const II of gI.splice(0)) MI(II, JI);
        return JI
      })).catch((II => {
        throw rI = null, II
      })), rI
    }
    async function eI(II, JI) {
      try {
        const iI = await kI(II);
        await iI.loadClientGame(JI)
      } catch (iI) {
        throw new pI(iI)
      }
    }

    function PI(II, JI) {
      mI = {
        running: II,
        shell: JI
      }
    }

    function DI() {
      return EI
    }
    async function LI(II) {
      const JI = mI;
      if ((null === JI || void 0 === JI ? void 0 : JI.running) !== II) throw new Error("the core's session has ended");
      const iI = await kI(JI.shell.audio).catch((II => {
        throw new pI(II)
      }));
      if (null !== EI) return EI;
      if (mI !== JI || II.isStopped) throw new Error("the core stopped while the game code loaded");
      if (EI = iI.startGameHost(II, JI.shell), null === EI) throw new Error("the core's shared tables didn't read, so the game can't start");
      return EI
    }

    function XI() {
      null !== EI && (null !== wI ? wI.endGameHost(EI) : EI.closeGame()), EI = null, mI = null
    }
  },
  41952: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      c: () => mI,
      g: () => EI,
      i: () => rI,
      j: () => eI,
      m: () => uI,
      q: () => wI,
      r: () => kI,
      v: () => xI,
      z: () => gI
    });
    var pI = iI(2527);
    const rI = new Uint8Array([12]),
      mI = 2e3,
      EI = 257;

    function gI(II) {
      const JI = new Uint8Array(4);
      return new DataView(JI.buffer).setUint32(0, II, !0), JI
    }
    class wI extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class MI extends Error {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(II), this.stage = JI, this.code = iI, this.serverText = pI, this.socketOpened = rI, this.name = "JoinError"
      }
    }
    class uI extends Error {
      constructor(II) {
        super(II), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class xI extends Error {
      constructor(II) {
        super((0, pI.f)(II), {
          cause: II
        }), this.name = "TrafficCheckError"
      }
    }
    class kI extends Error {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(II, {
          cause: iI
        }), this.networkLost = JI, this.httpStatus = pI, this.name = "SeatRequestError"
      }
    }
    class eI extends Error {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(II), this.code = JI, this.serverText = iI, this.name = "MatchmakeError"
      }
    }
  },
  41956: (II, JI, iI) => {
    iI.d(JI, {
      d: () => LI,
      g: () => XI,
      e: () => DI
    });
    var pI = iI(5022),
      rI = iI(3512),
      mI = iI(12627),
      EI = iI(9666),
      gI = iI(41958);
    const wI = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      MI = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function uI(II, JI) {
      if (II instanceof EI.f) return {
        at: wI[JI],
        code: 0
      };
      const iI = (0, mI.f)(II),
        pI = "number" === typeof iI ? iI : 0;
      return null !== (0, gI.f)(pI).name ? {
        at: "refused",
        code: pI
      } : {
        at: MI[JI],
        code: pI
      }
    }
    var xI = iI(41952),
      kI = iI(41967);
    const eI = "seat reservation expired.",
      PI = "early_leave";

    function DI(II) {
      if (II instanceof EI.f) return "expected";
      if (II instanceof xI.r) return II.networkLost ? "expected" : "unrecognised";
      if (II instanceof xI.b) {
        if ("closed" === II.stage && (0 === II.code || (0, rI.e)(II.code))) return "expected";
        if ("roomError" === II.stage && (II.serverText === eI || II.serverText === PI)) return "expected"
      }
      return II instanceof xI.b || II instanceof xI.j ? null === (0, gI.f)(II.code).name ? "unrecognised" : "known" : (0, pI.f)(II) ? "expected" : II instanceof xI.v || II instanceof kI.e ? "known" : "unrecognised"
    }

    function LI(II) {
      return II instanceof EI.f ? "timedOut" : "expected" !== DI(II) || (0, pI.f)(II) || II instanceof xI.b && 1001 === II.code ? void 0 : "failed"
    }

    function XI(II) {
      return II instanceof xI.b && "attach" !== II.stage ? uI(II, "closed" !== II.stage || II.socketOpened ? "socket" : "socket_unopened") : II instanceof xI.r ? {
        at: "seat_lost",
        code: II.httpStatus
      } : II instanceof xI.j || II instanceof EI.f ? uI(II, II instanceof EI.f ? II.leg : "seat") : void 0
    }
  },
  41969: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI,
      f: () => kI,
      j: () => xI
    });
    var pI = iI(32);
    const rI = "wasmJoinWarm",
      mI = 8,
      EI = 64;

    function gI(II) {
      return "number" === typeof II && Number.isInteger(II) && II >= 0 && II <= 4294967295
    }

    function wI(II) {
      if ("object" !== typeof II || null === II) return !1;
      const {
        game: JI,
        codes: iI
      } = II;
      return "string" === typeof JI && "" !== JI && Array.isArray(iI) && iI.every(gI)
    }

    function MI(II) {
      const JI = II.getItem(rI);
      return Array.isArray(JI) ? JI.filter(wI).slice(0, mI) : []
    }

    function uI(II) {
      var JI;
      const iI = MI(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.g),
        rI = null === II ? iI[0] : iI.find((JI => JI.game === II));
      return Uint32Array.from(null !== (JI = null === rI || void 0 === rI ? void 0 : rI.codes.slice(0, EI)) && void 0 !== JI ? JI : [])
    }

    function xI() {
      var II, JI;
      return null !== (II = null === (JI = MI(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pI.g)[0]) || void 0 === JI ? void 0 : JI.game) && void 0 !== II ? II : null
    }

    function kI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.g;
      const wI = Array.from(JI).filter(gI).slice(0, EI);
      if ("" === II || 0 === wI.length) return;
      const uI = MI(iI).filter((JI => JI.game !== II));
      iI.setItem(rI, [{
        game: II,
        codes: wI
      }, ...uI].slice(0, mI))
    }
  },
  41984: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI,
      g: () => uI,
      k: () => PI,
      o: () => kI
    });
    var pI = iI(3461),
      rI = iI(7856),
      mI = iI(41991),
      EI = iI(41994),
      gI = iI(42e3),
      wI = iI(41570);
    const MI = 395,
      uI = 2147483648,
      xI = new Uint8Array(0);
    class kI extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class eI extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class PI {
      constructor(II, JI, iI) {
        var pI, rI, gI, wI, MI;
        let uI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = II, this.onFailure = iI, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Px = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const xI = null !== (pI = uI.pace) && void 0 !== pI ? pI : mI.g,
          kI = null !== (rI = uI.fetchFile) && void 0 !== rI ? rI : II => (0, EI.h)(II);
        this.fetchFile = II => xI((() => kI(II))), this.build = (II, iI) => xI((() => JI(II, iI))), this.onWritten = null !== (gI = uI.onWritten) && void 0 !== gI ? gI : null, this.onTaken = null !== (wI = uI.onTaken) && void 0 !== wI ? wI : null, this.onPackFileFailed = null !== (MI = uI.onPackFileFailed) && void 0 !== MI ? MI : null, this.startupLeft = new Set(II.startup);
        for (const mI of II.startup) this.request(mI)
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
      drawnUrl(II) {
        return this.drawn.get(II)
      }
      request(II) {
        const JI = this.pending.get(II);
        if (!0 === (null === JI || void 0 === JI ? void 0 : JI.ask)) return;
        const iI = this.Ax(II, !0);
        iI.recheck = void 0 !== JI;
        const pI = this.drawn.get(II);
        if (void 0 !== pI) return iI.held = !0, iI.recheck = !0, void this.fetch(II, iI, pI);
        this.fetchWanted(II, iI)
      }
      async refresh() {
        const II = ++this.refreshes,
          JI = new Set;
        for (const mI of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const II of mI) 0 === (II & EI.f) && JI.add(II);
        const iI = [...JI];
        let pI;
        try {
          pI = await Promise.all(iI.map((II => this.wanted(II))))
        } catch {
          return null
        }
        if (II !== this.refreshes) return null;
        const rI = {
          resent: 0,
          refetched: 0,
          delivered: iI.filter((II => this.drawn.has(II))).length
        };
        return iI.forEach(((II, JI) => {
          const {
            url: iI,
            inPlaceOf: mI
          } = pI[JI], EI = this.pending.get(II);
          if (void 0 !== EI) {
            if (EI.held || void 0 === EI.url) return void(EI.recheck = !0);
            if (EI.url === iI) return;
            rI.refetched++;
            const JI = this.Ax(II, EI.ask);
            return JI.recheck = EI.recheck, void this.fetch(II, JI, iI, mI)
          }
          const gI = this.written.get(II);
          void 0 === gI ? this.drawn.get(II) !== (null !== iI && void 0 !== iI ? iI : void 0) && (rI.resent++, this.fetch(II, this.Ax(II, !1), iI, mI)) : gI.url !== (null !== iI && void 0 !== iI ? iI : "") && (gI.attempt.recheck = !0)
        })), rI
      }
      taken(II, JI) {
        const iI = new Set,
          pI = new Set;
        for (const rI of Array.from(JI)) 0 === (rI & uI) ? iI.add(rI) : pI.add((rI & ~uI) >>> 0);
        for (const [rI, mI] of this.written) mI.seq > II || (this.written.delete(rI), iI.has(mI.seq) ? this.refusedFile(rI, mI) : this.takenFile(rI, mI, !mI.empty && !pI.has(mI.seq)))
      }
      takenFile(II, JI, iI) {
        const {
          attempt: pI
        } = JI;
        if (iI) {
          var rI;
          this.drawn.set(II, JI.url), this.undrawn.delete(II), void 0 !== pI.inPlaceOf ? this.refusedPack.set(II, pI.inPlaceOf) : pI.held || this.refusedPack.delete(II), null === (rI = this.onTaken) || void 0 === rI || rI.call(this, II, !0);
          const iI = this.pending.get(II);
          if (!0 === (null === iI || void 0 === iI ? void 0 : iI.held) && iI.url !== JI.url) {
            const iI = this.Ax(II, !0);
            iI.held = !0, iI.recheck = !0, this.fetch(II, iI, JI.url)
          }
        } else {
          var mI;
          this.drawn.has(II) || this.undrawn.add(II), null === (mI = this.onTaken) || void 0 === mI || mI.call(this, II, !1)
        }
        pI.recheck && this.resendIfChanged(II)
      }
      refusedFile(II, JI) {
        var iI, pI;
        if (null === (iI = this.onTaken) || void 0 === iI || iI.call(this, II, !1), this.refusedPack.set(II, JI.url), this.pending.has(II)) return void(null === (pI = this.onPackFileFailed) || void 0 === pI || pI.call(this, II, DI(JI.url)));
        const rI = this.Ax(II, JI.attempt.ask);
        rI.recheck = JI.attempt.recheck, this.afterRefusal(II, rI, JI.url)
      }
      async afterRefusal(II, JI, iI) {
        var pI;
        let rI;
        try {
          rI = await this.wanted(II)
        } catch (mI) {
          return void(this.pending.get(II) === JI && this.giveUp(II, JI, iI, mI))
        }
        this.pending.get(II) === JI && (rI.inPlaceOf !== iI ? JI.ask || (null !== (pI = rI.url) && void 0 !== pI ? pI : void 0) !== this.drawn.get(II) ? this.fetch(II, JI, rI.url, rI.inPlaceOf) : this.pending.delete(II) : this.fallBack(II, JI, iI, DI(iI)))
      }
      Ax(II, JI) {
        const iI = {
          url: void 0,
          ask: JI,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(II, iI);
        for (let pI = this.ready.length - 1; pI >= 0; pI--) this.ready[pI].file === II && this.ready.splice(pI, 1);
        return iI
      }
      async wanted(II) {
        const JI = await this.files.url(II);
        return null !== JI && this.refusedPack.get(II) === JI ? {
          url: await this.files.shippedUrl(II),
          inPlaceOf: JI
        } : {
          url: JI,
          inPlaceOf: void 0
        }
      }
      fetchWanted(II, JI) {
        const iI = this.files.url(II);
        iI instanceof Promise ? iI.then((iI => {
          this.fetchFound(II, JI, iI)
        }), (iI => {
          this.pending.get(II) === JI && this.giveUp(II, JI, "", iI)
        })) : this.fetchFound(II, JI, iI)
      }
      fetchFound(II, JI, iI) {
        null !== iI && this.refusedPack.get(II) === iI ? Promise.resolve(this.files.shippedUrl(II)).then((pI => {
          this.fetch(II, JI, pI, iI)
        }), (pI => {
          this.pending.get(II) === JI && this.giveUp(II, JI, iI, pI)
        })) : this.fetch(II, JI, iI)
      }
      fetch(II, JI, iI, pI) {
        this.pending.get(II) === JI && (JI.url = iI, JI.inPlaceOf = pI, null !== iI ? this.load(II, JI, iI) : this.buildFile(II, JI, "", xI))
      }
      load(II, JI, iI) {
        const pI = this.Px.get(II);
        (null === pI || void 0 === pI ? void 0 : pI.url) !== iI ? this.fetchFile(iI).then((pI => {
          var rI, mI;
          this.pending.get(II) === JI && (this.keptTotal += pI.byteLength - (null !== (rI = null === (mI = this.Px.get(II)) || void 0 === mI ? void 0 : mI.glb.byteLength) && void 0 !== rI ? rI : 0), this.Px.set(II, {
            url: iI,
            glb: pI
          }), this.buildFile(II, JI, iI, pI))
        }), (pI => {
          this.pending.get(II) === JI && this.fallBack(II, JI, iI, pI)
        })) : this.buildFile(II, JI, iI, pI.glb)
      }
      buildFile(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const mI = pI.byteLength > 0 && (0, EI.i)(iI) ? (II | EI.c) >>> 0 : II;
        this.queueRecord(II, JI, iI, pI, this.build(mI, pI), rI)
      }
      queueRecord(II, JI, iI, pI, mI, EI) {
        mI.then((mI => {
          if (this.pending.get(II) !== JI) return;
          if (rI.s + (0, rI.De)(mI.byteLength) > rI.Sc) return void this.ringRefused(II, JI, iI, new kI(`${LI(iI)}'s record is ${mI.byteLength-gI.d} bytes, past the cmd ring's ${rI.Sc}`), EI);
          const wI = {
            file: II,
            url: iI,
            payload: mI,
            glb: pI,
            attempt: JI
          };
          EI ? this.ready.unshift(wI) : this.ready.push(wI)
        }))
      }
      async fallBack(II, JI, iI, pI) {
        var rI;
        let mI = null,
          EI = pI;
        try {
          mI = await this.files.shippedUrl(II)
        } catch (gI) {
          EI = gI
        }
        this.pending.get(II) === JI && (null !== mI && mI !== iI ? (null === (rI = this.onPackFileFailed) || void 0 === rI || rI.call(this, II, pI), JI.ask || this.drawn.get(II) !== mI ? (JI.url = mI, JI.inPlaceOf = iI, this.load(II, JI, mI)) : this.pending.delete(II)) : this.giveUp(II, JI, iI, EI))
      }
      ringRefused(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, EI.i)(iI) ? this.fallBack(II, JI, iI, pI): this.giveUp(II, JI, iI, pI, rI)
      }
      giveUp(II, JI, iI, rI) {
        let mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: II,
          url: LI(iI),
          error: rI,
          startup: this.startupLeft.has(II)
        }), JI.ask || !this.drawn.has(II) ? (0, pI.L)(rI) ? this.queueRecord(II, JI, iI, xI, Promise.resolve((0, gI.l)(II, (0, wI.j)(rI))), mI) : this.buildFile(II, JI, iI, xI, mI) : this.pending.delete(II)
      }
      async resendIfChanged(II) {
        var JI;
        if (0 !== (II & EI.f)) return;
        let iI;
        try {
          iI = await this.wanted(II)
        } catch {
          return
        }(null !== (JI = iI.url) && void 0 !== JI ? JI : void 0) === this.drawn.get(II) || this.pending.has(II) || this.written.has(II) || this.fetch(II, this.Ax(II, !1), iI.url, iI.inPlaceOf)
      }
      drain(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === II) return;
        let iI = 0,
          pI = 0;
        for (; pI < this.ready.length && iI < 262144;) {
          const EI = this.ready[pI];
          if (this.written.has(EI.file)) {
            pI++;
            continue
          }
          const wI = this.nextSeq;
          new DataView(EI.payload.buffer, EI.payload.byteOffset, EI.payload.byteLength).setUint32(gI.g, wI, !0);
          const xI = EI.attempt.held && EI.glb.byteLength > 0 && this.drawn.get(EI.file) === EI.url;
          if (II(MI, xI ? 1 : 0, EI.payload)) {
            if (this.nextSeq = wI >= uI - 1 ? 1 : wI + 1, this.ready.splice(pI, 1), iI += EI.payload.byteLength, this.pending.delete(EI.file), this.startupLeft.delete(EI.file), this.written.set(EI.file, {
                seq: wI,
                url: EI.url,
                empty: 0 === EI.glb.byteLength,
                attempt: EI.attempt
              }), EI.glb.byteLength > 0) try {
              var rI;
              null === (rI = this.onWritten) || void 0 === rI || rI.call(this, EI.file, EI.glb)
            } catch (mI) {
              console.warn("ModelFeed: reading the file's images failed", mI)
            }
          } else {
            if (null === JI || 0 === EI.glb.byteLength || JI(EI.payload.byteLength)) return;
            this.ready.splice(pI, 1);
            const II = new kI(`${LI(EI.url)}'s record is ${EI.payload.byteLength-gI.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(EI.file, EI.attempt, EI.url, II, !0)
          }
        }
      }
    }

    function DI(II) {
      return new eI(`presentation refused ${LI(II)}`)
    }

    function LI(II) {
      return II.startsWith("data:") ? `${II.slice(0,Math.min(Math.max(II.indexOf(","),5),64))},...` : II
    }
  },
  41994: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      f: () => mI,
      h: () => uI,
      i: () => gI,
      l: () => MI,
      p: () => wI
    });
    var pI = iI(3461),
      rI = iI(6252);
    const mI = 2147483648,
      EI = 1073741824;

    function gI(II) {
      return II.startsWith("data:")
    }

    function wI(II) {
      let {
        onTableFailed: JI,
        packUrl: iI
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const pI = MI();
      pI.catch((II => {
        null === JI || void 0 === JI || JI(II)
      }));
      const rI = async JI => (await pI).fileUrl((JI & ~mI) >>> 0, II);
      return {
        startup: [],
        url: async II => {
          if (iI && 0 === (II & mI)) {
            const JI = await pI,
              rI = JI.filePackName(II),
              mI = null === rI || "lifeform" === JI.fileSource(II) ? null : iI(rI);
            if (null !== mI) return mI
          }
          return rI(II)
        },
        shippedUrl: rI
      }
    }

    function MI() {
      return iI.e(61).then((() => iI(47015)))
    }
    async function uI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return II.startsWith("data:") ? (0, rI.d)(II.slice(II.indexOf(",") + 1), JI) : (0, pI.z)(II, {
        spare: JI
      })
    }
  },
  42e3: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      g: () => MI,
      i: () => PI,
      l: () => kI,
      p: () => xI,
      r: () => eI
    });
    const pI = 826427981,
      rI = 1,
      mI = 2,
      EI = 44,
      gI = 58,
      wI = 8,
      MI = 4;

    function uI(II, JI, iI) {
      const rI = (new TextEncoder).encode(iI),
        mI = wI + 4 * (JI.length + 2),
        EI = new Uint8Array(mI + (rI.byteLength + 3 & -4)),
        gI = new DataView(EI.buffer);
      return gI.setUint32(0, II, !0), gI.setUint32(wI, pI, !0), JI.forEach(((II, JI) => {
        gI.setUint32(wI + 4 * (JI + 1), II, !0)
      })), gI.setUint32(mI - 4, rI.byteLength, !0), EI.set(rI, mI), EI
    }

    function xI(II, JI) {
      return uI(II, [mI], JI)
    }

    function kI(II, JI) {
      return uI(II, [rI, gI], JI)
    }

    function eI(II, JI) {
      return uI(II, [rI, EI], JI)
    }

    function PI(II) {
      const JI = wI;
      if (II.byteLength < JI + 12) return !1;
      const iI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      return iI.getUint32(JI, !0) === pI && iI.getUint32(JI + 4, !0) === rI && iI.getUint32(JI + 8, !0) === EI
    }
  },
  41810: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      g: () => uI,
      i: () => EI,
      l: () => wI
    });
    var pI = iI(41570);
    class rI extends Error {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${II}: the module trapped${iI?" in an earlier call":""}: ${String(JI)}`, {
          cause: JI
        }), this.site = II, this.trap = JI, this.earlier = iI, this.name = "ModuleTrapError", JI instanceof Error && void 0 !== JI.stack && (this.stack = `${this.name}: ${this.message}\n${JI.stack}`)
      }
    }
    const mI = new WeakMap;

    function EI(II) {
      return mI.has(II)
    }

    function gI(II, JI) {
      mI.has(II) || mI.set(II, JI)
    }

    function wI(II, JI) {
      return !!(0, pI.h)(JI) && (gI(II, JI), !0)
    }
    const MI = [
      ["error", II => II.error],
      ["unhandledrejection", II => II.reason]
    ];

    function uI(II, JI, iI) {
      let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return mI.has(II) ? Promise.reject(new rI(JI, mI.get(II), !0)) : new Promise(((mI, wI) => {
        const uI = iI => {
            gI(II, iI), eI(), wI(new rI(JI, iI))
          },
          xI = II => {
            II instanceof WebAssembly.RuntimeError ? uI(II) : (eI(), wI(II))
          },
          kI = MI.map((II => {
            let [JI, iI] = II;
            return [JI, II => {
              const JI = iI(II);
              (0, pI.h)(JI) && uI(JI)
            }]
          })),
          eI = () => {
            for (const [II, JI] of kI) null === EI || void 0 === EI || EI.removeEventListener(II, JI)
          };
        for (const [II, JI] of kI) null === EI || void 0 === EI || EI.addEventListener(II, JI);
        let PI;
        try {
          PI = iI()
        } catch (DI) {
          return void xI(DI)
        }
        PI.then((II => {
          eI(), mI(II)
        }), xI)
      }))
    }
  },
  41876: (II, JI, iI) => {
    iI.d(JI, {
      B: () => aI,
      E: () => UI,
      H: () => QI,
      K: () => lI,
      O: () => WI,
      d: () => AI,
      f: () => VI,
      i: () => OI,
      l: () => SI,
      m: () => sI,
      n: () => fI,
      q: () => tI,
      s: () => jI,
      v: () => GI,
      w: () => KI,
      x: () => hI,
      y: () => ZI
    });
    var pI = iI(7864),
      rI = iI(41883),
      mI = iI(38534);
    const EI = 1,
      gI = 18,
      wI = 19,
      MI = 20,
      uI = 21,
      xI = 22,
      kI = 25,
      eI = 23,
      PI = 24,
      DI = {
        [EI]: "link",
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
        [gI]: "retry linked",
        [wI]: "fallback linked",
        [MI]: "fallback failed",
        [uI]: "link stalled",
        [xI]: "link left pending",
        [eI]: "moved to general",
        [PI]: "moved to unlit",
        [kI]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function LI(II, JI, iI) {
      return II === gI ? "program retry" : II === EI ? "program link" : II === uI ? "program link stall" : II === xI ? "program link pending" : II === kI ? "program preview link pending" : II === wI || II === MI || II === eI || II === PI ? `program ${JI} ${iI}` : "program"
    }
    const XI = 6,
      HI = 7,
      qI = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [XI]: "meshes pack retry recovered",
        [HI]: "meshes pack retry failed"
      };

    function hI(II, JI) {
      return II !== pI.n.RenderInternal ? null : JI === XI ? "recovered" : JI === HI ? "failed" : null
    }

    function ZI(II, JI) {
      return void 0 !== II && null !== JI && II.includes("model code") ? `${JI} pack: ${II}` : II
    }

    function KI(II) {
      return "recovered" === II ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const yI = {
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
      cI = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      nI = 14,
      CI = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      FI = {
        11: "none read after view",
        12: "some read after view"
      },
      NI = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...FI,
        ...CI,
        [nI]: "underwater twins tripped"
      },
      AI = 16,
      VI = 17,
      bI = 5;

    function WI(II, JI, iI) {
      return II === pI.n.RenderSerialLinks && (JI & (1 << bI) - 1) === iI ? JI >>> bI : null
    }

    function GI(II, JI) {
      return II === pI.n.RenderSerialLinks && JI === nI
    }

    function jI(II, JI) {
      return II === pI.n.RenderSerialLinks && (void 0 !== CI[JI] || null !== WI(II, JI, AI) || null !== WI(II, JI, VI))
    }
    const oI = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function fI(II, JI) {
      return II === pI.n.RenderSerialLinks && void 0 !== FI[JI]
    }

    function sI(II, JI) {
      return II === pI.n.RenderInternal && (JI >>> 8 & 255) === xI
    }

    function tI(II, JI) {
      return II === pI.n.RenderInternal && (JI >>> 8 & 255) === kI
    }

    function SI(II, JI) {
      return II === pI.n.RenderSerialLinks && void 0 !== oI[15 & JI]
    }
    const TI = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function dI(II, JI) {
      var iI;
      return null !== (iI = II[JI]) && void 0 !== iI ? iI : (0, mI.c)(JI)
    }

    function aI() {
      return (0, mI.c)((0, rI.e)())
    }

    function OI(II, JI) {
      switch (II) {
        case pI.n.RenderSceneRowNotDrawn:
          return {
            words: ` ${dI(yI,JI)}`, instance: String(JI), group: String(II)
          };
        case pI.n.RenderChunkMeshNotDrawn: {
          const iI = 0 === (128 & JI) ? "" : " shortage",
            pI = JI >>> 8;
          return {
            words: ` ${dI(cI,127&JI)}${iI}${0===pI?"":` kind ${(0,mI.c)(pI)}`}`,
            instance: String(JI),
            group: String(II)
          }
        }
        case pI.n.RenderInternal: {
          const iI = dI(qI, 255 & JI),
            pI = JI >>> 8 & 255;
          if (0 === pI) {
            const pI = hI(II, JI);
            return null !== pI ? {
              words: ` ${iI}`,
              instance: String(JI),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: pI
              }
            } : {
              words: ` ${iI}`,
              instance: String(JI),
              group: String(II)
            }
          }
          const rI = dI(DI, pI),
            EI = JI >>> 16;
          return {
            words: ` ${iI} ${rI} program ${(0,mI.c)(EI)}`,
            instance: `${iI} ${rI} ${EI}`,
            group: LI(pI, rI, iI),
            gpuDetails: {
              programFailure: rI,
              program: String(EI)
            }
          }
        }
        case pI.n.RenderSerialLinks: {
          if (SI(II, JI)) {
            const II = function(II) {
              const JI = (JI, iI) => (0, mI.c)(II >>> JI & (1 << iI) - 1),
                iI = II >>> 30 & 1 ? " restored" : "";
              return `link census ${oI[15&II]} linked ${JI(22,8)} failed ${JI(4,6)} retried ${JI(10,6)} fallback ${JI(16,6)}${iI}`
            }(JI);
            return {
              words: ` ${II}`,
              instance: String(15 & JI),
              group: "link census",
              gpuDetails: {
                linkCensus: II
              }
            }
          }
          const iI = WI(II, JI, AI),
            pI = WI(II, JI, VI),
            rI = null !== iI ? `underwater twins ready ${iI} ms after view` : null !== pI ? `underwater twins slowest step ${pI} ms` : dI(NI, JI);
          return {
            words: ` ${rI}`,
            instance: String(JI),
            group: String(II),
            gpuDetails: {
              serialLinks: rI
            }
          }
        }
        case pI.n.RenderGlErrorAfterRestore: {
          const iI = dI(TI, 65535 & JI),
            pI = JI >>> 16,
            rI = 65535 !== pI;
          return {
            words: ` ${iI}${rI?` program ${(0,mI.c)(pI)}`:""}`,
            instance: String(JI),
            group: String(II),
            gpuDetails: rI ? {
              glError: iI,
              program: String(pI)
            } : {
              glError: iI
            }
          }
        }
        default:
          return null
      }
    }
    const YI = 2,
      RI = new Map;

    function QI(II) {
      let {
        group: JI,
        instance: iI
      } = II, pI = RI.get(JI);
      return void 0 === pI && (pI = [], RI.set(JI, pI)), !pI.includes(iI) && (pI.length >= YI || (pI.push(iI), !1))
    }

    function UI() {
      return RI.size > 0
    }

    function lI() {
      RI.clear()
    }
  },
  41967: (II, JI, iI) => {
    iI.d(JI, {
      e: () => CI,
      i: () => GI
    });
    var pI = iI(5817),
      rI = iI(5819),
      mI = iI(2549),
      EI = iI(19),
      gI = iI(6750),
      wI = iI(5971),
      MI = iI(991),
      uI = iI(32);
    iI(5807);
    const xI = {
        adreno_6: 1,
        adreno_7: .1
      },
      kI = "lowFullModelDraw";

    function eI() {
      const II = (0, MI.p)(),
        JI = null === II ? void 0 : xI[II];
      return void 0 !== JI && function() {
        const II = uI.g.getItem(kI);
        if ("number" === typeof II && II >= 0 && II < 1) return II;
        const JI = Math.random();
        return uI.g.setItem(kI, JI), JI
      }() >= JI
    }
    var PI = iI(7864),
      DI = iI(41969),
      LI = iI(41975),
      XI = iI(9882);

    function HI(II, JI) {
      const iI = LI.m[JI.policy];
      if (void 0 !== JI.builtIn) return II.setShaderPackPreset((0, pI.h)(JI.builtIn, JI.plantless), iI);
      const rI = (0, XI.e)(JI.variants);
      return II.setShaderPack(rI.variantFlags, rI.hooks, rI.moduleCodes, (0, LI.I)(JI.layers), iI, JI.keepCircleShadows)
    }
    var qI = iI(41977);
    const hI = 0,
      ZI = 1,
      KI = 2,
      yI = 3,
      cI = 4,
      nI = "shaderPack:failedToCompile";
    class CI extends Error {
      constructor(II) {
        super(`the shader pack can't run in this game: ${II}`), this.messageKey = II, this.name = "ShaderPackJoinError"
      }
    }
    let FI = !1;
    const NI = "strict";

    function AI(II) {
      var JI;
      return null !== (JI = II.harnessPolicy) && void 0 !== JI ? JI : NI
    }
    class VI {
      constructor(II) {
        this.deps = II, this.pagePack = void 0, this.loaded = null, this.policy = NI, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = II.load().catch((JI => (II.warn("the shader pack could not load: the game draws without it", JI), {
          status: "none"
        }))).then((async II => (this.loaded = II, "active" === II.status && (this.handOverToPreviews(II.pack, AI(II)), this.policy = await this.homePolicy(II), this.handOver()), II)))
      }
      async join(II) {
        this.leave();
        const JI = this.game,
          [iI, mI] = await Promise.all([this.pagePack, this.policyOf(II)]);
        if (JI !== this.game || "none" === iI.status || FI) return null;
        const EI = "active" === iI.status ? (0, pI.t)(iI.pack, mI) : (0, rI.s)(iI.variants, mI);
        if (EI && "active" === iI.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (EI) {
          const II = this.cantRun(iI, mI);
          if (null !== II) return II
        } else if ("blocked" === iI.status || null === this.deps.core) return null;
        return this.policy = mI, this.handOver(), EI && this.refused ? nI : (this.joined = !0, this.offInThisGame = !EI, null)
      }
      async joinWithoutGame() {
        this.leave();
        const II = await this.pagePack;
        if ("active" !== II.status || FI) return;
        const JI = AI(II);
        JI !== this.policy && (this.policy = JI, this.handOver())
      }
      async replay(II) {
        var JI;
        const iI = this.join(II);
        this.replayGame = this.game;
        const pI = await iI;
        null === pI ? (await (null === (JI = this.deps.looks) || void 0 === JI ? void 0 : JI.ensure(this.joinedGlLook()).catch((II => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", II)
        }))), this.playable()) : this.deps.failInGame(pI, !1)
      }
      cantRun(II, JI) {
        const {
          core: iI,
          noWebGpu: pI
        } = this.deps;
        if ("blocked" === II.status) {
          return "shaderPack:failedUnchecked" === II.messageKey && null === iI && pI.noAdapter ? pI.messageKey : II.messageKey
        }
        return this.refused || this.failedPolicies.has(JI) ? nI : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !FI
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const II = this.codeInJoinedGame();
        return null === II ? null : (0, qI.f)(II, this.policy)
      }
      implInJoinedGame() {
        const II = this.codeInJoinedGame();
        return null === II ? null : (0, qI.d)(II)
      }
      codeInJoinedGame() {
        var II;
        return this.runsInJoinedGame() && "active" === (null === (II = this.loaded) || void 0 === II ? void 0 : II.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(nI);
          else {
            null !== this.couldntRun ? this.notify(gI.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [II, JI] of this.fallbackPolicies) JI.has(this.policy) && this.notifyFallback(II)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(II) {
        for (const {
            code: JI,
            detail: iI
          }
          of II) {
          if (JI !== PI.n.RenderShaderPackNotRun) continue;
          const II = 255 & iI;
          if (null === this.deps.looks || II === yI) switch (II) {
            case hI:
              this.refused = !0, this.failed();
              break;
            case ZI:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case KI:
            case cI: {
              const JI = II === cI ? "sky" : "model";
              let iI = this.fallbackPolicies.get(JI);
              iI || (iI = new Set, this.fallbackPolicies.set(JI, iI)), iI.add(this.policy), this.playing && this.notifyFallback(JI);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (FI) return;
        FI = !0, this.deps.droppedToClassic();
        const {
          looks: II,
          core: JI,
          previews: iI
        } = this.deps, pI = () => {
          for (const II of [JI, iI]) null !== II && II.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === II) return void pI();
        (async () => {
          for (let iI = 1;; iI++) try {
            return void await II.ensure("classic")
          } catch (JI) {
            if (3 === iI) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", JI);
            await (0, mI.c)(2e3)
          }
        })().finally(pI)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(nI) : this.failedWhileJoining = !0)
      }
      fail(II) {
        const JI = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(II, JI)
      }
      notifyFallback(II) {
        this.notified.has(II) || (this.notified.add(II), this.notify(gI.i[II].notice))
      }
      notify(II, JI) {
        const iI = this.game;
        this.deps.notify(II, (() => iI === this.game && this.joined), JI)
      }
      handOver() {
        var II;
        const {
          core: JI
        } = this.deps;
        null !== JI && "active" === (null === (II = this.loaded) || void 0 === II ? void 0 : II.status) && (HI(JI, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(II, JI) {
        const {
          previews: iI
        } = this.deps;
        null !== iI && HI(iI, {
          ...II,
          policy: JI
        })
      }
      homePolicy(II) {
        const JI = this.deps.likelyGame();
        return null !== II.harnessPolicy || null === JI ? Promise.resolve(AI(II)) : this.policyOf(JI)
      }
      policyOf(II) {
        return this.deps.policyOf(II).catch((II => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", II), NI)))
      }
    }
    const bI = "wasmShaderPackNotice";
    let WI = !1;

    function GI(II, JI, rI, mI) {
      let MI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      return Promise.resolve().then((() => iI(5853))).then((JI => {
        let {
          noteShaderPackPresetRenderer: iI
        } = JI;
        iI((() => Promise.resolve(null !== II)))
      })).catch((II => {
        mI("the shader pack preset test could not load", II)
      })), WI || (WI = !0, EI.p.subscribe(bI, (II => {
        let {
          translationKey: JI,
          stillCurrent: iI,
          reasonKey: pI
        } = II;
        iI() && EI.p.Mx("chat", (0, gI.k)(JI, pI))
      }))), new VI({
        load: () => async function(II, JI) {
          const {
            shaderPackPage: rI,
            harnessShaderPackMode: mI
          } = await Promise.resolve().then((() => iI(5802))), EI = await rI.load();
          if ("active" !== EI.status) return EI;
          const {
            pack: gI
          } = EI;
          if (void 0 !== gI.builtIn) {
            if (null !== II) {
              if (FI) return {
                status: "none"
              };
              try {
                await II.ensure("low")
              } catch (MI) {
                return JI("WebGL2's built-in Low look did not load: the page draws the default's", MI), {
                  status: "none"
                }
              }
            }
            const iI = (0, pI.o)(gI.builtIn) && eI();
            return {
              status: "active",
              pack: {
                builtIn: gI.builtIn,
                plantless: iI
              },
              harnessPolicy: mI()
            }
          }
          const {
            shaderPackTextures: wI
          } = await Promise.resolve().then((() => iI(5858)));
          return {
            status: "active",
            pack: {
              variants: gI.variants,
              layers: wI().layers,
              keepCircleShadows: gI.keepCircleShadows
            },
            harnessPolicy: mI()
          }
        }(MI, mI),
        policyOf: jI,
        likelyGame: DI.j,
        core: II,
        previews: JI,
        noWebGpu: rI,
        notify: (II, JI, iI) => {
          const pI = {
            translationKey: II,
            stillCurrent: JI,
            reasonKey: iI
          };
          EI.p.Mx(bI, pI, !0)
        },
        failInGame: (II, JI) => {
          JI && iI.e(327).then((() => iI(44345))).then((II => {
            let {
              reportShaderPackFailedInGame: JI
            } = II;
            JI()
          })).catch((II => {
            mI("the shader pack's failure could not be reported", II)
          })), EI.p.Mx(gI.g, II)
        },
        looks: MI,
        droppedToClassic: () => {
          (0, wI.e)(), iI.e(327).then((() => iI(44345))).then((II => {
            let {
              reportLowDroppedToClassic: JI
            } = II;
            JI()
          })).catch((II => {
            mI("the built-in Low's drop to the default look could not be reported", II)
          }))
        },
        warn: mI
      })
    }
    async function jI(II) {
      var JI;
      const [{
        shaderPackPage: pI,
        harnessShaderPackMode: rI
      }, {
        getShaderPackPolicy: mI
      }] = await Promise.all([Promise.resolve().then((() => iI(5802))), iI.e(328).then((() => iI(56046)))]);
      return await pI.load(), null !== (JI = rI()) && void 0 !== JI ? JI : mI(II)
    }
  },
  42008: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      c: () => LI,
      e: () => wI,
      h: () => MI,
      k: () => uI,
      l: () => kI
    });
    var pI = iI(41645),
      rI = iI(42014);
    const mI = "atlas:",
      EI = 3e4;
    class gI extends Error {
      constructor(II, JI) {
        super(`fetching ${II} answered HTTP ${JI}`), this.url = II, this.status = JI, this.name = "TerrainTextureFetchError"
      }
    }

    function wI(II) {
      if (!II.startsWith(mI)) return null;
      const JI = Number(II.slice(mI.length));
      return Number.isInteger(JI) && JI >= 0 ? JI : null
    }
    async function MI() {
      const II = await iI.e(10).then((() => iI(39517)));
      return {
        atlasSheets: II.blockAtlasUrls,
        texture: JI => {
          var iI, pI, mI;
          return null !== (iI = null !== (pI = null !== (mI = II.animatedBlockTextures[JI]) && void 0 !== mI ? mI : II.rotatedBlockTextures[JI]) && void 0 !== pI ? pI : rI.b[JI]) && void 0 !== iI ? iI : null
        }
      }
    }
    async function uI(II) {
      const JI = new AbortController,
        iI = setTimeout((() => {
          JI.abort(new DOMException(`${II} took over ${EI} ms`, "TimeoutError"))
        }), EI);
      let pI;
      try {
        const iI = await fetch(II, {
          signal: JI.signal
        });
        if (!iI.ok) throw new gI(II, iI.status);
        pI = await iI.blob()
      } finally {
        clearTimeout(iI)
      }
      const rI = await createImageBitmap(pI, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return kI(rI)
      } finally {
        rI.close()
      }
    }
    const xI = 8192;

    function kI(II) {
      const {
        width: JI,
        height: iI
      } = II, rI = Math.max(1, Math.min(iI, xI)), mI = (0, pI.g)(JI, rI, {
        willReadFrequently: !0
      });
      if (!mI) throw new Error("no 2D context to read the texture back");
      mI.globalCompositeOperation = "copy";
      const EI = new Uint8Array(JI * iI * 4);
      for (let pI = 0; pI < iI; pI += rI) {
        const gI = Math.min(rI, iI - pI);
        mI.drawImage(II, 0, pI, JI, gI, 0, 0, JI, gI), EI.set(mI.getImageData(0, 0, JI, gI).data, pI * JI * 4)
      }
      return {
        width: JI,
        height: iI,
        pixels: EI
      }
    }
    async function eI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uI;
      const pI = [],
        rI = await Promise.all(II.map((async II => {
          var rI, EI;
          const gI = null !== (rI = null === (EI = JI.decoded) || void 0 === EI ? void 0 : EI.call(JI, II)) && void 0 !== rI ? rI : null,
            MI = null === gI ? function(II, JI) {
              if (II.startsWith(mI)) {
                var iI;
                const pI = wI(II);
                return null === pI ? null : null !== (iI = JI.atlasSheets[pI]) && void 0 !== iI ? iI : null
              }
              return JI.texture(II)
            }(II, JI) : null,
            uI = null !== gI && void 0 !== gI ? gI : null === MI ? null : iI(MI);
          if (null === uI) return pI.push({
            name: II,
            url: MI,
            error: new Error(`no URL for terrain texture ${II}`)
          }), null;
          try {
            const JI = await uI;
            if (JI.pixels.byteLength !== JI.width * JI.height * 4) throw new Error(`decoded ${JI.pixels.byteLength} bytes for ${JI.width}x${JI.height} texels`);
            return {
              name: II,
              texture: JI
            }
          } catch (xI) {
            return pI.push({
              name: II,
              url: MI,
              error: xI
            }), null
          }
        }))),
        EI = rI.filter((II => null !== II)),
        gI = new Uint32Array(2 * EI.length);
      EI.forEach(((II, JI) => {
        let {
          texture: iI
        } = II;
        gI[2 * JI] = iI.width, gI[2 * JI + 1] = iI.height
      }));
      return {
        handOver: {
          names: EI.map((II => {
            let {
              name: JI
            } = II;
            return JI
          })),
          textures: EI.map((II => {
            let {
              texture: JI
            } = II;
            return JI.pixels
          })),
          sizes: gI
        },
        failures: pI
      }
    }
    const PI = [2e3, 1e4, 3e4, 6e4, 12e4];

    function DI() {}
    class LI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PI,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = II, this.retryMs = JI, this.keepBelow = iI, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const pI = ++this.started,
          rI = {
            decode: iI.decode,
            wholeAtlas: iI.wholeAtlas
          };
        return this.loadAndHandOver(JI, rI, II, (() => {
          var II;
          return pI < this.landed || !1 === (null === (II = iI.wanted) || void 0 === II ? void 0 : II.call(iI))
        }), {
          onTaken: (II, iI) => {
            this.landed = pI, this.current = {
              mine: pI,
              sources: JI,
              load: rI,
              Px: II,
              failed: iI
            }
          }
        })
      }
      restore(II) {
        var JI;
        const iI = this.current;
        if (null === iI) return Promise.resolve(null);
        if ((null === (JI = this.restoring) || void 0 === JI ? void 0 : JI.mine) === iI.mine) return this.restoring.done;
        const pI = {
          mine: iI.mine,
          done: this.restoreLanded(iI, II).finally((() => {
            this.restoring === pI && (this.restoring = null)
          }))
        };
        return this.restoring = pI, pI.done
      }
      async restoreLanded(II, JI) {
        const iI = () => this.landed !== II.mine,
          {
            Px: pI
          } = II;
        if (null !== pI) return this.stopped() ? null : this.core.setTerrainTextures(pI.names, pI.textures, pI.sizes);
        let rI = JI;
        for (let mI = 0;; mI++) {
          const JI = this.retryMs.at(mI),
            pI = {
              allOrNothingExcept: void 0 === JI ? void 0 : II.failed
            },
            EI = await this.loadAndHandOver(II.sources, II.load, rI, iI, pI);
          if (!1 !== EI || void 0 === JI || this.stopped()) return EI;
          if (rI = DI, await new Promise((II => {
              setTimeout(II, JI)
            })), iI()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const mI = this.core.terrainTextureNames();
        var EI;
        if (0 === mI.length) return null === (EI = rI.onTaken) || void 0 === EI || EI.call(rI, null, new Set), !0;
        let gI, MI;
        try {
          gI = await II(), MI = await eI(mI, gI, JI.decode)
        } catch (LI) {
          return pI() ? null : (iI({
            name: null,
            url: null,
            error: LI
          }), !1)
        }
        if (pI() || this.stopped()) return null;
        for (const wI of MI.failures) iI(wI);
        const uI = rI.allOrNothingExcept;
        if (void 0 !== uI && MI.failures.some((II => {
            let {
              name: JI
            } = II;
            return null === JI || !uI.has(JI)
          })) || !0 === JI.wholeAtlas && MI.failures.some((II => {
            let {
              name: JI
            } = II;
            return null === JI || null !== wI(JI)
          }))) return !1;
        const {
          handOver: xI
        } = MI, kI = function(II) {
          return II.textures.reduce(((II, JI) => II + JI.byteLength), 0)
        }(xI) < this.keepBelow, PI = this.core.setTerrainTextures(xI.names, xI.textures, xI.sizes, kI ? void 0 : () => {
          !async function(II, JI) {
            await JI;
            for (const {
                buffer: pI
              }
              of II) {
              const II = pI;
              var iI;
              if (!II.detached) null === (iI = II.transfer) || void 0 === iI || iI.call(II, 0)
            }
          }(xI.textures, gI.heldUntil)
        });
        if (PI) {
          var DI;
          const II = new Set(MI.failures.flatMap((II => {
            let {
              name: JI
            } = II;
            return null === JI ? [] : [JI]
          })));
          null === (DI = rI.onTaken) || void 0 === DI || DI.call(rI, kI ? xI : null, II)
        }
        return PI
      }
    }
  },
  42023: (II, JI, iI) => {
    function pI(II) {
      return "fetch" === II || "timeout" === II || "integrity" === II ? "download" : "browser"
    }
    iI.d(JI, {
      b: () => rI,
      e: () => wI,
      i: () => uI,
      m: () => gI,
      o: () => EI,
      s: () => MI,
      u: () => pI,
      x: () => mI
    });
    const rI = "https://discord.gg/playbloxd";

    function mI(II, JI) {
      return "download" === II ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === II || "noContext" === II || "graphicsLost" === II ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: `wasmUnsupported:${II}Help${JI?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: JI ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: JI ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === II ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function EI(II, JI) {
      return {
        ...mI(II, JI),
        help: JI ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${II}StillHelp`
      }
    }

    function gI(II) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function wI(II, JI) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: JI ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: II.code
        },
        discordLink: JI,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function MI() {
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

    function uI(II, JI, iI) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: iI ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: II.reason
        },
        discordLink: null === II.name,
        confirm: JI ? "general:reconnect" : II.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41883: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      h: () => MI
    });
    var pI = iI(114),
      rI = iI(6920);
    const mI = "webgpuPipeline";

    function EI(II) {
      return II.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let gI = null;

    function wI() {
      if (null === gI) try {
        II = (0, pI.getBrowserName)(), JI = (0, pI.getBrowserVersion)(), iI = (0, pI.getOperatingSystem)(), rI = (0, pI.getOperatingSystemVersion)(), gI = `${II.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===JI?"unknown":EI(JI)}-${iI}${void 0===rI?"":`_${EI(rI)}`}`
      } catch (mI) {
        console.warn("The user agent couldn't be read for its browser code", mI), gI = "unknown"
      }
      var II, JI, iI, rI;
      return gI
    }

    function MI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const JI = `WGPU-${wI()}`,
        pI = (II, pI) => {
          const {
            reason: EI,
            message: gI
          } = pI, wI = String(gI);
          if ((0, rI.x)(EI, wI)) return;
          const MI = {
            pipeline: null !== II && void 0 !== II ? II : "",
            reason: String(EI),
            browserMessage: wI
          };
          Promise.resolve().then((() => iI(41864))).then((II => {
            let {
              reportCrash: iI
            } = II;
            iI({
              kind: "coreError",
              code: JI,
              site: mI,
              fatal: !1,
              message: `${MI.pipeline} ${MI.reason}: ${MI.browserMessage}`,
              details: MI,
              error: pI
            })
          })).catch((II => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", II)
          }))
        },
        EI = II.createRenderPipelineAsync;
      II.createRenderPipelineAsync = function(II) {
        return EI.call(this, II).catch((JI => {
          throw pI(II.label, JI), JI
        }))
      };
      const gI = II.createComputePipelineAsync;
      II.createComputePipelineAsync = function(II) {
        return gI.call(this, II).catch((JI => {
          throw pI(II.label, JI), JI
        }))
      }
    }
  },
  9882: (II, JI, iI) => {
    iI.d(JI, {
      e: () => FI,
      f: () => NI,
      h: () => cI,
      k: () => yI
    });
    var pI = iI(5819);
    const rI = 8,
      mI = 3,
      EI = 1,
      gI = 2,
      wI = 4,
      MI = 8,
      uI = 16,
      xI = 32,
      kI = 64,
      eI = 128,
      PI = 256,
      DI = 512,
      LI = 1024,
      XI = 2048,
      HI = 16384,
      qI = 32768,
      hI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pI.m, pI.k];

    function ZI(II) {
      if (!II) return 0;
      const JI = hI.indexOf(II);
      if (JI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
      return JI
    }

    function KI(II) {
      if (0 === II) return null;
      const JI = hI[II];
      if (void 0 === JI) throw new Error(`${II} is not a shader pack hook function id`);
      return JI
    }

    function yI(II) {
      const JI = pI.d.length;
      return {
        strict: II >= JI,
        program: pI.d[II % JI]
      }
    }

    function cI(II) {
      return Number(II.strict) * pI.d.length + pI.d.indexOf(II.program)
    }

    function nI(II) {
      return "" === II ? [] : II.split(" ")
    }

    function CI(II) {
      if (null === II) return 0;
      if (II === pI.m) return PI;
      if (II === pI.k) return DI;
      throw new Error(`"${II}" is not what bloxdSky calls`)
    }

    function FI(II) {
      const JI = {
        variantFlags: new Uint16Array(rI),
        hooks: new Uint8Array(rI * mI),
        moduleCodes: Array(rI).fill(""),
        reads: Array(2 * rI).fill("")
      };
      for (const iI of II) {
        const II = cI(iI.key),
          pI = (II, JI) => null === iI.hooks.surface || iI.reads.fragment.includes(II) ? 0 : JI;
        JI.variantFlags[II] = (iI.sceneDepth ? EI : 0) | (iI.movesVertices ? gI : 0) | (iI.sunShadow ? wI : 0) | (iI.airShadow ? MI : 0) | (iI.discards ? uI : 0) | pI("localPosition", xI) | pI("enchantSpeed", kI) | pI("enchantTier", eI) | CI(iI.sky) | (iI.noise ? LI : 0) | (iI.stars ? XI : 0) | (iI.texel ? HI : 0) | (iI.skyCells ? qI : 0), JI.hooks[II * mI] = ZI(iI.hooks.vertex), JI.hooks[II * mI + 1] = ZI(iI.hooks.surface), JI.hooks[II * mI + 2] = ZI(iI.hooks.light), JI.moduleCodes[II] = iI.moduleCode, JI.reads[2 * II] = iI.reads.vertex.join(" "), JI.reads[2 * II + 1] = iI.reads.fragment.join(" ")
      }
      if (II.some((II => void 0 !== II.retryModuleCode))) {
        const iI = Array(rI).fill("");
        for (const JI of II) iI[cI(JI.key)] = JI.retryModuleCode ?? "";
        JI.moduleCodes.push(...iI)
      }
      return JI
    }

    function NI(II) {
      const {
        hooks: JI,
        moduleCodes: iI,
        reads: xI
      } = II;
      return Array.from(II.variantFlags, ((II, kI) => {
        const eI = kI * mI,
          hI = iI[rI + kI];
        return {
          key: yI(kI),
          hooks: {
            vertex: KI(JI[eI]),
            surface: KI(JI[eI + 1]),
            light: KI(JI[eI + 2])
          },
          moduleCode: iI[kI],
          sceneDepth: 0 !== (II & EI),
          sunShadow: 0 !== (II & wI),
          airShadow: 0 !== (II & MI),
          movesVertices: 0 !== (II & gI),
          discards: 0 !== (II & uI),
          sky: 0 !== (II & PI) ? pI.m : 0 !== (II & DI) ? pI.k : null,
          noise: 0 !== (II & LI),
          stars: 0 !== (II & XI),
          texel: 0 !== (II & HI),
          skyCells: 0 !== (II & qI),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(iI[kI]),
          reads: {
            vertex: nI(xI[2 * kI]),
            fragment: nI(xI[2 * kI + 1])
          },
          ...hI ? {
            retryModuleCode: hI
          } : {}
        }
      }))
    }
  },
  41975: (II, JI, iI) => {
    iI.d(JI, {
      B: () => wI,
      F: () => EI,
      I: () => qI,
      L: () => LI,
      M: () => XI,
      P: () => HI,
      e: () => rI,
      f: () => pI,
      h: () => DI,
      k: () => eI,
      m: () => hI,
      n: () => uI,
      p: () => xI,
      t: () => mI,
      w: () => MI,
      y: () => gI
    });
    const pI = 3,
      rI = 0,
      mI = 1,
      EI = 2,
      gI = {
        uniform: 3,
        sk: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      wI = 10,
      MI = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      uI = {
        texture: 14,
        sampler: 15
      },
      xI = 256,
      kI = "BloxdPackInputs",
      eI = "bloxdPackInputs",
      PI = [{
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
      DI = 80;

    function LI() {
      const II = PI.map((II => {
          let {
            name: JI,
            type: iI
          } = II;
          return `    ${JI}: ${iI},\n`
        })).join(""),
        JI = `@group(${pI})`,
        iI = uI;
      return `struct ${kI} {\n${II}}\n${JI} @binding(${rI}) var<uniform> ${eI}: ${kI};\n${JI} @binding(${iI.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JI} @binding(${iI.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function XI() {
      const II = new Uint8Array(xI * xI * 4);
      for (let JI = 0; JI < II.length; JI++) {
        let iI = JI ^ JI >>> 16;
        iI = Math.imul(iI, 2146121005), iI ^= iI >>> 15, iI = Math.imul(iI, 2221713035), II[JI] = (iI ^ iI >>> 16) >>> 24
      }
      return II
    }

    function HI(II, JI) {
      const iI = new DataView(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, DI),
        [pI, rI, mI, EI, gI, wI] = PI;
      iI.setFloat32(pI.offset, JI.seconds, !0), iI.setUint32(rI.offset, JI.lit ? 1 : 0, !0);
      for (let MI = 0; MI < 3; MI++) iI.setInt32(mI.offset + 4 * MI, JI.renderOffset[MI], !0), iI.setFloat32(EI.offset + 4 * MI, JI.sunDirection[MI], !0), iI.setFloat32(gI.offset + 4 * MI, JI.eyePosition[MI], !0), iI.setFloat32(wI.offset + 4 * MI, JI.shadowDirection[MI], !0)
    }

    function qI(II) {
      const JI = new Uint32Array(Math.max(1, II.length));
      return II.forEach(((II, iI) => {
        let {
          id: pI,
          rotation: rI
        } = II;
        JI[iI] = 65535 & pI | (3 & rI) << 16
      })), JI
    }
    const hI = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42031: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI,
      g: () => mI,
      k: () => wI,
      m: () => EI,
      q: () => rI
    });
    const pI = /^alloc_failed (\d+) bytes$/;

    function rI(II, JI) {
      return mI(II, JI) ? `trap=alloc_failed ${JI} bytes` : `trap=${II}`
    }

    function mI(II, JI) {
      return "unreachable" === II && JI > 0
    }

    function EI(II, JI, iI) {
      const pI = function(II) {
        return II instanceof WebAssembly.RuntimeError ? /unreachable/i.test(II.message) ? "unreachable" : /out of bounds/i.test(II.message) ? "out_of_bounds" : "runtime_error" : (II instanceof RangeError || II instanceof Error && "InternalError" === II.name) && /call stack|recursion/i.test(II.message) ? "stack_overflow" : "js_error"
      }(II);
      if ("unreachable" !== pI) return {
        kind: pI,
        panic: null,
        refusedBytes: 0
      };
      const rI = JI(),
        mI = iI();
      return {
        kind: pI,
        panic: mI > 0 ? null : rI,
        refusedBytes: mI
      }
    }
    const gI = 300;

    function wI(II) {
      return II.replace(/\s*\n\s*/g, " / ").slice(0, gI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);