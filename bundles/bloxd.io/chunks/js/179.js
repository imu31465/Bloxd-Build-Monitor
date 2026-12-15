export const id = 179;
export const ids = [179];
export const modules = {
  37630: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      f: () => zO
    });
    var kO = EO(849),
      LO = EO(37635);

    function zO() {
      var OO;
      return null !== (OO = (0, kO.t)()) && void 0 !== OO ? OO : "unknown"
    }

    function nO(OO, yO, EO, kO, zO) {
      const nO = null === yO ? "untimed" : `${Math.round(yO)} ms`;
      return `frames stalled, ${EO}, gpu ${(0,LO.d)(zO)}, blocking ${nO}, drawn ${Math.round(OO)} ms apart, timers ${kO.timers}, timer gap ${Math.round(kO.longestGapMs)} ms`
    }
  },
  11919: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      d: () => BO,
      f: () => nO,
      h: () => QO,
      l: () => hO,
      n: () => tO,
      r: () => VO
    });
    var kO = EO(809),
      LO = EO(6594);

    function zO(OO) {
      return nO(OO) === kO.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function nO(OO) {
      return "object" === typeof OO && null !== OO ? OO.code : void 0
    }
    const dO = new Set([kO.e.failedConnectionArgs.code, kO.e.failedConnectionArgs2.code, kO.e.failedConnectionArgs4.code, kO.e.failedConnectionArgs5.code]);

    function BO(OO) {
      return "refused" === (null === OO || void 0 === OO ? void 0 : OO.at) && dO.has(OO.code)
    }
    let HO = 0;

    function QO() {
      return HO++, 1 === HO ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function hO(OO) {
      var yO;
      return null !== (yO = Object.keys(LO.d).find((yO => LO.d[yO] === OO))) && void 0 !== yO ? yO : null
    }

    function VO(OO) {
      return "notWhitelisted" === OO ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const tO = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37635: (OO, yO, EO) => {
    function kO(OO) {
      return String(OO).replace(/\d/g, (OO => String.fromCharCode(97 + Number(OO))))
    }
    EO.d(yO, {
      d: () => kO
    })
  },
  40800: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      g: () => nO
    });
    var kO = EO(40789);
    const LO = ["boot", "core_ready", "joined"];
    class zO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = OO, this.frames = yO, this.onOver = EO, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = OO, this.step = EO, this.stepAtMs = OO, yO || this.show(OO), !0)
      }
      reach(OO, yO) {
        !this.open || LO.indexOf(OO) <= LO.indexOf(this.step) || (this.step = OO, this.stepAtMs = yO, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(yO - this.visibleFromMs, 0), this.visibleFromMs = yO, this.gap.restart(yO)))
      }
      pageShown(OO) {
        this.open && null === this.visibleFromMs && this.show(OO)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(OO, yO) {
        var EO, kO, LO, zO;
        const nO = this.startMs;
        if (null === nO || this.over) return null;
        const dO = null === this.visibleFromMs ? 0 : Math.max(yO - this.visibleFromMs, 0);
        if (this.visibleMs + dO < 2e3) return "hidden" !== OO ? this.done() : null !== this.visibleFromMs && (this.hide(yO), this.hides++), null;
        const BO = null === this.visibleFromMs ? null : this.gap.seen(yO),
          HO = {
            end: OO,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + dO,
            visibleMs: this.visibleMs + dO,
            waitedMs: Math.max(yO - nO, 0),
            stepWaitedMs: Math.max(yO - this.stepAtMs, 0),
            hides: this.hides,
            page: null === BO ? "" : this.gap.words(!1, yO),
            seenMs: null !== (EO = null === BO || void 0 === BO ? void 0 : BO.spanMs) && void 0 !== EO ? EO : 0,
            rafs: null !== (kO = null === BO || void 0 === BO ? void 0 : BO.rafs) && void 0 !== kO ? kO : 0,
            timers: null !== (LO = null === BO || void 0 === BO ? void 0 : BO.timers) && void 0 !== LO ? LO : 0,
            timerGapMs: null !== (zO = null === BO || void 0 === BO ? void 0 : BO.longestGapMs) && void 0 !== zO ? zO : 0
          };
        return this.done(), HO
      }
      show(OO) {
        this.visibleFromMs = OO, this.gap.restart(OO), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(OO) {
        if (null === this.visibleFromMs) return;
        const yO = Math.max(OO - this.visibleFromMs, 0);
        this.visibleMs += yO, this.stepVisibleMs += yO, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function nO(OO, yO) {
      const EO = [
        ["", `boot unshown, ${OO.step}, ended ${OO.end}`], ...yO.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...yO.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === yO.videoAd ? [] : [
          [", ", `ad:${yO.videoAd}`]
        ],
        [", ", `step visible ${(0,kO.m)(OO.stepVisibleMs)}`],
        [", ", `visible ${(0,kO.m)(OO.visibleMs)}`], ...OO.page.split(" ").filter((OO => "" !== OO)).map(((OO, yO) => [0 === yO ? ", " : " ", OO])), [", ", `waited ${(0,kO.m)(OO.waitedMs)}`], ...OO.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, kO.j)(EO)
    }
  },
  40822: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      c: () => HO,
      e: () => dO,
      i: () => zO
    });
    var kO = EO(809),
      LO = EO(3230);

    function zO(OO) {
      const yO = OO.endsWith(kO.m);
      return {
        text: (yO ? OO.slice(0, -kO.m.length) : OO) || null,
        dropsCache: yO
      }
    }
    const nO = "Either your internet isn't working or this is a bug.";

    function dO(OO, yO) {
      const EO = HO(OO);
      return null !== EO.name && "" === kO.e[EO.name].text && null !== yO ? yO : EO.reason
    }
    const BO = "You were removed from the game.";

    function HO(OO) {
      var yO;
      let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const zO = null !== (yO = Object.keys(kO.e).find((yO => kO.e[yO].code === OO))) && void 0 !== yO ? yO : null;
      if (null === zO) return {
        code: OO,
        name: zO,
        reason: null !== EO && void 0 !== EO ? EO : `${nO}\nCode: ${OO}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: dO,
        canReconnect: HO = !1
      } = kO.e[zO], QO = OO === kO.e.outdatedVersion.code || OO === kO.e.loadRecaptchaError.code;
      return {
        code: OO,
        name: zO,
        reason: "" !== dO ? dO : null !== EO && void 0 !== EO ? EO : OO === kO.e.gameOrPluginKick.code ? BO : `Code: ${OO}`,
        canReconnect: HO,
        automaticallyReconnect: (0, LO.x)(OO),
        requiresRefresh: QO
      }
    }
  },
  40767: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO,
      e: () => QO,
      h: () => nO,
      k: () => LO,
      m: () => dO,
      n: () => HO
    });
    class kO extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function LO(OO) {
      return OO instanceof RangeError && /call stack/i.test(OO.message) || OO instanceof Error && "InternalError" === OO.name && /recursion/i.test(OO.message)
    }
    const zO = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function nO(OO) {
      var yO;
      return OO instanceof WebAssembly.RuntimeError || OO instanceof kO || LO(OO) && zO.test(null !== (yO = OO.stack) && void 0 !== yO ? yO : "")
    }

    function dO(OO, yO) {
      if (nO(OO)) throw OO;
      console.error(yO, OO)
    }

    function BO(OO, yO, EO, LO, zO) {
      if (yO % LO !== 0 || yO + EO > OO.byteLength) throw new kO(`${zO}: ${EO} bytes at ${yO}, ${LO}-aligned, outside ${OO.byteLength} bytes of memory`)
    }

    function HO(OO, yO, EO, kO, LO) {
      return 0 === EO ? null : (BO(yO, EO, kO * OO.BYTES_PER_ELEMENT, OO.BYTES_PER_ELEMENT, LO), new OO(yO, EO, kO))
    }

    function QO(OO, yO, EO, kO, LO) {
      return 0 === yO ? null : (BO(OO, yO, EO, kO, LO), new DataView(OO, yO, EO))
    }
  },
  40874: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO
    });
    const kO = {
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
  40736: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => gO,
      f: () => wO,
      j: () => VO,
      m: () => hO
    });
    const kO = 2e3,
      LO = "unavailable";
    let zO = () => Promise.resolve().then((() => EO(2203))),
      nO = null,
      dO = null,
      BO = HO();

    function HO() {
      let OO = () => {};
      return {
        promise: new Promise((yO => {
          OO = () => {
            yO(null)
          }
        })),
        resolve: OO
      }
    }

    function QO() {
      if (null === nO) {
        const OO = zO();
        nO = OO, OO.then((yO => {
          nO === OO && (dO = yO)
        }), (() => {
          nO === OO && (nO = null)
        }))
      }
      return nO
    }

    function hO() {
      QO().catch((() => {}))
    }

    function VO() {
      BO.resolve()
    }

    function tO(OO, yO, EO, kO) {
      if (null === OO) return {
        errorKind: yO,
        fingerprint: LO,
        dedupe: `${yO}|${kO}`
      };
      const {
        fingerprint: zO
      } = OO.clientErrorKey(yO, EO, kO);
      return {
        errorKind: yO,
        fingerprint: zO,
        dedupe: zO
      }
    }

    function gO(OO, yO, EO, kO) {
      return null === dO ? kO ? (hO(), tO(null, OO, yO, EO)) : null : tO(dO, OO, yO, EO)
    }
    async function wO(OO, yO, EO) {
      let LO;
      const zO = new Promise((OO => {
        LO = setTimeout((() => {
          OO(null)
        }), kO)
      }));
      try {
        return tO(await Promise.race([QO(), zO, BO.promise]), OO, yO, EO)
      } catch {
        return tO(null, OO, yO, EO)
      } finally {
        clearTimeout(LO)
      }
    }
  },
  40734: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      BUILT_IN_ANIMATIONS_SITE: () => yy,
      CAMERA_DIRECTOR_SITE: () => dy,
      CORE_ERRORS_SITE: () => aO,
      EVENT_OVERFLOW_SITE: () => Oy,
      FIRST_VIEW_SITE: () => Ly,
      GraphicsLostError: () => BE,
      JOIN_SITE: () => PO,
      LEAVE_SITE: () => rO,
      MAIN_THREAD_SITE: () => zy,
      MODEL_FEED_SITE: () => WO,
      MODEL_POOL_SITE: () => AO,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => hy,
      NON_FATAL_REPORTS_PER_SESSION: () => oy,
      PIXEL_N_CHANGE_MEASUREMENT: () => rE,
      PREVIEW_ANIMATIONS_SITE: () => MO,
      QUALITY_STEPS_SITE: () => By,
      RENDER_RELOAD_SITE: () => SO,
      REQUEST_DEVICE_SITE: () => ny,
      TEXTURE_NAMES_SITE: () => eO,
      TEXTURE_PACK_FEED_SITE: () => Ey,
      TEXTURE_PACK_SWAP_SITE: () => ky,
      TurnstilePageError: () => KE,
      WASM_LOAD_SITE: () => CO,
      countRenderLost: () => nk,
      crashError: () => xy,
      crashReportsSettled: () => Ay,
      deviceLossFields: () => yE,
      deviceLossWords: () => Ek,
      flushCrashReports: () => ry,
      joinFailureCode: () => cE,
      loadRecoveryCode: () => tE,
      lokiTransport: () => gy,
      modelFailureCode: () => pE,
      readTrap: () => LE,
      renderLoss: () => zk,
      renderReloadMessage: () => kk,
      reportBootUnshown: () => CE,
      reportCameraDirectorFault: () => SE,
      reportCoreErrors: () => My,
      reportCrash: () => Ny,
      reportDataLoadFailure: () => Vk,
      reportDisconnect: () => vE,
      reportDroppedRequiredLimits: () => wE,
      reportEventOverflow: () => TE,
      reportFirstViewNoTerrain: () => XE,
      reportFirstViewUnshown: () => aE,
      reportGlOpenReload: () => bE,
      reportLightFault: () => xE,
      reportLoadRecovery: () => gE,
      reportLoadReload: () => UE,
      reportMainStall: () => PE,
      reportMemoryShed: () => IE,
      reportModelFailure: () => mE,
      reportModelPoolFailure: () => jE,
      reportModelsModuleRetry: () => sE,
      reportNoBackendRetry: () => hE,
      reportPageJoinFailure: () => fE,
      reportPixelNChange: () => WE,
      reportReconnectGaveUp: () => JE,
      reportRenderRecovery: () => ay,
      reportRenderReload: () => Hk,
      reportReplayFault: () => eE,
      reportStaleBuildReload: () => gk,
      reportStoppedCore: () => nE,
      reportTerrainTextureFailure: () => Qk,
      reportTexturePackFeedLoadFailure: () => iE,
      reportTexturePackKeptOut: () => lE,
      reportUnstreamedCoreLoad: () => RE,
      reportUnusedSeat: () => ZE,
      reportWorkerLost: () => uE,
      reportWorkerStartTimeout: () => AE,
      reportWorldgenGaveUp: () => NE,
      reportWorldgenLoadFailure: () => oE,
      reportWorldgenWorkerLost: () => qE,
      resetCrashReports: () => ey,
      setCrashAdPreload: () => Gy,
      setCrashBackend: () => fy,
      setCrashCoreRecycles: () => Zy,
      setCrashScreen: () => Ry,
      setCrashTransport: () => Dy,
      showCrash: () => zE,
      showJoinFailure: () => FE,
      showUnsupported: () => HE,
      unknownSkyWords: () => Sy,
      unsupportedCrashScreen: () => QE,
      warmCrashCounts: () => Yy
    });
    var kO = EO(699),
      LO = EO(109),
      zO = EO(797),
      nO = EO(1611),
      dO = EO(1484),
      BO = EO(2224),
      HO = EO(849),
      QO = EO(2217),
      hO = EO(6206),
      VO = EO(40736),
      tO = EO(7266),
      gO = EO(40743),
      wO = EO(37635),
      bO = EO(3230),
      DO = EO(37630),
      UO = EO(6370),
      RO = EO(741),
      KO = EO(733),
      cO = EO(3237),
      FO = EO(8980),
      fO = EO(1056),
      GO = EO(40759),
      ZO = EO(40789),
      vO = EO(40800),
      JO = EO(40807),
      pO = EO(40812),
      mO = EO(40816),
      jO = EO(40714),
      sO = EO(3171),
      oO = EO(3174),
      iO = EO(40847),
      lO = EO(40798),
      TO = EO(40871),
      uO = EO(40883),
      qO = EO(5764),
      xO = EO(40890),
      NO = EO(40665),
      IO = EO(40445),
      YO = EO(40896);
    const XO = "[bloxd-wasm-client]",
      aO = "coreErrors",
      CO = "wasmLoad",
      PO = "join",
      rO = "leave",
      WO = "modelFeed",
      AO = "modelWorkerPool",
      eO = "textureNames",
      SO = "renderReload",
      MO = "previewAnimations",
      Oy = "eventOverflow",
      yy = "builtInAnimations",
      Ey = "texturePackFeed",
      ky = "texturePackSwap",
      Ly = "firstView",
      zy = "mainThread",
      ny = "requestDevice",
      dy = "cameraDirector",
      By = "qualitySteps",
      Hy = 300,
      Qy = 64,
      hy = 8;
    let Vy = 0;
    const ty = new Set,
      gy = (OO, yO) => {
        const EO = vy[OO.kind],
          kO = {
            backend: Ky,
            adPreload: cy,
            coreRecycles: Fy
          };
        if (null === EO) return void wy(OO, yO, kO, null);
        const LO = (0, VO.b)(EO, OO.message, OO.code, OO.fatal);
        null === LO ? Py("Loki", (async () => {
          wy(OO, yO, kO, await (0, VO.f)(EO, OO.message, OO.code))
        })) : wy(OO, yO, kO, LO)
      };

    function wy(OO, yO, EO, kO) {
      let {
        backend: LO,
        adPreload: zO,
        coreRecycles: nO
      } = EO;
      const {
        kind: BO,
        code: HO,
        site: hO,
        fatal: VO,
        details: tO
      } = OO;
      if (!VO)
        if (null === kO || (0, QO.b)(kO.errorKind) || ty.has(kO.dedupe)) {
          if (Vy >= hy) return;
          Vy++
        } else ty.add(kO.dedupe);
      const gO = {
        ...tO,
        kind: BO,
        code: HO,
        site: hO,
        fatal: String(VO),
        backend: LO
      };
      zO && (gO.adPreload = "true"), nO > 0 && (gO.coreRecycles = String(nO)), null !== kO && (gO.errorKind = kO.errorKind, gO.fingerprint = kO.fingerprint), yO instanceof Error && "string" === typeof yO.stack && (gO.causeStack = yO.stack.slice(0, 2e3)), (0, dO.bR)(xy(OO, yO), gO)
    }
    let by = gy;

    function Dy(OO) {
      const yO = by;
      return by = OO, yO
    }
    let Uy = () => {};

    function Ry(OO) {
      const yO = Uy;
      return Uy = OO, yO
    }
    let Ky = "unpicked",
      cy = !1,
      Fy = 0;

    function fy(OO) {
      Ky = OO
    }

    function Gy(OO) {
      cy = OO
    }

    function Zy(OO) {
      Fy = OO
    }
    const vy = {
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
      Jy = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      py = new Set(["unstreamedLoad"]),
      my = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function jy(OO) {
      return my.has(OO) || py.has(OO)
    }
    let sy = !1;
    const oy = 20,
      iy = new Map;
    let ly = 0,
      Ty = 0;
    const uy = new Set,
      qy = new Set;

    function xy(OO, yO) {
      const EO = Object.assign(new Error(`${OO.code}: ${OO.message}`), {
        name: "WasmClientCrash",
        cause: null !== yO && void 0 !== yO ? yO : void 0
      });
      return yO instanceof Error && yO.stack && (EO.stack = yO.stack), EO
    }

    function Ny(OO) {
      var yO, kO;
      const {
        kind: LO,
        code: zO,
        site: nO,
        fatal: dO,
        message: HO,
        error: QO
      } = OO, hO = !1 !== OO.toTransport && !py.has(LO), VO = !dO && hO && !my.has(LO), tO = {
        kind: LO,
        code: zO,
        site: nO,
        fatal: dO,
        message: HO,
        details: null !== (yO = OO.details) && void 0 !== yO ? yO : {}
      }, gO = `${zO}@${nO}${void 0===OO.instance?"":`#${OO.instance}`}${dO?"!":""}`, wO = (null !== (kO = iy.get(gO)) && void 0 !== kO ? kO : 0) + 1;
      if (iy.set(gO, wO), 1 === wO && (jy(LO) || Cy((() => {
          const yO = OO.countAs;
          void 0 === yO || uy.has(yO.errorKind) ? (0, BO.l)(LO, zO, HO) : (0, BO.i)(yO.errorKind, yO.code, `${yO.error.name}: ${yO.error.message}`)
        }))), void 0 !== OO.countAs && 1 === wO && Xy(OO.countAs), wO > 1 ? 0 === (wO & wO - 1) && Cy((() => {
          console.warn(`${XO} ${zO} at ${nO} reported ${wO} times`)
        })) : VO && ly >= oy ? Cy((() => {
          console.warn(`${XO} ${LO} ${zO} at ${nO}: ${HO} (not sent: the session's ${oy} went)`, tO.details, null !== QO && void 0 !== QO ? QO : "")
        })) : (VO && ly++, function(OO, yO, kO, LO) {
          var zO, nO;
          const {
            kind: dO,
            code: HO,
            site: QO,
            fatal: hO,
            message: VO,
            details: tO
          } = OO;
          Cy((() => {
            (hO ? console.error : console.warn)(`${XO} ${dO} ${HO} at ${QO}: ${VO}`, tO, null !== yO && void 0 !== yO ? yO : "")
          }));
          const gO = Jy[dO],
            wO = null !== (zO = null !== (nO = vy[dO]) && void 0 !== nO ? nO : gO) && void 0 !== zO ? zO : null;
          LO || null === wO || Iy((async () => {
            const {
              reportCappedWasmFailure: yO,
              reportUncappedWasmFailure: kO,
              reportWasmFailure: LO
            } = await EO.e(265).then((() => EO(37625))), zO = my.has(dO) ? kO : void 0 === gO ? LO : yO, nO = function(OO) {
              let {
                kind: yO,
                site: EO,
                fatal: kO,
                details: LO
              } = OO;
              if ("crash" !== yO) return;
              return {
                ...LO,
                site: EO,
                fatal: String(kO)
              }
            }(OO), QO = () => {
              void 0 === nO ? zO(wO, VO, HO) : zO(wO, VO, HO, nO)
            };
            jy(dO) ? (0, BO.d)(QO) : QO()
          }));
          kO && Cy((() => {
            by(OO, yO)
          }))
        }(tO, QO, hO, void 0 !== OO.countAs)), dO) {
        var bO;
        const yO = null !== (bO = OO.screen) && void 0 !== bO ? bO : {
          text: (0, uO.h)(tO, !0),
          reload: !0,
          stillBlocked: null
        };
        Cy((() => {
          Uy(yO)
        }))
      }
      return tO
    }

    function Iy(OO) {
      Py("counts", (async () => {
        const {
          peekVisitSessionId: yO
        } = await Promise.resolve().then((() => EO(1136)));
        null !== yO() && (await OO(), sy = !0)
      }))
    }

    function Yy() {
      Promise.all([Promise.resolve().then((() => EO(1136))), EO.e(265).then((() => EO(37625)))]).catch((OO => {
        console.warn(`${XO} the counts' modules didn't load ahead`, OO)
      }))
    }

    function Xy(OO) {
      uy.has(OO.errorKind) || (uy.add(OO.errorKind), Iy((async () => {
        const {
          reportClientError: yO
        } = await Promise.resolve().then((() => EO(2195)));
        yO(OO.errorKind, OO.error, OO.code, !0, void 0, OO.fields)
      })))
    }

    function ay(OO, yO) {
      Py("render_lost", (async () => {
        const [{
          reportClientError: kO
        }, {
          CAPPED_COUNTS_VISIT_CAP: LO
        }] = await Promise.all([Promise.resolve().then((() => EO(2195))), EO.e(265).then((() => EO(37625)))]);
        kO("render_lost", yO, OO, !0, LO)
      }))
    }

    function Cy(OO) {
      try {
        OO()
      } catch (yO) {
        try {
          console.warn(`${XO} could not send a report`, yO)
        } catch {}
      }
    }

    function Py(OO, yO) {
      try {
        const EO = yO().catch((yO => {
          console.warn(`${XO} could not send the report to ${OO}`, yO)
        })).finally((() => {
          qy.delete(EO)
        }));
        qy.add(EO)
      } catch (EO) {
        console.warn(`${XO} could not send the report to ${OO}`, EO)
      }
    }
    async function ry(OO) {
      let yO;
      (0, VO.j)();
      const EO = new Promise((EO => {
        yO = setTimeout(EO, OO)
      }));
      await Promise.race([Wy(), EO]), clearTimeout(yO)
    }
    async function Wy() {
      if (await Promise.allSettled([...qy]), sy) try {
        const {
          flushClientAnalyticsEvents: OO
        } = await Promise.resolve().then((() => EO(1807)));
        await OO()
      } catch (OO) {
        console.warn(`${XO} could not send the counts`, OO)
      }
    }
    async function Ay() {
      for (; qy.size > 0;) await Promise.allSettled([...qy])
    }

    function ey() {
      iy.clear(), ly = 0, sy = !1, Vy = 0, ty.clear(), Ty = 0, uy.clear(), (0, gO.w)()
    }

    function Sy(OO) {
      const yO = "object" === typeof OO && null !== OO ? OO.type : OO;
      return "string" !== typeof yO ? "sky not named" : `sky ${JSON.stringify(Array.from(yO).slice(0,Qy).join(""))}`
    }

    function My(OO, yO, EO, kO) {
      Ty += yO;
      for (const {
          code: dO,
          detail: BO
        }
        of OO) {
        var LO, zO, nO;
        const OO = (0, tO.oe)(dO),
          yO = (0, gO.g)(dO, BO),
          HO = (0, gO.m)(dO, BO),
          QO = yO ? "CORE-RenderLinkPending" : null !== HO ? (0, gO.l)(HO) : `CORE-${OO}`,
          hO = (0, gO.d)(dO, BO),
          VO = null === kO || void 0 === kO ? void 0 : kO(dO, BO),
          bO = void 0 !== (null === hO || void 0 === hO ? void 0 : hO.gpuDetails),
          DO = bO ? null === (LO = (0, KO.A)()) || void 0 === LO ? void 0 : LO.renderer : void 0,
          UO = bO ? ` ${(0,gO.r)()}` : "",
          RO = Array.from([DO && `gpu ${(0,wO.d)(DO)}`, VO].filter(Boolean).join("; ")).slice(0, Hy).join(""),
          cO = `core error ${OO}${null!==(zO=null===hO||void 0===hO?void 0:hO.words)&&void 0!==zO?zO:""}${UO}${RO?`: ${RO}`:""}`,
          FO = {
            errorCode: String(dO),
            detail: String(BO),
            droppedBefore: String(Ty),
            wasmBuild: EO.wasm,
            clientVersion: EO.client,
            ...null === hO || void 0 === hO ? void 0 : hO.gpuDetails,
            ...yE(dO, BO)
          };
        (0, gO.i)(dO, BO) ? Cy((() => {
          console.info(`${XO} coreError ${QO}: ${cO} (not sent: a session's underwater twins note, no failure)`, FO)
        })): null !== hO && (0, gO.u)(hO) ? Cy((() => {
          console.warn(`${XO} coreError ${QO}: ${cO} (not sent: the session's render warnings of its kind went)`, FO)
        })) : OE(dO) ? Cy((() => {
          console.warn(`${XO} coreError ${QO}: ${cO} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, FO)
        })) : Ny({
          kind: yO || "recovered" === HO ? "recovered" : kE(dO, BO),
          code: QO,
          site: aO,
          fatal: !1,
          message: cO,
          details: FO,
          instance: null !== (nO = null === hO || void 0 === hO ? void 0 : hO.instance) && void 0 !== nO ? nO : EE(dO, BO)
        })
      }
    }

    function OE(OO) {
      if (OO !== tO.G.AudioUnknownSound && OO !== tO.G.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: yO,
        lobbyName: EO
      } = (0, nO.e)();
      return null !== yO && (!!(0, kO.k)(yO) || OO === tO.G.AudioUnknownSound && (0, LO.h)(yO, EO))
    }

    function yE(OO, yO) {
      if (OO !== tO.G.RenderDeviceLost) return;
      const EO = yO >>> tO.O.LINKS_IN_FLIGHT_SHIFT & tO.O.LINKS_IN_FLIGHT_MAX,
        kO = yO >>> tO.O.OLDEST_LINK_SHIFT & tO.O.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(EO),
        oldestLinkMs: String(kO * tO.O.OLDEST_LINK_UNIT_MS)
      }
    }

    function EE(OO, yO) {
      return OO === tO.G.RenderDeviceLost && 0 !== (yO & tO.O.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function kE(OO, yO) {
      return OO === tO.G.JobsHeapGaveUp ? "meshHeap" : (0, gO.h)(OO, yO) ? "linksReadAfterView" : (0, gO.e)(OO, yO) ? "linkCensus" : "coreError"
    }

    function LE(OO) {
      return (0, xO.j)(OO instanceof NO.b ? OO.trap : OO, sO.G, sO.lb)
    }

    function zE(OO, yO, EO) {
      return dE(OO, yO, EO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function nE(OO, yO, EO) {
      return dE(OO, yO, EO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function dE(OO, yO, EO, kO, LO) {
      let {
        memoryDetails: zO = {},
        memoryStep: nO
      } = kO;
      const {
        code: dO,
        details: BO,
        message: HO
      } = (0, GO.P)(OO, yO), QO = [];
      Object.assign(BO, (0, IO.b)(OO.error)), null !== EO && (BO.trapKind = EO.kind, null !== EO.panic && (BO.panic = (0, xO.h)(EO.panic)), EO.refusedBytes > 0 && (BO.refusedAllocation = String(EO.refusedBytes)), QO.push((0, xO.l)(EO.kind, EO.refusedBytes))), void 0 !== nO && QO.push(`memory=${nO}`);
      const hO = OO.error instanceof BE;
      return Ny({
        kind: "crash",
        code: dO,
        site: OO.site,
        fatal: LO,
        message: [...QO, HO].join("; "),
        details: {
          ...BO,
          ...zO,
          ...void 0 === nO ? {} : {
            memoryStep: nO
          }
        },
        error: OO.error,
        screen: hO ? QE("graphicsLost") : void 0
      })
    }
    class BE extends Error {}

    function HE(OO, yO, EO) {
      return Ny({
        kind: "unsupported",
        code: yO,
        site: CO,
        fatal: !0,
        message: EO,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: OO,
          status: yO
        },
        screen: QE(OO)
      })
    }

    function QE(OO) {
      const yO = (0, zO.u)(RO.siteUsed),
        EO = (0, uO.x)(OO, yO),
        kO = "noContext" === OO || "graphicsLost" === OO ? (0, uO.r)(OO, yO) : null;
      return {
        text: EO,
        reload: "general:tryAgain" === EO.confirm,
        stillBlocked: kO
      }
    }

    function hE(OO, yO, EO) {
      return Ny({
        kind: "recovered",
        code: "reprobed" === OO ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: CO,
        fatal: !1,
        message: EO,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: yO,
          step: OO
        }
      })
    }
    const VE = 9;

    function tE(OO) {
      const yO = "recovered" === OO.outcome ? "recovered" : "gave_up",
        EO = "load" === OO.step ? `wasm_load_${yO}${OO.oom?"_oom":""}` : `no_context_${yO}`;
      return "recovered" === OO.outcome ? `${EO}_t${Math.min(OO.tries,VE)}` : "load" === OO.step ? `${EO}_${OO.stage}` : EO
    }

    function gE(OO) {
      const {
        step: yO,
        outcome: EO,
        tries: kO,
        detail: LO,
        details: zO = {}
      } = OO, nO = "load" === OO.step ? {
        stage: OO.stage,
        ...OO.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Ny({
        kind: "recovered",
        code: tE(OO),
        site: CO,
        fatal: !1,
        message: LO,
        details: {
          ...zO,
          step: yO,
          outcome: EO,
          tries: String(kO),
          ...nO
        }
      })
    }

    function wE(OO) {
      return Ny({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: ny,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: OO.join(",")
        }
      })
    }

    function bE(OO) {
      return Ny({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: CO,
        fatal: !1,
        message: OO
      })
    }
    const DE = "reload=wasm";

    function UE(OO, yO, EO) {
      return Ny({
        kind: "unsupported",
        code: yO,
        site: CO,
        fatal: !1,
        message: [DE, EO].join("; "),
        details: {
          cause: OO,
          status: yO,
          fallback: "wasmReload"
        }
      })
    }

    function RE() {
      const {
        code: OO,
        message: yO
      } = qO.d;
      return Ny({
        kind: "unstreamedLoad",
        code: OO,
        site: CO,
        fatal: !1,
        message: yO
      })
    }
    class KE extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function cE(OO) {
      return OO instanceof pO.m ? 0 === OO.code ? "JOIN-matchmake" : `JOIN-${OO.code}` : OO instanceof pO.e ? 0 === OO.code ? `JOIN-${OO.stage}` : `JOIN-${OO.stage}-${OO.code}` : OO instanceof JO.d ? "JOIN-gameCode" : OO instanceof KE ? "JOIN-turnstilePage" : OO instanceof pO.v ? "JOIN-trafficCheck" : OO instanceof FO.e ? "JOIN-timeout" : "JOIN-network"
    }

    function FE(OO, yO) {
      const EO = (0, IO.f)(OO),
        kO = {
          wasmBuild: yO.wasm,
          clientVersion: yO.client
        },
        LO = OO instanceof KE ? {
          text: (0, uO.t)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        zO = (0, mO.f)(OO),
        nO = "expected" !== zO;
      return Ny({
        kind: "join",
        code: cE(OO),
        site: PO,
        fatal: !0,
        message: EO,
        details: kO,
        error: OO,
        screen: LO,
        toTransport: nO,
        instance: zO
      })
    }

    function fE(OO, yO, EO) {
      var kO;
      const LO = (0, mO.f)(OO),
        zO = {
          cause: (OO instanceof pO.e || OO instanceof pO.m) && null !== (kO = OO.serverText) && void 0 !== kO ? kO : "",
          sinceJoinStart: (0, cO.d)(EO.sinceJoinStartMs),
          game: EO.game,
          ...(0, cO.k)(),
          wasmBuild: yO.wasm,
          clientVersion: yO.client
        };
      return Ny({
        kind: "pageJoin",
        code: cE(OO),
        site: PO,
        fatal: !1,
        message: (0, IO.f)(OO),
        details: zO,
        error: OO,
        toTransport: "unrecognised" === LO,
        instance: LO
      })
    }
    const GE = {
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

    function ZE(OO, yO) {
      let {
        unused: EO,
        answered: kO,
        oq: LO
      } = OO;
      const {
        code: zO,
        message: nO
      } = GE[EO], dO = {
        unused: EO,
        answered: String(kO),
        oq: String(LO),
        wasmBuild: yO.wasm,
        clientVersion: yO.client
      };
      return Ny({
        kind: "seat",
        code: zO,
        site: PO,
        fatal: !1,
        message: nO,
        details: dO
      })
    }

    function vE(OO, yO, EO) {
      var kO;
      let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (kO = OO.name) && void 0 !== kO ? kO : String(OO.code);
      const zO = {
          closeCode: String(OO.code),
          recognised: String(null !== OO.name),
          closeReason: EO.closeReason,
          sinceJoined: (0, cO.d)(EO.sinceJoinedMs),
          game: EO.game,
          ...(0, cO.k)(),
          wasmBuild: yO.wasm,
          clientVersion: yO.client
        },
        nO = null === OO.name && !(0, cO.g)(OO.code);
      return Ny({
        kind: "disconnect",
        code: LO,
        site: rO,
        fatal: !1,
        message: "Left room",
        details: zO,
        toTransport: nO
      })
    }

    function JE(OO, yO) {
      const EO = {
        ...(0, bO.z)(OO),
        wasmBuild: yO.wasm,
        clientVersion: yO.client
      };
      return Ny({
        kind: "disconnect",
        code: `reconnect-${(0,bO.y)(OO)}`,
        site: PO,
        fatal: !1,
        message: "Reconnect failed",
        details: EO
      })
    }

    function pE(OO) {
      return OO.error instanceof oO.h ? `MODEL-${OO.error.status}` : OO.error instanceof iO.k ? "MODEL-ring" : "MODEL-network"
    }

    function mE(OO, yO) {
      const EO = pE(OO),
        kO = `model file ${OO.file} ${OO.startup?"(startup) ":""}could not load`,
        LO = {
          file: String(OO.file),
          url: OO.url,
          wasmBuild: yO.wasm,
          clientVersion: yO.client
        };
      return Ny({
        kind: OO.startup ? "model" : "modelLate",
        code: EO,
        site: WO,
        fatal: OO.startup,
        message: kO,
        details: LO,
        error: OO.error
      })
    }

    function jE(OO, yO) {
      const EO = {
        wasmBuild: yO.wasm,
        clientVersion: yO.client
      };
      return Ny({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: AO,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: EO,
        error: OO
      })
    }

    function sE(OO, yO, EO) {
      const kO = {
        delayMs: String(yO),
        wasmBuild: EO.wasm,
        clientVersion: EO.client
      };
      OO instanceof oO.h && (kO.status = String(OO.status));
      return Ny({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: AO,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: kO,
        error: OO
      })
    }

    function oE(OO, yO) {
      const EO = {
        wasmBuild: yO.wasm,
        clientVersion: yO.client
      };
      return Ny({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: GO.J,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: EO,
        error: OO
      })
    }

    function iE(OO, yO) {
      const EO = {
        wasmBuild: yO.wasm,
        clientVersion: yO.client
      };
      return Ny({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Ey,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: EO,
        error: OO
      })
    }

    function lE(OO, yO, EO, kO) {
      const LO = {
        wasmBuild: kO.wasm,
        clientVersion: kO.client
      };
      return Ny({
        kind: "texturePackKeptOut",
        code: (0, hO.e)("wasm", OO, yO),
        site: ky,
        fatal: !1,
        message: yO.detail,
        details: LO,
        error: EO
      })
    }

    function TE(OO, yO) {
      const {
        frames: EO,
        acks: kO,
        mask: LO,
        outcome: zO
      } = OO, nO = {
        frames: String(EO),
        acks: String(kO),
        mask: String(LO),
        outcome: null !== zO && void 0 !== zO ? zO : "resynced",
        wasmBuild: yO.wasm,
        clientVersion: yO.client
      };
      return Ny({
        kind: "recovered",
        code: "rejoined" === zO ? "CORE-eventOverflowRejoin" : "failed" === zO ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Oy,
        fatal: !1,
        message: `the event buffer refused records in ${EO} frames`,
        details: nO
      })
    }

    function uE(OO, yO, EO) {
      return Ny({
        kind: "recovered",
        code: "CORE-workerLost",
        site: OO,
        fatal: !1,
        message: `a ${OO} worker was lost`,
        details: {
          reason: yO,
          wasmBuild: EO.wasm,
          clientVersion: EO.client
        }
      })
    }

    function qE(OO, yO, EO, kO) {
      const LO = {
          reason: OO,
          pageBuild: kO.build,
          pageAgeMin: String(Math.floor(kO.ageMs / 6e4)),
          wasmBuild: EO.wasm,
          clientVersion: EO.client
        },
        zO = yO ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Ny({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: GO.J,
        fatal: !1,
        message: zO,
        details: LO
      })
    }

    function xE(OO, yO, EO) {
      const kO = {
        wasmBuild: EO.wasm,
        clientVersion: EO.client
      };
      return Ny({
        kind: "recovered",
        code: OO,
        site: GO.u,
        fatal: !1,
        message: yO,
        details: kO
      })
    }

    function NE(OO, yO) {
      const EO = {
        lastReason: OO,
        wasmBuild: yO.wasm,
        clientVersion: yO.client
      };
      return Ny({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: GO.J,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: EO
      })
    }

    function IE(OO, yO, EO) {
      return Ny({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: GO.r,
        fatal: !1,
        message: `${(0,jO.n)(OO)}: the session shed load`,
        details: {
          cause: OO,
          ...yO,
          wasmBuild: EO.wasm,
          clientVersion: EO.client
        }
      })
    }

    function YE(OO, yO, EO, kO) {
      var LO, zO;
      return {
        game: OO,
        cause: yO,
        census: null === EO ? "none" : JSON.stringify(EO),
        gpu: null !== (LO = null === (zO = (0, KO.A)()) || void 0 === zO ? void 0 : zO.renderer) && void 0 !== LO ? LO : "",
        browser: (0, gO.r)(),
        wasmBuild: kO.wasm,
        clientVersion: kO.client
      }
    }

    function XE(OO, yO, EO, kO) {
      const LO = (0, gO.s)(),
        zO = {
          ...YE(OO, yO, EO, kO),
          renderWarned: String(LO)
        },
        nO = `first view drew no whole terrain in ${lO.g/1e3} s, ${yO}${LO?", render warned":""}`;
      return Ny({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Ly,
        fatal: !1,
        message: nO,
        details: zO
      })
    }

    function aE(OO, yO, EO, kO, LO) {
      const zO = {
          ...YE(OO, EO.cause, kO, LO),
          waitedMs: String(Math.round(yO.waitedMs)),
          visibleMs: String(Math.round(yO.visibleMs)),
          drawnMs: String(Math.round(yO.drawnMs)),
          frames: String(yO.frames),
          renderPending: String(EO.renderPending),
          viewWait: null === EO.wait ? "none" : EO.wait.slice(0, 6).join(",")
        },
        nO = (0, ZO.l)(yO, EO);
      return Ny({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Ly,
        fatal: !1,
        message: nO,
        details: zO
      })
    }

    function CE(OO, yO, EO, kO) {
      var LO, zO;
      const nO = {
          game: OO,
          step: yO.step,
          end: yO.end,
          matchmaking: String(EO.matchmaking),
          pack: String(EO.pack),
          videoAd: EO.videoAd,
          stepVisibleMs: String(Math.round(yO.stepVisibleMs)),
          visibleMs: String(Math.round(yO.visibleMs)),
          stepWaitedMs: String(Math.round(yO.stepWaitedMs)),
          waitedMs: String(Math.round(yO.waitedMs)),
          hides: String(yO.hides),
          seenMs: String(Math.round(yO.seenMs)),
          rafs: String(yO.rafs),
          timers: String(yO.timers),
          timerGapMs: String(Math.round(yO.timerGapMs)),
          gpu: null !== (LO = null === (zO = (0, KO.A)()) || void 0 === zO ? void 0 : zO.renderer) && void 0 !== LO ? LO : "",
          browser: (0, gO.r)(),
          wasmBuild: kO.wasm,
          clientVersion: kO.client
        },
        dO = (0, vO.g)(yO, EO);
      return Ny({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: Ly,
        fatal: !1,
        message: dO,
        details: nO
      })
    }

    function PE(OO, yO, EO, kO, LO) {
      const zO = (0, DO.f)(),
        nO = (0, DO.c)(OO, yO, EO, kO, zO),
        dO = {
          gpuModel: zO,
          wasmBuild: LO.wasm,
          clientVersion: LO.client
        };
      return Ny({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: zy,
        fatal: !1,
        message: nO,
        details: dO
      })
    }
    const rE = "pixel_n_change";

    function WE(OO, yO, EO, kO) {
      const LO = "CORE-pixelNChange";
      (0, dO.logClientMeasurement)(rE, kO, {
        ...EO,
        code: LO,
        message: yO
      });
      const zO = {
        ...EO,
        ...Object.fromEntries(Object.entries(kO).map((OO => {
          let [yO, EO] = OO;
          return [yO, String(EO)]
        })))
      };
      return Ny({
        kind: "pixelNChange",
        code: LO,
        site: By,
        fatal: !1,
        message: yO,
        details: zO,
        instance: OO,
        toTransport: !1
      })
    }

    function AE(OO, yO, EO) {
      return Ny({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: OO,
        fatal: !1,
        message: `a ${OO} worker did not start`,
        details: {
          waitedMs: String(Math.round(yO)),
          wasmBuild: EO.wasm,
          clientVersion: EO.client
        }
      })
    }

    function eE(OO, yO, EO) {
      return Ny({
        kind: "recovered",
        code: "CORE-replayFault",
        site: OO,
        fatal: !1,
        message: `the replay's ${OO} failed`,
        details: {
          wasmBuild: EO.wasm,
          clientVersion: EO.client
        },
        error: yO
      })
    }

    function SE(OO, yO) {
      const EO = {
          wasmBuild: yO.wasm,
          clientVersion: yO.client
        },
        kO = OO instanceof Error ? OO.message : String(OO);
      return Ny({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: dy,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: EO,
        instance: kO,
        error: OO
      })
    }
    const ME = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Ok(OO) {
      if (0 === OO) return "none";
      const yO = [60, 600, 3600].find((yO => OO < yO));
      return void 0 === yO ? "ge3600" : `lt${yO}`
    }

    function yk(OO, yO) {
      return null === OO ? "unbound" : (0, UO.j)(yO - OO)
    }

    function Ek(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (OO & tO.O.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (OO & tO.O.LINKS_RUNNING) ? "links running" : "", `frames ${(0,wO.d)(Ok(OO&tO.O.FRAMES))}`, `up ${(0,wO.d)(yk(yO,EO))}`].filter(Boolean).join(", ")
    }

    function kk(OO, yO, EO) {
      const kO = "lost" === yO && void 0 !== EO ? ` (${EO})` : "";
      return `the ${OO} ${ME[yO]}${kO}`
    }
    const Lk = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function zk(OO, yO, EO, kO) {
      var LO;
      let {
        restoreLost: zO = !1,
        adapterRemembered: nO = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, dO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const BO = null === EO || void 0 === EO ? void 0 : EO.message,
        HO = "pipeline_failed" === yO ? yO : EO instanceof fO.f ? "timeout" : (0, UO.q)("frames_refused" === yO, "string" === typeof BO ? BO : ""),
        QO = null === kO.boundAtMs ? "unbound" : `up${(0,UO.f)(dO-kO.boundAtMs)}`,
        hO = null === kO.adapter ? "no adapter" : (0, UO.p)(kO.adapter),
        VO = `${!0===kO.indirectHangs?" ih":""}${!0===kO.restoresSkipped?" nr":""}${zO?" rl":""}${nO?" ar":""}`,
        tO = `${HO} ${(0,fO.j)()?"hidden":"visible"} ${QO}${VO} ${hO}`;
      if ("webgpu" !== OO || "lost" !== yO && "frames_refused" !== yO) return {
        detail: tO,
        count: void 0
      };
      return {
        detail: tO,
        count: {
          errorKind: "render_lost",
          error: new Error(tO),
          code: (0, UO.v)(HO, null !== (LO = kO.boundAtMs) && void 0 !== LO ? LO : dO, dO).code,
          fields: {
            renderBackend: YO.b.webgpu
          }
        }
      }
    }

    function nk(OO, yO, EO) {
      const {
        count: kO
      } = zk("webgpu", OO, yO, EO);
      void 0 !== kO && Xy(kO)
    }
    const dk = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Bk(OO) {
      var yO;
      return null !== (yO = OO instanceof Error ? OO.reason : void 0) && void 0 !== yO ? yO : ""
    }

    function Hk(OO, yO, kO) {
      var LO, zO, nO, dO, BO;
      let {
        from: QO,
        cause: hO = "lost",
        restoreLost: VO = !1,
        adapterRemembered: tO = !1,
        error: bO,
        context: DO = Lk,
        session: KO = dk
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, cO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: FO,
        count: fO
      } = zk(OO, hO, bO, DO, {
        restoreLost: VO,
        adapterRemembered: tO
      }, cO), GO = {
        reloadFrom: null !== QO && void 0 !== QO ? QO : "",
        losses: String(yO),
        cause: hO,
        detail: FO,
        vendor: null !== (LO = null === (zO = DO.adapter) || void 0 === zO ? void 0 : zO.vendor) && void 0 !== LO ? LO : "",
        architecture: null !== (nO = null === (dO = DO.adapter) || void 0 === dO ? void 0 : dO.architecture) && void 0 !== nO ? nO : "",
        indirectHangs: String(DO.indirectHangs),
        restoresSkipped: String(DO.restoresSkipped),
        restoreLost: String(VO),
        adapterRemembered: String(tO),
        lossReason: Bk(bO),
        samples: String(KO.samples),
        sunShadows: String(KO.sunShadows),
        renderDistance: String(KO.renderDistance),
        gpuFamily: null !== (BO = (0, HO.f)()) && void 0 !== BO ? BO : "",
        browser: (0, gO.r)(),
        siteUsed: RO.siteUsed,
        wasmBuild: kO.wasm,
        clientVersion: kO.client
      }, ZO = "webgpu" !== OO && void 0 !== QO ? function(OO, yO, EO, kO) {
        return `: ${OO}, ${yO?"restore lost":"not restored"}, up ${(0,wO.d)(yk(EO,kO))}`
      }(QO, VO, DO.boundAtMs, cO) : "", vO = `${kk(OO,hO)}${ZO}`, JO = Ny({
        kind: "recovered",
        code: "CORE-renderLost",
        site: SO,
        fatal: !1,
        message: vO,
        details: GO,
        error: bO,
        countAs: fO
      });
      return Py("ga", (async () => {
        const {
          logError: yO
        } = await Promise.resolve().then((() => EO(5509))), kO = `${UO.c["webgpu"===OO?"WebGPU":"WebGL2"]}\n Error: ${FO}`;
        yO("warning", kO), yO("error", kO)
      })), JO
    }

    function Qk(OO, yO) {
      var EO, kO;
      const LO = null === OO.name ? "TEXTURE-sources" : null === OO.url ? "TEXTURE-nourl" : OO.error instanceof TO.c ? `TEXTURE-${OO.error.status}` : "TEXTURE-network",
        zO = null === OO.name ? "terrain textures could not load" : `terrain texture ${OO.name} could not load`,
        nO = {
          texture: null !== (EO = OO.name) && void 0 !== EO ? EO : "",
          url: null !== (kO = OO.url) && void 0 !== kO ? kO : "",
          wasmBuild: yO.wasm,
          clientVersion: yO.client
        };
      return Ny({
        kind: "terrainTexture",
        code: LO,
        site: GO.F,
        fatal: !1,
        message: zO,
        details: nO,
        error: OO.error
      })
    }
    const hk = {
      previewAnimations: {
        site: MO,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: yy,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Vk(OO, yO, EO, kO) {
      const {
        site: LO,
        prefix: zO,
        name: nO
      } = hk[OO], {
        stage: dO,
        error: BO
      } = EO;
      return Ny({
        kind: OO,
        code: "decode" === dO ? null === BO ? `${zO}-decode` : `${zO}-trap` : BO instanceof oO.h ? `${zO}-${BO.status}` : `${zO}-network`,
        site: LO,
        fatal: !1,
        message: "decode" === dO ? `${nO} did not decode` : `${nO} could not load`,
        details: {
          url: yO,
          wasmBuild: kO.wasm,
          clientVersion: kO.client
        },
        error: BO
      })
    }
    const tk = "staleBuild";

    function gk(OO, yO, EO) {
      const kO = {
          failedSite: OO.site,
          url: OO.url,
          from: OO.from,
          sameBuild: String(OO.from === yO),
          reloadMs: String(Math.max(0, Date.now() - OO.at)),
          wasmBuild: EO.wasm,
          clientVersion: EO.client
        },
        LO = `reloaded into a newer build after ${OO.site} failed to load: ${OO.error}`;
      return Ny({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: tk,
        fatal: !1,
        message: LO,
        details: kO
      })
    }
  },
  40850: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      h: () => zO,
      j: () => nO
    });
    var kO = EO(40436);
    const LO = {
      horizontal: 2,
      vertical: 2
    };

    function zO(OO) {
      return OO()
    }

    function nO(OO, yO) {
      return null === yO ? OO : {
        horizontal: Math.min(OO.horizontal, yO.horizontal),
        vertical: Math.min(OO.vertical, yO.vertical)
      }
    }
    class dO {
      constructor(OO, yO, EO, kO) {
        let zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = OO, this.signals = yO, this.clock = EO, this.onCeiling = kO, this.log = zO, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = OO => this.pacing() || this.held ? new Promise(((yO, EO) => {
          this.queue.push((() => {
            let kO;
            try {
              kO = OO()
            } catch (LO) {
              kO = Promise.reject(LO)
            }
            return kO.then(yO, EO)
          })), this.pump()
        })) : OO(), this.ceiling = OO ? {
          ...LO
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const OO = this.reachableTarget();
        this.setCeiling(null !== OO && BO(LO, OO) ? null : {
          ...LO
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
        return yO => OO !== this.generation ? new Promise((() => {})) : this.pace(yO)
      }
      check() {
        if (null === this.joinedAt) return;
        const OO = this.clock.now(),
          yO = OO - this.joinedAt,
          EO = yO >= 36e4,
          kO = EO ? !this.gcHigh() : this.calm();
        yO >= 3e4 && this.signals.markBaseline(), OO - this.lastLogAt >= 3e4 && (this.lastLogAt = OO, this.logState(yO)), !this.loadsReleased && yO >= 18e4 && kO && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(yO/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: LO
        } = this, zO = this.reachableTarget(), nO = this.signals.sheds() > this.shedsAtJoin;
        if (nO && null !== LO && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(yO/1e3)} s after the join`)), null !== LO && null !== zO && !nO && kO && yO >= 9e4 && OO - this.lastStepAt >= 3e4) {
          var dO;
          const kO = function(OO, yO) {
            return OO.horizontal < yO.horizontal ? {
              horizontal: OO.horizontal + 1,
              vertical: OO.vertical
            } : OO.vertical < yO.vertical ? {
              horizontal: OO.horizontal,
              vertical: OO.vertical + 1
            } : null
          }(LO, zO);
          null === kO ? (this.lastStepAt = OO, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(yO/1e3)} s after the join`)) : (EO || (null !== (dO = this.signals.headroomBytes()) && void 0 !== dO ? dO : 1) > 0) && (this.lastStepAt = OO, this.rings++, this.setCeiling(BO(kO, zO) ? null : kO), this.log(`ring ${this.rings} up: render distance [${kO.horizontal}, ${kO.vertical}] of [${zO.horizontal}, ${zO.vertical}], ${Math.round(yO/1e3)} s after the join${EO?" (backstop)":""}`))
        }
        var HO;
        if (this.loadsReleased && (null === this.ceiling || nO)) return this.log(`done ${Math.round(yO/1e3)} s after the join: rings ${this.rings}`), null === (HO = this.stopCheck) || void 0 === HO || HO.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var OO;
        null === (OO = this.stopCheck) || void 0 === OO || OO.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(OO) {
        const yO = this.signals.gc(),
          EO = this.signals.headroomBytes(),
          LO = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(OO/1e3)} s: rings ${this.rings}, ceiling ${LO}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===yO?"-":yO.full30s}${!0===(null===yO||void 0===yO?void 0:yO.high)?" high":""}, headroom ` + (null === EO ? "-" : `${Math.round(EO/kO.i)} MiB`))
      }
      snapshot() {
        var OO, yO;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (OO = null === (yO = this.ceiling) || void 0 === yO ? void 0 : yO.horizontal) && void 0 !== OO ? OO : -1,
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
        var OO, yO, EO;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (OO = this.stopCheck) || void 0 === OO || OO.call(this), this.stopCheck = null, null !== this.ceiling && (yO = this.ceiling, EO = LO, yO.horizontal === EO.horizontal && yO.vertical === EO.vertical) || this.setCeiling({
          ...LO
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
          generation: yO
        } = this;
        let EO = !1,
          kO = null;
        const LO = () => {
          var OO;
          EO || (EO = !0, null === (OO = kO) || void 0 === OO || OO(), yO === this.generation && (this.running--, this.pump()))
        };
        kO = this.clock.after(1e4, LO), OO().finally(LO)
      }
    }

    function BO(OO, yO) {
      return yO.horizontal <= OO.horizontal && yO.vertical <= OO.vertical
    }
  },
  40798: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      g: () => LO,
      k: () => nO,
      o: () => BO
    });
    var kO = EO(7271);
    const LO = 3e4,
      zO = 900;

    function nO(OO, yO) {
      const EO = null === OO ? 0 : yO - OO;
      return EO <= zO ? EO : 0
    }
    class dO {
      constructor(OO) {
        this.Dh = OO, this.waitedMs = 0, this.lastMs = null
      }
      frame(OO, yO) {
        return !!yO || (this.waitedMs += nO(this.lastMs, OO), this.lastMs = OO, !(this.waitedMs < LO) && (this.Dh(), !0))
      }
    }

    function BO(OO, yO) {
      return 0 === (OO & kO.$.ChunkRequested) ? "no_chunk_request" : 0 === (OO & kO.$.ChunkStored) ? "chunk_not_stored" : 0 === (OO & kO.$.MeshLanded) ? "not_meshed" : null === yO ? "no_frame_drawn" : 0 === yO.terrainParts ? "no_terrain_parts" : yO.terrainCompiling > 0 ? "terrain_compiling" : yO.terrainOpaque + yO.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  40789: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      h: () => nO,
      j: () => hO,
      l: () => QO,
      m: () => HO
    });
    var kO = EO(803),
      LO = EO(40798);
    const zO = ["view", "startup", "skipped"];

    function nO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
      return 0 === OO.clientWidth || 0 === OO.clientHeight || 0 === yO.width || 0 === yO.height
    }

    function dO(OO) {
      if (null === OO) return "none";
      const [yO, EO, kO, LO] = OO, zO = [
        ["link", yO],
        ["terrain", EO],
        ["held", kO],
        ["other", LO]
      ];
      let nO = "none",
        dO = 0;
      for (const [BO, HO] of zO) HO > dO && (nO = BO, dO = HO);
      return nO
    }
    class BO {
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
      playerChunk(OO, yO) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = OO, yO || this.pageShown(OO))
      }
      pageShown(OO) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = OO, this.gap.restart(OO))
      }
      animationFrame(OO, yO, EO) {
        !this.open || null === this.visibleFromMs || OO <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === yO ? this.gap.paced() : "skipped" === yO ? this.undrawn.skipped++ : "none" === yO && this.undrawn[EO ? "startup" : "view"]++)
      }
      frame(OO) {
        this.open && (this.drawnMs += (0, LO.k)(this.lastFrameMs, OO), this.lastFrameMs = OO, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(OO, yO) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === OO) return this.gap.stop(), null;
        const EO = null === this.visibleFromMs ? null : this.gap.words(!1, yO);
        return this.gap.stop(), {
          end: OO,
          waitedMs: Math.max(yO - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(yO - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: EO
        }
      }
    }

    function HO(OO) {
      return OO < 5e3 ? "brief" : OO < 15e3 ? "short" : OO < 6e4 ? "long" : "very_long"
    }

    function QO(OO, yO) {
      var EO, kO;
      const LO = [...null === OO.page ? [] : OO.page.split(" "), ...zO.filter((yO => OO.undrawn[yO] > 0)).map((OO => `undrawn:${OO}`)), ...yO.canvasEmpty ? ["canvas:empty"] : []];
      return hO([
        ["", `first view unshown, ${yO.cause}, ended ${OO.end}`],
        [", ", 0 === OO.visibleMs ? "visible none" : `visible ${HO(OO.visibleMs)}`],
        [", ", 0 === OO.frames ? "no frames" : `drew ${HO(OO.drawnMs)}`], ...LO.map(((OO, yO) => [0 === yO ? ", " : " ", OO])), [", ", `waited ${HO(OO.waitedMs)}`],
        [", ", yO.bound ? "bound" : "unbound"], ...yO.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", yO.startupLoaded ? "startup in" : "startup out"],
        [", ", yO.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${dO(yO.wait)}${(null!==(EO=null===(kO=yO.wait)||void 0===kO?void 0:kO[4])&&void 0!==EO?EO:0)>0?" gapped":""}`]
      ])
    }

    function hO(OO) {
      let yO = "";
      for (const [EO, LO] of OO) {
        const OO = yO + EO + LO;
        if (OO.length > kO.mb) break;
        yO = OO
      }
      return yO
    }
  },
  40807: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      g: () => DO,
      i: () => wO,
      j: () => bO,
      k: () => VO,
      o: () => tO,
      p: () => QO,
      q: () => hO,
      s: () => gO
    });
    class kO extends Error {
      constructor(OO) {
        super(`the join's code did not load: ${OO instanceof Error?OO.message:String(OO)}`, {
          cause: OO
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === OO || void 0 === OO ? void 0 : OO.request
      }
    }
    let LO = null,
      zO = null,
      nO = null;
    const dO = [];
    let BO = null;

    function HO(OO, yO) {
      try {
        OO(yO)
      } catch (EO) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", EO)
      }
    }

    function QO() {
      return BO
    }

    function hO(OO) {
      null === BO ? dO.push(OO) : HO(OO, BO)
    }

    function VO(OO) {
      return LO ??= Promise.all([EO.e(132), EO.e(97), EO.e(199), EO.e(104), EO.e(241), EO.e(273), EO.e(130), EO.e(292), EO.e(125), EO.e(329), EO.e(270), EO.e(330), EO.e(118), EO.e(107), EO.e(56), EO.e(122), EO.e(208), EO.e(311), EO.e(154), EO.e(331), EO.e(79)]).then((() => EO(45165))).then((yO => {
        yO.loadAudio(OO), BO = yO;
        for (const OO of dO.splice(0)) HO(OO, yO);
        return yO
      })).catch((OO => {
        throw LO = null, OO
      })), LO
    }
    async function tO(OO, yO) {
      try {
        const EO = await VO(OO);
        await EO.loadClientGame(yO)
      } catch (EO) {
        throw new kO(EO)
      }
    }

    function gO(OO, yO) {
      zO = {
        running: OO,
        shell: yO
      }
    }

    function wO() {
      return nO
    }
    async function bO(OO) {
      const yO = zO;
      if ((null === yO || void 0 === yO ? void 0 : yO.running) !== OO) throw new Error("the core's session has ended");
      const EO = await VO(yO.shell.audio).catch((OO => {
        throw new kO(OO)
      }));
      if (null !== nO) return nO;
      if (zO !== yO || OO.isStopped) throw new Error("the core stopped while the game code loaded");
      if (nO = EO.startGameHost(OO, yO.shell), null === nO) throw new Error("the core's shared tables didn't read, so the game can't start");
      return nO
    }

    function DO() {
      null !== nO && (null !== BO ? BO.endGameHost(nO) : nO.closeGame()), nO = null, zO = null
    }
  },
  40812: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO,
      f: () => zO,
      h: () => nO,
      j: () => LO,
      m: () => tO,
      n: () => QO,
      p: () => BO,
      s: () => VO,
      v: () => hO,
      x: () => dO
    });
    var kO = EO(2287);
    const LO = new Uint8Array([12]),
      zO = 2e3,
      nO = 257;

    function dO(OO) {
      const yO = new Uint8Array(4);
      return new DataView(yO.buffer).setUint32(0, OO, !0), yO
    }
    class BO extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class HO extends Error {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(OO), this.stage = yO, this.code = EO, this.serverText = kO, this.socketOpened = LO, this.name = "JoinError"
      }
    }
    class QO extends Error {
      constructor(OO) {
        super(OO), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class hO extends Error {
      constructor(OO) {
        super((0, kO.g)(OO), {
          cause: OO
        }), this.name = "TrafficCheckError"
      }
    }
    class VO extends Error {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(OO, {
          cause: EO
        }), this.networkLost = yO, this.httpStatus = kO, this.name = "SeatRequestError"
      }
    }
    class tO extends Error {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(OO), this.code = yO, this.serverText = EO, this.name = "MatchmakeError"
      }
    }
  },
  40816: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => bO,
      j: () => DO,
      f: () => wO
    });
    var kO = EO(4618),
      LO = EO(3237),
      zO = EO(11919),
      nO = EO(8980),
      dO = EO(40822);
    const BO = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      HO = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function QO(OO, yO) {
      if (OO instanceof nO.e) return {
        at: BO[yO],
        code: 0
      };
      const EO = (0, zO.f)(OO),
        kO = "number" === typeof EO ? EO : 0;
      return null !== (0, dO.c)(kO).name ? {
        at: "refused",
        code: kO
      } : {
        at: HO[yO],
        code: kO
      }
    }
    var hO = EO(40812),
      VO = EO(40831);
    const tO = "seat reservation expired.",
      gO = "early_leave";

    function wO(OO) {
      if (OO instanceof nO.e) return "expected";
      if (OO instanceof hO.s) return OO.networkLost ? "expected" : "unrecognised";
      if (OO instanceof hO.e) {
        if ("closed" === OO.stage && (0 === OO.code || (0, LO.g)(OO.code))) return "expected";
        if ("roomError" === OO.stage && (OO.serverText === tO || OO.serverText === gO)) return "expected"
      }
      return OO instanceof hO.e || OO instanceof hO.m ? null === (0, dO.c)(OO.code).name ? "unrecognised" : "known" : (0, kO.g)(OO) ? "expected" : OO instanceof hO.v || OO instanceof VO.d ? "known" : "unrecognised"
    }

    function bO(OO) {
      return OO instanceof nO.e ? "timedOut" : "expected" !== wO(OO) || (0, kO.g)(OO) || OO instanceof hO.e && 1001 === OO.code ? void 0 : "failed"
    }

    function DO(OO) {
      return OO instanceof hO.e && "attach" !== OO.stage ? QO(OO, "closed" !== OO.stage || OO.socketOpened ? "socket" : "socket_unopened") : OO instanceof hO.s ? {
        at: "seat_lost",
        code: OO.httpStatus
      } : OO instanceof hO.m || OO instanceof nO.e ? QO(OO, OO instanceof nO.e ? OO.leg : "seat") : void 0
    }
  },
  40839: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      d: () => VO,
      g: () => hO
    });
    var kO = EO(32);
    const LO = "wasmJoinWarm",
      zO = 8,
      nO = 64;

    function dO(OO) {
      return "number" === typeof OO && Number.isInteger(OO) && OO >= 0 && OO <= 4294967295
    }

    function BO(OO) {
      if ("object" !== typeof OO || null === OO) return !1;
      const {
        game: yO,
        codes: EO
      } = OO;
      return "string" === typeof yO && "" !== yO && Array.isArray(EO) && EO.every(dO)
    }

    function HO(OO) {
      const yO = OO.getItem(LO);
      return Array.isArray(yO) ? yO.filter(BO).slice(0, zO) : []
    }

    function QO(OO) {
      var yO;
      const EO = HO(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO.i),
        LO = null === OO ? EO[0] : EO.find((yO => yO.game === OO));
      return Uint32Array.from(null !== (yO = null === LO || void 0 === LO ? void 0 : LO.codes.slice(0, nO)) && void 0 !== yO ? yO : [])
    }

    function hO() {
      var OO, yO;
      return null !== (OO = null === (yO = HO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kO.i)[0]) || void 0 === yO ? void 0 : yO.game) && void 0 !== OO ? OO : null
    }

    function VO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kO.i;
      const BO = Array.from(yO).filter(dO).slice(0, nO);
      if ("" === OO || 0 === BO.length) return;
      const QO = HO(EO).filter((yO => yO.game !== OO));
      EO.setItem(LO, [{
        game: OO,
        codes: BO
      }, ...QO].slice(0, zO))
    }
  },
  40847: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO,
      f: () => QO,
      h: () => gO,
      k: () => VO
    });
    var kO = EO(3174),
      LO = EO(7266),
      zO = EO(40850),
      nO = EO(40858),
      dO = EO(40867),
      BO = EO(40445);
    const HO = 395,
      QO = 2147483648,
      hO = new Uint8Array(0);
    class VO extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class tO extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class gO {
      constructor(OO, yO, EO) {
        var kO, LO, dO, BO, HO;
        let QO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = OO, this.onFailure = EO, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.hh = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const hO = null !== (kO = QO.pace) && void 0 !== kO ? kO : zO.h,
          VO = null !== (LO = QO.fetchFile) && void 0 !== LO ? LO : OO => (0, nO.f)(OO);
        this.fetchFile = OO => hO((() => VO(OO))), this.build = (OO, EO) => hO((() => yO(OO, EO))), this.onWritten = null !== (dO = QO.onWritten) && void 0 !== dO ? dO : null, this.onTaken = null !== (BO = QO.onTaken) && void 0 !== BO ? BO : null, this.onPackFileFailed = null !== (HO = QO.onPackFileFailed) && void 0 !== HO ? HO : null, this.startupLeft = new Set(OO.startup);
        for (const zO of OO.startup) this.request(zO)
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
        const yO = this.pending.get(OO);
        if (!0 === (null === yO || void 0 === yO ? void 0 : yO.ask)) return;
        const EO = this.ph(OO, !0);
        EO.recheck = void 0 !== yO;
        const kO = this.drawn.get(OO);
        if (void 0 !== kO) return EO.held = !0, EO.recheck = !0, void this.fetch(OO, EO, kO);
        this.fetchWanted(OO, EO)
      }
      async refresh() {
        const OO = ++this.refreshes,
          yO = new Set;
        for (const zO of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const OO of zO) 0 === (OO & nO.c) && yO.add(OO);
        const EO = [...yO];
        let kO;
        try {
          kO = await Promise.all(EO.map((OO => this.wanted(OO))))
        } catch {
          return null
        }
        if (OO !== this.refreshes) return null;
        const LO = {
          resent: 0,
          refetched: 0,
          delivered: EO.filter((OO => this.drawn.has(OO))).length
        };
        return EO.forEach(((OO, yO) => {
          const {
            url: EO,
            inPlaceOf: zO
          } = kO[yO], nO = this.pending.get(OO);
          if (void 0 !== nO) {
            if (nO.held || void 0 === nO.url) return void(nO.recheck = !0);
            if (nO.url === EO) return;
            LO.refetched++;
            const yO = this.ph(OO, nO.ask);
            return yO.recheck = nO.recheck, void this.fetch(OO, yO, EO, zO)
          }
          const dO = this.written.get(OO);
          void 0 === dO ? this.drawn.get(OO) !== (null !== EO && void 0 !== EO ? EO : void 0) && (LO.resent++, this.fetch(OO, this.ph(OO, !1), EO, zO)) : dO.url !== (null !== EO && void 0 !== EO ? EO : "") && (dO.attempt.recheck = !0)
        })), LO
      }
      taken(OO, yO) {
        const EO = new Set,
          kO = new Set;
        for (const LO of Array.from(yO)) 0 === (LO & QO) ? EO.add(LO) : kO.add((LO & ~QO) >>> 0);
        for (const [LO, zO] of this.written) zO.seq > OO || (this.written.delete(LO), EO.has(zO.seq) ? this.refusedFile(LO, zO) : this.takenFile(LO, zO, !zO.empty && !kO.has(zO.seq)))
      }
      takenFile(OO, yO, EO) {
        const {
          attempt: kO
        } = yO;
        if (EO) {
          var LO;
          this.drawn.set(OO, yO.url), this.undrawn.delete(OO), void 0 !== kO.inPlaceOf ? this.refusedPack.set(OO, kO.inPlaceOf) : kO.held || this.refusedPack.delete(OO), null === (LO = this.onTaken) || void 0 === LO || LO.call(this, OO, !0);
          const EO = this.pending.get(OO);
          if (!0 === (null === EO || void 0 === EO ? void 0 : EO.held) && EO.url !== yO.url) {
            const EO = this.ph(OO, !0);
            EO.held = !0, EO.recheck = !0, this.fetch(OO, EO, yO.url)
          }
        } else {
          var zO;
          this.drawn.has(OO) || this.undrawn.add(OO), null === (zO = this.onTaken) || void 0 === zO || zO.call(this, OO, !1)
        }
        kO.recheck && this.resendIfChanged(OO)
      }
      refusedFile(OO, yO) {
        var EO, kO;
        if (null === (EO = this.onTaken) || void 0 === EO || EO.call(this, OO, !1), this.refusedPack.set(OO, yO.url), this.pending.has(OO)) return void(null === (kO = this.onPackFileFailed) || void 0 === kO || kO.call(this, OO, wO(yO.url)));
        const LO = this.ph(OO, yO.attempt.ask);
        LO.recheck = yO.attempt.recheck, this.afterRefusal(OO, LO, yO.url)
      }
      async afterRefusal(OO, yO, EO) {
        var kO;
        let LO;
        try {
          LO = await this.wanted(OO)
        } catch (zO) {
          return void(this.pending.get(OO) === yO && this.giveUp(OO, yO, EO, zO))
        }
        this.pending.get(OO) === yO && (LO.inPlaceOf !== EO ? yO.ask || (null !== (kO = LO.url) && void 0 !== kO ? kO : void 0) !== this.drawn.get(OO) ? this.fetch(OO, yO, LO.url, LO.inPlaceOf) : this.pending.delete(OO) : this.fallBack(OO, yO, EO, wO(EO)))
      }
      ph(OO, yO) {
        const EO = {
          url: void 0,
          ask: yO,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(OO, EO);
        for (let kO = this.ready.length - 1; kO >= 0; kO--) this.ready[kO].file === OO && this.ready.splice(kO, 1);
        return EO
      }
      async wanted(OO) {
        const yO = await this.files.url(OO);
        return null !== yO && this.refusedPack.get(OO) === yO ? {
          url: await this.files.shippedUrl(OO),
          inPlaceOf: yO
        } : {
          url: yO,
          inPlaceOf: void 0
        }
      }
      fetchWanted(OO, yO) {
        const EO = this.files.url(OO);
        EO instanceof Promise ? EO.then((EO => {
          this.fetchFound(OO, yO, EO)
        }), (EO => {
          this.pending.get(OO) === yO && this.giveUp(OO, yO, "", EO)
        })) : this.fetchFound(OO, yO, EO)
      }
      fetchFound(OO, yO, EO) {
        null !== EO && this.refusedPack.get(OO) === EO ? Promise.resolve(this.files.shippedUrl(OO)).then((kO => {
          this.fetch(OO, yO, kO, EO)
        }), (kO => {
          this.pending.get(OO) === yO && this.giveUp(OO, yO, EO, kO)
        })) : this.fetch(OO, yO, EO)
      }
      fetch(OO, yO, EO, kO) {
        this.pending.get(OO) === yO && (yO.url = EO, yO.inPlaceOf = kO, null !== EO ? this.load(OO, yO, EO) : this.buildFile(OO, yO, "", hO))
      }
      load(OO, yO, EO) {
        const kO = this.hh.get(OO);
        (null === kO || void 0 === kO ? void 0 : kO.url) !== EO ? this.fetchFile(EO).then((kO => {
          var LO, zO;
          this.pending.get(OO) === yO && (this.keptTotal += kO.byteLength - (null !== (LO = null === (zO = this.hh.get(OO)) || void 0 === zO ? void 0 : zO.glb.byteLength) && void 0 !== LO ? LO : 0), this.hh.set(OO, {
            url: EO,
            glb: kO
          }), this.buildFile(OO, yO, EO, kO))
        }), (kO => {
          this.pending.get(OO) === yO && this.fallBack(OO, yO, EO, kO)
        })) : this.buildFile(OO, yO, EO, kO.glb)
      }
      buildFile(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const zO = kO.byteLength > 0 && (0, nO.j)(EO) ? (OO | nO.b) >>> 0 : OO;
        this.queueRecord(OO, yO, EO, kO, this.build(zO, kO), LO)
      }
      queueRecord(OO, yO, EO, kO, zO, nO) {
        zO.then((zO => {
          if (this.pending.get(OO) !== yO) return;
          if (LO.r + (0, LO.Ge)(zO.byteLength) > LO.Tc) return void this.ringRefused(OO, yO, EO, new VO(`${bO(EO)}'s record is ${zO.byteLength-dO.d} bytes, past the cmd ring's ${LO.Tc}`), nO);
          const BO = {
            file: OO,
            url: EO,
            payload: zO,
            glb: kO,
            attempt: yO
          };
          nO ? this.ready.unshift(BO) : this.ready.push(BO)
        }))
      }
      async fallBack(OO, yO, EO, kO) {
        var LO;
        let zO = null,
          nO = kO;
        try {
          zO = await this.files.shippedUrl(OO)
        } catch (dO) {
          nO = dO
        }
        this.pending.get(OO) === yO && (null !== zO && zO !== EO ? (null === (LO = this.onPackFileFailed) || void 0 === LO || LO.call(this, OO, kO), yO.ask || this.drawn.get(OO) !== zO ? (yO.url = zO, yO.inPlaceOf = EO, this.load(OO, yO, zO)) : this.pending.delete(OO)) : this.giveUp(OO, yO, EO, nO))
      }
      ringRefused(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, nO.j)(EO) ? this.fallBack(OO, yO, EO, kO): this.giveUp(OO, yO, EO, kO, LO)
      }
      giveUp(OO, yO, EO, LO) {
        let zO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: OO,
          url: bO(EO),
          error: LO,
          startup: this.startupLeft.has(OO)
        }), yO.ask || !this.drawn.has(OO) ? (0, kO.H)(LO) ? this.queueRecord(OO, yO, EO, hO, Promise.resolve((0, dO.l)(OO, (0, BO.f)(LO))), zO) : this.buildFile(OO, yO, EO, hO, zO) : this.pending.delete(OO)
      }
      async resendIfChanged(OO) {
        var yO;
        if (0 !== (OO & nO.c)) return;
        let EO;
        try {
          EO = await this.wanted(OO)
        } catch {
          return
        }(null !== (yO = EO.url) && void 0 !== yO ? yO : void 0) === this.drawn.get(OO) || this.pending.has(OO) || this.written.has(OO) || this.fetch(OO, this.ph(OO, !1), EO.url, EO.inPlaceOf)
      }
      drain(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === OO) return;
        let EO = 0,
          kO = 0;
        for (; kO < this.ready.length && EO < 262144;) {
          const nO = this.ready[kO];
          if (this.written.has(nO.file)) {
            kO++;
            continue
          }
          const BO = this.nextSeq;
          new DataView(nO.payload.buffer, nO.payload.byteOffset, nO.payload.byteLength).setUint32(dO.e, BO, !0);
          const hO = nO.attempt.held && nO.glb.byteLength > 0 && this.drawn.get(nO.file) === nO.url;
          if (OO(HO, hO ? 1 : 0, nO.payload)) {
            if (this.nextSeq = BO >= QO - 1 ? 1 : BO + 1, this.ready.splice(kO, 1), EO += nO.payload.byteLength, this.pending.delete(nO.file), this.startupLeft.delete(nO.file), this.written.set(nO.file, {
                seq: BO,
                url: nO.url,
                empty: 0 === nO.glb.byteLength,
                attempt: nO.attempt
              }), nO.glb.byteLength > 0) try {
              var LO;
              null === (LO = this.onWritten) || void 0 === LO || LO.call(this, nO.file, nO.glb)
            } catch (zO) {
              console.warn("ModelFeed: reading the file's images failed", zO)
            }
          } else {
            if (null === yO || 0 === nO.glb.byteLength || yO(nO.payload.byteLength)) return;
            this.ready.splice(kO, 1);
            const OO = new VO(`${bO(nO.url)}'s record is ${nO.payload.byteLength-dO.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(nO.file, nO.attempt, nO.url, OO, !0)
          }
        }
      }
    }

    function wO(OO) {
      return new tO(`presentation refused ${bO(OO)}`)
    }

    function bO(OO) {
      return OO.startsWith("data:") ? `${OO.slice(0,Math.min(Math.max(OO.indexOf(","),5),64))},...` : OO
    }
  },
  40858: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      c: () => zO,
      f: () => QO,
      j: () => dO,
      k: () => HO,
      m: () => BO
    });
    var kO = EO(3174),
      LO = EO(5745);
    const zO = 2147483648,
      nO = 1073741824;

    function dO(OO) {
      return OO.startsWith("data:")
    }

    function BO(OO) {
      let {
        onTableFailed: yO,
        packUrl: EO
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const kO = HO();
      kO.catch((OO => {
        null === yO || void 0 === yO || yO(OO)
      }));
      const LO = async yO => (await kO).fileUrl((yO & ~zO) >>> 0, OO);
      return {
        startup: [],
        url: async OO => {
          if (EO && 0 === (OO & zO)) {
            const yO = await kO,
              LO = yO.filePackName(OO),
              zO = null === LO || "lifeform" === yO.fileSource(OO) ? null : EO(LO);
            if (null !== zO) return zO
          }
          return LO(OO)
        },
        shippedUrl: LO
      }
    }

    function HO() {
      return EO.e(56).then((() => EO(45177)))
    }
    async function QO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return OO.startsWith("data:") ? (0, LO.e)(OO.slice(OO.indexOf(",") + 1), yO) : (0, kO.z)(OO, {
        spare: yO
      })
    }
  },
  40867: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO,
      e: () => HO,
      i: () => gO,
      l: () => VO,
      m: () => hO,
      p: () => tO
    });
    const kO = 826427981,
      LO = 1,
      zO = 2,
      nO = 44,
      dO = 58,
      BO = 8,
      HO = 4;

    function QO(OO, yO, EO) {
      const LO = (new TextEncoder).encode(EO),
        zO = BO + 4 * (yO.length + 2),
        nO = new Uint8Array(zO + (LO.byteLength + 3 & -4)),
        dO = new DataView(nO.buffer);
      return dO.setUint32(0, OO, !0), dO.setUint32(BO, kO, !0), yO.forEach(((OO, yO) => {
        dO.setUint32(BO + 4 * (yO + 1), OO, !0)
      })), dO.setUint32(zO - 4, LO.byteLength, !0), nO.set(LO, zO), nO
    }

    function hO(OO, yO) {
      return QO(OO, [zO], yO)
    }

    function VO(OO, yO) {
      return QO(OO, [LO, dO], yO)
    }

    function tO(OO, yO) {
      return QO(OO, [LO, nO], yO)
    }

    function gO(OO) {
      const yO = BO;
      if (OO.byteLength < yO + 12) return !1;
      const EO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
      return EO.getUint32(yO, !0) === kO && EO.getUint32(yO + 4, !0) === LO && EO.getUint32(yO + 8, !0) === nO
    }
  },
  40665: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      d: () => QO,
      f: () => nO,
      h: () => BO
    });
    var kO = EO(40445);
    class LO extends Error {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${OO}: the module trapped${EO?" in an earlier call":""}: ${String(yO)}`, {
          cause: yO
        }), this.site = OO, this.trap = yO, this.earlier = EO, this.name = "ModuleTrapError", yO instanceof Error && void 0 !== yO.stack && (this.stack = `${this.name}: ${this.message}\n${yO.stack}`)
      }
    }
    const zO = new WeakMap;

    function nO(OO) {
      return zO.has(OO)
    }

    function dO(OO, yO) {
      zO.has(OO) || zO.set(OO, yO)
    }

    function BO(OO, yO) {
      return !!(0, kO.e)(yO) && (dO(OO, yO), !0)
    }
    const HO = [
      ["error", OO => OO.error],
      ["unhandledrejection", OO => OO.reason]
    ];

    function QO(OO, yO, EO) {
      let nO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return zO.has(OO) ? Promise.reject(new LO(yO, zO.get(OO), !0)) : new Promise(((zO, BO) => {
        const QO = EO => {
            dO(OO, EO), tO(), BO(new LO(yO, EO))
          },
          hO = OO => {
            OO instanceof WebAssembly.RuntimeError ? QO(OO) : (tO(), BO(OO))
          },
          VO = HO.map((OO => {
            let [yO, EO] = OO;
            return [yO, OO => {
              const yO = EO(OO);
              (0, kO.e)(yO) && QO(yO)
            }]
          })),
          tO = () => {
            for (const [OO, yO] of VO) null === nO || void 0 === nO || nO.removeEventListener(OO, yO)
          };
        for (const [OO, yO] of VO) null === nO || void 0 === nO || nO.addEventListener(OO, yO);
        let gO;
        try {
          gO = EO()
        } catch (wO) {
          return void hO(wO)
        }
        gO.then((OO => {
          tO(), zO(OO)
        }), hO)
      }))
    }
  },
  40743: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => TO,
      e: () => sO,
      g: () => jO,
      h: () => mO,
      i: () => JO,
      l: () => cO,
      m: () => RO,
      o: () => KO,
      r: () => lO,
      s: () => NO,
      u: () => xO,
      w: () => IO
    });
    var kO = EO(7271),
      LO = EO(40750),
      zO = EO(37635);
    const nO = 1,
      dO = 18,
      BO = 19,
      HO = 20,
      QO = 21,
      hO = 22,
      VO = 23,
      tO = 24,
      gO = {
        [nO]: "link",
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
        [dO]: "retry linked",
        [BO]: "fallback linked",
        [HO]: "fallback failed",
        [QO]: "link stalled",
        [hO]: "link left pending",
        [VO]: "moved to general",
        [tO]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function wO(OO, yO, EO) {
      return OO === dO ? "program retry" : OO === nO ? "program link" : OO === QO ? "program link stall" : OO === hO ? "program link pending" : OO === BO || OO === HO || OO === VO || OO === tO ? `program ${yO} ${EO}` : "program"
    }
    const bO = 6,
      DO = 7,
      UO = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [bO]: "meshes pack retry recovered",
        [DO]: "meshes pack retry failed"
      };

    function RO(OO, yO) {
      return OO !== kO.m.RenderInternal ? null : yO === bO ? "recovered" : yO === DO ? "failed" : null
    }

    function KO(OO, yO) {
      return void 0 !== OO && null !== yO && OO.includes("model code") ? `${yO} pack: ${OO}` : OO
    }

    function cO(OO) {
      return "recovered" === OO ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const FO = {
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
      fO = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      GO = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      ZO = {
        11: "none read after view",
        12: "some read after view"
      },
      vO = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...ZO,
        ...GO,
        14: "underwater twins tripped"
      };

    function JO(OO, yO) {
      return OO === kO.m.RenderSerialLinks && void 0 !== GO[yO]
    }
    const pO = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function mO(OO, yO) {
      return OO === kO.m.RenderSerialLinks && void 0 !== ZO[yO]
    }

    function jO(OO, yO) {
      return OO === kO.m.RenderInternal && (yO >>> 8 & 255) === hO
    }

    function sO(OO, yO) {
      return OO === kO.m.RenderSerialLinks && void 0 !== pO[15 & yO]
    }
    const oO = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function iO(OO, yO) {
      var EO;
      return null !== (EO = OO[yO]) && void 0 !== EO ? EO : (0, zO.d)(yO)
    }

    function lO() {
      return (0, zO.d)((0, LO.d)())
    }

    function TO(OO, yO) {
      switch (OO) {
        case kO.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${iO(FO,yO)}`, instance: String(yO), group: String(OO)
          };
        case kO.m.RenderChunkMeshNotDrawn: {
          const EO = 0 === (128 & yO) ? "" : " shortage",
            kO = yO >>> 8;
          return {
            words: ` ${iO(fO,127&yO)}${EO}${0===kO?"":` kind ${(0,zO.d)(kO)}`}`,
            instance: String(yO),
            group: String(OO)
          }
        }
        case kO.m.RenderInternal: {
          const EO = iO(UO, 255 & yO),
            kO = yO >>> 8 & 255;
          if (0 === kO) {
            const kO = RO(OO, yO);
            return null !== kO ? {
              words: ` ${EO}`,
              instance: String(yO),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: kO
              }
            } : {
              words: ` ${EO}`,
              instance: String(yO),
              group: String(OO)
            }
          }
          const LO = iO(gO, kO),
            nO = yO >>> 16;
          return {
            words: ` ${EO} ${LO} program ${(0,zO.d)(nO)}`,
            instance: `${EO} ${LO} ${nO}`,
            group: wO(kO, LO, EO),
            gpuDetails: {
              programFailure: LO,
              program: String(nO)
            }
          }
        }
        case kO.m.RenderSerialLinks: {
          if (sO(OO, yO)) {
            const OO = function(OO) {
              const yO = (yO, EO) => (0, zO.d)(OO >>> yO & (1 << EO) - 1),
                EO = OO >>> 30 & 1 ? " restored" : "";
              return `link census ${pO[15&OO]} linked ${yO(22,8)} failed ${yO(4,6)} retried ${yO(10,6)} fallback ${yO(16,6)}${EO}`
            }(yO);
            return {
              words: ` ${OO}`,
              instance: String(15 & yO),
              group: "link census",
              gpuDetails: {
                linkCensus: OO
              }
            }
          }
          const EO = iO(vO, yO);
          return {
            words: ` ${EO}`,
            instance: String(yO),
            group: String(OO),
            gpuDetails: {
              serialLinks: EO
            }
          }
        }
        case kO.m.RenderGlErrorAfterRestore: {
          const EO = iO(oO, 65535 & yO),
            kO = yO >>> 16,
            LO = 65535 !== kO;
          return {
            words: ` ${EO}${LO?` program ${(0,zO.d)(kO)}`:""}`,
            instance: String(yO),
            group: String(OO),
            gpuDetails: LO ? {
              glError: EO,
              program: String(kO)
            } : {
              glError: EO
            }
          }
        }
        default:
          return null
      }
    }
    const uO = 2,
      qO = new Map;

    function xO(OO) {
      let {
        group: yO,
        instance: EO
      } = OO, kO = qO.get(yO);
      return void 0 === kO && (kO = [], qO.set(yO, kO)), !kO.includes(EO) && (kO.length >= uO || (kO.push(EO), !1))
    }

    function NO() {
      return qO.size > 0
    }

    function IO() {
      qO.clear()
    }
  },
  40831: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => fO,
      h: () => mO
    });
    var kO = EO(5370),
      LO = EO(5377),
      zO = EO(24),
      nO = EO(6196),
      dO = EO(849),
      BO = EO(32);
    EO(5346);
    const HO = {
        adreno_6: 1,
        adreno_7: .1
      },
      QO = "lowFullModelDraw";

    function hO() {
      const OO = (0, dO.p)(),
        yO = null === OO ? void 0 : HO[OO];
      return void 0 !== yO && function() {
        const OO = BO.i.getItem(QO);
        if ("number" === typeof OO && OO >= 0 && OO < 1) return OO;
        const yO = Math.random();
        return BO.i.setItem(QO, yO), yO
      }() >= yO
    }
    var VO = EO(7271),
      tO = EO(40839),
      gO = EO(40843),
      wO = EO(9182);

    function bO(OO, yO) {
      const EO = gO.m[yO.policy];
      if (void 0 !== yO.builtIn) return OO.setShaderPackPreset((0, kO.e)(yO.builtIn, yO.plantless), EO);
      const LO = (0, wO.e)(yO.variants);
      return OO.setShaderPack(LO.variantFlags, LO.hooks, LO.moduleCodes, (0, gO.J)(yO.layers), EO, yO.keepCircleShadows)
    }
    var DO = EO(40845);
    const UO = 0,
      RO = 1,
      KO = 2,
      cO = 4,
      FO = "shaderPack:failedToCompile";
    class fO extends Error {
      constructor(OO) {
        super(`the shader pack can't run in this game: ${OO}`), this.messageKey = OO, this.name = "ShaderPackJoinError"
      }
    }
    const GO = "strict";

    function ZO(OO) {
      var yO;
      return null !== (yO = OO.harnessPolicy) && void 0 !== yO ? yO : GO
    }
    class vO {
      constructor(OO) {
        this.deps = OO, this.pagePack = void 0, this.loaded = null, this.policy = GO, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = OO.load().catch((yO => (OO.warn("the shader pack could not load: the game draws without it", yO), {
          status: "none"
        }))).then((async OO => (this.loaded = OO, "active" === OO.status && (this.handOverToPreviews(OO.pack, ZO(OO)), this.policy = await this.homePolicy(OO), this.handOver()), OO)))
      }
      async join(OO) {
        this.leave();
        const yO = this.game,
          [EO, zO] = await Promise.all([this.pagePack, this.policyOf(OO)]);
        if (yO !== this.game || "none" === EO.status) return null;
        const nO = "active" === EO.status ? (0, kO.q)(EO.pack, zO) : (0, LO.l)(EO.variants, zO);
        if (nO && "active" === EO.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (nO) {
          const OO = this.cantRun(EO, zO);
          if (null !== OO) return OO
        } else if ("blocked" === EO.status || null === this.deps.core) return null;
        return this.policy = zO, this.handOver(), nO && this.refused ? FO : (this.joined = !0, this.offInThisGame = !nO, null)
      }
      async joinWithoutGame() {
        this.leave();
        const OO = await this.pagePack;
        if ("active" !== OO.status) return;
        const yO = ZO(OO);
        yO !== this.policy && (this.policy = yO, this.handOver())
      }
      async replay(OO) {
        const yO = this.join(OO);
        this.replayGame = this.game;
        const EO = await yO;
        null === EO ? this.playable() : this.deps.failInGame(EO, !1)
      }
      cantRun(OO, yO) {
        const {
          core: EO,
          noWebGpu: kO
        } = this.deps;
        if ("blocked" === OO.status) {
          return "shaderPack:failedUnchecked" === OO.messageKey && null === EO && kO.noAdapter ? kO.messageKey : OO.messageKey
        }
        return this.refused || this.failedPolicies.has(yO) ? FO : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        const OO = this.codeInJoinedGame();
        return null === OO ? null : (0, DO.i)(OO, this.policy)
      }
      implInJoinedGame() {
        const OO = this.codeInJoinedGame();
        return null === OO ? null : (0, DO.e)(OO)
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
          if (this.playing = !0, this.failedWhileJoining) this.fail(FO);
          else {
            null !== this.couldntRun ? this.notify(nO.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [OO, yO] of this.fallbackPolicies) yO.has(this.policy) && this.notifyFallback(OO)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(OO) {
        for (const {
            code: yO,
            detail: EO
          }
          of OO) {
          if (yO !== VO.m.RenderShaderPackNotRun) continue;
          const OO = 255 & EO;
          switch (OO) {
            case UO:
              this.refused = !0, this.failed();
              break;
            case RO:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case KO:
            case cO: {
              const yO = OO === cO ? "sky" : "model";
              let EO = this.fallbackPolicies.get(yO);
              EO || (EO = new Set, this.fallbackPolicies.set(yO, EO)), EO.add(this.policy), this.playing && this.notifyFallback(yO);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(FO) : this.failedWhileJoining = !0)
      }
      fail(OO) {
        const yO = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(OO, yO)
      }
      notifyFallback(OO) {
        this.notified.has(OO) || (this.notified.add(OO), this.notify(nO.f[OO].notice))
      }
      notify(OO, yO) {
        const EO = this.game;
        this.deps.notify(OO, (() => EO === this.game && this.joined), yO)
      }
      handOver() {
        var OO;
        const {
          core: yO
        } = this.deps;
        null !== yO && "active" === (null === (OO = this.loaded) || void 0 === OO ? void 0 : OO.status) && (bO(yO, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(OO, yO) {
        const {
          previews: EO
        } = this.deps;
        null !== EO && bO(EO, {
          ...OO,
          policy: yO
        })
      }
      homePolicy(OO) {
        const yO = this.deps.likelyGame();
        return null !== OO.harnessPolicy || null === yO ? Promise.resolve(ZO(OO)) : this.policyOf(yO)
      }
      policyOf(OO) {
        return this.deps.policyOf(OO).catch((OO => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", OO), GO)))
      }
    }
    const JO = "wasmShaderPackNotice";
    let pO = !1;

    function mO(OO, yO, kO, LO) {
      return Promise.resolve().then((() => EO(5416))).then((yO => {
        let {
          noteShaderPackPresetRenderer: EO
        } = yO;
        EO((() => Promise.resolve(null !== OO)))
      })).catch((OO => {
        LO("the shader pack preset test could not load", OO)
      })), pO || (pO = !0, zO.l.subscribe(JO, (OO => {
        let {
          translationKey: yO,
          stillCurrent: EO,
          reasonKey: kO
        } = OO;
        EO() && zO.l.Bh("chat", (0, nO.g)(yO, kO))
      }))), new vO({
        load: jO,
        policyOf: sO,
        likelyGame: tO.g,
        core: OO,
        previews: yO,
        noWebGpu: kO,
        notify: (OO, yO, EO) => {
          const kO = {
            translationKey: OO,
            stillCurrent: yO,
            reasonKey: EO
          };
          zO.l.Bh(JO, kO, !0)
        },
        failInGame: (OO, yO) => {
          yO && EO.e(310).then((() => EO(42959))).then((OO => {
            let {
              reportShaderPackFailedInGame: yO
            } = OO;
            yO()
          })).catch((OO => {
            LO("the shader pack's failure could not be reported", OO)
          })), zO.l.Bh(nO.d, OO)
        },
        warn: LO
      })
    }
    async function jO() {
      const {
        shaderPackPage: OO,
        harnessShaderPackMode: yO
      } = await Promise.resolve().then((() => EO(5341))), LO = await OO.load();
      if ("active" !== LO.status) return LO;
      const {
        pack: zO
      } = LO;
      if (void 0 !== zO.builtIn) {
        const OO = (0, kO.k)(zO.builtIn) && hO();
        return {
          status: "active",
          pack: {
            builtIn: zO.builtIn,
            plantless: OO
          },
          harnessPolicy: yO()
        }
      }
      const {
        shaderPackTextures: nO
      } = await Promise.resolve().then((() => EO(5425)));
      return {
        status: "active",
        pack: {
          variants: zO.variants,
          layers: nO().layers,
          keepCircleShadows: zO.keepCircleShadows
        },
        harnessPolicy: yO()
      }
    }
    async function sO(OO) {
      var yO;
      const [{
        shaderPackPage: kO,
        harnessShaderPackMode: LO
      }, {
        getShaderPackPolicy: zO
      }] = await Promise.all([Promise.resolve().then((() => EO(5341))), EO.e(124).then((() => EO(54019)))]);
      return await kO.load(), null !== (yO = LO()) && void 0 !== yO ? yO : zO(OO)
    }
  },
  40871: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      d: () => bO,
      h: () => BO,
      j: () => HO,
      l: () => QO,
      o: () => VO
    });
    var kO = EO(40525),
      LO = EO(40874);
    const zO = "atlas:",
      nO = 3e4;
    class dO extends Error {
      constructor(OO, yO) {
        super(`fetching ${OO} answered HTTP ${yO}`), this.url = OO, this.status = yO, this.name = "TerrainTextureFetchError"
      }
    }

    function BO(OO) {
      if (!OO.startsWith(zO)) return null;
      const yO = Number(OO.slice(zO.length));
      return Number.isInteger(yO) && yO >= 0 ? yO : null
    }
    async function HO() {
      const OO = await EO.e(10).then((() => EO(38471)));
      return {
        atlasSheets: OO.blockAtlasUrls,
        texture: yO => {
          var EO, kO, zO;
          return null !== (EO = null !== (kO = null !== (zO = OO.animatedBlockTextures[yO]) && void 0 !== zO ? zO : OO.rotatedBlockTextures[yO]) && void 0 !== kO ? kO : LO.b[yO]) && void 0 !== EO ? EO : null
        }
      }
    }
    async function QO(OO) {
      const yO = new AbortController,
        EO = setTimeout((() => {
          yO.abort(new DOMException(`${OO} took over ${nO} ms`, "TimeoutError"))
        }), nO);
      let kO;
      try {
        const EO = await fetch(OO, {
          signal: yO.signal
        });
        if (!EO.ok) throw new dO(OO, EO.status);
        kO = await EO.blob()
      } finally {
        clearTimeout(EO)
      }
      const LO = await createImageBitmap(kO, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return VO(LO)
      } finally {
        LO.close()
      }
    }
    const hO = 8192;

    function VO(OO) {
      const {
        width: yO,
        height: EO
      } = OO, LO = Math.max(1, Math.min(EO, hO)), zO = (0, kO.d)(yO, LO, {
        willReadFrequently: !0
      });
      if (!zO) throw new Error("no 2D context to read the texture back");
      zO.globalCompositeOperation = "copy";
      const nO = new Uint8Array(yO * EO * 4);
      for (let kO = 0; kO < EO; kO += LO) {
        const dO = Math.min(LO, EO - kO);
        zO.drawImage(OO, 0, kO, yO, dO, 0, 0, yO, dO), nO.set(zO.getImageData(0, 0, yO, dO).data, kO * yO * 4)
      }
      return {
        width: yO,
        height: EO,
        pixels: nO
      }
    }
    async function tO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QO;
      const kO = [],
        LO = await Promise.all(OO.map((async OO => {
          var LO, nO;
          const dO = null !== (LO = null === (nO = yO.decoded) || void 0 === nO ? void 0 : nO.call(yO, OO)) && void 0 !== LO ? LO : null,
            HO = null === dO ? function(OO, yO) {
              if (OO.startsWith(zO)) {
                var EO;
                const kO = BO(OO);
                return null === kO ? null : null !== (EO = yO.atlasSheets[kO]) && void 0 !== EO ? EO : null
              }
              return yO.texture(OO)
            }(OO, yO) : null,
            QO = null !== dO && void 0 !== dO ? dO : null === HO ? null : EO(HO);
          if (null === QO) return kO.push({
            name: OO,
            url: HO,
            error: new Error(`no URL for terrain texture ${OO}`)
          }), null;
          try {
            const yO = await QO;
            if (yO.pixels.byteLength !== yO.width * yO.height * 4) throw new Error(`decoded ${yO.pixels.byteLength} bytes for ${yO.width}x${yO.height} texels`);
            return {
              name: OO,
              texture: yO
            }
          } catch (hO) {
            return kO.push({
              name: OO,
              url: HO,
              error: hO
            }), null
          }
        }))),
        nO = LO.filter((OO => null !== OO)),
        dO = new Uint32Array(2 * nO.length);
      nO.forEach(((OO, yO) => {
        let {
          texture: EO
        } = OO;
        dO[2 * yO] = EO.width, dO[2 * yO + 1] = EO.height
      }));
      return {
        handOver: {
          names: nO.map((OO => {
            let {
              name: yO
            } = OO;
            return yO
          })),
          textures: nO.map((OO => {
            let {
              texture: yO
            } = OO;
            return yO.pixels
          })),
          sizes: dO
        },
        failures: kO
      }
    }
    const gO = [2e3, 1e4, 3e4, 6e4, 12e4];

    function wO() {}
    class bO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gO,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = OO, this.retryMs = yO, this.keepBelow = EO, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const kO = ++this.started,
          LO = {
            decode: EO.decode,
            wholeAtlas: EO.wholeAtlas
          };
        return this.loadAndHandOver(yO, LO, OO, (() => {
          var OO;
          return kO < this.landed || !1 === (null === (OO = EO.wanted) || void 0 === OO ? void 0 : OO.call(EO))
        }), {
          onTaken: (OO, EO) => {
            this.landed = kO, this.current = {
              mine: kO,
              sources: yO,
              load: LO,
              hh: OO,
              failed: EO
            }
          }
        })
      }
      restore(OO) {
        var yO;
        const EO = this.current;
        if (null === EO) return Promise.resolve(null);
        if ((null === (yO = this.restoring) || void 0 === yO ? void 0 : yO.mine) === EO.mine) return this.restoring.done;
        const kO = {
          mine: EO.mine,
          done: this.restoreLanded(EO, OO).finally((() => {
            this.restoring === kO && (this.restoring = null)
          }))
        };
        return this.restoring = kO, kO.done
      }
      async restoreLanded(OO, yO) {
        const EO = () => this.landed !== OO.mine,
          {
            hh: kO
          } = OO;
        if (null !== kO) return this.stopped() ? null : this.core.setTerrainTextures(kO.names, kO.textures, kO.sizes);
        let LO = yO;
        for (let zO = 0;; zO++) {
          const yO = this.retryMs.at(zO),
            kO = {
              allOrNothingExcept: void 0 === yO ? void 0 : OO.failed
            },
            nO = await this.loadAndHandOver(OO.sources, OO.load, LO, EO, kO);
          if (!1 !== nO || void 0 === yO || this.stopped()) return nO;
          if (LO = wO, await new Promise((OO => {
              setTimeout(OO, yO)
            })), EO()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const zO = this.core.terrainTextureNames();
        var nO;
        if (0 === zO.length) return null === (nO = LO.onTaken) || void 0 === nO || nO.call(LO, null, new Set), !0;
        let dO, HO;
        try {
          dO = await OO(), HO = await tO(zO, dO, yO.decode)
        } catch (bO) {
          return kO() ? null : (EO({
            name: null,
            url: null,
            error: bO
          }), !1)
        }
        if (kO() || this.stopped()) return null;
        for (const BO of HO.failures) EO(BO);
        const QO = LO.allOrNothingExcept;
        if (void 0 !== QO && HO.failures.some((OO => {
            let {
              name: yO
            } = OO;
            return null === yO || !QO.has(yO)
          })) || !0 === yO.wholeAtlas && HO.failures.some((OO => {
            let {
              name: yO
            } = OO;
            return null === yO || null !== BO(yO)
          }))) return !1;
        const {
          handOver: hO
        } = HO, VO = function(OO) {
          return OO.textures.reduce(((OO, yO) => OO + yO.byteLength), 0)
        }(hO) < this.keepBelow, gO = this.core.setTerrainTextures(hO.names, hO.textures, hO.sizes, VO ? void 0 : () => {
          !async function(OO, yO) {
            await yO;
            for (const {
                buffer: kO
              }
              of OO) {
              const OO = kO;
              var EO;
              if (!OO.detached) null === (EO = OO.transfer) || void 0 === EO || EO.call(OO, 0)
            }
          }(hO.textures, dO.heldUntil)
        });
        if (gO) {
          var wO;
          const OO = new Set(HO.failures.flatMap((OO => {
            let {
              name: yO
            } = OO;
            return null === yO ? [] : [yO]
          })));
          null === (wO = LO.onTaken) || void 0 === wO || wO.call(LO, VO ? hO : null, OO)
        }
        return gO
      }
    }
  },
  40883: (OO, yO, EO) => {
    function kO(OO) {
      return "fetch" === OO || "timeout" === OO || "integrity" === OO ? "download" : "browser"
    }
    EO.d(yO, {
      d: () => LO,
      h: () => BO,
      l: () => QO,
      p: () => dO,
      r: () => nO,
      t: () => HO,
      w: () => kO,
      x: () => zO
    });
    const LO = "https://discord.gg/playbloxd";

    function zO(OO, yO) {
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
        help: `wasmUnsupported:${OO}Help${yO?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: yO ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: yO ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === OO ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function nO(OO, yO) {
      return {
        ...zO(OO, yO),
        help: yO ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${OO}StillHelp`
      }
    }

    function dO(OO) {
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

    function BO(OO, yO) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: yO ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: OO.code
        },
        discordLink: yO,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function HO() {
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

    function QO(OO, yO, EO) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: EO ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: OO.reason
        },
        discordLink: null === OO.name,
        confirm: yO ? "general:reconnect" : OO.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  40750: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO,
      g: () => HO
    });
    var kO = EO(92),
      LO = EO(6370);
    const zO = "webgpuPipeline";

    function nO(OO) {
      return OO.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let dO = null;

    function BO() {
      if (null === dO) try {
        OO = (0, kO.getBrowserName)(), yO = (0, kO.getBrowserVersion)(), EO = (0, kO.getOperatingSystem)(), LO = (0, kO.getOperatingSystemVersion)(), dO = `${OO.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===yO?"unknown":nO(yO)}-${EO}${void 0===LO?"":`_${nO(LO)}`}`
      } catch (zO) {
        console.warn("The user agent couldn't be read for its browser code", zO), dO = "unknown"
      }
      var OO, yO, EO, LO;
      return dO
    }

    function HO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const yO = `WGPU-${BO()}`,
        kO = (OO, kO) => {
          const {
            reason: nO,
            message: dO
          } = kO, BO = String(dO);
          if ((0, LO.u)(nO, BO)) return;
          const HO = {
            pipeline: null !== OO && void 0 !== OO ? OO : "",
            reason: String(nO),
            browserMessage: BO
          };
          Promise.resolve().then((() => EO(40734))).then((OO => {
            let {
              reportCrash: EO
            } = OO;
            EO({
              kind: "coreError",
              code: yO,
              site: zO,
              fatal: !1,
              message: `${HO.pipeline} ${HO.reason}: ${HO.browserMessage}`,
              details: HO,
              error: kO
            })
          })).catch((OO => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", OO)
          }))
        },
        nO = OO.createRenderPipelineAsync;
      OO.createRenderPipelineAsync = function(OO) {
        return nO.call(this, OO).catch((yO => {
          throw kO(OO.label, yO), yO
        }))
      };
      const dO = OO.createComputePipelineAsync;
      OO.createComputePipelineAsync = function(OO) {
        return dO.call(this, OO).catch((yO => {
          throw kO(OO.label, yO), yO
        }))
      }
    }
  },
  9182: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => JO,
      i: () => pO,
      j: () => GO,
      k: () => fO
    });
    var kO = EO(5377);
    const LO = 8,
      zO = 3,
      nO = 1,
      dO = 2,
      BO = 4,
      HO = 8,
      QO = 16,
      hO = 32,
      VO = 64,
      tO = 128,
      gO = 256,
      wO = 512,
      bO = 1024,
      DO = 2048,
      UO = 16384,
      RO = 32768,
      KO = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kO.f, kO.e];

    function cO(OO) {
      if (!OO) return 0;
      const yO = KO.indexOf(OO);
      if (yO <= 0) throw new Error(`"${OO}" is not a shader pack hook function`);
      return yO
    }

    function FO(OO) {
      if (0 === OO) return null;
      const yO = KO[OO];
      if (void 0 === yO) throw new Error(`${OO} is not a shader pack hook function id`);
      return yO
    }

    function fO(OO) {
      const yO = kO.b.length;
      return {
        strict: OO >= yO,
        program: kO.b[OO % yO]
      }
    }

    function GO(OO) {
      return Number(OO.strict) * kO.b.length + kO.b.indexOf(OO.program)
    }

    function ZO(OO) {
      return "" === OO ? [] : OO.split(" ")
    }

    function vO(OO) {
      if (null === OO) return 0;
      if (OO === kO.f) return gO;
      if (OO === kO.e) return wO;
      throw new Error(`"${OO}" is not what bloxdSky calls`)
    }

    function JO(OO) {
      const yO = {
        variantFlags: new Uint16Array(LO),
        hooks: new Uint8Array(LO * zO),
        moduleCodes: Array(LO).fill(""),
        reads: Array(2 * LO).fill("")
      };
      for (const EO of OO) {
        const OO = GO(EO.key),
          kO = (OO, yO) => null === EO.hooks.surface || EO.reads.fragment.includes(OO) ? 0 : yO;
        yO.variantFlags[OO] = (EO.sceneDepth ? nO : 0) | (EO.movesVertices ? dO : 0) | (EO.sunShadow ? BO : 0) | (EO.airShadow ? HO : 0) | (EO.discards ? QO : 0) | kO("localPosition", hO) | kO("enchantSpeed", VO) | kO("enchantTier", tO) | vO(EO.sky) | (EO.noise ? bO : 0) | (EO.stars ? DO : 0) | (EO.texel ? UO : 0) | (EO.skyCells ? RO : 0), yO.hooks[OO * zO] = cO(EO.hooks.vertex), yO.hooks[OO * zO + 1] = cO(EO.hooks.surface), yO.hooks[OO * zO + 2] = cO(EO.hooks.light), yO.moduleCodes[OO] = EO.moduleCode, yO.reads[2 * OO] = EO.reads.vertex.join(" "), yO.reads[2 * OO + 1] = EO.reads.fragment.join(" ")
      }
      if (OO.some((OO => void 0 !== OO.retryModuleCode))) {
        const EO = Array(LO).fill("");
        for (const yO of OO) EO[GO(yO.key)] = yO.retryModuleCode ?? "";
        yO.moduleCodes.push(...EO)
      }
      return yO
    }

    function pO(OO) {
      const {
        hooks: yO,
        moduleCodes: EO,
        reads: hO
      } = OO;
      return Array.from(OO.variantFlags, ((OO, VO) => {
        const tO = VO * zO,
          KO = EO[LO + VO];
        return {
          key: fO(VO),
          hooks: {
            vertex: FO(yO[tO]),
            surface: FO(yO[tO + 1]),
            light: FO(yO[tO + 2])
          },
          moduleCode: EO[VO],
          sceneDepth: 0 !== (OO & nO),
          sunShadow: 0 !== (OO & BO),
          airShadow: 0 !== (OO & HO),
          movesVertices: 0 !== (OO & dO),
          discards: 0 !== (OO & QO),
          sky: 0 !== (OO & gO) ? kO.f : 0 !== (OO & wO) ? kO.e : null,
          noise: 0 !== (OO & bO),
          stars: 0 !== (OO & DO),
          texel: 0 !== (OO & UO),
          skyCells: 0 !== (OO & RO),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(EO[VO]),
          reads: {
            vertex: ZO(hO[2 * VO]),
            fragment: ZO(hO[2 * VO + 1])
          },
          ...KO ? {
            retryModuleCode: KO
          } : {}
        }
      }))
    }
  },
  40843: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => dO,
      D: () => BO,
      G: () => nO,
      J: () => RO,
      L: () => bO,
      O: () => DO,
      R: () => UO,
      d: () => LO,
      f: () => kO,
      g: () => wO,
      j: () => tO,
      m: () => KO,
      n: () => QO,
      p: () => hO,
      t: () => zO,
      w: () => HO
    });
    const kO = 3,
      LO = 0,
      zO = 1,
      nO = 2,
      dO = {
        uniform: 3,
        ZV: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      BO = 10,
      HO = {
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
      hO = 256,
      VO = "BloxdPackInputs",
      tO = "bloxdPackInputs",
      gO = [{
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
      wO = 80;

    function bO() {
      const OO = gO.map((OO => {
          let {
            name: yO,
            type: EO
          } = OO;
          return `    ${yO}: ${EO},\n`
        })).join(""),
        yO = `@group(${kO})`,
        EO = QO;
      return `struct ${VO} {\n${OO}}\n${yO} @binding(${LO}) var<uniform> ${tO}: ${VO};\n${yO} @binding(${EO.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${yO} @binding(${EO.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function DO() {
      const OO = new Uint8Array(hO * hO * 4);
      for (let yO = 0; yO < OO.length; yO++) {
        let EO = yO ^ yO >>> 16;
        EO = Math.imul(EO, 2146121005), EO ^= EO >>> 15, EO = Math.imul(EO, 2221713035), OO[yO] = (EO ^ EO >>> 16) >>> 24
      }
      return OO
    }

    function UO(OO, yO) {
      const EO = new DataView(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, wO),
        [kO, LO, zO, nO, dO, BO] = gO;
      EO.setFloat32(kO.offset, yO.seconds, !0), EO.setUint32(LO.offset, yO.lit ? 1 : 0, !0);
      for (let HO = 0; HO < 3; HO++) EO.setInt32(zO.offset + 4 * HO, yO.renderOffset[HO], !0), EO.setFloat32(nO.offset + 4 * HO, yO.sunDirection[HO], !0), EO.setFloat32(dO.offset + 4 * HO, yO.eyePosition[HO], !0), EO.setFloat32(BO.offset + 4 * HO, yO.shadowDirection[HO], !0)
    }

    function RO(OO) {
      const yO = new Uint32Array(Math.max(1, OO.length));
      return OO.forEach(((OO, EO) => {
        let {
          id: kO,
          rotation: LO
        } = OO;
        yO[EO] = 65535 & kO | (3 & LO) << 16
      })), yO
    }
    const KO = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  40890: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      d: () => zO,
      h: () => BO,
      j: () => nO,
      l: () => LO
    });
    const kO = /^alloc_failed (\d+) bytes$/;

    function LO(OO, yO) {
      return zO(OO, yO) ? `trap=alloc_failed ${yO} bytes` : `trap=${OO}`
    }

    function zO(OO, yO) {
      return "unreachable" === OO && yO > 0
    }

    function nO(OO, yO, EO) {
      const kO = function(OO) {
        return OO instanceof WebAssembly.RuntimeError ? /unreachable/i.test(OO.message) ? "unreachable" : /out of bounds/i.test(OO.message) ? "out_of_bounds" : "runtime_error" : (OO instanceof RangeError || OO instanceof Error && "InternalError" === OO.name) && /call stack|recursion/i.test(OO.message) ? "stack_overflow" : "js_error"
      }(OO);
      if ("unreachable" !== kO) return {
        kind: kO,
        panic: null,
        refusedBytes: 0
      };
      const LO = yO(),
        zO = EO();
      return {
        kind: kO,
        panic: zO > 0 ? null : LO,
        refusedBytes: zO
      }
    }
    const dO = 300;

    function BO(OO) {
      return OO.replace(/\s*\n\s*/g, " / ").slice(0, dO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);