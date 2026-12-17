export const id = 200;
export const ids = [200];
export const modules = {
  38634: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      e: () => HO
    });
    var TO = MO(901),
      SO = MO(38638);

    function HO() {
      var OO;
      return null !== (OO = (0, TO.u)()) && void 0 !== OO ? OO : "unknown"
    }

    function IO(OO, DO, MO, TO, HO) {
      const IO = null === DO ? "untimed" : `${Math.round(DO)} ms`;
      return `frames stalled, ${MO}, gpu ${(0,SO.b)(HO)}, blocking ${IO}, drawn ${Math.round(OO)} ms apart, timers ${TO.timers}, timer gap ${Math.round(TO.longestGapMs)} ms`
    }
  },
  12880: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      f: () => kO,
      g: () => IO,
      j: () => QO,
      l: () => LO,
      p: () => zO,
      r: () => gO
    });
    var TO = MO(861),
      SO = MO(7078);

    function HO(OO) {
      return IO(OO) === TO.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function IO(OO) {
      return "object" === typeof OO && null !== OO ? OO.code : void 0
    }
    const uO = new Set([TO.d.failedConnectionArgs.code, TO.d.failedConnectionArgs2.code, TO.d.failedConnectionArgs4.code, TO.d.failedConnectionArgs5.code]);

    function kO(OO) {
      return "refused" === (null === OO || void 0 === OO ? void 0 : OO.at) && uO.has(OO.code)
    }
    let aO = 0;

    function QO() {
      return aO++, 1 === aO ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function LO(OO) {
      var DO;
      return null !== (DO = Object.keys(SO.e).find((DO => SO.e[DO] === OO))) && void 0 !== DO ? DO : null
    }

    function gO(OO) {
      return "notWhitelisted" === OO ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const zO = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38638: (OO, DO, MO) => {
    function TO(OO) {
      return String(OO).replace(/\d/g, (OO => String.fromCharCode(97 + Number(OO))))
    }
    MO.d(DO, {
      b: () => TO
    })
  },
  41532: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      e: () => IO
    });
    var TO = MO(41517);
    const SO = ["boot", "core_ready", "joined"];
    class HO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = OO, this.frames = DO, this.onOver = MO, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = OO, this.step = MO, this.stepAtMs = OO, DO || this.show(OO), !0)
      }
      reach(OO, DO) {
        !this.open || SO.indexOf(OO) <= SO.indexOf(this.step) || (this.step = OO, this.stepAtMs = DO, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(DO - this.visibleFromMs, 0), this.visibleFromMs = DO, this.gap.restart(DO)))
      }
      pageShown(OO) {
        this.open && null === this.visibleFromMs && this.show(OO)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(OO, DO) {
        var MO, TO, SO, HO;
        const IO = this.startMs;
        if (null === IO || this.over) return null;
        const uO = null === this.visibleFromMs ? 0 : Math.max(DO - this.visibleFromMs, 0);
        if (this.visibleMs + uO < 2e3) return "hidden" !== OO ? this.done() : null !== this.visibleFromMs && (this.hide(DO), this.hides++), null;
        const kO = null === this.visibleFromMs ? null : this.gap.seen(DO),
          aO = {
            end: OO,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + uO,
            visibleMs: this.visibleMs + uO,
            waitedMs: Math.max(DO - IO, 0),
            stepWaitedMs: Math.max(DO - this.stepAtMs, 0),
            hides: this.hides,
            page: null === kO ? "" : this.gap.words(!1, DO),
            seenMs: null !== (MO = null === kO || void 0 === kO ? void 0 : kO.spanMs) && void 0 !== MO ? MO : 0,
            rafs: null !== (TO = null === kO || void 0 === kO ? void 0 : kO.rafs) && void 0 !== TO ? TO : 0,
            timers: null !== (SO = null === kO || void 0 === kO ? void 0 : kO.timers) && void 0 !== SO ? SO : 0,
            timerGapMs: null !== (HO = null === kO || void 0 === kO ? void 0 : kO.longestGapMs) && void 0 !== HO ? HO : 0
          };
        return this.done(), aO
      }
      show(OO) {
        this.visibleFromMs = OO, this.gap.restart(OO), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(OO) {
        if (null === this.visibleFromMs) return;
        const DO = Math.max(OO - this.visibleFromMs, 0);
        this.visibleMs += DO, this.stepVisibleMs += DO, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function IO(OO, DO) {
      const MO = [
        ["", `boot unshown, ${OO.step}, ended ${OO.end}`], ...DO.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...DO.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === DO.videoAd ? [] : [
          [", ", `ad:${DO.videoAd}`]
        ],
        [", ", `step visible ${(0,TO.p)(OO.stepVisibleMs)}`],
        [", ", `visible ${(0,TO.p)(OO.visibleMs)}`], ...OO.page.split(" ").filter((OO => "" !== OO)).map(((OO, DO) => [0 === DO ? ", " : " ", OO])), [", ", `waited ${(0,TO.p)(OO.waitedMs)}`], ...OO.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, TO.j)(MO)
    }
  },
  41557: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => aO,
      i: () => uO,
      j: () => HO
    });
    var TO = MO(861),
      SO = MO(3392);

    function HO(OO) {
      const DO = OO.endsWith(TO.i);
      return {
        text: (DO ? OO.slice(0, -TO.i.length) : OO) || null,
        dropsCache: DO
      }
    }
    const IO = "Either your internet isn't working or this is a bug.";

    function uO(OO, DO) {
      const MO = aO(OO);
      return null !== MO.name && "" === TO.d[MO.name].text && null !== DO ? DO : MO.reason
    }
    const kO = "You were removed from the game.";

    function aO(OO) {
      var DO;
      let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const HO = null !== (DO = Object.keys(TO.d).find((DO => TO.d[DO].code === OO))) && void 0 !== DO ? DO : null;
      if (null === HO) return {
        code: OO,
        name: HO,
        reason: null !== MO && void 0 !== MO ? MO : `${IO}\nCode: ${OO}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: uO,
        canReconnect: aO = !1
      } = TO.d[HO], QO = OO === TO.d.outdatedVersion.code || OO === TO.d.loadRecaptchaError.code;
      return {
        code: OO,
        name: HO,
        reason: "" !== uO ? uO : null !== MO && void 0 !== MO ? MO : OO === TO.d.gameOrPluginKick.code ? kO : `Code: ${OO}`,
        canReconnect: aO,
        automaticallyReconnect: (0, SO.r)(OO),
        requiresRefresh: QO
      }
    }
  },
  41494: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      h: () => QO,
      k: () => IO,
      m: () => SO,
      o: () => uO,
      r: () => aO
    });
    class TO extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function SO(OO) {
      return OO instanceof RangeError && /call stack/i.test(OO.message) || OO instanceof Error && "InternalError" === OO.name && /recursion/i.test(OO.message)
    }
    const HO = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function IO(OO) {
      var DO;
      return OO instanceof WebAssembly.RuntimeError || OO instanceof TO || SO(OO) && HO.test(null !== (DO = OO.stack) && void 0 !== DO ? DO : "")
    }

    function uO(OO, DO) {
      if (IO(OO)) throw OO;
      console.error(DO, OO)
    }

    function kO(OO, DO, MO, SO, HO) {
      if (DO % SO !== 0 || DO + MO > OO.byteLength) throw new TO(`${HO}: ${MO} bytes at ${DO}, ${SO}-aligned, outside ${OO.byteLength} bytes of memory`)
    }

    function aO(OO, DO, MO, TO, SO) {
      return 0 === MO ? null : (kO(DO, MO, TO * OO.BYTES_PER_ELEMENT, OO.BYTES_PER_ELEMENT, SO), new OO(DO, MO, TO))
    }

    function QO(OO, DO, MO, TO, SO) {
      return 0 === DO ? null : (kO(OO, DO, MO, TO, SO), new DataView(OO, DO, MO))
    }
  },
  41606: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = {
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
  41471: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => EO,
      i: () => PO,
      l: () => gO,
      p: () => LO
    });
    const TO = 2e3,
      SO = "unavailable";
    let HO = () => Promise.resolve().then((() => MO(2390))),
      IO = null,
      uO = null,
      kO = aO();

    function aO() {
      let OO = () => {};
      return {
        promise: new Promise((DO => {
          OO = () => {
            DO(null)
          }
        })),
        resolve: OO
      }
    }

    function QO() {
      if (null === IO) {
        const OO = HO();
        IO = OO, OO.then((DO => {
          IO === OO && (uO = DO)
        }), (() => {
          IO === OO && (IO = null)
        }))
      }
      return IO
    }

    function LO() {
      QO().catch((() => {}))
    }

    function gO() {
      kO.resolve()
    }

    function zO(OO, DO, MO, TO) {
      if (null === OO) return {
        errorKind: DO,
        fingerprint: SO,
        dedupe: `${DO}|${TO}`
      };
      const {
        fingerprint: HO
      } = OO.clientErrorKey(DO, MO, TO);
      return {
        errorKind: DO,
        fingerprint: HO,
        dedupe: HO
      }
    }

    function EO(OO, DO, MO, TO) {
      return null === uO ? TO ? (LO(), zO(null, OO, DO, MO)) : null : zO(uO, OO, DO, MO)
    }
    async function PO(OO, DO, MO) {
      let SO;
      const HO = new Promise((OO => {
        SO = setTimeout((() => {
          OO(null)
        }), TO)
      }));
      try {
        return zO(await Promise.race([QO(), HO, kO.promise]), OO, DO, MO)
      } catch {
        return zO(null, OO, DO, MO)
      } finally {
        clearTimeout(SO)
      }
    }
  },
  41468: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      BUILT_IN_ANIMATIONS_SITE: () => MD,
      CAMERA_DIRECTOR_SITE: () => kD,
      CORE_ERRORS_SITE: () => FO,
      EVENT_OVERFLOW_SITE: () => DD,
      FIRST_VIEW_SITE: () => HD,
      GraphicsLostError: () => aM,
      HIDDEN_KILL_RETRY_WORDS: () => HT,
      JOIN_SITE: () => oO,
      LEAVE_SITE: () => vO,
      MAIN_THREAD_SITE: () => ID,
      MODEL_FEED_SITE: () => VO,
      MODEL_POOL_SITE: () => bO,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => gD,
      NON_FATAL_REPORTS_PER_SESSION: () => fD,
      PIXEL_N_CHANGE_MEASUREMENT: () => vM,
      PREVIEW_ANIMATIONS_SITE: () => OD,
      QUALITY_STEPS_SITE: () => aD,
      RENDER_RELOAD_SITE: () => nO,
      REQUEST_DEVICE_SITE: () => uD,
      TEXTURE_NAMES_SITE: () => GO,
      TEXTURE_PACK_FEED_SITE: () => TD,
      TEXTURE_PACK_SWAP_SITE: () => SD,
      TurnstilePageError: () => ZM,
      WASM_LOAD_SITE: () => tO,
      countRenderLost: () => aT,
      crashError: () => rD,
      crashReportsSettled: () => bD,
      deviceLossFields: () => MM,
      deviceLossWords: () => ST,
      flushCrashReports: () => vD,
      joinFailureCode: () => KM,
      loadRecoveryCode: () => EM,
      lokiTransport: () => PD,
      modelFailureCode: () => yM,
      readTrap: () => HM,
      renderLoss: () => kT,
      renderReloadMessage: () => IT,
      reportBootUnshown: () => tM,
      reportCameraDirectorFault: () => nM,
      reportCoreErrors: () => OM,
      reportCrash: () => cD,
      reportDataLoadFailure: () => PT,
      reportDisconnect: () => jM,
      reportDroppedRequiredLimits: () => xM,
      reportEventOverflow: () => dM,
      reportFirstViewNoTerrain: () => mM,
      reportFirstViewUnshown: () => FM,
      reportGlOpenReload: () => XM,
      reportLightFault: () => rM,
      reportLoadRecovery: () => PM,
      reportLoadReload: () => wM,
      reportMainStall: () => oM,
      reportMemoryShed: () => JM,
      reportModelFailure: () => iM,
      reportModelPoolFailure: () => YM,
      reportModelsModuleRetry: () => WM,
      reportNoBackendRetry: () => gM,
      reportPageJoinFailure: () => sM,
      reportPixelNChange: () => VM,
      reportReconnectGaveUp: () => eM,
      reportRenderRecovery: () => FD,
      reportRenderReload: () => gT,
      reportReplayFault: () => GM,
      reportStaleBuildReload: () => XT,
      reportStoppedCore: () => uM,
      reportTerrainTextureFailure: () => zT,
      reportTexturePackFeedLoadFailure: () => NM,
      reportTexturePackKeptOut: () => lM,
      reportUnstreamedCoreLoad: () => CM,
      reportUnusedSeat: () => RM,
      reportWorkerLost: () => qM,
      reportWorkerStartTimeout: () => bM,
      reportWorldgenGaveUp: () => cM,
      reportWorldgenLoadFailure: () => fM,
      reportWorldgenWorkerLost: () => hM,
      resetCrashReports: () => GD,
      setCrashAdPreload: () => AD,
      setCrashBackend: () => sD,
      setCrashCoreRecycles: () => RD,
      setCrashScreen: () => CD,
      setCrashTransport: () => pD,
      showCrash: () => IM,
      showJoinFailure: () => UM,
      showUnsupported: () => QM,
      unknownSkyWords: () => nD,
      unsupportedCrashScreen: () => LM,
      warmCrashCounts: () => BD
    });
    var TO = MO(685),
      SO = MO(107),
      HO = MO(850),
      IO = MO(1779),
      uO = MO(1627),
      kO = MO(2412),
      aO = MO(901),
      QO = MO(6936),
      LO = MO(2403),
      gO = MO(6686),
      zO = MO(41471),
      EO = MO(7734),
      PO = MO(41476),
      xO = MO(38638),
      XO = MO(3392),
      pO = MO(38634),
      wO = MO(6862),
      CO = MO(761),
      ZO = MO(732),
      KO = MO(3396),
      UO = MO(9472),
      sO = MO(1093),
      AO = MO(41490),
      RO = MO(41517),
      jO = MO(41532),
      eO = MO(41535),
      yO = MO(41539),
      iO = MO(41548),
      YO = MO(41446),
      WO = MO(3330),
      fO = MO(3338),
      NO = MO(41583),
      lO = MO(41525),
      dO = MO(41601),
      qO = MO(41615),
      hO = MO(6152),
      rO = MO(41623),
      cO = MO(41394),
      JO = MO(41164),
      BO = MO(41627);
    const mO = "[bloxd-wasm-client]",
      FO = "coreErrors",
      tO = "wasmLoad",
      oO = "join",
      vO = "leave",
      VO = "modelFeed",
      bO = "modelWorkerPool",
      GO = "textureNames",
      nO = "renderReload",
      OD = "previewAnimations",
      DD = "eventOverflow",
      MD = "builtInAnimations",
      TD = "texturePackFeed",
      SD = "texturePackSwap",
      HD = "firstView",
      ID = "mainThread",
      uD = "requestDevice",
      kD = "cameraDirector",
      aD = "qualitySteps",
      QD = 300,
      LD = 64,
      gD = 8;
    let zD = 0;
    const ED = new Set,
      PD = (OO, DO) => {
        const MO = jD[OO.kind],
          TO = {
            backend: ZD,
            adPreload: KD,
            coreRecycles: UD
          };
        if (null === MO) return void xD(OO, DO, TO, null);
        const SO = (0, zO.e)(MO, OO.message, OO.code, OO.fatal);
        null === SO ? oD("Loki", (async () => {
          xD(OO, DO, TO, await (0, zO.i)(MO, OO.message, OO.code))
        })) : xD(OO, DO, TO, SO)
      };

    function xD(OO, DO, MO, TO) {
      let {
        backend: SO,
        adPreload: HO,
        coreRecycles: IO
      } = MO;
      const {
        kind: kO,
        code: aO,
        site: QO,
        fatal: gO,
        details: zO
      } = OO;
      if (!gO)
        if (null === TO || (0, LO.d)(TO.errorKind) || ED.has(TO.dedupe)) {
          if (zD >= gD) return;
          zD++
        } else ED.add(TO.dedupe);
      const EO = {
        ...zO,
        kind: kO,
        code: aO,
        site: QO,
        fatal: String(gO),
        backend: SO
      };
      HO && (EO.adPreload = "true"), IO > 0 && (EO.coreRecycles = String(IO)), null !== TO && (EO.errorKind = TO.errorKind, EO.fingerprint = TO.fingerprint), DO instanceof Error && "string" === typeof DO.stack && (EO.causeStack = DO.stack.slice(0, 2e3)), (0, uO.Jw)(rD(OO, DO), EO)
    }
    let XD = PD;

    function pD(OO) {
      const DO = XD;
      return XD = OO, DO
    }
    let wD = () => {};

    function CD(OO) {
      const DO = wD;
      return wD = OO, DO
    }
    let ZD = "unpicked",
      KD = !1,
      UD = 0;

    function sD(OO) {
      ZD = OO
    }

    function AD(OO) {
      KD = OO
    }

    function RD(OO) {
      UD = OO
    }
    const jD = {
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
      eD = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      yD = new Set(["unstreamedLoad"]),
      iD = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function YD(OO) {
      return iD.has(OO) || yD.has(OO)
    }
    let WD = !1;
    const fD = 20,
      ND = new Map;
    let lD = 0,
      dD = 0;
    const qD = new Set,
      hD = new Set;

    function rD(OO, DO) {
      const MO = Object.assign(new Error(`${OO.code}: ${OO.message}`), {
        name: "WasmClientCrash",
        cause: null !== DO && void 0 !== DO ? DO : void 0
      });
      return DO instanceof Error && DO.stack && (MO.stack = DO.stack), MO
    }

    function cD(OO) {
      var DO, TO;
      const {
        kind: SO,
        code: HO,
        site: IO,
        fatal: uO,
        message: aO,
        error: QO
      } = OO, LO = !1 !== OO.toTransport && !yD.has(SO), gO = !uO && LO && !iD.has(SO), zO = {
        kind: SO,
        code: HO,
        site: IO,
        fatal: uO,
        message: aO,
        details: null !== (DO = OO.details) && void 0 !== DO ? DO : {}
      }, EO = `${HO}@${IO}${void 0===OO.instance?"":`#${OO.instance}`}${uO?"!":""}`, PO = (null !== (TO = ND.get(EO)) && void 0 !== TO ? TO : 0) + 1;
      if (ND.set(EO, PO), 1 === PO && (YD(SO) || tD((() => {
          const DO = OO.countAs;
          void 0 === DO || qD.has(DO.errorKind) ? (0, kO.l)(SO, HO, aO) : (0, kO.i)(DO.errorKind, DO.code, `${DO.error.name}: ${DO.error.message}`)
        }))), void 0 !== OO.countAs && 1 === PO && mD(OO.countAs), PO > 1 ? 0 === (PO & PO - 1) && tD((() => {
          console.warn(`${mO} ${HO} at ${IO} reported ${PO} times`)
        })) : gO && lD >= fD ? tD((() => {
          console.warn(`${mO} ${SO} ${HO} at ${IO}: ${aO} (not sent: the session's ${fD} went)`, zO.details, null !== QO && void 0 !== QO ? QO : "")
        })) : (gO && lD++, function(OO, DO, TO, SO) {
          var HO, IO;
          const {
            kind: uO,
            code: aO,
            site: QO,
            fatal: LO,
            message: gO,
            details: zO
          } = OO;
          tD((() => {
            (LO ? console.error : console.warn)(`${mO} ${uO} ${aO} at ${QO}: ${gO}`, zO, null !== DO && void 0 !== DO ? DO : "")
          }));
          const EO = eD[uO],
            PO = null !== (HO = null !== (IO = jD[uO]) && void 0 !== IO ? IO : EO) && void 0 !== HO ? HO : null;
          SO || null === PO || JD((async () => {
            const {
              reportCappedWasmFailure: DO,
              reportUncappedWasmFailure: TO,
              reportWasmFailure: SO
            } = await MO.e(288).then((() => MO(38625))), HO = iD.has(uO) ? TO : void 0 === EO ? SO : DO, IO = function(OO) {
              let {
                kind: DO,
                site: MO,
                fatal: TO,
                details: SO
              } = OO;
              if ("crash" !== DO) return;
              return {
                ...SO,
                site: MO,
                fatal: String(TO)
              }
            }(OO), QO = () => {
              void 0 === IO ? HO(PO, gO, aO) : HO(PO, gO, aO, IO)
            };
            YD(uO) ? (0, kO.e)(QO) : QO()
          }));
          TO && tD((() => {
            XD(OO, DO)
          }))
        }(zO, QO, LO, void 0 !== OO.countAs)), uO) {
        var xO;
        const DO = null !== (xO = OO.screen) && void 0 !== xO ? xO : {
          text: (0, qO.g)(zO, !0),
          reload: !0,
          stillBlocked: null
        };
        tD((() => {
          wD(DO)
        }))
      }
      return zO
    }

    function JD(OO) {
      oD("counts", (async () => {
        const {
          peekVisitSessionId: DO
        } = await Promise.resolve().then((() => MO(1173)));
        null !== DO() && (await OO(), WD = !0)
      }))
    }

    function BD() {
      Promise.all([Promise.resolve().then((() => MO(1173))), MO.e(288).then((() => MO(38625)))]).catch((OO => {
        console.warn(`${mO} the counts' modules didn't load ahead`, OO)
      }))
    }

    function mD(OO) {
      qD.has(OO.errorKind) || (qD.add(OO.errorKind), JD((async () => {
        const {
          reportClientError: DO
        } = await Promise.resolve().then((() => MO(2386)));
        DO(OO.errorKind, OO.error, OO.code, !0, void 0, OO.fields)
      })))
    }

    function FD(OO, DO) {
      oD("render_lost", (async () => {
        const [{
          reportClientError: TO
        }, {
          CAPPED_COUNTS_VISIT_CAP: SO
        }] = await Promise.all([Promise.resolve().then((() => MO(2386))), MO.e(288).then((() => MO(38625)))]);
        TO("render_lost", DO, OO, !0, SO)
      }))
    }

    function tD(OO) {
      try {
        OO()
      } catch (DO) {
        try {
          console.warn(`${mO} could not send a report`, DO)
        } catch {}
      }
    }

    function oD(OO, DO) {
      try {
        const MO = DO().catch((DO => {
          console.warn(`${mO} could not send the report to ${OO}`, DO)
        })).finally((() => {
          hD.delete(MO)
        }));
        hD.add(MO)
      } catch (MO) {
        console.warn(`${mO} could not send the report to ${OO}`, MO)
      }
    }
    async function vD(OO) {
      let DO;
      (0, zO.l)();
      const MO = new Promise((MO => {
        DO = setTimeout(MO, OO)
      }));
      await Promise.race([VD(), MO]), clearTimeout(DO)
    }
    async function VD() {
      if (await Promise.allSettled([...hD]), WD) try {
        const {
          flushClientAnalyticsEvents: OO
        } = await Promise.resolve().then((() => MO(1981)));
        await OO()
      } catch (OO) {
        console.warn(`${mO} could not send the counts`, OO)
      }
    }
    async function bD() {
      for (; hD.size > 0;) await Promise.allSettled([...hD])
    }

    function GD() {
      ND.clear(), lD = 0, WD = !1, zD = 0, ED.clear(), dD = 0, qD.clear(), (0, PO.U)()
    }

    function nD(OO) {
      const DO = "object" === typeof OO && null !== OO ? OO.type : OO;
      return "string" !== typeof DO ? "sky not named" : `sky ${JSON.stringify(Array.from(DO).slice(0,LD).join(""))}`
    }

    function OM(OO, DO, MO, TO, SO) {
      dD += DO;
      for (const {
          code: kO,
          detail: aO
        }
        of OO) {
        var HO, IO, uO;
        const OO = (0, EO.be)(kO),
          DO = (0, PO.v)(kO, aO),
          LO = DO || (0, PO.o)(kO, aO),
          gO = (0, PO.H)(kO, aO),
          zO = DO ? "CORE-RenderPreviewLinkPending" : LO ? "CORE-RenderLinkPending" : null !== gO ? (0, PO.E)(gO) : `CORE-${OO}`,
          XO = (0, PO.l)(kO, aO),
          pO = null === TO || void 0 === TO ? void 0 : TO(kO, aO),
          wO = void 0 !== (null === XO || void 0 === XO ? void 0 : XO.gpuDetails),
          CO = wO ? null === (HO = (0, ZO.x)()) || void 0 === HO ? void 0 : HO.renderer : void 0,
          KO = wO ? ` ${(0,PO.M)()}` : "",
          UO = Array.from([CO && `gpu ${(0,xO.b)(CO)}`, pO].filter(Boolean).join("; ")).slice(0, QD).join(""),
          sO = `core error ${OO}${null!==(IO=null===XO||void 0===XO?void 0:XO.words)&&void 0!==IO?IO:""}${KO}${UO?`: ${UO}`:""}`,
          AO = {
            errorCode: String(kO),
            detail: String(aO),
            droppedBefore: String(dD),
            wasmBuild: MO.wasm,
            clientVersion: MO.client,
            ...null === XO || void 0 === XO ? void 0 : XO.gpuDetails,
            ...MM(kO, aO)
          };
        if ((0, PO.B)(kO, aO) && (0, QO.g)(), (0, PO.x)(kO, aO)) {
          const OO = (0, PO.V)(kO, aO, PO.e);
          null !== OO && (0, QO.d)(OO);
          const DO = (0, PO.V)(kO, aO, PO.i);
          null !== DO && (0, QO.f)(DO), tD((() => {
            console.info(`${mO} coreError ${zO}: ${sO} (not sent: a session's underwater twins note, no failure)`, AO)
          }))
        } else null !== XO && (0, PO.S)(XO) ? tD((() => {
          console.warn(`${mO} coreError ${zO}: ${sO} (not sent: the session's render warnings of its kind went)`, AO)
        })) : DM(kO) ? tD((() => {
          console.warn(`${mO} coreError ${zO}: ${sO} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, AO)
        })) : cD({
          kind: LO || "recovered" === gO ? "recovered" : SM(kO, aO),
          code: zO,
          site: FO,
          fatal: !1,
          message: sO,
          details: AO,
          instance: null !== (uO = null === XO || void 0 === XO ? void 0 : XO.instance) && void 0 !== uO ? uO : TM(kO, aO, SO)
        })
      }
    }

    function DM(OO) {
      if (OO !== EO.I.AudioUnknownSound && OO !== EO.I.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: DO,
        lobbyName: MO
      } = (0, IO.b)();
      return null !== DO && (!!(0, TO.m)(DO) || OO === EO.I.AudioUnknownSound && (0, SO.d)(DO, MO))
    }

    function MM(OO, DO) {
      if (OO !== EO.I.RenderDeviceLost) return;
      const MO = DO >>> EO.R.LINKS_IN_FLIGHT_SHIFT & EO.R.LINKS_IN_FLIGHT_MAX,
        TO = DO >>> EO.R.OLDEST_LINK_SHIFT & EO.R.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(MO),
        oldestLinkMs: String(TO * EO.R.OLDEST_LINK_UNIT_MS)
      }
    }

    function TM(OO, DO, MO) {
      if (OO === EO.I.RenderDeviceLost) return null !== MO && void 0 !== MO ? MO : 0 !== (DO & EO.R.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function SM(OO, DO) {
      return OO === EO.I.JobsHeapGaveUp ? "meshHeap" : (0, PO.s)(OO, DO) ? "linksReadAfterView" : (0, PO.n)(OO, DO) ? "linkCensus" : "coreError"
    }

    function HM(OO) {
      return (0, rO.h)(OO instanceof cO.d ? OO.trap : OO, WO.A, WO.ab)
    }

    function IM(OO, DO, MO) {
      return kM(OO, DO, MO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function uM(OO, DO, MO) {
      return kM(OO, DO, MO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function kM(OO, DO, MO, TO, SO) {
      let {
        memoryDetails: HO = {},
        memoryStep: IO
      } = TO;
      const {
        code: uO,
        details: kO,
        message: aO
      } = (0, AO.B)(OO, DO), QO = [];
      Object.assign(kO, (0, JO.e)(OO.error)), null !== MO && (kO.trapKind = MO.kind, null !== MO.panic && (kO.panic = (0, rO.d)(MO.panic)), MO.refusedBytes > 0 && (kO.refusedAllocation = String(MO.refusedBytes)), QO.push((0, rO.k)(MO.kind, MO.refusedBytes))), void 0 !== IO && QO.push(`memory=${IO}`);
      const LO = OO.error instanceof aM;
      return cD({
        kind: "crash",
        code: uO,
        site: OO.site,
        fatal: SO,
        message: [...QO, aO].join("; "),
        details: {
          ...kO,
          ...HO,
          ...void 0 === IO ? {} : {
            memoryStep: IO
          }
        },
        error: OO.error,
        screen: LO ? LM("graphicsLost") : void 0 !== IO ? LM("memory") : void 0
      })
    }
    class aM extends Error {}

    function QM(OO, DO, MO) {
      return cD({
        kind: "unsupported",
        code: DO,
        site: tO,
        fatal: !0,
        message: MO,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: OO,
          status: DO
        },
        screen: LM(OO)
      })
    }

    function LM(OO) {
      const DO = (0, HO.s)(CO.siteUsed),
        MO = (0, qO.v)(OO, DO),
        TO = "noContext" === OO || "graphicsLost" === OO ? (0, qO.n)(OO, DO) : null;
      return {
        text: MO,
        reload: "general:tryAgain" === MO.confirm,
        stillBlocked: TO
      }
    }

    function gM(OO, DO, MO) {
      return cD({
        kind: "recovered",
        code: "reprobed" === OO ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: tO,
        fatal: !1,
        message: MO,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: DO,
          step: OO
        }
      })
    }
    const zM = 9;

    function EM(OO) {
      const DO = "recovered" === OO.outcome ? "recovered" : "gave_up",
        MO = "load" === OO.step ? `wasm_load_${DO}${OO.oom?"_oom":""}` : `no_context_${DO}`;
      return "recovered" === OO.outcome ? `${MO}_t${Math.min(OO.tries,zM)}` : "load" === OO.step ? `${MO}_${OO.stage}` : MO
    }

    function PM(OO) {
      const {
        step: DO,
        outcome: MO,
        tries: TO,
        detail: SO,
        details: HO = {}
      } = OO, IO = "load" === OO.step ? {
        stage: OO.stage,
        ...OO.oom ? {
          oom: "true"
        } : {}
      } : {};
      return cD({
        kind: "recovered",
        code: EM(OO),
        site: tO,
        fatal: !1,
        message: SO,
        details: {
          ...HO,
          step: DO,
          outcome: MO,
          tries: String(TO),
          ...IO
        }
      })
    }

    function xM(OO) {
      return cD({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: uD,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: OO.join(",")
        }
      })
    }

    function XM(OO) {
      return cD({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: tO,
        fatal: !1,
        message: OO
      })
    }
    const pM = "reload=wasm";

    function wM(OO, DO, MO) {
      return cD({
        kind: "unsupported",
        code: DO,
        site: tO,
        fatal: !1,
        message: [pM, MO].join("; "),
        details: {
          cause: OO,
          status: DO,
          fallback: "wasmReload"
        }
      })
    }

    function CM() {
      const {
        code: OO,
        message: DO
      } = hO.d;
      return cD({
        kind: "unstreamedLoad",
        code: OO,
        site: tO,
        fatal: !1,
        message: DO
      })
    }
    class ZM extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function KM(OO) {
      return OO instanceof yO.i ? 0 === OO.code ? "JOIN-matchmake" : `JOIN-${OO.code}` : OO instanceof yO.c ? 0 === OO.code ? `JOIN-${OO.stage}` : `JOIN-${OO.stage}-${OO.code}` : OO instanceof eO.e ? "JOIN-gameCode" : OO instanceof ZM ? "JOIN-turnstilePage" : OO instanceof yO.t ? "JOIN-trafficCheck" : OO instanceof UO.g ? "JOIN-timeout" : "JOIN-network"
    }

    function UM(OO, DO) {
      const MO = (0, JO.l)(OO),
        TO = {
          wasmBuild: DO.wasm,
          clientVersion: DO.client
        },
        SO = OO instanceof ZM ? {
          text: (0, qO.r)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        HO = (0, iO.h)(OO),
        IO = "expected" !== HO;
      return cD({
        kind: "join",
        code: KM(OO),
        site: oO,
        fatal: !0,
        message: MO,
        details: TO,
        error: OO,
        screen: SO,
        toTransport: IO,
        instance: HO
      })
    }

    function sM(OO, DO, MO) {
      var TO;
      const SO = (0, iO.h)(OO),
        HO = {
          cause: (OO instanceof yO.c || OO instanceof yO.i) && null !== (TO = OO.serverText) && void 0 !== TO ? TO : "",
          sinceJoinStart: (0, KO.d)(MO.sinceJoinStartMs),
          game: MO.game,
          ...(0, KO.h)(),
          wasmBuild: DO.wasm,
          clientVersion: DO.client
        };
      return cD({
        kind: "pageJoin",
        code: KM(OO),
        site: oO,
        fatal: !1,
        message: (0, JO.l)(OO),
        details: HO,
        error: OO,
        toTransport: "unrecognised" === SO,
        instance: SO
      })
    }
    const AM = {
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

    function RM(OO, DO) {
      let {
        unused: MO,
        answered: TO,
        vY: SO
      } = OO;
      const {
        code: HO,
        message: IO
      } = AM[MO], uO = {
        unused: MO,
        answered: String(TO),
        vY: String(SO),
        wasmBuild: DO.wasm,
        clientVersion: DO.client
      };
      return cD({
        kind: "seat",
        code: HO,
        site: oO,
        fatal: !1,
        message: IO,
        details: uO
      })
    }

    function jM(OO, DO, MO) {
      var TO;
      let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (TO = OO.name) && void 0 !== TO ? TO : String(OO.code);
      const HO = {
          closeCode: String(OO.code),
          recognised: String(null !== OO.name),
          closeReason: MO.closeReason,
          sinceJoined: (0, KO.d)(MO.sinceJoinedMs),
          game: MO.game,
          ...(0, KO.h)(),
          wasmBuild: DO.wasm,
          clientVersion: DO.client
        },
        IO = null === OO.name && !(0, KO.g)(OO.code);
      return cD({
        kind: "disconnect",
        code: SO,
        site: vO,
        fatal: !1,
        message: "Left room",
        details: HO,
        toTransport: IO
      })
    }

    function eM(OO, DO) {
      const MO = {
        ...(0, XO.v)(OO),
        wasmBuild: DO.wasm,
        clientVersion: DO.client
      };
      return cD({
        kind: "disconnect",
        code: `reconnect-${(0,XO.s)(OO)}`,
        site: oO,
        fatal: !1,
        message: "Reconnect failed",
        details: MO
      })
    }

    function yM(OO) {
      return OO.error instanceof fO.g ? `MODEL-${OO.error.status}` : OO.error instanceof NO.g ? "MODEL-ring" : "MODEL-network"
    }

    function iM(OO, DO) {
      const MO = yM(OO),
        TO = `model file ${OO.file} ${OO.startup?"(startup) ":""}could not load`,
        SO = {
          file: String(OO.file),
          url: OO.url,
          wasmBuild: DO.wasm,
          clientVersion: DO.client
        };
      return cD({
        kind: OO.startup ? "model" : "modelLate",
        code: MO,
        site: VO,
        fatal: OO.startup,
        message: TO,
        details: SO,
        error: OO.error
      })
    }

    function YM(OO, DO) {
      const MO = {
        wasmBuild: DO.wasm,
        clientVersion: DO.client
      };
      return cD({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: bO,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: MO,
        error: OO
      })
    }

    function WM(OO, DO, MO) {
      const TO = {
        delayMs: String(DO),
        wasmBuild: MO.wasm,
        clientVersion: MO.client
      };
      OO instanceof fO.g && (TO.status = String(OO.status));
      return cD({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: bO,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: TO,
        error: OO
      })
    }

    function fM(OO, DO) {
      const MO = {
        wasmBuild: DO.wasm,
        clientVersion: DO.client
      };
      return cD({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: AO.w,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: MO,
        error: OO
      })
    }

    function NM(OO, DO) {
      const MO = {
        wasmBuild: DO.wasm,
        clientVersion: DO.client
      };
      return cD({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: TD,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: MO,
        error: OO
      })
    }

    function lM(OO, DO, MO, TO) {
      const SO = {
        wasmBuild: TO.wasm,
        clientVersion: TO.client
      };
      return cD({
        kind: "texturePackKeptOut",
        code: (0, gO.g)("wasm", OO, DO),
        site: SD,
        fatal: !1,
        message: DO.detail,
        details: SO,
        error: MO
      })
    }

    function dM(OO, DO) {
      const {
        frames: MO,
        acks: TO,
        mask: SO,
        outcome: HO
      } = OO, IO = {
        frames: String(MO),
        acks: String(TO),
        mask: String(SO),
        outcome: null !== HO && void 0 !== HO ? HO : "resynced",
        wasmBuild: DO.wasm,
        clientVersion: DO.client
      };
      return cD({
        kind: "recovered",
        code: "rejoined" === HO ? "CORE-eventOverflowRejoin" : "failed" === HO ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: DD,
        fatal: !1,
        message: `the event buffer refused records in ${MO} frames`,
        details: IO
      })
    }

    function qM(OO, DO, MO) {
      return cD({
        kind: "recovered",
        code: "CORE-workerLost",
        site: OO,
        fatal: !1,
        message: `a ${OO} worker was lost`,
        details: {
          reason: DO,
          wasmBuild: MO.wasm,
          clientVersion: MO.client
        }
      })
    }

    function hM(OO, DO, MO, TO) {
      const SO = {
          reason: OO,
          pageBuild: TO.build,
          pageAgeMin: String(Math.floor(TO.ageMs / 6e4)),
          wasmBuild: MO.wasm,
          clientVersion: MO.client
        },
        HO = DO ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return cD({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: AO.w,
        fatal: !1,
        message: HO,
        details: SO
      })
    }

    function rM(OO, DO, MO) {
      const TO = {
        wasmBuild: MO.wasm,
        clientVersion: MO.client
      };
      return cD({
        kind: "recovered",
        code: OO,
        site: AO.m,
        fatal: !1,
        message: DO,
        details: TO
      })
    }

    function cM(OO, DO) {
      const MO = {
        lastReason: OO,
        wasmBuild: DO.wasm,
        clientVersion: DO.client
      };
      return cD({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: AO.w,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: MO
      })
    }

    function JM(OO, DO, MO) {
      return cD({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: AO.l,
        fatal: !1,
        message: `${(0,YO.p)(OO)}: the session shed load`,
        details: {
          cause: OO,
          ...DO,
          wasmBuild: MO.wasm,
          clientVersion: MO.client
        }
      })
    }

    function BM(OO, DO, MO, TO) {
      var SO, HO;
      return {
        game: OO,
        cause: DO,
        census: null === MO ? "none" : JSON.stringify(MO),
        gpu: null !== (SO = null === (HO = (0, ZO.x)()) || void 0 === HO ? void 0 : HO.renderer) && void 0 !== SO ? SO : "",
        browser: (0, PO.M)(),
        wasmBuild: TO.wasm,
        clientVersion: TO.client
      }
    }

    function mM(OO, DO, MO, TO) {
      const SO = (0, PO.P)(),
        HO = {
          ...BM(OO, DO, MO, TO),
          renderWarned: String(SO)
        },
        IO = `first view drew no whole terrain in ${lO.f/1e3} s, ${DO}${SO?", render warned":""}`;
      return cD({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: HD,
        fatal: !1,
        message: IO,
        details: HO
      })
    }

    function FM(OO, DO, MO, TO, SO) {
      const HO = {
          ...BM(OO, MO.cause, TO, SO),
          waitedMs: String(Math.round(DO.waitedMs)),
          visibleMs: String(Math.round(DO.visibleMs)),
          drawnMs: String(Math.round(DO.drawnMs)),
          frames: String(DO.frames),
          renderPending: String(MO.renderPending),
          viewWait: null === MO.wait ? "none" : MO.wait.slice(0, 6).join(",")
        },
        IO = (0, RO.n)(DO, MO);
      return cD({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: HD,
        fatal: !1,
        message: IO,
        details: HO
      })
    }

    function tM(OO, DO, MO, TO) {
      var SO, HO;
      const IO = {
          game: OO,
          step: DO.step,
          end: DO.end,
          matchmaking: String(MO.matchmaking),
          pack: String(MO.pack),
          videoAd: MO.videoAd,
          stepVisibleMs: String(Math.round(DO.stepVisibleMs)),
          visibleMs: String(Math.round(DO.visibleMs)),
          stepWaitedMs: String(Math.round(DO.stepWaitedMs)),
          waitedMs: String(Math.round(DO.waitedMs)),
          hides: String(DO.hides),
          seenMs: String(Math.round(DO.seenMs)),
          rafs: String(DO.rafs),
          timers: String(DO.timers),
          timerGapMs: String(Math.round(DO.timerGapMs)),
          gpu: null !== (SO = null === (HO = (0, ZO.x)()) || void 0 === HO ? void 0 : HO.renderer) && void 0 !== SO ? SO : "",
          browser: (0, PO.M)(),
          wasmBuild: TO.wasm,
          clientVersion: TO.client
        },
        uO = (0, jO.e)(DO, MO);
      return cD({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: HD,
        fatal: !1,
        message: uO,
        details: IO
      })
    }

    function oM(OO, DO, MO, TO, SO) {
      const HO = (0, pO.e)(),
        IO = (0, pO.d)(OO, DO, MO, TO, HO),
        uO = {
          gpuModel: HO,
          wasmBuild: SO.wasm,
          clientVersion: SO.client
        };
      return cD({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: ID,
        fatal: !1,
        message: IO,
        details: uO
      })
    }
    const vM = "pixel_n_change";

    function VM(OO, DO, MO, TO) {
      const SO = "CORE-pixelNChange";
      (0, uO.logClientMeasurement)(vM, TO, {
        ...MO,
        code: SO,
        message: DO
      });
      const HO = {
        ...MO,
        ...Object.fromEntries(Object.entries(TO).map((OO => {
          let [DO, MO] = OO;
          return [DO, String(MO)]
        })))
      };
      return cD({
        kind: "pixelNChange",
        code: SO,
        site: aD,
        fatal: !1,
        message: DO,
        details: HO,
        instance: OO,
        toTransport: !1
      })
    }

    function bM(OO, DO, MO) {
      return cD({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: OO,
        fatal: !1,
        message: `a ${OO} worker did not start`,
        details: {
          waitedMs: String(Math.round(DO)),
          wasmBuild: MO.wasm,
          clientVersion: MO.client
        }
      })
    }

    function GM(OO, DO, MO) {
      return cD({
        kind: "recovered",
        code: "CORE-replayFault",
        site: OO,
        fatal: !1,
        message: `the replay's ${OO} failed`,
        details: {
          wasmBuild: MO.wasm,
          clientVersion: MO.client
        },
        error: DO
      })
    }

    function nM(OO, DO) {
      const MO = {
          wasmBuild: DO.wasm,
          clientVersion: DO.client
        },
        TO = OO instanceof Error ? OO.message : String(OO);
      return cD({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: kD,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: MO,
        instance: TO,
        error: OO
      })
    }
    const OT = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function DT(OO) {
      if (0 === OO) return "none";
      const DO = [60, 600, 3600].find((DO => OO < DO));
      return void 0 === DO ? "ge3600" : `lt${DO}`
    }

    function MT(OO, DO) {
      return null === OO ? "unbound" : (0, wO.f)(DO - OO)
    }
    const TT = ["first", "second", "third"];

    function ST(OO, DO) {
      var MO;
      let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", SO > 0 ? `hidden restore ${null!==(MO=TT[SO-1])&&void 0!==MO?MO:(0,xO.b)(String(SO))}` : "", 0 !== (OO & EO.R.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (OO & EO.R.LINKS_RUNNING) ? "links running" : "", `frames ${(0,xO.b)(DT(OO&EO.R.FRAMES))}`, `up ${(0,xO.b)(MT(DO,TO))}`].filter(Boolean).join(", ")
    }
    const HT = ", reloading on webgpu after a hidden gpu process kill";

    function IT(OO, DO, MO) {
      const TO = "lost" === DO && void 0 !== MO ? ` (${MO})` : "";
      return `the ${OO} ${OT[DO]}${TO}`
    }
    const uT = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function kT(OO, DO, MO, TO) {
      var SO;
      let {
        restoreLost: HO = !1,
        adapterRemembered: IO = !1,
        hiddenKillRetry: uO = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, kO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const aO = null === MO || void 0 === MO ? void 0 : MO.message,
        QO = "pipeline_failed" === DO ? DO : MO instanceof sO.e ? "timeout" : (0, wO.l)("frames_refused" === DO, "string" === typeof aO ? aO : "", "destroyed" === LT(MO)),
        LO = null === TO.boundAtMs ? "unbound" : `up${(0,wO.c)(kO-TO.boundAtMs)}`,
        gO = null === TO.adapter ? "no adapter" : (0, wO.i)(TO.adapter),
        zO = `${!0===TO.indirectHangs?" ih":""}${!0===TO.restoresSkipped?" nr":""}${HO?" rl":""}${IO?" ar":""}${uO?" hk":""}`,
        EO = `${QO} ${(0,sO.g)()?"hidden":"visible"} ${LO}${zO} ${gO}`;
      if ("webgpu" !== OO || "lost" !== DO && "frames_refused" !== DO) return {
        detail: EO,
        count: void 0
      };
      return {
        detail: EO,
        count: {
          errorKind: "render_lost",
          error: new Error(EO),
          code: (0, wO.w)(QO, null !== (SO = TO.boundAtMs) && void 0 !== SO ? SO : kO, kO).code,
          fields: {
            renderBackend: BO.d.webgpu
          }
        }
      }
    }

    function aT(OO, DO, MO) {
      const {
        count: TO
      } = kT("webgpu", OO, DO, MO);
      void 0 !== TO && mD(TO)
    }
    const QT = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function LT(OO) {
      var DO;
      return null !== (DO = OO instanceof Error ? OO.reason : void 0) && void 0 !== DO ? DO : ""
    }

    function gT(OO, DO, TO) {
      var SO, HO, IO, uO, kO;
      let {
        from: QO,
        cause: LO = "lost",
        restoreLost: gO = !1,
        adapterRemembered: zO = !1,
        error: EO,
        context: XO = uT,
        session: pO = QT,
        hiddenRestores: ZO = 0,
        hiddenKillRetry: KO = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, UO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: sO,
        count: AO
      } = kT(OO, LO, EO, XO, {
        restoreLost: gO,
        adapterRemembered: zO,
        hiddenKillRetry: KO
      }, UO), RO = {
        reloadFrom: null !== QO && void 0 !== QO ? QO : "",
        losses: String(DO),
        cause: LO,
        detail: sO,
        vendor: null !== (SO = null === (HO = XO.adapter) || void 0 === HO ? void 0 : HO.vendor) && void 0 !== SO ? SO : "",
        architecture: null !== (IO = null === (uO = XO.adapter) || void 0 === uO ? void 0 : uO.architecture) && void 0 !== IO ? IO : "",
        indirectHangs: String(XO.indirectHangs),
        restoresSkipped: String(XO.restoresSkipped),
        restoreLost: String(gO),
        adapterRemembered: String(zO),
        lossReason: LT(EO),
        hiddenRestores: String(ZO),
        hiddenKillRetry: String(KO),
        samples: String(pO.samples),
        sunShadows: String(pO.sunShadows),
        renderDistance: String(pO.renderDistance),
        gpuFamily: null !== (kO = (0, aO.d)()) && void 0 !== kO ? kO : "",
        browser: (0, PO.M)(),
        siteUsed: CO.siteUsed,
        wasmBuild: TO.wasm,
        clientVersion: TO.client
      }, jO = "webgpu" !== OO && void 0 !== QO ? function(OO, DO, MO, TO) {
        return `: ${OO}, ${DO?"restore lost":"not restored"}, up ${(0,xO.b)(MT(MO,TO))}`
      }(QO, gO, XO.boundAtMs, UO) : "", eO = KO ? HT : "", yO = `${IT(OO,LO)}${jO}${eO}`, iO = cD({
        kind: "recovered",
        code: "CORE-renderLost",
        site: nO,
        fatal: !1,
        message: yO,
        details: RO,
        error: EO,
        countAs: AO
      });
      return oD("ga", (async () => {
        const {
          logError: DO
        } = await Promise.resolve().then((() => MO(5791))), TO = `${wO.b["webgpu"===OO?"WebGPU":"WebGL2"]}\n Error: ${sO}`;
        DO("warning", TO), DO("error", TO)
      })), iO
    }

    function zT(OO, DO) {
      var MO, TO;
      const SO = null === OO.name ? "TEXTURE-sources" : null === OO.url ? "TEXTURE-nourl" : OO.error instanceof dO.b ? `TEXTURE-${OO.error.status}` : "TEXTURE-network",
        HO = null === OO.name ? "terrain textures could not load" : `terrain texture ${OO.name} could not load`,
        IO = {
          texture: null !== (MO = OO.name) && void 0 !== MO ? MO : "",
          url: null !== (TO = OO.url) && void 0 !== TO ? TO : "",
          wasmBuild: DO.wasm,
          clientVersion: DO.client
        };
      return cD({
        kind: "terrainTexture",
        code: SO,
        site: AO.u,
        fatal: !1,
        message: HO,
        details: IO,
        error: OO.error
      })
    }
    const ET = {
      previewAnimations: {
        site: OD,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: MD,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function PT(OO, DO, MO, TO) {
      const {
        site: SO,
        prefix: HO,
        name: IO
      } = ET[OO], {
        stage: uO,
        error: kO
      } = MO;
      return cD({
        kind: OO,
        code: "decode" === uO ? null === kO ? `${HO}-decode` : `${HO}-trap` : kO instanceof fO.g ? `${HO}-${kO.status}` : `${HO}-network`,
        site: SO,
        fatal: !1,
        message: "decode" === uO ? `${IO} did not decode` : `${IO} could not load`,
        details: {
          url: DO,
          wasmBuild: TO.wasm,
          clientVersion: TO.client
        },
        error: kO
      })
    }
    const xT = "staleBuild";

    function XT(OO, DO, MO) {
      const TO = {
          failedSite: OO.site,
          url: OO.url,
          from: OO.from,
          sameBuild: String(OO.from === DO),
          reloadMs: String(Math.max(0, Date.now() - OO.at)),
          wasmBuild: MO.wasm,
          clientVersion: MO.client
        },
        SO = `reloaded into a newer build after ${OO.site} failed to load: ${OO.error}`;
      return cD({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: xT,
        fatal: !1,
        message: SO,
        details: TO
      })
    }
  },
  41585: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      h: () => HO,
      i: () => IO
    });
    var TO = MO(41160);
    const SO = {
      horizontal: 2,
      vertical: 2
    };

    function HO(OO) {
      return OO()
    }

    function IO(OO, DO) {
      return null === DO ? OO : {
        horizontal: Math.min(OO.horizontal, DO.horizontal),
        vertical: Math.min(OO.vertical, DO.vertical)
      }
    }
    class uO {
      constructor(OO, DO, MO, TO) {
        let HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = OO, this.signals = DO, this.clock = MO, this.onCeiling = TO, this.log = HO, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = OO => this.pacing() || this.held ? new Promise(((DO, MO) => {
          this.queue.push((() => {
            let TO;
            try {
              TO = OO()
            } catch (SO) {
              TO = Promise.reject(SO)
            }
            return TO.then(DO, MO)
          })), this.pump()
        })) : OO(), this.ceiling = OO ? {
          ...SO
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const OO = this.reachableTarget();
        this.setCeiling(null !== OO && kO(SO, OO) ? null : {
          ...SO
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (OO ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(OO) {
        this.target = {
          ...OO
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
          generation: OO
        } = this;
        return DO => OO !== this.generation ? new Promise((() => {})) : this.pace(DO)
      }
      check() {
        if (null === this.joinedAt) return;
        const OO = this.clock.now(),
          DO = OO - this.joinedAt,
          MO = DO >= 36e4,
          TO = MO ? !this.gcHigh() : this.calm();
        DO >= 3e4 && this.signals.markBaseline(), OO - this.lastLogAt >= 3e4 && (this.lastLogAt = OO, this.logState(DO)), !this.loadsReleased && DO >= 18e4 && TO && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(DO/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: SO
        } = this, HO = this.reachableTarget(), IO = this.signals.sheds() > this.shedsAtJoin;
        if (IO && null !== SO && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(DO/1e3)} s after the join`)), null !== SO && null !== HO && !IO && TO && DO >= 9e4 && OO - this.lastStepAt >= 3e4) {
          var uO;
          const TO = function(OO, DO) {
            return OO.horizontal < DO.horizontal ? {
              horizontal: OO.horizontal + 1,
              vertical: OO.vertical
            } : OO.vertical < DO.vertical ? {
              horizontal: OO.horizontal,
              vertical: OO.vertical + 1
            } : null
          }(SO, HO);
          null === TO ? (this.lastStepAt = OO, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(DO/1e3)} s after the join`)) : (MO || (null !== (uO = this.signals.headroomBytes()) && void 0 !== uO ? uO : 1) > 0) && (this.lastStepAt = OO, this.rings++, this.setCeiling(kO(TO, HO) ? null : TO), this.log(`ring ${this.rings} up: render distance [${TO.horizontal}, ${TO.vertical}] of [${HO.horizontal}, ${HO.vertical}], ${Math.round(DO/1e3)} s after the join${MO?" (backstop)":""}`))
        }
        var aO;
        if (this.loadsReleased && (null === this.ceiling || IO)) return this.log(`done ${Math.round(DO/1e3)} s after the join: rings ${this.rings}`), null === (aO = this.stopCheck) || void 0 === aO || aO.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var OO;
        null === (OO = this.stopCheck) || void 0 === OO || OO.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(OO) {
        const DO = this.signals.gc(),
          MO = this.signals.headroomBytes(),
          SO = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(OO/1e3)} s: rings ${this.rings}, ceiling ${SO}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===DO?"-":DO.full30s}${!0===(null===DO||void 0===DO?void 0:DO.high)?" high":""}, headroom ` + (null === MO ? "-" : `${Math.round(MO/TO.d)} MiB`))
      }
      snapshot() {
        var OO, DO;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (OO = null === (DO = this.ceiling) || void 0 === DO ? void 0 : DO.horizontal) && void 0 !== OO ? OO : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const OO = this.signals.gc();
        return null === OO || OO.full30s <= 1 && !OO.high
      }
      gcHigh() {
        var OO;
        return !0 === (null === (OO = this.signals.gc()) || void 0 === OO ? void 0 : OO.high)
      }
      setCeiling(OO) {
        this.ceiling = OO, this.onCeiling(null === OO ? null : {
          ...OO
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var OO, DO, MO;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (OO = this.stopCheck) || void 0 === OO || OO.call(this), this.stopCheck = null, null !== this.ceiling && (DO = this.ceiling, MO = SO, DO.horizontal === MO.horizontal && DO.vertical === MO.vertical) || this.setCeiling({
          ...SO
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
        const OO = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!OO || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const OO = this.clock.now();
            if (this.pressureSince ??= OO, OO - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const OO = this.queue.shift();
          if (void 0 === OO) return;
          this.start(OO)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var OO;
        null === (OO = this.stopPump) || void 0 === OO || OO.call(this), this.stopPump = null
      }
      start(OO) {
        this.running++;
        const {
          generation: DO
        } = this;
        let MO = !1,
          TO = null;
        const SO = () => {
          var OO;
          MO || (MO = !0, null === (OO = TO) || void 0 === OO || OO(), DO === this.generation && (this.running--, this.pump()))
        };
        TO = this.clock.after(1e4, SO), OO().finally(SO)
      }
    }

    function kO(OO, DO) {
      return DO.horizontal <= OO.horizontal && DO.vertical <= OO.vertical
    }
  },
  41525: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => SO,
      i: () => IO,
      k: () => kO
    });
    var TO = MO(7740);
    const SO = 3e4,
      HO = 900;

    function IO(OO, DO) {
      const MO = null === OO ? 0 : DO - OO;
      return MO <= HO ? MO : 0
    }
    class uO {
      constructor(OO) {
        this.xL = OO, this.waitedMs = 0, this.lastMs = null
      }
      frame(OO, DO) {
        return !!DO || (this.waitedMs += IO(this.lastMs, OO), this.lastMs = OO, !(this.waitedMs < SO) && (this.xL(), !0))
      }
    }

    function kO(OO, DO) {
      return 0 === (OO & TO.W.ChunkRequested) ? "no_chunk_request" : 0 === (OO & TO.W.ChunkStored) ? "chunk_not_stored" : 0 === (OO & TO.W.MeshLanded) ? "not_meshed" : null === DO ? "no_frame_drawn" : 0 === DO.terrainParts ? "no_terrain_parts" : DO.terrainCompiling > 0 ? "terrain_compiling" : DO.terrainOpaque + DO.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41517: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      f: () => IO,
      j: () => LO,
      n: () => QO,
      p: () => aO
    });
    var TO = MO(854),
      SO = MO(41525);
    const HO = ["view", "startup", "skipped"];

    function IO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
      return 0 === OO.clientWidth || 0 === OO.clientHeight || 0 === DO.width || 0 === DO.height
    }

    function uO(OO) {
      if (null === OO) return "none";
      const [DO, MO, TO, SO] = OO, HO = [
        ["link", DO],
        ["terrain", MO],
        ["held", TO],
        ["other", SO]
      ];
      let IO = "none",
        uO = 0;
      for (const [kO, aO] of HO) aO > uO && (IO = kO, uO = aO);
      return IO
    }
    class kO {
      constructor(OO) {
        this.gap = OO, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(OO, DO) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = OO, DO || this.pageShown(OO))
      }
      pageShown(OO) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = OO, this.gap.restart(OO))
      }
      animationFrame(OO, DO, MO) {
        !this.open || null === this.visibleFromMs || OO <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === DO ? this.gap.paced() : "skipped" === DO ? this.undrawn.skipped++ : "none" === DO && this.undrawn[MO ? "startup" : "view"]++)
      }
      frame(OO) {
        this.open && (this.drawnMs += (0, SO.i)(this.lastFrameMs, OO), this.lastFrameMs = OO, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(OO, DO) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === OO) return this.gap.stop(), null;
        const MO = null === this.visibleFromMs ? null : this.gap.words(!1, DO);
        return this.gap.stop(), {
          end: OO,
          waitedMs: Math.max(DO - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(DO - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: MO
        }
      }
    }

    function aO(OO) {
      return OO < 5e3 ? "brief" : OO < 15e3 ? "short" : OO < 6e4 ? "long" : "very_long"
    }

    function QO(OO, DO) {
      var MO, TO;
      const SO = [...null === OO.page ? [] : OO.page.split(" "), ...HO.filter((DO => OO.undrawn[DO] > 0)).map((OO => `undrawn:${OO}`)), ...DO.canvasEmpty ? ["canvas:empty"] : []];
      return LO([
        ["", `first view unshown, ${DO.cause}, ended ${OO.end}`],
        [", ", 0 === OO.visibleMs ? "visible none" : `visible ${aO(OO.visibleMs)}`],
        [", ", 0 === OO.frames ? "no frames" : `drew ${aO(OO.drawnMs)}`], ...SO.map(((OO, DO) => [0 === DO ? ", " : " ", OO])), [", ", `waited ${aO(OO.waitedMs)}`],
        [", ", DO.bound ? "bound" : "unbound"], ...DO.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", DO.startupLoaded ? "startup in" : "startup out"],
        [", ", DO.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${uO(DO.wait)}${(null!==(MO=null===(TO=DO.wait)||void 0===TO?void 0:TO[4])&&void 0!==MO?MO:0)>0?" gapped":""}`]
      ])
    }

    function LO(OO) {
      let DO = "";
      for (const [MO, SO] of OO) {
        const OO = DO + MO + SO;
        if (OO.length > TO.sb) break;
        DO = OO
      }
      return DO
    }
  },
  41535: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO,
      i: () => XO,
      l: () => PO,
      p: () => xO,
      s: () => gO,
      u: () => zO,
      v: () => QO,
      w: () => LO,
      x: () => EO
    });
    class TO extends Error {
      constructor(OO) {
        super(`the join's code did not load: ${OO instanceof Error?OO.message:String(OO)}`, {
          cause: OO
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === OO || void 0 === OO ? void 0 : OO.request
      }
    }
    let SO = null,
      HO = null,
      IO = null;
    const uO = [];
    let kO = null;

    function aO(OO, DO) {
      try {
        OO(DO)
      } catch (MO) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", MO)
      }
    }

    function QO() {
      return kO
    }

    function LO(OO) {
      null === kO ? uO.push(OO) : aO(OO, kO)
    }

    function gO(OO) {
      return SO ??= Promise.all([MO.e(104), MO.e(139), MO.e(219), MO.e(110), MO.e(262), MO.e(296), MO.e(137), MO.e(315), MO.e(132), MO.e(350), MO.e(294), MO.e(351), MO.e(115), MO.e(116), MO.e(265), MO.e(61), MO.e(128), MO.e(361), MO.e(337), MO.e(168), MO.e(314), MO.e(353), MO.e(84)]).then((() => MO(46429))).then((DO => {
        DO.loadAudio(OO), kO = DO;
        for (const OO of uO.splice(0)) aO(OO, DO);
        return DO
      })).catch((OO => {
        throw SO = null, OO
      })), SO
    }
    async function zO(OO, DO) {
      try {
        const MO = await gO(OO);
        await MO.loadClientGame(DO)
      } catch (MO) {
        throw new TO(MO)
      }
    }

    function EO(OO, DO) {
      HO = {
        running: OO,
        shell: DO
      }
    }

    function PO() {
      return IO
    }
    async function xO(OO) {
      const DO = HO;
      if ((null === DO || void 0 === DO ? void 0 : DO.running) !== OO) throw new Error("the core's session has ended");
      const MO = await gO(DO.shell.audio).catch((OO => {
        throw new TO(OO)
      }));
      if (null !== IO) return IO;
      if (HO !== DO || OO.isStopped) throw new Error("the core stopped while the game code loaded");
      if (IO = MO.startGameHost(OO, DO.shell), null === IO) throw new Error("the core's shared tables didn't read, so the game can't start");
      return IO
    }

    function XO() {
      null !== IO && (null !== kO ? kO.endGameHost(IO) : IO.closeGame()), IO = null, HO = null
    }
  },
  41539: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO,
      d: () => HO,
      e: () => IO,
      g: () => SO,
      i: () => zO,
      j: () => QO,
      l: () => kO,
      p: () => gO,
      t: () => LO,
      v: () => uO
    });
    var TO = MO(2464);
    const SO = new Uint8Array([12]),
      HO = 2e3,
      IO = 257;

    function uO(OO) {
      const DO = new Uint8Array(4);
      return new DataView(DO.buffer).setUint32(0, OO, !0), DO
    }
    class kO extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class aO extends Error {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(OO), this.stage = DO, this.code = MO, this.serverText = TO, this.socketOpened = SO, this.name = "JoinError"
      }
    }
    class QO extends Error {
      constructor(OO) {
        super(OO), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class LO extends Error {
      constructor(OO) {
        super((0, TO.e)(OO), {
          cause: OO
        }), this.name = "TrafficCheckError"
      }
    }
    class gO extends Error {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(OO, {
          cause: MO
        }), this.networkLost = DO, this.httpStatus = TO, this.name = "SeatRequestError"
      }
    }
    class zO extends Error {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(OO), this.code = DO, this.serverText = MO, this.name = "MatchmakeError"
      }
    }
  },
  41548: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => xO,
      i: () => XO,
      h: () => PO
    });
    var TO = MO(4832),
      SO = MO(3396),
      HO = MO(12880),
      IO = MO(9472),
      uO = MO(41557);
    const kO = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      aO = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function QO(OO, DO) {
      if (OO instanceof IO.g) return {
        at: kO[DO],
        code: 0
      };
      const MO = (0, HO.g)(OO),
        TO = "number" === typeof MO ? MO : 0;
      return null !== (0, uO.g)(TO).name ? {
        at: "refused",
        code: TO
      } : {
        at: aO[DO],
        code: TO
      }
    }
    var LO = MO(41539),
      gO = MO(41560);
    const zO = "seat reservation expired.",
      EO = "early_leave";

    function PO(OO) {
      if (OO instanceof IO.g) return "expected";
      if (OO instanceof LO.p) return OO.networkLost ? "expected" : "unrecognised";
      if (OO instanceof LO.c) {
        if ("closed" === OO.stage && (0 === OO.code || (0, SO.g)(OO.code))) return "expected";
        if ("roomError" === OO.stage && (OO.serverText === zO || OO.serverText === EO)) return "expected"
      }
      return OO instanceof LO.c || OO instanceof LO.i ? null === (0, uO.g)(OO.code).name ? "unrecognised" : "known" : (0, TO.g)(OO) ? "expected" : OO instanceof LO.t || OO instanceof gO.d ? "known" : "unrecognised"
    }

    function xO(OO) {
      return OO instanceof IO.g ? "timedOut" : "expected" !== PO(OO) || (0, TO.g)(OO) || OO instanceof LO.c && 1001 === OO.code ? void 0 : "failed"
    }

    function XO(OO) {
      return OO instanceof LO.c && "attach" !== OO.stage ? QO(OO, "closed" !== OO.stage || OO.socketOpened ? "socket" : "socket_unopened") : OO instanceof LO.p ? {
        at: "seat_lost",
        code: OO.httpStatus
      } : OO instanceof LO.i || OO instanceof IO.g ? QO(OO, OO instanceof IO.g ? OO.leg : "seat") : void 0
    }
  },
  41564: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      f: () => gO,
      i: () => LO
    });
    var TO = MO(27);
    const SO = "wasmJoinWarm",
      HO = 8,
      IO = 64;

    function uO(OO) {
      return "number" === typeof OO && Number.isInteger(OO) && OO >= 0 && OO <= 4294967295
    }

    function kO(OO) {
      if ("object" !== typeof OO || null === OO) return !1;
      const {
        game: DO,
        codes: MO
      } = OO;
      return "string" === typeof DO && "" !== DO && Array.isArray(MO) && MO.every(uO)
    }

    function aO(OO) {
      const DO = OO.getItem(SO);
      return Array.isArray(DO) ? DO.filter(kO).slice(0, HO) : []
    }

    function QO(OO) {
      var DO;
      const MO = aO(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TO.g),
        SO = null === OO ? MO[0] : MO.find((DO => DO.game === OO));
      return Uint32Array.from(null !== (DO = null === SO || void 0 === SO ? void 0 : SO.codes.slice(0, IO)) && void 0 !== DO ? DO : [])
    }

    function LO() {
      var OO, DO;
      return null !== (OO = null === (DO = aO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TO.g)[0]) || void 0 === DO ? void 0 : DO.game) && void 0 !== OO ? OO : null
    }

    function gO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.g;
      const kO = Array.from(DO).filter(uO).slice(0, IO);
      if ("" === OO || 0 === kO.length) return;
      const QO = aO(MO).filter((DO => DO.game !== OO));
      MO.setItem(SO, [{
        game: OO,
        codes: kO
      }, ...QO].slice(0, HO))
    }
  },
  41583: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      d: () => QO,
      e: () => EO,
      g: () => gO
    });
    var TO = MO(3338),
      SO = MO(7734),
      HO = MO(41585),
      IO = MO(41589),
      uO = MO(41598),
      kO = MO(41164);
    const aO = 395,
      QO = 2147483648,
      LO = new Uint8Array(0);
    class gO extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class zO extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class EO {
      constructor(OO, DO, MO) {
        var TO, SO, uO, kO, aO;
        let QO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = OO, this.onFailure = MO, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.LL = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const LO = null !== (TO = QO.pace) && void 0 !== TO ? TO : HO.h,
          gO = null !== (SO = QO.fetchFile) && void 0 !== SO ? SO : OO => (0, IO.f)(OO);
        this.fetchFile = OO => LO((() => gO(OO))), this.build = (OO, MO) => LO((() => DO(OO, MO))), this.onWritten = null !== (uO = QO.onWritten) && void 0 !== uO ? uO : null, this.onTaken = null !== (kO = QO.onTaken) && void 0 !== kO ? kO : null, this.onPackFileFailed = null !== (aO = QO.onPackFileFailed) && void 0 !== aO ? aO : null, this.startupLeft = new Set(OO.startup);
        for (const HO of OO.startup) this.request(HO)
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
      drawnUrl(OO) {
        return this.drawn.get(OO)
      }
      request(OO) {
        const DO = this.pending.get(OO);
        if (!0 === (null === DO || void 0 === DO ? void 0 : DO.ask)) return;
        const MO = this.AL(OO, !0);
        MO.recheck = void 0 !== DO;
        const TO = this.drawn.get(OO);
        if (void 0 !== TO) return MO.held = !0, MO.recheck = !0, void this.fetch(OO, MO, TO);
        this.fetchWanted(OO, MO)
      }
      async refresh() {
        const OO = ++this.refreshes,
          DO = new Set;
        for (const HO of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const OO of HO) 0 === (OO & IO.c) && DO.add(OO);
        const MO = [...DO];
        let TO;
        try {
          TO = await Promise.all(MO.map((OO => this.wanted(OO))))
        } catch {
          return null
        }
        if (OO !== this.refreshes) return null;
        const SO = {
          resent: 0,
          refetched: 0,
          delivered: MO.filter((OO => this.drawn.has(OO))).length
        };
        return MO.forEach(((OO, DO) => {
          const {
            url: MO,
            inPlaceOf: HO
          } = TO[DO], IO = this.pending.get(OO);
          if (void 0 !== IO) {
            if (IO.held || void 0 === IO.url) return void(IO.recheck = !0);
            if (IO.url === MO) return;
            SO.refetched++;
            const DO = this.AL(OO, IO.ask);
            return DO.recheck = IO.recheck, void this.fetch(OO, DO, MO, HO)
          }
          const uO = this.written.get(OO);
          void 0 === uO ? this.drawn.get(OO) !== (null !== MO && void 0 !== MO ? MO : void 0) && (SO.resent++, this.fetch(OO, this.AL(OO, !1), MO, HO)) : uO.url !== (null !== MO && void 0 !== MO ? MO : "") && (uO.attempt.recheck = !0)
        })), SO
      }
      taken(OO, DO) {
        const MO = new Set,
          TO = new Set;
        for (const SO of Array.from(DO)) 0 === (SO & QO) ? MO.add(SO) : TO.add((SO & ~QO) >>> 0);
        for (const [SO, HO] of this.written) HO.seq > OO || (this.written.delete(SO), MO.has(HO.seq) ? this.refusedFile(SO, HO) : this.takenFile(SO, HO, !HO.empty && !TO.has(HO.seq)))
      }
      takenFile(OO, DO, MO) {
        const {
          attempt: TO
        } = DO;
        if (MO) {
          var SO;
          this.drawn.set(OO, DO.url), this.undrawn.delete(OO), void 0 !== TO.inPlaceOf ? this.refusedPack.set(OO, TO.inPlaceOf) : TO.held || this.refusedPack.delete(OO), null === (SO = this.onTaken) || void 0 === SO || SO.call(this, OO, !0);
          const MO = this.pending.get(OO);
          if (!0 === (null === MO || void 0 === MO ? void 0 : MO.held) && MO.url !== DO.url) {
            const MO = this.AL(OO, !0);
            MO.held = !0, MO.recheck = !0, this.fetch(OO, MO, DO.url)
          }
        } else {
          var HO;
          this.drawn.has(OO) || this.undrawn.add(OO), null === (HO = this.onTaken) || void 0 === HO || HO.call(this, OO, !1)
        }
        TO.recheck && this.resendIfChanged(OO)
      }
      refusedFile(OO, DO) {
        var MO, TO;
        if (null === (MO = this.onTaken) || void 0 === MO || MO.call(this, OO, !1), this.refusedPack.set(OO, DO.url), this.pending.has(OO)) return void(null === (TO = this.onPackFileFailed) || void 0 === TO || TO.call(this, OO, PO(DO.url)));
        const SO = this.AL(OO, DO.attempt.ask);
        SO.recheck = DO.attempt.recheck, this.afterRefusal(OO, SO, DO.url)
      }
      async afterRefusal(OO, DO, MO) {
        var TO;
        let SO;
        try {
          SO = await this.wanted(OO)
        } catch (HO) {
          return void(this.pending.get(OO) === DO && this.giveUp(OO, DO, MO, HO))
        }
        this.pending.get(OO) === DO && (SO.inPlaceOf !== MO ? DO.ask || (null !== (TO = SO.url) && void 0 !== TO ? TO : void 0) !== this.drawn.get(OO) ? this.fetch(OO, DO, SO.url, SO.inPlaceOf) : this.pending.delete(OO) : this.fallBack(OO, DO, MO, PO(MO)))
      }
      AL(OO, DO) {
        const MO = {
          url: void 0,
          ask: DO,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(OO, MO);
        for (let TO = this.ready.length - 1; TO >= 0; TO--) this.ready[TO].file === OO && this.ready.splice(TO, 1);
        return MO
      }
      async wanted(OO) {
        const DO = await this.files.url(OO);
        return null !== DO && this.refusedPack.get(OO) === DO ? {
          url: await this.files.shippedUrl(OO),
          inPlaceOf: DO
        } : {
          url: DO,
          inPlaceOf: void 0
        }
      }
      fetchWanted(OO, DO) {
        const MO = this.files.url(OO);
        MO instanceof Promise ? MO.then((MO => {
          this.fetchFound(OO, DO, MO)
        }), (MO => {
          this.pending.get(OO) === DO && this.giveUp(OO, DO, "", MO)
        })) : this.fetchFound(OO, DO, MO)
      }
      fetchFound(OO, DO, MO) {
        null !== MO && this.refusedPack.get(OO) === MO ? Promise.resolve(this.files.shippedUrl(OO)).then((TO => {
          this.fetch(OO, DO, TO, MO)
        }), (TO => {
          this.pending.get(OO) === DO && this.giveUp(OO, DO, MO, TO)
        })) : this.fetch(OO, DO, MO)
      }
      fetch(OO, DO, MO, TO) {
        this.pending.get(OO) === DO && (DO.url = MO, DO.inPlaceOf = TO, null !== MO ? this.load(OO, DO, MO) : this.buildFile(OO, DO, "", LO))
      }
      load(OO, DO, MO) {
        const TO = this.LL.get(OO);
        (null === TO || void 0 === TO ? void 0 : TO.url) !== MO ? this.fetchFile(MO).then((TO => {
          var SO, HO;
          this.pending.get(OO) === DO && (this.keptTotal += TO.byteLength - (null !== (SO = null === (HO = this.LL.get(OO)) || void 0 === HO ? void 0 : HO.glb.byteLength) && void 0 !== SO ? SO : 0), this.LL.set(OO, {
            url: MO,
            glb: TO
          }), this.buildFile(OO, DO, MO, TO))
        }), (TO => {
          this.pending.get(OO) === DO && this.fallBack(OO, DO, MO, TO)
        })) : this.buildFile(OO, DO, MO, TO.glb)
      }
      buildFile(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const HO = TO.byteLength > 0 && (0, IO.i)(MO) ? (OO | IO.b) >>> 0 : OO;
        this.queueRecord(OO, DO, MO, TO, this.build(HO, TO), SO)
      }
      queueRecord(OO, DO, MO, TO, HO, IO) {
        HO.then((HO => {
          if (this.pending.get(OO) !== DO) return;
          if (SO.r + (0, SO.re)(HO.byteLength) > SO.Hc) return void this.ringRefused(OO, DO, MO, new gO(`${xO(MO)}'s record is ${HO.byteLength-uO.d} bytes, past the cmd ring's ${SO.Hc}`), IO);
          const kO = {
            file: OO,
            url: MO,
            payload: HO,
            glb: TO,
            attempt: DO
          };
          IO ? this.ready.unshift(kO) : this.ready.push(kO)
        }))
      }
      async fallBack(OO, DO, MO, TO) {
        var SO;
        let HO = null,
          IO = TO;
        try {
          HO = await this.files.shippedUrl(OO)
        } catch (uO) {
          IO = uO
        }
        this.pending.get(OO) === DO && (null !== HO && HO !== MO ? (null === (SO = this.onPackFileFailed) || void 0 === SO || SO.call(this, OO, TO), DO.ask || this.drawn.get(OO) !== HO ? (DO.url = HO, DO.inPlaceOf = MO, this.load(OO, DO, HO)) : this.pending.delete(OO)) : this.giveUp(OO, DO, MO, IO))
      }
      ringRefused(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, IO.i)(MO) ? this.fallBack(OO, DO, MO, TO): this.giveUp(OO, DO, MO, TO, SO)
      }
      giveUp(OO, DO, MO, SO) {
        let HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: OO,
          url: xO(MO),
          error: SO,
          startup: this.startupLeft.has(OO)
        }), DO.ask || !this.drawn.has(OO) ? (0, TO.R)(SO) ? this.queueRecord(OO, DO, MO, LO, Promise.resolve((0, uO.p)(OO, (0, kO.l)(SO))), HO) : this.buildFile(OO, DO, MO, LO, HO) : this.pending.delete(OO)
      }
      async resendIfChanged(OO) {
        var DO;
        if (0 !== (OO & IO.c)) return;
        let MO;
        try {
          MO = await this.wanted(OO)
        } catch {
          return
        }(null !== (DO = MO.url) && void 0 !== DO ? DO : void 0) === this.drawn.get(OO) || this.pending.has(OO) || this.written.has(OO) || this.fetch(OO, this.AL(OO, !1), MO.url, MO.inPlaceOf)
      }
      drain(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === OO) return;
        let MO = 0,
          TO = 0;
        for (; TO < this.ready.length && MO < 262144;) {
          const IO = this.ready[TO];
          if (this.written.has(IO.file)) {
            TO++;
            continue
          }
          const kO = this.nextSeq;
          new DataView(IO.payload.buffer, IO.payload.byteOffset, IO.payload.byteLength).setUint32(uO.h, kO, !0);
          const LO = IO.attempt.held && IO.glb.byteLength > 0 && this.drawn.get(IO.file) === IO.url;
          if (OO(aO, LO ? 1 : 0, IO.payload)) {
            if (this.nextSeq = kO >= QO - 1 ? 1 : kO + 1, this.ready.splice(TO, 1), MO += IO.payload.byteLength, this.pending.delete(IO.file), this.startupLeft.delete(IO.file), this.written.set(IO.file, {
                seq: kO,
                url: IO.url,
                empty: 0 === IO.glb.byteLength,
                attempt: IO.attempt
              }), IO.glb.byteLength > 0) try {
              var SO;
              null === (SO = this.onWritten) || void 0 === SO || SO.call(this, IO.file, IO.glb)
            } catch (HO) {
              console.warn("ModelFeed: reading the file's images failed", HO)
            }
          } else {
            if (null === DO || 0 === IO.glb.byteLength || DO(IO.payload.byteLength)) return;
            this.ready.splice(TO, 1);
            const OO = new gO(`${xO(IO.url)}'s record is ${IO.payload.byteLength-uO.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(IO.file, IO.attempt, IO.url, OO, !0)
          }
        }
      }
    }

    function PO(OO) {
      return new zO(`presentation refused ${xO(OO)}`)
    }

    function xO(OO) {
      return OO.startsWith("data:") ? `${OO.slice(0,Math.min(Math.max(OO.indexOf(","),5),64))},...` : OO
    }
  },
  41589: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      c: () => HO,
      f: () => QO,
      i: () => uO,
      k: () => aO,
      m: () => kO
    });
    var TO = MO(3338),
      SO = MO(6120);
    const HO = 2147483648,
      IO = 1073741824;

    function uO(OO) {
      return OO.startsWith("data:")
    }

    function kO(OO) {
      let {
        onTableFailed: DO,
        packUrl: MO
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const TO = aO();
      TO.catch((OO => {
        null === DO || void 0 === DO || DO(OO)
      }));
      const SO = async DO => (await TO).fileUrl((DO & ~HO) >>> 0, OO);
      return {
        startup: [],
        url: async OO => {
          if (MO && 0 === (OO & HO)) {
            const DO = await TO,
              SO = DO.filePackName(OO),
              HO = null === SO || "lifeform" === DO.fileSource(OO) ? null : MO(SO);
            if (null !== HO) return HO
          }
          return SO(OO)
        },
        shippedUrl: SO
      }
    }

    function aO() {
      return MO.e(61).then((() => MO(46452)))
    }
    async function QO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return OO.startsWith("data:") ? (0, SO.e)(OO.slice(OO.indexOf(",") + 1), DO) : (0, TO.F)(OO, {
        spare: DO
      })
    }
  },
  41598: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      h: () => aO,
      l: () => EO,
      p: () => gO,
      s: () => LO,
      u: () => zO
    });
    const TO = 826427981,
      SO = 1,
      HO = 2,
      IO = 44,
      uO = 58,
      kO = 8,
      aO = 4;

    function QO(OO, DO, MO) {
      const SO = (new TextEncoder).encode(MO),
        HO = kO + 4 * (DO.length + 2),
        IO = new Uint8Array(HO + (SO.byteLength + 3 & -4)),
        uO = new DataView(IO.buffer);
      return uO.setUint32(0, OO, !0), uO.setUint32(kO, TO, !0), DO.forEach(((OO, DO) => {
        uO.setUint32(kO + 4 * (DO + 1), OO, !0)
      })), uO.setUint32(HO - 4, SO.byteLength, !0), IO.set(SO, HO), IO
    }

    function LO(OO, DO) {
      return QO(OO, [HO], DO)
    }

    function gO(OO, DO) {
      return QO(OO, [SO, uO], DO)
    }

    function zO(OO, DO) {
      return QO(OO, [SO, IO], DO)
    }

    function EO(OO) {
      const DO = kO;
      if (OO.byteLength < DO + 12) return !1;
      const MO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
      return MO.getUint32(DO, !0) === TO && MO.getUint32(DO + 4, !0) === SO && MO.getUint32(DO + 8, !0) === IO
    }
  },
  41394: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      f: () => QO,
      g: () => IO,
      k: () => kO
    });
    var TO = MO(41164);
    class SO extends Error {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${OO}: the module trapped${MO?" in an earlier call":""}: ${String(DO)}`, {
          cause: DO
        }), this.site = OO, this.trap = DO, this.earlier = MO, this.name = "ModuleTrapError", DO instanceof Error && void 0 !== DO.stack && (this.stack = `${this.name}: ${this.message}\n${DO.stack}`)
      }
    }
    const HO = new WeakMap;

    function IO(OO) {
      return HO.has(OO)
    }

    function uO(OO, DO) {
      HO.has(OO) || HO.set(OO, DO)
    }

    function kO(OO, DO) {
      return !!(0, TO.h)(DO) && (uO(OO, DO), !0)
    }
    const aO = [
      ["error", OO => OO.error],
      ["unhandledrejection", OO => OO.reason]
    ];

    function QO(OO, DO, MO) {
      let IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return HO.has(OO) ? Promise.reject(new SO(DO, HO.get(OO), !0)) : new Promise(((HO, kO) => {
        const QO = MO => {
            uO(OO, MO), zO(), kO(new SO(DO, MO))
          },
          LO = OO => {
            OO instanceof WebAssembly.RuntimeError ? QO(OO) : (zO(), kO(OO))
          },
          gO = aO.map((OO => {
            let [DO, MO] = OO;
            return [DO, OO => {
              const DO = MO(OO);
              (0, TO.h)(DO) && QO(DO)
            }]
          })),
          zO = () => {
            for (const [OO, DO] of gO) null === IO || void 0 === IO || IO.removeEventListener(OO, DO)
          };
        for (const [OO, DO] of gO) null === IO || void 0 === IO || IO.addEventListener(OO, DO);
        let EO;
        try {
          EO = MO()
        } catch (PO) {
          return void LO(PO)
        }
        EO.then((OO => {
          zO(), HO(OO)
        }), LO)
      }))
    }
  },
  41476: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => fO,
      E: () => KO,
      H: () => CO,
      L: () => ZO,
      M: () => BO,
      P: () => vO,
      S: () => oO,
      U: () => VO,
      V: () => WO,
      e: () => yO,
      i: () => iO,
      l: () => mO,
      n: () => rO,
      o: () => qO,
      s: () => dO,
      v: () => hO,
      x: () => NO
    });
    var TO = MO(7740),
      SO = MO(41484),
      HO = MO(38638);
    const IO = 1,
      uO = 18,
      kO = 19,
      aO = 20,
      QO = 21,
      LO = 22,
      gO = 25,
      zO = 23,
      EO = 24,
      PO = {
        [IO]: "link",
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
        [uO]: "retry linked",
        [kO]: "fallback linked",
        [aO]: "fallback failed",
        [QO]: "link stalled",
        [LO]: "link left pending",
        [zO]: "moved to general",
        [EO]: "moved to unlit",
        [gO]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function xO(OO, DO, MO) {
      return OO === uO ? "program retry" : OO === IO ? "program link" : OO === QO ? "program link stall" : OO === LO ? "program link pending" : OO === gO ? "program preview link pending" : OO === kO || OO === aO || OO === zO || OO === EO ? `program ${DO} ${MO}` : "program"
    }
    const XO = 6,
      pO = 7,
      wO = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [XO]: "meshes pack retry recovered",
        [pO]: "meshes pack retry failed"
      };

    function CO(OO, DO) {
      return OO !== TO.j.RenderInternal ? null : DO === XO ? "recovered" : DO === pO ? "failed" : null
    }

    function ZO(OO, DO) {
      return void 0 !== OO && null !== DO && OO.includes("model code") ? `${DO} pack: ${OO}` : OO
    }

    function KO(OO) {
      return "recovered" === OO ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const UO = {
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
      sO = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      AO = 14,
      RO = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      jO = {
        11: "none read after view",
        12: "some read after view"
      },
      eO = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...jO,
        ...RO,
        [AO]: "underwater twins tripped"
      },
      yO = 16,
      iO = 17,
      YO = 5;

    function WO(OO, DO, MO) {
      return OO === TO.j.RenderSerialLinks && (DO & (1 << YO) - 1) === MO ? DO >>> YO : null
    }

    function fO(OO, DO) {
      return OO === TO.j.RenderSerialLinks && DO === AO
    }

    function NO(OO, DO) {
      return OO === TO.j.RenderSerialLinks && (void 0 !== RO[DO] || null !== WO(OO, DO, yO) || null !== WO(OO, DO, iO))
    }
    const lO = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function dO(OO, DO) {
      return OO === TO.j.RenderSerialLinks && void 0 !== jO[DO]
    }

    function qO(OO, DO) {
      return OO === TO.j.RenderInternal && (DO >>> 8 & 255) === LO
    }

    function hO(OO, DO) {
      return OO === TO.j.RenderInternal && (DO >>> 8 & 255) === gO
    }

    function rO(OO, DO) {
      return OO === TO.j.RenderSerialLinks && void 0 !== lO[15 & DO]
    }
    const cO = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function JO(OO, DO) {
      var MO;
      return null !== (MO = OO[DO]) && void 0 !== MO ? MO : (0, HO.b)(DO)
    }

    function BO() {
      return (0, HO.b)((0, SO.c)())
    }

    function mO(OO, DO) {
      switch (OO) {
        case TO.j.RenderSceneRowNotDrawn:
          return {
            words: ` ${JO(UO,DO)}`, instance: String(DO), group: String(OO)
          };
        case TO.j.RenderChunkMeshNotDrawn: {
          const MO = 0 === (128 & DO) ? "" : " shortage",
            TO = DO >>> 8;
          return {
            words: ` ${JO(sO,127&DO)}${MO}${0===TO?"":` kind ${(0,HO.b)(TO)}`}`,
            instance: String(DO),
            group: String(OO)
          }
        }
        case TO.j.RenderInternal: {
          const MO = JO(wO, 255 & DO),
            TO = DO >>> 8 & 255;
          if (0 === TO) {
            const TO = CO(OO, DO);
            return null !== TO ? {
              words: ` ${MO}`,
              instance: String(DO),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: TO
              }
            } : {
              words: ` ${MO}`,
              instance: String(DO),
              group: String(OO)
            }
          }
          const SO = JO(PO, TO),
            IO = DO >>> 16;
          return {
            words: ` ${MO} ${SO} program ${(0,HO.b)(IO)}`,
            instance: `${MO} ${SO} ${IO}`,
            group: xO(TO, SO, MO),
            gpuDetails: {
              programFailure: SO,
              program: String(IO)
            }
          }
        }
        case TO.j.RenderSerialLinks: {
          if (rO(OO, DO)) {
            const OO = function(OO) {
              const DO = (DO, MO) => (0, HO.b)(OO >>> DO & (1 << MO) - 1),
                MO = OO >>> 30 & 1 ? " restored" : "";
              return `link census ${lO[15&OO]} linked ${DO(22,8)} failed ${DO(4,6)} retried ${DO(10,6)} fallback ${DO(16,6)}${MO}`
            }(DO);
            return {
              words: ` ${OO}`,
              instance: String(15 & DO),
              group: "link census",
              gpuDetails: {
                linkCensus: OO
              }
            }
          }
          const MO = WO(OO, DO, yO),
            TO = WO(OO, DO, iO),
            SO = null !== MO ? `underwater twins ready ${MO} ms after view` : null !== TO ? `underwater twins slowest step ${TO} ms` : JO(eO, DO);
          return {
            words: ` ${SO}`,
            instance: String(DO),
            group: String(OO),
            gpuDetails: {
              serialLinks: SO
            }
          }
        }
        case TO.j.RenderGlErrorAfterRestore: {
          const MO = JO(cO, 65535 & DO),
            TO = DO >>> 16,
            SO = 65535 !== TO;
          return {
            words: ` ${MO}${SO?` program ${(0,HO.b)(TO)}`:""}`,
            instance: String(DO),
            group: String(OO),
            gpuDetails: SO ? {
              glError: MO,
              program: String(TO)
            } : {
              glError: MO
            }
          }
        }
        default:
          return null
      }
    }
    const FO = 2,
      tO = new Map;

    function oO(OO) {
      let {
        group: DO,
        instance: MO
      } = OO, TO = tO.get(DO);
      return void 0 === TO && (TO = [], tO.set(DO, TO)), !TO.includes(MO) && (TO.length >= FO || (TO.push(MO), !1))
    }

    function vO() {
      return tO.size > 0
    }

    function VO() {
      tO.clear()
    }
  },
  41560: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => RO,
      h: () => fO
    });
    var TO = MO(5653),
      SO = MO(5660),
      HO = MO(2476),
      IO = MO(18),
      uO = MO(6673),
      kO = MO(5818),
      aO = MO(901),
      QO = MO(27),
      LO = (MO(5639), MO(5705));
    const gO = "lowFullModelDraw";

    function zO() {
      const OO = (0, aO.q)(),
        DO = null === OO ? void 0 : function(OO) {
          return "adreno_6" === OO ? (0, LO.d)() ? .1 : 1 : "adreno_7" === OO ? .1 : void 0
        }(OO);
      return void 0 !== DO && function() {
        const OO = QO.g.getItem(gO);
        if ("number" === typeof OO && OO >= 0 && OO < 1) return OO;
        const DO = Math.random();
        return QO.g.setItem(gO, DO), DO
      }() >= DO
    }
    var EO = MO(7740),
      PO = MO(41564),
      xO = MO(41571),
      XO = MO(10077);

    function pO(OO, DO) {
      const MO = xO.m[DO.policy];
      if (void 0 !== DO.builtIn) return OO.setShaderPackPreset((0, TO.f)(DO.builtIn, DO.plantless), MO);
      const SO = (0, XO.d)(DO.variants);
      return OO.setShaderPack(SO.variantFlags, SO.hooks, SO.moduleCodes, (0, xO.G)(DO.layers), MO, DO.keepCircleShadows)
    }
    var wO = MO(41574);
    const CO = 0,
      ZO = 1,
      KO = 2,
      UO = 3,
      sO = 4,
      AO = "shaderPack:failedToCompile";
    class RO extends Error {
      constructor(OO) {
        super(`the shader pack can't run in this game: ${OO}`), this.messageKey = OO, this.name = "ShaderPackJoinError"
      }
    }
    let jO = !1;
    const eO = "strict";

    function yO(OO) {
      var DO;
      return null !== (DO = OO.harnessPolicy) && void 0 !== DO ? DO : eO
    }
    class iO {
      constructor(OO) {
        this.deps = OO, this.pagePack = void 0, this.loaded = null, this.policy = eO, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = OO.load().catch((DO => (OO.warn("the shader pack could not load: the game draws without it", DO), {
          status: "none"
        }))).then((async OO => (this.loaded = OO, "active" === OO.status && (this.handOverToPreviews(OO.pack, yO(OO)), this.policy = await this.homePolicy(OO), this.handOver()), OO)))
      }
      async join(OO) {
        this.leave();
        const DO = this.game,
          [MO, HO] = await Promise.all([this.pagePack, this.policyOf(OO)]);
        if (DO !== this.game || "none" === MO.status || jO) return null;
        const IO = "active" === MO.status ? (0, TO.u)(MO.pack, HO) : (0, SO.o)(MO.variants, HO);
        if (IO && "active" === MO.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (IO) {
          const OO = this.cantRun(MO, HO);
          if (null !== OO) return OO
        } else if ("blocked" === MO.status || null === this.packCore()) return null;
        return this.policy = HO, this.handOver(), IO && this.refused ? AO : (this.joined = !0, this.offInThisGame = !IO, null)
      }
      async joinWithoutGame() {
        this.leave();
        const OO = await this.pagePack;
        if ("active" !== OO.status || jO) return;
        const DO = yO(OO);
        DO !== this.policy && (this.policy = DO, this.handOver())
      }
      async replay(OO) {
        var DO;
        const MO = this.join(OO);
        this.replayGame = this.game;
        const TO = await MO;
        null === TO ? (await (null === (DO = this.deps.looks) || void 0 === DO ? void 0 : DO.ensure(this.joinedGlLook()).catch((OO => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", OO)
        }))), this.playable()) : this.deps.failInGame(TO, !1)
      }
      cantRun(OO, DO) {
        const {
          noWebGpu: MO
        } = this.deps, TO = this.packCore();
        if ("blocked" === OO.status) {
          return "shaderPack:failedUnchecked" === OO.messageKey && null === TO && MO.noAdapter ? MO.messageKey : OO.messageKey
        }
        return this.refused || this.failedPolicies.has(DO) ? AO : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !jO
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const OO = this.codeInJoinedGame();
        return null === OO ? null : (0, wO.e)(OO, this.policy)
      }
      implInJoinedGame() {
        const OO = this.codeInJoinedGame();
        return null === OO ? null : (0, wO.d)(OO)
      }
      codeInJoinedGame() {
        var OO;
        return this.runsInJoinedGame() && "active" === (null === (OO = this.loaded) || void 0 === OO ? void 0 : OO.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(AO);
          else {
            null !== this.couldntRun ? this.notify(uO.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [OO, DO] of this.fallbackPolicies) DO.has(this.policy) && this.notifyFallback(OO)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(OO) {
        for (const {
            code: DO,
            detail: MO
          }
          of OO) {
          if (DO !== EO.j.RenderShaderPackNotRun) continue;
          const OO = 255 & MO;
          if (null === this.deps.looks || OO === UO) switch (OO) {
            case CO:
              this.refused = !0, this.failed();
              break;
            case ZO:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case KO:
            case sO: {
              const DO = OO === sO ? "sky" : "model";
              let MO = this.fallbackPolicies.get(DO);
              MO || (MO = new Set, this.fallbackPolicies.set(DO, MO)), MO.add(this.policy), this.playing && this.notifyFallback(DO);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (jO) return;
        jO = !0, this.deps.droppedToClassic();
        const {
          looks: OO,
          core: DO,
          previews: MO
        } = this.deps, TO = () => {
          for (const OO of [DO, MO]) null !== OO && OO.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === OO) return void TO();
        (async () => {
          for (let MO = 1;; MO++) try {
            return void await OO.ensure("classic")
          } catch (DO) {
            if (3 === MO) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", DO);
            await (0, HO.d)(2e3)
          }
        })().finally(TO)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(AO) : this.failedWhileJoining = !0)
      }
      fail(OO) {
        const DO = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(OO, DO)
      }
      notifyFallback(OO) {
        this.notified.has(OO) || (this.notified.add(OO), this.notify(uO.h[OO].notice))
      }
      notify(OO, DO) {
        const MO = this.game;
        this.deps.notify(OO, (() => MO === this.game && this.joined), DO)
      }
      packCore() {
        const OO = this.loaded;
        return null === this.deps.looks || "active" === (null === OO || void 0 === OO ? void 0 : OO.status) && void 0 !== OO.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var OO;
        const DO = this.packCore();
        null !== DO && "active" === (null === (OO = this.loaded) || void 0 === OO ? void 0 : OO.status) && (pO(DO, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(OO, DO) {
        const {
          previews: MO
        } = this.deps;
        null === MO || null !== this.deps.looks && void 0 === OO.builtIn || pO(MO, {
          ...OO,
          policy: DO
        })
      }
      homePolicy(OO) {
        const DO = this.deps.likelyGame();
        return null !== OO.harnessPolicy || null === DO ? Promise.resolve(yO(OO)) : this.policyOf(DO)
      }
      policyOf(OO) {
        return this.deps.policyOf(OO).catch((OO => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", OO), eO)))
      }
    }
    const YO = "wasmShaderPackNotice";
    let WO = !1;

    function fO(OO, DO, SO, HO, aO) {
      let QO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const LO = Promise.all([Promise.resolve().then((() => MO(5691))), Promise.resolve().then((() => MO(5711)))]).then((DO => {
        let [{
          noteShaderPackPresetRenderer: MO
        }, {
          noteShaderPackPresetV2Renderer: TO,
          presetV2RendererOf: SO
        }] = DO;
        MO((() => Promise.resolve(null !== OO && "webgpu" === (null === aO || void 0 === aO ? void 0 : aO.backend)))), TO(SO(null !== OO, aO))
      })).catch((OO => {
        HO("the shader pack preset test could not load", OO)
      }));
      return WO || (WO = !0, IO.k.subscribe(YO, (OO => {
        let {
          translationKey: DO,
          stillCurrent: MO,
          reasonKey: TO
        } = OO;
        MO() && IO.k.kL("chat", (0, uO.l)(DO, TO))
      }))), new iO({
        load: async () => (await LO, async function(OO, DO) {
          const {
            shaderPackPage: SO,
            harnessShaderPackMode: HO
          } = await Promise.resolve().then((() => MO(5637))), IO = await SO.load();
          if ("active" !== IO.status) return IO;
          const {
            pack: uO
          } = IO;
          if (void 0 !== uO.builtIn) {
            if (null !== OO) {
              if (jO) return {
                status: "none"
              };
              try {
                await OO.ensure("low")
              } catch (aO) {
                return DO("WebGL2's built-in Low look did not load: the page draws the default's", aO), {
                  status: "none"
                }
              }
            }
            const MO = (0, TO.q)(uO.builtIn) && (null !== OO || zO());
            return {
              status: "active",
              pack: {
                builtIn: uO.builtIn,
                plantless: MO
              },
              harnessPolicy: HO()
            }
          }
          const {
            shaderPackTextures: kO
          } = await Promise.resolve().then((() => MO(5714)));
          return {
            status: "active",
            pack: {
              variants: uO.variants,
              layers: kO().layers,
              keepCircleShadows: uO.keepCircleShadows
            },
            harnessPolicy: HO()
          }
        }(QO, HO)),
        policyOf: NO,
        likelyGame: PO.i,
        core: OO,
        previews: DO,
        noWebGpu: SO,
        notify: (OO, DO, MO) => {
          const TO = {
            translationKey: OO,
            stillCurrent: DO,
            reasonKey: MO
          };
          IO.k.kL(YO, TO, !0)
        },
        failInGame: (OO, DO) => {
          DO && MO.e(330).then((() => MO(43932))).then((OO => {
            let {
              reportShaderPackFailedInGame: DO
            } = OO;
            DO()
          })).catch((OO => {
            HO("the shader pack's failure could not be reported", OO)
          })), IO.k.kL(uO.f, OO)
        },
        looks: QO,
        droppedToClassic: () => {
          (0, kO.f)(), MO.e(330).then((() => MO(43932))).then((OO => {
            let {
              reportLowDroppedToClassic: DO
            } = OO;
            DO()
          })).catch((OO => {
            HO("the built-in Low's drop to the default look could not be reported", OO)
          }))
        },
        warn: HO
      })
    }
    async function NO(OO) {
      var DO;
      const [{
        shaderPackPage: TO,
        harnessShaderPackMode: SO
      }, {
        getShaderPackPolicy: HO
      }] = await Promise.all([Promise.resolve().then((() => MO(5637))), MO.e(331).then((() => MO(55421)))]);
      return await TO.load(), null !== (DO = SO()) && void 0 !== DO ? DO : HO(OO)
    }
  },
  41601: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      d: () => xO,
      g: () => kO,
      i: () => aO,
      m: () => QO,
      o: () => gO
    });
    var TO = MO(41232),
      SO = MO(41606);
    const HO = "atlas:",
      IO = 3e4;
    class uO extends Error {
      constructor(OO, DO) {
        super(`fetching ${OO} answered HTTP ${DO}`), this.url = OO, this.status = DO, this.name = "TerrainTextureFetchError"
      }
    }

    function kO(OO) {
      if (!OO.startsWith(HO)) return null;
      const DO = Number(OO.slice(HO.length));
      return Number.isInteger(DO) && DO >= 0 ? DO : null
    }
    async function aO() {
      const OO = await MO.e(10).then((() => MO(39242)));
      return {
        atlasSheets: OO.blockAtlasUrls,
        texture: DO => {
          var MO, TO, HO;
          return null !== (MO = null !== (TO = null !== (HO = OO.animatedBlockTextures[DO]) && void 0 !== HO ? HO : OO.rotatedBlockTextures[DO]) && void 0 !== TO ? TO : SO.e[DO]) && void 0 !== MO ? MO : null
        }
      }
    }
    async function QO(OO) {
      const DO = new AbortController,
        MO = setTimeout((() => {
          DO.abort(new DOMException(`${OO} took over ${IO} ms`, "TimeoutError"))
        }), IO);
      let TO;
      try {
        const MO = await fetch(OO, {
          signal: DO.signal
        });
        if (!MO.ok) throw new uO(OO, MO.status);
        TO = await MO.blob()
      } finally {
        clearTimeout(MO)
      }
      const SO = await createImageBitmap(TO, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return gO(SO)
      } finally {
        SO.close()
      }
    }
    const LO = 8192;

    function gO(OO) {
      const {
        width: DO,
        height: MO
      } = OO, SO = Math.max(1, Math.min(MO, LO)), HO = (0, TO.c)(DO, SO, {
        willReadFrequently: !0
      });
      if (!HO) throw new Error("no 2D context to read the texture back");
      HO.globalCompositeOperation = "copy";
      const IO = new Uint8Array(DO * MO * 4);
      for (let TO = 0; TO < MO; TO += SO) {
        const uO = Math.min(SO, MO - TO);
        HO.drawImage(OO, 0, TO, DO, uO, 0, 0, DO, uO), IO.set(HO.getImageData(0, 0, DO, uO).data, TO * DO * 4)
      }
      return {
        width: DO,
        height: MO,
        pixels: IO
      }
    }
    async function zO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QO;
      const TO = [],
        SO = await Promise.all(OO.map((async OO => {
          var SO, IO;
          const uO = null !== (SO = null === (IO = DO.decoded) || void 0 === IO ? void 0 : IO.call(DO, OO)) && void 0 !== SO ? SO : null,
            aO = null === uO ? function(OO, DO) {
              if (OO.startsWith(HO)) {
                var MO;
                const TO = kO(OO);
                return null === TO ? null : null !== (MO = DO.atlasSheets[TO]) && void 0 !== MO ? MO : null
              }
              return DO.texture(OO)
            }(OO, DO) : null,
            QO = null !== uO && void 0 !== uO ? uO : null === aO ? null : MO(aO);
          if (null === QO) return TO.push({
            name: OO,
            url: aO,
            error: new Error(`no URL for terrain texture ${OO}`)
          }), null;
          try {
            const DO = await QO;
            if (DO.pixels.byteLength !== DO.width * DO.height * 4) throw new Error(`decoded ${DO.pixels.byteLength} bytes for ${DO.width}x${DO.height} texels`);
            return {
              name: OO,
              texture: DO
            }
          } catch (LO) {
            return TO.push({
              name: OO,
              url: aO,
              error: LO
            }), null
          }
        }))),
        IO = SO.filter((OO => null !== OO)),
        uO = new Uint32Array(2 * IO.length);
      IO.forEach(((OO, DO) => {
        let {
          texture: MO
        } = OO;
        uO[2 * DO] = MO.width, uO[2 * DO + 1] = MO.height
      }));
      return {
        handOver: {
          names: IO.map((OO => {
            let {
              name: DO
            } = OO;
            return DO
          })),
          textures: IO.map((OO => {
            let {
              texture: DO
            } = OO;
            return DO.pixels
          })),
          sizes: uO
        },
        failures: TO
      }
    }
    const EO = [2e3, 1e4, 3e4, 6e4, 12e4];

    function PO() {}
    class xO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EO,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = OO, this.retryMs = DO, this.keepBelow = MO, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aO,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const TO = ++this.started,
          SO = {
            decode: MO.decode,
            wholeAtlas: MO.wholeAtlas
          };
        return this.loadAndHandOver(DO, SO, OO, (() => {
          var OO;
          return TO < this.landed || !1 === (null === (OO = MO.wanted) || void 0 === OO ? void 0 : OO.call(MO))
        }), {
          onTaken: (OO, MO) => {
            this.landed = TO, this.current = {
              mine: TO,
              sources: DO,
              load: SO,
              LL: OO,
              failed: MO
            }
          }
        })
      }
      restore(OO) {
        var DO;
        const MO = this.current;
        if (null === MO) return Promise.resolve(null);
        if ((null === (DO = this.restoring) || void 0 === DO ? void 0 : DO.mine) === MO.mine) return this.restoring.done;
        const TO = {
          mine: MO.mine,
          done: this.restoreLanded(MO, OO).finally((() => {
            this.restoring === TO && (this.restoring = null)
          }))
        };
        return this.restoring = TO, TO.done
      }
      async restoreLanded(OO, DO) {
        const MO = () => this.landed !== OO.mine,
          {
            LL: TO
          } = OO;
        if (null !== TO) return this.stopped() ? null : this.core.setTerrainTextures(TO.names, TO.textures, TO.sizes);
        let SO = DO;
        for (let HO = 0;; HO++) {
          const DO = this.retryMs.at(HO),
            TO = {
              allOrNothingExcept: void 0 === DO ? void 0 : OO.failed
            },
            IO = await this.loadAndHandOver(OO.sources, OO.load, SO, MO, TO);
          if (!1 !== IO || void 0 === DO || this.stopped()) return IO;
          if (SO = PO, await new Promise((OO => {
              setTimeout(OO, DO)
            })), MO()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const HO = this.core.terrainTextureNames();
        var IO;
        if (0 === HO.length) return null === (IO = SO.onTaken) || void 0 === IO || IO.call(SO, null, new Set), !0;
        let uO, aO;
        try {
          uO = await OO(), aO = await zO(HO, uO, DO.decode)
        } catch (xO) {
          return TO() ? null : (MO({
            name: null,
            url: null,
            error: xO
          }), !1)
        }
        if (TO() || this.stopped()) return null;
        for (const kO of aO.failures) MO(kO);
        const QO = SO.allOrNothingExcept;
        if (void 0 !== QO && aO.failures.some((OO => {
            let {
              name: DO
            } = OO;
            return null === DO || !QO.has(DO)
          })) || !0 === DO.wholeAtlas && aO.failures.some((OO => {
            let {
              name: DO
            } = OO;
            return null === DO || null !== kO(DO)
          }))) return !1;
        const {
          handOver: LO
        } = aO, gO = function(OO) {
          return OO.textures.reduce(((OO, DO) => OO + DO.byteLength), 0)
        }(LO) < this.keepBelow, EO = this.core.setTerrainTextures(LO.names, LO.textures, LO.sizes, gO ? void 0 : () => {
          !async function(OO, DO) {
            await DO;
            for (const {
                buffer: TO
              }
              of OO) {
              const OO = TO;
              var MO;
              if (!OO.detached) null === (MO = OO.transfer) || void 0 === MO || MO.call(OO, 0)
            }
          }(LO.textures, uO.heldUntil)
        });
        if (EO) {
          var PO;
          const OO = new Set(aO.failures.flatMap((OO => {
            let {
              name: DO
            } = OO;
            return null === DO ? [] : [DO]
          })));
          null === (PO = SO.onTaken) || void 0 === PO || PO.call(SO, gO ? LO : null, OO)
        }
        return EO
      }
    }
  },
  41615: (OO, DO, MO) => {
    function TO(OO) {
      return "fetch" === OO || "timeout" === OO || "integrity" === OO ? "download" : "browser"
    }
    MO.d(DO, {
      d: () => SO,
      g: () => kO,
      j: () => QO,
      k: () => uO,
      n: () => IO,
      r: () => aO,
      s: () => TO,
      v: () => HO
    });
    const SO = "https://discord.gg/playbloxd";

    function HO(OO, DO) {
      return "download" === OO ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === OO || "noContext" === OO || "graphicsLost" === OO ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${OO}Title`,
        help: `wasmUnsupported:${OO}Help${DO?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: DO ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: DO ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === OO ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function IO(OO, DO) {
      return {
        ...HO(OO, DO),
        help: DO ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${OO}StillHelp`
      }
    }

    function uO(OO) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${OO}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function kO(OO, DO) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: DO ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: OO.code
        },
        discordLink: DO,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function aO() {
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

    function QO(OO, DO, MO) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: MO ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: OO.reason
        },
        discordLink: null === OO.name,
        confirm: DO ? "general:reconnect" : OO.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41484: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      g: () => aO
    });
    var TO = MO(96),
      SO = MO(6862);
    const HO = "webgpuPipeline";

    function IO(OO) {
      return OO.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let uO = null;

    function kO() {
      if (null === uO) try {
        OO = (0, TO.getBrowserName)(), DO = (0, TO.getBrowserVersion)(), MO = (0, TO.getOperatingSystem)(), SO = (0, TO.getOperatingSystemVersion)(), uO = `${OO.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===DO?"unknown":IO(DO)}-${MO}${void 0===SO?"":`_${IO(SO)}`}`
      } catch (HO) {
        console.warn("The user agent couldn't be read for its browser code", HO), uO = "unknown"
      }
      var OO, DO, MO, SO;
      return uO
    }

    function aO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const DO = `WGPU-${kO()}`,
        TO = (OO, TO) => {
          const {
            reason: IO,
            message: uO
          } = TO, kO = String(uO);
          if ((0, SO.s)(IO, kO)) return;
          const aO = {
            pipeline: null !== OO && void 0 !== OO ? OO : "",
            reason: String(IO),
            browserMessage: kO
          };
          Promise.resolve().then((() => MO(41468))).then((OO => {
            let {
              reportCrash: MO
            } = OO;
            MO({
              kind: "coreError",
              code: DO,
              site: HO,
              fatal: !1,
              message: `${aO.pipeline} ${aO.reason}: ${aO.browserMessage}`,
              details: aO,
              error: TO
            })
          })).catch((OO => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", OO)
          }))
        },
        IO = OO.createRenderPipelineAsync;
      OO.createRenderPipelineAsync = function(OO) {
        return IO.call(this, OO).catch((DO => {
          throw TO(OO.label, DO), DO
        }))
      };
      const uO = OO.createComputePipelineAsync;
      OO.createComputePipelineAsync = function(OO) {
        return uO.call(this, OO).catch((DO => {
          throw TO(OO.label, DO), DO
        }))
      }
    }
  },
  10077: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => jO,
      g: () => eO,
      j: () => sO,
      k: () => UO
    });
    var TO = MO(5660);
    const SO = 8,
      HO = 3,
      IO = 1,
      uO = 2,
      kO = 4,
      aO = 8,
      QO = 16,
      LO = 32,
      gO = 64,
      zO = 128,
      EO = 256,
      PO = 512,
      xO = 1024,
      XO = 2048,
      pO = 16384,
      wO = 32768,
      CO = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", TO.k, TO.h];

    function ZO(OO) {
      if (!OO) return 0;
      const DO = CO.indexOf(OO);
      if (DO <= 0) throw new Error(`"${OO}" is not a shader pack hook function`);
      return DO
    }

    function KO(OO) {
      if (0 === OO) return null;
      const DO = CO[OO];
      if (void 0 === DO) throw new Error(`${OO} is not a shader pack hook function id`);
      return DO
    }

    function UO(OO) {
      const DO = TO.c.length;
      return {
        strict: OO >= DO,
        program: TO.c[OO % DO]
      }
    }

    function sO(OO) {
      return Number(OO.strict) * TO.c.length + TO.c.indexOf(OO.program)
    }

    function AO(OO) {
      return "" === OO ? [] : OO.split(" ")
    }

    function RO(OO) {
      if (null === OO) return 0;
      if (OO === TO.k) return EO;
      if (OO === TO.h) return PO;
      throw new Error(`"${OO}" is not what bloxdSky calls`)
    }

    function jO(OO) {
      const DO = {
        variantFlags: new Uint16Array(SO),
        hooks: new Uint8Array(SO * HO),
        moduleCodes: Array(SO).fill(""),
        reads: Array(2 * SO).fill("")
      };
      for (const MO of OO) {
        const OO = sO(MO.key),
          TO = (OO, DO) => null === MO.hooks.surface || MO.reads.fragment.includes(OO) ? 0 : DO;
        DO.variantFlags[OO] = (MO.sceneDepth ? IO : 0) | (MO.movesVertices ? uO : 0) | (MO.sunShadow ? kO : 0) | (MO.airShadow ? aO : 0) | (MO.discards ? QO : 0) | TO("localPosition", LO) | TO("enchantSpeed", gO) | TO("enchantTier", zO) | RO(MO.sky) | (MO.noise ? xO : 0) | (MO.stars ? XO : 0) | (MO.texel ? pO : 0) | (MO.skyCells ? wO : 0), DO.hooks[OO * HO] = ZO(MO.hooks.vertex), DO.hooks[OO * HO + 1] = ZO(MO.hooks.surface), DO.hooks[OO * HO + 2] = ZO(MO.hooks.light), DO.moduleCodes[OO] = MO.moduleCode, DO.reads[2 * OO] = MO.reads.vertex.join(" "), DO.reads[2 * OO + 1] = MO.reads.fragment.join(" ")
      }
      if (OO.some((OO => void 0 !== OO.retryModuleCode))) {
        const MO = Array(SO).fill("");
        for (const DO of OO) MO[sO(DO.key)] = DO.retryModuleCode ?? "";
        DO.moduleCodes.push(...MO)
      }
      return DO
    }

    function eO(OO) {
      const {
        hooks: DO,
        moduleCodes: MO,
        reads: LO
      } = OO;
      return Array.from(OO.variantFlags, ((OO, gO) => {
        const zO = gO * HO,
          CO = MO[SO + gO];
        return {
          key: UO(gO),
          hooks: {
            vertex: KO(DO[zO]),
            surface: KO(DO[zO + 1]),
            light: KO(DO[zO + 2])
          },
          moduleCode: MO[gO],
          sceneDepth: 0 !== (OO & IO),
          sunShadow: 0 !== (OO & kO),
          airShadow: 0 !== (OO & aO),
          movesVertices: 0 !== (OO & uO),
          discards: 0 !== (OO & QO),
          sky: 0 !== (OO & EO) ? TO.k : 0 !== (OO & PO) ? TO.h : null,
          noise: 0 !== (OO & xO),
          stars: 0 !== (OO & XO),
          texel: 0 !== (OO & pO),
          skyCells: 0 !== (OO & wO),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(MO[gO]),
          reads: {
            vertex: AO(LO[2 * gO]),
            fragment: AO(LO[2 * gO + 1])
          },
          ...CO ? {
            retryModuleCode: CO
          } : {}
        }
      }))
    }
  },
  41571: (OO, DO, MO) => {
    MO.d(DO, {
      D: () => kO,
      E: () => IO,
      G: () => wO,
      H: () => xO,
      K: () => XO,
      O: () => pO,
      d: () => SO,
      e: () => TO,
      h: () => PO,
      j: () => zO,
      m: () => CO,
      o: () => QO,
      r: () => LO,
      t: () => HO,
      x: () => aO,
      z: () => uO
    });
    const TO = 3,
      SO = 0,
      HO = 1,
      IO = 2,
      uO = {
        uniform: 3,
        wg: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      kO = 10,
      aO = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      QO = {
        texture: 14,
        sampler: 15
      },
      LO = 256,
      gO = "BloxdPackInputs",
      zO = "bloxdPackInputs",
      EO = [{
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
      PO = 80;

    function xO() {
      const OO = EO.map((OO => {
          let {
            name: DO,
            type: MO
          } = OO;
          return `    ${DO}: ${MO},\n`
        })).join(""),
        DO = `@group(${TO})`,
        MO = QO;
      return `struct ${gO} {\n${OO}}\n${DO} @binding(${SO}) var<uniform> ${zO}: ${gO};\n${DO} @binding(${MO.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${DO} @binding(${MO.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function XO() {
      const OO = new Uint8Array(LO * LO * 4);
      for (let DO = 0; DO < OO.length; DO++) {
        let MO = DO ^ DO >>> 16;
        MO = Math.imul(MO, 2146121005), MO ^= MO >>> 15, MO = Math.imul(MO, 2221713035), OO[DO] = (MO ^ MO >>> 16) >>> 24
      }
      return OO
    }

    function pO(OO, DO) {
      const MO = new DataView(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, PO),
        [TO, SO, HO, IO, uO, kO] = EO;
      MO.setFloat32(TO.offset, DO.seconds, !0), MO.setUint32(SO.offset, DO.lit ? 1 : 0, !0);
      for (let aO = 0; aO < 3; aO++) MO.setInt32(HO.offset + 4 * aO, DO.renderOffset[aO], !0), MO.setFloat32(IO.offset + 4 * aO, DO.sunDirection[aO], !0), MO.setFloat32(uO.offset + 4 * aO, DO.eyePosition[aO], !0), MO.setFloat32(kO.offset + 4 * aO, DO.shadowDirection[aO], !0)
    }

    function wO(OO) {
      const DO = new Uint32Array(Math.max(1, OO.length));
      return OO.forEach(((OO, MO) => {
        let {
          id: TO,
          rotation: SO
        } = OO;
        DO[MO] = 65535 & TO | (3 & SO) << 16
      })), DO
    }
    const CO = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41623: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      c: () => HO,
      d: () => kO,
      h: () => IO,
      k: () => SO
    });
    const TO = /^alloc_failed (\d+) bytes$/;

    function SO(OO, DO) {
      return HO(OO, DO) ? `trap=alloc_failed ${DO} bytes` : `trap=${OO}`
    }

    function HO(OO, DO) {
      return "unreachable" === OO && DO > 0
    }

    function IO(OO, DO, MO) {
      const TO = function(OO) {
        return OO instanceof WebAssembly.RuntimeError ? /unreachable/i.test(OO.message) ? "unreachable" : /out of bounds/i.test(OO.message) ? "out_of_bounds" : "runtime_error" : (OO instanceof RangeError || OO instanceof Error && "InternalError" === OO.name) && /call stack|recursion/i.test(OO.message) ? "stack_overflow" : "js_error"
      }(OO);
      if ("unreachable" !== TO) return {
        kind: TO,
        panic: null,
        refusedBytes: 0
      };
      const SO = DO(),
        HO = MO();
      return {
        kind: TO,
        panic: HO > 0 ? null : SO,
        refusedBytes: HO
      }
    }
    const uO = 300;

    function kO(OO) {
      return OO.replace(/\s*\n\s*/g, " / ").slice(0, uO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);