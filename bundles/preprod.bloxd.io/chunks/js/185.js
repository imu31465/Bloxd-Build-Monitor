export const id = 185;
export const ids = [185];
export const modules = {
  38162: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      d: () => UD
    });
    var kD = FD(905),
      sD = FD(38170);

    function UD() {
      var DD;
      return null !== (DD = (0, kD.v)()) && void 0 !== DD ? DD : "unknown"
    }

    function xD(DD, JD, FD, kD, UD) {
      const xD = null === JD ? "untimed" : `${Math.round(JD)} ms`;
      return `frames stalled, ${FD}, gpu ${(0,sD.d)(UD)}, blocking ${xD}, drawn ${Math.round(DD)} ms apart, timers ${kD.timers}, timer gap ${Math.round(kD.longestGapMs)} ms`
    }
  },
  12274: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      d: () => uD,
      h: () => xD,
      l: () => zD,
      p: () => jD,
      r: () => eD,
      s: () => tD
    });
    var kD = FD(870),
      sD = FD(6837);

    function UD(DD) {
      return xD(DD) === kD.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function xD(DD) {
      return "object" === typeof DD && null !== DD ? DD.code : void 0
    }
    const dD = new Set([kD.d.failedConnectionArgs.code, kD.d.failedConnectionArgs2.code, kD.d.failedConnectionArgs4.code, kD.d.failedConnectionArgs5.code]);

    function uD(DD) {
      return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && dD.has(DD.code)
    }
    let pD = 0;

    function zD() {
      return pD++, 1 === pD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function jD(DD) {
      var JD;
      return null !== (JD = Object.keys(sD.c).find((JD => sD.c[JD] === DD))) && void 0 !== JD ? JD : null
    }

    function tD(DD) {
      return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const eD = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38170: (DD, JD, FD) => {
    function kD(DD) {
      return String(DD).replace(/\d/g, (DD => String.fromCharCode(97 + Number(DD))))
    }
    FD.d(JD, {
      d: () => kD
    })
  },
  41544: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => xD
    });
    var kD = FD(41529);
    const sD = ["boot", "core_ready", "joined"];
    class UD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = DD, this.frames = JD, this.onOver = FD, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = DD, this.step = FD, this.stepAtMs = DD, JD || this.show(DD), !0)
      }
      reach(DD, JD) {
        !this.open || sD.indexOf(DD) <= sD.indexOf(this.step) || (this.step = DD, this.stepAtMs = JD, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(JD - this.visibleFromMs, 0), this.visibleFromMs = JD, this.gap.restart(JD)))
      }
      pageShown(DD) {
        this.open && null === this.visibleFromMs && this.show(DD)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(DD, JD) {
        var FD, kD, sD, UD;
        const xD = this.startMs;
        if (null === xD || this.over) return null;
        const dD = null === this.visibleFromMs ? 0 : Math.max(JD - this.visibleFromMs, 0);
        if (this.visibleMs + dD < 2e3) return "hidden" !== DD ? this.done() : null !== this.visibleFromMs && (this.hide(JD), this.hides++), null;
        const uD = null === this.visibleFromMs ? null : this.gap.seen(JD),
          pD = {
            end: DD,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + dD,
            visibleMs: this.visibleMs + dD,
            waitedMs: Math.max(JD - xD, 0),
            stepWaitedMs: Math.max(JD - this.stepAtMs, 0),
            hides: this.hides,
            page: null === uD ? "" : this.gap.words(!1, JD),
            seenMs: null !== (FD = null === uD || void 0 === uD ? void 0 : uD.spanMs) && void 0 !== FD ? FD : 0,
            rafs: null !== (kD = null === uD || void 0 === uD ? void 0 : uD.rafs) && void 0 !== kD ? kD : 0,
            timers: null !== (sD = null === uD || void 0 === uD ? void 0 : uD.timers) && void 0 !== sD ? sD : 0,
            timerGapMs: null !== (UD = null === uD || void 0 === uD ? void 0 : uD.longestGapMs) && void 0 !== UD ? UD : 0
          };
        return this.done(), pD
      }
      show(DD) {
        this.visibleFromMs = DD, this.gap.restart(DD), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(DD) {
        if (null === this.visibleFromMs) return;
        const JD = Math.max(DD - this.visibleFromMs, 0);
        this.visibleMs += JD, this.stepVisibleMs += JD, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function xD(DD, JD) {
      const FD = [
        ["", `boot unshown, ${DD.step}, ended ${DD.end}`], ...JD.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...JD.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === JD.videoAd ? [] : [
          [", ", `ad:${JD.videoAd}`]
        ],
        [", ", `step visible ${(0,kD.k)(DD.stepVisibleMs)}`],
        [", ", `visible ${(0,kD.k)(DD.visibleMs)}`], ...DD.page.split(" ").filter((DD => "" !== DD)).map(((DD, JD) => [0 === JD ? ", " : " ", DD])), [", ", `waited ${(0,kD.k)(DD.waitedMs)}`], ...DD.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, kD.i)(FD)
    }
  },
  41562: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      h: () => pD,
      i: () => dD,
      m: () => UD
    });
    var kD = FD(870),
      sD = FD(3352);

    function UD(DD) {
      const JD = DD.endsWith(kD.n);
      return {
        text: (JD ? DD.slice(0, -kD.n.length) : DD) || null,
        dropsCache: JD
      }
    }
    const xD = "Either your internet isn't working or this is a bug.";

    function dD(DD, JD) {
      const FD = pD(DD);
      return null !== FD.name && "" === kD.d[FD.name].text && null !== JD ? JD : FD.reason
    }
    const uD = "You were removed from the game.";

    function pD(DD) {
      var JD;
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const UD = null !== (JD = Object.keys(kD.d).find((JD => kD.d[JD].code === DD))) && void 0 !== JD ? JD : null;
      if (null === UD) return {
        code: DD,
        name: UD,
        reason: null !== FD && void 0 !== FD ? FD : `${xD}\nCode: ${DD}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: dD,
        canReconnect: pD = !1
      } = kD.d[UD], zD = DD === kD.d.outdatedVersion.code || DD === kD.d.loadRecaptchaError.code;
      return {
        code: DD,
        name: UD,
        reason: "" !== dD ? dD : null !== FD && void 0 !== FD ? FD : DD === kD.d.gameOrPluginKick.code ? uD : `Code: ${DD}`,
        canReconnect: pD,
        automaticallyReconnect: (0, sD.s)(DD),
        requiresRefresh: zD
      }
    }
  },
  41507: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD,
      f: () => zD,
      g: () => xD,
      j: () => sD,
      n: () => dD,
      r: () => pD
    });
    class kD extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sD(DD) {
      return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
    }
    const UD = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function xD(DD) {
      var JD;
      return DD instanceof WebAssembly.RuntimeError || DD instanceof kD || sD(DD) && UD.test(null !== (JD = DD.stack) && void 0 !== JD ? JD : "")
    }

    function dD(DD, JD) {
      if (xD(DD)) throw DD;
      console.error(JD, DD)
    }

    function uD(DD, JD, FD, sD, UD) {
      if (JD % sD !== 0 || JD + FD > DD.byteLength) throw new kD(`${UD}: ${FD} bytes at ${JD}, ${sD}-aligned, outside ${DD.byteLength} bytes of memory`)
    }

    function pD(DD, JD, FD, kD, sD) {
      return 0 === FD ? null : (uD(JD, FD, kD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, sD), new DD(JD, FD, kD))
    }

    function zD(DD, JD, FD, kD, sD) {
      return 0 === JD ? null : (uD(DD, JD, FD, kD, sD), new DataView(DD, JD, FD))
    }
  },
  41610: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD
    });
    const kD = {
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
  41490: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => yD,
      c: () => hD,
      e: () => tD,
      f: () => jD
    });
    const kD = 2e3,
      sD = "unavailable";
    let UD = () => Promise.resolve().then((() => FD(2531))),
      xD = null,
      dD = null,
      uD = pD();

    function pD() {
      let DD = () => {};
      return {
        promise: new Promise((JD => {
          DD = () => {
            JD(null)
          }
        })),
        resolve: DD
      }
    }

    function zD() {
      if (null === xD) {
        const DD = UD();
        xD = DD, DD.then((JD => {
          xD === DD && (dD = JD)
        }), (() => {
          xD === DD && (xD = null)
        }))
      }
      return xD
    }

    function jD() {
      zD().catch((() => {}))
    }

    function tD() {
      uD.resolve()
    }

    function eD(DD, JD, FD, kD) {
      if (null === DD) return {
        errorKind: JD,
        fingerprint: sD,
        dedupe: `${JD}|${kD}`
      };
      const {
        fingerprint: UD
      } = DD.clientErrorKey(JD, FD, kD);
      return {
        errorKind: JD,
        fingerprint: UD,
        dedupe: UD
      }
    }

    function yD(DD, JD, FD, kD) {
      return null === dD ? kD ? (jD(), eD(null, DD, JD, FD)) : null : eD(dD, DD, JD, FD)
    }
    async function hD(DD, JD, FD) {
      let sD;
      const UD = new Promise((DD => {
        sD = setTimeout((() => {
          DD(null)
        }), kD)
      }));
      try {
        return eD(await Promise.race([zD(), UD, uD.promise]), DD, JD, FD)
      } catch {
        return eD(null, DD, JD, FD)
      } finally {
        clearTimeout(sD)
      }
    }
  },
  41482: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      BUILT_IN_ANIMATIONS_SITE: () => FJ,
      CAMERA_DIRECTOR_SITE: () => uJ,
      CORE_ERRORS_SITE: () => PD,
      EVENT_OVERFLOW_SITE: () => JJ,
      FIRST_VIEW_SITE: () => UJ,
      GraphicsLostError: () => pF,
      JOIN_SITE: () => OD,
      LEAVE_SITE: () => QD,
      MAIN_THREAD_SITE: () => xJ,
      MODEL_FEED_SITE: () => XD,
      MODEL_POOL_SITE: () => wD,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => tJ,
      NON_FATAL_REPORTS_PER_SESSION: () => KJ,
      PIXEL_N_CHANGE_MEASUREMENT: () => QF,
      PREVIEW_ANIMATIONS_SITE: () => DJ,
      QUALITY_STEPS_SITE: () => pJ,
      RENDER_RELOAD_SITE: () => AD,
      REQUEST_DEVICE_SITE: () => dJ,
      TEXTURE_NAMES_SITE: () => WD,
      TEXTURE_PACK_FEED_SITE: () => kJ,
      TEXTURE_PACK_SWAP_SITE: () => sJ,
      TurnstilePageError: () => fF,
      WASM_LOAD_SITE: () => lD,
      countRenderLost: () => uk,
      crashError: () => RJ,
      crashReportsSettled: () => wJ,
      deviceLossFields: () => FF,
      deviceLossWords: () => sk,
      flushCrashReports: () => QJ,
      joinFailureCode: () => nF,
      loadRecoveryCode: () => yF,
      lokiTransport: () => hJ,
      modelFailureCode: () => bF,
      readTrap: () => UF,
      renderLoss: () => dk,
      renderReloadMessage: () => Uk,
      reportBootUnshown: () => lF,
      reportCameraDirectorFault: () => AF,
      reportCoreErrors: () => DF,
      reportCrash: () => HJ,
      reportDataLoadFailure: () => yk,
      reportDisconnect: () => ZF,
      reportDroppedRequiredLimits: () => rF,
      reportEventOverflow: () => MF,
      reportFirstViewNoTerrain: () => vF,
      reportFirstViewUnshown: () => PF,
      reportGlOpenReload: () => GF,
      reportLightFault: () => RF,
      reportLoadRecovery: () => hF,
      reportLoadReload: () => LF,
      reportMainStall: () => OF,
      reportMemoryShed: () => oF,
      reportModelFailure: () => TF,
      reportModelPoolFailure: () => iF,
      reportModelsModuleRetry: () => mF,
      reportNoBackendRetry: () => tF,
      reportPageJoinFailure: () => IF,
      reportPixelNChange: () => XF,
      reportReconnectGaveUp: () => VF,
      reportRenderRecovery: () => PJ,
      reportRenderReload: () => jk,
      reportReplayFault: () => WF,
      reportStaleBuildReload: () => rk,
      reportStoppedCore: () => dF,
      reportTerrainTextureFailure: () => tk,
      reportTexturePackFeedLoadFailure: () => EF,
      reportTexturePackKeptOut: () => YF,
      reportUnstreamedCoreLoad: () => SF,
      reportUnusedSeat: () => CF,
      reportWorkerLost: () => NF,
      reportWorkerStartTimeout: () => wF,
      reportWorldgenGaveUp: () => HF,
      reportWorldgenLoadFailure: () => KF,
      reportWorldgenWorkerLost: () => aF,
      resetCrashReports: () => WJ,
      setCrashAdPreload: () => cJ,
      setCrashBackend: () => IJ,
      setCrashCoreRecycles: () => CJ,
      setCrashScreen: () => SJ,
      setCrashTransport: () => BJ,
      showCrash: () => xF,
      showJoinFailure: () => qF,
      showUnsupported: () => zF,
      unknownSkyWords: () => AJ,
      unsupportedCrashScreen: () => jF,
      warmCrashCounts: () => gJ
    });
    var kD = FD(734),
      sD = FD(123),
      UD = FD(856),
      xD = FD(1725),
      dD = FD(1585),
      uD = FD(2543),
      pD = FD(905),
      zD = FD(6702),
      jD = FD(2537),
      tD = FD(6474),
      eD = FD(41490),
      yD = FD(7543),
      hD = FD(41492),
      rD = FD(38170),
      GD = FD(3352),
      BD = FD(38162),
      LD = FD(6632),
      SD = FD(791),
      fD = FD(786),
      nD = FD(3356),
      qD = FD(9311),
      ID = FD(1104),
      cD = FD(41505),
      CD = FD(41529),
      ZD = FD(41544),
      VD = FD(41551),
      bD = FD(41555),
      TD = FD(41557),
      iD = FD(41463),
      mD = FD(3289),
      KD = FD(3297),
      ED = FD(41581),
      YD = FD(41537),
      MD = FD(41602),
      ND = FD(41618),
      aD = FD(5986),
      RD = FD(41625),
      HD = FD(41410),
      oD = FD(41158),
      gD = FD(41630);
    const vD = "[bloxd-wasm-client]",
      PD = "coreErrors",
      lD = "wasmLoad",
      OD = "join",
      QD = "leave",
      XD = "modelFeed",
      wD = "modelWorkerPool",
      WD = "textureNames",
      AD = "renderReload",
      DJ = "previewAnimations",
      JJ = "eventOverflow",
      FJ = "builtInAnimations",
      kJ = "texturePackFeed",
      sJ = "texturePackSwap",
      UJ = "firstView",
      xJ = "mainThread",
      dJ = "requestDevice",
      uJ = "cameraDirector",
      pJ = "qualitySteps",
      zJ = 300,
      jJ = 64,
      tJ = 8;
    let eJ = 0;
    const yJ = new Set,
      hJ = (DD, JD) => {
        const FD = ZJ[DD.kind],
          kD = {
            backend: fJ,
            adPreload: nJ,
            coreRecycles: qJ
          };
        if (null === FD) return void rJ(DD, JD, kD, null);
        const sD = (0, eD.b)(FD, DD.message, DD.code, DD.fatal);
        null === sD ? OJ("Loki", (async () => {
          rJ(DD, JD, kD, await (0, eD.c)(FD, DD.message, DD.code))
        })) : rJ(DD, JD, kD, sD)
      };

    function rJ(DD, JD, FD, kD) {
      let {
        backend: sD,
        adPreload: UD,
        coreRecycles: xD
      } = FD;
      const {
        kind: uD,
        code: pD,
        site: zD,
        fatal: tD,
        details: eD
      } = DD;
      if (!tD)
        if (null === kD || (0, jD.c)(kD.errorKind) || yJ.has(kD.dedupe)) {
          if (eJ >= tJ) return;
          eJ++
        } else yJ.add(kD.dedupe);
      const yD = {
        ...eD,
        kind: uD,
        code: pD,
        site: zD,
        fatal: String(tD),
        backend: sD
      };
      UD && (yD.adPreload = "true"), xD > 0 && (yD.coreRecycles = String(xD)), null !== kD && (yD.errorKind = kD.errorKind, yD.fingerprint = kD.fingerprint), JD instanceof Error && "string" === typeof JD.stack && (yD.causeStack = JD.stack.slice(0, 2e3)), (0, dD.zB)(RJ(DD, JD), yD)
    }
    let GJ = hJ;

    function BJ(DD) {
      const JD = GJ;
      return GJ = DD, JD
    }
    let LJ = () => {};

    function SJ(DD) {
      const JD = LJ;
      return LJ = DD, JD
    }
    let fJ = "unpicked",
      nJ = !1,
      qJ = 0;

    function IJ(DD) {
      fJ = DD
    }

    function cJ(DD) {
      nJ = DD
    }

    function CJ(DD) {
      qJ = DD
    }
    const ZJ = {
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
      VJ = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      bJ = new Set(["unstreamedLoad"]),
      TJ = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function iJ(DD) {
      return TJ.has(DD) || bJ.has(DD)
    }
    let mJ = !1;
    const KJ = 20,
      EJ = new Map;
    let YJ = 0,
      MJ = 0;
    const NJ = new Set,
      aJ = new Set;

    function RJ(DD, JD) {
      const FD = Object.assign(new Error(`${DD.code}: ${DD.message}`), {
        name: "WasmClientCrash",
        cause: null !== JD && void 0 !== JD ? JD : void 0
      });
      return JD instanceof Error && JD.stack && (FD.stack = JD.stack), FD
    }

    function HJ(DD) {
      var JD, kD;
      const {
        kind: sD,
        code: UD,
        site: xD,
        fatal: dD,
        message: pD,
        error: zD
      } = DD, jD = !1 !== DD.toTransport && !bJ.has(sD), tD = !dD && jD && !TJ.has(sD), eD = {
        kind: sD,
        code: UD,
        site: xD,
        fatal: dD,
        message: pD,
        details: null !== (JD = DD.details) && void 0 !== JD ? JD : {}
      }, yD = `${UD}@${xD}${void 0===DD.instance?"":`#${DD.instance}`}${dD?"!":""}`, hD = (null !== (kD = EJ.get(yD)) && void 0 !== kD ? kD : 0) + 1;
      if (EJ.set(yD, hD), 1 === hD && (iJ(sD) || lJ((() => {
          const JD = DD.countAs;
          void 0 === JD || NJ.has(JD.errorKind) ? (0, uD.e)(sD, UD, pD) : (0, uD.d)(JD.errorKind, JD.code, `${JD.error.name}: ${JD.error.message}`)
        }))), void 0 !== DD.countAs && 1 === hD && vJ(DD.countAs), hD > 1 ? 0 === (hD & hD - 1) && lJ((() => {
          console.warn(`${vD} ${UD} at ${xD} reported ${hD} times`)
        })) : tD && YJ >= KJ ? lJ((() => {
          console.warn(`${vD} ${sD} ${UD} at ${xD}: ${pD} (not sent: the session's ${KJ} went)`, eD.details, null !== zD && void 0 !== zD ? zD : "")
        })) : (tD && YJ++, function(DD, JD, kD, sD) {
          var UD, xD;
          const {
            kind: dD,
            code: pD,
            site: zD,
            fatal: jD,
            message: tD,
            details: eD
          } = DD;
          lJ((() => {
            (jD ? console.error : console.warn)(`${vD} ${dD} ${pD} at ${zD}: ${tD}`, eD, null !== JD && void 0 !== JD ? JD : "")
          }));
          const yD = VJ[dD],
            hD = null !== (UD = null !== (xD = ZJ[dD]) && void 0 !== xD ? xD : yD) && void 0 !== UD ? UD : null;
          sD || null === hD || oJ((async () => {
            const {
              reportCappedWasmFailure: JD,
              reportUncappedWasmFailure: kD,
              reportWasmFailure: sD
            } = await FD.e(278).then((() => FD(38157))), UD = TJ.has(dD) ? kD : void 0 === yD ? sD : JD, xD = function(DD) {
              let {
                kind: JD,
                site: FD,
                fatal: kD,
                details: sD
              } = DD;
              if ("crash" !== JD) return;
              return {
                ...sD,
                site: FD,
                fatal: String(kD)
              }
            }(DD), zD = () => {
              void 0 === xD ? UD(hD, tD, pD) : UD(hD, tD, pD, xD)
            };
            iJ(dD) ? (0, uD.b)(zD) : zD()
          }));
          kD && lJ((() => {
            GJ(DD, JD)
          }))
        }(eD, zD, jD, void 0 !== DD.countAs)), dD) {
        var rD;
        const JD = null !== (rD = DD.screen) && void 0 !== rD ? rD : {
          text: (0, ND.g)(eD, !0),
          reload: !0,
          stillBlocked: null
        };
        lJ((() => {
          LJ(JD)
        }))
      }
      return eD
    }

    function oJ(DD) {
      OJ("counts", (async () => {
        const {
          peekVisitSessionId: JD
        } = await Promise.resolve().then((() => FD(1186)));
        null !== JD() && (await DD(), mJ = !0)
      }))
    }

    function gJ() {
      Promise.all([Promise.resolve().then((() => FD(1186))), FD.e(278).then((() => FD(38157)))]).catch((DD => {
        console.warn(`${vD} the counts' modules didn't load ahead`, DD)
      }))
    }

    function vJ(DD) {
      NJ.has(DD.errorKind) || (NJ.add(DD.errorKind), oJ((async () => {
        const {
          reportClientError: JD
        } = await Promise.resolve().then((() => FD(2522)));
        JD(DD.errorKind, DD.error, DD.code, !0, void 0, DD.fields)
      })))
    }

    function PJ(DD, JD) {
      OJ("render_lost", (async () => {
        const [{
          reportClientError: kD
        }, {
          CAPPED_COUNTS_VISIT_CAP: sD
        }] = await Promise.all([Promise.resolve().then((() => FD(2522))), FD.e(278).then((() => FD(38157)))]);
        kD("render_lost", JD, DD, !0, sD)
      }))
    }

    function lJ(DD) {
      try {
        DD()
      } catch (JD) {
        try {
          console.warn(`${vD} could not send a report`, JD)
        } catch {}
      }
    }

    function OJ(DD, JD) {
      try {
        const FD = JD().catch((JD => {
          console.warn(`${vD} could not send the report to ${DD}`, JD)
        })).finally((() => {
          aJ.delete(FD)
        }));
        aJ.add(FD)
      } catch (FD) {
        console.warn(`${vD} could not send the report to ${DD}`, FD)
      }
    }
    async function QJ(DD) {
      let JD;
      (0, eD.e)();
      const FD = new Promise((FD => {
        JD = setTimeout(FD, DD)
      }));
      await Promise.race([XJ(), FD]), clearTimeout(JD)
    }
    async function XJ() {
      if (await Promise.allSettled([...aJ]), mJ) try {
        const {
          flushClientAnalyticsEvents: DD
        } = await Promise.resolve().then((() => FD(1921)));
        await DD()
      } catch (DD) {
        console.warn(`${vD} could not send the counts`, DD)
      }
    }
    async function wJ() {
      for (; aJ.size > 0;) await Promise.allSettled([...aJ])
    }

    function WJ() {
      EJ.clear(), YJ = 0, mJ = !1, eJ = 0, yJ.clear(), MJ = 0, NJ.clear(), (0, hD.Q)()
    }

    function AJ(DD) {
      const JD = "object" === typeof DD && null !== DD ? DD.type : DD;
      return "string" !== typeof JD ? "sky not named" : `sky ${JSON.stringify(Array.from(JD).slice(0,jJ).join(""))}`
    }

    function DF(DD, JD, FD, kD, sD) {
      MJ += JD;
      for (const {
          code: uD,
          detail: pD
        }
        of DD) {
        var UD, xD, dD;
        const DD = (0, yD.fe)(uD),
          JD = (0, hD.r)(uD, pD),
          jD = JD || (0, hD.m)(uD, pD),
          tD = (0, hD.D)(uD, pD),
          eD = JD ? "CORE-RenderPreviewLinkPending" : jD ? "CORE-RenderLinkPending" : null !== tD ? (0, hD.z)(tD) : `CORE-${DD}`,
          GD = (0, hD.f)(uD, pD),
          BD = null === kD || void 0 === kD ? void 0 : kD(uD, pD),
          LD = void 0 !== (null === GD || void 0 === GD ? void 0 : GD.gpuDetails),
          SD = LD ? null === (UD = (0, fD.B)()) || void 0 === UD ? void 0 : UD.renderer : void 0,
          nD = LD ? ` ${(0,hD.G)()}` : "",
          qD = Array.from([SD && `gpu ${(0,rD.d)(SD)}`, BD].filter(Boolean).join("; ")).slice(0, zJ).join(""),
          ID = `core error ${DD}${null!==(xD=null===GD||void 0===GD?void 0:GD.words)&&void 0!==xD?xD:""}${nD}${qD?`: ${qD}`:""}`,
          cD = {
            errorCode: String(uD),
            detail: String(pD),
            droppedBefore: String(MJ),
            wasmBuild: FD.wasm,
            clientVersion: FD.client,
            ...null === GD || void 0 === GD ? void 0 : GD.gpuDetails,
            ...FF(uD, pD)
          };
        if ((0, hD.v)(uD, pD) && (0, zD.h)(), (0, hD.s)(uD, pD)) {
          const DD = (0, hD.U)(uD, pD, hD.b);
          null !== DD && (0, zD.d)(DD);
          const JD = (0, hD.U)(uD, pD, hD.d);
          null !== JD && (0, zD.e)(JD), lJ((() => {
            console.info(`${vD} coreError ${eD}: ${ID} (not sent: a session's underwater twins note, no failure)`, cD)
          }))
        } else null !== GD && (0, hD.O)(GD) ? lJ((() => {
          console.warn(`${vD} coreError ${eD}: ${ID} (not sent: the session's render warnings of its kind went)`, cD)
        })) : JF(uD) ? lJ((() => {
          console.warn(`${vD} coreError ${eD}: ${ID} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, cD)
        })) : HJ({
          kind: jD || "recovered" === tD ? "recovered" : sF(uD, pD),
          code: eD,
          site: PD,
          fatal: !1,
          message: ID,
          details: cD,
          instance: null !== (dD = null === GD || void 0 === GD ? void 0 : GD.instance) && void 0 !== dD ? dD : kF(uD, pD, sD)
        })
      }
    }

    function JF(DD) {
      if (DD !== yD.N.AudioUnknownSound && DD !== yD.N.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: JD,
        lobbyName: FD
      } = (0, xD.d)();
      return null !== JD && (!!(0, kD.n)(JD) || DD === yD.N.AudioUnknownSound && (0, sD.i)(JD, FD))
    }

    function FF(DD, JD) {
      if (DD !== yD.N.RenderDeviceLost) return;
      const FD = JD >>> yD.U.LINKS_IN_FLIGHT_SHIFT & yD.U.LINKS_IN_FLIGHT_MAX,
        kD = JD >>> yD.U.OLDEST_LINK_SHIFT & yD.U.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(FD),
        oldestLinkMs: String(kD * yD.U.OLDEST_LINK_UNIT_MS)
      }
    }

    function kF(DD, JD, FD) {
      if (DD === yD.N.RenderDeviceLost) return null !== FD && void 0 !== FD ? FD : 0 !== (JD & yD.U.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function sF(DD, JD) {
      return DD === yD.N.JobsHeapGaveUp ? "meshHeap" : (0, hD.q)(DD, JD) ? "linksReadAfterView" : (0, hD.j)(DD, JD) ? "linkCensus" : "coreError"
    }

    function UF(DD) {
      return (0, RD.k)(DD instanceof HD.c ? DD.trap : DD, mD.A, mD.X)
    }

    function xF(DD, JD, FD) {
      return uF(DD, JD, FD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function dF(DD, JD, FD) {
      return uF(DD, JD, FD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function uF(DD, JD, FD, kD, sD) {
      let {
        memoryDetails: UD = {},
        memoryStep: xD
      } = kD;
      const {
        code: dD,
        details: uD,
        message: pD
      } = (0, cD.Q)(DD, JD), zD = [];
      Object.assign(uD, (0, oD.c)(DD.error)), null !== FD && (uD.trapKind = FD.kind, null !== FD.panic && (uD.panic = (0, RD.h)(FD.panic)), FD.refusedBytes > 0 && (uD.refusedAllocation = String(FD.refusedBytes)), zD.push((0, RD.o)(FD.kind, FD.refusedBytes))), void 0 !== xD && zD.push(`memory=${xD}`);
      const jD = DD.error instanceof pF;
      return HJ({
        kind: "crash",
        code: dD,
        site: DD.site,
        fatal: sD,
        message: [...zD, pD].join("; "),
        details: {
          ...uD,
          ...UD,
          ...void 0 === xD ? {} : {
            memoryStep: xD
          }
        },
        error: DD.error,
        screen: jD ? jF("graphicsLost") : void 0
      })
    }
    class pF extends Error {}

    function zF(DD, JD, FD) {
      return HJ({
        kind: "unsupported",
        code: JD,
        site: lD,
        fatal: !0,
        message: FD,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: DD,
          status: JD
        },
        screen: jF(DD)
      })
    }

    function jF(DD) {
      const JD = (0, UD.B)(SD.siteUsed),
        FD = (0, ND.t)(DD, JD),
        kD = "noContext" === DD || "graphicsLost" === DD ? (0, ND.n)(DD, JD) : null;
      return {
        text: FD,
        reload: "general:tryAgain" === FD.confirm,
        stillBlocked: kD
      }
    }

    function tF(DD, JD, FD) {
      return HJ({
        kind: "recovered",
        code: "reprobed" === DD ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: lD,
        fatal: !1,
        message: FD,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: JD,
          step: DD
        }
      })
    }
    const eF = 9;

    function yF(DD) {
      const JD = "recovered" === DD.outcome ? "recovered" : "gave_up",
        FD = "load" === DD.step ? `wasm_load_${JD}${DD.oom?"_oom":""}` : `no_context_${JD}`;
      return "recovered" === DD.outcome ? `${FD}_t${Math.min(DD.tries,eF)}` : "load" === DD.step ? `${FD}_${DD.stage}` : FD
    }

    function hF(DD) {
      const {
        step: JD,
        outcome: FD,
        tries: kD,
        detail: sD,
        details: UD = {}
      } = DD, xD = "load" === DD.step ? {
        stage: DD.stage,
        ...DD.oom ? {
          oom: "true"
        } : {}
      } : {};
      return HJ({
        kind: "recovered",
        code: yF(DD),
        site: lD,
        fatal: !1,
        message: sD,
        details: {
          ...UD,
          step: JD,
          outcome: FD,
          tries: String(kD),
          ...xD
        }
      })
    }

    function rF(DD) {
      return HJ({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: dJ,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: DD.join(",")
        }
      })
    }

    function GF(DD) {
      return HJ({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: lD,
        fatal: !1,
        message: DD
      })
    }
    const BF = "reload=wasm";

    function LF(DD, JD, FD) {
      return HJ({
        kind: "unsupported",
        code: JD,
        site: lD,
        fatal: !1,
        message: [BF, FD].join("; "),
        details: {
          cause: DD,
          status: JD,
          fallback: "wasmReload"
        }
      })
    }

    function SF() {
      const {
        code: DD,
        message: JD
      } = aD.b;
      return HJ({
        kind: "unstreamedLoad",
        code: DD,
        site: lD,
        fatal: !1,
        message: JD
      })
    }
    class fF extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function nF(DD) {
      return DD instanceof bD.m ? 0 === DD.code ? "JOIN-matchmake" : `JOIN-${DD.code}` : DD instanceof bD.b ? 0 === DD.code ? `JOIN-${DD.stage}` : `JOIN-${DD.stage}-${DD.code}` : DD instanceof VD.b ? "JOIN-gameCode" : DD instanceof fF ? "JOIN-turnstilePage" : DD instanceof bD.y ? "JOIN-trafficCheck" : DD instanceof qD.g ? "JOIN-timeout" : "JOIN-network"
    }

    function qF(DD, JD) {
      const FD = (0, oD.i)(DD),
        kD = {
          wasmBuild: JD.wasm,
          clientVersion: JD.client
        },
        sD = DD instanceof fF ? {
          text: (0, ND.q)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        UD = (0, TD.c)(DD),
        xD = "expected" !== UD;
      return HJ({
        kind: "join",
        code: nF(DD),
        site: OD,
        fatal: !0,
        message: FD,
        details: kD,
        error: DD,
        screen: sD,
        toTransport: xD,
        instance: UD
      })
    }

    function IF(DD, JD, FD) {
      var kD;
      const sD = (0, TD.c)(DD),
        UD = {
          cause: (DD instanceof bD.b || DD instanceof bD.m) && null !== (kD = DD.serverText) && void 0 !== kD ? kD : "",
          sinceJoinStart: (0, nD.e)(FD.sinceJoinStartMs),
          game: FD.game,
          ...(0, nD.j)(),
          wasmBuild: JD.wasm,
          clientVersion: JD.client
        };
      return HJ({
        kind: "pageJoin",
        code: nF(DD),
        site: OD,
        fatal: !1,
        message: (0, oD.i)(DD),
        details: UD,
        error: DD,
        toTransport: "unrecognised" === sD,
        instance: sD
      })
    }
    const cF = {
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

    function CF(DD, JD) {
      let {
        unused: FD,
        answered: kD,
        pE: sD
      } = DD;
      const {
        code: UD,
        message: xD
      } = cF[FD], dD = {
        unused: FD,
        answered: String(kD),
        pE: String(sD),
        wasmBuild: JD.wasm,
        clientVersion: JD.client
      };
      return HJ({
        kind: "seat",
        code: UD,
        site: OD,
        fatal: !1,
        message: xD,
        details: dD
      })
    }

    function ZF(DD, JD, FD) {
      var kD;
      let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (kD = DD.name) && void 0 !== kD ? kD : String(DD.code);
      const UD = {
          closeCode: String(DD.code),
          recognised: String(null !== DD.name),
          closeReason: FD.closeReason,
          sinceJoined: (0, nD.e)(FD.sinceJoinedMs),
          game: FD.game,
          ...(0, nD.j)(),
          wasmBuild: JD.wasm,
          clientVersion: JD.client
        },
        xD = null === DD.name && !(0, nD.g)(DD.code);
      return HJ({
        kind: "disconnect",
        code: sD,
        site: QD,
        fatal: !1,
        message: "Left room",
        details: UD,
        toTransport: xD
      })
    }

    function VF(DD, JD) {
      const FD = {
        ...(0, GD.y)(DD),
        wasmBuild: JD.wasm,
        clientVersion: JD.client
      };
      return HJ({
        kind: "disconnect",
        code: `reconnect-${(0,GD.w)(DD)}`,
        site: OD,
        fatal: !1,
        message: "Reconnect failed",
        details: FD
      })
    }

    function bF(DD) {
      return DD.error instanceof KD.d ? `MODEL-${DD.error.status}` : DD.error instanceof ED.i ? "MODEL-ring" : "MODEL-network"
    }

    function TF(DD, JD) {
      const FD = bF(DD),
        kD = `model file ${DD.file} ${DD.startup?"(startup) ":""}could not load`,
        sD = {
          file: String(DD.file),
          url: DD.url,
          wasmBuild: JD.wasm,
          clientVersion: JD.client
        };
      return HJ({
        kind: DD.startup ? "model" : "modelLate",
        code: FD,
        site: XD,
        fatal: DD.startup,
        message: kD,
        details: sD,
        error: DD.error
      })
    }

    function iF(DD, JD) {
      const FD = {
        wasmBuild: JD.wasm,
        clientVersion: JD.client
      };
      return HJ({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: wD,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: FD,
        error: DD
      })
    }

    function mF(DD, JD, FD) {
      const kD = {
        delayMs: String(JD),
        wasmBuild: FD.wasm,
        clientVersion: FD.client
      };
      DD instanceof KD.d && (kD.status = String(DD.status));
      return HJ({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: wD,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: kD,
        error: DD
      })
    }

    function KF(DD, JD) {
      const FD = {
        wasmBuild: JD.wasm,
        clientVersion: JD.client
      };
      return HJ({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: cD.N,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: FD,
        error: DD
      })
    }

    function EF(DD, JD) {
      const FD = {
        wasmBuild: JD.wasm,
        clientVersion: JD.client
      };
      return HJ({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: kJ,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: FD,
        error: DD
      })
    }

    function YF(DD, JD, FD, kD) {
      const sD = {
        wasmBuild: kD.wasm,
        clientVersion: kD.client
      };
      return HJ({
        kind: "texturePackKeptOut",
        code: (0, tD.e)("wasm", DD, JD),
        site: sJ,
        fatal: !1,
        message: JD.detail,
        details: sD,
        error: FD
      })
    }

    function MF(DD, JD) {
      const {
        frames: FD,
        acks: kD,
        mask: sD,
        outcome: UD
      } = DD, xD = {
        frames: String(FD),
        acks: String(kD),
        mask: String(sD),
        outcome: null !== UD && void 0 !== UD ? UD : "resynced",
        wasmBuild: JD.wasm,
        clientVersion: JD.client
      };
      return HJ({
        kind: "recovered",
        code: "rejoined" === UD ? "CORE-eventOverflowRejoin" : "failed" === UD ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: JJ,
        fatal: !1,
        message: `the event buffer refused records in ${FD} frames`,
        details: xD
      })
    }

    function NF(DD, JD, FD) {
      return HJ({
        kind: "recovered",
        code: "CORE-workerLost",
        site: DD,
        fatal: !1,
        message: `a ${DD} worker was lost`,
        details: {
          reason: JD,
          wasmBuild: FD.wasm,
          clientVersion: FD.client
        }
      })
    }

    function aF(DD, JD, FD, kD) {
      const sD = {
          reason: DD,
          pageBuild: kD.build,
          pageAgeMin: String(Math.floor(kD.ageMs / 6e4)),
          wasmBuild: FD.wasm,
          clientVersion: FD.client
        },
        UD = JD ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return HJ({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: cD.N,
        fatal: !1,
        message: UD,
        details: sD
      })
    }

    function RF(DD, JD, FD) {
      const kD = {
        wasmBuild: FD.wasm,
        clientVersion: FD.client
      };
      return HJ({
        kind: "recovered",
        code: DD,
        site: cD.w,
        fatal: !1,
        message: JD,
        details: kD
      })
    }

    function HF(DD, JD) {
      const FD = {
        lastReason: DD,
        wasmBuild: JD.wasm,
        clientVersion: JD.client
      };
      return HJ({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: cD.N,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: FD
      })
    }

    function oF(DD, JD, FD) {
      return HJ({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: cD.t,
        fatal: !1,
        message: `${(0,iD.w)(DD)}: the session shed load`,
        details: {
          cause: DD,
          ...JD,
          wasmBuild: FD.wasm,
          clientVersion: FD.client
        }
      })
    }

    function gF(DD, JD, FD, kD) {
      var sD, UD;
      return {
        game: DD,
        cause: JD,
        census: null === FD ? "none" : JSON.stringify(FD),
        gpu: null !== (sD = null === (UD = (0, fD.B)()) || void 0 === UD ? void 0 : UD.renderer) && void 0 !== sD ? sD : "",
        browser: (0, hD.G)(),
        wasmBuild: kD.wasm,
        clientVersion: kD.client
      }
    }

    function vF(DD, JD, FD, kD) {
      const sD = (0, hD.K)(),
        UD = {
          ...gF(DD, JD, FD, kD),
          renderWarned: String(sD)
        },
        xD = `first view drew no whole terrain in ${YD.d/1e3} s, ${JD}${sD?", render warned":""}`;
      return HJ({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: UJ,
        fatal: !1,
        message: xD,
        details: UD
      })
    }

    function PF(DD, JD, FD, kD, sD) {
      const UD = {
          ...gF(DD, FD.cause, kD, sD),
          waitedMs: String(Math.round(JD.waitedMs)),
          visibleMs: String(Math.round(JD.visibleMs)),
          drawnMs: String(Math.round(JD.drawnMs)),
          frames: String(JD.frames),
          renderPending: String(FD.renderPending),
          viewWait: null === FD.wait ? "none" : FD.wait.slice(0, 6).join(",")
        },
        xD = (0, CD.j)(JD, FD);
      return HJ({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: UJ,
        fatal: !1,
        message: xD,
        details: UD
      })
    }

    function lF(DD, JD, FD, kD) {
      var sD, UD;
      const xD = {
          game: DD,
          step: JD.step,
          end: JD.end,
          matchmaking: String(FD.matchmaking),
          pack: String(FD.pack),
          videoAd: FD.videoAd,
          stepVisibleMs: String(Math.round(JD.stepVisibleMs)),
          visibleMs: String(Math.round(JD.visibleMs)),
          stepWaitedMs: String(Math.round(JD.stepWaitedMs)),
          waitedMs: String(Math.round(JD.waitedMs)),
          hides: String(JD.hides),
          seenMs: String(Math.round(JD.seenMs)),
          rafs: String(JD.rafs),
          timers: String(JD.timers),
          timerGapMs: String(Math.round(JD.timerGapMs)),
          gpu: null !== (sD = null === (UD = (0, fD.B)()) || void 0 === UD ? void 0 : UD.renderer) && void 0 !== sD ? sD : "",
          browser: (0, hD.G)(),
          wasmBuild: kD.wasm,
          clientVersion: kD.client
        },
        dD = (0, ZD.h)(JD, FD);
      return HJ({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: UJ,
        fatal: !1,
        message: dD,
        details: xD
      })
    }

    function OF(DD, JD, FD, kD, sD) {
      const UD = (0, BD.d)(),
        xD = (0, BD.b)(DD, JD, FD, kD, UD),
        dD = {
          gpuModel: UD,
          wasmBuild: sD.wasm,
          clientVersion: sD.client
        };
      return HJ({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: xJ,
        fatal: !1,
        message: xD,
        details: dD
      })
    }
    const QF = "pixel_n_change";

    function XF(DD, JD, FD, kD) {
      const sD = "CORE-pixelNChange";
      (0, dD.logClientMeasurement)(QF, kD, {
        ...FD,
        code: sD,
        message: JD
      });
      const UD = {
        ...FD,
        ...Object.fromEntries(Object.entries(kD).map((DD => {
          let [JD, FD] = DD;
          return [JD, String(FD)]
        })))
      };
      return HJ({
        kind: "pixelNChange",
        code: sD,
        site: pJ,
        fatal: !1,
        message: JD,
        details: UD,
        instance: DD,
        toTransport: !1
      })
    }

    function wF(DD, JD, FD) {
      return HJ({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: DD,
        fatal: !1,
        message: `a ${DD} worker did not start`,
        details: {
          waitedMs: String(Math.round(JD)),
          wasmBuild: FD.wasm,
          clientVersion: FD.client
        }
      })
    }

    function WF(DD, JD, FD) {
      return HJ({
        kind: "recovered",
        code: "CORE-replayFault",
        site: DD,
        fatal: !1,
        message: `the replay's ${DD} failed`,
        details: {
          wasmBuild: FD.wasm,
          clientVersion: FD.client
        },
        error: JD
      })
    }

    function AF(DD, JD) {
      const FD = {
          wasmBuild: JD.wasm,
          clientVersion: JD.client
        },
        kD = DD instanceof Error ? DD.message : String(DD);
      return HJ({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: uJ,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: FD,
        instance: kD,
        error: DD
      })
    }
    const Dk = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Jk(DD) {
      if (0 === DD) return "none";
      const JD = [60, 600, 3600].find((JD => DD < JD));
      return void 0 === JD ? "ge3600" : `lt${JD}`
    }

    function Fk(DD, JD) {
      return null === DD ? "unbound" : (0, LD.j)(JD - DD)
    }
    const kk = ["first", "second", "third"];

    function sk(DD, JD) {
      var FD;
      let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [sD > 0 ? `hidden restore ${null!==(FD=kk[sD-1])&&void 0!==FD?FD:(0,rD.d)(String(sD))}` : "", 0 !== (DD & yD.U.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (DD & yD.U.LINKS_RUNNING) ? "links running" : "", `frames ${(0,rD.d)(Jk(DD&yD.U.FRAMES))}`, `up ${(0,rD.d)(Fk(JD,kD))}`].filter(Boolean).join(", ")
    }

    function Uk(DD, JD, FD) {
      const kD = "lost" === JD && void 0 !== FD ? ` (${FD})` : "";
      return `the ${DD} ${Dk[JD]}${kD}`
    }
    const xk = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function dk(DD, JD, FD, kD) {
      var sD;
      let {
        restoreLost: UD = !1,
        adapterRemembered: xD = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, dD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const uD = null === FD || void 0 === FD ? void 0 : FD.message,
        pD = "pipeline_failed" === JD ? JD : FD instanceof ID.e ? "timeout" : (0, LD.t)("frames_refused" === JD, "string" === typeof uD ? uD : "", "destroyed" === zk(FD)),
        zD = null === kD.boundAtMs ? "unbound" : `up${(0,LD.f)(dD-kD.boundAtMs)}`,
        jD = null === kD.adapter ? "no adapter" : (0, LD.p)(kD.adapter),
        tD = `${!0===kD.indirectHangs?" ih":""}${!0===kD.restoresSkipped?" nr":""}${UD?" rl":""}${xD?" ar":""}`,
        eD = `${pD} ${(0,ID.g)()?"hidden":"visible"} ${zD}${tD} ${jD}`;
      if ("webgpu" !== DD || "lost" !== JD && "frames_refused" !== JD) return {
        detail: eD,
        count: void 0
      };
      return {
        detail: eD,
        count: {
          errorKind: "render_lost",
          error: new Error(eD),
          code: (0, LD.B)(pD, null !== (sD = kD.boundAtMs) && void 0 !== sD ? sD : dD, dD).code,
          fields: {
            renderBackend: gD.c.webgpu
          }
        }
      }
    }

    function uk(DD, JD, FD) {
      const {
        count: kD
      } = dk("webgpu", DD, JD, FD);
      void 0 !== kD && vJ(kD)
    }
    const pk = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function zk(DD) {
      var JD;
      return null !== (JD = DD instanceof Error ? DD.reason : void 0) && void 0 !== JD ? JD : ""
    }

    function jk(DD, JD, kD) {
      var sD, UD, xD, dD, uD;
      let {
        from: zD,
        cause: jD = "lost",
        restoreLost: tD = !1,
        adapterRemembered: eD = !1,
        error: yD,
        context: GD = xk,
        session: BD = pk,
        hiddenRestores: fD = 0
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, nD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: qD,
        count: ID
      } = dk(DD, jD, yD, GD, {
        restoreLost: tD,
        adapterRemembered: eD
      }, nD), cD = {
        reloadFrom: null !== zD && void 0 !== zD ? zD : "",
        losses: String(JD),
        cause: jD,
        detail: qD,
        vendor: null !== (sD = null === (UD = GD.adapter) || void 0 === UD ? void 0 : UD.vendor) && void 0 !== sD ? sD : "",
        architecture: null !== (xD = null === (dD = GD.adapter) || void 0 === dD ? void 0 : dD.architecture) && void 0 !== xD ? xD : "",
        indirectHangs: String(GD.indirectHangs),
        restoresSkipped: String(GD.restoresSkipped),
        restoreLost: String(tD),
        adapterRemembered: String(eD),
        lossReason: zk(yD),
        hiddenRestores: String(fD),
        samples: String(BD.samples),
        sunShadows: String(BD.sunShadows),
        renderDistance: String(BD.renderDistance),
        gpuFamily: null !== (uD = (0, pD.e)()) && void 0 !== uD ? uD : "",
        browser: (0, hD.G)(),
        siteUsed: SD.siteUsed,
        wasmBuild: kD.wasm,
        clientVersion: kD.client
      }, CD = "webgpu" !== DD && void 0 !== zD ? function(DD, JD, FD, kD) {
        return `: ${DD}, ${JD?"restore lost":"not restored"}, up ${(0,rD.d)(Fk(FD,kD))}`
      }(zD, tD, GD.boundAtMs, nD) : "", ZD = `${Uk(DD,jD)}${CD}`, VD = HJ({
        kind: "recovered",
        code: "CORE-renderLost",
        site: AD,
        fatal: !1,
        message: ZD,
        details: cD,
        error: yD,
        countAs: ID
      });
      return OJ("ga", (async () => {
        const {
          logError: JD
        } = await Promise.resolve().then((() => FD(5698))), kD = `${LD.b["webgpu"===DD?"WebGPU":"WebGL2"]}\n Error: ${qD}`;
        JD("warning", kD), JD("error", kD)
      })), VD
    }

    function tk(DD, JD) {
      var FD, kD;
      const sD = null === DD.name ? "TEXTURE-sources" : null === DD.url ? "TEXTURE-nourl" : DD.error instanceof MD.e ? `TEXTURE-${DD.error.status}` : "TEXTURE-network",
        UD = null === DD.name ? "terrain textures could not load" : `terrain texture ${DD.name} could not load`,
        xD = {
          texture: null !== (FD = DD.name) && void 0 !== FD ? FD : "",
          url: null !== (kD = DD.url) && void 0 !== kD ? kD : "",
          wasmBuild: JD.wasm,
          clientVersion: JD.client
        };
      return HJ({
        kind: "terrainTexture",
        code: sD,
        site: cD.L,
        fatal: !1,
        message: UD,
        details: xD,
        error: DD.error
      })
    }
    const ek = {
      previewAnimations: {
        site: DJ,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: FJ,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function yk(DD, JD, FD, kD) {
      const {
        site: sD,
        prefix: UD,
        name: xD
      } = ek[DD], {
        stage: dD,
        error: uD
      } = FD;
      return HJ({
        kind: DD,
        code: "decode" === dD ? null === uD ? `${UD}-decode` : `${UD}-trap` : uD instanceof KD.d ? `${UD}-${uD.status}` : `${UD}-network`,
        site: sD,
        fatal: !1,
        message: "decode" === dD ? `${xD} did not decode` : `${xD} could not load`,
        details: {
          url: JD,
          wasmBuild: kD.wasm,
          clientVersion: kD.client
        },
        error: uD
      })
    }
    const hk = "staleBuild";

    function rk(DD, JD, FD) {
      const kD = {
          failedSite: DD.site,
          url: DD.url,
          from: DD.from,
          sameBuild: String(DD.from === JD),
          reloadMs: String(Math.max(0, Date.now() - DD.at)),
          wasmBuild: FD.wasm,
          clientVersion: FD.client
        },
        sD = `reloaded into a newer build after ${DD.site} failed to load: ${DD.error}`;
      return HJ({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: hk,
        fatal: !1,
        message: sD,
        details: kD
      })
    }
  },
  41587: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => UD,
      i: () => xD
    });
    var kD = FD(41153);
    const sD = {
      horizontal: 2,
      vertical: 2
    };

    function UD(DD) {
      return DD()
    }

    function xD(DD, JD) {
      return null === JD ? DD : {
        horizontal: Math.min(DD.horizontal, JD.horizontal),
        vertical: Math.min(DD.vertical, JD.vertical)
      }
    }
    class dD {
      constructor(DD, JD, FD, kD) {
        let UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = DD, this.signals = JD, this.clock = FD, this.onCeiling = kD, this.log = UD, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = DD => this.pacing() || this.held ? new Promise(((JD, FD) => {
          this.queue.push((() => {
            let kD;
            try {
              kD = DD()
            } catch (sD) {
              kD = Promise.reject(sD)
            }
            return kD.then(JD, FD)
          })), this.pump()
        })) : DD(), this.ceiling = DD ? {
          ...sD
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const DD = this.reachableTarget();
        this.setCeiling(null !== DD && uD(sD, DD) ? null : {
          ...sD
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (DD ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(DD) {
        this.target = {
          ...DD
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
          generation: DD
        } = this;
        return JD => DD !== this.generation ? new Promise((() => {})) : this.pace(JD)
      }
      check() {
        if (null === this.joinedAt) return;
        const DD = this.clock.now(),
          JD = DD - this.joinedAt,
          FD = JD >= 36e4,
          kD = FD ? !this.gcHigh() : this.calm();
        JD >= 3e4 && this.signals.markBaseline(), DD - this.lastLogAt >= 3e4 && (this.lastLogAt = DD, this.logState(JD)), !this.loadsReleased && JD >= 18e4 && kD && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(JD/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: sD
        } = this, UD = this.reachableTarget(), xD = this.signals.sheds() > this.shedsAtJoin;
        if (xD && null !== sD && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(JD/1e3)} s after the join`)), null !== sD && null !== UD && !xD && kD && JD >= 9e4 && DD - this.lastStepAt >= 3e4) {
          var dD;
          const kD = function(DD, JD) {
            return DD.horizontal < JD.horizontal ? {
              horizontal: DD.horizontal + 1,
              vertical: DD.vertical
            } : DD.vertical < JD.vertical ? {
              horizontal: DD.horizontal,
              vertical: DD.vertical + 1
            } : null
          }(sD, UD);
          null === kD ? (this.lastStepAt = DD, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(JD/1e3)} s after the join`)) : (FD || (null !== (dD = this.signals.headroomBytes()) && void 0 !== dD ? dD : 1) > 0) && (this.lastStepAt = DD, this.rings++, this.setCeiling(uD(kD, UD) ? null : kD), this.log(`ring ${this.rings} up: render distance [${kD.horizontal}, ${kD.vertical}] of [${UD.horizontal}, ${UD.vertical}], ${Math.round(JD/1e3)} s after the join${FD?" (backstop)":""}`))
        }
        var pD;
        if (this.loadsReleased && (null === this.ceiling || xD)) return this.log(`done ${Math.round(JD/1e3)} s after the join: rings ${this.rings}`), null === (pD = this.stopCheck) || void 0 === pD || pD.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var DD;
        null === (DD = this.stopCheck) || void 0 === DD || DD.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(DD) {
        const JD = this.signals.gc(),
          FD = this.signals.headroomBytes(),
          sD = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(DD/1e3)} s: rings ${this.rings}, ceiling ${sD}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===JD?"-":JD.full30s}${!0===(null===JD||void 0===JD?void 0:JD.high)?" high":""}, headroom ` + (null === FD ? "-" : `${Math.round(FD/kD.f)} MiB`))
      }
      snapshot() {
        var DD, JD;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (DD = null === (JD = this.ceiling) || void 0 === JD ? void 0 : JD.horizontal) && void 0 !== DD ? DD : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const DD = this.signals.gc();
        return null === DD || DD.full30s <= 1 && !DD.high
      }
      gcHigh() {
        var DD;
        return !0 === (null === (DD = this.signals.gc()) || void 0 === DD ? void 0 : DD.high)
      }
      setCeiling(DD) {
        this.ceiling = DD, this.onCeiling(null === DD ? null : {
          ...DD
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var DD, JD, FD;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (DD = this.stopCheck) || void 0 === DD || DD.call(this), this.stopCheck = null, null !== this.ceiling && (JD = this.ceiling, FD = sD, JD.horizontal === FD.horizontal && JD.vertical === FD.vertical) || this.setCeiling({
          ...sD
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
        const DD = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!DD || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const DD = this.clock.now();
            if (this.pressureSince ??= DD, DD - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const DD = this.queue.shift();
          if (void 0 === DD) return;
          this.start(DD)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var DD;
        null === (DD = this.stopPump) || void 0 === DD || DD.call(this), this.stopPump = null
      }
      start(DD) {
        this.running++;
        const {
          generation: JD
        } = this;
        let FD = !1,
          kD = null;
        const sD = () => {
          var DD;
          FD || (FD = !0, null === (DD = kD) || void 0 === DD || DD(), JD === this.generation && (this.running--, this.pump()))
        };
        kD = this.clock.after(1e4, sD), DD().finally(sD)
      }
    }

    function uD(DD, JD) {
      return JD.horizontal <= DD.horizontal && JD.vertical <= DD.vertical
    }
  },
  41537: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      d: () => sD,
      h: () => xD,
      j: () => uD
    });
    var kD = FD(7546);
    const sD = 3e4,
      UD = 900;

    function xD(DD, JD) {
      const FD = null === DD ? 0 : JD - DD;
      return FD <= UD ? FD : 0
    }
    class dD {
      constructor(DD) {
        this.Bj = DD, this.waitedMs = 0, this.lastMs = null
      }
      frame(DD, JD) {
        return !!JD || (this.waitedMs += xD(this.lastMs, DD), this.lastMs = DD, !(this.waitedMs < sD) && (this.Bj(), !0))
      }
    }

    function uD(DD, JD) {
      return 0 === (DD & kD.bb.ChunkRequested) ? "no_chunk_request" : 0 === (DD & kD.bb.ChunkStored) ? "chunk_not_stored" : 0 === (DD & kD.bb.MeshLanded) ? "not_meshed" : null === JD ? "no_frame_drawn" : 0 === JD.terrainParts ? "no_terrain_parts" : JD.terrainCompiling > 0 ? "terrain_compiling" : JD.terrainOpaque + JD.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41529: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      h: () => xD,
      i: () => jD,
      j: () => zD,
      k: () => pD
    });
    var kD = FD(861),
      sD = FD(41537);
    const UD = ["view", "startup", "skipped"];

    function xD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
      return 0 === DD.clientWidth || 0 === DD.clientHeight || 0 === JD.width || 0 === JD.height
    }

    function dD(DD) {
      if (null === DD) return "none";
      const [JD, FD, kD, sD] = DD, UD = [
        ["link", JD],
        ["terrain", FD],
        ["held", kD],
        ["other", sD]
      ];
      let xD = "none",
        dD = 0;
      for (const [uD, pD] of UD) pD > dD && (xD = uD, dD = pD);
      return xD
    }
    class uD {
      constructor(DD) {
        this.gap = DD, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(DD, JD) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = DD, JD || this.pageShown(DD))
      }
      pageShown(DD) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = DD, this.gap.restart(DD))
      }
      animationFrame(DD, JD, FD) {
        !this.open || null === this.visibleFromMs || DD <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === JD ? this.gap.paced() : "skipped" === JD ? this.undrawn.skipped++ : "none" === JD && this.undrawn[FD ? "startup" : "view"]++)
      }
      frame(DD) {
        this.open && (this.drawnMs += (0, sD.h)(this.lastFrameMs, DD), this.lastFrameMs = DD, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(DD, JD) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === DD) return this.gap.stop(), null;
        const FD = null === this.visibleFromMs ? null : this.gap.words(!1, JD);
        return this.gap.stop(), {
          end: DD,
          waitedMs: Math.max(JD - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(JD - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: FD
        }
      }
    }

    function pD(DD) {
      return DD < 5e3 ? "brief" : DD < 15e3 ? "short" : DD < 6e4 ? "long" : "very_long"
    }

    function zD(DD, JD) {
      var FD, kD;
      const sD = [...null === DD.page ? [] : DD.page.split(" "), ...UD.filter((JD => DD.undrawn[JD] > 0)).map((DD => `undrawn:${DD}`)), ...JD.canvasEmpty ? ["canvas:empty"] : []];
      return jD([
        ["", `first view unshown, ${JD.cause}, ended ${DD.end}`],
        [", ", 0 === DD.visibleMs ? "visible none" : `visible ${pD(DD.visibleMs)}`],
        [", ", 0 === DD.frames ? "no frames" : `drew ${pD(DD.drawnMs)}`], ...sD.map(((DD, JD) => [0 === JD ? ", " : " ", DD])), [", ", `waited ${pD(DD.waitedMs)}`],
        [", ", JD.bound ? "bound" : "unbound"], ...JD.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", JD.startupLoaded ? "startup in" : "startup out"],
        [", ", JD.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${dD(JD.wait)}${(null!==(FD=null===(kD=JD.wait)||void 0===kD?void 0:kD[4])&&void 0!==FD?FD:0)>0?" gapped":""}`]
      ])
    }

    function jD(DD) {
      let JD = "";
      for (const [FD, sD] of DD) {
        const DD = JD + FD + sD;
        if (DD.length > kD.hb) break;
        JD = DD
      }
      return JD
    }
  },
  41551: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      d: () => GD,
      h: () => hD,
      i: () => rD,
      l: () => tD,
      o: () => eD,
      s: () => zD,
      t: () => jD,
      x: () => yD
    });
    class kD extends Error {
      constructor(DD) {
        super(`the join's code did not load: ${DD instanceof Error?DD.message:String(DD)}`, {
          cause: DD
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === DD || void 0 === DD ? void 0 : DD.request
      }
    }
    let sD = null,
      UD = null,
      xD = null;
    const dD = [];
    let uD = null;

    function pD(DD, JD) {
      try {
        DD(JD)
      } catch (FD) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", FD)
      }
    }

    function zD() {
      return uD
    }

    function jD(DD) {
      null === uD ? dD.push(DD) : pD(DD, uD)
    }

    function tD(DD) {
      return sD ??= Promise.all([FD.e(134), FD.e(100), FD.e(206), FD.e(107), FD.e(247), FD.e(287), FD.e(132), FD.e(305), FD.e(284), FD.e(127), FD.e(343), FD.e(344), FD.e(121), FD.e(110), FD.e(59), FD.e(125), FD.e(214), FD.e(329), FD.e(163), FD.e(323), FD.e(345), FD.e(82)]).then((() => FD(46513))).then((JD => {
        JD.loadAudio(DD), uD = JD;
        for (const DD of dD.splice(0)) pD(DD, JD);
        return JD
      })).catch((DD => {
        throw sD = null, DD
      })), sD
    }
    async function eD(DD, JD) {
      try {
        const FD = await tD(DD);
        await FD.loadClientGame(JD)
      } catch (FD) {
        throw new kD(FD)
      }
    }

    function yD(DD, JD) {
      UD = {
        running: DD,
        shell: JD
      }
    }

    function hD() {
      return xD
    }
    async function rD(DD) {
      const JD = UD;
      if ((null === JD || void 0 === JD ? void 0 : JD.running) !== DD) throw new Error("the core's session has ended");
      const FD = await tD(JD.shell.audio).catch((DD => {
        throw new kD(DD)
      }));
      if (null !== xD) return xD;
      if (UD !== JD || DD.isStopped) throw new Error("the core stopped while the game code loaded");
      if (xD = FD.startGameHost(DD, JD.shell), null === xD) throw new Error("the core's shared tables didn't read, so the game can't start");
      return xD
    }

    function GD() {
      null !== xD && (null !== uD ? uD.endGameHost(xD) : xD.closeGame()), xD = null, UD = null
    }
  },
  41555: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => dD,
      b: () => pD,
      f: () => UD,
      h: () => xD,
      l: () => sD,
      m: () => eD,
      q: () => zD,
      t: () => uD,
      w: () => tD,
      y: () => jD
    });
    var kD = FD(2593);
    const sD = new Uint8Array([12]),
      UD = 2e3,
      xD = 257;

    function dD(DD) {
      const JD = new Uint8Array(4);
      return new DataView(JD.buffer).setUint32(0, DD, !0), JD
    }
    class uD extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class pD extends Error {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(DD), this.stage = JD, this.code = FD, this.serverText = kD, this.socketOpened = sD, this.name = "JoinError"
      }
    }
    class zD extends Error {
      constructor(DD) {
        super(DD), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class jD extends Error {
      constructor(DD) {
        super((0, kD.h)(DD), {
          cause: DD
        }), this.name = "TrafficCheckError"
      }
    }
    class tD extends Error {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(DD, {
          cause: FD
        }), this.networkLost = JD, this.httpStatus = kD, this.name = "SeatRequestError"
      }
    }
    class eD extends Error {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(DD), this.code = JD, this.serverText = FD, this.name = "MatchmakeError"
      }
    }
  },
  41557: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => rD,
      d: () => GD,
      c: () => hD
    });
    var kD = FD(4693),
      sD = FD(3356),
      UD = FD(12274),
      xD = FD(9311),
      dD = FD(41562);
    const uD = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      pD = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function zD(DD, JD) {
      if (DD instanceof xD.g) return {
        at: uD[JD],
        code: 0
      };
      const FD = (0, UD.h)(DD),
        kD = "number" === typeof FD ? FD : 0;
      return null !== (0, dD.h)(kD).name ? {
        at: "refused",
        code: kD
      } : {
        at: pD[JD],
        code: kD
      }
    }
    var jD = FD(41555),
      tD = FD(41565);
    const eD = "seat reservation expired.",
      yD = "early_leave";

    function hD(DD) {
      if (DD instanceof xD.g) return "expected";
      if (DD instanceof jD.w) return DD.networkLost ? "expected" : "unrecognised";
      if (DD instanceof jD.b) {
        if ("closed" === DD.stage && (0 === DD.code || (0, sD.g)(DD.code))) return "expected";
        if ("roomError" === DD.stage && (DD.serverText === eD || DD.serverText === yD)) return "expected"
      }
      return DD instanceof jD.b || DD instanceof jD.m ? null === (0, dD.h)(DD.code).name ? "unrecognised" : "known" : (0, kD.d)(DD) ? "expected" : DD instanceof jD.y || DD instanceof tD.c ? "known" : "unrecognised"
    }

    function rD(DD) {
      return DD instanceof xD.g ? "timedOut" : "expected" !== hD(DD) || (0, kD.d)(DD) || DD instanceof jD.b && 1001 === DD.code ? void 0 : "failed"
    }

    function GD(DD) {
      return DD instanceof jD.b && "attach" !== DD.stage ? zD(DD, "closed" !== DD.stage || DD.socketOpened ? "socket" : "socket_unopened") : DD instanceof jD.w ? {
        at: "seat_lost",
        code: DD.httpStatus
      } : DD instanceof jD.m || DD instanceof xD.g ? zD(DD, DD instanceof xD.g ? DD.leg : "seat") : void 0
    }
  },
  41570: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      f: () => tD,
      g: () => jD
    });
    var kD = FD(27);
    const sD = "wasmJoinWarm",
      UD = 8,
      xD = 64;

    function dD(DD) {
      return "number" === typeof DD && Number.isInteger(DD) && DD >= 0 && DD <= 4294967295
    }

    function uD(DD) {
      if ("object" !== typeof DD || null === DD) return !1;
      const {
        game: JD,
        codes: FD
      } = DD;
      return "string" === typeof JD && "" !== JD && Array.isArray(FD) && FD.every(dD)
    }

    function pD(DD) {
      const JD = DD.getItem(sD);
      return Array.isArray(JD) ? JD.filter(uD).slice(0, UD) : []
    }

    function zD(DD) {
      var JD;
      const FD = pD(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.h),
        sD = null === DD ? FD[0] : FD.find((JD => JD.game === DD));
      return Uint32Array.from(null !== (JD = null === sD || void 0 === sD ? void 0 : sD.codes.slice(0, xD)) && void 0 !== JD ? JD : [])
    }

    function jD() {
      var DD, JD;
      return null !== (DD = null === (JD = pD(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kD.h)[0]) || void 0 === JD ? void 0 : JD.game) && void 0 !== DD ? DD : null
    }

    function tD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD.h;
      const uD = Array.from(JD).filter(dD).slice(0, xD);
      if ("" === DD || 0 === uD.length) return;
      const zD = pD(FD).filter((JD => JD.game !== DD));
      FD.setItem(sD, [{
        game: DD,
        codes: uD
      }, ...zD].slice(0, UD))
    }
  },
  41581: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD,
      f: () => zD,
      g: () => yD,
      i: () => tD
    });
    var kD = FD(3297),
      sD = FD(7543),
      UD = FD(41587),
      xD = FD(41592),
      dD = FD(41599),
      uD = FD(41158);
    const pD = 395,
      zD = 2147483648,
      jD = new Uint8Array(0);
    class tD extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class eD extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class yD {
      constructor(DD, JD, FD) {
        var kD, sD, dD, uD, pD;
        let zD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = DD, this.onFailure = FD, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.ej = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const jD = null !== (kD = zD.pace) && void 0 !== kD ? kD : UD.f,
          tD = null !== (sD = zD.fetchFile) && void 0 !== sD ? sD : DD => (0, xD.i)(DD);
        this.fetchFile = DD => jD((() => tD(DD))), this.build = (DD, FD) => jD((() => JD(DD, FD))), this.onWritten = null !== (dD = zD.onWritten) && void 0 !== dD ? dD : null, this.onTaken = null !== (uD = zD.onTaken) && void 0 !== uD ? uD : null, this.onPackFileFailed = null !== (pD = zD.onPackFileFailed) && void 0 !== pD ? pD : null, this.startupLeft = new Set(DD.startup);
        for (const UD of DD.startup) this.request(UD)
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
      drawnUrl(DD) {
        return this.drawn.get(DD)
      }
      request(DD) {
        const JD = this.pending.get(DD);
        if (!0 === (null === JD || void 0 === JD ? void 0 : JD.ask)) return;
        const FD = this.Zj(DD, !0);
        FD.recheck = void 0 !== JD;
        const kD = this.drawn.get(DD);
        if (void 0 !== kD) return FD.held = !0, FD.recheck = !0, void this.fetch(DD, FD, kD);
        this.fetchWanted(DD, FD)
      }
      async refresh() {
        const DD = ++this.refreshes,
          JD = new Set;
        for (const UD of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const DD of UD) 0 === (DD & xD.f) && JD.add(DD);
        const FD = [...JD];
        let kD;
        try {
          kD = await Promise.all(FD.map((DD => this.wanted(DD))))
        } catch {
          return null
        }
        if (DD !== this.refreshes) return null;
        const sD = {
          resent: 0,
          refetched: 0,
          delivered: FD.filter((DD => this.drawn.has(DD))).length
        };
        return FD.forEach(((DD, JD) => {
          const {
            url: FD,
            inPlaceOf: UD
          } = kD[JD], xD = this.pending.get(DD);
          if (void 0 !== xD) {
            if (xD.held || void 0 === xD.url) return void(xD.recheck = !0);
            if (xD.url === FD) return;
            sD.refetched++;
            const JD = this.Zj(DD, xD.ask);
            return JD.recheck = xD.recheck, void this.fetch(DD, JD, FD, UD)
          }
          const dD = this.written.get(DD);
          void 0 === dD ? this.drawn.get(DD) !== (null !== FD && void 0 !== FD ? FD : void 0) && (sD.resent++, this.fetch(DD, this.Zj(DD, !1), FD, UD)) : dD.url !== (null !== FD && void 0 !== FD ? FD : "") && (dD.attempt.recheck = !0)
        })), sD
      }
      taken(DD, JD) {
        const FD = new Set,
          kD = new Set;
        for (const sD of Array.from(JD)) 0 === (sD & zD) ? FD.add(sD) : kD.add((sD & ~zD) >>> 0);
        for (const [sD, UD] of this.written) UD.seq > DD || (this.written.delete(sD), FD.has(UD.seq) ? this.refusedFile(sD, UD) : this.takenFile(sD, UD, !UD.empty && !kD.has(UD.seq)))
      }
      takenFile(DD, JD, FD) {
        const {
          attempt: kD
        } = JD;
        if (FD) {
          var sD;
          this.drawn.set(DD, JD.url), this.undrawn.delete(DD), void 0 !== kD.inPlaceOf ? this.refusedPack.set(DD, kD.inPlaceOf) : kD.held || this.refusedPack.delete(DD), null === (sD = this.onTaken) || void 0 === sD || sD.call(this, DD, !0);
          const FD = this.pending.get(DD);
          if (!0 === (null === FD || void 0 === FD ? void 0 : FD.held) && FD.url !== JD.url) {
            const FD = this.Zj(DD, !0);
            FD.held = !0, FD.recheck = !0, this.fetch(DD, FD, JD.url)
          }
        } else {
          var UD;
          this.drawn.has(DD) || this.undrawn.add(DD), null === (UD = this.onTaken) || void 0 === UD || UD.call(this, DD, !1)
        }
        kD.recheck && this.resendIfChanged(DD)
      }
      refusedFile(DD, JD) {
        var FD, kD;
        if (null === (FD = this.onTaken) || void 0 === FD || FD.call(this, DD, !1), this.refusedPack.set(DD, JD.url), this.pending.has(DD)) return void(null === (kD = this.onPackFileFailed) || void 0 === kD || kD.call(this, DD, hD(JD.url)));
        const sD = this.Zj(DD, JD.attempt.ask);
        sD.recheck = JD.attempt.recheck, this.afterRefusal(DD, sD, JD.url)
      }
      async afterRefusal(DD, JD, FD) {
        var kD;
        let sD;
        try {
          sD = await this.wanted(DD)
        } catch (UD) {
          return void(this.pending.get(DD) === JD && this.giveUp(DD, JD, FD, UD))
        }
        this.pending.get(DD) === JD && (sD.inPlaceOf !== FD ? JD.ask || (null !== (kD = sD.url) && void 0 !== kD ? kD : void 0) !== this.drawn.get(DD) ? this.fetch(DD, JD, sD.url, sD.inPlaceOf) : this.pending.delete(DD) : this.fallBack(DD, JD, FD, hD(FD)))
      }
      Zj(DD, JD) {
        const FD = {
          url: void 0,
          ask: JD,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(DD, FD);
        for (let kD = this.ready.length - 1; kD >= 0; kD--) this.ready[kD].file === DD && this.ready.splice(kD, 1);
        return FD
      }
      async wanted(DD) {
        const JD = await this.files.url(DD);
        return null !== JD && this.refusedPack.get(DD) === JD ? {
          url: await this.files.shippedUrl(DD),
          inPlaceOf: JD
        } : {
          url: JD,
          inPlaceOf: void 0
        }
      }
      fetchWanted(DD, JD) {
        const FD = this.files.url(DD);
        FD instanceof Promise ? FD.then((FD => {
          this.fetchFound(DD, JD, FD)
        }), (FD => {
          this.pending.get(DD) === JD && this.giveUp(DD, JD, "", FD)
        })) : this.fetchFound(DD, JD, FD)
      }
      fetchFound(DD, JD, FD) {
        null !== FD && this.refusedPack.get(DD) === FD ? Promise.resolve(this.files.shippedUrl(DD)).then((kD => {
          this.fetch(DD, JD, kD, FD)
        }), (kD => {
          this.pending.get(DD) === JD && this.giveUp(DD, JD, FD, kD)
        })) : this.fetch(DD, JD, FD)
      }
      fetch(DD, JD, FD, kD) {
        this.pending.get(DD) === JD && (JD.url = FD, JD.inPlaceOf = kD, null !== FD ? this.load(DD, JD, FD) : this.buildFile(DD, JD, "", jD))
      }
      load(DD, JD, FD) {
        const kD = this.ej.get(DD);
        (null === kD || void 0 === kD ? void 0 : kD.url) !== FD ? this.fetchFile(FD).then((kD => {
          var sD, UD;
          this.pending.get(DD) === JD && (this.keptTotal += kD.byteLength - (null !== (sD = null === (UD = this.ej.get(DD)) || void 0 === UD ? void 0 : UD.glb.byteLength) && void 0 !== sD ? sD : 0), this.ej.set(DD, {
            url: FD,
            glb: kD
          }), this.buildFile(DD, JD, FD, kD))
        }), (kD => {
          this.pending.get(DD) === JD && this.fallBack(DD, JD, FD, kD)
        })) : this.buildFile(DD, JD, FD, kD.glb)
      }
      buildFile(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const UD = kD.byteLength > 0 && (0, xD.k)(FD) ? (DD | xD.c) >>> 0 : DD;
        this.queueRecord(DD, JD, FD, kD, this.build(UD, kD), sD)
      }
      queueRecord(DD, JD, FD, kD, UD, xD) {
        UD.then((UD => {
          if (this.pending.get(DD) !== JD) return;
          if (sD.r + (0, sD.ve)(UD.byteLength) > sD.Qc) return void this.ringRefused(DD, JD, FD, new tD(`${rD(FD)}'s record is ${UD.byteLength-dD.e} bytes, past the cmd ring's ${sD.Qc}`), xD);
          const uD = {
            file: DD,
            url: FD,
            payload: UD,
            glb: kD,
            attempt: JD
          };
          xD ? this.ready.unshift(uD) : this.ready.push(uD)
        }))
      }
      async fallBack(DD, JD, FD, kD) {
        var sD;
        let UD = null,
          xD = kD;
        try {
          UD = await this.files.shippedUrl(DD)
        } catch (dD) {
          xD = dD
        }
        this.pending.get(DD) === JD && (null !== UD && UD !== FD ? (null === (sD = this.onPackFileFailed) || void 0 === sD || sD.call(this, DD, kD), JD.ask || this.drawn.get(DD) !== UD ? (JD.url = UD, JD.inPlaceOf = FD, this.load(DD, JD, UD)) : this.pending.delete(DD)) : this.giveUp(DD, JD, FD, xD))
      }
      ringRefused(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, xD.k)(FD) ? this.fallBack(DD, JD, FD, kD): this.giveUp(DD, JD, FD, kD, sD)
      }
      giveUp(DD, JD, FD, sD) {
        let UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: DD,
          url: rD(FD),
          error: sD,
          startup: this.startupLeft.has(DD)
        }), JD.ask || !this.drawn.has(DD) ? (0, kD.L)(sD) ? this.queueRecord(DD, JD, FD, jD, Promise.resolve((0, dD.p)(DD, (0, uD.i)(sD))), UD) : this.buildFile(DD, JD, FD, jD, UD) : this.pending.delete(DD)
      }
      async resendIfChanged(DD) {
        var JD;
        if (0 !== (DD & xD.f)) return;
        let FD;
        try {
          FD = await this.wanted(DD)
        } catch {
          return
        }(null !== (JD = FD.url) && void 0 !== JD ? JD : void 0) === this.drawn.get(DD) || this.pending.has(DD) || this.written.has(DD) || this.fetch(DD, this.Zj(DD, !1), FD.url, FD.inPlaceOf)
      }
      drain(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === DD) return;
        let FD = 0,
          kD = 0;
        for (; kD < this.ready.length && FD < 262144;) {
          const xD = this.ready[kD];
          if (this.written.has(xD.file)) {
            kD++;
            continue
          }
          const uD = this.nextSeq;
          new DataView(xD.payload.buffer, xD.payload.byteOffset, xD.payload.byteLength).setUint32(dD.h, uD, !0);
          const jD = xD.attempt.held && xD.glb.byteLength > 0 && this.drawn.get(xD.file) === xD.url;
          if (DD(pD, jD ? 1 : 0, xD.payload)) {
            if (this.nextSeq = uD >= zD - 1 ? 1 : uD + 1, this.ready.splice(kD, 1), FD += xD.payload.byteLength, this.pending.delete(xD.file), this.startupLeft.delete(xD.file), this.written.set(xD.file, {
                seq: uD,
                url: xD.url,
                empty: 0 === xD.glb.byteLength,
                attempt: xD.attempt
              }), xD.glb.byteLength > 0) try {
              var sD;
              null === (sD = this.onWritten) || void 0 === sD || sD.call(this, xD.file, xD.glb)
            } catch (UD) {
              console.warn("ModelFeed: reading the file's images failed", UD)
            }
          } else {
            if (null === JD || 0 === xD.glb.byteLength || JD(xD.payload.byteLength)) return;
            this.ready.splice(kD, 1);
            const DD = new tD(`${rD(xD.url)}'s record is ${xD.payload.byteLength-dD.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(xD.file, xD.attempt, xD.url, DD, !0)
          }
        }
      }
    }

    function hD(DD) {
      return new eD(`presentation refused ${rD(DD)}`)
    }

    function rD(DD) {
      return DD.startsWith("data:") ? `${DD.slice(0,Math.min(Math.max(DD.indexOf(","),5),64))},...` : DD
    }
  },
  41592: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      f: () => UD,
      i: () => zD,
      k: () => dD,
      o: () => pD,
      p: () => uD
    });
    var kD = FD(3297),
      sD = FD(5965);
    const UD = 2147483648,
      xD = 1073741824;

    function dD(DD) {
      return DD.startsWith("data:")
    }

    function uD(DD) {
      let {
        onTableFailed: JD,
        packUrl: FD
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const kD = pD();
      kD.catch((DD => {
        null === JD || void 0 === JD || JD(DD)
      }));
      const sD = async JD => (await kD).fileUrl((JD & ~UD) >>> 0, DD);
      return {
        startup: [],
        url: async DD => {
          if (FD && 0 === (DD & UD)) {
            const JD = await kD,
              sD = JD.filePackName(DD),
              UD = null === sD || "lifeform" === JD.fileSource(DD) ? null : FD(sD);
            if (null !== UD) return UD
          }
          return sD(DD)
        },
        shippedUrl: sD
      }
    }

    function pD() {
      return FD.e(59).then((() => FD(46539)))
    }
    async function zD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return DD.startsWith("data:") ? (0, sD.b)(DD.slice(DD.indexOf(",") + 1), JD) : (0, kD.y)(DD, {
        spare: JD
      })
    }
  },
  41599: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      h: () => pD,
      l: () => yD,
      p: () => tD,
      s: () => jD,
      w: () => eD
    });
    const kD = 826427981,
      sD = 1,
      UD = 2,
      xD = 44,
      dD = 58,
      uD = 8,
      pD = 4;

    function zD(DD, JD, FD) {
      const sD = (new TextEncoder).encode(FD),
        UD = uD + 4 * (JD.length + 2),
        xD = new Uint8Array(UD + (sD.byteLength + 3 & -4)),
        dD = new DataView(xD.buffer);
      return dD.setUint32(0, DD, !0), dD.setUint32(uD, kD, !0), JD.forEach(((DD, JD) => {
        dD.setUint32(uD + 4 * (JD + 1), DD, !0)
      })), dD.setUint32(UD - 4, sD.byteLength, !0), xD.set(sD, UD), xD
    }

    function jD(DD, JD) {
      return zD(DD, [UD], JD)
    }

    function tD(DD, JD) {
      return zD(DD, [sD, dD], JD)
    }

    function eD(DD, JD) {
      return zD(DD, [sD, xD], JD)
    }

    function yD(DD) {
      const JD = uD;
      if (DD.byteLength < JD + 12) return !1;
      const FD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
      return FD.getUint32(JD, !0) === kD && FD.getUint32(JD + 4, !0) === sD && FD.getUint32(JD + 8, !0) === xD
    }
  },
  41410: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      g: () => zD,
      j: () => xD,
      k: () => uD
    });
    var kD = FD(41158);
    class sD extends Error {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${DD}: the module trapped${FD?" in an earlier call":""}: ${String(JD)}`, {
          cause: JD
        }), this.site = DD, this.trap = JD, this.earlier = FD, this.name = "ModuleTrapError", JD instanceof Error && void 0 !== JD.stack && (this.stack = `${this.name}: ${this.message}\n${JD.stack}`)
      }
    }
    const UD = new WeakMap;

    function xD(DD) {
      return UD.has(DD)
    }

    function dD(DD, JD) {
      UD.has(DD) || UD.set(DD, JD)
    }

    function uD(DD, JD) {
      return !!(0, kD.e)(JD) && (dD(DD, JD), !0)
    }
    const pD = [
      ["error", DD => DD.error],
      ["unhandledrejection", DD => DD.reason]
    ];

    function zD(DD, JD, FD) {
      let xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return UD.has(DD) ? Promise.reject(new sD(JD, UD.get(DD), !0)) : new Promise(((UD, uD) => {
        const zD = FD => {
            dD(DD, FD), eD(), uD(new sD(JD, FD))
          },
          jD = DD => {
            DD instanceof WebAssembly.RuntimeError ? zD(DD) : (eD(), uD(DD))
          },
          tD = pD.map((DD => {
            let [JD, FD] = DD;
            return [JD, DD => {
              const JD = FD(DD);
              (0, kD.e)(JD) && zD(JD)
            }]
          })),
          eD = () => {
            for (const [DD, JD] of tD) null === xD || void 0 === xD || xD.removeEventListener(DD, JD)
          };
        for (const [DD, JD] of tD) null === xD || void 0 === xD || xD.addEventListener(DD, JD);
        let yD;
        try {
          yD = FD()
        } catch (hD) {
          return void jD(hD)
        }
        yD.then((DD => {
          eD(), UD(DD)
        }), jD)
      }))
    }
  },
  41492: (DD, JD, FD) => {
    FD.d(JD, {
      D: () => SD,
      F: () => fD,
      G: () => gD,
      K: () => QD,
      O: () => OD,
      Q: () => XD,
      U: () => mD,
      b: () => bD,
      d: () => TD,
      f: () => vD,
      j: () => RD,
      m: () => ND,
      q: () => MD,
      r: () => aD,
      s: () => ED,
      v: () => KD,
      z: () => nD
    });
    var kD = FD(7546),
      sD = FD(41496),
      UD = FD(38170);
    const xD = 1,
      dD = 18,
      uD = 19,
      pD = 20,
      zD = 21,
      jD = 22,
      tD = 25,
      eD = 23,
      yD = 24,
      hD = {
        [xD]: "link",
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
        [dD]: "retry linked",
        [uD]: "fallback linked",
        [pD]: "fallback failed",
        [zD]: "link stalled",
        [jD]: "link left pending",
        [eD]: "moved to general",
        [yD]: "moved to unlit",
        [tD]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function rD(DD, JD, FD) {
      return DD === dD ? "program retry" : DD === xD ? "program link" : DD === zD ? "program link stall" : DD === jD ? "program link pending" : DD === tD ? "program preview link pending" : DD === uD || DD === pD || DD === eD || DD === yD ? `program ${JD} ${FD}` : "program"
    }
    const GD = 6,
      BD = 7,
      LD = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [GD]: "meshes pack retry recovered",
        [BD]: "meshes pack retry failed"
      };

    function SD(DD, JD) {
      return DD !== kD.n.RenderInternal ? null : JD === GD ? "recovered" : JD === BD ? "failed" : null
    }

    function fD(DD, JD) {
      return void 0 !== DD && null !== JD && DD.includes("model code") ? `${JD} pack: ${DD}` : DD
    }

    function nD(DD) {
      return "recovered" === DD ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const qD = {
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
      ID = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      cD = 14,
      CD = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      ZD = {
        11: "none read after view",
        12: "some read after view"
      },
      VD = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...ZD,
        ...CD,
        [cD]: "underwater twins tripped"
      },
      bD = 16,
      TD = 17,
      iD = 5;

    function mD(DD, JD, FD) {
      return DD === kD.n.RenderSerialLinks && (JD & (1 << iD) - 1) === FD ? JD >>> iD : null
    }

    function KD(DD, JD) {
      return DD === kD.n.RenderSerialLinks && JD === cD
    }

    function ED(DD, JD) {
      return DD === kD.n.RenderSerialLinks && (void 0 !== CD[JD] || null !== mD(DD, JD, bD) || null !== mD(DD, JD, TD))
    }
    const YD = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function MD(DD, JD) {
      return DD === kD.n.RenderSerialLinks && void 0 !== ZD[JD]
    }

    function ND(DD, JD) {
      return DD === kD.n.RenderInternal && (JD >>> 8 & 255) === jD
    }

    function aD(DD, JD) {
      return DD === kD.n.RenderInternal && (JD >>> 8 & 255) === tD
    }

    function RD(DD, JD) {
      return DD === kD.n.RenderSerialLinks && void 0 !== YD[15 & JD]
    }
    const HD = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function oD(DD, JD) {
      var FD;
      return null !== (FD = DD[JD]) && void 0 !== FD ? FD : (0, UD.d)(JD)
    }

    function gD() {
      return (0, UD.d)((0, sD.b)())
    }

    function vD(DD, JD) {
      switch (DD) {
        case kD.n.RenderSceneRowNotDrawn:
          return {
            words: ` ${oD(qD,JD)}`, instance: String(JD), group: String(DD)
          };
        case kD.n.RenderChunkMeshNotDrawn: {
          const FD = 0 === (128 & JD) ? "" : " shortage",
            kD = JD >>> 8;
          return {
            words: ` ${oD(ID,127&JD)}${FD}${0===kD?"":` kind ${(0,UD.d)(kD)}`}`,
            instance: String(JD),
            group: String(DD)
          }
        }
        case kD.n.RenderInternal: {
          const FD = oD(LD, 255 & JD),
            kD = JD >>> 8 & 255;
          if (0 === kD) {
            const kD = SD(DD, JD);
            return null !== kD ? {
              words: ` ${FD}`,
              instance: String(JD),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: kD
              }
            } : {
              words: ` ${FD}`,
              instance: String(JD),
              group: String(DD)
            }
          }
          const sD = oD(hD, kD),
            xD = JD >>> 16;
          return {
            words: ` ${FD} ${sD} program ${(0,UD.d)(xD)}`,
            instance: `${FD} ${sD} ${xD}`,
            group: rD(kD, sD, FD),
            gpuDetails: {
              programFailure: sD,
              program: String(xD)
            }
          }
        }
        case kD.n.RenderSerialLinks: {
          if (RD(DD, JD)) {
            const DD = function(DD) {
              const JD = (JD, FD) => (0, UD.d)(DD >>> JD & (1 << FD) - 1),
                FD = DD >>> 30 & 1 ? " restored" : "";
              return `link census ${YD[15&DD]} linked ${JD(22,8)} failed ${JD(4,6)} retried ${JD(10,6)} fallback ${JD(16,6)}${FD}`
            }(JD);
            return {
              words: ` ${DD}`,
              instance: String(15 & JD),
              group: "link census",
              gpuDetails: {
                linkCensus: DD
              }
            }
          }
          const FD = mD(DD, JD, bD),
            kD = mD(DD, JD, TD),
            sD = null !== FD ? `underwater twins ready ${FD} ms after view` : null !== kD ? `underwater twins slowest step ${kD} ms` : oD(VD, JD);
          return {
            words: ` ${sD}`,
            instance: String(JD),
            group: String(DD),
            gpuDetails: {
              serialLinks: sD
            }
          }
        }
        case kD.n.RenderGlErrorAfterRestore: {
          const FD = oD(HD, 65535 & JD),
            kD = JD >>> 16,
            sD = 65535 !== kD;
          return {
            words: ` ${FD}${sD?` program ${(0,UD.d)(kD)}`:""}`,
            instance: String(JD),
            group: String(DD),
            gpuDetails: sD ? {
              glError: FD,
              program: String(kD)
            } : {
              glError: FD
            }
          }
        }
        default:
          return null
      }
    }
    const PD = 2,
      lD = new Map;

    function OD(DD) {
      let {
        group: JD,
        instance: FD
      } = DD, kD = lD.get(JD);
      return void 0 === kD && (kD = [], lD.set(JD, kD)), !kD.includes(FD) && (kD.length >= PD || (kD.push(FD), !1))
    }

    function QD() {
      return lD.size > 0
    }

    function XD() {
      lD.clear()
    }
  },
  41565: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => qD,
      f: () => bD
    });
    var kD = FD(5571),
      sD = FD(5573),
      UD = FD(22),
      xD = FD(6462),
      dD = FD(905),
      uD = FD(27);
    FD(5555);
    const pD = {
        adreno_6: 1,
        adreno_7: .1
      },
      zD = "lowFullModelDraw";

    function jD() {
      const DD = (0, dD.u)(),
        JD = null === DD ? void 0 : pD[DD];
      return void 0 !== JD && function() {
        const DD = uD.h.getItem(zD);
        if ("number" === typeof DD && DD >= 0 && DD < 1) return DD;
        const JD = Math.random();
        return uD.h.setItem(zD, JD), JD
      }() >= JD
    }
    var tD = FD(7546),
      eD = FD(41570),
      yD = FD(41572),
      hD = FD(9494);

    function rD(DD, JD) {
      const FD = yD.m[JD.policy];
      if (void 0 !== JD.builtIn) return DD.setShaderPackPreset((0, kD.f)(JD.builtIn, JD.plantless), FD);
      const sD = (0, hD.c)(JD.variants);
      return DD.setShaderPack(sD.variantFlags, sD.hooks, sD.moduleCodes, (0, yD.D)(JD.layers), FD, JD.keepCircleShadows)
    }
    var GD = FD(41578);
    const BD = 0,
      LD = 1,
      SD = 2,
      fD = 4,
      nD = "shaderPack:failedToCompile";
    class qD extends Error {
      constructor(DD) {
        super(`the shader pack can't run in this game: ${DD}`), this.messageKey = DD, this.name = "ShaderPackJoinError"
      }
    }
    const ID = "strict";

    function cD(DD) {
      var JD;
      return null !== (JD = DD.harnessPolicy) && void 0 !== JD ? JD : ID
    }
    class CD {
      constructor(DD) {
        this.deps = DD, this.pagePack = void 0, this.loaded = null, this.policy = ID, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = DD.load().catch((JD => (DD.warn("the shader pack could not load: the game draws without it", JD), {
          status: "none"
        }))).then((async DD => (this.loaded = DD, "active" === DD.status && (this.handOverToPreviews(DD.pack, cD(DD)), this.policy = await this.homePolicy(DD), this.handOver()), DD)))
      }
      async join(DD) {
        this.leave();
        const JD = this.game,
          [FD, UD] = await Promise.all([this.pagePack, this.policyOf(DD)]);
        if (JD !== this.game || "none" === FD.status) return null;
        const xD = "active" === FD.status ? (0, kD.r)(FD.pack, UD) : (0, sD.r)(FD.variants, UD);
        if (xD && "active" === FD.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (xD) {
          const DD = this.cantRun(FD, UD);
          if (null !== DD) return DD
        } else if ("blocked" === FD.status || null === this.deps.core) return null;
        return this.policy = UD, this.handOver(), xD && this.refused ? nD : (this.joined = !0, this.offInThisGame = !xD, null)
      }
      async joinWithoutGame() {
        this.leave();
        const DD = await this.pagePack;
        if ("active" !== DD.status) return;
        const JD = cD(DD);
        JD !== this.policy && (this.policy = JD, this.handOver())
      }
      async replay(DD) {
        const JD = this.join(DD);
        this.replayGame = this.game;
        const FD = await JD;
        null === FD ? this.playable() : this.deps.failInGame(FD, !1)
      }
      cantRun(DD, JD) {
        const {
          core: FD,
          noWebGpu: kD
        } = this.deps;
        if ("blocked" === DD.status) {
          return "shaderPack:failedUnchecked" === DD.messageKey && null === FD && kD.noAdapter ? kD.messageKey : DD.messageKey
        }
        return this.refused || this.failedPolicies.has(JD) ? nD : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        const DD = this.codeInJoinedGame();
        return null === DD ? null : (0, GD.f)(DD, this.policy)
      }
      implInJoinedGame() {
        const DD = this.codeInJoinedGame();
        return null === DD ? null : (0, GD.e)(DD)
      }
      codeInJoinedGame() {
        var DD;
        return this.runsInJoinedGame() && "active" === (null === (DD = this.loaded) || void 0 === DD ? void 0 : DD.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(nD);
          else {
            null !== this.couldntRun ? this.notify(xD.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [DD, JD] of this.fallbackPolicies) JD.has(this.policy) && this.notifyFallback(DD)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(DD) {
        for (const {
            code: JD,
            detail: FD
          }
          of DD) {
          if (JD !== tD.n.RenderShaderPackNotRun) continue;
          const DD = 255 & FD;
          switch (DD) {
            case BD:
              this.refused = !0, this.failed();
              break;
            case LD:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case SD:
            case fD: {
              const JD = DD === fD ? "sky" : "model";
              let FD = this.fallbackPolicies.get(JD);
              FD || (FD = new Set, this.fallbackPolicies.set(JD, FD)), FD.add(this.policy), this.playing && this.notifyFallback(JD);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(nD) : this.failedWhileJoining = !0)
      }
      fail(DD) {
        const JD = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(DD, JD)
      }
      notifyFallback(DD) {
        this.notified.has(DD) || (this.notified.add(DD), this.notify(xD.j[DD].notice))
      }
      notify(DD, JD) {
        const FD = this.game;
        this.deps.notify(DD, (() => FD === this.game && this.joined), JD)
      }
      handOver() {
        var DD;
        const {
          core: JD
        } = this.deps;
        null !== JD && "active" === (null === (DD = this.loaded) || void 0 === DD ? void 0 : DD.status) && (rD(JD, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(DD, JD) {
        const {
          previews: FD
        } = this.deps;
        null !== FD && rD(FD, {
          ...DD,
          policy: JD
        })
      }
      homePolicy(DD) {
        const JD = this.deps.likelyGame();
        return null !== DD.harnessPolicy || null === JD ? Promise.resolve(cD(DD)) : this.policyOf(JD)
      }
      policyOf(DD) {
        return this.deps.policyOf(DD).catch((DD => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", DD), ID)))
      }
    }
    const ZD = "wasmShaderPackNotice";
    let VD = !1;

    function bD(DD, JD, kD, sD) {
      return Promise.resolve().then((() => FD(5601))).then((JD => {
        let {
          noteShaderPackPresetRenderer: FD
        } = JD;
        FD((() => Promise.resolve(null !== DD)))
      })).catch((DD => {
        sD("the shader pack preset test could not load", DD)
      })), VD || (VD = !0, UD.h.subscribe(ZD, (DD => {
        let {
          translationKey: JD,
          stillCurrent: FD,
          reasonKey: kD
        } = DD;
        FD() && UD.h.zj("chat", (0, xD.k)(JD, kD))
      }))), new CD({
        load: TD,
        policyOf: iD,
        likelyGame: eD.g,
        core: DD,
        previews: JD,
        noWebGpu: kD,
        notify: (DD, JD, FD) => {
          const kD = {
            translationKey: DD,
            stillCurrent: JD,
            reasonKey: FD
          };
          UD.h.zj(ZD, kD, !0)
        },
        failInGame: (DD, JD) => {
          JD && FD.e(321).then((() => FD(43968))).then((DD => {
            let {
              reportShaderPackFailedInGame: JD
            } = DD;
            JD()
          })).catch((DD => {
            sD("the shader pack's failure could not be reported", DD)
          })), UD.h.zj(xD.g, DD)
        },
        warn: sD
      })
    }
    async function TD() {
      const {
        shaderPackPage: DD,
        harnessShaderPackMode: JD
      } = await Promise.resolve().then((() => FD(5551))), sD = await DD.load();
      if ("active" !== sD.status) return sD;
      const {
        pack: UD
      } = sD;
      if (void 0 !== UD.builtIn) {
        const DD = (0, kD.o)(UD.builtIn) && jD();
        return {
          status: "active",
          pack: {
            builtIn: UD.builtIn,
            plantless: DD
          },
          harnessPolicy: JD()
        }
      }
      const {
        shaderPackTextures: xD
      } = await Promise.resolve().then((() => FD(5606)));
      return {
        status: "active",
        pack: {
          variants: UD.variants,
          layers: xD().layers,
          keepCircleShadows: UD.keepCircleShadows
        },
        harnessPolicy: JD()
      }
    }
    async function iD(DD) {
      var JD;
      const [{
        shaderPackPage: kD,
        harnessShaderPackMode: sD
      }, {
        getShaderPackPolicy: UD
      }] = await Promise.all([Promise.resolve().then((() => FD(5551))), FD.e(322).then((() => FD(55343)))]);
      return await kD.load(), null !== (JD = sD()) && void 0 !== JD ? JD : UD(DD)
    }
  },
  41602: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      f: () => rD,
      i: () => uD,
      l: () => pD,
      n: () => zD,
      p: () => tD
    });
    var kD = FD(41240),
      sD = FD(41610);
    const UD = "atlas:",
      xD = 3e4;
    class dD extends Error {
      constructor(DD, JD) {
        super(`fetching ${DD} answered HTTP ${JD}`), this.url = DD, this.status = JD, this.name = "TerrainTextureFetchError"
      }
    }

    function uD(DD) {
      if (!DD.startsWith(UD)) return null;
      const JD = Number(DD.slice(UD.length));
      return Number.isInteger(JD) && JD >= 0 ? JD : null
    }
    async function pD() {
      const DD = await FD.e(10).then((() => FD(39111)));
      return {
        atlasSheets: DD.blockAtlasUrls,
        texture: JD => {
          var FD, kD, UD;
          return null !== (FD = null !== (kD = null !== (UD = DD.animatedBlockTextures[JD]) && void 0 !== UD ? UD : DD.rotatedBlockTextures[JD]) && void 0 !== kD ? kD : sD.d[JD]) && void 0 !== FD ? FD : null
        }
      }
    }
    async function zD(DD) {
      const JD = new AbortController,
        FD = setTimeout((() => {
          JD.abort(new DOMException(`${DD} took over ${xD} ms`, "TimeoutError"))
        }), xD);
      let kD;
      try {
        const FD = await fetch(DD, {
          signal: JD.signal
        });
        if (!FD.ok) throw new dD(DD, FD.status);
        kD = await FD.blob()
      } finally {
        clearTimeout(FD)
      }
      const sD = await createImageBitmap(kD, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return tD(sD)
      } finally {
        sD.close()
      }
    }
    const jD = 8192;

    function tD(DD) {
      const {
        width: JD,
        height: FD
      } = DD, sD = Math.max(1, Math.min(FD, jD)), UD = (0, kD.f)(JD, sD, {
        willReadFrequently: !0
      });
      if (!UD) throw new Error("no 2D context to read the texture back");
      UD.globalCompositeOperation = "copy";
      const xD = new Uint8Array(JD * FD * 4);
      for (let kD = 0; kD < FD; kD += sD) {
        const dD = Math.min(sD, FD - kD);
        UD.drawImage(DD, 0, kD, JD, dD, 0, 0, JD, dD), xD.set(UD.getImageData(0, 0, JD, dD).data, kD * JD * 4)
      }
      return {
        width: JD,
        height: FD,
        pixels: xD
      }
    }
    async function eD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zD;
      const kD = [],
        sD = await Promise.all(DD.map((async DD => {
          var sD, xD;
          const dD = null !== (sD = null === (xD = JD.decoded) || void 0 === xD ? void 0 : xD.call(JD, DD)) && void 0 !== sD ? sD : null,
            pD = null === dD ? function(DD, JD) {
              if (DD.startsWith(UD)) {
                var FD;
                const kD = uD(DD);
                return null === kD ? null : null !== (FD = JD.atlasSheets[kD]) && void 0 !== FD ? FD : null
              }
              return JD.texture(DD)
            }(DD, JD) : null,
            zD = null !== dD && void 0 !== dD ? dD : null === pD ? null : FD(pD);
          if (null === zD) return kD.push({
            name: DD,
            url: pD,
            error: new Error(`no URL for terrain texture ${DD}`)
          }), null;
          try {
            const JD = await zD;
            if (JD.pixels.byteLength !== JD.width * JD.height * 4) throw new Error(`decoded ${JD.pixels.byteLength} bytes for ${JD.width}x${JD.height} texels`);
            return {
              name: DD,
              texture: JD
            }
          } catch (jD) {
            return kD.push({
              name: DD,
              url: pD,
              error: jD
            }), null
          }
        }))),
        xD = sD.filter((DD => null !== DD)),
        dD = new Uint32Array(2 * xD.length);
      xD.forEach(((DD, JD) => {
        let {
          texture: FD
        } = DD;
        dD[2 * JD] = FD.width, dD[2 * JD + 1] = FD.height
      }));
      return {
        handOver: {
          names: xD.map((DD => {
            let {
              name: JD
            } = DD;
            return JD
          })),
          textures: xD.map((DD => {
            let {
              texture: JD
            } = DD;
            return JD.pixels
          })),
          sizes: dD
        },
        failures: kD
      }
    }
    const yD = [2e3, 1e4, 3e4, 6e4, 12e4];

    function hD() {}
    class rD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = DD, this.retryMs = JD, this.keepBelow = FD, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pD,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const kD = ++this.started,
          sD = {
            decode: FD.decode,
            wholeAtlas: FD.wholeAtlas
          };
        return this.loadAndHandOver(JD, sD, DD, (() => {
          var DD;
          return kD < this.landed || !1 === (null === (DD = FD.wanted) || void 0 === DD ? void 0 : DD.call(FD))
        }), {
          onTaken: (DD, FD) => {
            this.landed = kD, this.current = {
              mine: kD,
              sources: JD,
              load: sD,
              ej: DD,
              failed: FD
            }
          }
        })
      }
      restore(DD) {
        var JD;
        const FD = this.current;
        if (null === FD) return Promise.resolve(null);
        if ((null === (JD = this.restoring) || void 0 === JD ? void 0 : JD.mine) === FD.mine) return this.restoring.done;
        const kD = {
          mine: FD.mine,
          done: this.restoreLanded(FD, DD).finally((() => {
            this.restoring === kD && (this.restoring = null)
          }))
        };
        return this.restoring = kD, kD.done
      }
      async restoreLanded(DD, JD) {
        const FD = () => this.landed !== DD.mine,
          {
            ej: kD
          } = DD;
        if (null !== kD) return this.stopped() ? null : this.core.setTerrainTextures(kD.names, kD.textures, kD.sizes);
        let sD = JD;
        for (let UD = 0;; UD++) {
          const JD = this.retryMs.at(UD),
            kD = {
              allOrNothingExcept: void 0 === JD ? void 0 : DD.failed
            },
            xD = await this.loadAndHandOver(DD.sources, DD.load, sD, FD, kD);
          if (!1 !== xD || void 0 === JD || this.stopped()) return xD;
          if (sD = hD, await new Promise((DD => {
              setTimeout(DD, JD)
            })), FD()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const UD = this.core.terrainTextureNames();
        var xD;
        if (0 === UD.length) return null === (xD = sD.onTaken) || void 0 === xD || xD.call(sD, null, new Set), !0;
        let dD, pD;
        try {
          dD = await DD(), pD = await eD(UD, dD, JD.decode)
        } catch (rD) {
          return kD() ? null : (FD({
            name: null,
            url: null,
            error: rD
          }), !1)
        }
        if (kD() || this.stopped()) return null;
        for (const uD of pD.failures) FD(uD);
        const zD = sD.allOrNothingExcept;
        if (void 0 !== zD && pD.failures.some((DD => {
            let {
              name: JD
            } = DD;
            return null === JD || !zD.has(JD)
          })) || !0 === JD.wholeAtlas && pD.failures.some((DD => {
            let {
              name: JD
            } = DD;
            return null === JD || null !== uD(JD)
          }))) return !1;
        const {
          handOver: jD
        } = pD, tD = function(DD) {
          return DD.textures.reduce(((DD, JD) => DD + JD.byteLength), 0)
        }(jD) < this.keepBelow, yD = this.core.setTerrainTextures(jD.names, jD.textures, jD.sizes, tD ? void 0 : () => {
          !async function(DD, JD) {
            await JD;
            for (const {
                buffer: kD
              }
              of DD) {
              const DD = kD;
              var FD;
              if (!DD.detached) null === (FD = DD.transfer) || void 0 === FD || FD.call(DD, 0)
            }
          }(jD.textures, dD.heldUntil)
        });
        if (yD) {
          var hD;
          const DD = new Set(pD.failures.flatMap((DD => {
            let {
              name: JD
            } = DD;
            return null === JD ? [] : [JD]
          })));
          null === (hD = sD.onTaken) || void 0 === hD || hD.call(sD, tD ? jD : null, DD)
        }
        return yD
      }
    }
  },
  41618: (DD, JD, FD) => {
    function kD(DD) {
      return "fetch" === DD || "timeout" === DD || "integrity" === DD ? "download" : "browser"
    }
    FD.d(JD, {
      e: () => sD,
      g: () => uD,
      i: () => zD,
      m: () => dD,
      n: () => xD,
      q: () => pD,
      r: () => kD,
      t: () => UD
    });
    const sD = "https://discord.gg/playbloxd";

    function UD(DD, JD) {
      return "download" === DD ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === DD || "noContext" === DD || "graphicsLost" === DD ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${DD}Title`,
        help: `wasmUnsupported:${DD}Help${JD?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: JD ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: JD ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === DD ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function xD(DD, JD) {
      return {
        ...UD(DD, JD),
        help: JD ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${DD}StillHelp`
      }
    }

    function dD(DD) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${DD}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function uD(DD, JD) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: JD ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: DD.code
        },
        discordLink: JD,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function pD() {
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

    function zD(DD, JD, FD) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: FD ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: DD.reason
        },
        discordLink: null === DD.name,
        confirm: JD ? "general:reconnect" : DD.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41496: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD,
      d: () => pD
    });
    var kD = FD(105),
      sD = FD(6632);
    const UD = "webgpuPipeline";

    function xD(DD) {
      return DD.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let dD = null;

    function uD() {
      if (null === dD) try {
        DD = (0, kD.getBrowserName)(), JD = (0, kD.getBrowserVersion)(), FD = (0, kD.getOperatingSystem)(), sD = (0, kD.getOperatingSystemVersion)(), dD = `${DD.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===JD?"unknown":xD(JD)}-${FD}${void 0===sD?"":`_${xD(sD)}`}`
      } catch (UD) {
        console.warn("The user agent couldn't be read for its browser code", UD), dD = "unknown"
      }
      var DD, JD, FD, sD;
      return dD
    }

    function pD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const JD = `WGPU-${uD()}`,
        kD = (DD, kD) => {
          const {
            reason: xD,
            message: dD
          } = kD, uD = String(dD);
          if ((0, sD.z)(xD, uD)) return;
          const pD = {
            pipeline: null !== DD && void 0 !== DD ? DD : "",
            reason: String(xD),
            browserMessage: uD
          };
          Promise.resolve().then((() => FD(41482))).then((DD => {
            let {
              reportCrash: FD
            } = DD;
            FD({
              kind: "coreError",
              code: JD,
              site: UD,
              fatal: !1,
              message: `${pD.pipeline} ${pD.reason}: ${pD.browserMessage}`,
              details: pD,
              error: kD
            })
          })).catch((DD => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", DD)
          }))
        },
        xD = DD.createRenderPipelineAsync;
      DD.createRenderPipelineAsync = function(DD) {
        return xD.call(this, DD).catch((JD => {
          throw kD(DD.label, JD), JD
        }))
      };
      const dD = DD.createComputePipelineAsync;
      DD.createComputePipelineAsync = function(DD) {
        return dD.call(this, DD).catch((JD => {
          throw kD(DD.label, JD), JD
        }))
      }
    }
  },
  9494: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ZD,
      d: () => VD,
      f: () => ID,
      j: () => qD
    });
    var kD = FD(5573);
    const sD = 8,
      UD = 3,
      xD = 1,
      dD = 2,
      uD = 4,
      pD = 8,
      zD = 16,
      jD = 32,
      tD = 64,
      eD = 128,
      yD = 256,
      hD = 512,
      rD = 1024,
      GD = 2048,
      BD = 16384,
      LD = 32768,
      SD = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kD.n, kD.j];

    function fD(DD) {
      if (!DD) return 0;
      const JD = SD.indexOf(DD);
      if (JD <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
      return JD
    }

    function nD(DD) {
      if (0 === DD) return null;
      const JD = SD[DD];
      if (void 0 === JD) throw new Error(`${DD} is not a shader pack hook function id`);
      return JD
    }

    function qD(DD) {
      const JD = kD.d.length;
      return {
        strict: DD >= JD,
        program: kD.d[DD % JD]
      }
    }

    function ID(DD) {
      return Number(DD.strict) * kD.d.length + kD.d.indexOf(DD.program)
    }

    function cD(DD) {
      return "" === DD ? [] : DD.split(" ")
    }

    function CD(DD) {
      if (null === DD) return 0;
      if (DD === kD.n) return yD;
      if (DD === kD.j) return hD;
      throw new Error(`"${DD}" is not what bloxdSky calls`)
    }

    function ZD(DD) {
      const JD = {
        variantFlags: new Uint16Array(sD),
        hooks: new Uint8Array(sD * UD),
        moduleCodes: Array(sD).fill(""),
        reads: Array(2 * sD).fill("")
      };
      for (const FD of DD) {
        const DD = ID(FD.key),
          kD = (DD, JD) => null === FD.hooks.surface || FD.reads.fragment.includes(DD) ? 0 : JD;
        JD.variantFlags[DD] = (FD.sceneDepth ? xD : 0) | (FD.movesVertices ? dD : 0) | (FD.sunShadow ? uD : 0) | (FD.airShadow ? pD : 0) | (FD.discards ? zD : 0) | kD("localPosition", jD) | kD("enchantSpeed", tD) | kD("enchantTier", eD) | CD(FD.sky) | (FD.noise ? rD : 0) | (FD.stars ? GD : 0) | (FD.texel ? BD : 0) | (FD.skyCells ? LD : 0), JD.hooks[DD * UD] = fD(FD.hooks.vertex), JD.hooks[DD * UD + 1] = fD(FD.hooks.surface), JD.hooks[DD * UD + 2] = fD(FD.hooks.light), JD.moduleCodes[DD] = FD.moduleCode, JD.reads[2 * DD] = FD.reads.vertex.join(" "), JD.reads[2 * DD + 1] = FD.reads.fragment.join(" ")
      }
      if (DD.some((DD => void 0 !== DD.retryModuleCode))) {
        const FD = Array(sD).fill("");
        for (const JD of DD) FD[ID(JD.key)] = JD.retryModuleCode ?? "";
        JD.moduleCodes.push(...FD)
      }
      return JD
    }

    function VD(DD) {
      const {
        hooks: JD,
        moduleCodes: FD,
        reads: jD
      } = DD;
      return Array.from(DD.variantFlags, ((DD, tD) => {
        const eD = tD * UD,
          SD = FD[sD + tD];
        return {
          key: qD(tD),
          hooks: {
            vertex: nD(JD[eD]),
            surface: nD(JD[eD + 1]),
            light: nD(JD[eD + 2])
          },
          moduleCode: FD[tD],
          sceneDepth: 0 !== (DD & xD),
          sunShadow: 0 !== (DD & uD),
          airShadow: 0 !== (DD & pD),
          movesVertices: 0 !== (DD & dD),
          discards: 0 !== (DD & zD),
          sky: 0 !== (DD & yD) ? kD.n : 0 !== (DD & hD) ? kD.j : null,
          noise: 0 !== (DD & rD),
          stars: 0 !== (DD & GD),
          texel: 0 !== (DD & BD),
          skyCells: 0 !== (DD & LD),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FD[tD]),
          reads: {
            vertex: cD(jD[2 * tD]),
            fragment: cD(jD[2 * tD + 1])
          },
          ...SD ? {
            retryModuleCode: SD
          } : {}
        }
      }))
    }
  },
  41572: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => xD,
      D: () => LD,
      E: () => rD,
      F: () => GD,
      G: () => BD,
      d: () => sD,
      h: () => kD,
      i: () => hD,
      l: () => eD,
      m: () => SD,
      p: () => zD,
      s: () => jD,
      t: () => UD,
      u: () => pD,
      x: () => dD,
      y: () => uD
    });
    const kD = 3,
      sD = 0,
      UD = 1,
      xD = 2,
      dD = {
        uniform: 3,
        Vt: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      uD = 10,
      pD = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      zD = {
        texture: 14,
        sampler: 15
      },
      jD = 256,
      tD = "BloxdPackInputs",
      eD = "bloxdPackInputs",
      yD = [{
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
      hD = 80;

    function rD() {
      const DD = yD.map((DD => {
          let {
            name: JD,
            type: FD
          } = DD;
          return `    ${JD}: ${FD},\n`
        })).join(""),
        JD = `@group(${kD})`,
        FD = zD;
      return `struct ${tD} {\n${DD}}\n${JD} @binding(${sD}) var<uniform> ${eD}: ${tD};\n${JD} @binding(${FD.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JD} @binding(${FD.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function GD() {
      const DD = new Uint8Array(jD * jD * 4);
      for (let JD = 0; JD < DD.length; JD++) {
        let FD = JD ^ JD >>> 16;
        FD = Math.imul(FD, 2146121005), FD ^= FD >>> 15, FD = Math.imul(FD, 2221713035), DD[JD] = (FD ^ FD >>> 16) >>> 24
      }
      return DD
    }

    function BD(DD, JD) {
      const FD = new DataView(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hD),
        [kD, sD, UD, xD, dD, uD] = yD;
      FD.setFloat32(kD.offset, JD.seconds, !0), FD.setUint32(sD.offset, JD.lit ? 1 : 0, !0);
      for (let pD = 0; pD < 3; pD++) FD.setInt32(UD.offset + 4 * pD, JD.renderOffset[pD], !0), FD.setFloat32(xD.offset + 4 * pD, JD.sunDirection[pD], !0), FD.setFloat32(dD.offset + 4 * pD, JD.eyePosition[pD], !0), FD.setFloat32(uD.offset + 4 * pD, JD.shadowDirection[pD], !0)
    }

    function LD(DD) {
      const JD = new Uint32Array(Math.max(1, DD.length));
      return DD.forEach(((DD, FD) => {
        let {
          id: kD,
          rotation: sD
        } = DD;
        JD[FD] = 65535 & kD | (3 & sD) << 16
      })), JD
    }
    const SD = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41625: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      e: () => UD,
      h: () => uD,
      k: () => xD,
      o: () => sD
    });
    const kD = /^alloc_failed (\d+) bytes$/;

    function sD(DD, JD) {
      return UD(DD, JD) ? `trap=alloc_failed ${JD} bytes` : `trap=${DD}`
    }

    function UD(DD, JD) {
      return "unreachable" === DD && JD > 0
    }

    function xD(DD, JD, FD) {
      const kD = function(DD) {
        return DD instanceof WebAssembly.RuntimeError ? /unreachable/i.test(DD.message) ? "unreachable" : /out of bounds/i.test(DD.message) ? "out_of_bounds" : "runtime_error" : (DD instanceof RangeError || DD instanceof Error && "InternalError" === DD.name) && /call stack|recursion/i.test(DD.message) ? "stack_overflow" : "js_error"
      }(DD);
      if ("unreachable" !== kD) return {
        kind: kD,
        panic: null,
        refusedBytes: 0
      };
      const sD = JD(),
        UD = FD();
      return {
        kind: kD,
        panic: UD > 0 ? null : sD,
        refusedBytes: UD
      }
    }
    const dD = 300;

    function uD(DD) {
      return DD.replace(/\s*\n\s*/g, " / ").slice(0, dD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);