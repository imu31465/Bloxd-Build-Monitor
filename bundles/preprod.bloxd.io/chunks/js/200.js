export const id = 200;
export const ids = [200];
export const modules = {
  38596: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      f: () => ye
    });
    var Me = Ne(961),
      qe = Ne(38598);

    function ye() {
      var ee;
      return null !== (ee = (0, Me.A)()) && void 0 !== ee ? ee : "unknown"
    }

    function Ye(ee, Pe, Ne, Me, ye) {
      const Ye = null === Pe ? "untimed" : `${Math.round(Pe)} ms`;
      return `frames stalled, ${Ne}, gpu ${(0,qe.e)(ye)}, blocking ${Ye}, drawn ${Math.round(ee)} ms apart, timers ${Me.timers}, timer gap ${Math.round(Me.longestGapMs)} ms`
    }
  },
  12978: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      c: () => le,
      d: () => Ye,
      g: () => Qe,
      h: () => xe,
      i: () => Le,
      j: () => Re
    });
    var Me = Ne(923),
      qe = Ne(7145);

    function ye(ee) {
      return Ye(ee) === Me.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ye(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }
    const te = new Set([Me.c.failedConnectionArgs.code, Me.c.failedConnectionArgs2.code, Me.c.failedConnectionArgs4.code, Me.c.failedConnectionArgs5.code]);

    function le(ee) {
      return "refused" === (null === ee || void 0 === ee ? void 0 : ee.at) && te.has(ee.code)
    }
    let se = 0;

    function Qe() {
      return se++, 1 === se ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xe(ee) {
      var Pe;
      return null !== (Pe = Object.keys(qe.c).find((Pe => qe.c[Pe] === ee))) && void 0 !== Pe ? Pe : null
    }

    function Re(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Le = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38598: (ee, Pe, Ne) => {
    function Me(ee) {
      return String(ee).replace(/\d/g, (ee => String.fromCharCode(97 + Number(ee))))
    }
    Ne.d(Pe, {
      e: () => Me
    })
  },
  41489: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => Ye
    });
    var Me = Ne(41478);
    const qe = ["boot", "core_ready", "joined"];
    class ye {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = ee, this.frames = Pe, this.onOver = Ne, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = ee, this.step = Ne, this.stepAtMs = ee, Pe || this.show(ee), !0)
      }
      reach(ee, Pe) {
        !this.open || qe.indexOf(ee) <= qe.indexOf(this.step) || (this.step = ee, this.stepAtMs = Pe, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(Pe - this.visibleFromMs, 0), this.visibleFromMs = Pe, this.gap.restart(Pe)))
      }
      pageShown(ee) {
        this.open && null === this.visibleFromMs && this.show(ee)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(ee, Pe) {
        var Ne, Me, qe, ye;
        const Ye = this.startMs;
        if (null === Ye || this.over) return null;
        const te = null === this.visibleFromMs ? 0 : Math.max(Pe - this.visibleFromMs, 0);
        if (this.visibleMs + te < 2e3) return "hidden" !== ee ? this.done() : null !== this.visibleFromMs && (this.hide(Pe), this.hides++), null;
        const le = null === this.visibleFromMs ? null : this.gap.seen(Pe),
          se = {
            end: ee,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + te,
            visibleMs: this.visibleMs + te,
            waitedMs: Math.max(Pe - Ye, 0),
            stepWaitedMs: Math.max(Pe - this.stepAtMs, 0),
            hides: this.hides,
            page: null === le ? "" : this.gap.words(!1, Pe),
            seenMs: null !== (Ne = null === le || void 0 === le ? void 0 : le.spanMs) && void 0 !== Ne ? Ne : 0,
            rafs: null !== (Me = null === le || void 0 === le ? void 0 : le.rafs) && void 0 !== Me ? Me : 0,
            timers: null !== (qe = null === le || void 0 === le ? void 0 : le.timers) && void 0 !== qe ? qe : 0,
            timerGapMs: null !== (ye = null === le || void 0 === le ? void 0 : le.longestGapMs) && void 0 !== ye ? ye : 0
          };
        return this.done(), se
      }
      show(ee) {
        this.visibleFromMs = ee, this.gap.restart(ee), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(ee) {
        if (null === this.visibleFromMs) return;
        const Pe = Math.max(ee - this.visibleFromMs, 0);
        this.visibleMs += Pe, this.stepVisibleMs += Pe, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function Ye(ee, Pe) {
      const Ne = [
        ["", `boot unshown, ${ee.step}, ended ${ee.end}`], ...Pe.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...Pe.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === Pe.videoAd ? [] : [
          [", ", `ad:${Pe.videoAd}`]
        ],
        [", ", `step visible ${(0,Me.g)(ee.stepVisibleMs)}`],
        [", ", `visible ${(0,Me.g)(ee.visibleMs)}`], ...ee.page.split(" ").filter((ee => "" !== ee)).map(((ee, Pe) => [0 === Pe ? ", " : " ", ee])), [", ", `waited ${(0,Me.g)(ee.waitedMs)}`], ...ee.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, Me.d)(Ne)
    }
  },
  41517: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      i: () => se,
      k: () => te,
      o: () => ye
    });
    var Me = Ne(923),
      qe = Ne(3462);

    function ye(ee) {
      const Pe = ee.endsWith(Me.f);
      return {
        text: (Pe ? ee.slice(0, -Me.f.length) : ee) || null,
        dropsCache: Pe
      }
    }
    const Ye = "Either your internet isn't working or this is a bug.";

    function te(ee, Pe) {
      const Ne = se(ee);
      return null !== Ne.name && "" === Me.c[Ne.name].text && null !== Pe ? Pe : Ne.reason
    }
    const le = "You were removed from the game.";

    function se(ee) {
      var Pe;
      let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ye = null !== (Pe = Object.keys(Me.c).find((Pe => Me.c[Pe].code === ee))) && void 0 !== Pe ? Pe : null;
      if (null === ye) return {
        code: ee,
        name: ye,
        reason: null !== Ne && void 0 !== Ne ? Ne : `${Ye}\nCode: ${ee}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: te,
        canReconnect: se = !1
      } = Me.c[ye], Qe = ee === Me.c.outdatedVersion.code || ee === Me.c.loadRecaptchaError.code;
      return {
        code: ee,
        name: ye,
        reason: "" !== te ? te : null !== Ne && void 0 !== Ne ? Ne : ee === Me.c.gameOrPluginKick.code ? le : `Code: ${ee}`,
        canReconnect: se,
        automaticallyReconnect: (0, qe.o)(ee),
        requiresRefresh: Qe
      }
    }
  },
  41447: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      c: () => Qe,
      e: () => Ye,
      h: () => qe,
      k: () => te,
      m: () => se
    });
    class Me extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function qe(ee) {
      return ee instanceof RangeError && /call stack/i.test(ee.message) || ee instanceof Error && "InternalError" === ee.name && /recursion/i.test(ee.message)
    }
    const ye = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ye(ee) {
      var Pe;
      return ee instanceof WebAssembly.RuntimeError || ee instanceof Me || qe(ee) && ye.test(null !== (Pe = ee.stack) && void 0 !== Pe ? Pe : "")
    }

    function te(ee, Pe) {
      if (Ye(ee)) throw ee;
      console.error(Pe, ee)
    }

    function le(ee, Pe, Ne, qe, ye) {
      if (Pe % qe !== 0 || Pe + Ne > ee.byteLength) throw new Me(`${ye}: ${Ne} bytes at ${Pe}, ${qe}-aligned, outside ${ee.byteLength} bytes of memory`)
    }

    function se(ee, Pe, Ne, Me, qe) {
      return 0 === Ne ? null : (le(Pe, Ne, Me * ee.BYTES_PER_ELEMENT, ee.BYTES_PER_ELEMENT, qe), new ee(Pe, Ne, Me))
    }

    function Qe(ee, Pe, Ne, Me, qe) {
      return 0 === Pe ? null : (le(ee, Pe, Ne, Me, qe), new DataView(ee, Pe, Ne))
    }
  },
  41571: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    const Me = {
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
  41416: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => me,
      e: () => he,
      f: () => Re,
      g: () => xe
    });
    const Me = 2e3,
      qe = "unavailable";
    let ye = () => Promise.resolve().then((() => Ne(2434))),
      Ye = null,
      te = null,
      le = se();

    function se() {
      let ee = () => {};
      return {
        promise: new Promise((Pe => {
          ee = () => {
            Pe(null)
          }
        })),
        resolve: ee
      }
    }

    function Qe() {
      if (null === Ye) {
        const ee = ye();
        Ye = ee, ee.then((Pe => {
          Ye === ee && (te = Pe)
        }), (() => {
          Ye === ee && (Ye = null)
        }))
      }
      return Ye
    }

    function xe() {
      Qe().catch((() => {}))
    }

    function Re() {
      le.resolve()
    }

    function Le(ee, Pe, Ne, Me) {
      if (null === ee) return {
        errorKind: Pe,
        fingerprint: qe,
        dedupe: `${Pe}|${Me}`
      };
      const {
        fingerprint: ye
      } = ee.clientErrorKey(Pe, Ne, Me);
      return {
        errorKind: Pe,
        fingerprint: ye,
        dedupe: ye
      }
    }

    function me(ee, Pe, Ne, Me) {
      return null === te ? Me ? (xe(), Le(null, ee, Pe, Ne)) : null : Le(te, ee, Pe, Ne)
    }
    async function he(ee, Pe, Ne) {
      let qe;
      const ye = new Promise((ee => {
        qe = setTimeout((() => {
          ee(null)
        }), Me)
      }));
      try {
        return Le(await Promise.race([Qe(), ye, le.promise]), ee, Pe, Ne)
      } catch {
        return Le(null, ee, Pe, Ne)
      } finally {
        clearTimeout(qe)
      }
    }
  },
  41408: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      BUILT_IN_ANIMATIONS_SITE: () => MP,
      CAMERA_DIRECTOR_SITE: () => sP,
      CORE_ERRORS_SITE: () => fe,
      EVENT_OVERFLOW_SITE: () => NP,
      FIRST_VIEW_SITE: () => YP,
      GraphicsLostError: () => xN,
      HIDDEN_KILL_RETRY_WORDS: () => tM,
      JOIN_SITE: () => ie,
      LEAVE_SITE: () => Oe,
      MAIN_THREAD_SITE: () => tP,
      MODEL_FEED_SITE: () => ce,
      MODEL_POOL_SITE: () => ae,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => LP,
      NON_FATAL_REPORTS_PER_SESSION: () => nP,
      PIXEL_N_CHANGE_MEASUREMENT: () => cN,
      PREVIEW_ANIMATIONS_SITE: () => PP,
      QUALITY_STEPS_SITE: () => QP,
      RENDER_RELOAD_SITE: () => eP,
      REQUEST_DEVICE_SITE: () => lP,
      TEXTURE_NAMES_SITE: () => be,
      TEXTURE_PACK_FEED_SITE: () => qP,
      TEXTURE_PACK_SWAP_SITE: () => yP,
      TurnstilePageError: () => ZN,
      WASM_LOAD_SITE: () => Ie,
      countRenderLost: () => xM,
      crashError: () => gP,
      crashReportsSettled: () => aP,
      deviceLossFields: () => qN,
      deviceLossWords: () => YM,
      flushCrashReports: () => OP,
      joinFailureCode: () => jN,
      loadRecoveryCode: () => uN,
      lokiTransport: () => uP,
      modelFailureCode: () => vN,
      readTrap: () => tN,
      renderLoss: () => QM,
      renderReloadMessage: () => lM,
      reportBootUnshown: () => iN,
      reportCameraDirectorFault: () => PM,
      reportCoreErrors: () => PN,
      reportCrash: () => GP,
      reportDataLoadFailure: () => HM,
      reportDisconnect: () => DN,
      reportDroppedRequiredLimits: () => XN,
      reportEventOverflow: () => TN,
      reportFirstViewNoTerrain: () => fN,
      reportFirstViewUnshown: () => IN,
      reportGlOpenReload: () => dN,
      reportLightFault: () => GN,
      reportLoadRecovery: () => HN,
      reportLoadReload: () => FN,
      reportMainStall: () => ON,
      reportMemoryShed: () => BN,
      reportModelFailure: () => pN,
      reportModelPoolFailure: () => AN,
      reportModelsModuleRetry: () => nN,
      reportNoBackendRetry: () => mN,
      reportPageJoinFailure: () => zN,
      reportPixelNChange: () => aN,
      reportReconnectGaveUp: () => JN,
      reportRenderRecovery: () => fP,
      reportRenderReload: () => mM,
      reportReplayFault: () => eM,
      reportStaleBuildReload: () => dM,
      reportStoppedCore: () => sN,
      reportTerrainTextureFailure: () => hM,
      reportTexturePackFeedLoadFailure: () => wN,
      reportTexturePackKeptOut: () => EN,
      reportUnstreamedCoreLoad: () => SN,
      reportUnusedSeat: () => kN,
      reportWorkerLost: () => oN,
      reportWorkerStartTimeout: () => bN,
      reportWorldgenGaveUp: () => rN,
      reportWorldgenLoadFailure: () => UN,
      reportWorldgenWorkerLost: () => gN,
      resetCrashReports: () => bP,
      setCrashAdPreload: () => zP,
      setCrashBackend: () => KP,
      setCrashCoreRecycles: () => WP,
      setCrashScreen: () => FP,
      setCrashTransport: () => dP,
      showCrash: () => lN,
      showJoinFailure: () => KN,
      showUnsupported: () => RN,
      unknownSkyWords: () => eN,
      unsupportedCrashScreen: () => LN,
      warmCrashCounts: () => BP
    });
    var Me = Ne(767),
      qe = Ne(120),
      ye = Ne(913),
      Ye = Ne(1818),
      te = Ne(1668),
      le = Ne(1670),
      se = Ne(2451),
      Qe = Ne(961),
      xe = Ne(6986),
      Re = Ne(2449),
      Le = Ne(6738),
      me = Ne(41416),
      he = Ne(7847),
      ue = Ne(41424),
      He = Ne(38598),
      Xe = Ne(3462),
      de = Ne(38596),
      Ve = Ne(6899),
      Fe = Ne(846),
      Se = Ne(818),
      Ze = Ne(3465),
      je = Ne(9605),
      Ke = Ne(1136),
      ze = Ne(41438),
      We = Ne(41478),
      ke = Ne(41489),
      De = Ne(41496),
      Je = Ne(41503),
      ve = Ne(41508),
      pe = Ne(41396),
      Ae = Ne(3393),
      ne = Ne(3402),
      Ue = Ne(41541),
      we = Ne(41482),
      Ee = Ne(41562),
      Te = Ne(41575),
      oe = Ne(6280),
      ge = Ne(41584),
      Ge = Ne(41330),
      re = Ne(41100),
      Be = Ne(41590);
    const Ce = "[bloxd-wasm-client]",
      fe = "coreErrors",
      Ie = "wasmLoad",
      ie = "join",
      Oe = "leave",
      ce = "modelFeed",
      ae = "modelWorkerPool",
      be = "textureNames",
      eP = "renderReload",
      PP = "previewAnimations",
      NP = "eventOverflow",
      MP = "builtInAnimations",
      qP = "texturePackFeed",
      yP = "texturePackSwap",
      YP = "firstView",
      tP = "mainThread",
      lP = "requestDevice",
      sP = "cameraDirector",
      QP = "qualitySteps",
      xP = 300,
      RP = 64,
      LP = 8;
    let mP = 0;
    const hP = new Set,
      uP = (ee, Pe) => {
        const Ne = kP[ee.kind],
          Me = {
            backend: SP,
            adPreload: ZP,
            coreRecycles: jP
          };
        if (null === Ne) return void HP(ee, Pe, Me, null);
        const qe = (0, me.c)(Ne, ee.message, ee.code, ee.fatal);
        null === qe ? iP("Loki", (async () => {
          HP(ee, Pe, Me, await (0, me.e)(Ne, ee.message, ee.code))
        })) : HP(ee, Pe, Me, qe)
      };

    function HP(ee, Pe, Ne, Me) {
      let {
        backend: qe,
        adPreload: ye,
        coreRecycles: Ye
      } = Ne;
      const {
        kind: te,
        code: se,
        site: Qe,
        fatal: xe,
        details: Le
      } = ee;
      if (!xe)
        if (null === Me || (0, Re.d)(Me.errorKind) || hP.has(Me.dedupe)) {
          if (mP >= LP) return;
          mP++
        } else hP.add(Me.dedupe);
      const me = {
        ...Le,
        kind: te,
        code: se,
        site: Qe,
        fatal: String(xe),
        backend: qe
      };
      ye && (me.adPreload = "true"), Ye > 0 && (me.coreRecycles = String(Ye)), null !== Me && (me.errorKind = Me.errorKind, me.fingerprint = Me.fingerprint), Pe instanceof Error && "string" === typeof Pe.stack && (me.causeStack = Pe.stack.slice(0, 2e3)), (0, le.tV)(gP(ee, Pe), me)
    }
    let XP = uP;

    function dP(ee) {
      const Pe = XP;
      return XP = ee, Pe
    }
    let VP = () => {};

    function FP(ee) {
      const Pe = VP;
      return VP = ee, Pe
    }
    let SP = "unpicked",
      ZP = !1,
      jP = 0;

    function KP(ee) {
      SP = ee
    }

    function zP(ee) {
      ZP = ee
    }

    function WP(ee) {
      jP = ee
    }
    const kP = {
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
      DP = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      JP = new Set(["unstreamedLoad"]),
      vP = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function pP(ee) {
      return vP.has(ee) || JP.has(ee)
    }
    let AP = !1;
    const nP = 20,
      UP = new Map;
    let wP = 0,
      EP = 0;
    const TP = new Set,
      oP = new Set;

    function gP(ee, Pe) {
      const Ne = Object.assign(new Error(`${ee.code}: ${ee.message}`), {
        name: "WasmClientCrash",
        cause: null !== Pe && void 0 !== Pe ? Pe : void 0
      });
      return Pe instanceof Error && Pe.stack && (Ne.stack = Pe.stack), Ne
    }

    function GP(ee) {
      var Pe, Me;
      const {
        kind: qe,
        code: ye,
        site: Ye,
        fatal: te,
        message: le,
        error: Qe
      } = ee, xe = !1 !== ee.toTransport && !JP.has(qe), Re = !te && xe && !vP.has(qe), Le = {
        kind: qe,
        code: ye,
        site: Ye,
        fatal: te,
        message: le,
        details: null !== (Pe = ee.details) && void 0 !== Pe ? Pe : {}
      };
      void 0 !== ee.countContext && (Le.countContext = ee.countContext);
      const me = `${ye}@${Ye}${void 0===ee.instance?"":`#${ee.instance}`}${te?"!":""}`,
        he = (null !== (Me = UP.get(me)) && void 0 !== Me ? Me : 0) + 1;
      if (UP.set(me, he), 1 === he && (pP(qe) || IP((() => {
          const Pe = ee.countAs;
          void 0 === Pe || TP.has(Pe.errorKind) ? (0, se.i)(qe, ye, le) : (0, se.g)(Pe.errorKind, Pe.code, `${Pe.error.name}: ${Pe.error.message}`)
        }))), void 0 !== ee.countAs && 1 === he && CP(ee.countAs), he > 1 ? 0 === (he & he - 1) && IP((() => {
          console.warn(`${Ce} ${ye} at ${Ye} reported ${he} times`)
        })) : Re && wP >= nP ? IP((() => {
          console.warn(`${Ce} ${qe} ${ye} at ${Ye}: ${le} (not sent: the session's ${nP} went)`, Le.details, null !== Qe && void 0 !== Qe ? Qe : "")
        })) : (Re && wP++, function(ee, Pe, Me, qe) {
          var ye, Ye;
          const {
            kind: te,
            code: le,
            site: Qe,
            fatal: xe,
            message: Re,
            details: Le
          } = ee;
          IP((() => {
            (xe ? console.error : console.warn)(`${Ce} ${te} ${le} at ${Qe}: ${Re}`, Le, null !== Pe && void 0 !== Pe ? Pe : "")
          }));
          const me = DP[te],
            he = null !== (ye = null !== (Ye = kP[te]) && void 0 !== Ye ? Ye : me) && void 0 !== ye ? ye : null;
          qe || null === he || rP((async () => {
            const {
              reportCappedWasmFailure: Pe,
              reportUncappedWasmFailure: Me,
              reportWasmFailure: qe
            } = await Ne.e(288).then((() => Ne(38589))), ye = vP.has(te) ? Me : void 0 === me ? qe : Pe, Ye = function(ee) {
              let {
                kind: Pe,
                site: Ne,
                fatal: Me,
                details: qe,
                countContext: ye
              } = ee;
              if ("crash" !== Pe) return ye;
              return {
                ...qe,
                site: Ne,
                fatal: String(Me)
              }
            }(ee), Qe = () => {
              void 0 === Ye ? ye(he, Re, le) : ye(he, Re, le, Ye)
            };
            pP(te) ? (0, se.d)(Qe) : Qe()
          }));
          Me && IP((() => {
            XP(ee, Pe)
          }))
        }(Le, Qe, xe, void 0 !== ee.countAs)), te) {
        var ue;
        const Pe = null !== (ue = ee.screen) && void 0 !== ue ? ue : {
          text: (0, Te.h)(Le, !0),
          reload: !0,
          stillBlocked: null
        };
        IP((() => {
          VP(Pe)
        }))
      }
      return Le
    }

    function rP(ee) {
      iP("counts", (async () => {
        const {
          peekVisitSessionId: Pe
        } = await Promise.resolve().then((() => Ne(1235)));
        null !== Pe() && (await ee(), AP = !0)
      }))
    }

    function BP() {
      Promise.all([Promise.resolve().then((() => Ne(1235))), Ne.e(288).then((() => Ne(38589)))]).catch((ee => {
        console.warn(`${Ce} the counts' modules didn't load ahead`, ee)
      }))
    }

    function CP(ee) {
      TP.has(ee.errorKind) || (TP.add(ee.errorKind), rP((async () => {
        const {
          reportClientError: Pe
        } = await Promise.resolve().then((() => Ne(2429)));
        Pe(ee.errorKind, ee.error, ee.code, !0, void 0, ee.fields)
      })))
    }

    function fP(ee, Pe) {
      iP("render_lost", (async () => {
        const [{
          reportClientError: Me
        }, {
          CAPPED_COUNTS_VISIT_CAP: qe
        }] = await Promise.all([Promise.resolve().then((() => Ne(2429))), Ne.e(288).then((() => Ne(38589)))]);
        Me("render_lost", Pe, ee, !0, qe)
      }))
    }

    function IP(ee) {
      try {
        ee()
      } catch (Pe) {
        try {
          console.warn(`${Ce} could not send a report`, Pe)
        } catch {}
      }
    }

    function iP(ee, Pe) {
      try {
        const Ne = Pe().catch((Pe => {
          console.warn(`${Ce} could not send the report to ${ee}`, Pe)
        })).finally((() => {
          oP.delete(Ne)
        }));
        oP.add(Ne)
      } catch (Ne) {
        console.warn(`${Ce} could not send the report to ${ee}`, Ne)
      }
    }
    async function OP(ee) {
      let Pe;
      (0, me.f)();
      const Ne = new Promise((Ne => {
        Pe = setTimeout(Ne, ee)
      }));
      await Promise.race([cP(), Ne]), clearTimeout(Pe)
    }
    async function cP() {
      if (await Promise.allSettled([...oP]), AP) try {
        const {
          flushClientAnalyticsEvents: ee
        } = await Promise.resolve().then((() => Ne(2e3)));
        await ee()
      } catch (ee) {
        console.warn(`${Ce} could not send the counts`, ee)
      }
    }
    async function aP() {
      for (; oP.size > 0;) await Promise.allSettled([...oP])
    }

    function bP() {
      UP.clear(), wP = 0, AP = !1, mP = 0, hP.clear(), EP = 0, TP.clear(), (0, ue.T)()
    }

    function eN(ee) {
      const Pe = "object" === typeof ee && null !== ee ? ee.type : ee;
      return "string" !== typeof Pe ? "sky not named" : `sky ${JSON.stringify(Array.from(Pe).slice(0,RP).join(""))}`
    }

    function PN(ee, Pe, Ne, Me, qe) {
      EP += Pe;
      for (const {
          code: se,
          detail: Qe
        }
        of ee) {
        var ye, Ye, le;
        const ee = (0, he.oe)(se),
          Pe = (0, ue.v)(se, Qe),
          Re = Pe || (0, ue.p)(se, Qe),
          Le = (0, ue.G)(se, Qe),
          me = Pe ? "CORE-RenderPreviewLinkPending" : Re ? "CORE-RenderLinkPending" : null !== Le ? (0, ue.C)(Le) : `CORE-${ee}`,
          Xe = (0, ue.h)(se, Qe),
          de = null === Me || void 0 === Me ? void 0 : Me(se, Qe),
          Ve = void 0 !== (null === Xe || void 0 === Xe ? void 0 : Xe.gpuDetails),
          Fe = Ve ? null === (ye = (0, Se.v)()) || void 0 === ye ? void 0 : ye.renderer : void 0,
          Ze = Ve ? ` ${(0,ue.L)()}` : "",
          je = Array.from([Fe && `gpu ${(0,He.e)(Fe)}`, de].filter(Boolean).join("; ")).slice(0, xP).join(""),
          Ke = `core error ${ee}${null!==(Ye=null===Xe||void 0===Xe?void 0:Xe.words)&&void 0!==Ye?Ye:""}${Ze}${je?`: ${je}`:""}`,
          ze = {
            errorCode: String(se),
            detail: String(Qe),
            droppedBefore: String(EP),
            wasmBuild: Ne.wasm,
            clientVersion: Ne.client,
            ...null === Xe || void 0 === Xe ? void 0 : Xe.gpuDetails,
            ...qN(se, Qe)
          };
        if ((0, ue.B)(se, Qe) && (0, xe.i)(), (0, ue.x)(se, Qe)) {
          const ee = (0, ue.Z)(se, Qe, ue.d);
          null !== ee && (0, xe.b)(ee);
          const Pe = (0, ue.Z)(se, Qe, ue.f);
          null !== Pe && (0, xe.f)(Pe), IP((() => {
            console.info(`${Ce} coreError ${me}: ${Ke} (not sent: a session's underwater twins note, no failure)`, ze);
            const ee = (0, ue.ab)(se, Qe);
            null !== ee && (0, te.L)({
              path: ee,
              atMs: performance.now()
            })
          }))
        } else null !== Xe && (0, ue.R)(Xe) ? IP((() => {
          console.warn(`${Ce} coreError ${me}: ${Ke} (not sent: the session's render warnings of its kind went)`, ze)
        })) : MN(se) ? IP((() => {
          console.warn(`${Ce} coreError ${me}: ${Ke} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, ze)
        })) : GP({
          kind: Re || "recovered" === Le ? "recovered" : YN(se, Qe),
          code: me,
          site: fe,
          fatal: !1,
          message: Ke,
          details: ze,
          instance: null !== (le = null === Xe || void 0 === Xe ? void 0 : Xe.instance) && void 0 !== le ? le : yN(se, Qe, qe),
          countContext: (null === Xe || void 0 === Xe ? void 0 : Xe.countContext) && NN(Xe.countContext, de)
        })
      }
    }

    function NN(ee, Pe) {
      const Ne = {
          ...ee
        },
        Me = "link_read" === ee.twinsCall ? (0, ue.W)(Pe) : null;
      null !== Me && (Ne.twinsProgram = Me);
      const qe = (0, Qe.f)();
      return null !== qe && (Ne.gpuFamily = qe), Ne
    }

    function MN(ee) {
      if (ee !== he.K.AudioUnknownSound && ee !== he.K.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Pe,
        lobbyName: Ne
      } = (0, Ye.e)();
      return null !== Pe && (!!(0, Me.h)(Pe) || ee === he.K.AudioUnknownSound && (0, qe.j)(Pe, Ne))
    }

    function qN(ee, Pe) {
      if (ee !== he.K.RenderDeviceLost) return;
      const Ne = Pe >>> he.T.LINKS_IN_FLIGHT_SHIFT & he.T.LINKS_IN_FLIGHT_MAX,
        Me = Pe >>> he.T.OLDEST_LINK_SHIFT & he.T.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Ne),
        oldestLinkMs: String(Me * he.T.OLDEST_LINK_UNIT_MS)
      }
    }

    function yN(ee, Pe, Ne) {
      if (ee === he.K.RenderDeviceLost) return null !== Ne && void 0 !== Ne ? Ne : 0 !== (Pe & he.T.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function YN(ee, Pe) {
      return ee === he.K.JobsHeapGaveUp ? "meshHeap" : (0, ue.t)(ee, Pe) ? "linksReadAfterView" : (0, ue.l)(ee, Pe) ? "linkCensus" : "coreError"
    }

    function tN(ee) {
      return (0, ge.l)(ee instanceof Ge.d ? ee.trap : ee, Ae.B, Ae.bb)
    }

    function lN(ee, Pe, Ne) {
      return QN(ee, Pe, Ne, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function sN(ee, Pe, Ne) {
      return QN(ee, Pe, Ne, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function QN(ee, Pe, Ne, Me, qe) {
      let {
        memoryDetails: ye = {},
        memoryStep: Ye
      } = Me;
      const {
        code: te,
        details: le,
        message: se
      } = (0, ze.M)(ee, Pe), Qe = [];
      Object.assign(le, (0, re.e)(ee.error)), null !== Ne && (le.trapKind = Ne.kind, null !== Ne.panic && (le.panic = (0, ge.k)(Ne.panic)), Ne.refusedBytes > 0 && (le.refusedAllocation = String(Ne.refusedBytes)), Qe.push((0, ge.n)(Ne.kind, Ne.refusedBytes))), void 0 !== Ye && Qe.push(`memory=${Ye}`);
      const xe = ee.error instanceof xN;
      return GP({
        kind: "crash",
        code: te,
        site: ee.site,
        fatal: qe,
        message: [...Qe, se].join("; "),
        details: {
          ...le,
          ...ye,
          ...void 0 === Ye ? {} : {
            memoryStep: Ye
          }
        },
        error: ee.error,
        screen: xe ? LN("graphicsLost") : void 0 !== Ye ? LN("memory") : void 0
      })
    }
    class xN extends Error {}

    function RN(ee, Pe, Ne) {
      return GP({
        kind: "unsupported",
        code: Pe,
        site: Ie,
        fatal: !0,
        message: Ne,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: ee,
          status: Pe
        },
        screen: LN(ee)
      })
    }

    function LN(ee) {
      const Pe = (0, ye.x)(Fe.siteUsed),
        Ne = (0, Te.u)(ee, Pe),
        Me = "noContext" === ee || "graphicsLost" === ee ? (0, Te.n)(ee, Pe) : null;
      return {
        text: Ne,
        reload: "general:tryAgain" === Ne.confirm,
        stillBlocked: Me
      }
    }

    function mN(ee, Pe, Ne) {
      return GP({
        kind: "recovered",
        code: "reprobed" === ee ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Ie,
        fatal: !1,
        message: Ne,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Pe,
          step: ee
        }
      })
    }
    const hN = 9;

    function uN(ee) {
      const Pe = "recovered" === ee.outcome ? "recovered" : "gave_up",
        Ne = "load" === ee.step ? `wasm_load_${Pe}${ee.oom?"_oom":""}` : `no_context_${Pe}`;
      return "recovered" === ee.outcome ? `${Ne}_t${Math.min(ee.tries,hN)}` : "load" === ee.step ? `${Ne}_${ee.stage}` : Ne
    }

    function HN(ee) {
      const {
        step: Pe,
        outcome: Ne,
        tries: Me,
        detail: qe,
        details: ye = {}
      } = ee, Ye = "load" === ee.step ? {
        stage: ee.stage,
        ...ee.oom ? {
          oom: "true"
        } : {}
      } : {};
      return GP({
        kind: "recovered",
        code: uN(ee),
        site: Ie,
        fatal: !1,
        message: qe,
        details: {
          ...ye,
          step: Pe,
          outcome: Ne,
          tries: String(Me),
          ...Ye
        }
      })
    }

    function XN(ee) {
      return GP({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: lP,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ee.join(",")
        }
      })
    }

    function dN(ee) {
      return GP({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Ie,
        fatal: !1,
        message: ee
      })
    }
    const VN = "reload=wasm";

    function FN(ee, Pe, Ne) {
      return GP({
        kind: "unsupported",
        code: Pe,
        site: Ie,
        fatal: !1,
        message: [VN, Ne].join("; "),
        details: {
          cause: ee,
          status: Pe,
          fallback: "wasmReload"
        }
      })
    }

    function SN() {
      const {
        code: ee,
        message: Pe
      } = oe.e;
      return GP({
        kind: "unstreamedLoad",
        code: ee,
        site: Ie,
        fatal: !1,
        message: Pe
      })
    }
    class ZN extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function jN(ee) {
      return ee instanceof Je.o ? 0 === ee.code ? "JOIN-matchmake" : `JOIN-${ee.code}` : ee instanceof Je.d ? 0 === ee.code ? `JOIN-${ee.stage}` : `JOIN-${ee.stage}-${ee.code}` : ee instanceof De.d ? "JOIN-gameCode" : ee instanceof ZN ? "JOIN-turnstilePage" : ee instanceof Je.x ? "JOIN-trafficCheck" : ee instanceof je.d ? "JOIN-timeout" : "JOIN-network"
    }

    function KN(ee, Pe) {
      const Ne = (0, re.l)(ee),
        Me = {
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        },
        qe = ee instanceof ZN ? {
          text: (0, Te.p)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        ye = (0, ve.h)(ee),
        Ye = "expected" !== ye;
      return GP({
        kind: "join",
        code: jN(ee),
        site: ie,
        fatal: !0,
        message: Ne,
        details: Me,
        error: ee,
        screen: qe,
        toTransport: Ye,
        instance: ye
      })
    }

    function zN(ee, Pe, Ne) {
      var Me;
      const qe = (0, ve.h)(ee),
        ye = {
          cause: (ee instanceof Je.d || ee instanceof Je.o) && null !== (Me = ee.serverText) && void 0 !== Me ? Me : "",
          sinceJoinStart: (0, Ze.e)(Ne.sinceJoinStartMs),
          game: Ne.game,
          ...(0, Ze.j)(),
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        };
      return GP({
        kind: "pageJoin",
        code: jN(ee),
        site: ie,
        fatal: !1,
        message: (0, re.l)(ee),
        details: ye,
        error: ee,
        toTransport: "unrecognised" === qe,
        instance: qe
      })
    }
    const WN = {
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

    function kN(ee, Pe) {
      let {
        unused: Ne,
        answered: Me,
        Qv: qe
      } = ee;
      const {
        code: ye,
        message: Ye
      } = WN[Ne], te = {
        unused: Ne,
        answered: String(Me),
        Qv: String(qe),
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      return GP({
        kind: "seat",
        code: ye,
        site: ie,
        fatal: !1,
        message: Ye,
        details: te
      })
    }

    function DN(ee, Pe, Ne) {
      var Me;
      let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Me = ee.name) && void 0 !== Me ? Me : String(ee.code);
      const ye = {
          closeCode: String(ee.code),
          recognised: String(null !== ee.name),
          closeReason: Ne.closeReason,
          sinceJoined: (0, Ze.e)(Ne.sinceJoinedMs),
          game: Ne.game,
          ...(0, Ze.j)(),
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        },
        Ye = null === ee.name && !(0, Ze.f)(ee.code);
      return GP({
        kind: "disconnect",
        code: qe,
        site: Oe,
        fatal: !1,
        message: "Left room",
        details: ye,
        toTransport: Ye
      })
    }

    function JN(ee, Pe) {
      const Ne = {
        ...(0, Xe.t)(ee),
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      return GP({
        kind: "disconnect",
        code: `reconnect-${(0,Xe.r)(ee)}`,
        site: ie,
        fatal: !1,
        message: "Reconnect failed",
        details: Ne
      })
    }

    function vN(ee) {
      return ee.error instanceof ne.c ? `MODEL-${ee.error.status}` : ee.error instanceof Ue.j ? "MODEL-ring" : "MODEL-network"
    }

    function pN(ee, Pe) {
      const Ne = vN(ee),
        Me = `model file ${ee.file} ${ee.startup?"(startup) ":""}could not load`,
        qe = {
          file: String(ee.file),
          url: ee.url,
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        };
      return GP({
        kind: ee.startup ? "model" : "modelLate",
        code: Ne,
        site: ce,
        fatal: ee.startup,
        message: Me,
        details: qe,
        error: ee.error
      })
    }

    function AN(ee, Pe) {
      const Ne = {
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      return GP({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: ae,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Ne,
        error: ee
      })
    }

    function nN(ee, Pe, Ne) {
      const Me = {
        delayMs: String(Pe),
        wasmBuild: Ne.wasm,
        clientVersion: Ne.client
      };
      ee instanceof ne.c && (Me.status = String(ee.status));
      return GP({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: ae,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Me,
        error: ee
      })
    }

    function UN(ee, Pe) {
      const Ne = {
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      return GP({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: ze.F,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Ne,
        error: ee
      })
    }

    function wN(ee, Pe) {
      const Ne = {
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      return GP({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: qP,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Ne,
        error: ee
      })
    }

    function EN(ee, Pe, Ne, Me) {
      const qe = {
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      };
      return GP({
        kind: "texturePackKeptOut",
        code: (0, Le.d)("wasm", ee, Pe),
        site: yP,
        fatal: !1,
        message: Pe.detail,
        details: qe,
        error: Ne
      })
    }

    function TN(ee, Pe) {
      const {
        frames: Ne,
        acks: Me,
        mask: qe,
        outcome: ye
      } = ee, Ye = {
        frames: String(Ne),
        acks: String(Me),
        mask: String(qe),
        outcome: null !== ye && void 0 !== ye ? ye : "resynced",
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      return GP({
        kind: "recovered",
        code: "rejoined" === ye ? "CORE-eventOverflowRejoin" : "failed" === ye ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: NP,
        fatal: !1,
        message: `the event buffer refused records in ${Ne} frames`,
        details: Ye
      })
    }

    function oN(ee, Pe, Ne) {
      return GP({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ee,
        fatal: !1,
        message: `a ${ee} worker was lost`,
        details: {
          reason: Pe,
          wasmBuild: Ne.wasm,
          clientVersion: Ne.client
        }
      })
    }

    function gN(ee, Pe, Ne, Me) {
      const qe = {
          reason: ee,
          pageBuild: Me.build,
          pageAgeMin: String(Math.floor(Me.ageMs / 6e4)),
          wasmBuild: Ne.wasm,
          clientVersion: Ne.client
        },
        ye = Pe ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return GP({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: ze.F,
        fatal: !1,
        message: ye,
        details: qe
      })
    }

    function GN(ee, Pe, Ne) {
      const Me = {
        wasmBuild: Ne.wasm,
        clientVersion: Ne.client
      };
      return GP({
        kind: "recovered",
        code: ee,
        site: ze.v,
        fatal: !1,
        message: Pe,
        details: Me
      })
    }

    function rN(ee, Pe) {
      const Ne = {
        lastReason: ee,
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      return GP({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: ze.F,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Ne
      })
    }

    function BN(ee, Pe, Ne) {
      return GP({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: ze.r,
        fatal: !1,
        message: `${(0,pe.v)(ee)}: the session shed load`,
        details: {
          cause: ee,
          ...Pe,
          wasmBuild: Ne.wasm,
          clientVersion: Ne.client
        }
      })
    }

    function CN(ee, Pe, Ne, Me) {
      var qe, ye;
      return {
        game: ee,
        cause: Pe,
        census: null === Ne ? "none" : JSON.stringify(Ne),
        gpu: null !== (qe = null === (ye = (0, Se.v)()) || void 0 === ye ? void 0 : ye.renderer) && void 0 !== qe ? qe : "",
        browser: (0, ue.L)(),
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      }
    }

    function fN(ee, Pe, Ne, Me) {
      const qe = (0, ue.P)(),
        ye = {
          ...CN(ee, Pe, Ne, Me),
          renderWarned: String(qe)
        },
        Ye = `first view drew no whole terrain in ${we.e/1e3} s, ${Pe}${qe?", render warned":""}`;
      return GP({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: YP,
        fatal: !1,
        message: Ye,
        details: ye
      })
    }

    function IN(ee, Pe, Ne, Me, qe) {
      const ye = {
          ...CN(ee, Ne.cause, Me, qe),
          waitedMs: String(Math.round(Pe.waitedMs)),
          visibleMs: String(Math.round(Pe.visibleMs)),
          drawnMs: String(Math.round(Pe.drawnMs)),
          frames: String(Pe.frames),
          renderPending: String(Ne.renderPending),
          viewWait: null === Ne.wait ? "none" : Ne.wait.slice(0, 6).join(",")
        },
        Ye = (0, We.e)(Pe, Ne);
      return GP({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: YP,
        fatal: !1,
        message: Ye,
        details: ye
      })
    }

    function iN(ee, Pe, Ne, Me) {
      var qe, ye;
      const Ye = {
          game: ee,
          step: Pe.step,
          end: Pe.end,
          matchmaking: String(Ne.matchmaking),
          pack: String(Ne.pack),
          videoAd: Ne.videoAd,
          stepVisibleMs: String(Math.round(Pe.stepVisibleMs)),
          visibleMs: String(Math.round(Pe.visibleMs)),
          stepWaitedMs: String(Math.round(Pe.stepWaitedMs)),
          waitedMs: String(Math.round(Pe.waitedMs)),
          hides: String(Pe.hides),
          seenMs: String(Math.round(Pe.seenMs)),
          rafs: String(Pe.rafs),
          timers: String(Pe.timers),
          timerGapMs: String(Math.round(Pe.timerGapMs)),
          gpu: null !== (qe = null === (ye = (0, Se.v)()) || void 0 === ye ? void 0 : ye.renderer) && void 0 !== qe ? qe : "",
          browser: (0, ue.L)(),
          wasmBuild: Me.wasm,
          clientVersion: Me.client
        },
        te = (0, ke.f)(Pe, Ne);
      return GP({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: YP,
        fatal: !1,
        message: te,
        details: Ye
      })
    }

    function ON(ee, Pe, Ne, Me, qe) {
      const ye = (0, de.f)(),
        Ye = (0, de.e)(ee, Pe, Ne, Me, ye),
        te = {
          gpuModel: ye,
          wasmBuild: qe.wasm,
          clientVersion: qe.client
        };
      return GP({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: tP,
        fatal: !1,
        message: Ye,
        details: te
      })
    }
    const cN = "pixel_n_change";

    function aN(ee, Pe, Ne, Me) {
      const qe = "CORE-pixelNChange";
      (0, le.logClientMeasurement)(cN, Me, {
        ...Ne,
        code: qe,
        message: Pe
      });
      const ye = {
        ...Ne,
        ...Object.fromEntries(Object.entries(Me).map((ee => {
          let [Pe, Ne] = ee;
          return [Pe, String(Ne)]
        })))
      };
      return GP({
        kind: "pixelNChange",
        code: qe,
        site: QP,
        fatal: !1,
        message: Pe,
        details: ye,
        instance: ee,
        toTransport: !1
      })
    }

    function bN(ee, Pe, Ne) {
      return GP({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ee,
        fatal: !1,
        message: `a ${ee} worker did not start`,
        details: {
          waitedMs: String(Math.round(Pe)),
          wasmBuild: Ne.wasm,
          clientVersion: Ne.client
        }
      })
    }

    function eM(ee, Pe, Ne) {
      return GP({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ee,
        fatal: !1,
        message: `the replay's ${ee} failed`,
        details: {
          wasmBuild: Ne.wasm,
          clientVersion: Ne.client
        },
        error: Pe
      })
    }

    function PM(ee, Pe) {
      const Ne = {
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        },
        Me = ee instanceof Error ? ee.message : String(ee);
      return GP({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: sP,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Ne,
        instance: Me,
        error: ee
      })
    }
    const NM = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function MM(ee) {
      if (0 === ee) return "none";
      const Pe = [60, 600, 3600].find((Pe => ee < Pe));
      return void 0 === Pe ? "ge3600" : `lt${Pe}`
    }

    function qM(ee, Pe) {
      return null === ee ? "unbound" : (0, Ve.i)(Pe - ee)
    }
    const yM = ["first", "second", "third"];

    function YM(ee, Pe) {
      var Ne;
      let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", qe > 0 ? `hidden restore ${null!==(Ne=yM[qe-1])&&void 0!==Ne?Ne:(0,He.e)(String(qe))}` : "", 0 !== (ee & he.T.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ee & he.T.LINKS_RUNNING) ? "links running" : "", `frames ${(0,He.e)(MM(ee&he.T.FRAMES))}`, `up ${(0,He.e)(qM(Pe,Me))}`].filter(Boolean).join(", ")
    }
    const tM = ", reloading on webgpu after a hidden gpu process kill";

    function lM(ee, Pe, Ne) {
      const Me = "lost" === Pe && void 0 !== Ne ? ` (${Ne})` : "";
      return `the ${ee} ${NM[Pe]}${Me}`
    }
    const sM = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function QM(ee, Pe, Ne, Me) {
      var qe;
      let {
        restoreLost: ye = !1,
        adapterRemembered: Ye = !1,
        hiddenKillRetry: te = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, le = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const se = null === Ne || void 0 === Ne ? void 0 : Ne.message,
        Qe = "pipeline_failed" === Pe ? Pe : Ne instanceof Ke.h ? "timeout" : (0, Ve.o)("frames_refused" === Pe, "string" === typeof se ? se : "", "destroyed" === LM(Ne)),
        xe = null === Me.boundAtMs ? "unbound" : `up${(0,Ve.f)(le-Me.boundAtMs)}`,
        Re = null === Me.adapter ? "no adapter" : (0, Ve.m)(Me.adapter),
        Le = `${!0===Me.indirectHangs?" ih":""}${!0===Me.restoresSkipped?" nr":""}${ye?" rl":""}${Ye?" ar":""}${te?" hk":""}`,
        me = `${Qe} ${(0,Ke.k)()?"hidden":"visible"} ${xe}${Le} ${Re}`;
      if ("webgpu" !== ee || "lost" !== Pe && "frames_refused" !== Pe) return {
        detail: me,
        count: void 0
      };
      return {
        detail: me,
        count: {
          errorKind: "render_lost",
          error: new Error(me),
          code: (0, Ve.w)(Qe, null !== (qe = Me.boundAtMs) && void 0 !== qe ? qe : le, le).code,
          fields: {
            renderBackend: Be.d.webgpu
          }
        }
      }
    }

    function xM(ee, Pe, Ne) {
      const {
        count: Me
      } = QM("webgpu", ee, Pe, Ne);
      void 0 !== Me && CP(Me)
    }
    const RM = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function LM(ee) {
      var Pe;
      return null !== (Pe = ee instanceof Error ? ee.reason : void 0) && void 0 !== Pe ? Pe : ""
    }

    function mM(ee, Pe, Me) {
      var qe, ye, Ye, te, le;
      let {
        from: se,
        cause: xe = "lost",
        restoreLost: Re = !1,
        adapterRemembered: Le = !1,
        error: me,
        context: he = sM,
        session: Xe = RM,
        hiddenRestores: de = 0,
        hiddenKillRetry: Se = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Ze = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: je,
        count: Ke
      } = QM(ee, xe, me, he, {
        restoreLost: Re,
        adapterRemembered: Le,
        hiddenKillRetry: Se
      }, Ze), ze = {
        reloadFrom: null !== se && void 0 !== se ? se : "",
        losses: String(Pe),
        cause: xe,
        detail: je,
        vendor: null !== (qe = null === (ye = he.adapter) || void 0 === ye ? void 0 : ye.vendor) && void 0 !== qe ? qe : "",
        architecture: null !== (Ye = null === (te = he.adapter) || void 0 === te ? void 0 : te.architecture) && void 0 !== Ye ? Ye : "",
        indirectHangs: String(he.indirectHangs),
        restoresSkipped: String(he.restoresSkipped),
        restoreLost: String(Re),
        adapterRemembered: String(Le),
        lossReason: LM(me),
        hiddenRestores: String(de),
        hiddenKillRetry: String(Se),
        samples: String(Xe.samples),
        sunShadows: String(Xe.sunShadows),
        renderDistance: String(Xe.renderDistance),
        gpuFamily: null !== (le = (0, Qe.f)()) && void 0 !== le ? le : "",
        browser: (0, ue.L)(),
        siteUsed: Fe.siteUsed,
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      }, We = "webgpu" !== ee && void 0 !== se ? function(ee, Pe, Ne, Me) {
        return `: ${ee}, ${Pe?"restore lost":"not restored"}, up ${(0,He.e)(qM(Ne,Me))}`
      }(se, Re, he.boundAtMs, Ze) : "", ke = Se ? tM : "", De = `${lM(ee,xe)}${We}${ke}`, Je = GP({
        kind: "recovered",
        code: "CORE-renderLost",
        site: eP,
        fatal: !1,
        message: De,
        details: ze,
        error: me,
        countAs: Ke
      });
      return iP("ga", (async () => {
        const {
          logError: Pe
        } = await Promise.resolve().then((() => Ne(5928))), Me = `${Ve.d["webgpu"===ee?"WebGPU":"WebGL2"]}\n Error: ${je}`;
        Pe("warning", Me), Pe("error", Me)
      })), Je
    }

    function hM(ee, Pe) {
      var Ne, Me;
      const qe = null === ee.name ? "TEXTURE-sources" : null === ee.url ? "TEXTURE-nourl" : ee.error instanceof Ee.c ? `TEXTURE-${ee.error.status}` : "TEXTURE-network",
        ye = null === ee.name ? "terrain textures could not load" : `terrain texture ${ee.name} could not load`,
        Ye = {
          texture: null !== (Ne = ee.name) && void 0 !== Ne ? Ne : "",
          url: null !== (Me = ee.url) && void 0 !== Me ? Me : "",
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        };
      return GP({
        kind: "terrainTexture",
        code: qe,
        site: ze.E,
        fatal: !1,
        message: ye,
        details: Ye,
        error: ee.error
      })
    }
    const uM = {
      previewAnimations: {
        site: PP,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: MP,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function HM(ee, Pe, Ne, Me) {
      const {
        site: qe,
        prefix: ye,
        name: Ye
      } = uM[ee], {
        stage: te,
        error: le
      } = Ne;
      return GP({
        kind: ee,
        code: "decode" === te ? null === le ? `${ye}-decode` : `${ye}-trap` : le instanceof ne.c ? `${ye}-${le.status}` : `${ye}-network`,
        site: qe,
        fatal: !1,
        message: "decode" === te ? `${Ye} did not decode` : `${Ye} could not load`,
        details: {
          url: Pe,
          wasmBuild: Me.wasm,
          clientVersion: Me.client
        },
        error: le
      })
    }
    const XM = "staleBuild";

    function dM(ee, Pe, Ne) {
      const Me = {
          failedSite: ee.site,
          url: ee.url,
          from: ee.from,
          sameBuild: String(ee.from === Pe),
          reloadMs: String(Math.max(0, Date.now() - ee.at)),
          wasmBuild: Ne.wasm,
          clientVersion: Ne.client
        },
        qe = `reloaded into a newer build after ${ee.site} failed to load: ${ee.error}`;
      return GP({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: XM,
        fatal: !1,
        message: qe,
        details: Me
      })
    }
  },
  41545: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      f: () => ye,
      g: () => Ye
    });
    var Me = Ne(41098);
    const qe = {
      horizontal: 2,
      vertical: 2
    };

    function ye(ee) {
      return ee()
    }

    function Ye(ee, Pe) {
      return null === Pe ? ee : {
        horizontal: Math.min(ee.horizontal, Pe.horizontal),
        vertical: Math.min(ee.vertical, Pe.vertical)
      }
    }
    class te {
      constructor(ee, Pe, Ne, Me) {
        let ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ee, this.signals = Pe, this.clock = Ne, this.onCeiling = Me, this.log = ye, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ee => this.pacing() || this.held ? new Promise(((Pe, Ne) => {
          this.queue.push((() => {
            let Me;
            try {
              Me = ee()
            } catch (qe) {
              Me = Promise.reject(qe)
            }
            return Me.then(Pe, Ne)
          })), this.pump()
        })) : ee(), this.ceiling = ee ? {
          ...qe
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ee = this.reachableTarget();
        this.setCeiling(null !== ee && le(qe, ee) ? null : {
          ...qe
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ee ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ee) {
        this.target = {
          ...ee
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
          generation: ee
        } = this;
        return Pe => ee !== this.generation ? new Promise((() => {})) : this.pace(Pe)
      }
      check() {
        if (null === this.joinedAt) return;
        const ee = this.clock.now(),
          Pe = ee - this.joinedAt,
          Ne = Pe >= 36e4,
          Me = Ne ? !this.gcHigh() : this.calm();
        Pe >= 3e4 && this.signals.markBaseline(), ee - this.lastLogAt >= 3e4 && (this.lastLogAt = ee, this.logState(Pe)), !this.loadsReleased && Pe >= 18e4 && Me && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Pe/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: qe
        } = this, ye = this.reachableTarget(), Ye = this.signals.sheds() > this.shedsAtJoin;
        if (Ye && null !== qe && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(Pe/1e3)} s after the join`)), null !== qe && null !== ye && !Ye && Me && Pe >= 9e4 && ee - this.lastStepAt >= 3e4) {
          var te;
          const Me = function(ee, Pe) {
            return ee.horizontal < Pe.horizontal ? {
              horizontal: ee.horizontal + 1,
              vertical: ee.vertical
            } : ee.vertical < Pe.vertical ? {
              horizontal: ee.horizontal,
              vertical: ee.vertical + 1
            } : null
          }(qe, ye);
          null === Me ? (this.lastStepAt = ee, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(Pe/1e3)} s after the join`)) : (Ne || (null !== (te = this.signals.headroomBytes()) && void 0 !== te ? te : 1) > 0) && (this.lastStepAt = ee, this.rings++, this.setCeiling(le(Me, ye) ? null : Me), this.log(`ring ${this.rings} up: render distance [${Me.horizontal}, ${Me.vertical}] of [${ye.horizontal}, ${ye.vertical}], ${Math.round(Pe/1e3)} s after the join${Ne?" (backstop)":""}`))
        }
        var se;
        if (this.loadsReleased && (null === this.ceiling || Ye)) return this.log(`done ${Math.round(Pe/1e3)} s after the join: rings ${this.rings}`), null === (se = this.stopCheck) || void 0 === se || se.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ee;
        null === (ee = this.stopCheck) || void 0 === ee || ee.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ee) {
        const Pe = this.signals.gc(),
          Ne = this.signals.headroomBytes(),
          qe = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ee/1e3)} s: rings ${this.rings}, ceiling ${qe}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Pe?"-":Pe.full30s}${!0===(null===Pe||void 0===Pe?void 0:Pe.high)?" high":""}, headroom ` + (null === Ne ? "-" : `${Math.round(Ne/Me.d)} MiB`))
      }
      snapshot() {
        var ee, Pe;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ee = null === (Pe = this.ceiling) || void 0 === Pe ? void 0 : Pe.horizontal) && void 0 !== ee ? ee : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ee = this.signals.gc();
        return null === ee || ee.full30s <= 1 && !ee.high
      }
      gcHigh() {
        var ee;
        return !0 === (null === (ee = this.signals.gc()) || void 0 === ee ? void 0 : ee.high)
      }
      setCeiling(ee) {
        this.ceiling = ee, this.onCeiling(null === ee ? null : {
          ...ee
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ee, Pe, Ne;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ee = this.stopCheck) || void 0 === ee || ee.call(this), this.stopCheck = null, null !== this.ceiling && (Pe = this.ceiling, Ne = qe, Pe.horizontal === Ne.horizontal && Pe.vertical === Ne.vertical) || this.setCeiling({
          ...qe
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
        const ee = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ee || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ee = this.clock.now();
            if (this.pressureSince ??= ee, ee - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ee = this.queue.shift();
          if (void 0 === ee) return;
          this.start(ee)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ee;
        null === (ee = this.stopPump) || void 0 === ee || ee.call(this), this.stopPump = null
      }
      start(ee) {
        this.running++;
        const {
          generation: Pe
        } = this;
        let Ne = !1,
          Me = null;
        const qe = () => {
          var ee;
          Ne || (Ne = !0, null === (ee = Me) || void 0 === ee || ee(), Pe === this.generation && (this.running--, this.pump()))
        };
        Me = this.clock.after(1e4, qe), ee().finally(qe)
      }
    }

    function le(ee, Pe) {
      return Pe.horizontal <= ee.horizontal && Pe.vertical <= ee.vertical
    }
  },
  41482: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      e: () => qe,
      f: () => Ye,
      j: () => le
    });
    var Me = Ne(7850);
    const qe = 3e4,
      ye = 900;

    function Ye(ee, Pe) {
      const Ne = null === ee ? 0 : Pe - ee;
      return Ne <= ye ? Ne : 0
    }
    class te {
      constructor(ee) {
        this.Tx = ee, this.waitedMs = 0, this.lastMs = null
      }
      frame(ee, Pe) {
        return !!Pe || (this.waitedMs += Ye(this.lastMs, ee), this.lastMs = ee, !(this.waitedMs < qe) && (this.Tx(), !0))
      }
    }

    function le(ee, Pe) {
      return 0 === (ee & Me.Z.ChunkRequested) ? "no_chunk_request" : 0 === (ee & Me.Z.ChunkStored) ? "chunk_not_stored" : 0 === (ee & Me.Z.MeshLanded) ? "not_meshed" : null === Pe ? "no_frame_drawn" : 0 === Pe.terrainParts ? "no_terrain_parts" : Pe.terrainCompiling > 0 ? "terrain_compiling" : Pe.terrainOpaque + Pe.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41478: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      c: () => Ye,
      d: () => xe,
      e: () => Qe,
      g: () => se
    });
    var Me = Ne(916),
      qe = Ne(41482);
    const ye = ["view", "startup", "skipped"];

    function Ye(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
      return 0 === ee.clientWidth || 0 === ee.clientHeight || 0 === Pe.width || 0 === Pe.height
    }

    function te(ee) {
      if (null === ee) return "none";
      const [Pe, Ne, Me, qe] = ee, ye = [
        ["link", Pe],
        ["terrain", Ne],
        ["held", Me],
        ["other", qe]
      ];
      let Ye = "none",
        te = 0;
      for (const [le, se] of ye) se > te && (Ye = le, te = se);
      return Ye
    }
    class le {
      constructor(ee) {
        this.gap = ee, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(ee, Pe) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ee, Pe || this.pageShown(ee))
      }
      pageShown(ee) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ee, this.gap.restart(ee))
      }
      animationFrame(ee, Pe, Ne) {
        !this.open || null === this.visibleFromMs || ee <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Pe ? this.gap.paced() : "skipped" === Pe ? this.undrawn.skipped++ : "none" === Pe && this.undrawn[Ne ? "startup" : "view"]++)
      }
      frame(ee) {
        this.open && (this.drawnMs += (0, qe.f)(this.lastFrameMs, ee), this.lastFrameMs = ee, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ee, Pe) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === ee) return this.gap.stop(), null;
        const Ne = null === this.visibleFromMs ? null : this.gap.words(!1, Pe);
        return this.gap.stop(), {
          end: ee,
          waitedMs: Math.max(Pe - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Pe - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Ne
        }
      }
    }

    function se(ee) {
      return ee < 5e3 ? "brief" : ee < 15e3 ? "short" : ee < 6e4 ? "long" : "very_long"
    }

    function Qe(ee, Pe) {
      var Ne, Me;
      const qe = [...null === ee.page ? [] : ee.page.split(" "), ...ye.filter((Pe => ee.undrawn[Pe] > 0)).map((ee => `undrawn:${ee}`)), ...Pe.canvasEmpty ? ["canvas:empty"] : []];
      return xe([
        ["", `first view unshown, ${Pe.cause}, ended ${ee.end}`],
        [", ", 0 === ee.visibleMs ? "visible none" : `visible ${se(ee.visibleMs)}`],
        [", ", 0 === ee.frames ? "no frames" : `drew ${se(ee.drawnMs)}`], ...qe.map(((ee, Pe) => [0 === Pe ? ", " : " ", ee])), [", ", `waited ${se(ee.waitedMs)}`],
        [", ", Pe.bound ? "bound" : "unbound"], ...Pe.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", Pe.startupLoaded ? "startup in" : "startup out"],
        [", ", Pe.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${te(Pe.wait)}${(null!==(Ne=null===(Me=Pe.wait)||void 0===Me?void 0:Me[4])&&void 0!==Ne?Ne:0)>0?" gapped":""}`]
      ])
    }

    function xe(ee) {
      let Pe = "";
      for (const [Ne, qe] of ee) {
        const ee = Pe + Ne + qe;
        if (ee.length > Me.qb) break;
        Pe = ee
      }
      return Pe
    }
  },
  41496: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me,
      f: () => He,
      i: () => he,
      j: () => ue,
      k: () => Re,
      l: () => Le,
      n: () => Qe,
      o: () => xe,
      r: () => me
    });
    class Me extends Error {
      constructor(ee) {
        super(`the join's code did not load: ${ee instanceof Error?ee.message:String(ee)}`, {
          cause: ee
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ee || void 0 === ee ? void 0 : ee.request
      }
    }
    let qe = null,
      ye = null,
      Ye = null;
    const te = [];
    let le = null;

    function se(ee, Pe) {
      try {
        ee(Pe)
      } catch (Ne) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Ne)
      }
    }

    function Qe() {
      return le
    }

    function xe(ee) {
      null === le ? te.push(ee) : se(ee, le)
    }

    function Re(ee) {
      return qe ??= Promise.all([Ne.e(104), Ne.e(139), Ne.e(219), Ne.e(110), Ne.e(260), Ne.e(296), Ne.e(137), Ne.e(315), Ne.e(132), Ne.e(351), Ne.e(294), Ne.e(352), Ne.e(115), Ne.e(116), Ne.e(264), Ne.e(61), Ne.e(128), Ne.e(363), Ne.e(337), Ne.e(354), Ne.e(168), Ne.e(314), Ne.e(355), Ne.e(84)]).then((() => Ne(46231))).then((Pe => {
        Pe.loadAudio(ee), le = Pe;
        for (const ee of te.splice(0)) se(ee, Pe);
        return Pe
      })).catch((ee => {
        throw qe = null, ee
      })), qe
    }
    async function Le(ee, Pe) {
      try {
        const Ne = await Re(ee);
        await Ne.loadClientGame(Pe)
      } catch (Ne) {
        throw new Me(Ne)
      }
    }

    function me(ee, Pe) {
      ye = {
        running: ee,
        shell: Pe
      }
    }

    function he() {
      return Ye
    }
    async function ue(ee) {
      const Pe = ye;
      if ((null === Pe || void 0 === Pe ? void 0 : Pe.running) !== ee) throw new Error("the core's session has ended");
      const Ne = await Re(Pe.shell.audio).catch((ee => {
        throw new Me(ee)
      }));
      if (null !== Ye) return Ye;
      if (ye !== Pe || ee.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ye = Ne.startGameHost(ee, Pe.shell), null === Ye) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ye
    }

    function He() {
      null !== Ye && (null !== le ? le.endGameHost(Ye) : Ye.closeGame()), Ye = null, ye = null
    }
  },
  41503: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => se,
      f: () => ye,
      h: () => Ye,
      k: () => qe,
      o: () => Le,
      r: () => Qe,
      s: () => le,
      v: () => Re,
      x: () => xe,
      y: () => te
    });
    var Me = Ne(2506);
    const qe = new Uint8Array([12]),
      ye = 2e3,
      Ye = 257;

    function te(ee) {
      const Pe = new Uint8Array(4);
      return new DataView(Pe.buffer).setUint32(0, ee, !0), Pe
    }
    class le extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class se extends Error {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ee), this.stage = Pe, this.code = Ne, this.serverText = Me, this.socketOpened = qe, this.name = "JoinError"
      }
    }
    class Qe extends Error {
      constructor(ee) {
        super(ee), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class xe extends Error {
      constructor(ee) {
        super((0, Me.d)(ee), {
          cause: ee
        }), this.name = "TrafficCheckError"
      }
    }
    class Re extends Error {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ee, {
          cause: Ne
        }), this.networkLost = Pe, this.httpStatus = Me, this.name = "SeatRequestError"
      }
    }
    class Le extends Error {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ee), this.code = Pe, this.serverText = Ne, this.name = "MatchmakeError"
      }
    }
  },
  41508: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ue,
      i: () => He,
      h: () => he
    });
    var Me = Ne(4915),
      qe = Ne(3465),
      ye = Ne(12978),
      Ye = Ne(9605),
      te = Ne(41517);
    const le = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      se = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Qe(ee, Pe) {
      if (ee instanceof Ye.d) return {
        at: le[Pe],
        code: 0
      };
      const Ne = (0, ye.d)(ee),
        Me = "number" === typeof Ne ? Ne : 0;
      return null !== (0, te.i)(Me).name ? {
        at: "refused",
        code: Me
      } : {
        at: se[Pe],
        code: Me
      }
    }
    var xe = Ne(41503),
      Re = Ne(41522);
    const Le = "seat reservation expired.",
      me = "early_leave";

    function he(ee) {
      if (ee instanceof Ye.d) return "expected";
      if (ee instanceof xe.v) return ee.networkLost ? "expected" : "unrecognised";
      if (ee instanceof xe.d) {
        if ("closed" === ee.stage && (0 === ee.code || (0, qe.f)(ee.code))) return "expected";
        if ("roomError" === ee.stage && (ee.serverText === Le || ee.serverText === me)) return "expected"
      }
      return ee instanceof xe.d || ee instanceof xe.o ? null === (0, te.i)(ee.code).name ? "unrecognised" : "known" : (0, Me.g)(ee) ? "expected" : ee instanceof xe.x || ee instanceof Re.b ? "known" : "unrecognised"
    }

    function ue(ee) {
      return ee instanceof Ye.d ? "timedOut" : "expected" !== he(ee) || (0, Me.g)(ee) || ee instanceof xe.d && 1001 === ee.code ? void 0 : "failed"
    }

    function He(ee) {
      return ee instanceof xe.d && "attach" !== ee.stage ? Qe(ee, "closed" !== ee.stage || ee.socketOpened ? "socket" : "socket_unopened") : ee instanceof xe.v ? {
        at: "seat_lost",
        code: ee.httpStatus
      } : ee instanceof xe.o || ee instanceof Ye.d ? Qe(ee, ee instanceof Ye.d ? ee.leg : "seat") : void 0
    }
  },
  41530: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      g: () => Re,
      j: () => xe
    });
    var Me = Ne(37);
    const qe = "wasmJoinWarm",
      ye = 8,
      Ye = 64;

    function te(ee) {
      return "number" === typeof ee && Number.isInteger(ee) && ee >= 0 && ee <= 4294967295
    }

    function le(ee) {
      if ("object" !== typeof ee || null === ee) return !1;
      const {
        game: Pe,
        codes: Ne
      } = ee;
      return "string" === typeof Pe && "" !== Pe && Array.isArray(Ne) && Ne.every(te)
    }

    function se(ee) {
      const Pe = ee.getItem(qe);
      return Array.isArray(Pe) ? Pe.filter(le).slice(0, ye) : []
    }

    function Qe(ee) {
      var Pe;
      const Ne = se(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.k),
        qe = null === ee ? Ne[0] : Ne.find((Pe => Pe.game === ee));
      return Uint32Array.from(null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.codes.slice(0, Ye)) && void 0 !== Pe ? Pe : [])
    }

    function xe() {
      var ee, Pe;
      return null !== (ee = null === (Pe = se(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Me.k)[0]) || void 0 === Pe ? void 0 : Pe.game) && void 0 !== ee ? ee : null
    }

    function Re(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.k;
      const le = Array.from(Pe).filter(te).slice(0, Ye);
      if ("" === ee || 0 === le.length) return;
      const Qe = se(Ne).filter((Pe => Pe.game !== ee));
      Ne.setItem(qe, [{
        game: ee,
        codes: le
      }, ...Qe].slice(0, ye))
    }
  },
  41541: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se,
      d: () => Qe,
      h: () => me,
      j: () => Re
    });
    var Me = Ne(3402),
      qe = Ne(7847),
      ye = Ne(41545),
      Ye = Ne(41553),
      te = Ne(41555),
      le = Ne(41100);
    const se = 395,
      Qe = 2147483648,
      xe = new Uint8Array(0);
    class Re extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Le extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class me {
      constructor(ee, Pe, Ne) {
        var Me, qe, te, le, se;
        let Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ee, this.onFailure = Ne, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Ax = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const xe = null !== (Me = Qe.pace) && void 0 !== Me ? Me : ye.f,
          Re = null !== (qe = Qe.fetchFile) && void 0 !== qe ? qe : ee => (0, Ye.i)(ee);
        this.fetchFile = ee => xe((() => Re(ee))), this.build = (ee, Ne) => xe((() => Pe(ee, Ne))), this.onWritten = null !== (te = Qe.onWritten) && void 0 !== te ? te : null, this.onTaken = null !== (le = Qe.onTaken) && void 0 !== le ? le : null, this.onPackFileFailed = null !== (se = Qe.onPackFileFailed) && void 0 !== se ? se : null, this.startupLeft = new Set(ee.startup);
        for (const ye of ee.startup) this.request(ye)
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
      drawnUrl(ee) {
        return this.drawn.get(ee)
      }
      request(ee) {
        const Pe = this.pending.get(ee);
        if (!0 === (null === Pe || void 0 === Pe ? void 0 : Pe.ask)) return;
        const Ne = this.bx(ee, !0);
        Ne.recheck = void 0 !== Pe;
        const Me = this.drawn.get(ee);
        if (void 0 !== Me) return Ne.held = !0, Ne.recheck = !0, void this.fetch(ee, Ne, Me);
        this.fetchWanted(ee, Ne)
      }
      async refresh() {
        const ee = ++this.refreshes,
          Pe = new Set;
        for (const ye of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ee of ye) 0 === (ee & Ye.e) && Pe.add(ee);
        const Ne = [...Pe];
        let Me;
        try {
          Me = await Promise.all(Ne.map((ee => this.wanted(ee))))
        } catch {
          return null
        }
        if (ee !== this.refreshes) return null;
        const qe = {
          resent: 0,
          refetched: 0,
          delivered: Ne.filter((ee => this.drawn.has(ee))).length
        };
        return Ne.forEach(((ee, Pe) => {
          const {
            url: Ne,
            inPlaceOf: ye
          } = Me[Pe], Ye = this.pending.get(ee);
          if (void 0 !== Ye) {
            if (Ye.held || void 0 === Ye.url) return void(Ye.recheck = !0);
            if (Ye.url === Ne) return;
            qe.refetched++;
            const Pe = this.bx(ee, Ye.ask);
            return Pe.recheck = Ye.recheck, void this.fetch(ee, Pe, Ne, ye)
          }
          const te = this.written.get(ee);
          void 0 === te ? this.drawn.get(ee) !== (null !== Ne && void 0 !== Ne ? Ne : void 0) && (qe.resent++, this.fetch(ee, this.bx(ee, !1), Ne, ye)) : te.url !== (null !== Ne && void 0 !== Ne ? Ne : "") && (te.attempt.recheck = !0)
        })), qe
      }
      taken(ee, Pe) {
        const Ne = new Set,
          Me = new Set;
        for (const qe of Array.from(Pe)) 0 === (qe & Qe) ? Ne.add(qe) : Me.add((qe & ~Qe) >>> 0);
        for (const [qe, ye] of this.written) ye.seq > ee || (this.written.delete(qe), Ne.has(ye.seq) ? this.refusedFile(qe, ye) : this.takenFile(qe, ye, !ye.empty && !Me.has(ye.seq)))
      }
      takenFile(ee, Pe, Ne) {
        const {
          attempt: Me
        } = Pe;
        if (Ne) {
          var qe;
          this.drawn.set(ee, Pe.url), this.undrawn.delete(ee), void 0 !== Me.inPlaceOf ? this.refusedPack.set(ee, Me.inPlaceOf) : Me.held || this.refusedPack.delete(ee), null === (qe = this.onTaken) || void 0 === qe || qe.call(this, ee, !0);
          const Ne = this.pending.get(ee);
          if (!0 === (null === Ne || void 0 === Ne ? void 0 : Ne.held) && Ne.url !== Pe.url) {
            const Ne = this.bx(ee, !0);
            Ne.held = !0, Ne.recheck = !0, this.fetch(ee, Ne, Pe.url)
          }
        } else {
          var ye;
          this.drawn.has(ee) || this.undrawn.add(ee), null === (ye = this.onTaken) || void 0 === ye || ye.call(this, ee, !1)
        }
        Me.recheck && this.resendIfChanged(ee)
      }
      refusedFile(ee, Pe) {
        var Ne, Me;
        if (null === (Ne = this.onTaken) || void 0 === Ne || Ne.call(this, ee, !1), this.refusedPack.set(ee, Pe.url), this.pending.has(ee)) return void(null === (Me = this.onPackFileFailed) || void 0 === Me || Me.call(this, ee, he(Pe.url)));
        const qe = this.bx(ee, Pe.attempt.ask);
        qe.recheck = Pe.attempt.recheck, this.afterRefusal(ee, qe, Pe.url)
      }
      async afterRefusal(ee, Pe, Ne) {
        var Me;
        let qe;
        try {
          qe = await this.wanted(ee)
        } catch (ye) {
          return void(this.pending.get(ee) === Pe && this.giveUp(ee, Pe, Ne, ye))
        }
        this.pending.get(ee) === Pe && (qe.inPlaceOf !== Ne ? Pe.ask || (null !== (Me = qe.url) && void 0 !== Me ? Me : void 0) !== this.drawn.get(ee) ? this.fetch(ee, Pe, qe.url, qe.inPlaceOf) : this.pending.delete(ee) : this.fallBack(ee, Pe, Ne, he(Ne)))
      }
      bx(ee, Pe) {
        const Ne = {
          url: void 0,
          ask: Pe,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ee, Ne);
        for (let Me = this.ready.length - 1; Me >= 0; Me--) this.ready[Me].file === ee && this.ready.splice(Me, 1);
        return Ne
      }
      async wanted(ee) {
        const Pe = await this.files.url(ee);
        return null !== Pe && this.refusedPack.get(ee) === Pe ? {
          url: await this.files.shippedUrl(ee),
          inPlaceOf: Pe
        } : {
          url: Pe,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ee, Pe) {
        const Ne = this.files.url(ee);
        Ne instanceof Promise ? Ne.then((Ne => {
          this.fetchFound(ee, Pe, Ne)
        }), (Ne => {
          this.pending.get(ee) === Pe && this.giveUp(ee, Pe, "", Ne)
        })) : this.fetchFound(ee, Pe, Ne)
      }
      fetchFound(ee, Pe, Ne) {
        null !== Ne && this.refusedPack.get(ee) === Ne ? Promise.resolve(this.files.shippedUrl(ee)).then((Me => {
          this.fetch(ee, Pe, Me, Ne)
        }), (Me => {
          this.pending.get(ee) === Pe && this.giveUp(ee, Pe, Ne, Me)
        })) : this.fetch(ee, Pe, Ne)
      }
      fetch(ee, Pe, Ne, Me) {
        this.pending.get(ee) === Pe && (Pe.url = Ne, Pe.inPlaceOf = Me, null !== Ne ? this.load(ee, Pe, Ne) : this.buildFile(ee, Pe, "", xe))
      }
      load(ee, Pe, Ne) {
        const Me = this.Ax.get(ee);
        (null === Me || void 0 === Me ? void 0 : Me.url) !== Ne ? this.fetchFile(Ne).then((Me => {
          var qe, ye;
          this.pending.get(ee) === Pe && (this.keptTotal += Me.byteLength - (null !== (qe = null === (ye = this.Ax.get(ee)) || void 0 === ye ? void 0 : ye.glb.byteLength) && void 0 !== qe ? qe : 0), this.Ax.set(ee, {
            url: Ne,
            glb: Me
          }), this.buildFile(ee, Pe, Ne, Me))
        }), (Me => {
          this.pending.get(ee) === Pe && this.fallBack(ee, Pe, Ne, Me)
        })) : this.buildFile(ee, Pe, Ne, Me.glb)
      }
      buildFile(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ye = Me.byteLength > 0 && (0, Ye.l)(Ne) ? (ee | Ye.c) >>> 0 : ee;
        this.queueRecord(ee, Pe, Ne, Me, this.build(ye, Me), qe)
      }
      queueRecord(ee, Pe, Ne, Me, ye, Ye) {
        ye.then((ye => {
          if (this.pending.get(ee) !== Pe) return;
          if (qe.r + (0, qe.Ge)(ye.byteLength) > qe.Uc) return void this.ringRefused(ee, Pe, Ne, new Re(`${ue(Ne)}'s record is ${ye.byteLength-te.e} bytes, past the cmd ring's ${qe.Uc}`), Ye);
          const le = {
            file: ee,
            url: Ne,
            payload: ye,
            glb: Me,
            attempt: Pe
          };
          Ye ? this.ready.unshift(le) : this.ready.push(le)
        }))
      }
      async fallBack(ee, Pe, Ne, Me) {
        var qe;
        let ye = null,
          Ye = Me;
        try {
          ye = await this.files.shippedUrl(ee)
        } catch (te) {
          Ye = te
        }
        this.pending.get(ee) === Pe && (null !== ye && ye !== Ne ? (null === (qe = this.onPackFileFailed) || void 0 === qe || qe.call(this, ee, Me), Pe.ask || this.drawn.get(ee) !== ye ? (Pe.url = ye, Pe.inPlaceOf = Ne, this.load(ee, Pe, ye)) : this.pending.delete(ee)) : this.giveUp(ee, Pe, Ne, Ye))
      }
      ringRefused(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Ye.l)(Ne) ? this.fallBack(ee, Pe, Ne, Me): this.giveUp(ee, Pe, Ne, Me, qe)
      }
      giveUp(ee, Pe, Ne, qe) {
        let ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ee,
          url: ue(Ne),
          error: qe,
          startup: this.startupLeft.has(ee)
        }), Pe.ask || !this.drawn.has(ee) ? (0, Me.G)(qe) ? this.queueRecord(ee, Pe, Ne, xe, Promise.resolve((0, te.l)(ee, (0, le.l)(qe))), ye) : this.buildFile(ee, Pe, Ne, xe, ye) : this.pending.delete(ee)
      }
      async resendIfChanged(ee) {
        var Pe;
        if (0 !== (ee & Ye.e)) return;
        let Ne;
        try {
          Ne = await this.wanted(ee)
        } catch {
          return
        }(null !== (Pe = Ne.url) && void 0 !== Pe ? Pe : void 0) === this.drawn.get(ee) || this.pending.has(ee) || this.written.has(ee) || this.fetch(ee, this.bx(ee, !1), Ne.url, Ne.inPlaceOf)
      }
      drain(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ee) return;
        let Ne = 0,
          Me = 0;
        for (; Me < this.ready.length && Ne < 262144;) {
          const Ye = this.ready[Me];
          if (this.written.has(Ye.file)) {
            Me++;
            continue
          }
          const le = this.nextSeq;
          new DataView(Ye.payload.buffer, Ye.payload.byteOffset, Ye.payload.byteLength).setUint32(te.h, le, !0);
          const xe = Ye.attempt.held && Ye.glb.byteLength > 0 && this.drawn.get(Ye.file) === Ye.url;
          if (ee(se, xe ? 1 : 0, Ye.payload)) {
            if (this.nextSeq = le >= Qe - 1 ? 1 : le + 1, this.ready.splice(Me, 1), Ne += Ye.payload.byteLength, this.pending.delete(Ye.file), this.startupLeft.delete(Ye.file), this.written.set(Ye.file, {
                seq: le,
                url: Ye.url,
                empty: 0 === Ye.glb.byteLength,
                attempt: Ye.attempt
              }), Ye.glb.byteLength > 0) try {
              var qe;
              null === (qe = this.onWritten) || void 0 === qe || qe.call(this, Ye.file, Ye.glb)
            } catch (ye) {
              console.warn("ModelFeed: reading the file's images failed", ye)
            }
          } else {
            if (null === Pe || 0 === Ye.glb.byteLength || Pe(Ye.payload.byteLength)) return;
            this.ready.splice(Me, 1);
            const ee = new Re(`${ue(Ye.url)}'s record is ${Ye.payload.byteLength-te.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Ye.file, Ye.attempt, Ye.url, ee, !0)
          }
        }
      }
    }

    function he(ee) {
      return new Le(`presentation refused ${ue(ee)}`)
    }

    function ue(ee) {
      return ee.startsWith("data:") ? `${ee.slice(0,Math.min(Math.max(ee.indexOf(","),5),64))},...` : ee
    }
  },
  41553: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      e: () => ye,
      i: () => Qe,
      l: () => te,
      p: () => se,
      s: () => le
    });
    var Me = Ne(3402),
      qe = Ne(6260);
    const ye = 2147483648,
      Ye = 1073741824;

    function te(ee) {
      return ee.startsWith("data:")
    }

    function le(ee) {
      let {
        onTableFailed: Pe,
        packUrl: Ne
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Me = se();
      Me.catch((ee => {
        null === Pe || void 0 === Pe || Pe(ee)
      }));
      const qe = async Pe => (await Me).fileUrl((Pe & ~ye) >>> 0, ee);
      return {
        startup: [],
        url: async ee => {
          if (Ne && 0 === (ee & ye)) {
            const Pe = await Me,
              qe = Pe.filePackName(ee),
              ye = null === qe || "lifeform" === Pe.fileSource(ee) ? null : Ne(qe);
            if (null !== ye) return ye
          }
          return qe(ee)
        },
        shippedUrl: qe
      }
    }

    function se() {
      return Ne.e(61).then((() => Ne(46251)))
    }
    async function Qe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ee.startsWith("data:") ? (0, qe.c)(ee.slice(ee.indexOf(",") + 1), Pe) : (0, Me.y)(ee, {
        spare: Pe
      })
    }
  },
  41555: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      h: () => se,
      i: () => me,
      l: () => Re,
      o: () => xe,
      r: () => Le
    });
    const Me = 826427981,
      qe = 1,
      ye = 2,
      Ye = 44,
      te = 58,
      le = 8,
      se = 4;

    function Qe(ee, Pe, Ne) {
      const qe = (new TextEncoder).encode(Ne),
        ye = le + 4 * (Pe.length + 2),
        Ye = new Uint8Array(ye + (qe.byteLength + 3 & -4)),
        te = new DataView(Ye.buffer);
      return te.setUint32(0, ee, !0), te.setUint32(le, Me, !0), Pe.forEach(((ee, Pe) => {
        te.setUint32(le + 4 * (Pe + 1), ee, !0)
      })), te.setUint32(ye - 4, qe.byteLength, !0), Ye.set(qe, ye), Ye
    }

    function xe(ee, Pe) {
      return Qe(ee, [ye], Pe)
    }

    function Re(ee, Pe) {
      return Qe(ee, [qe, te], Pe)
    }

    function Le(ee, Pe) {
      return Qe(ee, [qe, Ye], Pe)
    }

    function me(ee) {
      const Pe = le;
      if (ee.byteLength < Pe + 12) return !1;
      const Ne = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      return Ne.getUint32(Pe, !0) === Me && Ne.getUint32(Pe + 4, !0) === qe && Ne.getUint32(Pe + 8, !0) === Ye
    }
  },
  41330: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      g: () => Qe,
      h: () => Ye,
      k: () => le
    });
    var Me = Ne(41100);
    class qe extends Error {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ee}: the module trapped${Ne?" in an earlier call":""}: ${String(Pe)}`, {
          cause: Pe
        }), this.site = ee, this.trap = Pe, this.earlier = Ne, this.name = "ModuleTrapError", Pe instanceof Error && void 0 !== Pe.stack && (this.stack = `${this.name}: ${this.message}\n${Pe.stack}`)
      }
    }
    const ye = new WeakMap;

    function Ye(ee) {
      return ye.has(ee)
    }

    function te(ee, Pe) {
      ye.has(ee) || ye.set(ee, Pe)
    }

    function le(ee, Pe) {
      return !!(0, Me.i)(Pe) && (te(ee, Pe), !0)
    }
    const se = [
      ["error", ee => ee.error],
      ["unhandledrejection", ee => ee.reason]
    ];

    function Qe(ee, Pe, Ne) {
      let Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return ye.has(ee) ? Promise.reject(new qe(Pe, ye.get(ee), !0)) : new Promise(((ye, le) => {
        const Qe = Ne => {
            te(ee, Ne), Le(), le(new qe(Pe, Ne))
          },
          xe = ee => {
            ee instanceof WebAssembly.RuntimeError ? Qe(ee) : (Le(), le(ee))
          },
          Re = se.map((ee => {
            let [Pe, Ne] = ee;
            return [Pe, ee => {
              const Pe = Ne(ee);
              (0, Me.i)(Pe) && Qe(Pe)
            }]
          })),
          Le = () => {
            for (const [ee, Pe] of Re) null === Ye || void 0 === Ye || Ye.removeEventListener(ee, Pe)
          };
        for (const [ee, Pe] of Re) null === Ye || void 0 === Ye || Ye.addEventListener(ee, Pe);
        let me;
        try {
          me = Ne()
        } catch (he) {
          return void xe(he)
        }
        me.then((ee => {
          Le(), ye(ee)
        }), xe)
      }))
    }
  },
  41424: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      B: () => ge,
      C: () => Ze,
      G: () => Fe,
      K: () => Se,
      L: () => ce,
      P: () => NP,
      R: () => PP,
      T: () => MP,
      W: () => Ae,
      Z: () => oe,
      ab: () => pe,
      d: () => we,
      f: () => Ee,
      h: () => ae,
      l: () => Ie,
      p: () => Ce,
      t: () => Be,
      v: () => fe,
      x: () => Ge
    });
    var Me = Ne(916),
      qe = Ne(7850),
      ye = Ne(41431),
      Ye = Ne(38598);
    const te = 1,
      le = 18,
      se = 19,
      Qe = 20,
      xe = 21,
      Re = 22,
      Le = 25,
      me = 23,
      he = 24,
      ue = {
        [te]: "link",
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
        [le]: "retry linked",
        [se]: "fallback linked",
        [Qe]: "fallback failed",
        [xe]: "link stalled",
        [Re]: "link left pending",
        [me]: "moved to general",
        [he]: "moved to unlit",
        [Le]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function He(ee, Pe, Ne) {
      return ee === le ? "program retry" : ee === te ? "program link" : ee === xe ? "program link stall" : ee === Re ? "program link pending" : ee === Le ? "program preview link pending" : ee === se || ee === Qe || ee === me || ee === he ? `program ${Pe} ${Ne}` : "program"
    }
    const Xe = 6,
      de = 7,
      Ve = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Xe]: "meshes pack retry recovered",
        [de]: "meshes pack retry failed"
      };

    function Fe(ee, Pe) {
      return ee !== qe.k.RenderInternal ? null : Pe === Xe ? "recovered" : Pe === de ? "failed" : null
    }

    function Se(ee, Pe) {
      return void 0 !== ee && null !== Pe && ee.includes("model code") ? `${Pe} pack: ${ee}` : ee
    }

    function Ze(ee) {
      return "recovered" === ee ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const je = {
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
      Ke = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      ze = 13,
      We = 14,
      ke = 15,
      De = {
        [ze]: "underwater twins path",
        [ke]: "underwater twins built"
      };

    function Je(ee) {
      return ee >>> 8 & 15
    }

    function ve(ee) {
      var Pe;
      return null !== (Pe = Me._b[ee - 1]) && void 0 !== Pe ? Pe : null
    }

    function pe(ee, Pe) {
      if (ee !== qe.k.RenderSerialLinks || (255 & Pe) !== ze) return null;
      const Ne = Je(Pe);
      if (0 === Ne) return "twins_on";
      const Me = ve(Ne);
      return null === Me ? null : `twins_off_${Me}`
    }

    function Ae(ee) {
      var Pe;
      const Ne = null === (Pe = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== ee && void 0 !== ee ? ee : "")) || void 0 === Pe ? void 0 : Pe[1];
      return null !== Ne && void 0 !== Ne ? Ne : null
    }
    const ne = {
        11: "none read after view",
        12: "some read after view"
      },
      Ue = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...ne,
        ...De,
        [We]: "underwater twins tripped"
      },
      we = 16,
      Ee = 17,
      Te = 5;

    function oe(ee, Pe, Ne) {
      return ee === qe.k.RenderSerialLinks && (Pe & (1 << Te) - 1) === Ne ? Pe >>> Te : null
    }

    function ge(ee, Pe) {
      return ee === qe.k.RenderSerialLinks && (255 & Pe) === We
    }

    function Ge(ee, Pe) {
      return ee === qe.k.RenderSerialLinks && (void 0 !== De[255 & Pe] || null !== oe(ee, Pe, we) || null !== oe(ee, Pe, Ee))
    }
    const re = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Be(ee, Pe) {
      return ee === qe.k.RenderSerialLinks && void 0 !== ne[Pe]
    }

    function Ce(ee, Pe) {
      return ee === qe.k.RenderInternal && (Pe >>> 8 & 255) === Re
    }

    function fe(ee, Pe) {
      return ee === qe.k.RenderInternal && (Pe >>> 8 & 255) === Le
    }

    function Ie(ee, Pe) {
      return ee === qe.k.RenderSerialLinks && void 0 !== re[15 & Pe]
    }
    const ie = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Oe(ee, Pe) {
      var Ne;
      return null !== (Ne = ee[Pe]) && void 0 !== Ne ? Ne : (0, Ye.e)(Pe)
    }

    function ce() {
      return (0, Ye.e)((0, ye.d)())
    }

    function ae(ee, Pe) {
      switch (ee) {
        case qe.k.RenderSceneRowNotDrawn:
          return {
            words: ` ${Oe(je,Pe)}`, instance: String(Pe), group: String(ee)
          };
        case qe.k.RenderChunkMeshNotDrawn: {
          const Ne = 0 === (128 & Pe) ? "" : " shortage",
            Me = Pe >>> 8;
          return {
            words: ` ${Oe(Ke,127&Pe)}${Ne}${0===Me?"":` kind ${(0,Ye.e)(Me)}`}`,
            instance: String(Pe),
            group: String(ee)
          }
        }
        case qe.k.RenderInternal: {
          const Ne = Oe(Ve, 255 & Pe),
            Me = Pe >>> 8 & 255;
          if (0 === Me) {
            const Me = Fe(ee, Pe);
            return null !== Me ? {
              words: ` ${Ne}`,
              instance: String(Pe),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: Me
              }
            } : {
              words: ` ${Ne}`,
              instance: String(Pe),
              group: String(ee)
            }
          }
          const qe = Oe(ue, Me),
            ye = Pe >>> 16;
          return {
            words: ` ${Ne} ${qe} program ${(0,Ye.e)(ye)}`,
            instance: `${Ne} ${qe} ${ye}`,
            group: He(Me, qe, Ne),
            gpuDetails: {
              programFailure: qe,
              program: String(ye)
            }
          }
        }
        case qe.k.RenderSerialLinks: {
          if (Ie(ee, Pe)) {
            const ee = function(ee) {
              const Pe = (Pe, Ne) => (0, Ye.e)(ee >>> Pe & (1 << Ne) - 1),
                Ne = ee >>> 30 & 1 ? " restored" : "";
              return `link census ${re[15&ee]} linked ${Pe(22,8)} failed ${Pe(4,6)} retried ${Pe(10,6)} fallback ${Pe(16,6)}${Ne}`
            }(Pe);
            return {
              words: ` ${ee}`,
              instance: String(15 & Pe),
              group: "link census",
              gpuDetails: {
                linkCensus: ee
              }
            }
          }
          const Ne = 255 & Pe;
          if (Ne === We || void 0 !== De[Ne]) {
            const qe = Oe(Ue, Ne),
              ye = Ne === We ? function(ee) {
                var Pe;
                const Ne = Je(ee),
                  qe = {
                    twinsTrip: null !== (Pe = ve(Ne)) && void 0 !== Pe ? Pe : String(Ne)
                  },
                  ye = Me.Zb[(ee >>> 12 & 15) - 1];
                return void 0 !== ye && (qe.twinsCall = ye, qe.twinsCallMs = String(ee >>> 16)), qe
              }(Pe) : void 0;
            return {
              words: ` ${qe}`,
              instance: String(Ne),
              group: String(ee),
              gpuDetails: {
                serialLinks: qe,
                ...ye
              },
              countContext: ye
            }
          }
          const qe = oe(ee, Pe, we),
            ye = oe(ee, Pe, Ee),
            te = null !== qe ? `underwater twins ready ${qe} ms after view` : null !== ye ? `underwater twins slowest step ${ye} ms` : Oe(Ue, Pe);
          return {
            words: ` ${te}`,
            instance: String(Pe),
            group: String(ee),
            gpuDetails: {
              serialLinks: te
            }
          }
        }
        case qe.k.RenderGlErrorAfterRestore: {
          const Ne = Oe(ie, 65535 & Pe),
            Me = Pe >>> 16,
            qe = 65535 !== Me;
          return {
            words: ` ${Ne}${qe?` program ${(0,Ye.e)(Me)}`:""}`,
            instance: String(Pe),
            group: String(ee),
            gpuDetails: qe ? {
              glError: Ne,
              program: String(Me)
            } : {
              glError: Ne
            }
          }
        }
        default:
          return null
      }
    }
    const be = 2,
      eP = new Map;

    function PP(ee) {
      let {
        group: Pe,
        instance: Ne
      } = ee, Me = eP.get(Pe);
      return void 0 === Me && (Me = [], eP.set(Pe, Me)), !Me.includes(Ne) && (Me.length >= be || (Me.push(Ne), !1))
    }

    function NP() {
      return eP.size > 0
    }

    function MP() {
      eP.clear()
    }
  },
  41522: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ze,
      c: () => Ae
    });
    var Me = Ne(5788),
      qe = Ne(5792),
      ye = Ne(2527),
      Ye = Ne(29),
      te = Ne(6731),
      le = Ne(5944),
      se = Ne(961),
      Qe = Ne(37),
      xe = (Ne(5766), Ne(5834));
    const Re = "lowFullModelDraw";

    function Le() {
      const ee = (0, se.w)(),
        Pe = null === ee ? void 0 : function(ee) {
          return "adreno_6" === ee ? (0, xe.g)() ? .1 : 1 : "adreno_7" === ee ? .1 : void 0
        }(ee);
      return void 0 !== Pe && function() {
        const ee = Qe.k.getItem(Re);
        if ("number" === typeof ee && ee >= 0 && ee < 1) return ee;
        const Pe = Math.random();
        return Qe.k.setItem(Re, Pe), Pe
      }() >= Pe
    }
    var me = Ne(7850),
      he = Ne(41530),
      ue = Ne(41532),
      He = Ne(10236);

    function Xe(ee, Pe) {
      const Ne = ue.l[Pe.policy];
      if (void 0 !== Pe.builtIn) return ee.setShaderPackPreset((0, Me.f)(Pe.builtIn, Pe.plantless), Ne);
      const qe = (0, He.c)(Pe.variants);
      return ee.setShaderPack(qe.variantFlags, qe.hooks, qe.moduleCodes, (0, ue.I)(Pe.layers), Ne, Pe.keepCircleShadows)
    }
    var de = Ne(41538);
    const Ve = 0,
      Fe = 1,
      Se = 2,
      Ze = 3,
      je = 4,
      Ke = "shaderPack:failedToCompile";
    class ze extends Error {
      constructor(ee) {
        super(`the shader pack can't run in this game: ${ee}`), this.messageKey = ee, this.name = "ShaderPackJoinError"
      }
    }
    let We = !1;
    const ke = "strict";

    function De(ee) {
      var Pe;
      return null !== (Pe = ee.harnessPolicy) && void 0 !== Pe ? Pe : ke
    }
    class Je {
      constructor(ee) {
        this.deps = ee, this.pagePack = void 0, this.loaded = null, this.policy = ke, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ee.load().catch((Pe => (ee.warn("the shader pack could not load: the game draws without it", Pe), {
          status: "none"
        }))).then((async ee => (this.loaded = ee, "active" === ee.status && (this.handOverToPreviews(ee.pack, De(ee)), this.policy = await this.homePolicy(ee), this.handOver()), ee)))
      }
      async join(ee) {
        this.leave();
        const Pe = this.game,
          [Ne, ye] = await Promise.all([this.pagePack, this.policyOf(ee)]);
        if (Pe !== this.game || "none" === Ne.status || We) return null;
        const Ye = "active" === Ne.status ? (0, Me.t)(Ne.pack, ye) : (0, qe.p)(Ne.variants, ye);
        if (Ye && "active" === Ne.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Ye) {
          const ee = this.cantRun(Ne, ye);
          if (null !== ee) return ee
        } else if ("blocked" === Ne.status || null === this.packCore()) return null;
        return this.policy = ye, this.handOver(), Ye && this.refused ? Ke : (this.joined = !0, this.offInThisGame = !Ye, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ee = await this.pagePack;
        if ("active" !== ee.status || We) return;
        const Pe = De(ee);
        Pe !== this.policy && (this.policy = Pe, this.handOver())
      }
      async replay(ee) {
        var Pe;
        const Ne = this.join(ee);
        this.replayGame = this.game;
        const Me = await Ne;
        null === Me ? (await (null === (Pe = this.deps.looks) || void 0 === Pe ? void 0 : Pe.ensure(this.joinedGlLook()).catch((ee => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", ee)
        }))), this.playable()) : this.deps.failInGame(Me, !1)
      }
      cantRun(ee, Pe) {
        const {
          noWebGpu: Ne
        } = this.deps, Me = this.packCore();
        if ("blocked" === ee.status) {
          return "shaderPack:failedUnchecked" === ee.messageKey && null === Me && Ne.noAdapter ? Ne.messageKey : ee.messageKey
        }
        return this.refused || this.failedPolicies.has(Pe) ? Ke : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !We
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const ee = this.codeInJoinedGame();
        return null === ee ? null : (0, de.h)(ee, this.policy)
      }
      implInJoinedGame() {
        const ee = this.codeInJoinedGame();
        return null === ee ? null : (0, de.e)(ee)
      }
      codeInJoinedGame() {
        var ee;
        return this.runsInJoinedGame() && "active" === (null === (ee = this.loaded) || void 0 === ee ? void 0 : ee.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Ke);
          else {
            null !== this.couldntRun ? this.notify(te.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ee, Pe] of this.fallbackPolicies) Pe.has(this.policy) && this.notifyFallback(ee)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ee) {
        for (const {
            code: Pe,
            detail: Ne
          }
          of ee) {
          if (Pe !== me.k.RenderShaderPackNotRun) continue;
          const ee = 255 & Ne;
          if (null === this.deps.looks || ee === Ze) switch (ee) {
            case Ve:
              this.refused = !0, this.failed();
              break;
            case Fe:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Se:
            case je: {
              const Pe = ee === je ? "sky" : "model";
              let Ne = this.fallbackPolicies.get(Pe);
              Ne || (Ne = new Set, this.fallbackPolicies.set(Pe, Ne)), Ne.add(this.policy), this.playing && this.notifyFallback(Pe);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (We) return;
        We = !0, this.deps.droppedToClassic();
        const {
          looks: ee,
          core: Pe,
          previews: Ne
        } = this.deps, Me = () => {
          for (const ee of [Pe, Ne]) null !== ee && ee.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === ee) return void Me();
        (async () => {
          for (let Ne = 1;; Ne++) try {
            return void await ee.ensure("classic")
          } catch (Pe) {
            if (3 === Ne) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", Pe);
            await (0, ye.b)(2e3)
          }
        })().finally(Me)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(Ke) : this.failedWhileJoining = !0)
      }
      fail(ee) {
        const Pe = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ee, Pe)
      }
      notifyFallback(ee) {
        this.notified.has(ee) || (this.notified.add(ee), this.notify(te.g[ee].notice))
      }
      notify(ee, Pe) {
        const Ne = this.game;
        this.deps.notify(ee, (() => Ne === this.game && this.joined), Pe)
      }
      packCore() {
        const ee = this.loaded;
        return null === this.deps.looks || "active" === (null === ee || void 0 === ee ? void 0 : ee.status) && void 0 !== ee.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var ee;
        const Pe = this.packCore();
        null !== Pe && "active" === (null === (ee = this.loaded) || void 0 === ee ? void 0 : ee.status) && (Xe(Pe, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ee, Pe) {
        const {
          previews: Ne
        } = this.deps;
        null === Ne || null !== this.deps.looks && void 0 === ee.builtIn || Xe(Ne, {
          ...ee,
          policy: Pe
        })
      }
      homePolicy(ee) {
        const Pe = this.deps.likelyGame();
        return null !== ee.harnessPolicy || null === Pe ? Promise.resolve(De(ee)) : this.policyOf(Pe)
      }
      policyOf(ee) {
        return this.deps.policyOf(ee).catch((ee => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ee), ke)))
      }
    }
    const ve = "wasmShaderPackNotice";
    let pe = !1;

    function Ae(ee, Pe, qe, ye, se) {
      let Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const xe = Promise.all([Promise.resolve().then((() => Ne(5829))), Promise.resolve().then((() => Ne(5839)))]).then((Pe => {
        let [{
          noteShaderPackPresetRenderer: Ne
        }, {
          noteShaderPackPresetV2Renderer: Me,
          presetV2RendererOf: qe
        }] = Pe;
        Ne((() => Promise.resolve(null !== ee && "webgpu" === (null === se || void 0 === se ? void 0 : se.backend)))), Me(qe(null !== ee, se))
      })).catch((ee => {
        ye("the shader pack preset test could not load", ee)
      }));
      return pe || (pe = !0, Ye.l.subscribe(ve, (ee => {
        let {
          translationKey: Pe,
          stillCurrent: Ne,
          reasonKey: Me
        } = ee;
        Ne() && Ye.l.Dx("chat", (0, te.j)(Pe, Me))
      }))), new Je({
        load: async () => (await xe, async function(ee, Pe) {
          const {
            shaderPackPage: qe,
            harnessShaderPackMode: ye
          } = await Promise.resolve().then((() => Ne(5762))), Ye = await qe.load();
          if ("active" !== Ye.status) return Ye;
          const {
            pack: te
          } = Ye;
          if (void 0 !== te.builtIn) {
            if (null !== ee) {
              if (We) return {
                status: "none"
              };
              try {
                await ee.ensure("low")
              } catch (se) {
                return Pe("WebGL2's built-in Low look did not load: the page draws the default's", se), {
                  status: "none"
                }
              }
            }
            const Ne = (0, Me.p)(te.builtIn) && (null !== ee || Le());
            return {
              status: "active",
              pack: {
                builtIn: te.builtIn,
                plantless: Ne
              },
              harnessPolicy: ye()
            }
          }
          const {
            shaderPackTextures: le
          } = await Promise.resolve().then((() => Ne(5842)));
          return {
            status: "active",
            pack: {
              variants: te.variants,
              layers: le().layers,
              keepCircleShadows: te.keepCircleShadows
            },
            harnessPolicy: ye()
          }
        }(Qe, ye)),
        policyOf: ne,
        likelyGame: he.j,
        core: ee,
        previews: Pe,
        noWebGpu: qe,
        notify: (ee, Pe, Ne) => {
          const Me = {
            translationKey: ee,
            stillCurrent: Pe,
            reasonKey: Ne
          };
          Ye.l.Dx(ve, Me, !0)
        },
        failInGame: (ee, Pe) => {
          Pe && Ne.e(330).then((() => Ne(43839))).then((ee => {
            let {
              reportShaderPackFailedInGame: Pe
            } = ee;
            Pe()
          })).catch((ee => {
            ye("the shader pack's failure could not be reported", ee)
          })), Ye.l.Dx(te.f, ee)
        },
        looks: Qe,
        droppedToClassic: () => {
          (0, le.e)(), Ne.e(330).then((() => Ne(43839))).then((ee => {
            let {
              reportLowDroppedToClassic: Pe
            } = ee;
            Pe()
          })).catch((ee => {
            ye("the built-in Low's drop to the default look could not be reported", ee)
          }))
        },
        warn: ye
      })
    }
    async function ne(ee) {
      var Pe;
      const [{
        shaderPackPage: Me,
        harnessShaderPackMode: qe
      }, {
        getShaderPackPolicy: ye
      }] = await Promise.all([Promise.resolve().then((() => Ne(5762))), Ne.e(331).then((() => Ne(54993)))]);
      return await Me.load(), null !== (Pe = qe()) && void 0 !== Pe ? Pe : ye(ee)
    }
  },
  41562: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      f: () => ue,
      j: () => le,
      n: () => se,
      p: () => Qe,
      t: () => Re
    });
    var Me = Ne(41183),
      qe = Ne(41571);
    const ye = "atlas:",
      Ye = 3e4;
    class te extends Error {
      constructor(ee, Pe) {
        super(`fetching ${ee} answered HTTP ${Pe}`), this.url = ee, this.status = Pe, this.name = "TerrainTextureFetchError"
      }
    }

    function le(ee) {
      if (!ee.startsWith(ye)) return null;
      const Pe = Number(ee.slice(ye.length));
      return Number.isInteger(Pe) && Pe >= 0 ? Pe : null
    }
    async function se() {
      const ee = await Ne.e(10).then((() => Ne(39170)));
      return {
        atlasSheets: ee.blockAtlasUrls,
        texture: Pe => {
          var Ne, Me, ye;
          return null !== (Ne = null !== (Me = null !== (ye = ee.animatedBlockTextures[Pe]) && void 0 !== ye ? ye : ee.rotatedBlockTextures[Pe]) && void 0 !== Me ? Me : qe.b[Pe]) && void 0 !== Ne ? Ne : null
        }
      }
    }
    async function Qe(ee) {
      const Pe = new AbortController,
        Ne = setTimeout((() => {
          Pe.abort(new DOMException(`${ee} took over ${Ye} ms`, "TimeoutError"))
        }), Ye);
      let Me;
      try {
        const Ne = await fetch(ee, {
          signal: Pe.signal
        });
        if (!Ne.ok) throw new te(ee, Ne.status);
        Me = await Ne.blob()
      } finally {
        clearTimeout(Ne)
      }
      const qe = await createImageBitmap(Me, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Re(qe)
      } finally {
        qe.close()
      }
    }
    const xe = 8192;

    function Re(ee) {
      const {
        width: Pe,
        height: Ne
      } = ee, qe = Math.max(1, Math.min(Ne, xe)), ye = (0, Me.h)(Pe, qe, {
        willReadFrequently: !0
      });
      if (!ye) throw new Error("no 2D context to read the texture back");
      ye.globalCompositeOperation = "copy";
      const Ye = new Uint8Array(Pe * Ne * 4);
      for (let Me = 0; Me < Ne; Me += qe) {
        const te = Math.min(qe, Ne - Me);
        ye.drawImage(ee, 0, Me, Pe, te, 0, 0, Pe, te), Ye.set(ye.getImageData(0, 0, Pe, te).data, Me * Pe * 4)
      }
      return {
        width: Pe,
        height: Ne,
        pixels: Ye
      }
    }
    async function Le(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qe;
      const Me = [],
        qe = await Promise.all(ee.map((async ee => {
          var qe, Ye;
          const te = null !== (qe = null === (Ye = Pe.decoded) || void 0 === Ye ? void 0 : Ye.call(Pe, ee)) && void 0 !== qe ? qe : null,
            se = null === te ? function(ee, Pe) {
              if (ee.startsWith(ye)) {
                var Ne;
                const Me = le(ee);
                return null === Me ? null : null !== (Ne = Pe.atlasSheets[Me]) && void 0 !== Ne ? Ne : null
              }
              return Pe.texture(ee)
            }(ee, Pe) : null,
            Qe = null !== te && void 0 !== te ? te : null === se ? null : Ne(se);
          if (null === Qe) return Me.push({
            name: ee,
            url: se,
            error: new Error(`no URL for terrain texture ${ee}`)
          }), null;
          try {
            const Pe = await Qe;
            if (Pe.pixels.byteLength !== Pe.width * Pe.height * 4) throw new Error(`decoded ${Pe.pixels.byteLength} bytes for ${Pe.width}x${Pe.height} texels`);
            return {
              name: ee,
              texture: Pe
            }
          } catch (xe) {
            return Me.push({
              name: ee,
              url: se,
              error: xe
            }), null
          }
        }))),
        Ye = qe.filter((ee => null !== ee)),
        te = new Uint32Array(2 * Ye.length);
      Ye.forEach(((ee, Pe) => {
        let {
          texture: Ne
        } = ee;
        te[2 * Pe] = Ne.width, te[2 * Pe + 1] = Ne.height
      }));
      return {
        handOver: {
          names: Ye.map((ee => {
            let {
              name: Pe
            } = ee;
            return Pe
          })),
          textures: Ye.map((ee => {
            let {
              texture: Pe
            } = ee;
            return Pe.pixels
          })),
          sizes: te
        },
        failures: Me
      }
    }
    const me = [2e3, 1e4, 3e4, 6e4, 12e4];

    function he() {}
    class ue {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : me,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ee, this.retryMs = Pe, this.keepBelow = Ne, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : se,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Me = ++this.started,
          qe = {
            decode: Ne.decode,
            wholeAtlas: Ne.wholeAtlas
          };
        return this.loadAndHandOver(Pe, qe, ee, (() => {
          var ee;
          return Me < this.landed || !1 === (null === (ee = Ne.wanted) || void 0 === ee ? void 0 : ee.call(Ne))
        }), {
          onTaken: (ee, Ne) => {
            this.landed = Me, this.current = {
              mine: Me,
              sources: Pe,
              load: qe,
              Ax: ee,
              failed: Ne
            }
          }
        })
      }
      restore(ee) {
        var Pe;
        const Ne = this.current;
        if (null === Ne) return Promise.resolve(null);
        if ((null === (Pe = this.restoring) || void 0 === Pe ? void 0 : Pe.mine) === Ne.mine) return this.restoring.done;
        const Me = {
          mine: Ne.mine,
          done: this.restoreLanded(Ne, ee).finally((() => {
            this.restoring === Me && (this.restoring = null)
          }))
        };
        return this.restoring = Me, Me.done
      }
      async restoreLanded(ee, Pe) {
        const Ne = () => this.landed !== ee.mine,
          {
            Ax: Me
          } = ee;
        if (null !== Me) return this.stopped() ? null : this.core.setTerrainTextures(Me.names, Me.textures, Me.sizes);
        let qe = Pe;
        for (let ye = 0;; ye++) {
          const Pe = this.retryMs.at(ye),
            Me = {
              allOrNothingExcept: void 0 === Pe ? void 0 : ee.failed
            },
            Ye = await this.loadAndHandOver(ee.sources, ee.load, qe, Ne, Me);
          if (!1 !== Ye || void 0 === Pe || this.stopped()) return Ye;
          if (qe = he, await new Promise((ee => {
              setTimeout(ee, Pe)
            })), Ne()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const ye = this.core.terrainTextureNames();
        var Ye;
        if (0 === ye.length) return null === (Ye = qe.onTaken) || void 0 === Ye || Ye.call(qe, null, new Set), !0;
        let te, se;
        try {
          te = await ee(), se = await Le(ye, te, Pe.decode)
        } catch (ue) {
          return Me() ? null : (Ne({
            name: null,
            url: null,
            error: ue
          }), !1)
        }
        if (Me() || this.stopped()) return null;
        for (const le of se.failures) Ne(le);
        const Qe = qe.allOrNothingExcept;
        if (void 0 !== Qe && se.failures.some((ee => {
            let {
              name: Pe
            } = ee;
            return null === Pe || !Qe.has(Pe)
          })) || !0 === Pe.wholeAtlas && se.failures.some((ee => {
            let {
              name: Pe
            } = ee;
            return null === Pe || null !== le(Pe)
          }))) return !1;
        const {
          handOver: xe
        } = se, Re = function(ee) {
          return ee.textures.reduce(((ee, Pe) => ee + Pe.byteLength), 0)
        }(xe) < this.keepBelow, me = this.core.setTerrainTextures(xe.names, xe.textures, xe.sizes, Re ? void 0 : () => {
          !async function(ee, Pe) {
            await Pe;
            for (const {
                buffer: Me
              }
              of ee) {
              const ee = Me;
              var Ne;
              if (!ee.detached) null === (Ne = ee.transfer) || void 0 === Ne || Ne.call(ee, 0)
            }
          }(xe.textures, te.heldUntil)
        });
        if (me) {
          var he;
          const ee = new Set(se.failures.flatMap((ee => {
            let {
              name: Pe
            } = ee;
            return null === Pe ? [] : [Pe]
          })));
          null === (he = qe.onTaken) || void 0 === he || he.call(qe, Re ? xe : null, ee)
        }
        return me
      }
    }
  },
  41575: (ee, Pe, Ne) => {
    function Me(ee) {
      return "fetch" === ee || "timeout" === ee || "integrity" === ee ? "download" : "browser"
    }
    Ne.d(Pe, {
      d: () => qe,
      h: () => le,
      j: () => Qe,
      k: () => te,
      n: () => Ye,
      p: () => se,
      s: () => Me,
      u: () => ye
    });
    const qe = "https://discord.gg/playbloxd";

    function ye(ee, Pe) {
      return "download" === ee ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ee || "noContext" === ee || "graphicsLost" === ee ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ee}Title`,
        help: `wasmUnsupported:${ee}Help${Pe?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Pe ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Pe ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ee ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Ye(ee, Pe) {
      return {
        ...ye(ee, Pe),
        help: Pe ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
      }
    }

    function te(ee) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ee}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function le(ee, Pe) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Pe ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ee.code
        },
        discordLink: Pe,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function se() {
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

    function Qe(ee, Pe, Ne) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Ne ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ee.reason
        },
        discordLink: null === ee.name,
        confirm: Pe ? "general:reconnect" : ee.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41431: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      f: () => se
    });
    var Me = Ne(99),
      qe = Ne(6899);
    const ye = "webgpuPipeline";

    function Ye(ee) {
      return ee.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let te = null;

    function le() {
      if (null === te) try {
        ee = (0, Me.getBrowserName)(), Pe = (0, Me.getBrowserVersion)(), Ne = (0, Me.getOperatingSystem)(), qe = (0, Me.getOperatingSystemVersion)(), te = `${ee.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Pe?"unknown":Ye(Pe)}-${Ne}${void 0===qe?"":`_${Ye(qe)}`}`
      } catch (ye) {
        console.warn("The user agent couldn't be read for its browser code", ye), te = "unknown"
      }
      var ee, Pe, Ne, qe;
      return te
    }

    function se() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Pe = `WGPU-${le()}`,
        Me = (ee, Me) => {
          const {
            reason: Ye,
            message: te
          } = Me, le = String(te);
          if ((0, qe.s)(Ye, le)) return;
          const se = {
            pipeline: null !== ee && void 0 !== ee ? ee : "",
            reason: String(Ye),
            browserMessage: le
          };
          Promise.resolve().then((() => Ne(41408))).then((ee => {
            let {
              reportCrash: Ne
            } = ee;
            Ne({
              kind: "coreError",
              code: Pe,
              site: ye,
              fatal: !1,
              message: `${se.pipeline} ${se.reason}: ${se.browserMessage}`,
              details: se,
              error: Me
            })
          })).catch((ee => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ee)
          }))
        },
        Ye = ee.createRenderPipelineAsync;
      ee.createRenderPipelineAsync = function(ee) {
        return Ye.call(this, ee).catch((Pe => {
          throw Me(ee.label, Pe), Pe
        }))
      };
      const te = ee.createComputePipelineAsync;
      ee.createComputePipelineAsync = function(ee) {
        return te.call(this, ee).catch((Pe => {
          throw Me(ee.label, Pe), Pe
        }))
      }
    }
  },
  10236: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => We,
      d: () => ke,
      g: () => je,
      k: () => Ze
    });
    var Me = Ne(5792);
    const qe = 8,
      ye = 3,
      Ye = 1,
      te = 2,
      le = 4,
      se = 8,
      Qe = 16,
      xe = 32,
      Re = 64,
      Le = 128,
      me = 256,
      he = 512,
      ue = 1024,
      He = 2048,
      Xe = 16384,
      de = 32768,
      Ve = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Me.k, Me.j];

    function Fe(ee) {
      if (!ee) return 0;
      const Pe = Ve.indexOf(ee);
      if (Pe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
      return Pe
    }

    function Se(ee) {
      if (0 === ee) return null;
      const Pe = Ve[ee];
      if (void 0 === Pe) throw new Error(`${ee} is not a shader pack hook function id`);
      return Pe
    }

    function Ze(ee) {
      const Pe = Me.e.length;
      return {
        strict: ee >= Pe,
        program: Me.e[ee % Pe]
      }
    }

    function je(ee) {
      return Number(ee.strict) * Me.e.length + Me.e.indexOf(ee.program)
    }

    function Ke(ee) {
      return "" === ee ? [] : ee.split(" ")
    }

    function ze(ee) {
      if (null === ee) return 0;
      if (ee === Me.k) return me;
      if (ee === Me.j) return he;
      throw new Error(`"${ee}" is not what bloxdSky calls`)
    }

    function We(ee) {
      const Pe = {
        variantFlags: new Uint16Array(qe),
        hooks: new Uint8Array(qe * ye),
        moduleCodes: Array(qe).fill(""),
        reads: Array(2 * qe).fill("")
      };
      for (const Ne of ee) {
        const ee = je(Ne.key),
          Me = (ee, Pe) => null === Ne.hooks.surface || Ne.reads.fragment.includes(ee) ? 0 : Pe;
        Pe.variantFlags[ee] = (Ne.sceneDepth ? Ye : 0) | (Ne.movesVertices ? te : 0) | (Ne.sunShadow ? le : 0) | (Ne.airShadow ? se : 0) | (Ne.discards ? Qe : 0) | Me("localPosition", xe) | Me("enchantSpeed", Re) | Me("enchantTier", Le) | ze(Ne.sky) | (Ne.noise ? ue : 0) | (Ne.stars ? He : 0) | (Ne.texel ? Xe : 0) | (Ne.skyCells ? de : 0), Pe.hooks[ee * ye] = Fe(Ne.hooks.vertex), Pe.hooks[ee * ye + 1] = Fe(Ne.hooks.surface), Pe.hooks[ee * ye + 2] = Fe(Ne.hooks.light), Pe.moduleCodes[ee] = Ne.moduleCode, Pe.reads[2 * ee] = Ne.reads.vertex.join(" "), Pe.reads[2 * ee + 1] = Ne.reads.fragment.join(" ")
      }
      if (ee.some((ee => void 0 !== ee.retryModuleCode))) {
        const Ne = Array(qe).fill("");
        for (const Pe of ee) Ne[je(Pe.key)] = Pe.retryModuleCode ?? "";
        Pe.moduleCodes.push(...Ne)
      }
      return Pe
    }

    function ke(ee) {
      const {
        hooks: Pe,
        moduleCodes: Ne,
        reads: xe
      } = ee;
      return Array.from(ee.variantFlags, ((ee, Re) => {
        const Le = Re * ye,
          Ve = Ne[qe + Re];
        return {
          key: Ze(Re),
          hooks: {
            vertex: Se(Pe[Le]),
            surface: Se(Pe[Le + 1]),
            light: Se(Pe[Le + 2])
          },
          moduleCode: Ne[Re],
          sceneDepth: 0 !== (ee & Ye),
          sunShadow: 0 !== (ee & le),
          airShadow: 0 !== (ee & se),
          movesVertices: 0 !== (ee & te),
          discards: 0 !== (ee & Qe),
          sky: 0 !== (ee & me) ? Me.k : 0 !== (ee & he) ? Me.j : null,
          noise: 0 !== (ee & ue),
          stars: 0 !== (ee & He),
          texel: 0 !== (ee & Xe),
          skyCells: 0 !== (ee & de),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Ne[Re]),
          reads: {
            vertex: Ke(xe[2 * Re]),
            fragment: Ke(xe[2 * Re + 1])
          },
          ...Ve ? {
            retryModuleCode: Ve
          } : {}
        }
      }))
    }
  },
  41532: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      C: () => te,
      D: () => le,
      E: () => Ye,
      I: () => de,
      M: () => ue,
      Q: () => He,
      U: () => Xe,
      e: () => qe,
      g: () => Me,
      i: () => he,
      j: () => Le,
      l: () => Ve,
      p: () => Qe,
      q: () => xe,
      u: () => ye,
      y: () => se
    });
    const Me = 3,
      qe = 0,
      ye = 1,
      Ye = 2,
      te = {
        uniform: 3,
        cR: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      le = 10,
      se = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Qe = {
        texture: 14,
        sampler: 15
      },
      xe = 256,
      Re = "BloxdPackInputs",
      Le = "bloxdPackInputs",
      me = [{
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
      he = 80;

    function ue() {
      const ee = me.map((ee => {
          let {
            name: Pe,
            type: Ne
          } = ee;
          return `    ${Pe}: ${Ne},\n`
        })).join(""),
        Pe = `@group(${Me})`,
        Ne = Qe;
      return `struct ${Re} {\n${ee}}\n${Pe} @binding(${qe}) var<uniform> ${Le}: ${Re};\n${Pe} @binding(${Ne.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Pe} @binding(${Ne.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function He() {
      const ee = new Uint8Array(xe * xe * 4);
      for (let Pe = 0; Pe < ee.length; Pe++) {
        let Ne = Pe ^ Pe >>> 16;
        Ne = Math.imul(Ne, 2146121005), Ne ^= Ne >>> 15, Ne = Math.imul(Ne, 2221713035), ee[Pe] = (Ne ^ Ne >>> 16) >>> 24
      }
      return ee
    }

    function Xe(ee, Pe) {
      const Ne = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, he),
        [Me, qe, ye, Ye, te, le] = me;
      Ne.setFloat32(Me.offset, Pe.seconds, !0), Ne.setUint32(qe.offset, Pe.lit ? 1 : 0, !0);
      for (let se = 0; se < 3; se++) Ne.setInt32(ye.offset + 4 * se, Pe.renderOffset[se], !0), Ne.setFloat32(Ye.offset + 4 * se, Pe.sunDirection[se], !0), Ne.setFloat32(te.offset + 4 * se, Pe.eyePosition[se], !0), Ne.setFloat32(le.offset + 4 * se, Pe.shadowDirection[se], !0)
    }

    function de(ee) {
      const Pe = new Uint32Array(Math.max(1, ee.length));
      return ee.forEach(((ee, Ne) => {
        let {
          id: Me,
          rotation: qe
        } = ee;
        Pe[Ne] = 65535 & Me | (3 & qe) << 16
      })), Pe
    }
    const Ve = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41584: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me,
      g: () => ye,
      k: () => le,
      l: () => Ye,
      n: () => qe
    });
    const Me = /^alloc_failed (\d+) bytes$/;

    function qe(ee, Pe) {
      return ye(ee, Pe) ? `trap=alloc_failed ${Pe} bytes` : `trap=${ee}`
    }

    function ye(ee, Pe) {
      return "unreachable" === ee && Pe > 0
    }

    function Ye(ee, Pe, Ne) {
      const Me = function(ee) {
        return ee instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ee.message) ? "unreachable" : /out of bounds/i.test(ee.message) ? "out_of_bounds" : "runtime_error" : (ee instanceof RangeError || ee instanceof Error && "InternalError" === ee.name) && /call stack|recursion/i.test(ee.message) ? "stack_overflow" : "js_error"
      }(ee);
      if ("unreachable" !== Me) return {
        kind: Me,
        panic: null,
        refusedBytes: 0
      };
      const qe = Pe(),
        ye = Ne();
      return {
        kind: Me,
        panic: ye > 0 ? null : qe,
        refusedBytes: ye
      }
    }
    const te = 300;

    function le(ee) {
      return ee.replace(/\s*\n\s*/g, " / ").slice(0, te)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);