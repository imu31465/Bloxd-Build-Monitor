export const id = 179;
export const ids = [179];
export const modules = {
  37947: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => vY
    });
    var lY = bY(962),
      HY = bY(37949);

    function vY() {
      var YY;
      return null !== (YY = (0, lY.z)()) && void 0 !== YY ? YY : "unknown"
    }

    function qY(YY, QY, bY, lY, vY) {
      const qY = null === QY ? "untimed" : `${Math.round(QY)} ms`;
      return `frames stalled, ${bY}, gpu ${(0,HY.b)(vY)}, blocking ${qY}, drawn ${Math.round(YY)} ms apart, timers ${lY.timers}, timer gap ${Math.round(lY.longestGapMs)} ms`
    }
  },
  12170: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      f: () => VY,
      j: () => qY,
      n: () => pY,
      o: () => ZY,
      p: () => CY,
      s: () => fY
    });
    var lY = bY(912),
      HY = bY(6793);

    function vY(YY) {
      return qY(YY) === lY.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function qY(YY) {
      return "object" === typeof YY && null !== YY ? YY.code : void 0
    }
    const BY = new Set([lY.e.failedConnectionArgs.code, lY.e.failedConnectionArgs2.code, lY.e.failedConnectionArgs4.code, lY.e.failedConnectionArgs5.code]);

    function VY(YY) {
      return "refused" === (null === YY || void 0 === YY ? void 0 : YY.at) && BY.has(YY.code)
    }
    let yY = 0;

    function pY() {
      return yY++, 1 === yY ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function ZY(YY) {
      var QY;
      return null !== (QY = Object.keys(HY.d).find((QY => HY.d[QY] === YY))) && void 0 !== QY ? QY : null
    }

    function fY(YY) {
      return "notWhitelisted" === YY ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const CY = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37949: (YY, QY, bY) => {
    function lY(YY) {
      return String(YY).replace(/\d/g, (YY => String.fromCharCode(97 + Number(YY))))
    }
    bY.d(QY, {
      b: () => lY
    })
  },
  41129: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      d: () => qY
    });
    var lY = bY(41118);
    const HY = ["boot", "core_ready", "joined"];
    class vY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = YY, this.frames = QY, this.onOver = bY, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = YY, this.step = bY, this.stepAtMs = YY, QY || this.show(YY), !0)
      }
      reach(YY, QY) {
        !this.open || HY.indexOf(YY) <= HY.indexOf(this.step) || (this.step = YY, this.stepAtMs = QY, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(QY - this.visibleFromMs, 0), this.visibleFromMs = QY, this.gap.restart(QY)))
      }
      pageShown(YY) {
        this.open && null === this.visibleFromMs && this.show(YY)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(YY, QY) {
        var bY, lY, HY, vY;
        const qY = this.startMs;
        if (null === qY || this.over) return null;
        const BY = null === this.visibleFromMs ? 0 : Math.max(QY - this.visibleFromMs, 0);
        if (this.visibleMs + BY < 2e3) return "hidden" !== YY ? this.done() : null !== this.visibleFromMs && (this.hide(QY), this.hides++), null;
        const VY = null === this.visibleFromMs ? null : this.gap.seen(QY),
          yY = {
            end: YY,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + BY,
            visibleMs: this.visibleMs + BY,
            waitedMs: Math.max(QY - qY, 0),
            stepWaitedMs: Math.max(QY - this.stepAtMs, 0),
            hides: this.hides,
            page: null === VY ? "" : this.gap.words(!1, QY),
            seenMs: null !== (bY = null === VY || void 0 === VY ? void 0 : VY.spanMs) && void 0 !== bY ? bY : 0,
            rafs: null !== (lY = null === VY || void 0 === VY ? void 0 : VY.rafs) && void 0 !== lY ? lY : 0,
            timers: null !== (HY = null === VY || void 0 === VY ? void 0 : VY.timers) && void 0 !== HY ? HY : 0,
            timerGapMs: null !== (vY = null === VY || void 0 === VY ? void 0 : VY.longestGapMs) && void 0 !== vY ? vY : 0
          };
        return this.done(), yY
      }
      show(YY) {
        this.visibleFromMs = YY, this.gap.restart(YY), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(YY) {
        if (null === this.visibleFromMs) return;
        const QY = Math.max(YY - this.visibleFromMs, 0);
        this.visibleMs += QY, this.stepVisibleMs += QY, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function qY(YY, QY) {
      const bY = [
        ["", `boot unshown, ${YY.step}, ended ${YY.end}`], ...QY.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...QY.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === QY.videoAd ? [] : [
          [", ", `ad:${QY.videoAd}`]
        ],
        [", ", `step visible ${(0,lY.n)(YY.stepVisibleMs)}`],
        [", ", `visible ${(0,lY.n)(YY.visibleMs)}`], ...YY.page.split(" ").filter((YY => "" !== YY)).map(((YY, QY) => [0 === QY ? ", " : " ", YY])), [", ", `waited ${(0,lY.n)(YY.waitedMs)}`], ...YY.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, lY.i)(bY)
    }
  },
  41156: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      i: () => yY,
      l: () => BY,
      m: () => vY
    });
    var lY = bY(912),
      HY = bY(3286);

    function vY(YY) {
      const QY = YY.endsWith(lY.h);
      return {
        text: (QY ? YY.slice(0, -lY.h.length) : YY) || null,
        dropsCache: QY
      }
    }
    const qY = "Either your internet isn't working or this is a bug.";

    function BY(YY, QY) {
      const bY = yY(YY);
      return null !== bY.name && "" === lY.e[bY.name].text && null !== QY ? QY : bY.reason
    }
    const VY = "You were removed from the game.";

    function yY(YY) {
      var QY;
      let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const vY = null !== (QY = Object.keys(lY.e).find((QY => lY.e[QY].code === YY))) && void 0 !== QY ? QY : null;
      if (null === vY) return {
        code: YY,
        name: vY,
        reason: null !== bY && void 0 !== bY ? bY : `${qY}\nCode: ${YY}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: BY,
        canReconnect: yY = !1
      } = lY.e[vY], pY = YY === lY.e.outdatedVersion.code || YY === lY.e.loadRecaptchaError.code;
      return {
        code: YY,
        name: vY,
        reason: "" !== BY ? BY : null !== bY && void 0 !== bY ? bY : YY === lY.e.gameOrPluginKick.code ? VY : `Code: ${YY}`,
        canReconnect: yY,
        automaticallyReconnect: (0, HY.p)(YY),
        requiresRefresh: pY
      }
    }
  },
  41092: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      f: () => pY,
      i: () => qY,
      j: () => HY,
      m: () => BY,
      p: () => yY
    });
    class lY extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function HY(YY) {
      return YY instanceof RangeError && /call stack/i.test(YY.message) || YY instanceof Error && "InternalError" === YY.name && /recursion/i.test(YY.message)
    }
    const vY = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function qY(YY) {
      var QY;
      return YY instanceof WebAssembly.RuntimeError || YY instanceof lY || HY(YY) && vY.test(null !== (QY = YY.stack) && void 0 !== QY ? QY : "")
    }

    function BY(YY, QY) {
      if (qY(YY)) throw YY;
      console.error(QY, YY)
    }

    function VY(YY, QY, bY, HY, vY) {
      if (QY % HY !== 0 || QY + bY > YY.byteLength) throw new lY(`${vY}: ${bY} bytes at ${QY}, ${HY}-aligned, outside ${YY.byteLength} bytes of memory`)
    }

    function yY(YY, QY, bY, lY, HY) {
      return 0 === bY ? null : (VY(QY, bY, lY * YY.BYTES_PER_ELEMENT, YY.BYTES_PER_ELEMENT, HY), new YY(QY, bY, lY))
    }

    function pY(YY, QY, bY, lY, HY) {
      return 0 === QY ? null : (VY(YY, QY, bY, lY, HY), new DataView(YY, QY, bY))
    }
  },
  41207: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = {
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
  41065: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => oY,
      f: () => FY,
      j: () => fY,
      k: () => ZY
    });
    const lY = 2e3,
      HY = "unavailable";
    let vY = () => Promise.resolve().then((() => bY(2352))),
      qY = null,
      BY = null,
      VY = yY();

    function yY() {
      let YY = () => {};
      return {
        promise: new Promise((QY => {
          YY = () => {
            QY(null)
          }
        })),
        resolve: YY
      }
    }

    function pY() {
      if (null === qY) {
        const YY = vY();
        qY = YY, YY.then((QY => {
          qY === YY && (BY = QY)
        }), (() => {
          qY === YY && (qY = null)
        }))
      }
      return qY
    }

    function ZY() {
      pY().catch((() => {}))
    }

    function fY() {
      VY.resolve()
    }

    function CY(YY, QY, bY, lY) {
      if (null === YY) return {
        errorKind: QY,
        fingerprint: HY,
        dedupe: `${QY}|${lY}`
      };
      const {
        fingerprint: vY
      } = YY.clientErrorKey(QY, bY, lY);
      return {
        errorKind: QY,
        fingerprint: vY,
        dedupe: vY
      }
    }

    function oY(YY, QY, bY, lY) {
      return null === BY ? lY ? (ZY(), CY(null, YY, QY, bY)) : null : CY(BY, YY, QY, bY)
    }
    async function FY(YY, QY, bY) {
      let HY;
      const vY = new Promise((YY => {
        HY = setTimeout((() => {
          YY(null)
        }), lY)
      }));
      try {
        return CY(await Promise.race([pY(), vY, VY.promise]), YY, QY, bY)
      } catch {
        return CY(null, YY, QY, bY)
      } finally {
        clearTimeout(HY)
      }
    }
  },
  41063: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      BUILT_IN_ANIMATIONS_SITE: () => QQ,
      CAMERA_DIRECTOR_SITE: () => BQ,
      CORE_ERRORS_SITE: () => nY,
      EVENT_OVERFLOW_SITE: () => YQ,
      FIRST_VIEW_SITE: () => HQ,
      GraphicsLostError: () => Vb,
      JOIN_SITE: () => aY,
      LEAVE_SITE: () => XY,
      MAIN_THREAD_SITE: () => vQ,
      MODEL_FEED_SITE: () => TY,
      MODEL_POOL_SITE: () => RY,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => ZQ,
      NON_FATAL_REPORTS_PER_SESSION: () => zQ,
      PIXEL_N_CHANGE_MEASUREMENT: () => Xb,
      PREVIEW_ANIMATIONS_SITE: () => kY,
      QUALITY_STEPS_SITE: () => VQ,
      RENDER_RELOAD_SITE: () => JY,
      REQUEST_DEVICE_SITE: () => qQ,
      TEXTURE_NAMES_SITE: () => SY,
      TEXTURE_PACK_FEED_SITE: () => bQ,
      TEXTURE_PACK_SWAP_SITE: () => lQ,
      TurnstilePageError: () => Gb,
      WASM_LOAD_SITE: () => MY,
      countRenderLost: () => ql,
      crashError: () => EQ,
      crashReportsSettled: () => RQ,
      deviceLossFields: () => Qb,
      deviceLossWords: () => bl,
      flushCrashReports: () => XQ,
      joinFailureCode: () => Ab,
      loadRecoveryCode: () => Cb,
      lokiTransport: () => oQ,
      modelFailureCode: () => hb,
      readTrap: () => Hb,
      renderLoss: () => vl,
      renderReloadMessage: () => ll,
      reportBootUnshown: () => Mb,
      reportCameraDirectorFault: () => Jb,
      reportCoreErrors: () => kQ,
      reportCrash: () => UQ,
      reportDataLoadFailure: () => fl,
      reportDisconnect: () => jb,
      reportDroppedRequiredLimits: () => Fb,
      reportEventOverflow: () => Ob,
      reportFirstViewNoTerrain: () => sb,
      reportFirstViewUnshown: () => nb,
      reportGlOpenReload: () => xb,
      reportLightFault: () => Eb,
      reportLoadRecovery: () => ob,
      reportLoadReload: () => eb,
      reportMainStall: () => ab,
      reportMemoryShed: () => Nb,
      reportModelFailure: () => wb,
      reportModelPoolFailure: () => db,
      reportModelsModuleRetry: () => gb,
      reportNoBackendRetry: () => Zb,
      reportPageJoinFailure: () => mb,
      reportPixelNChange: () => Tb,
      reportReconnectGaveUp: () => cb,
      reportRenderRecovery: () => nQ,
      reportRenderReload: () => yl,
      reportReplayFault: () => Sb,
      reportStaleBuildReload: () => ol,
      reportStoppedCore: () => qb,
      reportTerrainTextureFailure: () => pl,
      reportTexturePackFeedLoadFailure: () => ib,
      reportTexturePackKeptOut: () => ub,
      reportUnstreamedCoreLoad: () => Db,
      reportUnusedSeat: () => rb,
      reportWorkerLost: () => Wb,
      reportWorkerStartTimeout: () => Rb,
      reportWorldgenGaveUp: () => Ub,
      reportWorldgenLoadFailure: () => zb,
      reportWorldgenWorkerLost: () => tb,
      resetCrashReports: () => SQ,
      setCrashAdPreload: () => PQ,
      setCrashBackend: () => mQ,
      setCrashCoreRecycles: () => rQ,
      setCrashScreen: () => DQ,
      setCrashTransport: () => KQ,
      showCrash: () => vb,
      showJoinFailure: () => Lb,
      showUnsupported: () => yb,
      unknownSkyWords: () => JQ,
      unsupportedCrashScreen: () => pb,
      warmCrashCounts: () => IQ
    });
    var lY = bY(753),
      HY = bY(124),
      vY = bY(892),
      qY = bY(1765),
      BY = bY(1644),
      VY = bY(2367),
      yY = bY(962),
      pY = bY(2361),
      ZY = bY(6375),
      fY = bY(41065),
      CY = bY(7455),
      oY = bY(41070),
      FY = bY(37949),
      xY = bY(3286),
      KY = bY(37947),
      eY = bY(6550),
      DY = bY(802),
      GY = bY(799),
      AY = bY(3291),
      LY = bY(9267),
      mY = bY(1180),
      PY = bY(41085),
      rY = bY(41118),
      jY = bY(41129),
      cY = bY(41137),
      hY = bY(41146),
      wY = bY(41151),
      dY = bY(41053),
      gY = bY(3224),
      zY = bY(3230),
      iY = bY(41183),
      uY = bY(41126),
      OY = bY(41200),
      WY = bY(41211),
      tY = bY(5873),
      EY = bY(41214),
      UY = bY(41010),
      NY = bY(40810),
      IY = bY(41216);
    const sY = "[bloxd-wasm-client]",
      nY = "coreErrors",
      MY = "wasmLoad",
      aY = "join",
      XY = "leave",
      TY = "modelFeed",
      RY = "modelWorkerPool",
      SY = "textureNames",
      JY = "renderReload",
      kY = "previewAnimations",
      YQ = "eventOverflow",
      QQ = "builtInAnimations",
      bQ = "texturePackFeed",
      lQ = "texturePackSwap",
      HQ = "firstView",
      vQ = "mainThread",
      qQ = "requestDevice",
      BQ = "cameraDirector",
      VQ = "qualitySteps",
      yQ = 300,
      pQ = 64,
      ZQ = 8;
    let fQ = 0;
    const CQ = new Set,
      oQ = (YY, QY) => {
        const bY = jQ[YY.kind],
          lY = {
            backend: GQ,
            adPreload: AQ,
            coreRecycles: LQ
          };
        if (null === bY) return void FQ(YY, QY, lY, null);
        const HY = (0, fY.d)(bY, YY.message, YY.code, YY.fatal);
        null === HY ? aQ("Loki", (async () => {
          FQ(YY, QY, lY, await (0, fY.f)(bY, YY.message, YY.code))
        })) : FQ(YY, QY, lY, HY)
      };

    function FQ(YY, QY, bY, lY) {
      let {
        backend: HY,
        adPreload: vY,
        coreRecycles: qY
      } = bY;
      const {
        kind: VY,
        code: yY,
        site: ZY,
        fatal: fY,
        details: CY
      } = YY;
      if (!fY)
        if (null === lY || (0, pY.b)(lY.errorKind) || CQ.has(lY.dedupe)) {
          if (fQ >= ZQ) return;
          fQ++
        } else CQ.add(lY.dedupe);
      const oY = {
        ...CY,
        kind: VY,
        code: yY,
        site: ZY,
        fatal: String(fY),
        backend: HY
      };
      vY && (oY.adPreload = "true"), qY > 0 && (oY.coreRecycles = String(qY)), null !== lY && (oY.errorKind = lY.errorKind, oY.fingerprint = lY.fingerprint), QY instanceof Error && "string" === typeof QY.stack && (oY.causeStack = QY.stack.slice(0, 2e3)), (0, BY.bD)(EQ(YY, QY), oY)
    }
    let xQ = oQ;

    function KQ(YY) {
      const QY = xQ;
      return xQ = YY, QY
    }
    let eQ = () => {};

    function DQ(YY) {
      const QY = eQ;
      return eQ = YY, QY
    }
    let GQ = "unpicked",
      AQ = !1,
      LQ = 0;

    function mQ(YY) {
      GQ = YY
    }

    function PQ(YY) {
      AQ = YY
    }

    function rQ(YY) {
      LQ = YY
    }
    const jQ = {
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
      cQ = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      hQ = new Set(["unstreamedLoad"]),
      wQ = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function dQ(YY) {
      return wQ.has(YY) || hQ.has(YY)
    }
    let gQ = !1;
    const zQ = 20,
      iQ = new Map;
    let uQ = 0,
      OQ = 0;
    const WQ = new Set,
      tQ = new Set;

    function EQ(YY, QY) {
      const bY = Object.assign(new Error(`${YY.code}: ${YY.message}`), {
        name: "WasmClientCrash",
        cause: null !== QY && void 0 !== QY ? QY : void 0
      });
      return QY instanceof Error && QY.stack && (bY.stack = QY.stack), bY
    }

    function UQ(YY) {
      var QY, lY;
      const {
        kind: HY,
        code: vY,
        site: qY,
        fatal: BY,
        message: yY,
        error: pY
      } = YY, ZY = !1 !== YY.toTransport && !hQ.has(HY), fY = !BY && ZY && !wQ.has(HY), CY = {
        kind: HY,
        code: vY,
        site: qY,
        fatal: BY,
        message: yY,
        details: null !== (QY = YY.details) && void 0 !== QY ? QY : {}
      }, oY = `${vY}@${qY}${void 0===YY.instance?"":`#${YY.instance}`}${BY?"!":""}`, FY = (null !== (lY = iQ.get(oY)) && void 0 !== lY ? lY : 0) + 1;
      if (iQ.set(oY, FY), 1 === FY && (dQ(HY) || MQ((() => {
          const QY = YY.countAs;
          void 0 === QY || WQ.has(QY.errorKind) ? (0, VY.p)(HY, vY, yY) : (0, VY.m)(QY.errorKind, QY.code, `${QY.error.name}: ${QY.error.message}`)
        }))), void 0 !== YY.countAs && 1 === FY && sQ(YY.countAs), FY > 1 ? 0 === (FY & FY - 1) && MQ((() => {
          console.warn(`${sY} ${vY} at ${qY} reported ${FY} times`)
        })) : fY && uQ >= zQ ? MQ((() => {
          console.warn(`${sY} ${HY} ${vY} at ${qY}: ${yY} (not sent: the session's ${zQ} went)`, CY.details, null !== pY && void 0 !== pY ? pY : "")
        })) : (fY && uQ++, function(YY, QY, lY, HY) {
          var vY, qY;
          const {
            kind: BY,
            code: yY,
            site: pY,
            fatal: ZY,
            message: fY,
            details: CY
          } = YY;
          MQ((() => {
            (ZY ? console.error : console.warn)(`${sY} ${BY} ${yY} at ${pY}: ${fY}`, CY, null !== QY && void 0 !== QY ? QY : "")
          }));
          const oY = cQ[BY],
            FY = null !== (vY = null !== (qY = jQ[BY]) && void 0 !== qY ? qY : oY) && void 0 !== vY ? vY : null;
          HY || null === FY || NQ((async () => {
            const {
              reportCappedWasmFailure: QY,
              reportUncappedWasmFailure: lY,
              reportWasmFailure: HY
            } = await bY.e(265).then((() => bY(37938))), vY = wQ.has(BY) ? lY : void 0 === oY ? HY : QY, qY = function(YY) {
              let {
                kind: QY,
                site: bY,
                fatal: lY,
                details: HY
              } = YY;
              if ("crash" !== QY) return;
              return {
                ...HY,
                site: bY,
                fatal: String(lY)
              }
            }(YY), pY = () => {
              void 0 === qY ? vY(FY, fY, yY) : vY(FY, fY, yY, qY)
            };
            dQ(BY) ? (0, VY.e)(pY) : pY()
          }));
          lY && MQ((() => {
            xQ(YY, QY)
          }))
        }(CY, pY, ZY, void 0 !== YY.countAs)), BY) {
        var xY;
        const QY = null !== (xY = YY.screen) && void 0 !== xY ? xY : {
          text: (0, WY.i)(CY, !0),
          reload: !0,
          stillBlocked: null
        };
        MQ((() => {
          eQ(QY)
        }))
      }
      return CY
    }

    function NQ(YY) {
      aQ("counts", (async () => {
        const {
          peekVisitSessionId: QY
        } = await Promise.resolve().then((() => bY(1263)));
        null !== QY() && (await YY(), gQ = !0)
      }))
    }

    function IQ() {
      Promise.all([Promise.resolve().then((() => bY(1263))), bY.e(265).then((() => bY(37938)))]).catch((YY => {
        console.warn(`${sY} the counts' modules didn't load ahead`, YY)
      }))
    }

    function sQ(YY) {
      WQ.has(YY.errorKind) || (WQ.add(YY.errorKind), NQ((async () => {
        const {
          reportClientError: QY
        } = await Promise.resolve().then((() => bY(2345)));
        QY(YY.errorKind, YY.error, YY.code, !0, void 0, YY.fields)
      })))
    }

    function nQ(YY, QY) {
      aQ("render_lost", (async () => {
        const [{
          reportClientError: lY
        }, {
          CAPPED_COUNTS_VISIT_CAP: HY
        }] = await Promise.all([Promise.resolve().then((() => bY(2345))), bY.e(265).then((() => bY(37938)))]);
        lY("render_lost", QY, YY, !0, HY)
      }))
    }

    function MQ(YY) {
      try {
        YY()
      } catch (QY) {
        try {
          console.warn(`${sY} could not send a report`, QY)
        } catch {}
      }
    }

    function aQ(YY, QY) {
      try {
        const bY = QY().catch((QY => {
          console.warn(`${sY} could not send the report to ${YY}`, QY)
        })).finally((() => {
          tQ.delete(bY)
        }));
        tQ.add(bY)
      } catch (bY) {
        console.warn(`${sY} could not send the report to ${YY}`, bY)
      }
    }
    async function XQ(YY) {
      let QY;
      (0, fY.j)();
      const bY = new Promise((bY => {
        QY = setTimeout(bY, YY)
      }));
      await Promise.race([TQ(), bY]), clearTimeout(QY)
    }
    async function TQ() {
      if (await Promise.allSettled([...tQ]), gQ) try {
        const {
          flushClientAnalyticsEvents: YY
        } = await Promise.resolve().then((() => bY(1951)));
        await YY()
      } catch (YY) {
        console.warn(`${sY} could not send the counts`, YY)
      }
    }
    async function RQ() {
      for (; tQ.size > 0;) await Promise.allSettled([...tQ])
    }

    function SQ() {
      iQ.clear(), uQ = 0, gQ = !1, fQ = 0, CQ.clear(), OQ = 0, WQ.clear(), (0, oY.x)()
    }

    function JQ(YY) {
      const QY = "object" === typeof YY && null !== YY ? YY.type : YY;
      return "string" !== typeof QY ? "sky not named" : `sky ${JSON.stringify(Array.from(QY).slice(0,pQ).join(""))}`
    }

    function kQ(YY, QY, bY, lY) {
      OQ += QY;
      for (const {
          code: BY,
          detail: VY
        }
        of YY) {
        var HY, vY, qY;
        const YY = (0, CY.je)(BY),
          QY = (0, oY.j)(BY, VY),
          yY = (0, oY.o)(BY, VY),
          pY = QY ? "CORE-RenderLinkPending" : null !== yY ? (0, oY.n)(yY) : `CORE-${YY}`,
          ZY = (0, oY.e)(BY, VY),
          fY = null === lY || void 0 === lY ? void 0 : lY(BY, VY),
          xY = void 0 !== (null === ZY || void 0 === ZY ? void 0 : ZY.gpuDetails),
          KY = xY ? null === (HY = (0, GY.A)()) || void 0 === HY ? void 0 : HY.renderer : void 0,
          eY = xY ? ` ${(0,oY.s)()}` : "",
          DY = Array.from([KY && `gpu ${(0,FY.b)(KY)}`, fY].filter(Boolean).join("; ")).slice(0, yQ).join(""),
          AY = `core error ${YY}${null!==(vY=null===ZY||void 0===ZY?void 0:ZY.words)&&void 0!==vY?vY:""}${eY}${DY?`: ${DY}`:""}`,
          LY = {
            errorCode: String(BY),
            detail: String(VY),
            droppedBefore: String(OQ),
            wasmBuild: bY.wasm,
            clientVersion: bY.client,
            ...null === ZY || void 0 === ZY ? void 0 : ZY.gpuDetails,
            ...Qb(BY, VY)
          };
        (0, oY.l)(BY, VY) ? MQ((() => {
          console.info(`${sY} coreError ${pY}: ${AY} (not sent: a session's underwater twins note, no failure)`, LY)
        })): null !== ZY && (0, oY.v)(ZY) ? MQ((() => {
          console.warn(`${sY} coreError ${pY}: ${AY} (not sent: the session's render warnings of its kind went)`, LY)
        })) : Yb(BY) ? MQ((() => {
          console.warn(`${sY} coreError ${pY}: ${AY} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, LY)
        })) : UQ({
          kind: QY || "recovered" === yY ? "recovered" : lb(BY, VY),
          code: pY,
          site: nY,
          fatal: !1,
          message: AY,
          details: LY,
          instance: null !== (qY = null === ZY || void 0 === ZY ? void 0 : ZY.instance) && void 0 !== qY ? qY : bb(BY, VY)
        })
      }
    }

    function Yb(YY) {
      if (YY !== CY.F.AudioUnknownSound && YY !== CY.F.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: QY,
        lobbyName: bY
      } = (0, qY.e)();
      return null !== QY && (!!(0, lY.m)(QY) || YY === CY.F.AudioUnknownSound && (0, HY.f)(QY, bY))
    }

    function Qb(YY, QY) {
      if (YY !== CY.F.RenderDeviceLost) return;
      const bY = QY >>> CY.M.LINKS_IN_FLIGHT_SHIFT & CY.M.LINKS_IN_FLIGHT_MAX,
        lY = QY >>> CY.M.OLDEST_LINK_SHIFT & CY.M.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(bY),
        oldestLinkMs: String(lY * CY.M.OLDEST_LINK_UNIT_MS)
      }
    }

    function bb(YY, QY) {
      return YY === CY.F.RenderDeviceLost && 0 !== (QY & CY.M.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function lb(YY, QY) {
      return YY === CY.F.JobsHeapGaveUp ? "meshHeap" : (0, oY.k)(YY, QY) ? "linksReadAfterView" : (0, oY.i)(YY, QY) ? "linkCensus" : "coreError"
    }

    function Hb(YY) {
      return (0, EY.j)(YY instanceof UY.d ? YY.trap : YY, gY.z, gY._)
    }

    function vb(YY, QY, bY) {
      return Bb(YY, QY, bY, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function qb(YY, QY, bY) {
      return Bb(YY, QY, bY, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Bb(YY, QY, bY, lY, HY) {
      let {
        memoryDetails: vY = {},
        memoryStep: qY
      } = lY;
      const {
        code: BY,
        details: VY,
        message: yY
      } = (0, PY.N)(YY, QY), pY = [];
      Object.assign(VY, (0, NY.c)(YY.error)), null !== bY && (VY.trapKind = bY.kind, null !== bY.panic && (VY.panic = (0, EY.g)(bY.panic)), bY.refusedBytes > 0 && (VY.refusedAllocation = String(bY.refusedBytes)), pY.push((0, EY.m)(bY.kind, bY.refusedBytes))), void 0 !== qY && pY.push(`memory=${qY}`);
      const ZY = YY.error instanceof Vb;
      return UQ({
        kind: "crash",
        code: BY,
        site: YY.site,
        fatal: HY,
        message: [...pY, yY].join("; "),
        details: {
          ...VY,
          ...vY,
          ...void 0 === qY ? {} : {
            memoryStep: qY
          }
        },
        error: YY.error,
        screen: ZY ? pb("graphicsLost") : void 0
      })
    }
    class Vb extends Error {}

    function yb(YY, QY, bY) {
      return UQ({
        kind: "unsupported",
        code: QY,
        site: MY,
        fatal: !0,
        message: bY,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: YY,
          status: QY
        },
        screen: pb(YY)
      })
    }

    function pb(YY) {
      const QY = (0, vY.B)(DY.siteUsed),
        bY = (0, WY.u)(YY, QY),
        lY = "noContext" === YY || "graphicsLost" === YY ? (0, WY.n)(YY, QY) : null;
      return {
        text: bY,
        reload: "general:tryAgain" === bY.confirm,
        stillBlocked: lY
      }
    }

    function Zb(YY, QY, bY) {
      return UQ({
        kind: "recovered",
        code: "reprobed" === YY ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: MY,
        fatal: !1,
        message: bY,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: QY,
          step: YY
        }
      })
    }
    const fb = 9;

    function Cb(YY) {
      const QY = "recovered" === YY.outcome ? "recovered" : "gave_up",
        bY = "load" === YY.step ? `wasm_load_${QY}${YY.oom?"_oom":""}` : `no_context_${QY}`;
      return "recovered" === YY.outcome ? `${bY}_t${Math.min(YY.tries,fb)}` : "load" === YY.step ? `${bY}_${YY.stage}` : bY
    }

    function ob(YY) {
      const {
        step: QY,
        outcome: bY,
        tries: lY,
        detail: HY,
        details: vY = {}
      } = YY, qY = "load" === YY.step ? {
        stage: YY.stage,
        ...YY.oom ? {
          oom: "true"
        } : {}
      } : {};
      return UQ({
        kind: "recovered",
        code: Cb(YY),
        site: MY,
        fatal: !1,
        message: HY,
        details: {
          ...vY,
          step: QY,
          outcome: bY,
          tries: String(lY),
          ...qY
        }
      })
    }

    function Fb(YY) {
      return UQ({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: qQ,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: YY.join(",")
        }
      })
    }

    function xb(YY) {
      return UQ({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: MY,
        fatal: !1,
        message: YY
      })
    }
    const Kb = "reload=wasm";

    function eb(YY, QY, bY) {
      return UQ({
        kind: "unsupported",
        code: QY,
        site: MY,
        fatal: !1,
        message: [Kb, bY].join("; "),
        details: {
          cause: YY,
          status: QY,
          fallback: "wasmReload"
        }
      })
    }

    function Db() {
      const {
        code: YY,
        message: QY
      } = tY.c;
      return UQ({
        kind: "unstreamedLoad",
        code: YY,
        site: MY,
        fatal: !1,
        message: QY
      })
    }
    class Gb extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Ab(YY) {
      return YY instanceof hY.h ? 0 === YY.code ? "JOIN-matchmake" : `JOIN-${YY.code}` : YY instanceof hY.c ? 0 === YY.code ? `JOIN-${YY.stage}` : `JOIN-${YY.stage}-${YY.code}` : YY instanceof cY.c ? "JOIN-gameCode" : YY instanceof Gb ? "JOIN-turnstilePage" : YY instanceof hY.u ? "JOIN-trafficCheck" : YY instanceof LY.d ? "JOIN-timeout" : "JOIN-network"
    }

    function Lb(YY, QY) {
      const bY = (0, NY.j)(YY),
        lY = {
          wasmBuild: QY.wasm,
          clientVersion: QY.client
        },
        HY = YY instanceof Gb ? {
          text: (0, WY.q)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        vY = (0, wY.f)(YY),
        qY = "expected" !== vY;
      return UQ({
        kind: "join",
        code: Ab(YY),
        site: aY,
        fatal: !0,
        message: bY,
        details: lY,
        error: YY,
        screen: HY,
        toTransport: qY,
        instance: vY
      })
    }

    function mb(YY, QY, bY) {
      var lY;
      const HY = (0, wY.f)(YY),
        vY = {
          cause: (YY instanceof hY.c || YY instanceof hY.h) && null !== (lY = YY.serverText) && void 0 !== lY ? lY : "",
          sinceJoinStart: (0, AY.d)(bY.sinceJoinStartMs),
          game: bY.game,
          ...(0, AY.f)(),
          wasmBuild: QY.wasm,
          clientVersion: QY.client
        };
      return UQ({
        kind: "pageJoin",
        code: Ab(YY),
        site: aY,
        fatal: !1,
        message: (0, NY.j)(YY),
        details: vY,
        error: YY,
        toTransport: "unrecognised" === HY,
        instance: HY
      })
    }
    const Pb = {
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

    function rb(YY, QY) {
      let {
        unused: bY,
        answered: lY,
        kN: HY
      } = YY;
      const {
        code: vY,
        message: qY
      } = Pb[bY], BY = {
        unused: bY,
        answered: String(lY),
        kN: String(HY),
        wasmBuild: QY.wasm,
        clientVersion: QY.client
      };
      return UQ({
        kind: "seat",
        code: vY,
        site: aY,
        fatal: !1,
        message: qY,
        details: BY
      })
    }

    function jb(YY, QY, bY) {
      var lY;
      let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (lY = YY.name) && void 0 !== lY ? lY : String(YY.code);
      const vY = {
          closeCode: String(YY.code),
          recognised: String(null !== YY.name),
          closeReason: bY.closeReason,
          sinceJoined: (0, AY.d)(bY.sinceJoinedMs),
          game: bY.game,
          ...(0, AY.f)(),
          wasmBuild: QY.wasm,
          clientVersion: QY.client
        },
        qY = null === YY.name && !(0, AY.e)(YY.code);
      return UQ({
        kind: "disconnect",
        code: HY,
        site: XY,
        fatal: !1,
        message: "Left room",
        details: vY,
        toTransport: qY
      })
    }

    function cb(YY, QY) {
      const bY = {
        ...(0, xY.v)(YY),
        wasmBuild: QY.wasm,
        clientVersion: QY.client
      };
      return UQ({
        kind: "disconnect",
        code: `reconnect-${(0,xY.r)(YY)}`,
        site: aY,
        fatal: !1,
        message: "Reconnect failed",
        details: bY
      })
    }

    function hb(YY) {
      return YY.error instanceof zY.g ? `MODEL-${YY.error.status}` : YY.error instanceof iY.m ? "MODEL-ring" : "MODEL-network"
    }

    function wb(YY, QY) {
      const bY = hb(YY),
        lY = `model file ${YY.file} ${YY.startup?"(startup) ":""}could not load`,
        HY = {
          file: String(YY.file),
          url: YY.url,
          wasmBuild: QY.wasm,
          clientVersion: QY.client
        };
      return UQ({
        kind: YY.startup ? "model" : "modelLate",
        code: bY,
        site: TY,
        fatal: YY.startup,
        message: lY,
        details: HY,
        error: YY.error
      })
    }

    function db(YY, QY) {
      const bY = {
        wasmBuild: QY.wasm,
        clientVersion: QY.client
      };
      return UQ({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: RY,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: bY,
        error: YY
      })
    }

    function gb(YY, QY, bY) {
      const lY = {
        delayMs: String(QY),
        wasmBuild: bY.wasm,
        clientVersion: bY.client
      };
      YY instanceof zY.g && (lY.status = String(YY.status));
      return UQ({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: RY,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: lY,
        error: YY
      })
    }

    function zb(YY, QY) {
      const bY = {
        wasmBuild: QY.wasm,
        clientVersion: QY.client
      };
      return UQ({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: PY.H,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: bY,
        error: YY
      })
    }

    function ib(YY, QY) {
      const bY = {
        wasmBuild: QY.wasm,
        clientVersion: QY.client
      };
      return UQ({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: bQ,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: bY,
        error: YY
      })
    }

    function ub(YY, QY, bY, lY) {
      const HY = {
        wasmBuild: lY.wasm,
        clientVersion: lY.client
      };
      return UQ({
        kind: "texturePackKeptOut",
        code: (0, ZY.d)("wasm", YY, QY),
        site: lQ,
        fatal: !1,
        message: QY.detail,
        details: HY,
        error: bY
      })
    }

    function Ob(YY, QY) {
      const {
        frames: bY,
        acks: lY,
        mask: HY,
        outcome: vY
      } = YY, qY = {
        frames: String(bY),
        acks: String(lY),
        mask: String(HY),
        outcome: null !== vY && void 0 !== vY ? vY : "resynced",
        wasmBuild: QY.wasm,
        clientVersion: QY.client
      };
      return UQ({
        kind: "recovered",
        code: "rejoined" === vY ? "CORE-eventOverflowRejoin" : "failed" === vY ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: YQ,
        fatal: !1,
        message: `the event buffer refused records in ${bY} frames`,
        details: qY
      })
    }

    function Wb(YY, QY, bY) {
      return UQ({
        kind: "recovered",
        code: "CORE-workerLost",
        site: YY,
        fatal: !1,
        message: `a ${YY} worker was lost`,
        details: {
          reason: QY,
          wasmBuild: bY.wasm,
          clientVersion: bY.client
        }
      })
    }

    function tb(YY, QY, bY, lY) {
      const HY = {
          reason: YY,
          pageBuild: lY.build,
          pageAgeMin: String(Math.floor(lY.ageMs / 6e4)),
          wasmBuild: bY.wasm,
          clientVersion: bY.client
        },
        vY = QY ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return UQ({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: PY.H,
        fatal: !1,
        message: vY,
        details: HY
      })
    }

    function Eb(YY, QY, bY) {
      const lY = {
        wasmBuild: bY.wasm,
        clientVersion: bY.client
      };
      return UQ({
        kind: "recovered",
        code: YY,
        site: PY.x,
        fatal: !1,
        message: QY,
        details: lY
      })
    }

    function Ub(YY, QY) {
      const bY = {
        lastReason: YY,
        wasmBuild: QY.wasm,
        clientVersion: QY.client
      };
      return UQ({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: PY.H,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: bY
      })
    }

    function Nb(YY, QY, bY) {
      return UQ({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: PY.u,
        fatal: !1,
        message: `${(0,dY.p)(YY)}: the session shed load`,
        details: {
          cause: YY,
          ...QY,
          wasmBuild: bY.wasm,
          clientVersion: bY.client
        }
      })
    }

    function Ib(YY, QY, bY, lY) {
      var HY, vY;
      return {
        game: YY,
        cause: QY,
        census: null === bY ? "none" : JSON.stringify(bY),
        gpu: null !== (HY = null === (vY = (0, GY.A)()) || void 0 === vY ? void 0 : vY.renderer) && void 0 !== HY ? HY : "",
        browser: (0, oY.s)(),
        wasmBuild: lY.wasm,
        clientVersion: lY.client
      }
    }

    function sb(YY, QY, bY, lY) {
      const HY = (0, oY.u)(),
        vY = {
          ...Ib(YY, QY, bY, lY),
          renderWarned: String(HY)
        },
        qY = `first view drew no whole terrain in ${uY.c/1e3} s, ${QY}${HY?", render warned":""}`;
      return UQ({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: HQ,
        fatal: !1,
        message: qY,
        details: vY
      })
    }

    function nb(YY, QY, bY, lY, HY) {
      const vY = {
          ...Ib(YY, bY.cause, lY, HY),
          waitedMs: String(Math.round(QY.waitedMs)),
          visibleMs: String(Math.round(QY.visibleMs)),
          drawnMs: String(Math.round(QY.drawnMs)),
          frames: String(QY.frames),
          renderPending: String(bY.renderPending),
          viewWait: null === bY.wait ? "none" : bY.wait.slice(0, 6).join(",")
        },
        qY = (0, rY.m)(QY, bY);
      return UQ({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: HQ,
        fatal: !1,
        message: qY,
        details: vY
      })
    }

    function Mb(YY, QY, bY, lY) {
      var HY, vY;
      const qY = {
          game: YY,
          step: QY.step,
          end: QY.end,
          matchmaking: String(bY.matchmaking),
          pack: String(bY.pack),
          videoAd: bY.videoAd,
          stepVisibleMs: String(Math.round(QY.stepVisibleMs)),
          visibleMs: String(Math.round(QY.visibleMs)),
          stepWaitedMs: String(Math.round(QY.stepWaitedMs)),
          waitedMs: String(Math.round(QY.waitedMs)),
          hides: String(QY.hides),
          seenMs: String(Math.round(QY.seenMs)),
          rafs: String(QY.rafs),
          timers: String(QY.timers),
          timerGapMs: String(Math.round(QY.timerGapMs)),
          gpu: null !== (HY = null === (vY = (0, GY.A)()) || void 0 === vY ? void 0 : vY.renderer) && void 0 !== HY ? HY : "",
          browser: (0, oY.s)(),
          wasmBuild: lY.wasm,
          clientVersion: lY.client
        },
        BY = (0, jY.d)(QY, bY);
      return UQ({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: HQ,
        fatal: !1,
        message: BY,
        details: qY
      })
    }

    function ab(YY, QY, bY, lY, HY) {
      const vY = (0, KY.h)(),
        qY = (0, KY.e)(YY, QY, bY, lY, vY),
        BY = {
          gpuModel: vY,
          wasmBuild: HY.wasm,
          clientVersion: HY.client
        };
      return UQ({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: vQ,
        fatal: !1,
        message: qY,
        details: BY
      })
    }
    const Xb = "pixel_n_change";

    function Tb(YY, QY, bY, lY) {
      const HY = "CORE-pixelNChange";
      (0, BY.logClientMeasurement)(Xb, lY, {
        ...bY,
        code: HY,
        message: QY
      });
      const vY = {
        ...bY,
        ...Object.fromEntries(Object.entries(lY).map((YY => {
          let [QY, bY] = YY;
          return [QY, String(bY)]
        })))
      };
      return UQ({
        kind: "pixelNChange",
        code: HY,
        site: VQ,
        fatal: !1,
        message: QY,
        details: vY,
        instance: YY,
        toTransport: !1
      })
    }

    function Rb(YY, QY, bY) {
      return UQ({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: YY,
        fatal: !1,
        message: `a ${YY} worker did not start`,
        details: {
          waitedMs: String(Math.round(QY)),
          wasmBuild: bY.wasm,
          clientVersion: bY.client
        }
      })
    }

    function Sb(YY, QY, bY) {
      return UQ({
        kind: "recovered",
        code: "CORE-replayFault",
        site: YY,
        fatal: !1,
        message: `the replay's ${YY} failed`,
        details: {
          wasmBuild: bY.wasm,
          clientVersion: bY.client
        },
        error: QY
      })
    }

    function Jb(YY, QY) {
      const bY = {
          wasmBuild: QY.wasm,
          clientVersion: QY.client
        },
        lY = YY instanceof Error ? YY.message : String(YY);
      return UQ({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: BQ,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: bY,
        instance: lY,
        error: YY
      })
    }
    const kb = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Yl(YY) {
      if (0 === YY) return "none";
      const QY = [60, 600, 3600].find((QY => YY < QY));
      return void 0 === QY ? "ge3600" : `lt${QY}`
    }

    function Ql(YY, QY) {
      return null === YY ? "unbound" : (0, eY.g)(QY - YY)
    }

    function bl(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (YY & CY.M.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (YY & CY.M.LINKS_RUNNING) ? "links running" : "", `frames ${(0,FY.b)(Yl(YY&CY.M.FRAMES))}`, `up ${(0,FY.b)(Ql(QY,bY))}`].filter(Boolean).join(", ")
    }

    function ll(YY, QY, bY) {
      const lY = "lost" === QY && void 0 !== bY ? ` (${bY})` : "";
      return `the ${YY} ${kb[QY]}${lY}`
    }
    const Hl = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function vl(YY, QY, bY, lY) {
      var HY;
      let {
        restoreLost: vY = !1,
        adapterRemembered: qY = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, BY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const VY = null === bY || void 0 === bY ? void 0 : bY.message,
        yY = "pipeline_failed" === QY ? QY : bY instanceof mY.e ? "timeout" : (0, eY.m)("frames_refused" === QY, "string" === typeof VY ? VY : ""),
        pY = null === lY.boundAtMs ? "unbound" : `up${(0,eY.e)(BY-lY.boundAtMs)}`,
        ZY = null === lY.adapter ? "no adapter" : (0, eY.k)(lY.adapter),
        fY = `${!0===lY.indirectHangs?" ih":""}${!0===lY.restoresSkipped?" nr":""}${vY?" rl":""}${qY?" ar":""}`,
        CY = `${yY} ${(0,mY.g)()?"hidden":"visible"} ${pY}${fY} ${ZY}`;
      if ("webgpu" !== YY || "lost" !== QY && "frames_refused" !== QY) return {
        detail: CY,
        count: void 0
      };
      return {
        detail: CY,
        count: {
          errorKind: "render_lost",
          error: new Error(CY),
          code: (0, eY.r)(yY, null !== (HY = lY.boundAtMs) && void 0 !== HY ? HY : BY, BY).code,
          fields: {
            renderBackend: IY.c.webgpu
          }
        }
      }
    }

    function ql(YY, QY, bY) {
      const {
        count: lY
      } = vl("webgpu", YY, QY, bY);
      void 0 !== lY && sQ(lY)
    }
    const Bl = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Vl(YY) {
      var QY;
      return null !== (QY = YY instanceof Error ? YY.reason : void 0) && void 0 !== QY ? QY : ""
    }

    function yl(YY, QY, lY) {
      var HY, vY, qY, BY, VY;
      let {
        from: pY,
        cause: ZY = "lost",
        restoreLost: fY = !1,
        adapterRemembered: CY = !1,
        error: xY,
        context: KY = Hl,
        session: GY = Bl
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, AY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: LY,
        count: mY
      } = vl(YY, ZY, xY, KY, {
        restoreLost: fY,
        adapterRemembered: CY
      }, AY), PY = {
        reloadFrom: null !== pY && void 0 !== pY ? pY : "",
        losses: String(QY),
        cause: ZY,
        detail: LY,
        vendor: null !== (HY = null === (vY = KY.adapter) || void 0 === vY ? void 0 : vY.vendor) && void 0 !== HY ? HY : "",
        architecture: null !== (qY = null === (BY = KY.adapter) || void 0 === BY ? void 0 : BY.architecture) && void 0 !== qY ? qY : "",
        indirectHangs: String(KY.indirectHangs),
        restoresSkipped: String(KY.restoresSkipped),
        restoreLost: String(fY),
        adapterRemembered: String(CY),
        lossReason: Vl(xY),
        samples: String(GY.samples),
        sunShadows: String(GY.sunShadows),
        renderDistance: String(GY.renderDistance),
        gpuFamily: null !== (VY = (0, yY.g)()) && void 0 !== VY ? VY : "",
        browser: (0, oY.s)(),
        siteUsed: DY.siteUsed,
        wasmBuild: lY.wasm,
        clientVersion: lY.client
      }, rY = "webgpu" !== YY && void 0 !== pY ? function(YY, QY, bY, lY) {
        return `: ${YY}, ${QY?"restore lost":"not restored"}, up ${(0,FY.b)(Ql(bY,lY))}`
      }(pY, fY, KY.boundAtMs, AY) : "", jY = `${ll(YY,ZY)}${rY}`, cY = UQ({
        kind: "recovered",
        code: "CORE-renderLost",
        site: JY,
        fatal: !1,
        message: jY,
        details: PY,
        error: xY,
        countAs: mY
      });
      return aQ("ga", (async () => {
        const {
          logError: QY
        } = await Promise.resolve().then((() => bY(5628))), lY = `${eY.c["webgpu"===YY?"WebGPU":"WebGL2"]}\n Error: ${LY}`;
        QY("warning", lY), QY("error", lY)
      })), cY
    }

    function pl(YY, QY) {
      var bY, lY;
      const HY = null === YY.name ? "TEXTURE-sources" : null === YY.url ? "TEXTURE-nourl" : YY.error instanceof OY.b ? `TEXTURE-${YY.error.status}` : "TEXTURE-network",
        vY = null === YY.name ? "terrain textures could not load" : `terrain texture ${YY.name} could not load`,
        qY = {
          texture: null !== (bY = YY.name) && void 0 !== bY ? bY : "",
          url: null !== (lY = YY.url) && void 0 !== lY ? lY : "",
          wasmBuild: QY.wasm,
          clientVersion: QY.client
        };
      return UQ({
        kind: "terrainTexture",
        code: HY,
        site: PY.G,
        fatal: !1,
        message: vY,
        details: qY,
        error: YY.error
      })
    }
    const Zl = {
      previewAnimations: {
        site: kY,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: QQ,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function fl(YY, QY, bY, lY) {
      const {
        site: HY,
        prefix: vY,
        name: qY
      } = Zl[YY], {
        stage: BY,
        error: VY
      } = bY;
      return UQ({
        kind: YY,
        code: "decode" === BY ? null === VY ? `${vY}-decode` : `${vY}-trap` : VY instanceof zY.g ? `${vY}-${VY.status}` : `${vY}-network`,
        site: HY,
        fatal: !1,
        message: "decode" === BY ? `${qY} did not decode` : `${qY} could not load`,
        details: {
          url: QY,
          wasmBuild: lY.wasm,
          clientVersion: lY.client
        },
        error: VY
      })
    }
    const Cl = "staleBuild";

    function ol(YY, QY, bY) {
      const lY = {
          failedSite: YY.site,
          url: YY.url,
          from: YY.from,
          sameBuild: String(YY.from === QY),
          reloadMs: String(Math.max(0, Date.now() - YY.at)),
          wasmBuild: bY.wasm,
          clientVersion: bY.client
        },
        HY = `reloaded into a newer build after ${YY.site} failed to load: ${YY.error}`;
      return UQ({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Cl,
        fatal: !1,
        message: HY,
        details: lY
      })
    }
  },
  41185: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      d: () => vY,
      g: () => qY
    });
    var lY = bY(40804);
    const HY = {
      horizontal: 2,
      vertical: 2
    };

    function vY(YY) {
      return YY()
    }

    function qY(YY, QY) {
      return null === QY ? YY : {
        horizontal: Math.min(YY.horizontal, QY.horizontal),
        vertical: Math.min(YY.vertical, QY.vertical)
      }
    }
    class BY {
      constructor(YY, QY, bY, lY) {
        let vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = YY, this.signals = QY, this.clock = bY, this.onCeiling = lY, this.log = vY, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = YY => this.pacing() || this.held ? new Promise(((QY, bY) => {
          this.queue.push((() => {
            let lY;
            try {
              lY = YY()
            } catch (HY) {
              lY = Promise.reject(HY)
            }
            return lY.then(QY, bY)
          })), this.pump()
        })) : YY(), this.ceiling = YY ? {
          ...HY
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const YY = this.reachableTarget();
        this.setCeiling(null !== YY && VY(HY, YY) ? null : {
          ...HY
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (YY ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(YY) {
        this.target = {
          ...YY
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
          generation: YY
        } = this;
        return QY => YY !== this.generation ? new Promise((() => {})) : this.pace(QY)
      }
      check() {
        if (null === this.joinedAt) return;
        const YY = this.clock.now(),
          QY = YY - this.joinedAt,
          bY = QY >= 36e4,
          lY = bY ? !this.gcHigh() : this.calm();
        QY >= 3e4 && this.signals.markBaseline(), YY - this.lastLogAt >= 3e4 && (this.lastLogAt = YY, this.logState(QY)), !this.loadsReleased && QY >= 18e4 && lY && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(QY/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: HY
        } = this, vY = this.reachableTarget(), qY = this.signals.sheds() > this.shedsAtJoin;
        if (qY && null !== HY && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(QY/1e3)} s after the join`)), null !== HY && null !== vY && !qY && lY && QY >= 9e4 && YY - this.lastStepAt >= 3e4) {
          var BY;
          const lY = function(YY, QY) {
            return YY.horizontal < QY.horizontal ? {
              horizontal: YY.horizontal + 1,
              vertical: YY.vertical
            } : YY.vertical < QY.vertical ? {
              horizontal: YY.horizontal,
              vertical: YY.vertical + 1
            } : null
          }(HY, vY);
          null === lY ? (this.lastStepAt = YY, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(QY/1e3)} s after the join`)) : (bY || (null !== (BY = this.signals.headroomBytes()) && void 0 !== BY ? BY : 1) > 0) && (this.lastStepAt = YY, this.rings++, this.setCeiling(VY(lY, vY) ? null : lY), this.log(`ring ${this.rings} up: render distance [${lY.horizontal}, ${lY.vertical}] of [${vY.horizontal}, ${vY.vertical}], ${Math.round(QY/1e3)} s after the join${bY?" (backstop)":""}`))
        }
        var yY;
        if (this.loadsReleased && (null === this.ceiling || qY)) return this.log(`done ${Math.round(QY/1e3)} s after the join: rings ${this.rings}`), null === (yY = this.stopCheck) || void 0 === yY || yY.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var YY;
        null === (YY = this.stopCheck) || void 0 === YY || YY.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(YY) {
        const QY = this.signals.gc(),
          bY = this.signals.headroomBytes(),
          HY = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(YY/1e3)} s: rings ${this.rings}, ceiling ${HY}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===QY?"-":QY.full30s}${!0===(null===QY||void 0===QY?void 0:QY.high)?" high":""}, headroom ` + (null === bY ? "-" : `${Math.round(bY/lY.e)} MiB`))
      }
      snapshot() {
        var YY, QY;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (YY = null === (QY = this.ceiling) || void 0 === QY ? void 0 : QY.horizontal) && void 0 !== YY ? YY : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const YY = this.signals.gc();
        return null === YY || YY.full30s <= 1 && !YY.high
      }
      gcHigh() {
        var YY;
        return !0 === (null === (YY = this.signals.gc()) || void 0 === YY ? void 0 : YY.high)
      }
      setCeiling(YY) {
        this.ceiling = YY, this.onCeiling(null === YY ? null : {
          ...YY
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var YY, QY, bY;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (YY = this.stopCheck) || void 0 === YY || YY.call(this), this.stopCheck = null, null !== this.ceiling && (QY = this.ceiling, bY = HY, QY.horizontal === bY.horizontal && QY.vertical === bY.vertical) || this.setCeiling({
          ...HY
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
        const YY = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!YY || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const YY = this.clock.now();
            if (this.pressureSince ??= YY, YY - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const YY = this.queue.shift();
          if (void 0 === YY) return;
          this.start(YY)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var YY;
        null === (YY = this.stopPump) || void 0 === YY || YY.call(this), this.stopPump = null
      }
      start(YY) {
        this.running++;
        const {
          generation: QY
        } = this;
        let bY = !1,
          lY = null;
        const HY = () => {
          var YY;
          bY || (bY = !0, null === (YY = lY) || void 0 === YY || YY(), QY === this.generation && (this.running--, this.pump()))
        };
        lY = this.clock.after(1e4, HY), YY().finally(HY)
      }
    }

    function VY(YY, QY) {
      return QY.horizontal <= YY.horizontal && QY.vertical <= YY.vertical
    }
  },
  41126: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      c: () => HY,
      d: () => qY,
      e: () => VY
    });
    var lY = bY(7463);
    const HY = 3e4,
      vY = 900;

    function qY(YY, QY) {
      const bY = null === YY ? 0 : QY - YY;
      return bY <= vY ? bY : 0
    }
    class BY {
      constructor(YY) {
        this.HZ = YY, this.waitedMs = 0, this.lastMs = null
      }
      frame(YY, QY) {
        return !!QY || (this.waitedMs += qY(this.lastMs, YY), this.lastMs = YY, !(this.waitedMs < HY) && (this.HZ(), !0))
      }
    }

    function VY(YY, QY) {
      return 0 === (YY & lY.Y.ChunkRequested) ? "no_chunk_request" : 0 === (YY & lY.Y.ChunkStored) ? "chunk_not_stored" : 0 === (YY & lY.Y.MeshLanded) ? "not_meshed" : null === QY ? "no_frame_drawn" : 0 === QY.terrainParts ? "no_terrain_parts" : QY.terrainCompiling > 0 ? "terrain_compiling" : QY.terrainOpaque + QY.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41118: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      f: () => qY,
      i: () => ZY,
      m: () => pY,
      n: () => yY
    });
    var lY = bY(898),
      HY = bY(41126);
    const vY = ["view", "startup", "skipped"];

    function qY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
      return 0 === YY.clientWidth || 0 === YY.clientHeight || 0 === QY.width || 0 === QY.height
    }

    function BY(YY) {
      if (null === YY) return "none";
      const [QY, bY, lY, HY] = YY, vY = [
        ["link", QY],
        ["terrain", bY],
        ["held", lY],
        ["other", HY]
      ];
      let qY = "none",
        BY = 0;
      for (const [VY, yY] of vY) yY > BY && (qY = VY, BY = yY);
      return qY
    }
    class VY {
      constructor(YY) {
        this.gap = YY, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(YY, QY) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = YY, QY || this.pageShown(YY))
      }
      pageShown(YY) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = YY, this.gap.restart(YY))
      }
      animationFrame(YY, QY, bY) {
        !this.open || null === this.visibleFromMs || YY <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === QY ? this.gap.paced() : "skipped" === QY ? this.undrawn.skipped++ : "none" === QY && this.undrawn[bY ? "startup" : "view"]++)
      }
      frame(YY) {
        this.open && (this.drawnMs += (0, HY.d)(this.lastFrameMs, YY), this.lastFrameMs = YY, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(YY, QY) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === YY) return this.gap.stop(), null;
        const bY = null === this.visibleFromMs ? null : this.gap.words(!1, QY);
        return this.gap.stop(), {
          end: YY,
          waitedMs: Math.max(QY - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(QY - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: bY
        }
      }
    }

    function yY(YY) {
      return YY < 5e3 ? "brief" : YY < 15e3 ? "short" : YY < 6e4 ? "long" : "very_long"
    }

    function pY(YY, QY) {
      var bY, lY;
      const HY = [...null === YY.page ? [] : YY.page.split(" "), ...vY.filter((QY => YY.undrawn[QY] > 0)).map((YY => `undrawn:${YY}`)), ...QY.canvasEmpty ? ["canvas:empty"] : []];
      return ZY([
        ["", `first view unshown, ${QY.cause}, ended ${YY.end}`],
        [", ", 0 === YY.visibleMs ? "visible none" : `visible ${yY(YY.visibleMs)}`],
        [", ", 0 === YY.frames ? "no frames" : `drew ${yY(YY.drawnMs)}`], ...HY.map(((YY, QY) => [0 === QY ? ", " : " ", YY])), [", ", `waited ${yY(YY.waitedMs)}`],
        [", ", QY.bound ? "bound" : "unbound"], ...QY.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", QY.startupLoaded ? "startup in" : "startup out"],
        [", ", QY.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${BY(QY.wait)}${(null!==(bY=null===(lY=QY.wait)||void 0===lY?void 0:lY[4])&&void 0!==bY?bY:0)>0?" gapped":""}`]
      ])
    }

    function ZY(YY) {
      let QY = "";
      for (const [bY, HY] of YY) {
        const YY = QY + bY + HY;
        if (YY.length > lY.db) break;
        QY = YY
      }
      return QY
    }
  },
  41137: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY,
      e: () => KY,
      i: () => FY,
      j: () => xY,
      n: () => fY,
      o: () => CY,
      q: () => pY,
      s: () => ZY,
      t: () => oY
    });
    class lY extends Error {
      constructor(YY) {
        super(`the join's code did not load: ${YY instanceof Error?YY.message:String(YY)}`, {
          cause: YY
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === YY || void 0 === YY ? void 0 : YY.request
      }
    }
    let HY = null,
      vY = null,
      qY = null;
    const BY = [];
    let VY = null;

    function yY(YY, QY) {
      try {
        YY(QY)
      } catch (bY) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", bY)
      }
    }

    function pY() {
      return VY
    }

    function ZY(YY) {
      null === VY ? BY.push(YY) : yY(YY, VY)
    }

    function fY(YY) {
      return HY ??= Promise.all([bY.e(132), bY.e(97), bY.e(199), bY.e(104), bY.e(241), bY.e(273), bY.e(130), bY.e(292), bY.e(125), bY.e(329), bY.e(270), bY.e(330), bY.e(118), bY.e(107), bY.e(56), bY.e(122), bY.e(208), bY.e(311), bY.e(154), bY.e(331), bY.e(79)]).then((() => bY(45533))).then((QY => {
        QY.loadAudio(YY), VY = QY;
        for (const YY of BY.splice(0)) yY(YY, QY);
        return QY
      })).catch((YY => {
        throw HY = null, YY
      })), HY
    }
    async function CY(YY, QY) {
      try {
        const bY = await fY(YY);
        await bY.loadClientGame(QY)
      } catch (bY) {
        throw new lY(bY)
      }
    }

    function oY(YY, QY) {
      vY = {
        running: YY,
        shell: QY
      }
    }

    function FY() {
      return qY
    }
    async function xY(YY) {
      const QY = vY;
      if ((null === QY || void 0 === QY ? void 0 : QY.running) !== YY) throw new Error("the core's session has ended");
      const bY = await fY(QY.shell.audio).catch((YY => {
        throw new lY(YY)
      }));
      if (null !== qY) return qY;
      if (vY !== QY || YY.isStopped) throw new Error("the core stopped while the game code loaded");
      if (qY = bY.startGameHost(YY, QY.shell), null === qY) throw new Error("the core's shared tables didn't read, so the game can't start");
      return qY
    }

    function KY() {
      null !== qY && (null !== VY ? VY.endGameHost(qY) : qY.closeGame()), qY = null, vY = null
    }
  },
  41146: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY,
      d: () => vY,
      e: () => qY,
      g: () => HY,
      h: () => CY,
      l: () => pY,
      n: () => VY,
      q: () => fY,
      u: () => ZY,
      w: () => BY
    });
    var lY = bY(2408);
    const HY = new Uint8Array([12]),
      vY = 2e3,
      qY = 257;

    function BY(YY) {
      const QY = new Uint8Array(4);
      return new DataView(QY.buffer).setUint32(0, YY, !0), QY
    }
    class VY extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class yY extends Error {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(YY), this.stage = QY, this.code = bY, this.serverText = lY, this.socketOpened = HY, this.name = "JoinError"
      }
    }
    class pY extends Error {
      constructor(YY) {
        super(YY), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class ZY extends Error {
      constructor(YY) {
        super((0, lY.h)(YY), {
          cause: YY
        }), this.name = "TrafficCheckError"
      }
    }
    class fY extends Error {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(YY, {
          cause: bY
        }), this.networkLost = QY, this.httpStatus = lY, this.name = "SeatRequestError"
      }
    }
    class CY extends Error {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(YY), this.code = QY, this.serverText = bY, this.name = "MatchmakeError"
      }
    }
  },
  41151: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => xY,
      i: () => KY,
      f: () => FY
    });
    var lY = bY(4723),
      HY = bY(3291),
      vY = bY(12170),
      qY = bY(9267),
      BY = bY(41156);
    const VY = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      yY = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function pY(YY, QY) {
      if (YY instanceof qY.d) return {
        at: VY[QY],
        code: 0
      };
      const bY = (0, vY.j)(YY),
        lY = "number" === typeof bY ? bY : 0;
      return null !== (0, BY.i)(lY).name ? {
        at: "refused",
        code: lY
      } : {
        at: yY[QY],
        code: lY
      }
    }
    var ZY = bY(41146),
      fY = bY(41164);
    const CY = "seat reservation expired.",
      oY = "early_leave";

    function FY(YY) {
      if (YY instanceof qY.d) return "expected";
      if (YY instanceof ZY.q) return YY.networkLost ? "expected" : "unrecognised";
      if (YY instanceof ZY.c) {
        if ("closed" === YY.stage && (0 === YY.code || (0, HY.e)(YY.code))) return "expected";
        if ("roomError" === YY.stage && (YY.serverText === CY || YY.serverText === oY)) return "expected"
      }
      return YY instanceof ZY.c || YY instanceof ZY.h ? null === (0, BY.i)(YY.code).name ? "unrecognised" : "known" : (0, lY.g)(YY) ? "expected" : YY instanceof ZY.u || YY instanceof fY.c ? "known" : "unrecognised"
    }

    function xY(YY) {
      return YY instanceof qY.d ? "timedOut" : "expected" !== FY(YY) || (0, lY.g)(YY) || YY instanceof ZY.c && 1001 === YY.code ? void 0 : "failed"
    }

    function KY(YY) {
      return YY instanceof ZY.c && "attach" !== YY.stage ? pY(YY, "closed" !== YY.stage || YY.socketOpened ? "socket" : "socket_unopened") : YY instanceof ZY.q ? {
        at: "seat_lost",
        code: YY.httpStatus
      } : YY instanceof ZY.h || YY instanceof qY.d ? pY(YY, YY instanceof qY.d ? YY.leg : "seat") : void 0
    }
  },
  41172: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => pY,
      d: () => fY,
      e: () => ZY
    });
    var lY = bY(29);
    const HY = "wasmJoinWarm",
      vY = 8,
      qY = 64;

    function BY(YY) {
      return "number" === typeof YY && Number.isInteger(YY) && YY >= 0 && YY <= 4294967295
    }

    function VY(YY) {
      if ("object" !== typeof YY || null === YY) return !1;
      const {
        game: QY,
        codes: bY
      } = YY;
      return "string" === typeof QY && "" !== QY && Array.isArray(bY) && bY.every(BY)
    }

    function yY(YY) {
      const QY = YY.getItem(HY);
      return Array.isArray(QY) ? QY.filter(VY).slice(0, vY) : []
    }

    function pY(YY) {
      var QY;
      const bY = yY(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lY.k),
        HY = null === YY ? bY[0] : bY.find((QY => QY.game === YY));
      return Uint32Array.from(null !== (QY = null === HY || void 0 === HY ? void 0 : HY.codes.slice(0, qY)) && void 0 !== QY ? QY : [])
    }

    function ZY() {
      var YY, QY;
      return null !== (YY = null === (QY = yY(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lY.k)[0]) || void 0 === QY ? void 0 : QY.game) && void 0 !== YY ? YY : null
    }

    function fY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lY.k;
      const VY = Array.from(QY).filter(BY).slice(0, qY);
      if ("" === YY || 0 === VY.length) return;
      const pY = yY(bY).filter((QY => QY.game !== YY));
      bY.setItem(HY, [{
        game: YY,
        codes: VY
      }, ...pY].slice(0, vY))
    }
  },
  41183: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY,
      h: () => pY,
      i: () => oY,
      m: () => fY
    });
    var lY = bY(3230),
      HY = bY(7455),
      vY = bY(41185),
      qY = bY(41190),
      BY = bY(41197),
      VY = bY(40810);
    const yY = 395,
      pY = 2147483648,
      ZY = new Uint8Array(0);
    class fY extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class CY extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class oY {
      constructor(YY, QY, bY) {
        var lY, HY, BY, VY, yY;
        let pY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = YY, this.onFailure = bY, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.kp = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const ZY = null !== (lY = pY.pace) && void 0 !== lY ? lY : vY.d,
          fY = null !== (HY = pY.fetchFile) && void 0 !== HY ? HY : YY => (0, qY.h)(YY);
        this.fetchFile = YY => ZY((() => fY(YY))), this.build = (YY, bY) => ZY((() => QY(YY, bY))), this.onWritten = null !== (BY = pY.onWritten) && void 0 !== BY ? BY : null, this.onTaken = null !== (VY = pY.onTaken) && void 0 !== VY ? VY : null, this.onPackFileFailed = null !== (yY = pY.onPackFileFailed) && void 0 !== yY ? yY : null, this.startupLeft = new Set(YY.startup);
        for (const vY of YY.startup) this.request(vY)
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
      drawnUrl(YY) {
        return this.drawn.get(YY)
      }
      request(YY) {
        const QY = this.pending.get(YY);
        if (!0 === (null === QY || void 0 === QY ? void 0 : QY.ask)) return;
        const bY = this.CZ(YY, !0);
        bY.recheck = void 0 !== QY;
        const lY = this.drawn.get(YY);
        if (void 0 !== lY) return bY.held = !0, bY.recheck = !0, void this.fetch(YY, bY, lY);
        this.fetchWanted(YY, bY)
      }
      async refresh() {
        const YY = ++this.refreshes,
          QY = new Set;
        for (const vY of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const YY of vY) 0 === (YY & qY.g) && QY.add(YY);
        const bY = [...QY];
        let lY;
        try {
          lY = await Promise.all(bY.map((YY => this.wanted(YY))))
        } catch {
          return null
        }
        if (YY !== this.refreshes) return null;
        const HY = {
          resent: 0,
          refetched: 0,
          delivered: bY.filter((YY => this.drawn.has(YY))).length
        };
        return bY.forEach(((YY, QY) => {
          const {
            url: bY,
            inPlaceOf: vY
          } = lY[QY], qY = this.pending.get(YY);
          if (void 0 !== qY) {
            if (qY.held || void 0 === qY.url) return void(qY.recheck = !0);
            if (qY.url === bY) return;
            HY.refetched++;
            const QY = this.CZ(YY, qY.ask);
            return QY.recheck = qY.recheck, void this.fetch(YY, QY, bY, vY)
          }
          const BY = this.written.get(YY);
          void 0 === BY ? this.drawn.get(YY) !== (null !== bY && void 0 !== bY ? bY : void 0) && (HY.resent++, this.fetch(YY, this.CZ(YY, !1), bY, vY)) : BY.url !== (null !== bY && void 0 !== bY ? bY : "") && (BY.attempt.recheck = !0)
        })), HY
      }
      taken(YY, QY) {
        const bY = new Set,
          lY = new Set;
        for (const HY of Array.from(QY)) 0 === (HY & pY) ? bY.add(HY) : lY.add((HY & ~pY) >>> 0);
        for (const [HY, vY] of this.written) vY.seq > YY || (this.written.delete(HY), bY.has(vY.seq) ? this.refusedFile(HY, vY) : this.takenFile(HY, vY, !vY.empty && !lY.has(vY.seq)))
      }
      takenFile(YY, QY, bY) {
        const {
          attempt: lY
        } = QY;
        if (bY) {
          var HY;
          this.drawn.set(YY, QY.url), this.undrawn.delete(YY), void 0 !== lY.inPlaceOf ? this.refusedPack.set(YY, lY.inPlaceOf) : lY.held || this.refusedPack.delete(YY), null === (HY = this.onTaken) || void 0 === HY || HY.call(this, YY, !0);
          const bY = this.pending.get(YY);
          if (!0 === (null === bY || void 0 === bY ? void 0 : bY.held) && bY.url !== QY.url) {
            const bY = this.CZ(YY, !0);
            bY.held = !0, bY.recheck = !0, this.fetch(YY, bY, QY.url)
          }
        } else {
          var vY;
          this.drawn.has(YY) || this.undrawn.add(YY), null === (vY = this.onTaken) || void 0 === vY || vY.call(this, YY, !1)
        }
        lY.recheck && this.resendIfChanged(YY)
      }
      refusedFile(YY, QY) {
        var bY, lY;
        if (null === (bY = this.onTaken) || void 0 === bY || bY.call(this, YY, !1), this.refusedPack.set(YY, QY.url), this.pending.has(YY)) return void(null === (lY = this.onPackFileFailed) || void 0 === lY || lY.call(this, YY, FY(QY.url)));
        const HY = this.CZ(YY, QY.attempt.ask);
        HY.recheck = QY.attempt.recheck, this.afterRefusal(YY, HY, QY.url)
      }
      async afterRefusal(YY, QY, bY) {
        var lY;
        let HY;
        try {
          HY = await this.wanted(YY)
        } catch (vY) {
          return void(this.pending.get(YY) === QY && this.giveUp(YY, QY, bY, vY))
        }
        this.pending.get(YY) === QY && (HY.inPlaceOf !== bY ? QY.ask || (null !== (lY = HY.url) && void 0 !== lY ? lY : void 0) !== this.drawn.get(YY) ? this.fetch(YY, QY, HY.url, HY.inPlaceOf) : this.pending.delete(YY) : this.fallBack(YY, QY, bY, FY(bY)))
      }
      CZ(YY, QY) {
        const bY = {
          url: void 0,
          ask: QY,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(YY, bY);
        for (let lY = this.ready.length - 1; lY >= 0; lY--) this.ready[lY].file === YY && this.ready.splice(lY, 1);
        return bY
      }
      async wanted(YY) {
        const QY = await this.files.url(YY);
        return null !== QY && this.refusedPack.get(YY) === QY ? {
          url: await this.files.shippedUrl(YY),
          inPlaceOf: QY
        } : {
          url: QY,
          inPlaceOf: void 0
        }
      }
      fetchWanted(YY, QY) {
        const bY = this.files.url(YY);
        bY instanceof Promise ? bY.then((bY => {
          this.fetchFound(YY, QY, bY)
        }), (bY => {
          this.pending.get(YY) === QY && this.giveUp(YY, QY, "", bY)
        })) : this.fetchFound(YY, QY, bY)
      }
      fetchFound(YY, QY, bY) {
        null !== bY && this.refusedPack.get(YY) === bY ? Promise.resolve(this.files.shippedUrl(YY)).then((lY => {
          this.fetch(YY, QY, lY, bY)
        }), (lY => {
          this.pending.get(YY) === QY && this.giveUp(YY, QY, bY, lY)
        })) : this.fetch(YY, QY, bY)
      }
      fetch(YY, QY, bY, lY) {
        this.pending.get(YY) === QY && (QY.url = bY, QY.inPlaceOf = lY, null !== bY ? this.load(YY, QY, bY) : this.buildFile(YY, QY, "", ZY))
      }
      load(YY, QY, bY) {
        const lY = this.kp.get(YY);
        (null === lY || void 0 === lY ? void 0 : lY.url) !== bY ? this.fetchFile(bY).then((lY => {
          var HY, vY;
          this.pending.get(YY) === QY && (this.keptTotal += lY.byteLength - (null !== (HY = null === (vY = this.kp.get(YY)) || void 0 === vY ? void 0 : vY.glb.byteLength) && void 0 !== HY ? HY : 0), this.kp.set(YY, {
            url: bY,
            glb: lY
          }), this.buildFile(YY, QY, bY, lY))
        }), (lY => {
          this.pending.get(YY) === QY && this.fallBack(YY, QY, bY, lY)
        })) : this.buildFile(YY, QY, bY, lY.glb)
      }
      buildFile(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const vY = lY.byteLength > 0 && (0, qY.l)(bY) ? (YY | qY.c) >>> 0 : YY;
        this.queueRecord(YY, QY, bY, lY, this.build(vY, lY), HY)
      }
      queueRecord(YY, QY, bY, lY, vY, qY) {
        vY.then((vY => {
          if (this.pending.get(YY) !== QY) return;
          if (HY.s + (0, HY.Be)(vY.byteLength) > HY.Oc) return void this.ringRefused(YY, QY, bY, new fY(`${xY(bY)}'s record is ${vY.byteLength-BY.b} bytes, past the cmd ring's ${HY.Oc}`), qY);
          const VY = {
            file: YY,
            url: bY,
            payload: vY,
            glb: lY,
            attempt: QY
          };
          qY ? this.ready.unshift(VY) : this.ready.push(VY)
        }))
      }
      async fallBack(YY, QY, bY, lY) {
        var HY;
        let vY = null,
          qY = lY;
        try {
          vY = await this.files.shippedUrl(YY)
        } catch (BY) {
          qY = BY
        }
        this.pending.get(YY) === QY && (null !== vY && vY !== bY ? (null === (HY = this.onPackFileFailed) || void 0 === HY || HY.call(this, YY, lY), QY.ask || this.drawn.get(YY) !== vY ? (QY.url = vY, QY.inPlaceOf = bY, this.load(YY, QY, vY)) : this.pending.delete(YY)) : this.giveUp(YY, QY, bY, qY))
      }
      ringRefused(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, qY.l)(bY) ? this.fallBack(YY, QY, bY, lY): this.giveUp(YY, QY, bY, lY, HY)
      }
      giveUp(YY, QY, bY, HY) {
        let vY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: YY,
          url: xY(bY),
          error: HY,
          startup: this.startupLeft.has(YY)
        }), QY.ask || !this.drawn.has(YY) ? (0, lY.T)(HY) ? this.queueRecord(YY, QY, bY, ZY, Promise.resolve((0, BY.j)(YY, (0, VY.j)(HY))), vY) : this.buildFile(YY, QY, bY, ZY, vY) : this.pending.delete(YY)
      }
      async resendIfChanged(YY) {
        var QY;
        if (0 !== (YY & qY.g)) return;
        let bY;
        try {
          bY = await this.wanted(YY)
        } catch {
          return
        }(null !== (QY = bY.url) && void 0 !== QY ? QY : void 0) === this.drawn.get(YY) || this.pending.has(YY) || this.written.has(YY) || this.fetch(YY, this.CZ(YY, !1), bY.url, bY.inPlaceOf)
      }
      drain(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === YY) return;
        let bY = 0,
          lY = 0;
        for (; lY < this.ready.length && bY < 262144;) {
          const qY = this.ready[lY];
          if (this.written.has(qY.file)) {
            lY++;
            continue
          }
          const VY = this.nextSeq;
          new DataView(qY.payload.buffer, qY.payload.byteOffset, qY.payload.byteLength).setUint32(BY.d, VY, !0);
          const ZY = qY.attempt.held && qY.glb.byteLength > 0 && this.drawn.get(qY.file) === qY.url;
          if (YY(yY, ZY ? 1 : 0, qY.payload)) {
            if (this.nextSeq = VY >= pY - 1 ? 1 : VY + 1, this.ready.splice(lY, 1), bY += qY.payload.byteLength, this.pending.delete(qY.file), this.startupLeft.delete(qY.file), this.written.set(qY.file, {
                seq: VY,
                url: qY.url,
                empty: 0 === qY.glb.byteLength,
                attempt: qY.attempt
              }), qY.glb.byteLength > 0) try {
              var HY;
              null === (HY = this.onWritten) || void 0 === HY || HY.call(this, qY.file, qY.glb)
            } catch (vY) {
              console.warn("ModelFeed: reading the file's images failed", vY)
            }
          } else {
            if (null === QY || 0 === qY.glb.byteLength || QY(qY.payload.byteLength)) return;
            this.ready.splice(lY, 1);
            const YY = new fY(`${xY(qY.url)}'s record is ${qY.payload.byteLength-BY.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(qY.file, qY.attempt, qY.url, YY, !0)
          }
        }
      }
    }

    function FY(YY) {
      return new CY(`presentation refused ${xY(YY)}`)
    }

    function xY(YY) {
      return YY.startsWith("data:") ? `${YY.slice(0,Math.min(Math.max(YY.indexOf(","),5),64))},...` : YY
    }
  },
  41190: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      g: () => vY,
      h: () => pY,
      l: () => BY,
      n: () => yY,
      q: () => VY
    });
    var lY = bY(3230),
      HY = bY(5849);
    const vY = 2147483648,
      qY = 1073741824;

    function BY(YY) {
      return YY.startsWith("data:")
    }

    function VY(YY) {
      let {
        onTableFailed: QY,
        packUrl: bY
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const lY = yY();
      lY.catch((YY => {
        null === QY || void 0 === QY || QY(YY)
      }));
      const HY = async QY => (await lY).fileUrl((QY & ~vY) >>> 0, YY);
      return {
        startup: [],
        url: async YY => {
          if (bY && 0 === (YY & vY)) {
            const QY = await lY,
              HY = QY.filePackName(YY),
              vY = null === HY || "lifeform" === QY.fileSource(YY) ? null : bY(HY);
            if (null !== vY) return vY
          }
          return HY(YY)
        },
        shippedUrl: HY
      }
    }

    function yY() {
      return bY.e(56).then((() => bY(45550)))
    }
    async function pY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return YY.startsWith("data:") ? (0, HY.c)(YY.slice(YY.indexOf(",") + 1), QY) : (0, lY.E)(YY, {
        spare: QY
      })
    }
  },
  41197: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      d: () => yY,
      f: () => oY,
      j: () => fY,
      k: () => ZY,
      o: () => CY
    });
    const lY = 826427981,
      HY = 1,
      vY = 2,
      qY = 44,
      BY = 58,
      VY = 8,
      yY = 4;

    function pY(YY, QY, bY) {
      const HY = (new TextEncoder).encode(bY),
        vY = VY + 4 * (QY.length + 2),
        qY = new Uint8Array(vY + (HY.byteLength + 3 & -4)),
        BY = new DataView(qY.buffer);
      return BY.setUint32(0, YY, !0), BY.setUint32(VY, lY, !0), QY.forEach(((YY, QY) => {
        BY.setUint32(VY + 4 * (QY + 1), YY, !0)
      })), BY.setUint32(vY - 4, HY.byteLength, !0), qY.set(HY, vY), qY
    }

    function ZY(YY, QY) {
      return pY(YY, [vY], QY)
    }

    function fY(YY, QY) {
      return pY(YY, [HY, BY], QY)
    }

    function CY(YY, QY) {
      return pY(YY, [HY, qY], QY)
    }

    function oY(YY) {
      const QY = VY;
      if (YY.byteLength < QY + 12) return !1;
      const bY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength);
      return bY.getUint32(QY, !0) === lY && bY.getUint32(QY + 4, !0) === HY && bY.getUint32(QY + 8, !0) === qY
    }
  },
  41010: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      h: () => pY,
      k: () => qY,
      n: () => VY
    });
    var lY = bY(40810);
    class HY extends Error {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${YY}: the module trapped${bY?" in an earlier call":""}: ${String(QY)}`, {
          cause: QY
        }), this.site = YY, this.trap = QY, this.earlier = bY, this.name = "ModuleTrapError", QY instanceof Error && void 0 !== QY.stack && (this.stack = `${this.name}: ${this.message}\n${QY.stack}`)
      }
    }
    const vY = new WeakMap;

    function qY(YY) {
      return vY.has(YY)
    }

    function BY(YY, QY) {
      vY.has(YY) || vY.set(YY, QY)
    }

    function VY(YY, QY) {
      return !!(0, lY.f)(QY) && (BY(YY, QY), !0)
    }
    const yY = [
      ["error", YY => YY.error],
      ["unhandledrejection", YY => YY.reason]
    ];

    function pY(YY, QY, bY) {
      let qY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return vY.has(YY) ? Promise.reject(new HY(QY, vY.get(YY), !0)) : new Promise(((vY, VY) => {
        const pY = bY => {
            BY(YY, bY), CY(), VY(new HY(QY, bY))
          },
          ZY = YY => {
            YY instanceof WebAssembly.RuntimeError ? pY(YY) : (CY(), VY(YY))
          },
          fY = yY.map((YY => {
            let [QY, bY] = YY;
            return [QY, YY => {
              const QY = bY(YY);
              (0, lY.f)(QY) && pY(QY)
            }]
          })),
          CY = () => {
            for (const [YY, QY] of fY) null === qY || void 0 === qY || qY.removeEventListener(YY, QY)
          };
        for (const [YY, QY] of fY) null === qY || void 0 === qY || qY.addEventListener(YY, QY);
        let oY;
        try {
          oY = bY()
        } catch (FY) {
          return void ZY(FY)
        }
        oY.then((YY => {
          CY(), vY(YY)
        }), ZY)
      }))
    }
  },
  41070: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => OY,
      i: () => gY,
      j: () => dY,
      k: () => wY,
      l: () => cY,
      n: () => AY,
      o: () => DY,
      r: () => GY,
      s: () => uY,
      u: () => UY,
      v: () => EY,
      x: () => NY
    });
    var lY = bY(7463),
      HY = bY(41079),
      vY = bY(37949);
    const qY = 1,
      BY = 18,
      VY = 19,
      yY = 20,
      pY = 21,
      ZY = 22,
      fY = 23,
      CY = 24,
      oY = {
        [qY]: "link",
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
        [BY]: "retry linked",
        [VY]: "fallback linked",
        [yY]: "fallback failed",
        [pY]: "link stalled",
        [ZY]: "link left pending",
        [fY]: "moved to general",
        [CY]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function FY(YY, QY, bY) {
      return YY === BY ? "program retry" : YY === qY ? "program link" : YY === pY ? "program link stall" : YY === ZY ? "program link pending" : YY === VY || YY === yY || YY === fY || YY === CY ? `program ${QY} ${bY}` : "program"
    }
    const xY = 6,
      KY = 7,
      eY = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [xY]: "meshes pack retry recovered",
        [KY]: "meshes pack retry failed"
      };

    function DY(YY, QY) {
      return YY !== lY.j.RenderInternal ? null : QY === xY ? "recovered" : QY === KY ? "failed" : null
    }

    function GY(YY, QY) {
      return void 0 !== YY && null !== QY && YY.includes("model code") ? `${QY} pack: ${YY}` : YY
    }

    function AY(YY) {
      return "recovered" === YY ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const LY = {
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
      mY = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      PY = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      rY = {
        11: "none read after view",
        12: "some read after view"
      },
      jY = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...rY,
        ...PY,
        14: "underwater twins tripped"
      };

    function cY(YY, QY) {
      return YY === lY.j.RenderSerialLinks && void 0 !== PY[QY]
    }
    const hY = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function wY(YY, QY) {
      return YY === lY.j.RenderSerialLinks && void 0 !== rY[QY]
    }

    function dY(YY, QY) {
      return YY === lY.j.RenderInternal && (QY >>> 8 & 255) === ZY
    }

    function gY(YY, QY) {
      return YY === lY.j.RenderSerialLinks && void 0 !== hY[15 & QY]
    }
    const zY = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function iY(YY, QY) {
      var bY;
      return null !== (bY = YY[QY]) && void 0 !== bY ? bY : (0, vY.b)(QY)
    }

    function uY() {
      return (0, vY.b)((0, HY.e)())
    }

    function OY(YY, QY) {
      switch (YY) {
        case lY.j.RenderSceneRowNotDrawn:
          return {
            words: ` ${iY(LY,QY)}`, instance: String(QY), group: String(YY)
          };
        case lY.j.RenderChunkMeshNotDrawn: {
          const bY = 0 === (128 & QY) ? "" : " shortage",
            lY = QY >>> 8;
          return {
            words: ` ${iY(mY,127&QY)}${bY}${0===lY?"":` kind ${(0,vY.b)(lY)}`}`,
            instance: String(QY),
            group: String(YY)
          }
        }
        case lY.j.RenderInternal: {
          const bY = iY(eY, 255 & QY),
            lY = QY >>> 8 & 255;
          if (0 === lY) {
            const lY = DY(YY, QY);
            return null !== lY ? {
              words: ` ${bY}`,
              instance: String(QY),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: lY
              }
            } : {
              words: ` ${bY}`,
              instance: String(QY),
              group: String(YY)
            }
          }
          const HY = iY(oY, lY),
            qY = QY >>> 16;
          return {
            words: ` ${bY} ${HY} program ${(0,vY.b)(qY)}`,
            instance: `${bY} ${HY} ${qY}`,
            group: FY(lY, HY, bY),
            gpuDetails: {
              programFailure: HY,
              program: String(qY)
            }
          }
        }
        case lY.j.RenderSerialLinks: {
          if (gY(YY, QY)) {
            const YY = function(YY) {
              const QY = (QY, bY) => (0, vY.b)(YY >>> QY & (1 << bY) - 1),
                bY = YY >>> 30 & 1 ? " restored" : "";
              return `link census ${hY[15&YY]} linked ${QY(22,8)} failed ${QY(4,6)} retried ${QY(10,6)} fallback ${QY(16,6)}${bY}`
            }(QY);
            return {
              words: ` ${YY}`,
              instance: String(15 & QY),
              group: "link census",
              gpuDetails: {
                linkCensus: YY
              }
            }
          }
          const bY = iY(jY, QY);
          return {
            words: ` ${bY}`,
            instance: String(QY),
            group: String(YY),
            gpuDetails: {
              serialLinks: bY
            }
          }
        }
        case lY.j.RenderGlErrorAfterRestore: {
          const bY = iY(zY, 65535 & QY),
            lY = QY >>> 16,
            HY = 65535 !== lY;
          return {
            words: ` ${bY}${HY?` program ${(0,vY.b)(lY)}`:""}`,
            instance: String(QY),
            group: String(YY),
            gpuDetails: HY ? {
              glError: bY,
              program: String(lY)
            } : {
              glError: bY
            }
          }
        }
        default:
          return null
      }
    }
    const WY = 2,
      tY = new Map;

    function EY(YY) {
      let {
        group: QY,
        instance: bY
      } = YY, lY = tY.get(QY);
      return void 0 === lY && (lY = [], tY.set(QY, lY)), !lY.includes(bY) && (lY.length >= WY || (lY.push(bY), !1))
    }

    function UY() {
      return tY.size > 0
    }

    function NY() {
      tY.clear()
    }
  },
  41164: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => mY,
      g: () => wY
    });
    var lY = bY(5493),
      HY = bY(5501),
      vY = bY(18),
      qY = bY(6363),
      BY = bY(962),
      VY = bY(29);
    bY(5479);
    const yY = {
        adreno_6: 1,
        adreno_7: .1
      },
      pY = "lowFullModelDraw";

    function ZY() {
      const YY = (0, BY.v)(),
        QY = null === YY ? void 0 : yY[YY];
      return void 0 !== QY && function() {
        const YY = VY.k.getItem(pY);
        if ("number" === typeof YY && YY >= 0 && YY < 1) return YY;
        const QY = Math.random();
        return VY.k.setItem(pY, QY), QY
      }() >= QY
    }
    var fY = bY(7463),
      CY = bY(41172),
      oY = bY(41176),
      FY = bY(9448);

    function xY(YY, QY) {
      const bY = oY.k[QY.policy];
      if (void 0 !== QY.builtIn) return YY.setShaderPackPreset((0, lY.f)(QY.builtIn, QY.plantless), bY);
      const HY = (0, FY.c)(QY.variants);
      return YY.setShaderPack(HY.variantFlags, HY.hooks, HY.moduleCodes, (0, oY.B)(QY.layers), bY, QY.keepCircleShadows)
    }
    var KY = bY(41180);
    const eY = 0,
      DY = 1,
      GY = 2,
      AY = 4,
      LY = "shaderPack:failedToCompile";
    class mY extends Error {
      constructor(YY) {
        super(`the shader pack can't run in this game: ${YY}`), this.messageKey = YY, this.name = "ShaderPackJoinError"
      }
    }
    const PY = "strict";

    function rY(YY) {
      var QY;
      return null !== (QY = YY.harnessPolicy) && void 0 !== QY ? QY : PY
    }
    class jY {
      constructor(YY) {
        this.deps = YY, this.pagePack = void 0, this.loaded = null, this.policy = PY, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = YY.load().catch((QY => (YY.warn("the shader pack could not load: the game draws without it", QY), {
          status: "none"
        }))).then((async YY => (this.loaded = YY, "active" === YY.status && (this.handOverToPreviews(YY.pack, rY(YY)), this.policy = await this.homePolicy(YY), this.handOver()), YY)))
      }
      async join(YY) {
        this.leave();
        const QY = this.game,
          [bY, vY] = await Promise.all([this.pagePack, this.policyOf(YY)]);
        if (QY !== this.game || "none" === bY.status) return null;
        const qY = "active" === bY.status ? (0, lY.v)(bY.pack, vY) : (0, HY.k)(bY.variants, vY);
        if (qY && "active" === bY.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (qY) {
          const YY = this.cantRun(bY, vY);
          if (null !== YY) return YY
        } else if ("blocked" === bY.status || null === this.deps.core) return null;
        return this.policy = vY, this.handOver(), qY && this.refused ? LY : (this.joined = !0, this.offInThisGame = !qY, null)
      }
      async joinWithoutGame() {
        this.leave();
        const YY = await this.pagePack;
        if ("active" !== YY.status) return;
        const QY = rY(YY);
        QY !== this.policy && (this.policy = QY, this.handOver())
      }
      async replay(YY) {
        const QY = this.join(YY);
        this.replayGame = this.game;
        const bY = await QY;
        null === bY ? this.playable() : this.deps.failInGame(bY, !1)
      }
      cantRun(YY, QY) {
        const {
          core: bY,
          noWebGpu: lY
        } = this.deps;
        if ("blocked" === YY.status) {
          return "shaderPack:failedUnchecked" === YY.messageKey && null === bY && lY.noAdapter ? lY.messageKey : YY.messageKey
        }
        return this.refused || this.failedPolicies.has(QY) ? LY : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        const YY = this.codeInJoinedGame();
        return null === YY ? null : (0, KY.f)(YY, this.policy)
      }
      implInJoinedGame() {
        const YY = this.codeInJoinedGame();
        return null === YY ? null : (0, KY.c)(YY)
      }
      codeInJoinedGame() {
        var YY;
        return this.runsInJoinedGame() && "active" === (null === (YY = this.loaded) || void 0 === YY ? void 0 : YY.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(LY);
          else {
            null !== this.couldntRun ? this.notify(qY.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [YY, QY] of this.fallbackPolicies) QY.has(this.policy) && this.notifyFallback(YY)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(YY) {
        for (const {
            code: QY,
            detail: bY
          }
          of YY) {
          if (QY !== fY.j.RenderShaderPackNotRun) continue;
          const YY = 255 & bY;
          switch (YY) {
            case eY:
              this.refused = !0, this.failed();
              break;
            case DY:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case GY:
            case AY: {
              const QY = YY === AY ? "sky" : "model";
              let bY = this.fallbackPolicies.get(QY);
              bY || (bY = new Set, this.fallbackPolicies.set(QY, bY)), bY.add(this.policy), this.playing && this.notifyFallback(QY);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(LY) : this.failedWhileJoining = !0)
      }
      fail(YY) {
        const QY = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(YY, QY)
      }
      notifyFallback(YY) {
        this.notified.has(YY) || (this.notified.add(YY), this.notify(qY.h[YY].notice))
      }
      notify(YY, QY) {
        const bY = this.game;
        this.deps.notify(YY, (() => bY === this.game && this.joined), QY)
      }
      handOver() {
        var YY;
        const {
          core: QY
        } = this.deps;
        null !== QY && "active" === (null === (YY = this.loaded) || void 0 === YY ? void 0 : YY.status) && (xY(QY, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(YY, QY) {
        const {
          previews: bY
        } = this.deps;
        null !== bY && xY(bY, {
          ...YY,
          policy: QY
        })
      }
      homePolicy(YY) {
        const QY = this.deps.likelyGame();
        return null !== YY.harnessPolicy || null === QY ? Promise.resolve(rY(YY)) : this.policyOf(QY)
      }
      policyOf(YY) {
        return this.deps.policyOf(YY).catch((YY => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", YY), PY)))
      }
    }
    const cY = "wasmShaderPackNotice";
    let hY = !1;

    function wY(YY, QY, lY, HY) {
      return Promise.resolve().then((() => bY(5542))).then((QY => {
        let {
          noteShaderPackPresetRenderer: bY
        } = QY;
        bY((() => Promise.resolve(null !== YY)))
      })).catch((YY => {
        HY("the shader pack preset test could not load", YY)
      })), hY || (hY = !0, vY.n.subscribe(cY, (YY => {
        let {
          translationKey: QY,
          stillCurrent: bY,
          reasonKey: lY
        } = YY;
        bY() && vY.n.Rp("chat", (0, qY.l)(QY, lY))
      }))), new jY({
        load: dY,
        policyOf: gY,
        likelyGame: CY.e,
        core: YY,
        previews: QY,
        noWebGpu: lY,
        notify: (YY, QY, bY) => {
          const lY = {
            translationKey: YY,
            stillCurrent: QY,
            reasonKey: bY
          };
          vY.n.Rp(cY, lY, !0)
        },
        failInGame: (YY, QY) => {
          QY && bY.e(310).then((() => bY(43276))).then((YY => {
            let {
              reportShaderPackFailedInGame: QY
            } = YY;
            QY()
          })).catch((YY => {
            HY("the shader pack's failure could not be reported", YY)
          })), vY.n.Rp(qY.d, YY)
        },
        warn: HY
      })
    }
    async function dY() {
      const {
        shaderPackPage: YY,
        harnessShaderPackMode: QY
      } = await Promise.resolve().then((() => bY(5470))), HY = await YY.load();
      if ("active" !== HY.status) return HY;
      const {
        pack: vY
      } = HY;
      if (void 0 !== vY.builtIn) {
        const YY = (0, lY.q)(vY.builtIn) && ZY();
        return {
          status: "active",
          pack: {
            builtIn: vY.builtIn,
            plantless: YY
          },
          harnessPolicy: QY()
        }
      }
      const {
        shaderPackTextures: qY
      } = await Promise.resolve().then((() => bY(5552)));
      return {
        status: "active",
        pack: {
          variants: vY.variants,
          layers: qY().layers,
          keepCircleShadows: vY.keepCircleShadows
        },
        harnessPolicy: QY()
      }
    }
    async function gY(YY) {
      var QY;
      const [{
        shaderPackPage: lY,
        harnessShaderPackMode: HY
      }, {
        getShaderPackPolicy: vY
      }] = await Promise.all([Promise.resolve().then((() => bY(5470))), bY.e(124).then((() => bY(54407)))]);
      return await lY.load(), null !== (QY = HY()) && void 0 !== QY ? QY : vY(YY)
    }
  },
  41200: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      d: () => xY,
      g: () => VY,
      i: () => yY,
      l: () => pY,
      o: () => fY
    });
    var lY = bY(40885),
      HY = bY(41207);
    const vY = "atlas:",
      qY = 3e4;
    class BY extends Error {
      constructor(YY, QY) {
        super(`fetching ${YY} answered HTTP ${QY}`), this.url = YY, this.status = QY, this.name = "TerrainTextureFetchError"
      }
    }

    function VY(YY) {
      if (!YY.startsWith(vY)) return null;
      const QY = Number(YY.slice(vY.length));
      return Number.isInteger(QY) && QY >= 0 ? QY : null
    }
    async function yY() {
      const YY = await bY.e(10).then((() => bY(38768)));
      return {
        atlasSheets: YY.blockAtlasUrls,
        texture: QY => {
          var bY, lY, vY;
          return null !== (bY = null !== (lY = null !== (vY = YY.animatedBlockTextures[QY]) && void 0 !== vY ? vY : YY.rotatedBlockTextures[QY]) && void 0 !== lY ? lY : HY.b[QY]) && void 0 !== bY ? bY : null
        }
      }
    }
    async function pY(YY) {
      const QY = new AbortController,
        bY = setTimeout((() => {
          QY.abort(new DOMException(`${YY} took over ${qY} ms`, "TimeoutError"))
        }), qY);
      let lY;
      try {
        const bY = await fetch(YY, {
          signal: QY.signal
        });
        if (!bY.ok) throw new BY(YY, bY.status);
        lY = await bY.blob()
      } finally {
        clearTimeout(bY)
      }
      const HY = await createImageBitmap(lY, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return fY(HY)
      } finally {
        HY.close()
      }
    }
    const ZY = 8192;

    function fY(YY) {
      const {
        width: QY,
        height: bY
      } = YY, HY = Math.max(1, Math.min(bY, ZY)), vY = (0, lY.e)(QY, HY, {
        willReadFrequently: !0
      });
      if (!vY) throw new Error("no 2D context to read the texture back");
      vY.globalCompositeOperation = "copy";
      const qY = new Uint8Array(QY * bY * 4);
      for (let lY = 0; lY < bY; lY += HY) {
        const BY = Math.min(HY, bY - lY);
        vY.drawImage(YY, 0, lY, QY, BY, 0, 0, QY, BY), qY.set(vY.getImageData(0, 0, QY, BY).data, lY * QY * 4)
      }
      return {
        width: QY,
        height: bY,
        pixels: qY
      }
    }
    async function CY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pY;
      const lY = [],
        HY = await Promise.all(YY.map((async YY => {
          var HY, qY;
          const BY = null !== (HY = null === (qY = QY.decoded) || void 0 === qY ? void 0 : qY.call(QY, YY)) && void 0 !== HY ? HY : null,
            yY = null === BY ? function(YY, QY) {
              if (YY.startsWith(vY)) {
                var bY;
                const lY = VY(YY);
                return null === lY ? null : null !== (bY = QY.atlasSheets[lY]) && void 0 !== bY ? bY : null
              }
              return QY.texture(YY)
            }(YY, QY) : null,
            pY = null !== BY && void 0 !== BY ? BY : null === yY ? null : bY(yY);
          if (null === pY) return lY.push({
            name: YY,
            url: yY,
            error: new Error(`no URL for terrain texture ${YY}`)
          }), null;
          try {
            const QY = await pY;
            if (QY.pixels.byteLength !== QY.width * QY.height * 4) throw new Error(`decoded ${QY.pixels.byteLength} bytes for ${QY.width}x${QY.height} texels`);
            return {
              name: YY,
              texture: QY
            }
          } catch (ZY) {
            return lY.push({
              name: YY,
              url: yY,
              error: ZY
            }), null
          }
        }))),
        qY = HY.filter((YY => null !== YY)),
        BY = new Uint32Array(2 * qY.length);
      qY.forEach(((YY, QY) => {
        let {
          texture: bY
        } = YY;
        BY[2 * QY] = bY.width, BY[2 * QY + 1] = bY.height
      }));
      return {
        handOver: {
          names: qY.map((YY => {
            let {
              name: QY
            } = YY;
            return QY
          })),
          textures: qY.map((YY => {
            let {
              texture: QY
            } = YY;
            return QY.pixels
          })),
          sizes: BY
        },
        failures: lY
      }
    }
    const oY = [2e3, 1e4, 3e4, 6e4, 12e4];

    function FY() {}
    class xY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oY,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = YY, this.retryMs = QY, this.keepBelow = bY, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yY,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const lY = ++this.started,
          HY = {
            decode: bY.decode,
            wholeAtlas: bY.wholeAtlas
          };
        return this.loadAndHandOver(QY, HY, YY, (() => {
          var YY;
          return lY < this.landed || !1 === (null === (YY = bY.wanted) || void 0 === YY ? void 0 : YY.call(bY))
        }), {
          onTaken: (YY, bY) => {
            this.landed = lY, this.current = {
              mine: lY,
              sources: QY,
              load: HY,
              kp: YY,
              failed: bY
            }
          }
        })
      }
      restore(YY) {
        var QY;
        const bY = this.current;
        if (null === bY) return Promise.resolve(null);
        if ((null === (QY = this.restoring) || void 0 === QY ? void 0 : QY.mine) === bY.mine) return this.restoring.done;
        const lY = {
          mine: bY.mine,
          done: this.restoreLanded(bY, YY).finally((() => {
            this.restoring === lY && (this.restoring = null)
          }))
        };
        return this.restoring = lY, lY.done
      }
      async restoreLanded(YY, QY) {
        const bY = () => this.landed !== YY.mine,
          {
            kp: lY
          } = YY;
        if (null !== lY) return this.stopped() ? null : this.core.setTerrainTextures(lY.names, lY.textures, lY.sizes);
        let HY = QY;
        for (let vY = 0;; vY++) {
          const QY = this.retryMs.at(vY),
            lY = {
              allOrNothingExcept: void 0 === QY ? void 0 : YY.failed
            },
            qY = await this.loadAndHandOver(YY.sources, YY.load, HY, bY, lY);
          if (!1 !== qY || void 0 === QY || this.stopped()) return qY;
          if (HY = FY, await new Promise((YY => {
              setTimeout(YY, QY)
            })), bY()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const vY = this.core.terrainTextureNames();
        var qY;
        if (0 === vY.length) return null === (qY = HY.onTaken) || void 0 === qY || qY.call(HY, null, new Set), !0;
        let BY, yY;
        try {
          BY = await YY(), yY = await CY(vY, BY, QY.decode)
        } catch (xY) {
          return lY() ? null : (bY({
            name: null,
            url: null,
            error: xY
          }), !1)
        }
        if (lY() || this.stopped()) return null;
        for (const VY of yY.failures) bY(VY);
        const pY = HY.allOrNothingExcept;
        if (void 0 !== pY && yY.failures.some((YY => {
            let {
              name: QY
            } = YY;
            return null === QY || !pY.has(QY)
          })) || !0 === QY.wholeAtlas && yY.failures.some((YY => {
            let {
              name: QY
            } = YY;
            return null === QY || null !== VY(QY)
          }))) return !1;
        const {
          handOver: ZY
        } = yY, fY = function(YY) {
          return YY.textures.reduce(((YY, QY) => YY + QY.byteLength), 0)
        }(ZY) < this.keepBelow, oY = this.core.setTerrainTextures(ZY.names, ZY.textures, ZY.sizes, fY ? void 0 : () => {
          !async function(YY, QY) {
            await QY;
            for (const {
                buffer: lY
              }
              of YY) {
              const YY = lY;
              var bY;
              if (!YY.detached) null === (bY = YY.transfer) || void 0 === bY || bY.call(YY, 0)
            }
          }(ZY.textures, BY.heldUntil)
        });
        if (oY) {
          var FY;
          const YY = new Set(yY.failures.flatMap((YY => {
            let {
              name: QY
            } = YY;
            return null === QY ? [] : [QY]
          })));
          null === (FY = HY.onTaken) || void 0 === FY || FY.call(HY, fY ? ZY : null, YY)
        }
        return oY
      }
    }
  },
  41211: (YY, QY, bY) => {
    function lY(YY) {
      return "fetch" === YY || "timeout" === YY || "integrity" === YY ? "download" : "browser"
    }
    bY.d(QY, {
      e: () => HY,
      i: () => VY,
      j: () => pY,
      k: () => BY,
      n: () => qY,
      q: () => yY,
      s: () => lY,
      u: () => vY
    });
    const HY = "https://discord.gg/playbloxd";

    function vY(YY, QY) {
      return "download" === YY ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === YY || "noContext" === YY || "graphicsLost" === YY ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${YY}Title`,
        help: `wasmUnsupported:${YY}Help${QY?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: QY ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: QY ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === YY ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function qY(YY, QY) {
      return {
        ...vY(YY, QY),
        help: QY ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${YY}StillHelp`
      }
    }

    function BY(YY) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${YY}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function VY(YY, QY) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: QY ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: YY.code
        },
        discordLink: QY,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function yY() {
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

    function pY(YY, QY, bY) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: bY ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: YY.reason
        },
        discordLink: null === YY.name,
        confirm: QY ? "general:reconnect" : YY.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41079: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      h: () => yY
    });
    var lY = bY(105),
      HY = bY(6550);
    const vY = "webgpuPipeline";

    function qY(YY) {
      return YY.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let BY = null;

    function VY() {
      if (null === BY) try {
        YY = (0, lY.getBrowserName)(), QY = (0, lY.getBrowserVersion)(), bY = (0, lY.getOperatingSystem)(), HY = (0, lY.getOperatingSystemVersion)(), BY = `${YY.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===QY?"unknown":qY(QY)}-${bY}${void 0===HY?"":`_${qY(HY)}`}`
      } catch (vY) {
        console.warn("The user agent couldn't be read for its browser code", vY), BY = "unknown"
      }
      var YY, QY, bY, HY;
      return BY
    }

    function yY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const QY = `WGPU-${VY()}`,
        lY = (YY, lY) => {
          const {
            reason: qY,
            message: BY
          } = lY, VY = String(BY);
          if ((0, HY.q)(qY, VY)) return;
          const yY = {
            pipeline: null !== YY && void 0 !== YY ? YY : "",
            reason: String(qY),
            browserMessage: VY
          };
          Promise.resolve().then((() => bY(41063))).then((YY => {
            let {
              reportCrash: bY
            } = YY;
            bY({
              kind: "coreError",
              code: QY,
              site: vY,
              fatal: !1,
              message: `${yY.pipeline} ${yY.reason}: ${yY.browserMessage}`,
              details: yY,
              error: lY
            })
          })).catch((YY => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", YY)
          }))
        },
        qY = YY.createRenderPipelineAsync;
      YY.createRenderPipelineAsync = function(YY) {
        return qY.call(this, YY).catch((QY => {
          throw lY(YY.label, QY), QY
        }))
      };
      const BY = YY.createComputePipelineAsync;
      YY.createComputePipelineAsync = function(YY) {
        return BY.call(this, YY).catch((QY => {
          throw lY(YY.label, QY), QY
        }))
      }
    }
  },
  9448: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => cY,
      g: () => hY,
      j: () => PY,
      l: () => mY
    });
    var lY = bY(5501);
    const HY = 8,
      vY = 3,
      qY = 1,
      BY = 2,
      VY = 4,
      yY = 8,
      pY = 16,
      ZY = 32,
      fY = 64,
      CY = 128,
      oY = 256,
      FY = 512,
      xY = 1024,
      KY = 2048,
      eY = 16384,
      DY = 32768,
      GY = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", lY.g, lY.f];

    function AY(YY) {
      if (!YY) return 0;
      const QY = GY.indexOf(YY);
      if (QY <= 0) throw new Error(`"${YY}" is not a shader pack hook function`);
      return QY
    }

    function LY(YY) {
      if (0 === YY) return null;
      const QY = GY[YY];
      if (void 0 === QY) throw new Error(`${YY} is not a shader pack hook function id`);
      return QY
    }

    function mY(YY) {
      const QY = lY.b.length;
      return {
        strict: YY >= QY,
        program: lY.b[YY % QY]
      }
    }

    function PY(YY) {
      return Number(YY.strict) * lY.b.length + lY.b.indexOf(YY.program)
    }

    function rY(YY) {
      return "" === YY ? [] : YY.split(" ")
    }

    function jY(YY) {
      if (null === YY) return 0;
      if (YY === lY.g) return oY;
      if (YY === lY.f) return FY;
      throw new Error(`"${YY}" is not what bloxdSky calls`)
    }

    function cY(YY) {
      const QY = {
        variantFlags: new Uint16Array(HY),
        hooks: new Uint8Array(HY * vY),
        moduleCodes: Array(HY).fill(""),
        reads: Array(2 * HY).fill("")
      };
      for (const bY of YY) {
        const YY = PY(bY.key),
          lY = (YY, QY) => null === bY.hooks.surface || bY.reads.fragment.includes(YY) ? 0 : QY;
        QY.variantFlags[YY] = (bY.sceneDepth ? qY : 0) | (bY.movesVertices ? BY : 0) | (bY.sunShadow ? VY : 0) | (bY.airShadow ? yY : 0) | (bY.discards ? pY : 0) | lY("localPosition", ZY) | lY("enchantSpeed", fY) | lY("enchantTier", CY) | jY(bY.sky) | (bY.noise ? xY : 0) | (bY.stars ? KY : 0) | (bY.texel ? eY : 0) | (bY.skyCells ? DY : 0), QY.hooks[YY * vY] = AY(bY.hooks.vertex), QY.hooks[YY * vY + 1] = AY(bY.hooks.surface), QY.hooks[YY * vY + 2] = AY(bY.hooks.light), QY.moduleCodes[YY] = bY.moduleCode, QY.reads[2 * YY] = bY.reads.vertex.join(" "), QY.reads[2 * YY + 1] = bY.reads.fragment.join(" ")
      }
      if (YY.some((YY => void 0 !== YY.retryModuleCode))) {
        const bY = Array(HY).fill("");
        for (const QY of YY) bY[PY(QY.key)] = QY.retryModuleCode ?? "";
        QY.moduleCodes.push(...bY)
      }
      return QY
    }

    function hY(YY) {
      const {
        hooks: QY,
        moduleCodes: bY,
        reads: ZY
      } = YY;
      return Array.from(YY.variantFlags, ((YY, fY) => {
        const CY = fY * vY,
          GY = bY[HY + fY];
        return {
          key: mY(fY),
          hooks: {
            vertex: LY(QY[CY]),
            surface: LY(QY[CY + 1]),
            light: LY(QY[CY + 2])
          },
          moduleCode: bY[fY],
          sceneDepth: 0 !== (YY & qY),
          sunShadow: 0 !== (YY & VY),
          airShadow: 0 !== (YY & yY),
          movesVertices: 0 !== (YY & BY),
          discards: 0 !== (YY & pY),
          sky: 0 !== (YY & oY) ? lY.g : 0 !== (YY & FY) ? lY.f : null,
          noise: 0 !== (YY & xY),
          stars: 0 !== (YY & KY),
          texel: 0 !== (YY & eY),
          skyCells: 0 !== (YY & DY),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(bY[fY]),
          reads: {
            vertex: rY(ZY[2 * fY]),
            fragment: rY(ZY[2 * fY + 1])
          },
          ...GY ? {
            retryModuleCode: GY
          } : {}
        }
      }))
    }
  },
  41176: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => DY,
      F: () => xY,
      J: () => KY,
      L: () => eY,
      c: () => HY,
      d: () => lY,
      e: () => FY,
      i: () => CY,
      k: () => GY,
      m: () => pY,
      p: () => ZY,
      q: () => vY,
      r: () => yY,
      u: () => BY,
      w: () => VY,
      y: () => qY
    });
    const lY = 3,
      HY = 0,
      vY = 1,
      qY = 2,
      BY = {
        uniform: 3,
        Kf: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      VY = 10,
      yY = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      pY = {
        texture: 14,
        sampler: 15
      },
      ZY = 256,
      fY = "BloxdPackInputs",
      CY = "bloxdPackInputs",
      oY = [{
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
      FY = 80;

    function xY() {
      const YY = oY.map((YY => {
          let {
            name: QY,
            type: bY
          } = YY;
          return `    ${QY}: ${bY},\n`
        })).join(""),
        QY = `@group(${lY})`,
        bY = pY;
      return `struct ${fY} {\n${YY}}\n${QY} @binding(${HY}) var<uniform> ${CY}: ${fY};\n${QY} @binding(${bY.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${QY} @binding(${bY.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function KY() {
      const YY = new Uint8Array(ZY * ZY * 4);
      for (let QY = 0; QY < YY.length; QY++) {
        let bY = QY ^ QY >>> 16;
        bY = Math.imul(bY, 2146121005), bY ^= bY >>> 15, bY = Math.imul(bY, 2221713035), YY[QY] = (bY ^ bY >>> 16) >>> 24
      }
      return YY
    }

    function eY(YY, QY) {
      const bY = new DataView(YY, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, FY),
        [lY, HY, vY, qY, BY, VY] = oY;
      bY.setFloat32(lY.offset, QY.seconds, !0), bY.setUint32(HY.offset, QY.lit ? 1 : 0, !0);
      for (let yY = 0; yY < 3; yY++) bY.setInt32(vY.offset + 4 * yY, QY.renderOffset[yY], !0), bY.setFloat32(qY.offset + 4 * yY, QY.sunDirection[yY], !0), bY.setFloat32(BY.offset + 4 * yY, QY.eyePosition[yY], !0), bY.setFloat32(VY.offset + 4 * yY, QY.shadowDirection[yY], !0)
    }

    function DY(YY) {
      const QY = new Uint32Array(Math.max(1, YY.length));
      return YY.forEach(((YY, bY) => {
        let {
          id: lY,
          rotation: HY
        } = YY;
        QY[bY] = 65535 & lY | (3 & HY) << 16
      })), QY
    }
    const GY = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41214: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      f: () => vY,
      g: () => VY,
      j: () => qY,
      m: () => HY
    });
    const lY = /^alloc_failed (\d+) bytes$/;

    function HY(YY, QY) {
      return vY(YY, QY) ? `trap=alloc_failed ${QY} bytes` : `trap=${YY}`
    }

    function vY(YY, QY) {
      return "unreachable" === YY && QY > 0
    }

    function qY(YY, QY, bY) {
      const lY = function(YY) {
        return YY instanceof WebAssembly.RuntimeError ? /unreachable/i.test(YY.message) ? "unreachable" : /out of bounds/i.test(YY.message) ? "out_of_bounds" : "runtime_error" : (YY instanceof RangeError || YY instanceof Error && "InternalError" === YY.name) && /call stack|recursion/i.test(YY.message) ? "stack_overflow" : "js_error"
      }(YY);
      if ("unreachable" !== lY) return {
        kind: lY,
        panic: null,
        refusedBytes: 0
      };
      const HY = QY(),
        vY = bY();
      return {
        kind: lY,
        panic: vY > 0 ? null : HY,
        refusedBytes: vY
      }
    }
    const BY = 300;

    function VY(YY) {
      return YY.replace(/\s*\n\s*/g, " / ").slice(0, BY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);