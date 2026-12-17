export const id = 200;
export const ids = [200];
export const modules = {
  39071: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      d: () => OU
    });
    var nU = eU(977),
      FU = eU(39077);

    function OU() {
      var UU;
      return null !== (UU = (0, nU.y)()) && void 0 !== UU ? UU : "unknown"
    }

    function pU(UU, jU, eU, nU, OU) {
      const pU = null === jU ? "untimed" : `${Math.round(jU)} ms`;
      return `frames stalled, ${eU}, gpu ${(0,FU.b)(OU)}, blocking ${pU}, drawn ${Math.round(UU)} ms apart, timers ${nU.timers}, timer gap ${Math.round(nU.longestGapMs)} ms`
    }
  },
  13183: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      d: () => TU,
      e: () => pU,
      f: () => qU,
      h: () => uU,
      k: () => lU,
      o: () => AU
    });
    var nU = eU(938),
      FU = eU(7241);

    function OU(UU) {
      return pU(UU) === nU.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function pU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }
    const KU = new Set([nU.c.failedConnectionArgs.code, nU.c.failedConnectionArgs2.code, nU.c.failedConnectionArgs4.code, nU.c.failedConnectionArgs5.code]);

    function TU(UU) {
      return "refused" === (null === UU || void 0 === UU ? void 0 : UU.at) && KU.has(UU.code)
    }
    let wU = 0;

    function qU() {
      return wU++, 1 === wU ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function uU(UU) {
      var jU;
      return null !== (jU = Object.keys(FU.d).find((jU => FU.d[jU] === UU))) && void 0 !== jU ? jU : null
    }

    function AU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const lU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39077: (UU, jU, eU) => {
    function nU(UU) {
      return String(UU).replace(/\d/g, (UU => String.fromCharCode(97 + Number(UU))))
    }
    eU.d(jU, {
      b: () => nU
    })
  },
  41947: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      d: () => pU
    });
    var nU = eU(41941);
    const FU = ["boot", "core_ready", "joined"];
    class OU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = UU, this.frames = jU, this.onOver = eU, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = UU, this.step = eU, this.stepAtMs = UU, jU || this.show(UU), !0)
      }
      reach(UU, jU) {
        !this.open || FU.indexOf(UU) <= FU.indexOf(this.step) || (this.step = UU, this.stepAtMs = jU, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(jU - this.visibleFromMs, 0), this.visibleFromMs = jU, this.gap.restart(jU)))
      }
      pageShown(UU) {
        this.open && null === this.visibleFromMs && this.show(UU)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(UU, jU) {
        var eU, nU, FU, OU;
        const pU = this.startMs;
        if (null === pU || this.over) return null;
        const KU = null === this.visibleFromMs ? 0 : Math.max(jU - this.visibleFromMs, 0);
        if (this.visibleMs + KU < 2e3) return "hidden" !== UU ? this.done() : null !== this.visibleFromMs && (this.hide(jU), this.hides++), null;
        const TU = null === this.visibleFromMs ? null : this.gap.seen(jU),
          wU = {
            end: UU,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + KU,
            visibleMs: this.visibleMs + KU,
            waitedMs: Math.max(jU - pU, 0),
            stepWaitedMs: Math.max(jU - this.stepAtMs, 0),
            hides: this.hides,
            page: null === TU ? "" : this.gap.words(!1, jU),
            seenMs: null !== (eU = null === TU || void 0 === TU ? void 0 : TU.spanMs) && void 0 !== eU ? eU : 0,
            rafs: null !== (nU = null === TU || void 0 === TU ? void 0 : TU.rafs) && void 0 !== nU ? nU : 0,
            timers: null !== (FU = null === TU || void 0 === TU ? void 0 : TU.timers) && void 0 !== FU ? FU : 0,
            timerGapMs: null !== (OU = null === TU || void 0 === TU ? void 0 : TU.longestGapMs) && void 0 !== OU ? OU : 0
          };
        return this.done(), wU
      }
      show(UU) {
        this.visibleFromMs = UU, this.gap.restart(UU), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(UU) {
        if (null === this.visibleFromMs) return;
        const jU = Math.max(UU - this.visibleFromMs, 0);
        this.visibleMs += jU, this.stepVisibleMs += jU, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function pU(UU, jU) {
      const eU = [
        ["", `boot unshown, ${UU.step}, ended ${UU.end}`], ...jU.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...jU.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === jU.videoAd ? [] : [
          [", ", `ad:${jU.videoAd}`]
        ],
        [", ", `step visible ${(0,nU.h)(UU.stepVisibleMs)}`],
        [", ", `visible ${(0,nU.h)(UU.visibleMs)}`], ...UU.page.split(" ").filter((UU => "" !== UU)).map(((UU, jU) => [0 === jU ? ", " : " ", UU])), [", ", `waited ${(0,nU.h)(UU.waitedMs)}`], ...UU.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, nU.f)(eU)
    }
  },
  41962: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      f: () => wU,
      g: () => KU,
      k: () => OU
    });
    var nU = eU(938),
      FU = eU(3514);

    function OU(UU) {
      const jU = UU.endsWith(nU.j);
      return {
        text: (jU ? UU.slice(0, -nU.j.length) : UU) || null,
        dropsCache: jU
      }
    }
    const pU = "Either your internet isn't working or this is a bug.";

    function KU(UU, jU) {
      const eU = wU(UU);
      return null !== eU.name && "" === nU.c[eU.name].text && null !== jU ? jU : eU.reason
    }
    const TU = "You were removed from the game.";

    function wU(UU) {
      var jU;
      let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const OU = null !== (jU = Object.keys(nU.c).find((jU => nU.c[jU].code === UU))) && void 0 !== jU ? jU : null;
      if (null === OU) return {
        code: UU,
        name: OU,
        reason: null !== eU && void 0 !== eU ? eU : `${pU}\nCode: ${UU}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: KU,
        canReconnect: wU = !1
      } = nU.c[OU], qU = UU === nU.c.outdatedVersion.code || UU === nU.c.loadRecaptchaError.code;
      return {
        code: UU,
        name: OU,
        reason: "" !== KU ? KU : null !== eU && void 0 !== eU ? eU : UU === nU.c.gameOrPluginKick.code ? TU : `Code: ${UU}`,
        canReconnect: wU,
        automaticallyReconnect: (0, FU.w)(UU),
        requiresRefresh: qU
      }
    }
  },
  41925: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      d: () => qU,
      f: () => pU,
      j: () => FU,
      k: () => KU,
      m: () => wU
    });
    class nU extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function FU(UU) {
      return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
    }
    const OU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function pU(UU) {
      var jU;
      return UU instanceof WebAssembly.RuntimeError || UU instanceof nU || FU(UU) && OU.test(null !== (jU = UU.stack) && void 0 !== jU ? jU : "")
    }

    function KU(UU, jU) {
      if (pU(UU)) throw UU;
      console.error(jU, UU)
    }

    function TU(UU, jU, eU, FU, OU) {
      if (jU % FU !== 0 || jU + eU > UU.byteLength) throw new nU(`${OU}: ${eU} bytes at ${jU}, ${FU}-aligned, outside ${UU.byteLength} bytes of memory`)
    }

    function wU(UU, jU, eU, nU, FU) {
      return 0 === eU ? null : (TU(jU, eU, nU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, FU), new UU(jU, eU, nU))
    }

    function qU(UU, jU, eU, nU, FU) {
      return 0 === jU ? null : (TU(UU, jU, eU, nU, FU), new DataView(UU, jU, eU))
    }
  },
  42013: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    const nU = {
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
  41905: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => JU,
      c: () => WU,
      f: () => AU,
      h: () => uU
    });
    const nU = 2e3,
      FU = "unavailable";
    let OU = () => Promise.resolve().then((() => eU(2478))),
      pU = null,
      KU = null,
      TU = wU();

    function wU() {
      let UU = () => {};
      return {
        promise: new Promise((jU => {
          UU = () => {
            jU(null)
          }
        })),
        resolve: UU
      }
    }

    function qU() {
      if (null === pU) {
        const UU = OU();
        pU = UU, UU.then((jU => {
          pU === UU && (KU = jU)
        }), (() => {
          pU === UU && (pU = null)
        }))
      }
      return pU
    }

    function uU() {
      qU().catch((() => {}))
    }

    function AU() {
      TU.resolve()
    }

    function lU(UU, jU, eU, nU) {
      if (null === UU) return {
        errorKind: jU,
        fingerprint: FU,
        dedupe: `${jU}|${nU}`
      };
      const {
        fingerprint: OU
      } = UU.clientErrorKey(jU, eU, nU);
      return {
        errorKind: jU,
        fingerprint: OU,
        dedupe: OU
      }
    }

    function JU(UU, jU, eU, nU) {
      return null === KU ? nU ? (uU(), lU(null, UU, jU, eU)) : null : lU(KU, UU, jU, eU)
    }
    async function WU(UU, jU, eU) {
      let FU;
      const OU = new Promise((UU => {
        FU = setTimeout((() => {
          UU(null)
        }), nU)
      }));
      try {
        return lU(await Promise.race([qU(), OU, TU.promise]), UU, jU, eU)
      } catch {
        return lU(null, UU, jU, eU)
      } finally {
        clearTimeout(FU)
      }
    }
  },
  41900: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      BUILT_IN_ANIMATIONS_SITE: () => ej,
      CAMERA_DIRECTOR_SITE: () => Tj,
      CORE_ERRORS_SITE: () => kU,
      EVENT_OVERFLOW_SITE: () => jj,
      FIRST_VIEW_SITE: () => Oj,
      GraphicsLostError: () => we,
      HIDDEN_KILL_RETRY_WORDS: () => On,
      JOIN_SITE: () => bU,
      LEAVE_SITE: () => MU,
      MAIN_THREAD_SITE: () => pj,
      MODEL_FEED_SITE: () => xU,
      MODEL_POOL_SITE: () => vU,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Aj,
      NON_FATAL_REPORTS_PER_SESSION: () => Yj,
      PIXEL_N_CHANGE_MEASUREMENT: () => Me,
      PREVIEW_ANIMATIONS_SITE: () => Uj,
      QUALITY_STEPS_SITE: () => wj,
      RENDER_RELOAD_SITE: () => dU,
      REQUEST_DEVICE_SITE: () => Kj,
      TEXTURE_NAMES_SITE: () => PU,
      TEXTURE_PACK_FEED_SITE: () => nj,
      TEXTURE_PACK_SWAP_SITE: () => Fj,
      TurnstilePageError: () => De,
      WASM_LOAD_SITE: () => sU,
      countRenderLost: () => wn,
      crashError: () => ij,
      crashReportsSettled: () => vj,
      deviceLossFields: () => ee,
      deviceLossWords: () => Fn,
      flushCrashReports: () => Mj,
      joinFailureCode: () => Re,
      loadRecoveryCode: () => Je,
      lokiTransport: () => Wj,
      modelFailureCode: () => Ee,
      readTrap: () => Oe,
      renderLoss: () => Tn,
      renderReloadMessage: () => pn,
      reportBootUnshown: () => se,
      reportCameraDirectorFault: () => de,
      reportCoreErrors: () => Ue,
      reportCrash: () => gj,
      reportDataLoadFailure: () => an,
      reportDisconnect: () => Xe,
      reportDroppedRequiredLimits: () => ae,
      reportEventOverflow: () => he,
      reportFirstViewNoTerrain: () => me,
      reportFirstViewUnshown: () => ke,
      reportGlOpenReload: () => ze,
      reportLightFault: () => ie,
      reportLoadRecovery: () => We,
      reportLoadReload: () => te,
      reportMainStall: () => be,
      reportMemoryShed: () => Qe,
      reportModelFailure: () => Be,
      reportModelPoolFailure: () => Ze,
      reportModelsModuleRetry: () => re,
      reportNoBackendRetry: () => Ae,
      reportPageJoinFailure: () => Se,
      reportPixelNChange: () => xe,
      reportReconnectGaveUp: () => oe,
      reportRenderRecovery: () => kj,
      reportRenderReload: () => An,
      reportReplayFault: () => Pe,
      reportStaleBuildReload: () => fn,
      reportStoppedCore: () => Ke,
      reportTerrainTextureFailure: () => Jn,
      reportTexturePackFeedLoadFailure: () => Ie,
      reportTexturePackKeptOut: () => Ge,
      reportUnstreamedCoreLoad: () => He,
      reportUnusedSeat: () => Ne,
      reportWorkerLost: () => Ve,
      reportWorkerStartTimeout: () => ve,
      reportWorldgenGaveUp: () => ge,
      reportWorldgenLoadFailure: () => Ye,
      reportWorldgenWorkerLost: () => ye,
      resetCrashReports: () => Pj,
      setCrashAdPreload: () => cj,
      setCrashBackend: () => Sj,
      setCrashCoreRecycles: () => Nj,
      setCrashScreen: () => Hj,
      setCrashTransport: () => fj,
      showCrash: () => pe,
      showJoinFailure: () => Le,
      showUnsupported: () => qe,
      unknownSkyWords: () => dj,
      unsupportedCrashScreen: () => ue,
      warmCrashCounts: () => Cj
    });
    var nU = eU(789),
      FU = eU(127),
      OU = eU(923),
      pU = eU(1827),
      KU = eU(1686),
      TU = eU(2500),
      wU = eU(977),
      qU = eU(7094),
      uU = eU(2493),
      AU = eU(6856),
      lU = eU(41905),
      JU = eU(7964),
      WU = eU(41909),
      aU = eU(39077),
      zU = eU(3514),
      fU = eU(39071),
      tU = eU(7025),
      HU = eU(858),
      DU = eU(837),
      RU = eU(3523),
      LU = eU(9828),
      SU = eU(1167),
      cU = eU(41922),
      NU = eU(41941),
      XU = eU(41947),
      oU = eU(41950),
      EU = eU(41952),
      BU = eU(41958),
      ZU = eU(41884),
      rU = eU(3467),
      YU = eU(3470),
      IU = eU(41988),
      GU = eU(41943),
      hU = eU(42010),
      VU = eU(42015),
      yU = eU(6356),
      iU = eU(42023),
      gU = eU(41826),
      QU = eU(41593),
      CU = eU(42025);
    const mU = "[bloxd-wasm-client]",
      kU = "coreErrors",
      sU = "wasmLoad",
      bU = "join",
      MU = "leave",
      xU = "modelFeed",
      vU = "modelWorkerPool",
      PU = "textureNames",
      dU = "renderReload",
      Uj = "previewAnimations",
      jj = "eventOverflow",
      ej = "builtInAnimations",
      nj = "texturePackFeed",
      Fj = "texturePackSwap",
      Oj = "firstView",
      pj = "mainThread",
      Kj = "requestDevice",
      Tj = "cameraDirector",
      wj = "qualitySteps",
      qj = 300,
      uj = 64,
      Aj = 8;
    let lj = 0;
    const Jj = new Set,
      Wj = (UU, jU) => {
        const eU = Xj[UU.kind],
          nU = {
            backend: Dj,
            adPreload: Rj,
            coreRecycles: Lj
          };
        if (null === eU) return void aj(UU, jU, nU, null);
        const FU = (0, lU.b)(eU, UU.message, UU.code, UU.fatal);
        null === FU ? bj("Loki", (async () => {
          aj(UU, jU, nU, await (0, lU.c)(eU, UU.message, UU.code))
        })) : aj(UU, jU, nU, FU)
      };

    function aj(UU, jU, eU, nU) {
      let {
        backend: FU,
        adPreload: OU,
        coreRecycles: pU
      } = eU;
      const {
        kind: TU,
        code: wU,
        site: qU,
        fatal: AU,
        details: lU
      } = UU;
      if (!AU)
        if (null === nU || (0, uU.e)(nU.errorKind) || Jj.has(nU.dedupe)) {
          if (lj >= Aj) return;
          lj++
        } else Jj.add(nU.dedupe);
      const JU = {
        ...lU,
        kind: TU,
        code: wU,
        site: qU,
        fatal: String(AU),
        backend: FU
      };
      OU && (JU.adPreload = "true"), pU > 0 && (JU.coreRecycles = String(pU)), null !== nU && (JU.errorKind = nU.errorKind, JU.fingerprint = nU.fingerprint), jU instanceof Error && "string" === typeof jU.stack && (JU.causeStack = jU.stack.slice(0, 2e3)), (0, KU.rD)(ij(UU, jU), JU)
    }
    let zj = Wj;

    function fj(UU) {
      const jU = zj;
      return zj = UU, jU
    }
    let tj = () => {};

    function Hj(UU) {
      const jU = tj;
      return tj = UU, jU
    }
    let Dj = "unpicked",
      Rj = !1,
      Lj = 0;

    function Sj(UU) {
      Dj = UU
    }

    function cj(UU) {
      Rj = UU
    }

    function Nj(UU) {
      Lj = UU
    }
    const Xj = {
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
      oj = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Ej = new Set(["unstreamedLoad"]),
      Bj = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function Zj(UU) {
      return Bj.has(UU) || Ej.has(UU)
    }
    let rj = !1;
    const Yj = 20,
      Ij = new Map;
    let Gj = 0,
      hj = 0;
    const Vj = new Set,
      yj = new Set;

    function ij(UU, jU) {
      const eU = Object.assign(new Error(`${UU.code}: ${UU.message}`), {
        name: "WasmClientCrash",
        cause: null !== jU && void 0 !== jU ? jU : void 0
      });
      return jU instanceof Error && jU.stack && (eU.stack = jU.stack), eU
    }

    function gj(UU) {
      var jU, nU;
      const {
        kind: FU,
        code: OU,
        site: pU,
        fatal: KU,
        message: wU,
        error: qU
      } = UU, uU = !1 !== UU.toTransport && !Ej.has(FU), AU = !KU && uU && !Bj.has(FU), lU = {
        kind: FU,
        code: OU,
        site: pU,
        fatal: KU,
        message: wU,
        details: null !== (jU = UU.details) && void 0 !== jU ? jU : {}
      }, JU = `${OU}@${pU}${void 0===UU.instance?"":`#${UU.instance}`}${KU?"!":""}`, WU = (null !== (nU = Ij.get(JU)) && void 0 !== nU ? nU : 0) + 1;
      if (Ij.set(JU, WU), 1 === WU && (Zj(FU) || sj((() => {
          const jU = UU.countAs;
          void 0 === jU || Vj.has(jU.errorKind) ? (0, TU.m)(FU, OU, wU) : (0, TU.j)(jU.errorKind, jU.code, `${jU.error.name}: ${jU.error.message}`)
        }))), void 0 !== UU.countAs && 1 === WU && mj(UU.countAs), WU > 1 ? 0 === (WU & WU - 1) && sj((() => {
          console.warn(`${mU} ${OU} at ${pU} reported ${WU} times`)
        })) : AU && Gj >= Yj ? sj((() => {
          console.warn(`${mU} ${FU} ${OU} at ${pU}: ${wU} (not sent: the session's ${Yj} went)`, lU.details, null !== qU && void 0 !== qU ? qU : "")
        })) : (AU && Gj++, function(UU, jU, nU, FU) {
          var OU, pU;
          const {
            kind: KU,
            code: wU,
            site: qU,
            fatal: uU,
            message: AU,
            details: lU
          } = UU;
          sj((() => {
            (uU ? console.error : console.warn)(`${mU} ${KU} ${wU} at ${qU}: ${AU}`, lU, null !== jU && void 0 !== jU ? jU : "")
          }));
          const JU = oj[KU],
            WU = null !== (OU = null !== (pU = Xj[KU]) && void 0 !== pU ? pU : JU) && void 0 !== OU ? OU : null;
          FU || null === WU || Qj((async () => {
            const {
              reportCappedWasmFailure: jU,
              reportUncappedWasmFailure: nU,
              reportWasmFailure: FU
            } = await eU.e(288).then((() => eU(39064))), OU = Bj.has(KU) ? nU : void 0 === JU ? FU : jU, pU = function(UU) {
              let {
                kind: jU,
                site: eU,
                fatal: nU,
                details: FU
              } = UU;
              if ("crash" !== jU) return;
              return {
                ...FU,
                site: eU,
                fatal: String(nU)
              }
            }(UU), qU = () => {
              void 0 === pU ? OU(WU, AU, wU) : OU(WU, AU, wU, pU)
            };
            Zj(KU) ? (0, TU.c)(qU) : qU()
          }));
          nU && sj((() => {
            zj(UU, jU)
          }))
        }(lU, qU, uU, void 0 !== UU.countAs)), KU) {
        var aU;
        const jU = null !== (aU = UU.screen) && void 0 !== aU ? aU : {
          text: (0, VU.f)(lU, !0),
          reload: !0,
          stillBlocked: null
        };
        sj((() => {
          tj(jU)
        }))
      }
      return lU
    }

    function Qj(UU) {
      bj("counts", (async () => {
        const {
          peekVisitSessionId: jU
        } = await Promise.resolve().then((() => eU(1246)));
        null !== jU() && (await UU(), rj = !0)
      }))
    }

    function Cj() {
      Promise.all([Promise.resolve().then((() => eU(1246))), eU.e(288).then((() => eU(39064)))]).catch((UU => {
        console.warn(`${mU} the counts' modules didn't load ahead`, UU)
      }))
    }

    function mj(UU) {
      Vj.has(UU.errorKind) || (Vj.add(UU.errorKind), Qj((async () => {
        const {
          reportClientError: jU
        } = await Promise.resolve().then((() => eU(2471)));
        jU(UU.errorKind, UU.error, UU.code, !0, void 0, UU.fields)
      })))
    }

    function kj(UU, jU) {
      bj("render_lost", (async () => {
        const [{
          reportClientError: nU
        }, {
          CAPPED_COUNTS_VISIT_CAP: FU
        }] = await Promise.all([Promise.resolve().then((() => eU(2471))), eU.e(288).then((() => eU(39064)))]);
        nU("render_lost", jU, UU, !0, FU)
      }))
    }

    function sj(UU) {
      try {
        UU()
      } catch (jU) {
        try {
          console.warn(`${mU} could not send a report`, jU)
        } catch {}
      }
    }

    function bj(UU, jU) {
      try {
        const eU = jU().catch((jU => {
          console.warn(`${mU} could not send the report to ${UU}`, jU)
        })).finally((() => {
          yj.delete(eU)
        }));
        yj.add(eU)
      } catch (eU) {
        console.warn(`${mU} could not send the report to ${UU}`, eU)
      }
    }
    async function Mj(UU) {
      let jU;
      (0, lU.f)();
      const eU = new Promise((eU => {
        jU = setTimeout(eU, UU)
      }));
      await Promise.race([xj(), eU]), clearTimeout(jU)
    }
    async function xj() {
      if (await Promise.allSettled([...yj]), rj) try {
        const {
          flushClientAnalyticsEvents: UU
        } = await Promise.resolve().then((() => eU(2014)));
        await UU()
      } catch (UU) {
        console.warn(`${mU} could not send the counts`, UU)
      }
    }
    async function vj() {
      for (; yj.size > 0;) await Promise.allSettled([...yj])
    }

    function Pj() {
      Ij.clear(), Gj = 0, rj = !1, lj = 0, Jj.clear(), hj = 0, Vj.clear(), (0, WU.P)()
    }

    function dj(UU) {
      const jU = "object" === typeof UU && null !== UU ? UU.type : UU;
      return "string" !== typeof jU ? "sky not named" : `sky ${JSON.stringify(Array.from(jU).slice(0,uj).join(""))}`
    }

    function Ue(UU, jU, eU, nU, FU) {
      hj += jU;
      for (const {
          code: TU,
          detail: wU
        }
        of UU) {
        var OU, pU, KU;
        const UU = (0, JU.oe)(TU),
          jU = (0, WU.r)(TU, wU),
          uU = jU || (0, WU.m)(TU, wU),
          AU = (0, WU.C)(TU, wU),
          lU = jU ? "CORE-RenderPreviewLinkPending" : uU ? "CORE-RenderLinkPending" : null !== AU ? (0, WU.B)(AU) : `CORE-${UU}`,
          zU = (0, WU.i)(TU, wU),
          fU = null === nU || void 0 === nU ? void 0 : nU(TU, wU),
          tU = void 0 !== (null === zU || void 0 === zU ? void 0 : zU.gpuDetails),
          HU = tU ? null === (OU = (0, DU.t)()) || void 0 === OU ? void 0 : OU.renderer : void 0,
          RU = tU ? ` ${(0,WU.I)()}` : "",
          LU = Array.from([HU && `gpu ${(0,aU.b)(HU)}`, fU].filter(Boolean).join("; ")).slice(0, qj).join(""),
          SU = `core error ${UU}${null!==(pU=null===zU||void 0===zU?void 0:zU.words)&&void 0!==pU?pU:""}${RU}${LU?`: ${LU}`:""}`,
          cU = {
            errorCode: String(TU),
            detail: String(wU),
            droppedBefore: String(hj),
            wasmBuild: eU.wasm,
            clientVersion: eU.client,
            ...null === zU || void 0 === zU ? void 0 : zU.gpuDetails,
            ...ee(TU, wU)
          };
        if ((0, WU.x)(TU, wU) && (0, qU.h)(), (0, WU.v)(TU, wU)) {
          const UU = (0, WU.R)(TU, wU, WU.c);
          null !== UU && (0, qU.c)(UU);
          const jU = (0, WU.R)(TU, wU, WU.e);
          null !== jU && (0, qU.g)(jU), sj((() => {
            console.info(`${mU} coreError ${lU}: ${SU} (not sent: a session's underwater twins note, no failure)`, cU)
          }))
        } else null !== zU && (0, WU.N)(zU) ? sj((() => {
          console.warn(`${mU} coreError ${lU}: ${SU} (not sent: the session's render warnings of its kind went)`, cU)
        })) : je(TU) ? sj((() => {
          console.warn(`${mU} coreError ${lU}: ${SU} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, cU)
        })) : gj({
          kind: uU || "recovered" === AU ? "recovered" : Fe(TU, wU),
          code: lU,
          site: kU,
          fatal: !1,
          message: SU,
          details: cU,
          instance: null !== (KU = null === zU || void 0 === zU ? void 0 : zU.instance) && void 0 !== KU ? KU : ne(TU, wU, FU)
        })
      }
    }

    function je(UU) {
      if (UU !== JU.M.AudioUnknownSound && UU !== JU.M.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: jU,
        lobbyName: eU
      } = (0, pU.d)();
      return null !== jU && (!!(0, nU.i)(jU) || UU === JU.M.AudioUnknownSound && (0, FU.i)(jU, eU))
    }

    function ee(UU, jU) {
      if (UU !== JU.M.RenderDeviceLost) return;
      const eU = jU >>> JU.U.LINKS_IN_FLIGHT_SHIFT & JU.U.LINKS_IN_FLIGHT_MAX,
        nU = jU >>> JU.U.OLDEST_LINK_SHIFT & JU.U.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(eU),
        oldestLinkMs: String(nU * JU.U.OLDEST_LINK_UNIT_MS)
      }
    }

    function ne(UU, jU, eU) {
      if (UU === JU.M.RenderDeviceLost) return null !== eU && void 0 !== eU ? eU : 0 !== (jU & JU.U.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Fe(UU, jU) {
      return UU === JU.M.JobsHeapGaveUp ? "meshHeap" : (0, WU.o)(UU, jU) ? "linksReadAfterView" : (0, WU.k)(UU, jU) ? "linkCensus" : "coreError"
    }

    function Oe(UU) {
      return (0, iU.n)(UU instanceof gU.d ? UU.trap : UU, rU.F, rU.gb)
    }

    function pe(UU, jU, eU) {
      return Te(UU, jU, eU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Ke(UU, jU, eU) {
      return Te(UU, jU, eU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Te(UU, jU, eU, nU, FU) {
      let {
        memoryDetails: OU = {},
        memoryStep: pU
      } = nU;
      const {
        code: KU,
        details: TU,
        message: wU
      } = (0, cU.E)(UU, jU), qU = [];
      Object.assign(TU, (0, QU.d)(UU.error)), null !== eU && (TU.trapKind = eU.kind, null !== eU.panic && (TU.panic = (0, iU.k)(eU.panic)), eU.refusedBytes > 0 && (TU.refusedAllocation = String(eU.refusedBytes)), qU.push((0, iU.o)(eU.kind, eU.refusedBytes))), void 0 !== pU && qU.push(`memory=${pU}`);
      const uU = UU.error instanceof we;
      return gj({
        kind: "crash",
        code: KU,
        site: UU.site,
        fatal: FU,
        message: [...qU, wU].join("; "),
        details: {
          ...TU,
          ...OU,
          ...void 0 === pU ? {} : {
            memoryStep: pU
          }
        },
        error: UU.error,
        screen: uU ? ue("graphicsLost") : void 0 !== pU ? ue("memory") : void 0
      })
    }
    class we extends Error {}

    function qe(UU, jU, eU) {
      return gj({
        kind: "unsupported",
        code: jU,
        site: sU,
        fatal: !0,
        message: eU,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: UU,
          status: jU
        },
        screen: ue(UU)
      })
    }

    function ue(UU) {
      const jU = (0, OU.u)(HU.siteUsed),
        eU = (0, VU.t)(UU, jU),
        nU = "noContext" === UU || "graphicsLost" === UU ? (0, VU.l)(UU, jU) : null;
      return {
        text: eU,
        reload: "general:tryAgain" === eU.confirm,
        stillBlocked: nU
      }
    }

    function Ae(UU, jU, eU) {
      return gj({
        kind: "recovered",
        code: "reprobed" === UU ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: sU,
        fatal: !1,
        message: eU,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: jU,
          step: UU
        }
      })
    }
    const le = 9;

    function Je(UU) {
      const jU = "recovered" === UU.outcome ? "recovered" : "gave_up",
        eU = "load" === UU.step ? `wasm_load_${jU}${UU.oom?"_oom":""}` : `no_context_${jU}`;
      return "recovered" === UU.outcome ? `${eU}_t${Math.min(UU.tries,le)}` : "load" === UU.step ? `${eU}_${UU.stage}` : eU
    }

    function We(UU) {
      const {
        step: jU,
        outcome: eU,
        tries: nU,
        detail: FU,
        details: OU = {}
      } = UU, pU = "load" === UU.step ? {
        stage: UU.stage,
        ...UU.oom ? {
          oom: "true"
        } : {}
      } : {};
      return gj({
        kind: "recovered",
        code: Je(UU),
        site: sU,
        fatal: !1,
        message: FU,
        details: {
          ...OU,
          step: jU,
          outcome: eU,
          tries: String(nU),
          ...pU
        }
      })
    }

    function ae(UU) {
      return gj({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Kj,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: UU.join(",")
        }
      })
    }

    function ze(UU) {
      return gj({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: sU,
        fatal: !1,
        message: UU
      })
    }
    const fe = "reload=wasm";

    function te(UU, jU, eU) {
      return gj({
        kind: "unsupported",
        code: jU,
        site: sU,
        fatal: !1,
        message: [fe, eU].join("; "),
        details: {
          cause: UU,
          status: jU,
          fallback: "wasmReload"
        }
      })
    }

    function He() {
      const {
        code: UU,
        message: jU
      } = yU.d;
      return gj({
        kind: "unstreamedLoad",
        code: UU,
        site: sU,
        fatal: !1,
        message: jU
      })
    }
    class De extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Re(UU) {
      return UU instanceof EU.r ? 0 === UU.code ? "JOIN-matchmake" : `JOIN-${UU.code}` : UU instanceof EU.d ? 0 === UU.code ? `JOIN-${UU.stage}` : `JOIN-${UU.stage}-${UU.code}` : UU instanceof oU.d ? "JOIN-gameCode" : UU instanceof De ? "JOIN-turnstilePage" : UU instanceof EU.B ? "JOIN-trafficCheck" : UU instanceof LU.e ? "JOIN-timeout" : "JOIN-network"
    }

    function Le(UU, jU) {
      const eU = (0, QU.i)(UU),
        nU = {
          wasmBuild: jU.wasm,
          clientVersion: jU.client
        },
        FU = UU instanceof De ? {
          text: (0, VU.p)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        OU = (0, BU.e)(UU),
        pU = "expected" !== OU;
      return gj({
        kind: "join",
        code: Re(UU),
        site: bU,
        fatal: !0,
        message: eU,
        details: nU,
        error: UU,
        screen: FU,
        toTransport: pU,
        instance: OU
      })
    }

    function Se(UU, jU, eU) {
      var nU;
      const FU = (0, BU.e)(UU),
        OU = {
          cause: (UU instanceof EU.d || UU instanceof EU.r) && null !== (nU = UU.serverText) && void 0 !== nU ? nU : "",
          sinceJoinStart: (0, RU.e)(eU.sinceJoinStartMs),
          game: eU.game,
          ...(0, RU.k)(),
          wasmBuild: jU.wasm,
          clientVersion: jU.client
        };
      return gj({
        kind: "pageJoin",
        code: Re(UU),
        site: bU,
        fatal: !1,
        message: (0, QU.i)(UU),
        details: OU,
        error: UU,
        toTransport: "unrecognised" === FU,
        instance: FU
      })
    }
    const ce = {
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

    function Ne(UU, jU) {
      let {
        unused: eU,
        answered: nU,
        pG: FU
      } = UU;
      const {
        code: OU,
        message: pU
      } = ce[eU], KU = {
        unused: eU,
        answered: String(nU),
        pG: String(FU),
        wasmBuild: jU.wasm,
        clientVersion: jU.client
      };
      return gj({
        kind: "seat",
        code: OU,
        site: bU,
        fatal: !1,
        message: pU,
        details: KU
      })
    }

    function Xe(UU, jU, eU) {
      var nU;
      let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (nU = UU.name) && void 0 !== nU ? nU : String(UU.code);
      const OU = {
          closeCode: String(UU.code),
          recognised: String(null !== UU.name),
          closeReason: eU.closeReason,
          sinceJoined: (0, RU.e)(eU.sinceJoinedMs),
          game: eU.game,
          ...(0, RU.k)(),
          wasmBuild: jU.wasm,
          clientVersion: jU.client
        },
        pU = null === UU.name && !(0, RU.g)(UU.code);
      return gj({
        kind: "disconnect",
        code: FU,
        site: MU,
        fatal: !1,
        message: "Left room",
        details: OU,
        toTransport: pU
      })
    }

    function oe(UU, jU) {
      const eU = {
        ...(0, zU.B)(UU),
        wasmBuild: jU.wasm,
        clientVersion: jU.client
      };
      return gj({
        kind: "disconnect",
        code: `reconnect-${(0,zU.z)(UU)}`,
        site: bU,
        fatal: !1,
        message: "Reconnect failed",
        details: eU
      })
    }

    function Ee(UU) {
      return UU.error instanceof YU.e ? `MODEL-${UU.error.status}` : UU.error instanceof IU.m ? "MODEL-ring" : "MODEL-network"
    }

    function Be(UU, jU) {
      const eU = Ee(UU),
        nU = `model file ${UU.file} ${UU.startup?"(startup) ":""}could not load`,
        FU = {
          file: String(UU.file),
          url: UU.url,
          wasmBuild: jU.wasm,
          clientVersion: jU.client
        };
      return gj({
        kind: UU.startup ? "model" : "modelLate",
        code: eU,
        site: xU,
        fatal: UU.startup,
        message: nU,
        details: FU,
        error: UU.error
      })
    }

    function Ze(UU, jU) {
      const eU = {
        wasmBuild: jU.wasm,
        clientVersion: jU.client
      };
      return gj({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: vU,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: eU,
        error: UU
      })
    }

    function re(UU, jU, eU) {
      const nU = {
        delayMs: String(jU),
        wasmBuild: eU.wasm,
        clientVersion: eU.client
      };
      UU instanceof YU.e && (nU.status = String(UU.status));
      return gj({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: vU,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: nU,
        error: UU
      })
    }

    function Ye(UU, jU) {
      const eU = {
        wasmBuild: jU.wasm,
        clientVersion: jU.client
      };
      return gj({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: cU.C,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: eU,
        error: UU
      })
    }

    function Ie(UU, jU) {
      const eU = {
        wasmBuild: jU.wasm,
        clientVersion: jU.client
      };
      return gj({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: nj,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: eU,
        error: UU
      })
    }

    function Ge(UU, jU, eU, nU) {
      const FU = {
        wasmBuild: nU.wasm,
        clientVersion: nU.client
      };
      return gj({
        kind: "texturePackKeptOut",
        code: (0, AU.f)("wasm", UU, jU),
        site: Fj,
        fatal: !1,
        message: jU.detail,
        details: FU,
        error: eU
      })
    }

    function he(UU, jU) {
      const {
        frames: eU,
        acks: nU,
        mask: FU,
        outcome: OU
      } = UU, pU = {
        frames: String(eU),
        acks: String(nU),
        mask: String(FU),
        outcome: null !== OU && void 0 !== OU ? OU : "resynced",
        wasmBuild: jU.wasm,
        clientVersion: jU.client
      };
      return gj({
        kind: "recovered",
        code: "rejoined" === OU ? "CORE-eventOverflowRejoin" : "failed" === OU ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: jj,
        fatal: !1,
        message: `the event buffer refused records in ${eU} frames`,
        details: pU
      })
    }

    function Ve(UU, jU, eU) {
      return gj({
        kind: "recovered",
        code: "CORE-workerLost",
        site: UU,
        fatal: !1,
        message: `a ${UU} worker was lost`,
        details: {
          reason: jU,
          wasmBuild: eU.wasm,
          clientVersion: eU.client
        }
      })
    }

    function ye(UU, jU, eU, nU) {
      const FU = {
          reason: UU,
          pageBuild: nU.build,
          pageAgeMin: String(Math.floor(nU.ageMs / 6e4)),
          wasmBuild: eU.wasm,
          clientVersion: eU.client
        },
        OU = jU ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return gj({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: cU.C,
        fatal: !1,
        message: OU,
        details: FU
      })
    }

    function ie(UU, jU, eU) {
      const nU = {
        wasmBuild: eU.wasm,
        clientVersion: eU.client
      };
      return gj({
        kind: "recovered",
        code: UU,
        site: cU.q,
        fatal: !1,
        message: jU,
        details: nU
      })
    }

    function ge(UU, jU) {
      const eU = {
        lastReason: UU,
        wasmBuild: jU.wasm,
        clientVersion: jU.client
      };
      return gj({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: cU.C,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: eU
      })
    }

    function Qe(UU, jU, eU) {
      return gj({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: cU.n,
        fatal: !1,
        message: `${(0,ZU.r)(UU)}: the session shed load`,
        details: {
          cause: UU,
          ...jU,
          wasmBuild: eU.wasm,
          clientVersion: eU.client
        }
      })
    }

    function Ce(UU, jU, eU, nU) {
      var FU, OU;
      return {
        game: UU,
        cause: jU,
        census: null === eU ? "none" : JSON.stringify(eU),
        gpu: null !== (FU = null === (OU = (0, DU.t)()) || void 0 === OU ? void 0 : OU.renderer) && void 0 !== FU ? FU : "",
        browser: (0, WU.I)(),
        wasmBuild: nU.wasm,
        clientVersion: nU.client
      }
    }

    function me(UU, jU, eU, nU) {
      const FU = (0, WU.L)(),
        OU = {
          ...Ce(UU, jU, eU, nU),
          renderWarned: String(FU)
        },
        pU = `first view drew no whole terrain in ${GU.f/1e3} s, ${jU}${FU?", render warned":""}`;
      return gj({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Oj,
        fatal: !1,
        message: pU,
        details: OU
      })
    }

    function ke(UU, jU, eU, nU, FU) {
      const OU = {
          ...Ce(UU, eU.cause, nU, FU),
          waitedMs: String(Math.round(jU.waitedMs)),
          visibleMs: String(Math.round(jU.visibleMs)),
          drawnMs: String(Math.round(jU.drawnMs)),
          frames: String(jU.frames),
          renderPending: String(eU.renderPending),
          viewWait: null === eU.wait ? "none" : eU.wait.slice(0, 6).join(",")
        },
        pU = (0, NU.g)(jU, eU);
      return gj({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Oj,
        fatal: !1,
        message: pU,
        details: OU
      })
    }

    function se(UU, jU, eU, nU) {
      var FU, OU;
      const pU = {
          game: UU,
          step: jU.step,
          end: jU.end,
          matchmaking: String(eU.matchmaking),
          pack: String(eU.pack),
          videoAd: eU.videoAd,
          stepVisibleMs: String(Math.round(jU.stepVisibleMs)),
          visibleMs: String(Math.round(jU.visibleMs)),
          stepWaitedMs: String(Math.round(jU.stepWaitedMs)),
          waitedMs: String(Math.round(jU.waitedMs)),
          hides: String(jU.hides),
          seenMs: String(Math.round(jU.seenMs)),
          rafs: String(jU.rafs),
          timers: String(jU.timers),
          timerGapMs: String(Math.round(jU.timerGapMs)),
          gpu: null !== (FU = null === (OU = (0, DU.t)()) || void 0 === OU ? void 0 : OU.renderer) && void 0 !== FU ? FU : "",
          browser: (0, WU.I)(),
          wasmBuild: nU.wasm,
          clientVersion: nU.client
        },
        KU = (0, XU.d)(jU, eU);
      return gj({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: Oj,
        fatal: !1,
        message: KU,
        details: pU
      })
    }

    function be(UU, jU, eU, nU, FU) {
      const OU = (0, fU.d)(),
        pU = (0, fU.b)(UU, jU, eU, nU, OU),
        KU = {
          gpuModel: OU,
          wasmBuild: FU.wasm,
          clientVersion: FU.client
        };
      return gj({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: pj,
        fatal: !1,
        message: pU,
        details: KU
      })
    }
    const Me = "pixel_n_change";

    function xe(UU, jU, eU, nU) {
      const FU = "CORE-pixelNChange";
      (0, KU.logClientMeasurement)(Me, nU, {
        ...eU,
        code: FU,
        message: jU
      });
      const OU = {
        ...eU,
        ...Object.fromEntries(Object.entries(nU).map((UU => {
          let [jU, eU] = UU;
          return [jU, String(eU)]
        })))
      };
      return gj({
        kind: "pixelNChange",
        code: FU,
        site: wj,
        fatal: !1,
        message: jU,
        details: OU,
        instance: UU,
        toTransport: !1
      })
    }

    function ve(UU, jU, eU) {
      return gj({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: UU,
        fatal: !1,
        message: `a ${UU} worker did not start`,
        details: {
          waitedMs: String(Math.round(jU)),
          wasmBuild: eU.wasm,
          clientVersion: eU.client
        }
      })
    }

    function Pe(UU, jU, eU) {
      return gj({
        kind: "recovered",
        code: "CORE-replayFault",
        site: UU,
        fatal: !1,
        message: `the replay's ${UU} failed`,
        details: {
          wasmBuild: eU.wasm,
          clientVersion: eU.client
        },
        error: jU
      })
    }

    function de(UU, jU) {
      const eU = {
          wasmBuild: jU.wasm,
          clientVersion: jU.client
        },
        nU = UU instanceof Error ? UU.message : String(UU);
      return gj({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Tj,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: eU,
        instance: nU,
        error: UU
      })
    }
    const Un = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function jn(UU) {
      if (0 === UU) return "none";
      const jU = [60, 600, 3600].find((jU => UU < jU));
      return void 0 === jU ? "ge3600" : `lt${jU}`
    }

    function en(UU, jU) {
      return null === UU ? "unbound" : (0, tU.i)(jU - UU)
    }
    const nn = ["first", "second", "third"];

    function Fn(UU, jU) {
      var eU;
      let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", FU > 0 ? `hidden restore ${null!==(eU=nn[FU-1])&&void 0!==eU?eU:(0,aU.b)(String(FU))}` : "", 0 !== (UU & JU.U.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (UU & JU.U.LINKS_RUNNING) ? "links running" : "", `frames ${(0,aU.b)(jn(UU&JU.U.FRAMES))}`, `up ${(0,aU.b)(en(jU,nU))}`].filter(Boolean).join(", ")
    }
    const On = ", reloading on webgpu after a hidden gpu process kill";

    function pn(UU, jU, eU) {
      const nU = "lost" === jU && void 0 !== eU ? ` (${eU})` : "";
      return `the ${UU} ${Un[jU]}${nU}`
    }
    const Kn = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Tn(UU, jU, eU, nU) {
      var FU;
      let {
        restoreLost: OU = !1,
        adapterRemembered: pU = !1,
        hiddenKillRetry: KU = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, TU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const wU = null === eU || void 0 === eU ? void 0 : eU.message,
        qU = "pipeline_failed" === jU ? jU : eU instanceof SU.h ? "timeout" : (0, tU.r)("frames_refused" === jU, "string" === typeof wU ? wU : "", "destroyed" === un(eU)),
        uU = null === nU.boundAtMs ? "unbound" : `up${(0,tU.g)(TU-nU.boundAtMs)}`,
        AU = null === nU.adapter ? "no adapter" : (0, tU.o)(nU.adapter),
        lU = `${!0===nU.indirectHangs?" ih":""}${!0===nU.restoresSkipped?" nr":""}${OU?" rl":""}${pU?" ar":""}${KU?" hk":""}`,
        JU = `${qU} ${(0,SU.i)()?"hidden":"visible"} ${uU}${lU} ${AU}`;
      if ("webgpu" !== UU || "lost" !== jU && "frames_refused" !== jU) return {
        detail: JU,
        count: void 0
      };
      return {
        detail: JU,
        count: {
          errorKind: "render_lost",
          error: new Error(JU),
          code: (0, tU.z)(qU, null !== (FU = nU.boundAtMs) && void 0 !== FU ? FU : TU, TU).code,
          fields: {
            renderBackend: CU.c.webgpu
          }
        }
      }
    }

    function wn(UU, jU, eU) {
      const {
        count: nU
      } = Tn("webgpu", UU, jU, eU);
      void 0 !== nU && mj(nU)
    }
    const qn = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function un(UU) {
      var jU;
      return null !== (jU = UU instanceof Error ? UU.reason : void 0) && void 0 !== jU ? jU : ""
    }

    function An(UU, jU, nU) {
      var FU, OU, pU, KU, TU;
      let {
        from: qU,
        cause: uU = "lost",
        restoreLost: AU = !1,
        adapterRemembered: lU = !1,
        error: JU,
        context: zU = Kn,
        session: fU = qn,
        hiddenRestores: DU = 0,
        hiddenKillRetry: RU = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, LU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: SU,
        count: cU
      } = Tn(UU, uU, JU, zU, {
        restoreLost: AU,
        adapterRemembered: lU,
        hiddenKillRetry: RU
      }, LU), NU = {
        reloadFrom: null !== qU && void 0 !== qU ? qU : "",
        losses: String(jU),
        cause: uU,
        detail: SU,
        vendor: null !== (FU = null === (OU = zU.adapter) || void 0 === OU ? void 0 : OU.vendor) && void 0 !== FU ? FU : "",
        architecture: null !== (pU = null === (KU = zU.adapter) || void 0 === KU ? void 0 : KU.architecture) && void 0 !== pU ? pU : "",
        indirectHangs: String(zU.indirectHangs),
        restoresSkipped: String(zU.restoresSkipped),
        restoreLost: String(AU),
        adapterRemembered: String(lU),
        lossReason: un(JU),
        hiddenRestores: String(DU),
        hiddenKillRetry: String(RU),
        samples: String(fU.samples),
        sunShadows: String(fU.sunShadows),
        renderDistance: String(fU.renderDistance),
        gpuFamily: null !== (TU = (0, wU.e)()) && void 0 !== TU ? TU : "",
        browser: (0, WU.I)(),
        siteUsed: HU.siteUsed,
        wasmBuild: nU.wasm,
        clientVersion: nU.client
      }, XU = "webgpu" !== UU && void 0 !== qU ? function(UU, jU, eU, nU) {
        return `: ${UU}, ${jU?"restore lost":"not restored"}, up ${(0,aU.b)(en(eU,nU))}`
      }(qU, AU, zU.boundAtMs, LU) : "", oU = RU ? On : "", EU = `${pn(UU,uU)}${XU}${oU}`, BU = gj({
        kind: "recovered",
        code: "CORE-renderLost",
        site: dU,
        fatal: !1,
        message: EU,
        details: NU,
        error: JU,
        countAs: cU
      });
      return bj("ga", (async () => {
        const {
          logError: jU
        } = await Promise.resolve().then((() => eU(5985))), nU = `${tU.d["webgpu"===UU?"WebGPU":"WebGL2"]}\n Error: ${SU}`;
        jU("warning", nU), jU("error", nU)
      })), BU
    }

    function Jn(UU, jU) {
      var eU, nU;
      const FU = null === UU.name ? "TEXTURE-sources" : null === UU.url ? "TEXTURE-nourl" : UU.error instanceof hU.b ? `TEXTURE-${UU.error.status}` : "TEXTURE-network",
        OU = null === UU.name ? "terrain textures could not load" : `terrain texture ${UU.name} could not load`,
        pU = {
          texture: null !== (eU = UU.name) && void 0 !== eU ? eU : "",
          url: null !== (nU = UU.url) && void 0 !== nU ? nU : "",
          wasmBuild: jU.wasm,
          clientVersion: jU.client
        };
      return gj({
        kind: "terrainTexture",
        code: FU,
        site: cU.A,
        fatal: !1,
        message: OU,
        details: pU,
        error: UU.error
      })
    }
    const Wn = {
      previewAnimations: {
        site: Uj,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: ej,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function an(UU, jU, eU, nU) {
      const {
        site: FU,
        prefix: OU,
        name: pU
      } = Wn[UU], {
        stage: KU,
        error: TU
      } = eU;
      return gj({
        kind: UU,
        code: "decode" === KU ? null === TU ? `${OU}-decode` : `${OU}-trap` : TU instanceof YU.e ? `${OU}-${TU.status}` : `${OU}-network`,
        site: FU,
        fatal: !1,
        message: "decode" === KU ? `${pU} did not decode` : `${pU} could not load`,
        details: {
          url: jU,
          wasmBuild: nU.wasm,
          clientVersion: nU.client
        },
        error: TU
      })
    }
    const zn = "staleBuild";

    function fn(UU, jU, eU) {
      const nU = {
          failedSite: UU.site,
          url: UU.url,
          from: UU.from,
          sameBuild: String(UU.from === jU),
          reloadMs: String(Math.max(0, Date.now() - UU.at)),
          wasmBuild: eU.wasm,
          clientVersion: eU.client
        },
        FU = `reloaded into a newer build after ${UU.site} failed to load: ${UU.error}`;
      return gj({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: zn,
        fatal: !1,
        message: FU,
        details: nU
      })
    }
  },
  41996: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      d: () => OU,
      g: () => pU
    });
    var nU = eU(41587);
    const FU = {
      horizontal: 2,
      vertical: 2
    };

    function OU(UU) {
      return UU()
    }

    function pU(UU, jU) {
      return null === jU ? UU : {
        horizontal: Math.min(UU.horizontal, jU.horizontal),
        vertical: Math.min(UU.vertical, jU.vertical)
      }
    }
    class KU {
      constructor(UU, jU, eU, nU) {
        let OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = UU, this.signals = jU, this.clock = eU, this.onCeiling = nU, this.log = OU, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = UU => this.pacing() || this.held ? new Promise(((jU, eU) => {
          this.queue.push((() => {
            let nU;
            try {
              nU = UU()
            } catch (FU) {
              nU = Promise.reject(FU)
            }
            return nU.then(jU, eU)
          })), this.pump()
        })) : UU(), this.ceiling = UU ? {
          ...FU
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const UU = this.reachableTarget();
        this.setCeiling(null !== UU && TU(FU, UU) ? null : {
          ...FU
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (UU ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(UU) {
        this.target = {
          ...UU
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
          generation: UU
        } = this;
        return jU => UU !== this.generation ? new Promise((() => {})) : this.pace(jU)
      }
      check() {
        if (null === this.joinedAt) return;
        const UU = this.clock.now(),
          jU = UU - this.joinedAt,
          eU = jU >= 36e4,
          nU = eU ? !this.gcHigh() : this.calm();
        jU >= 3e4 && this.signals.markBaseline(), UU - this.lastLogAt >= 3e4 && (this.lastLogAt = UU, this.logState(jU)), !this.loadsReleased && jU >= 18e4 && nU && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(jU/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: FU
        } = this, OU = this.reachableTarget(), pU = this.signals.sheds() > this.shedsAtJoin;
        if (pU && null !== FU && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(jU/1e3)} s after the join`)), null !== FU && null !== OU && !pU && nU && jU >= 9e4 && UU - this.lastStepAt >= 3e4) {
          var KU;
          const nU = function(UU, jU) {
            return UU.horizontal < jU.horizontal ? {
              horizontal: UU.horizontal + 1,
              vertical: UU.vertical
            } : UU.vertical < jU.vertical ? {
              horizontal: UU.horizontal,
              vertical: UU.vertical + 1
            } : null
          }(FU, OU);
          null === nU ? (this.lastStepAt = UU, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(jU/1e3)} s after the join`)) : (eU || (null !== (KU = this.signals.headroomBytes()) && void 0 !== KU ? KU : 1) > 0) && (this.lastStepAt = UU, this.rings++, this.setCeiling(TU(nU, OU) ? null : nU), this.log(`ring ${this.rings} up: render distance [${nU.horizontal}, ${nU.vertical}] of [${OU.horizontal}, ${OU.vertical}], ${Math.round(jU/1e3)} s after the join${eU?" (backstop)":""}`))
        }
        var wU;
        if (this.loadsReleased && (null === this.ceiling || pU)) return this.log(`done ${Math.round(jU/1e3)} s after the join: rings ${this.rings}`), null === (wU = this.stopCheck) || void 0 === wU || wU.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var UU;
        null === (UU = this.stopCheck) || void 0 === UU || UU.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(UU) {
        const jU = this.signals.gc(),
          eU = this.signals.headroomBytes(),
          FU = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(UU/1e3)} s: rings ${this.rings}, ceiling ${FU}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===jU?"-":jU.full30s}${!0===(null===jU||void 0===jU?void 0:jU.high)?" high":""}, headroom ` + (null === eU ? "-" : `${Math.round(eU/nU.g)} MiB`))
      }
      snapshot() {
        var UU, jU;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (UU = null === (jU = this.ceiling) || void 0 === jU ? void 0 : jU.horizontal) && void 0 !== UU ? UU : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const UU = this.signals.gc();
        return null === UU || UU.full30s <= 1 && !UU.high
      }
      gcHigh() {
        var UU;
        return !0 === (null === (UU = this.signals.gc()) || void 0 === UU ? void 0 : UU.high)
      }
      setCeiling(UU) {
        this.ceiling = UU, this.onCeiling(null === UU ? null : {
          ...UU
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var UU, jU, eU;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (UU = this.stopCheck) || void 0 === UU || UU.call(this), this.stopCheck = null, null !== this.ceiling && (jU = this.ceiling, eU = FU, jU.horizontal === eU.horizontal && jU.vertical === eU.vertical) || this.setCeiling({
          ...FU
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
        const UU = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!UU || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const UU = this.clock.now();
            if (this.pressureSince ??= UU, UU - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const UU = this.queue.shift();
          if (void 0 === UU) return;
          this.start(UU)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var UU;
        null === (UU = this.stopPump) || void 0 === UU || UU.call(this), this.stopPump = null
      }
      start(UU) {
        this.running++;
        const {
          generation: jU
        } = this;
        let eU = !1,
          nU = null;
        const FU = () => {
          var UU;
          eU || (eU = !0, null === (UU = nU) || void 0 === UU || UU(), jU === this.generation && (this.running--, this.pump()))
        };
        nU = this.clock.after(1e4, FU), UU().finally(FU)
      }
    }

    function TU(UU, jU) {
      return jU.horizontal <= UU.horizontal && jU.vertical <= UU.vertical
    }
  },
  41943: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      f: () => FU,
      i: () => pU,
      k: () => TU
    });
    var nU = eU(7970);
    const FU = 3e4,
      OU = 900;

    function pU(UU, jU) {
      const eU = null === UU ? 0 : jU - UU;
      return eU <= OU ? eU : 0
    }
    class KU {
      constructor(UU) {
        this.Hu = UU, this.waitedMs = 0, this.lastMs = null
      }
      frame(UU, jU) {
        return !!jU || (this.waitedMs += pU(this.lastMs, UU), this.lastMs = UU, !(this.waitedMs < FU) && (this.Hu(), !0))
      }
    }

    function TU(UU, jU) {
      return 0 === (UU & nU.Y.ChunkRequested) ? "no_chunk_request" : 0 === (UU & nU.Y.ChunkStored) ? "chunk_not_stored" : 0 === (UU & nU.Y.MeshLanded) ? "not_meshed" : null === jU ? "no_frame_drawn" : 0 === jU.terrainParts ? "no_terrain_parts" : jU.terrainCompiling > 0 ? "terrain_compiling" : jU.terrainOpaque + jU.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41941: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      e: () => pU,
      f: () => uU,
      g: () => qU,
      h: () => wU
    });
    var nU = eU(926),
      FU = eU(41943);
    const OU = ["view", "startup", "skipped"];

    function pU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
      return 0 === UU.clientWidth || 0 === UU.clientHeight || 0 === jU.width || 0 === jU.height
    }

    function KU(UU) {
      if (null === UU) return "none";
      const [jU, eU, nU, FU] = UU, OU = [
        ["link", jU],
        ["terrain", eU],
        ["held", nU],
        ["other", FU]
      ];
      let pU = "none",
        KU = 0;
      for (const [TU, wU] of OU) wU > KU && (pU = TU, KU = wU);
      return pU
    }
    class TU {
      constructor(UU) {
        this.gap = UU, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(UU, jU) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = UU, jU || this.pageShown(UU))
      }
      pageShown(UU) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = UU, this.gap.restart(UU))
      }
      animationFrame(UU, jU, eU) {
        !this.open || null === this.visibleFromMs || UU <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === jU ? this.gap.paced() : "skipped" === jU ? this.undrawn.skipped++ : "none" === jU && this.undrawn[eU ? "startup" : "view"]++)
      }
      frame(UU) {
        this.open && (this.drawnMs += (0, FU.i)(this.lastFrameMs, UU), this.lastFrameMs = UU, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(UU, jU) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === UU) return this.gap.stop(), null;
        const eU = null === this.visibleFromMs ? null : this.gap.words(!1, jU);
        return this.gap.stop(), {
          end: UU,
          waitedMs: Math.max(jU - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(jU - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: eU
        }
      }
    }

    function wU(UU) {
      return UU < 5e3 ? "brief" : UU < 15e3 ? "short" : UU < 6e4 ? "long" : "very_long"
    }

    function qU(UU, jU) {
      var eU, nU;
      const FU = [...null === UU.page ? [] : UU.page.split(" "), ...OU.filter((jU => UU.undrawn[jU] > 0)).map((UU => `undrawn:${UU}`)), ...jU.canvasEmpty ? ["canvas:empty"] : []];
      return uU([
        ["", `first view unshown, ${jU.cause}, ended ${UU.end}`],
        [", ", 0 === UU.visibleMs ? "visible none" : `visible ${wU(UU.visibleMs)}`],
        [", ", 0 === UU.frames ? "no frames" : `drew ${wU(UU.drawnMs)}`], ...FU.map(((UU, jU) => [0 === jU ? ", " : " ", UU])), [", ", `waited ${wU(UU.waitedMs)}`],
        [", ", jU.bound ? "bound" : "unbound"], ...jU.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", jU.startupLoaded ? "startup in" : "startup out"],
        [", ", jU.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${KU(jU.wait)}${(null!==(eU=null===(nU=jU.wait)||void 0===nU?void 0:nU[4])&&void 0!==eU?eU:0)>0?" gapped":""}`]
      ])
    }

    function uU(UU) {
      let jU = "";
      for (const [eU, FU] of UU) {
        const UU = jU + eU + FU;
        if (UU.length > nU.bb) break;
        jU = UU
      }
      return jU
    }
  },
  41950: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU,
      g: () => zU,
      i: () => WU,
      m: () => aU,
      n: () => AU,
      q: () => lU,
      r: () => qU,
      u: () => uU,
      x: () => JU
    });
    class nU extends Error {
      constructor(UU) {
        super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
          cause: UU
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
      }
    }
    let FU = null,
      OU = null,
      pU = null;
    const KU = [];
    let TU = null;

    function wU(UU, jU) {
      try {
        UU(jU)
      } catch (eU) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", eU)
      }
    }

    function qU() {
      return TU
    }

    function uU(UU) {
      null === TU ? KU.push(UU) : wU(UU, TU)
    }

    function AU(UU) {
      return FU ??= Promise.all([eU.e(104), eU.e(139), eU.e(219), eU.e(110), eU.e(262), eU.e(296), eU.e(137), eU.e(315), eU.e(132), eU.e(350), eU.e(294), eU.e(351), eU.e(115), eU.e(116), eU.e(265), eU.e(61), eU.e(128), eU.e(361), eU.e(337), eU.e(168), eU.e(314), eU.e(353), eU.e(84)]).then((() => eU(46745))).then((jU => {
        jU.loadAudio(UU), TU = jU;
        for (const UU of KU.splice(0)) wU(UU, jU);
        return jU
      })).catch((UU => {
        throw FU = null, UU
      })), FU
    }
    async function lU(UU, jU) {
      try {
        const eU = await AU(UU);
        await eU.loadClientGame(jU)
      } catch (eU) {
        throw new nU(eU)
      }
    }

    function JU(UU, jU) {
      OU = {
        running: UU,
        shell: jU
      }
    }

    function WU() {
      return pU
    }
    async function aU(UU) {
      const jU = OU;
      if ((null === jU || void 0 === jU ? void 0 : jU.running) !== UU) throw new Error("the core's session has ended");
      const eU = await AU(jU.shell.audio).catch((UU => {
        throw new nU(UU)
      }));
      if (null !== pU) return pU;
      if (OU !== jU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
      if (pU = eU.startGameHost(UU, jU.shell), null === pU) throw new Error("the core's shared tables didn't read, so the game can't start");
      return pU
    }

    function zU() {
      null !== pU && (null !== TU ? TU.endGameHost(pU) : pU.closeGame()), pU = null, OU = null
    }
  },
  41952: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => AU,
      B: () => uU,
      F: () => KU,
      d: () => wU,
      h: () => OU,
      l: () => pU,
      n: () => FU,
      r: () => lU,
      v: () => qU,
      w: () => TU
    });
    var nU = eU(2550);
    const FU = new Uint8Array([12]),
      OU = 2e3,
      pU = 257;

    function KU(UU) {
      const jU = new Uint8Array(4);
      return new DataView(jU.buffer).setUint32(0, UU, !0), jU
    }
    class TU extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class wU extends Error {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(UU), this.stage = jU, this.code = eU, this.serverText = nU, this.socketOpened = FU, this.name = "JoinError"
      }
    }
    class qU extends Error {
      constructor(UU) {
        super(UU), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class uU extends Error {
      constructor(UU) {
        super((0, nU.f)(UU), {
          cause: UU
        }), this.name = "TrafficCheckError"
      }
    }
    class AU extends Error {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(UU, {
          cause: eU
        }), this.networkLost = jU, this.httpStatus = nU, this.name = "SeatRequestError"
      }
    }
    class lU extends Error {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(UU), this.code = jU, this.serverText = eU, this.name = "MatchmakeError"
      }
    }
  },
  41958: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => aU,
      h: () => zU,
      e: () => WU
    });
    var nU = eU(4995),
      FU = eU(3523),
      OU = eU(13183),
      pU = eU(9828),
      KU = eU(41962);
    const TU = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      wU = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function qU(UU, jU) {
      if (UU instanceof pU.e) return {
        at: TU[jU],
        code: 0
      };
      const eU = (0, OU.e)(UU),
        nU = "number" === typeof eU ? eU : 0;
      return null !== (0, KU.f)(nU).name ? {
        at: "refused",
        code: nU
      } : {
        at: wU[jU],
        code: nU
      }
    }
    var uU = eU(41952),
      AU = eU(41969);
    const lU = "seat reservation expired.",
      JU = "early_leave";

    function WU(UU) {
      if (UU instanceof pU.e) return "expected";
      if (UU instanceof uU.A) return UU.networkLost ? "expected" : "unrecognised";
      if (UU instanceof uU.d) {
        if ("closed" === UU.stage && (0 === UU.code || (0, FU.g)(UU.code))) return "expected";
        if ("roomError" === UU.stage && (UU.serverText === lU || UU.serverText === JU)) return "expected"
      }
      return UU instanceof uU.d || UU instanceof uU.r ? null === (0, KU.f)(UU.code).name ? "unrecognised" : "known" : (0, nU.g)(UU) ? "expected" : UU instanceof uU.B || UU instanceof AU.b ? "known" : "unrecognised"
    }

    function aU(UU) {
      return UU instanceof pU.e ? "timedOut" : "expected" !== WU(UU) || (0, nU.g)(UU) || UU instanceof uU.d && 1001 === UU.code ? void 0 : "failed"
    }

    function zU(UU) {
      return UU instanceof uU.d && "attach" !== UU.stage ? qU(UU, "closed" !== UU.stage || UU.socketOpened ? "socket" : "socket_unopened") : UU instanceof uU.A ? {
        at: "seat_lost",
        code: UU.httpStatus
      } : UU instanceof uU.r || UU instanceof pU.e ? qU(UU, UU instanceof pU.e ? UU.leg : "seat") : void 0
    }
  },
  41973: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      c: () => AU,
      f: () => uU
    });
    var nU = eU(32);
    const FU = "wasmJoinWarm",
      OU = 8,
      pU = 64;

    function KU(UU) {
      return "number" === typeof UU && Number.isInteger(UU) && UU >= 0 && UU <= 4294967295
    }

    function TU(UU) {
      if ("object" !== typeof UU || null === UU) return !1;
      const {
        game: jU,
        codes: eU
      } = UU;
      return "string" === typeof jU && "" !== jU && Array.isArray(eU) && eU.every(KU)
    }

    function wU(UU) {
      const jU = UU.getItem(FU);
      return Array.isArray(jU) ? jU.filter(TU).slice(0, OU) : []
    }

    function qU(UU) {
      var jU;
      const eU = wU(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU.g),
        FU = null === UU ? eU[0] : eU.find((jU => jU.game === UU));
      return Uint32Array.from(null !== (jU = null === FU || void 0 === FU ? void 0 : FU.codes.slice(0, pU)) && void 0 !== jU ? jU : [])
    }

    function uU() {
      var UU, jU;
      return null !== (UU = null === (jU = wU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nU.g)[0]) || void 0 === jU ? void 0 : jU.game) && void 0 !== UU ? UU : null
    }

    function AU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU.g;
      const TU = Array.from(jU).filter(KU).slice(0, pU);
      if ("" === UU || 0 === TU.length) return;
      const qU = wU(eU).filter((jU => jU.game !== UU));
      eU.setItem(FU, [{
        game: UU,
        codes: TU
      }, ...qU].slice(0, OU))
    }
  },
  41988: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU,
      g: () => qU,
      k: () => JU,
      m: () => AU
    });
    var nU = eU(3470),
      FU = eU(7964),
      OU = eU(41996),
      pU = eU(41998),
      KU = eU(42001),
      TU = eU(41593);
    const wU = 395,
      qU = 2147483648,
      uU = new Uint8Array(0);
    class AU extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class lU extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class JU {
      constructor(UU, jU, eU) {
        var nU, FU, KU, TU, wU;
        let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = UU, this.onFailure = eU, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Wu = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const uU = null !== (nU = qU.pace) && void 0 !== nU ? nU : OU.d,
          AU = null !== (FU = qU.fetchFile) && void 0 !== FU ? FU : UU => (0, pU.h)(UU);
        this.fetchFile = UU => uU((() => AU(UU))), this.build = (UU, eU) => uU((() => jU(UU, eU))), this.onWritten = null !== (KU = qU.onWritten) && void 0 !== KU ? KU : null, this.onTaken = null !== (TU = qU.onTaken) && void 0 !== TU ? TU : null, this.onPackFileFailed = null !== (wU = qU.onPackFileFailed) && void 0 !== wU ? wU : null, this.startupLeft = new Set(UU.startup);
        for (const OU of UU.startup) this.request(OU)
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
      drawnUrl(UU) {
        return this.drawn.get(UU)
      }
      request(UU) {
        const jU = this.pending.get(UU);
        if (!0 === (null === jU || void 0 === jU ? void 0 : jU.ask)) return;
        const eU = this.Bu(UU, !0);
        eU.recheck = void 0 !== jU;
        const nU = this.drawn.get(UU);
        if (void 0 !== nU) return eU.held = !0, eU.recheck = !0, void this.fetch(UU, eU, nU);
        this.fetchWanted(UU, eU)
      }
      async refresh() {
        const UU = ++this.refreshes,
          jU = new Set;
        for (const OU of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const UU of OU) 0 === (UU & pU.f) && jU.add(UU);
        const eU = [...jU];
        let nU;
        try {
          nU = await Promise.all(eU.map((UU => this.wanted(UU))))
        } catch {
          return null
        }
        if (UU !== this.refreshes) return null;
        const FU = {
          resent: 0,
          refetched: 0,
          delivered: eU.filter((UU => this.drawn.has(UU))).length
        };
        return eU.forEach(((UU, jU) => {
          const {
            url: eU,
            inPlaceOf: OU
          } = nU[jU], pU = this.pending.get(UU);
          if (void 0 !== pU) {
            if (pU.held || void 0 === pU.url) return void(pU.recheck = !0);
            if (pU.url === eU) return;
            FU.refetched++;
            const jU = this.Bu(UU, pU.ask);
            return jU.recheck = pU.recheck, void this.fetch(UU, jU, eU, OU)
          }
          const KU = this.written.get(UU);
          void 0 === KU ? this.drawn.get(UU) !== (null !== eU && void 0 !== eU ? eU : void 0) && (FU.resent++, this.fetch(UU, this.Bu(UU, !1), eU, OU)) : KU.url !== (null !== eU && void 0 !== eU ? eU : "") && (KU.attempt.recheck = !0)
        })), FU
      }
      taken(UU, jU) {
        const eU = new Set,
          nU = new Set;
        for (const FU of Array.from(jU)) 0 === (FU & qU) ? eU.add(FU) : nU.add((FU & ~qU) >>> 0);
        for (const [FU, OU] of this.written) OU.seq > UU || (this.written.delete(FU), eU.has(OU.seq) ? this.refusedFile(FU, OU) : this.takenFile(FU, OU, !OU.empty && !nU.has(OU.seq)))
      }
      takenFile(UU, jU, eU) {
        const {
          attempt: nU
        } = jU;
        if (eU) {
          var FU;
          this.drawn.set(UU, jU.url), this.undrawn.delete(UU), void 0 !== nU.inPlaceOf ? this.refusedPack.set(UU, nU.inPlaceOf) : nU.held || this.refusedPack.delete(UU), null === (FU = this.onTaken) || void 0 === FU || FU.call(this, UU, !0);
          const eU = this.pending.get(UU);
          if (!0 === (null === eU || void 0 === eU ? void 0 : eU.held) && eU.url !== jU.url) {
            const eU = this.Bu(UU, !0);
            eU.held = !0, eU.recheck = !0, this.fetch(UU, eU, jU.url)
          }
        } else {
          var OU;
          this.drawn.has(UU) || this.undrawn.add(UU), null === (OU = this.onTaken) || void 0 === OU || OU.call(this, UU, !1)
        }
        nU.recheck && this.resendIfChanged(UU)
      }
      refusedFile(UU, jU) {
        var eU, nU;
        if (null === (eU = this.onTaken) || void 0 === eU || eU.call(this, UU, !1), this.refusedPack.set(UU, jU.url), this.pending.has(UU)) return void(null === (nU = this.onPackFileFailed) || void 0 === nU || nU.call(this, UU, WU(jU.url)));
        const FU = this.Bu(UU, jU.attempt.ask);
        FU.recheck = jU.attempt.recheck, this.afterRefusal(UU, FU, jU.url)
      }
      async afterRefusal(UU, jU, eU) {
        var nU;
        let FU;
        try {
          FU = await this.wanted(UU)
        } catch (OU) {
          return void(this.pending.get(UU) === jU && this.giveUp(UU, jU, eU, OU))
        }
        this.pending.get(UU) === jU && (FU.inPlaceOf !== eU ? jU.ask || (null !== (nU = FU.url) && void 0 !== nU ? nU : void 0) !== this.drawn.get(UU) ? this.fetch(UU, jU, FU.url, FU.inPlaceOf) : this.pending.delete(UU) : this.fallBack(UU, jU, eU, WU(eU)))
      }
      Bu(UU, jU) {
        const eU = {
          url: void 0,
          ask: jU,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(UU, eU);
        for (let nU = this.ready.length - 1; nU >= 0; nU--) this.ready[nU].file === UU && this.ready.splice(nU, 1);
        return eU
      }
      async wanted(UU) {
        const jU = await this.files.url(UU);
        return null !== jU && this.refusedPack.get(UU) === jU ? {
          url: await this.files.shippedUrl(UU),
          inPlaceOf: jU
        } : {
          url: jU,
          inPlaceOf: void 0
        }
      }
      fetchWanted(UU, jU) {
        const eU = this.files.url(UU);
        eU instanceof Promise ? eU.then((eU => {
          this.fetchFound(UU, jU, eU)
        }), (eU => {
          this.pending.get(UU) === jU && this.giveUp(UU, jU, "", eU)
        })) : this.fetchFound(UU, jU, eU)
      }
      fetchFound(UU, jU, eU) {
        null !== eU && this.refusedPack.get(UU) === eU ? Promise.resolve(this.files.shippedUrl(UU)).then((nU => {
          this.fetch(UU, jU, nU, eU)
        }), (nU => {
          this.pending.get(UU) === jU && this.giveUp(UU, jU, eU, nU)
        })) : this.fetch(UU, jU, eU)
      }
      fetch(UU, jU, eU, nU) {
        this.pending.get(UU) === jU && (jU.url = eU, jU.inPlaceOf = nU, null !== eU ? this.load(UU, jU, eU) : this.buildFile(UU, jU, "", uU))
      }
      load(UU, jU, eU) {
        const nU = this.Wu.get(UU);
        (null === nU || void 0 === nU ? void 0 : nU.url) !== eU ? this.fetchFile(eU).then((nU => {
          var FU, OU;
          this.pending.get(UU) === jU && (this.keptTotal += nU.byteLength - (null !== (FU = null === (OU = this.Wu.get(UU)) || void 0 === OU ? void 0 : OU.glb.byteLength) && void 0 !== FU ? FU : 0), this.Wu.set(UU, {
            url: eU,
            glb: nU
          }), this.buildFile(UU, jU, eU, nU))
        }), (nU => {
          this.pending.get(UU) === jU && this.fallBack(UU, jU, eU, nU)
        })) : this.buildFile(UU, jU, eU, nU.glb)
      }
      buildFile(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const OU = nU.byteLength > 0 && (0, pU.i)(eU) ? (UU | pU.c) >>> 0 : UU;
        this.queueRecord(UU, jU, eU, nU, this.build(OU, nU), FU)
      }
      queueRecord(UU, jU, eU, nU, OU, pU) {
        OU.then((OU => {
          if (this.pending.get(UU) !== jU) return;
          if (FU.w + (0, FU.Ge)(OU.byteLength) > FU.Vc) return void this.ringRefused(UU, jU, eU, new AU(`${aU(eU)}'s record is ${OU.byteLength-KU.d} bytes, past the cmd ring's ${FU.Vc}`), pU);
          const TU = {
            file: UU,
            url: eU,
            payload: OU,
            glb: nU,
            attempt: jU
          };
          pU ? this.ready.unshift(TU) : this.ready.push(TU)
        }))
      }
      async fallBack(UU, jU, eU, nU) {
        var FU;
        let OU = null,
          pU = nU;
        try {
          OU = await this.files.shippedUrl(UU)
        } catch (KU) {
          pU = KU
        }
        this.pending.get(UU) === jU && (null !== OU && OU !== eU ? (null === (FU = this.onPackFileFailed) || void 0 === FU || FU.call(this, UU, nU), jU.ask || this.drawn.get(UU) !== OU ? (jU.url = OU, jU.inPlaceOf = eU, this.load(UU, jU, OU)) : this.pending.delete(UU)) : this.giveUp(UU, jU, eU, pU))
      }
      ringRefused(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, pU.i)(eU) ? this.fallBack(UU, jU, eU, nU): this.giveUp(UU, jU, eU, nU, FU)
      }
      giveUp(UU, jU, eU, FU) {
        let OU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: UU,
          url: aU(eU),
          error: FU,
          startup: this.startupLeft.has(UU)
        }), jU.ask || !this.drawn.has(UU) ? (0, nU.I)(FU) ? this.queueRecord(UU, jU, eU, uU, Promise.resolve((0, KU.k)(UU, (0, TU.i)(FU))), OU) : this.buildFile(UU, jU, eU, uU, OU) : this.pending.delete(UU)
      }
      async resendIfChanged(UU) {
        var jU;
        if (0 !== (UU & pU.f)) return;
        let eU;
        try {
          eU = await this.wanted(UU)
        } catch {
          return
        }(null !== (jU = eU.url) && void 0 !== jU ? jU : void 0) === this.drawn.get(UU) || this.pending.has(UU) || this.written.has(UU) || this.fetch(UU, this.Bu(UU, !1), eU.url, eU.inPlaceOf)
      }
      drain(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === UU) return;
        let eU = 0,
          nU = 0;
        for (; nU < this.ready.length && eU < 262144;) {
          const pU = this.ready[nU];
          if (this.written.has(pU.file)) {
            nU++;
            continue
          }
          const TU = this.nextSeq;
          new DataView(pU.payload.buffer, pU.payload.byteOffset, pU.payload.byteLength).setUint32(KU.e, TU, !0);
          const uU = pU.attempt.held && pU.glb.byteLength > 0 && this.drawn.get(pU.file) === pU.url;
          if (UU(wU, uU ? 1 : 0, pU.payload)) {
            if (this.nextSeq = TU >= qU - 1 ? 1 : TU + 1, this.ready.splice(nU, 1), eU += pU.payload.byteLength, this.pending.delete(pU.file), this.startupLeft.delete(pU.file), this.written.set(pU.file, {
                seq: TU,
                url: pU.url,
                empty: 0 === pU.glb.byteLength,
                attempt: pU.attempt
              }), pU.glb.byteLength > 0) try {
              var FU;
              null === (FU = this.onWritten) || void 0 === FU || FU.call(this, pU.file, pU.glb)
            } catch (OU) {
              console.warn("ModelFeed: reading the file's images failed", OU)
            }
          } else {
            if (null === jU || 0 === pU.glb.byteLength || jU(pU.payload.byteLength)) return;
            this.ready.splice(nU, 1);
            const UU = new AU(`${aU(pU.url)}'s record is ${pU.payload.byteLength-KU.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(pU.file, pU.attempt, pU.url, UU, !0)
          }
        }
      }
    }

    function WU(UU) {
      return new lU(`presentation refused ${aU(UU)}`)
    }

    function aU(UU) {
      return UU.startsWith("data:") ? `${UU.slice(0,Math.min(Math.max(UU.indexOf(","),5),64))},...` : UU
    }
  },
  41998: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      f: () => OU,
      h: () => qU,
      i: () => KU,
      l: () => wU,
      p: () => TU
    });
    var nU = eU(3470),
      FU = eU(6323);
    const OU = 2147483648,
      pU = 1073741824;

    function KU(UU) {
      return UU.startsWith("data:")
    }

    function TU(UU) {
      let {
        onTableFailed: jU,
        packUrl: eU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const nU = wU();
      nU.catch((UU => {
        null === jU || void 0 === jU || jU(UU)
      }));
      const FU = async jU => (await nU).fileUrl((jU & ~OU) >>> 0, UU);
      return {
        startup: [],
        url: async UU => {
          if (eU && 0 === (UU & OU)) {
            const jU = await nU,
              FU = jU.filePackName(UU),
              OU = null === FU || "lifeform" === jU.fileSource(UU) ? null : eU(FU);
            if (null !== OU) return OU
          }
          return FU(UU)
        },
        shippedUrl: FU
      }
    }

    function wU() {
      return eU.e(61).then((() => eU(46769)))
    }
    async function qU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return UU.startsWith("data:") ? (0, FU.d)(UU.slice(UU.indexOf(",") + 1), jU) : (0, nU.x)(UU, {
        spare: jU
      })
    }
  },
  42001: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      e: () => wU,
      i: () => JU,
      k: () => AU,
      n: () => uU,
      p: () => lU
    });
    const nU = 826427981,
      FU = 1,
      OU = 2,
      pU = 44,
      KU = 58,
      TU = 8,
      wU = 4;

    function qU(UU, jU, eU) {
      const FU = (new TextEncoder).encode(eU),
        OU = TU + 4 * (jU.length + 2),
        pU = new Uint8Array(OU + (FU.byteLength + 3 & -4)),
        KU = new DataView(pU.buffer);
      return KU.setUint32(0, UU, !0), KU.setUint32(TU, nU, !0), jU.forEach(((UU, jU) => {
        KU.setUint32(TU + 4 * (jU + 1), UU, !0)
      })), KU.setUint32(OU - 4, FU.byteLength, !0), pU.set(FU, OU), pU
    }

    function uU(UU, jU) {
      return qU(UU, [OU], jU)
    }

    function AU(UU, jU) {
      return qU(UU, [FU, KU], jU)
    }

    function lU(UU, jU) {
      return qU(UU, [FU, pU], jU)
    }

    function JU(UU) {
      const jU = TU;
      if (UU.byteLength < jU + 12) return !1;
      const eU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      return eU.getUint32(jU, !0) === nU && eU.getUint32(jU + 4, !0) === FU && eU.getUint32(jU + 8, !0) === pU
    }
  },
  41826: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      h: () => qU,
      i: () => pU,
      l: () => TU
    });
    var nU = eU(41593);
    class FU extends Error {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${UU}: the module trapped${eU?" in an earlier call":""}: ${String(jU)}`, {
          cause: jU
        }), this.site = UU, this.trap = jU, this.earlier = eU, this.name = "ModuleTrapError", jU instanceof Error && void 0 !== jU.stack && (this.stack = `${this.name}: ${this.message}\n${jU.stack}`)
      }
    }
    const OU = new WeakMap;

    function pU(UU) {
      return OU.has(UU)
    }

    function KU(UU, jU) {
      OU.has(UU) || OU.set(UU, jU)
    }

    function TU(UU, jU) {
      return !!(0, nU.e)(jU) && (KU(UU, jU), !0)
    }
    const wU = [
      ["error", UU => UU.error],
      ["unhandledrejection", UU => UU.reason]
    ];

    function qU(UU, jU, eU) {
      let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return OU.has(UU) ? Promise.reject(new FU(jU, OU.get(UU), !0)) : new Promise(((OU, TU) => {
        const qU = eU => {
            KU(UU, eU), lU(), TU(new FU(jU, eU))
          },
          uU = UU => {
            UU instanceof WebAssembly.RuntimeError ? qU(UU) : (lU(), TU(UU))
          },
          AU = wU.map((UU => {
            let [jU, eU] = UU;
            return [jU, UU => {
              const jU = eU(UU);
              (0, nU.e)(jU) && qU(jU)
            }]
          })),
          lU = () => {
            for (const [UU, jU] of AU) null === pU || void 0 === pU || pU.removeEventListener(UU, jU)
          };
        for (const [UU, jU] of AU) null === pU || void 0 === pU || pU.addEventListener(UU, jU);
        let JU;
        try {
          JU = eU()
        } catch (WU) {
          return void uU(WU)
        }
        JU.then((UU => {
          lU(), OU(UU)
        }), uU)
      }))
    }
  },
  41909: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => RU,
      C: () => HU,
      G: () => DU,
      I: () => CU,
      L: () => MU,
      N: () => bU,
      P: () => xU,
      R: () => rU,
      c: () => EU,
      e: () => BU,
      i: () => mU,
      k: () => iU,
      m: () => VU,
      o: () => hU,
      r: () => yU,
      v: () => IU,
      x: () => YU
    });
    var nU = eU(7970),
      FU = eU(41918),
      OU = eU(39077);
    const pU = 1,
      KU = 18,
      TU = 19,
      wU = 20,
      qU = 21,
      uU = 22,
      AU = 25,
      lU = 23,
      JU = 24,
      WU = {
        [pU]: "link",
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
        [KU]: "retry linked",
        [TU]: "fallback linked",
        [wU]: "fallback failed",
        [qU]: "link stalled",
        [uU]: "link left pending",
        [lU]: "moved to general",
        [JU]: "moved to unlit",
        [AU]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function aU(UU, jU, eU) {
      return UU === KU ? "program retry" : UU === pU ? "program link" : UU === qU ? "program link stall" : UU === uU ? "program link pending" : UU === AU ? "program preview link pending" : UU === TU || UU === wU || UU === lU || UU === JU ? `program ${jU} ${eU}` : "program"
    }
    const zU = 6,
      fU = 7,
      tU = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [zU]: "meshes pack retry recovered",
        [fU]: "meshes pack retry failed"
      };

    function HU(UU, jU) {
      return UU !== nU.n.RenderInternal ? null : jU === zU ? "recovered" : jU === fU ? "failed" : null
    }

    function DU(UU, jU) {
      return void 0 !== UU && null !== jU && UU.includes("model code") ? `${jU} pack: ${UU}` : UU
    }

    function RU(UU) {
      return "recovered" === UU ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const LU = {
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
      SU = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      cU = 14,
      NU = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      XU = {
        11: "none read after view",
        12: "some read after view"
      },
      oU = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...XU,
        ...NU,
        [cU]: "underwater twins tripped"
      },
      EU = 16,
      BU = 17,
      ZU = 5;

    function rU(UU, jU, eU) {
      return UU === nU.n.RenderSerialLinks && (jU & (1 << ZU) - 1) === eU ? jU >>> ZU : null
    }

    function YU(UU, jU) {
      return UU === nU.n.RenderSerialLinks && jU === cU
    }

    function IU(UU, jU) {
      return UU === nU.n.RenderSerialLinks && (void 0 !== NU[jU] || null !== rU(UU, jU, EU) || null !== rU(UU, jU, BU))
    }
    const GU = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function hU(UU, jU) {
      return UU === nU.n.RenderSerialLinks && void 0 !== XU[jU]
    }

    function VU(UU, jU) {
      return UU === nU.n.RenderInternal && (jU >>> 8 & 255) === uU
    }

    function yU(UU, jU) {
      return UU === nU.n.RenderInternal && (jU >>> 8 & 255) === AU
    }

    function iU(UU, jU) {
      return UU === nU.n.RenderSerialLinks && void 0 !== GU[15 & jU]
    }
    const gU = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function QU(UU, jU) {
      var eU;
      return null !== (eU = UU[jU]) && void 0 !== eU ? eU : (0, OU.b)(jU)
    }

    function CU() {
      return (0, OU.b)((0, FU.e)())
    }

    function mU(UU, jU) {
      switch (UU) {
        case nU.n.RenderSceneRowNotDrawn:
          return {
            words: ` ${QU(LU,jU)}`, instance: String(jU), group: String(UU)
          };
        case nU.n.RenderChunkMeshNotDrawn: {
          const eU = 0 === (128 & jU) ? "" : " shortage",
            nU = jU >>> 8;
          return {
            words: ` ${QU(SU,127&jU)}${eU}${0===nU?"":` kind ${(0,OU.b)(nU)}`}`,
            instance: String(jU),
            group: String(UU)
          }
        }
        case nU.n.RenderInternal: {
          const eU = QU(tU, 255 & jU),
            nU = jU >>> 8 & 255;
          if (0 === nU) {
            const nU = HU(UU, jU);
            return null !== nU ? {
              words: ` ${eU}`,
              instance: String(jU),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: nU
              }
            } : {
              words: ` ${eU}`,
              instance: String(jU),
              group: String(UU)
            }
          }
          const FU = QU(WU, nU),
            pU = jU >>> 16;
          return {
            words: ` ${eU} ${FU} program ${(0,OU.b)(pU)}`,
            instance: `${eU} ${FU} ${pU}`,
            group: aU(nU, FU, eU),
            gpuDetails: {
              programFailure: FU,
              program: String(pU)
            }
          }
        }
        case nU.n.RenderSerialLinks: {
          if (iU(UU, jU)) {
            const UU = function(UU) {
              const jU = (jU, eU) => (0, OU.b)(UU >>> jU & (1 << eU) - 1),
                eU = UU >>> 30 & 1 ? " restored" : "";
              return `link census ${GU[15&UU]} linked ${jU(22,8)} failed ${jU(4,6)} retried ${jU(10,6)} fallback ${jU(16,6)}${eU}`
            }(jU);
            return {
              words: ` ${UU}`,
              instance: String(15 & jU),
              group: "link census",
              gpuDetails: {
                linkCensus: UU
              }
            }
          }
          const eU = rU(UU, jU, EU),
            nU = rU(UU, jU, BU),
            FU = null !== eU ? `underwater twins ready ${eU} ms after view` : null !== nU ? `underwater twins slowest step ${nU} ms` : QU(oU, jU);
          return {
            words: ` ${FU}`,
            instance: String(jU),
            group: String(UU),
            gpuDetails: {
              serialLinks: FU
            }
          }
        }
        case nU.n.RenderGlErrorAfterRestore: {
          const eU = QU(gU, 65535 & jU),
            nU = jU >>> 16,
            FU = 65535 !== nU;
          return {
            words: ` ${eU}${FU?` program ${(0,OU.b)(nU)}`:""}`,
            instance: String(jU),
            group: String(UU),
            gpuDetails: FU ? {
              glError: eU,
              program: String(nU)
            } : {
              glError: eU
            }
          }
        }
        default:
          return null
      }
    }
    const kU = 2,
      sU = new Map;

    function bU(UU) {
      let {
        group: jU,
        instance: eU
      } = UU, nU = sU.get(jU);
      return void 0 === nU && (nU = [], sU.set(jU, nU)), !nU.includes(eU) && (nU.length >= kU || (nU.push(eU), !1))
    }

    function MU() {
      return sU.size > 0
    }

    function xU() {
      sU.clear()
    }
  },
  41969: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => NU,
      e: () => YU
    });
    var nU = eU(5841),
      FU = eU(5848),
      OU = eU(2566),
      pU = eU(22),
      KU = eU(6847),
      TU = eU(6010),
      wU = eU(977),
      qU = eU(32),
      uU = (eU(5829), eU(5892));
    const AU = "lowFullModelDraw";

    function lU() {
      const UU = (0, wU.x)(),
        jU = null === UU ? void 0 : function(UU) {
          return "adreno_6" === UU ? (0, uU.d)() ? .1 : 1 : "adreno_7" === UU ? .1 : void 0
        }(UU);
      return void 0 !== jU && function() {
        const UU = qU.g.getItem(AU);
        if ("number" === typeof UU && UU >= 0 && UU < 1) return UU;
        const jU = Math.random();
        return qU.g.setItem(AU, jU), jU
      }() >= jU
    }
    var JU = eU(7970),
      WU = eU(41973),
      aU = eU(41978),
      zU = eU(10404);

    function fU(UU, jU) {
      const eU = aU.o[jU.policy];
      if (void 0 !== jU.builtIn) return UU.setShaderPackPreset((0, nU.d)(jU.builtIn, jU.plantless), eU);
      const FU = (0, zU.b)(jU.variants);
      return UU.setShaderPack(FU.variantFlags, FU.hooks, FU.moduleCodes, (0, aU.F)(jU.layers), eU, jU.keepCircleShadows)
    }
    var tU = eU(41986);
    const HU = 0,
      DU = 1,
      RU = 2,
      LU = 3,
      SU = 4,
      cU = "shaderPack:failedToCompile";
    class NU extends Error {
      constructor(UU) {
        super(`the shader pack can't run in this game: ${UU}`), this.messageKey = UU, this.name = "ShaderPackJoinError"
      }
    }
    let XU = !1;
    const oU = "strict";

    function EU(UU) {
      var jU;
      return null !== (jU = UU.harnessPolicy) && void 0 !== jU ? jU : oU
    }
    class BU {
      constructor(UU) {
        this.deps = UU, this.pagePack = void 0, this.loaded = null, this.policy = oU, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = UU.load().catch((jU => (UU.warn("the shader pack could not load: the game draws without it", jU), {
          status: "none"
        }))).then((async UU => (this.loaded = UU, "active" === UU.status && (this.handOverToPreviews(UU.pack, EU(UU)), this.policy = await this.homePolicy(UU), this.handOver()), UU)))
      }
      async join(UU) {
        this.leave();
        const jU = this.game,
          [eU, OU] = await Promise.all([this.pagePack, this.policyOf(UU)]);
        if (jU !== this.game || "none" === eU.status || XU) return null;
        const pU = "active" === eU.status ? (0, nU.t)(eU.pack, OU) : (0, FU.n)(eU.variants, OU);
        if (pU && "active" === eU.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (pU) {
          const UU = this.cantRun(eU, OU);
          if (null !== UU) return UU
        } else if ("blocked" === eU.status || null === this.packCore()) return null;
        return this.policy = OU, this.handOver(), pU && this.refused ? cU : (this.joined = !0, this.offInThisGame = !pU, null)
      }
      async joinWithoutGame() {
        this.leave();
        const UU = await this.pagePack;
        if ("active" !== UU.status || XU) return;
        const jU = EU(UU);
        jU !== this.policy && (this.policy = jU, this.handOver())
      }
      async replay(UU) {
        var jU;
        const eU = this.join(UU);
        this.replayGame = this.game;
        const nU = await eU;
        null === nU ? (await (null === (jU = this.deps.looks) || void 0 === jU ? void 0 : jU.ensure(this.joinedGlLook()).catch((UU => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", UU)
        }))), this.playable()) : this.deps.failInGame(nU, !1)
      }
      cantRun(UU, jU) {
        const {
          noWebGpu: eU
        } = this.deps, nU = this.packCore();
        if ("blocked" === UU.status) {
          return "shaderPack:failedUnchecked" === UU.messageKey && null === nU && eU.noAdapter ? eU.messageKey : UU.messageKey
        }
        return this.refused || this.failedPolicies.has(jU) ? cU : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !XU
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const UU = this.codeInJoinedGame();
        return null === UU ? null : (0, tU.f)(UU, this.policy)
      }
      implInJoinedGame() {
        const UU = this.codeInJoinedGame();
        return null === UU ? null : (0, tU.c)(UU)
      }
      codeInJoinedGame() {
        var UU;
        return this.runsInJoinedGame() && "active" === (null === (UU = this.loaded) || void 0 === UU ? void 0 : UU.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(cU);
          else {
            null !== this.couldntRun ? this.notify(KU.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [UU, jU] of this.fallbackPolicies) jU.has(this.policy) && this.notifyFallback(UU)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(UU) {
        for (const {
            code: jU,
            detail: eU
          }
          of UU) {
          if (jU !== JU.n.RenderShaderPackNotRun) continue;
          const UU = 255 & eU;
          if (null === this.deps.looks || UU === LU) switch (UU) {
            case HU:
              this.refused = !0, this.failed();
              break;
            case DU:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case RU:
            case SU: {
              const jU = UU === SU ? "sky" : "model";
              let eU = this.fallbackPolicies.get(jU);
              eU || (eU = new Set, this.fallbackPolicies.set(jU, eU)), eU.add(this.policy), this.playing && this.notifyFallback(jU);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (XU) return;
        XU = !0, this.deps.droppedToClassic();
        const {
          looks: UU,
          core: jU,
          previews: eU
        } = this.deps, nU = () => {
          for (const UU of [jU, eU]) null !== UU && UU.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === UU) return void nU();
        (async () => {
          for (let eU = 1;; eU++) try {
            return void await UU.ensure("classic")
          } catch (jU) {
            if (3 === eU) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", jU);
            await (0, OU.c)(2e3)
          }
        })().finally(nU)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(cU) : this.failedWhileJoining = !0)
      }
      fail(UU) {
        const jU = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(UU, jU)
      }
      notifyFallback(UU) {
        this.notified.has(UU) || (this.notified.add(UU), this.notify(KU.h[UU].notice))
      }
      notify(UU, jU) {
        const eU = this.game;
        this.deps.notify(UU, (() => eU === this.game && this.joined), jU)
      }
      packCore() {
        const UU = this.loaded;
        return null === this.deps.looks || "active" === (null === UU || void 0 === UU ? void 0 : UU.status) && void 0 !== UU.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var UU;
        const jU = this.packCore();
        null !== jU && "active" === (null === (UU = this.loaded) || void 0 === UU ? void 0 : UU.status) && (fU(jU, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(UU, jU) {
        const {
          previews: eU
        } = this.deps;
        null === eU || null !== this.deps.looks && void 0 === UU.builtIn || fU(eU, {
          ...UU,
          policy: jU
        })
      }
      homePolicy(UU) {
        const jU = this.deps.likelyGame();
        return null !== UU.harnessPolicy || null === jU ? Promise.resolve(EU(UU)) : this.policyOf(jU)
      }
      policyOf(UU) {
        return this.deps.policyOf(UU).catch((UU => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", UU), oU)))
      }
    }
    const ZU = "wasmShaderPackNotice";
    let rU = !1;

    function YU(UU, jU, FU, OU, wU) {
      let qU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const uU = Promise.all([Promise.resolve().then((() => eU(5881))), Promise.resolve().then((() => eU(5894)))]).then((jU => {
        let [{
          noteShaderPackPresetRenderer: eU
        }, {
          noteShaderPackPresetV2Renderer: nU,
          presetV2RendererOf: FU
        }] = jU;
        eU((() => Promise.resolve(null !== UU && "webgpu" === (null === wU || void 0 === wU ? void 0 : wU.backend)))), nU(FU(null !== UU, wU))
      })).catch((UU => {
        OU("the shader pack preset test could not load", UU)
      }));
      return rU || (rU = !0, pU.m.subscribe(ZU, (UU => {
        let {
          translationKey: jU,
          stillCurrent: eU,
          reasonKey: nU
        } = UU;
        eU() && pU.m.Au("chat", (0, KU.l)(jU, nU))
      }))), new BU({
        load: async () => (await uU, async function(UU, jU) {
          const {
            shaderPackPage: FU,
            harnessShaderPackMode: OU
          } = await Promise.resolve().then((() => eU(5825))), pU = await FU.load();
          if ("active" !== pU.status) return pU;
          const {
            pack: KU
          } = pU;
          if (void 0 !== KU.builtIn) {
            if (null !== UU) {
              if (XU) return {
                status: "none"
              };
              try {
                await UU.ensure("low")
              } catch (wU) {
                return jU("WebGL2's built-in Low look did not load: the page draws the default's", wU), {
                  status: "none"
                }
              }
            }
            const eU = (0, nU.l)(KU.builtIn) && (null !== UU || lU());
            return {
              status: "active",
              pack: {
                builtIn: KU.builtIn,
                plantless: eU
              },
              harnessPolicy: OU()
            }
          }
          const {
            shaderPackTextures: TU
          } = await Promise.resolve().then((() => eU(5899)));
          return {
            status: "active",
            pack: {
              variants: KU.variants,
              layers: TU().layers,
              keepCircleShadows: KU.keepCircleShadows
            },
            harnessPolicy: OU()
          }
        }(qU, OU)),
        policyOf: IU,
        likelyGame: WU.f,
        core: UU,
        previews: jU,
        noWebGpu: FU,
        notify: (UU, jU, eU) => {
          const nU = {
            translationKey: UU,
            stillCurrent: jU,
            reasonKey: eU
          };
          pU.m.Au(ZU, nU, !0)
        },
        failInGame: (UU, jU) => {
          jU && eU.e(330).then((() => eU(44277))).then((UU => {
            let {
              reportShaderPackFailedInGame: jU
            } = UU;
            jU()
          })).catch((UU => {
            OU("the shader pack's failure could not be reported", UU)
          })), pU.m.Au(KU.d, UU)
        },
        looks: qU,
        droppedToClassic: () => {
          (0, TU.e)(), eU.e(330).then((() => eU(44277))).then((UU => {
            let {
              reportLowDroppedToClassic: jU
            } = UU;
            jU()
          })).catch((UU => {
            OU("the built-in Low's drop to the default look could not be reported", UU)
          }))
        },
        warn: OU
      })
    }
    async function IU(UU) {
      var jU;
      const [{
        shaderPackPage: nU,
        harnessShaderPackMode: FU
      }, {
        getShaderPackPolicy: OU
      }] = await Promise.all([Promise.resolve().then((() => eU(5825))), eU.e(331).then((() => eU(55672)))]);
      return await nU.load(), null !== (jU = FU()) && void 0 !== jU ? jU : OU(UU)
    }
  },
  42010: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      e: () => aU,
      h: () => TU,
      l: () => wU,
      n: () => qU,
      q: () => AU
    });
    var nU = eU(41676),
      FU = eU(42013);
    const OU = "atlas:",
      pU = 3e4;
    class KU extends Error {
      constructor(UU, jU) {
        super(`fetching ${UU} answered HTTP ${jU}`), this.url = UU, this.status = jU, this.name = "TerrainTextureFetchError"
      }
    }

    function TU(UU) {
      if (!UU.startsWith(OU)) return null;
      const jU = Number(UU.slice(OU.length));
      return Number.isInteger(jU) && jU >= 0 ? jU : null
    }
    async function wU() {
      const UU = await eU.e(10).then((() => eU(39671)));
      return {
        atlasSheets: UU.blockAtlasUrls,
        texture: jU => {
          var eU, nU, OU;
          return null !== (eU = null !== (nU = null !== (OU = UU.animatedBlockTextures[jU]) && void 0 !== OU ? OU : UU.rotatedBlockTextures[jU]) && void 0 !== nU ? nU : FU.c[jU]) && void 0 !== eU ? eU : null
        }
      }
    }
    async function qU(UU) {
      const jU = new AbortController,
        eU = setTimeout((() => {
          jU.abort(new DOMException(`${UU} took over ${pU} ms`, "TimeoutError"))
        }), pU);
      let nU;
      try {
        const eU = await fetch(UU, {
          signal: jU.signal
        });
        if (!eU.ok) throw new KU(UU, eU.status);
        nU = await eU.blob()
      } finally {
        clearTimeout(eU)
      }
      const FU = await createImageBitmap(nU, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return AU(FU)
      } finally {
        FU.close()
      }
    }
    const uU = 8192;

    function AU(UU) {
      const {
        width: jU,
        height: eU
      } = UU, FU = Math.max(1, Math.min(eU, uU)), OU = (0, nU.g)(jU, FU, {
        willReadFrequently: !0
      });
      if (!OU) throw new Error("no 2D context to read the texture back");
      OU.globalCompositeOperation = "copy";
      const pU = new Uint8Array(jU * eU * 4);
      for (let nU = 0; nU < eU; nU += FU) {
        const KU = Math.min(FU, eU - nU);
        OU.drawImage(UU, 0, nU, jU, KU, 0, 0, jU, KU), pU.set(OU.getImageData(0, 0, jU, KU).data, nU * jU * 4)
      }
      return {
        width: jU,
        height: eU,
        pixels: pU
      }
    }
    async function lU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qU;
      const nU = [],
        FU = await Promise.all(UU.map((async UU => {
          var FU, pU;
          const KU = null !== (FU = null === (pU = jU.decoded) || void 0 === pU ? void 0 : pU.call(jU, UU)) && void 0 !== FU ? FU : null,
            wU = null === KU ? function(UU, jU) {
              if (UU.startsWith(OU)) {
                var eU;
                const nU = TU(UU);
                return null === nU ? null : null !== (eU = jU.atlasSheets[nU]) && void 0 !== eU ? eU : null
              }
              return jU.texture(UU)
            }(UU, jU) : null,
            qU = null !== KU && void 0 !== KU ? KU : null === wU ? null : eU(wU);
          if (null === qU) return nU.push({
            name: UU,
            url: wU,
            error: new Error(`no URL for terrain texture ${UU}`)
          }), null;
          try {
            const jU = await qU;
            if (jU.pixels.byteLength !== jU.width * jU.height * 4) throw new Error(`decoded ${jU.pixels.byteLength} bytes for ${jU.width}x${jU.height} texels`);
            return {
              name: UU,
              texture: jU
            }
          } catch (uU) {
            return nU.push({
              name: UU,
              url: wU,
              error: uU
            }), null
          }
        }))),
        pU = FU.filter((UU => null !== UU)),
        KU = new Uint32Array(2 * pU.length);
      pU.forEach(((UU, jU) => {
        let {
          texture: eU
        } = UU;
        KU[2 * jU] = eU.width, KU[2 * jU + 1] = eU.height
      }));
      return {
        handOver: {
          names: pU.map((UU => {
            let {
              name: jU
            } = UU;
            return jU
          })),
          textures: pU.map((UU => {
            let {
              texture: jU
            } = UU;
            return jU.pixels
          })),
          sizes: KU
        },
        failures: nU
      }
    }
    const JU = [2e3, 1e4, 3e4, 6e4, 12e4];

    function WU() {}
    class aU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JU,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = UU, this.retryMs = jU, this.keepBelow = eU, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wU,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const nU = ++this.started,
          FU = {
            decode: eU.decode,
            wholeAtlas: eU.wholeAtlas
          };
        return this.loadAndHandOver(jU, FU, UU, (() => {
          var UU;
          return nU < this.landed || !1 === (null === (UU = eU.wanted) || void 0 === UU ? void 0 : UU.call(eU))
        }), {
          onTaken: (UU, eU) => {
            this.landed = nU, this.current = {
              mine: nU,
              sources: jU,
              load: FU,
              Wu: UU,
              failed: eU
            }
          }
        })
      }
      restore(UU) {
        var jU;
        const eU = this.current;
        if (null === eU) return Promise.resolve(null);
        if ((null === (jU = this.restoring) || void 0 === jU ? void 0 : jU.mine) === eU.mine) return this.restoring.done;
        const nU = {
          mine: eU.mine,
          done: this.restoreLanded(eU, UU).finally((() => {
            this.restoring === nU && (this.restoring = null)
          }))
        };
        return this.restoring = nU, nU.done
      }
      async restoreLanded(UU, jU) {
        const eU = () => this.landed !== UU.mine,
          {
            Wu: nU
          } = UU;
        if (null !== nU) return this.stopped() ? null : this.core.setTerrainTextures(nU.names, nU.textures, nU.sizes);
        let FU = jU;
        for (let OU = 0;; OU++) {
          const jU = this.retryMs.at(OU),
            nU = {
              allOrNothingExcept: void 0 === jU ? void 0 : UU.failed
            },
            pU = await this.loadAndHandOver(UU.sources, UU.load, FU, eU, nU);
          if (!1 !== pU || void 0 === jU || this.stopped()) return pU;
          if (FU = WU, await new Promise((UU => {
              setTimeout(UU, jU)
            })), eU()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const OU = this.core.terrainTextureNames();
        var pU;
        if (0 === OU.length) return null === (pU = FU.onTaken) || void 0 === pU || pU.call(FU, null, new Set), !0;
        let KU, wU;
        try {
          KU = await UU(), wU = await lU(OU, KU, jU.decode)
        } catch (aU) {
          return nU() ? null : (eU({
            name: null,
            url: null,
            error: aU
          }), !1)
        }
        if (nU() || this.stopped()) return null;
        for (const TU of wU.failures) eU(TU);
        const qU = FU.allOrNothingExcept;
        if (void 0 !== qU && wU.failures.some((UU => {
            let {
              name: jU
            } = UU;
            return null === jU || !qU.has(jU)
          })) || !0 === jU.wholeAtlas && wU.failures.some((UU => {
            let {
              name: jU
            } = UU;
            return null === jU || null !== TU(jU)
          }))) return !1;
        const {
          handOver: uU
        } = wU, AU = function(UU) {
          return UU.textures.reduce(((UU, jU) => UU + jU.byteLength), 0)
        }(uU) < this.keepBelow, JU = this.core.setTerrainTextures(uU.names, uU.textures, uU.sizes, AU ? void 0 : () => {
          !async function(UU, jU) {
            await jU;
            for (const {
                buffer: nU
              }
              of UU) {
              const UU = nU;
              var eU;
              if (!UU.detached) null === (eU = UU.transfer) || void 0 === eU || eU.call(UU, 0)
            }
          }(uU.textures, KU.heldUntil)
        });
        if (JU) {
          var WU;
          const UU = new Set(wU.failures.flatMap((UU => {
            let {
              name: jU
            } = UU;
            return null === jU ? [] : [jU]
          })));
          null === (WU = FU.onTaken) || void 0 === WU || WU.call(FU, AU ? uU : null, UU)
        }
        return JU
      }
    }
  },
  42015: (UU, jU, eU) => {
    function nU(UU) {
      return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
    }
    eU.d(jU, {
      d: () => FU,
      f: () => TU,
      h: () => qU,
      k: () => KU,
      l: () => pU,
      p: () => wU,
      s: () => nU,
      t: () => OU
    });
    const FU = "https://discord.gg/playbloxd";

    function OU(UU, jU) {
      return "download" === UU ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${UU}Title`,
        help: `wasmUnsupported:${UU}Help${jU?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: jU ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: jU ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === UU ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function pU(UU, jU) {
      return {
        ...OU(UU, jU),
        help: jU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
      }
    }

    function KU(UU) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${UU}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function TU(UU, jU) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: jU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: UU.code
        },
        discordLink: jU,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function wU() {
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

    function qU(UU, jU, eU) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: eU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: UU.reason
        },
        discordLink: null === UU.name,
        confirm: jU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41918: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      h: () => wU
    });
    var nU = eU(113),
      FU = eU(7025);
    const OU = "webgpuPipeline";

    function pU(UU) {
      return UU.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let KU = null;

    function TU() {
      if (null === KU) try {
        UU = (0, nU.getBrowserName)(), jU = (0, nU.getBrowserVersion)(), eU = (0, nU.getOperatingSystem)(), FU = (0, nU.getOperatingSystemVersion)(), KU = `${UU.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===jU?"unknown":pU(jU)}-${eU}${void 0===FU?"":`_${pU(FU)}`}`
      } catch (OU) {
        console.warn("The user agent couldn't be read for its browser code", OU), KU = "unknown"
      }
      var UU, jU, eU, FU;
      return KU
    }

    function wU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const jU = `WGPU-${TU()}`,
        nU = (UU, nU) => {
          const {
            reason: pU,
            message: KU
          } = nU, TU = String(KU);
          if ((0, FU.y)(pU, TU)) return;
          const wU = {
            pipeline: null !== UU && void 0 !== UU ? UU : "",
            reason: String(pU),
            browserMessage: TU
          };
          Promise.resolve().then((() => eU(41900))).then((UU => {
            let {
              reportCrash: eU
            } = UU;
            eU({
              kind: "coreError",
              code: jU,
              site: OU,
              fatal: !1,
              message: `${wU.pipeline} ${wU.reason}: ${wU.browserMessage}`,
              details: wU,
              error: nU
            })
          })).catch((UU => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", UU)
          }))
        },
        pU = UU.createRenderPipelineAsync;
      UU.createRenderPipelineAsync = function(UU) {
        return pU.call(this, UU).catch((jU => {
          throw nU(UU.label, jU), jU
        }))
      };
      const KU = UU.createComputePipelineAsync;
      UU.createComputePipelineAsync = function(UU) {
        return KU.call(this, UU).catch((jU => {
          throw nU(UU.label, jU), jU
        }))
      }
    }
  },
  10404: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => XU,
      f: () => oU,
      g: () => SU,
      k: () => LU
    });
    var nU = eU(5848);
    const FU = 8,
      OU = 3,
      pU = 1,
      KU = 2,
      TU = 4,
      wU = 8,
      qU = 16,
      uU = 32,
      AU = 64,
      lU = 128,
      JU = 256,
      WU = 512,
      aU = 1024,
      zU = 2048,
      fU = 16384,
      tU = 32768,
      HU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", nU.l, nU.i];

    function DU(UU) {
      if (!UU) return 0;
      const jU = HU.indexOf(UU);
      if (jU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
      return jU
    }

    function RU(UU) {
      if (0 === UU) return null;
      const jU = HU[UU];
      if (void 0 === jU) throw new Error(`${UU} is not a shader pack hook function id`);
      return jU
    }

    function LU(UU) {
      const jU = nU.c.length;
      return {
        strict: UU >= jU,
        program: nU.c[UU % jU]
      }
    }

    function SU(UU) {
      return Number(UU.strict) * nU.c.length + nU.c.indexOf(UU.program)
    }

    function cU(UU) {
      return "" === UU ? [] : UU.split(" ")
    }

    function NU(UU) {
      if (null === UU) return 0;
      if (UU === nU.l) return JU;
      if (UU === nU.i) return WU;
      throw new Error(`"${UU}" is not what bloxdSky calls`)
    }

    function XU(UU) {
      const jU = {
        variantFlags: new Uint16Array(FU),
        hooks: new Uint8Array(FU * OU),
        moduleCodes: Array(FU).fill(""),
        reads: Array(2 * FU).fill("")
      };
      for (const eU of UU) {
        const UU = SU(eU.key),
          nU = (UU, jU) => null === eU.hooks.surface || eU.reads.fragment.includes(UU) ? 0 : jU;
        jU.variantFlags[UU] = (eU.sceneDepth ? pU : 0) | (eU.movesVertices ? KU : 0) | (eU.sunShadow ? TU : 0) | (eU.airShadow ? wU : 0) | (eU.discards ? qU : 0) | nU("localPosition", uU) | nU("enchantSpeed", AU) | nU("enchantTier", lU) | NU(eU.sky) | (eU.noise ? aU : 0) | (eU.stars ? zU : 0) | (eU.texel ? fU : 0) | (eU.skyCells ? tU : 0), jU.hooks[UU * OU] = DU(eU.hooks.vertex), jU.hooks[UU * OU + 1] = DU(eU.hooks.surface), jU.hooks[UU * OU + 2] = DU(eU.hooks.light), jU.moduleCodes[UU] = eU.moduleCode, jU.reads[2 * UU] = eU.reads.vertex.join(" "), jU.reads[2 * UU + 1] = eU.reads.fragment.join(" ")
      }
      if (UU.some((UU => void 0 !== UU.retryModuleCode))) {
        const eU = Array(FU).fill("");
        for (const jU of UU) eU[SU(jU.key)] = jU.retryModuleCode ?? "";
        jU.moduleCodes.push(...eU)
      }
      return jU
    }

    function oU(UU) {
      const {
        hooks: jU,
        moduleCodes: eU,
        reads: uU
      } = UU;
      return Array.from(UU.variantFlags, ((UU, AU) => {
        const lU = AU * OU,
          HU = eU[FU + AU];
        return {
          key: LU(AU),
          hooks: {
            vertex: RU(jU[lU]),
            surface: RU(jU[lU + 1]),
            light: RU(jU[lU + 2])
          },
          moduleCode: eU[AU],
          sceneDepth: 0 !== (UU & pU),
          sunShadow: 0 !== (UU & TU),
          airShadow: 0 !== (UU & wU),
          movesVertices: 0 !== (UU & KU),
          discards: 0 !== (UU & qU),
          sky: 0 !== (UU & JU) ? nU.l : 0 !== (UU & WU) ? nU.i : null,
          noise: 0 !== (UU & aU),
          stars: 0 !== (UU & zU),
          texel: 0 !== (UU & fU),
          skyCells: 0 !== (UU & tU),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(eU[AU]),
          reads: {
            vertex: cU(uU[2 * AU]),
            fragment: cU(uU[2 * AU + 1])
          },
          ...HU ? {
            retryModuleCode: HU
          } : {}
        }
      }))
    }
  },
  41978: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => TU,
      E: () => pU,
      F: () => tU,
      J: () => aU,
      M: () => zU,
      N: () => fU,
      d: () => FU,
      h: () => nU,
      l: () => WU,
      m: () => lU,
      o: () => HU,
      q: () => qU,
      s: () => uU,
      t: () => OU,
      w: () => wU,
      y: () => KU
    });
    const nU = 3,
      FU = 0,
      OU = 1,
      pU = 2,
      KU = {
        uniform: 3,
        EA: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      TU = 10,
      wU = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      qU = {
        texture: 14,
        sampler: 15
      },
      uU = 256,
      AU = "BloxdPackInputs",
      lU = "bloxdPackInputs",
      JU = [{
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
      WU = 80;

    function aU() {
      const UU = JU.map((UU => {
          let {
            name: jU,
            type: eU
          } = UU;
          return `    ${jU}: ${eU},\n`
        })).join(""),
        jU = `@group(${nU})`,
        eU = qU;
      return `struct ${AU} {\n${UU}}\n${jU} @binding(${FU}) var<uniform> ${lU}: ${AU};\n${jU} @binding(${eU.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${jU} @binding(${eU.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function zU() {
      const UU = new Uint8Array(uU * uU * 4);
      for (let jU = 0; jU < UU.length; jU++) {
        let eU = jU ^ jU >>> 16;
        eU = Math.imul(eU, 2146121005), eU ^= eU >>> 15, eU = Math.imul(eU, 2221713035), UU[jU] = (eU ^ eU >>> 16) >>> 24
      }
      return UU
    }

    function fU(UU, jU) {
      const eU = new DataView(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, WU),
        [nU, FU, OU, pU, KU, TU] = JU;
      eU.setFloat32(nU.offset, jU.seconds, !0), eU.setUint32(FU.offset, jU.lit ? 1 : 0, !0);
      for (let wU = 0; wU < 3; wU++) eU.setInt32(OU.offset + 4 * wU, jU.renderOffset[wU], !0), eU.setFloat32(pU.offset + 4 * wU, jU.sunDirection[wU], !0), eU.setFloat32(KU.offset + 4 * wU, jU.eyePosition[wU], !0), eU.setFloat32(TU.offset + 4 * wU, jU.shadowDirection[wU], !0)
    }

    function tU(UU) {
      const jU = new Uint32Array(Math.max(1, UU.length));
      return UU.forEach(((UU, eU) => {
        let {
          id: nU,
          rotation: FU
        } = UU;
        jU[eU] = 65535 & nU | (3 & FU) << 16
      })), jU
    }
    const HU = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42023: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      h: () => OU,
      k: () => TU,
      n: () => pU,
      o: () => FU
    });
    const nU = /^alloc_failed (\d+) bytes$/;

    function FU(UU, jU) {
      return OU(UU, jU) ? `trap=alloc_failed ${jU} bytes` : `trap=${UU}`
    }

    function OU(UU, jU) {
      return "unreachable" === UU && jU > 0
    }

    function pU(UU, jU, eU) {
      const nU = function(UU) {
        return UU instanceof WebAssembly.RuntimeError ? /unreachable/i.test(UU.message) ? "unreachable" : /out of bounds/i.test(UU.message) ? "out_of_bounds" : "runtime_error" : (UU instanceof RangeError || UU instanceof Error && "InternalError" === UU.name) && /call stack|recursion/i.test(UU.message) ? "stack_overflow" : "js_error"
      }(UU);
      if ("unreachable" !== nU) return {
        kind: nU,
        panic: null,
        refusedBytes: 0
      };
      const FU = jU(),
        OU = eU();
      return {
        kind: nU,
        panic: OU > 0 ? null : FU,
        refusedBytes: OU
      }
    }
    const KU = 300;

    function TU(UU) {
      return UU.replace(/\s*\n\s*/g, " / ").slice(0, KU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);