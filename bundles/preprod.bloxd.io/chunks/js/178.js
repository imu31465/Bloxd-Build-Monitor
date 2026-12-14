export const id = 178;
export const ids = [178];
export const modules = {
  37137: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      g: () => rT
    });
    var dT = NT(918),
      yT = NT(37141);

    function rT() {
      var TT;
      return null !== (TT = (0, dT.u)()) && void 0 !== TT ? TT : "unknown"
    }

    function xT(TT, wT, NT, dT, rT) {
      const xT = null === wT ? "untimed" : `${Math.round(wT)} ms`;
      return `frames stalled, ${NT}, gpu ${(0,yT.c)(rT)}, blocking ${xT}, drawn ${Math.round(TT)} ms apart, timers ${dT.timers}, timer gap ${Math.round(dT.longestGapMs)} ms`
    }
  },
  11687: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      g: () => GT,
      i: () => xT,
      k: () => VT,
      m: () => hT,
      o: () => WT,
      p: () => mT
    });
    var dT = NT(884),
      yT = NT(6587);

    function rT(TT) {
      return xT(TT) === dT.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function xT(TT) {
      return "object" === typeof TT && null !== TT ? TT.code : void 0
    }
    const YT = new Set([dT.c.failedConnectionArgs.code, dT.c.failedConnectionArgs2.code, dT.c.failedConnectionArgs4.code, dT.c.failedConnectionArgs5.code]);

    function GT(TT) {
      return "refused" === (null === TT || void 0 === TT ? void 0 : TT.at) && YT.has(TT.code)
    }
    let oT = 0;

    function VT() {
      return oT++, 1 === oT ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function hT(TT) {
      var wT;
      return null !== (wT = Object.keys(yT.e).find((wT => yT.e[wT] === TT))) && void 0 !== wT ? wT : null
    }

    function mT(TT) {
      return "notWhitelisted" === TT ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const WT = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37141: (TT, wT, NT) => {
    function dT(TT) {
      return String(TT).replace(/\d/g, (TT => String.fromCharCode(97 + Number(TT))))
    }
    NT.d(wT, {
      c: () => dT
    })
  },
  39900: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      i: () => xT
    });
    var dT = NT(39890);
    const yT = ["boot", "core_ready", "joined"];
    class rT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = TT, this.frames = wT, this.onOver = NT, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = TT, this.step = NT, this.stepAtMs = TT, wT || this.show(TT), !0)
      }
      reach(TT, wT) {
        !this.open || yT.indexOf(TT) <= yT.indexOf(this.step) || (this.step = TT, this.stepAtMs = wT, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(wT - this.visibleFromMs, 0), this.visibleFromMs = wT, this.gap.restart(wT)))
      }
      pageShown(TT) {
        this.open && null === this.visibleFromMs && this.show(TT)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(TT, wT) {
        var NT, dT, yT, rT;
        const xT = this.startMs;
        if (null === xT || this.over) return null;
        const YT = null === this.visibleFromMs ? 0 : Math.max(wT - this.visibleFromMs, 0);
        if (this.visibleMs + YT < 2e3) return "hidden" !== TT ? this.done() : null !== this.visibleFromMs && (this.hide(wT), this.hides++), null;
        const GT = null === this.visibleFromMs ? null : this.gap.seen(wT),
          oT = {
            end: TT,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + YT,
            visibleMs: this.visibleMs + YT,
            waitedMs: Math.max(wT - xT, 0),
            stepWaitedMs: Math.max(wT - this.stepAtMs, 0),
            hides: this.hides,
            page: null === GT ? "" : this.gap.words(!1, wT),
            seenMs: null !== (NT = null === GT || void 0 === GT ? void 0 : GT.spanMs) && void 0 !== NT ? NT : 0,
            rafs: null !== (dT = null === GT || void 0 === GT ? void 0 : GT.rafs) && void 0 !== dT ? dT : 0,
            timers: null !== (yT = null === GT || void 0 === GT ? void 0 : GT.timers) && void 0 !== yT ? yT : 0,
            timerGapMs: null !== (rT = null === GT || void 0 === GT ? void 0 : GT.longestGapMs) && void 0 !== rT ? rT : 0
          };
        return this.done(), oT
      }
      show(TT) {
        this.visibleFromMs = TT, this.gap.restart(TT), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(TT) {
        if (null === this.visibleFromMs) return;
        const wT = Math.max(TT - this.visibleFromMs, 0);
        this.visibleMs += wT, this.stepVisibleMs += wT, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function xT(TT, wT) {
      const NT = [
        ["", `boot unshown, ${TT.step}, ended ${TT.end}`], ...wT.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...wT.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === wT.videoAd ? [] : [
          [", ", `ad:${wT.videoAd}`]
        ],
        [", ", `step visible ${(0,dT.m)(TT.stepVisibleMs)}`],
        [", ", `visible ${(0,dT.m)(TT.visibleMs)}`], ...TT.page.split(" ").filter((TT => "" !== TT)).map(((TT, wT) => [0 === wT ? ", " : " ", TT])), [", ", `waited ${(0,dT.m)(TT.waitedMs)}`], ...TT.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, dT.i)(NT)
    }
  },
  39922: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      c: () => oT,
      g: () => YT,
      i: () => rT
    });
    var dT = NT(884),
      yT = NT(3284);

    function rT(TT) {
      const wT = TT.endsWith(dT.l);
      return {
        text: (wT ? TT.slice(0, -dT.l.length) : TT) || null,
        dropsCache: wT
      }
    }
    const xT = "Either your internet isn't working or this is a bug.";

    function YT(TT, wT) {
      const NT = oT(TT);
      return null !== NT.name && "" === dT.c[NT.name].text && null !== wT ? wT : NT.reason
    }
    const GT = "You were removed from the game.";

    function oT(TT) {
      var wT;
      let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const rT = null !== (wT = Object.keys(dT.c).find((wT => dT.c[wT].code === TT))) && void 0 !== wT ? wT : null;
      if (null === rT) return {
        code: TT,
        name: rT,
        reason: null !== NT && void 0 !== NT ? NT : `${xT}\nCode: ${TT}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: YT,
        canReconnect: oT = !1
      } = dT.c[rT], VT = TT === dT.c.outdatedVersion.code || TT === dT.c.loadRecaptchaError.code;
      return {
        code: TT,
        name: rT,
        reason: "" !== YT ? YT : null !== NT && void 0 !== NT ? NT : TT === dT.c.gameOrPluginKick.code ? GT : `Code: ${TT}`,
        canReconnect: oT,
        automaticallyReconnect: (0, yT.u)(TT),
        requiresRefresh: VT
      }
    }
  },
  39863: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT,
      g: () => VT,
      h: () => xT,
      l: () => yT,
      m: () => YT,
      p: () => oT
    });
    class dT extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function yT(TT) {
      return TT instanceof RangeError && /call stack/i.test(TT.message) || TT instanceof Error && "InternalError" === TT.name && /recursion/i.test(TT.message)
    }
    const rT = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function xT(TT) {
      var wT;
      return TT instanceof WebAssembly.RuntimeError || TT instanceof dT || yT(TT) && rT.test(null !== (wT = TT.stack) && void 0 !== wT ? wT : "")
    }

    function YT(TT, wT) {
      if (xT(TT)) throw TT;
      console.error(wT, TT)
    }

    function GT(TT, wT, NT, yT, rT) {
      if (wT % yT !== 0 || wT + NT > TT.byteLength) throw new dT(`${rT}: ${NT} bytes at ${wT}, ${yT}-aligned, outside ${TT.byteLength} bytes of memory`)
    }

    function oT(TT, wT, NT, dT, yT) {
      return 0 === NT ? null : (GT(wT, NT, dT * TT.BYTES_PER_ELEMENT, TT.BYTES_PER_ELEMENT, yT), new TT(wT, NT, dT))
    }

    function VT(TT, wT, NT, dT, yT) {
      return 0 === wT ? null : (GT(TT, wT, NT, dT, yT), new DataView(TT, wT, NT))
    }
  },
  39977: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT
    });
    const dT = {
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
  39837: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => BT,
      e: () => FT,
      g: () => mT,
      k: () => hT
    });
    const dT = 2e3,
      yT = "unavailable";
    let rT = () => Promise.resolve().then((() => NT(2286))),
      xT = null,
      YT = null,
      GT = oT();

    function oT() {
      let TT = () => {};
      return {
        promise: new Promise((wT => {
          TT = () => {
            wT(null)
          }
        })),
        resolve: TT
      }
    }

    function VT() {
      if (null === xT) {
        const TT = rT();
        xT = TT, TT.then((wT => {
          xT === TT && (YT = wT)
        }), (() => {
          xT === TT && (xT = null)
        }))
      }
      return xT
    }

    function hT() {
      VT().catch((() => {}))
    }

    function mT() {
      GT.resolve()
    }

    function WT(TT, wT, NT, dT) {
      if (null === TT) return {
        errorKind: wT,
        fingerprint: yT,
        dedupe: `${wT}|${dT}`
      };
      const {
        fingerprint: rT
      } = TT.clientErrorKey(wT, NT, dT);
      return {
        errorKind: wT,
        fingerprint: rT,
        dedupe: rT
      }
    }

    function BT(TT, wT, NT, dT) {
      return null === YT ? dT ? (hT(), WT(null, TT, wT, NT)) : null : WT(YT, TT, wT, NT)
    }
    async function FT(TT, wT, NT) {
      let yT;
      const rT = new Promise((TT => {
        yT = setTimeout((() => {
          TT(null)
        }), dT)
      }));
      try {
        return WT(await Promise.race([VT(), rT, GT.promise]), TT, wT, NT)
      } catch {
        return WT(null, TT, wT, NT)
      } finally {
        clearTimeout(yT)
      }
    }
  },
  39829: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      BUILT_IN_ANIMATIONS_SITE: () => ww,
      CAMERA_DIRECTOR_SITE: () => Yw,
      CORE_ERRORS_SITE: () => vT,
      EVENT_OVERFLOW_SITE: () => Tw,
      FIRST_VIEW_SITE: () => yw,
      GraphicsLostError: () => oN,
      JOIN_SITE: () => OT,
      LEAVE_SITE: () => CT,
      MAIN_THREAD_SITE: () => rw,
      MODEL_FEED_SITE: () => ZT,
      MODEL_POOL_SITE: () => IT,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => hw,
      NON_FATAL_REPORTS_PER_SESSION: () => iw,
      PIXEL_N_CHANGE_MEASUREMENT: () => ZN,
      PREVIEW_ANIMATIONS_SITE: () => HT,
      QUALITY_STEPS_SITE: () => Gw,
      RENDER_RELOAD_SITE: () => QT,
      REQUEST_DEVICE_SITE: () => xw,
      TEXTURE_NAMES_SITE: () => tT,
      TEXTURE_PACK_FEED_SITE: () => Nw,
      TEXTURE_PACK_SWAP_SITE: () => dw,
      TurnstilePageError: () => uN,
      WASM_LOAD_SITE: () => JT,
      countRenderLost: () => Yd,
      crashError: () => sw,
      crashReportsSettled: () => tw,
      deviceLossFields: () => NN,
      deviceLossWords: () => dd,
      flushCrashReports: () => Zw,
      joinFailureCode: () => fN,
      loadRecoveryCode: () => BN,
      lokiTransport: () => Bw,
      modelFailureCode: () => eN,
      readTrap: () => rN,
      renderLoss: () => xd,
      renderReloadMessage: () => yd,
      reportBootUnshown: () => ON,
      reportCameraDirectorFault: () => HN,
      reportCoreErrors: () => TN,
      reportCrash: () => aw,
      reportDataLoadFailure: () => Wd,
      reportDisconnect: () => bN,
      reportDroppedRequiredLimits: () => RN,
      reportEventOverflow: () => PN,
      reportFirstViewNoTerrain: () => vN,
      reportFirstViewUnshown: () => JN,
      reportGlOpenReload: () => SN,
      reportLightFault: () => sN,
      reportLoadRecovery: () => FN,
      reportLoadReload: () => DN,
      reportMainStall: () => CN,
      reportMemoryShed: () => pN,
      reportModelFailure: () => LN,
      reportModelPoolFailure: () => EN,
      reportModelsModuleRetry: () => iN,
      reportNoBackendRetry: () => mN,
      reportPageJoinFailure: () => XN,
      reportPixelNChange: () => IN,
      reportReconnectGaveUp: () => gN,
      reportRenderRecovery: () => Jw,
      reportRenderReload: () => Vd,
      reportReplayFault: () => QN,
      reportStaleBuildReload: () => Fd,
      reportStoppedCore: () => YN,
      reportTerrainTextureFailure: () => hd,
      reportTexturePackFeedLoadFailure: () => KN,
      reportTexturePackKeptOut: () => jN,
      reportUnstreamedCoreLoad: () => MN,
      reportUnusedSeat: () => lN,
      reportWorkerLost: () => qN,
      reportWorkerStartTimeout: () => tN,
      reportWorldgenGaveUp: () => aN,
      reportWorldgenLoadFailure: () => cN,
      reportWorldgenWorkerLost: () => zN,
      resetCrashReports: () => Qw,
      setCrashAdPreload: () => Xw,
      setCrashBackend: () => kw,
      setCrashCoreRecycles: () => Uw,
      setCrashScreen: () => Dw,
      setCrashTransport: () => Sw,
      showCrash: () => xN,
      showJoinFailure: () => kN,
      showUnsupported: () => VN,
      unknownSkyWords: () => Hw,
      unsupportedCrashScreen: () => hN,
      warmCrashCounts: () => nw
    });
    var dT = NT(741),
      yT = NT(136),
      rT = NT(863),
      xT = NT(1706),
      YT = NT(1561),
      GT = NT(2305),
      oT = NT(918),
      VT = NT(2301),
      hT = NT(6210),
      mT = NT(39837),
      WT = NT(7249),
      BT = NT(39846),
      FT = NT(37141),
      RT = NT(3284),
      ST = NT(37137),
      AT = NT(6385),
      DT = NT(792),
      MT = NT(786),
      uT = NT(3287),
      fT = NT(8851),
      kT = NT(1118),
      XT = NT(39858),
      UT = NT(39890),
      lT = NT(39900),
      bT = NT(39907),
      gT = NT(39910),
      eT = NT(39918),
      LT = NT(39811),
      ET = NT(3207),
      iT = NT(3213),
      cT = NT(39943),
      KT = NT(39898),
      jT = NT(39971),
      PT = NT(39985),
      qT = NT(5776),
      zT = NT(39989),
      sT = NT(39760),
      aT = NT(39548),
      pT = NT(39995);
    const nT = "[bloxd-wasm-client]",
      vT = "coreErrors",
      JT = "wasmLoad",
      OT = "join",
      CT = "leave",
      ZT = "modelFeed",
      IT = "modelWorkerPool",
      tT = "textureNames",
      QT = "renderReload",
      HT = "previewAnimations",
      Tw = "eventOverflow",
      ww = "builtInAnimations",
      Nw = "texturePackFeed",
      dw = "texturePackSwap",
      yw = "firstView",
      rw = "mainThread",
      xw = "requestDevice",
      Yw = "cameraDirector",
      Gw = "qualitySteps",
      ow = 300,
      Vw = 64,
      hw = 8;
    let mw = 0;
    const Ww = new Set,
      Bw = (TT, wT) => {
        const NT = lw[TT.kind],
          dT = {
            backend: Mw,
            adPreload: uw,
            coreRecycles: fw
          };
        if (null === NT) return void Fw(TT, wT, dT, null);
        const yT = (0, mT.d)(NT, TT.message, TT.code, TT.fatal);
        null === yT ? Cw("Loki", (async () => {
          Fw(TT, wT, dT, await (0, mT.e)(NT, TT.message, TT.code))
        })) : Fw(TT, wT, dT, yT)
      };

    function Fw(TT, wT, NT, dT) {
      let {
        backend: yT,
        adPreload: rT,
        coreRecycles: xT
      } = NT;
      const {
        kind: GT,
        code: oT,
        site: hT,
        fatal: mT,
        details: WT
      } = TT;
      if (!mT)
        if (null === dT || (0, VT.e)(dT.errorKind) || Ww.has(dT.dedupe)) {
          if (mw >= hw) return;
          mw++
        } else Ww.add(dT.dedupe);
      const BT = {
        ...WT,
        kind: GT,
        code: oT,
        site: hT,
        fatal: String(mT),
        backend: yT
      };
      rT && (BT.adPreload = "true"), xT > 0 && (BT.coreRecycles = String(xT)), null !== dT && (BT.errorKind = dT.errorKind, BT.fingerprint = dT.fingerprint), wT instanceof Error && "string" === typeof wT.stack && (BT.causeStack = wT.stack.slice(0, 2e3)), (0, YT.qD)(sw(TT, wT), BT)
    }
    let Rw = Bw;

    function Sw(TT) {
      const wT = Rw;
      return Rw = TT, wT
    }
    let Aw = () => {};

    function Dw(TT) {
      const wT = Aw;
      return Aw = TT, wT
    }
    let Mw = "unpicked",
      uw = !1,
      fw = 0;

    function kw(TT) {
      Mw = TT
    }

    function Xw(TT) {
      uw = TT
    }

    function Uw(TT) {
      fw = TT
    }
    const lw = {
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
      bw = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      gw = new Set(["unstreamedLoad"]),
      ew = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function Lw(TT) {
      return ew.has(TT) || gw.has(TT)
    }
    let Ew = !1;
    const iw = 20,
      Kw = new Map;
    let jw = 0,
      Pw = 0;
    const qw = new Set,
      zw = new Set;

    function sw(TT, wT) {
      const NT = Object.assign(new Error(`${TT.code}: ${TT.message}`), {
        name: "WasmClientCrash",
        cause: null !== wT && void 0 !== wT ? wT : void 0
      });
      return wT instanceof Error && wT.stack && (NT.stack = wT.stack), NT
    }

    function aw(TT) {
      var wT, dT;
      const {
        kind: yT,
        code: rT,
        site: xT,
        fatal: YT,
        message: oT,
        error: VT
      } = TT, hT = !1 !== TT.toTransport && !gw.has(yT), mT = !YT && hT && !ew.has(yT), WT = {
        kind: yT,
        code: rT,
        site: xT,
        fatal: YT,
        message: oT,
        details: null !== (wT = TT.details) && void 0 !== wT ? wT : {}
      }, BT = `${rT}@${xT}${void 0===TT.instance?"":`#${TT.instance}`}${YT?"!":""}`, FT = (null !== (dT = Kw.get(BT)) && void 0 !== dT ? dT : 0) + 1;
      if (Kw.set(BT, FT), 1 === FT && (Lw(yT) || Ow((() => {
          const wT = TT.countAs;
          void 0 === wT || qw.has(wT.errorKind) ? (0, GT.j)(yT, rT, oT) : (0, GT.g)(wT.errorKind, wT.code, `${wT.error.name}: ${wT.error.message}`)
        }))), void 0 !== TT.countAs && 1 === FT && vw(TT.countAs), FT > 1 ? 0 === (FT & FT - 1) && Ow((() => {
          console.warn(`${nT} ${rT} at ${xT} reported ${FT} times`)
        })) : mT && jw >= iw ? Ow((() => {
          console.warn(`${nT} ${yT} ${rT} at ${xT}: ${oT} (not sent: the session's ${iw} went)`, WT.details, null !== VT && void 0 !== VT ? VT : "")
        })) : (mT && jw++, function(TT, wT, dT, yT) {
          var rT, xT;
          const {
            kind: YT,
            code: oT,
            site: VT,
            fatal: hT,
            message: mT,
            details: WT
          } = TT;
          Ow((() => {
            (hT ? console.error : console.warn)(`${nT} ${YT} ${oT} at ${VT}: ${mT}`, WT, null !== wT && void 0 !== wT ? wT : "")
          }));
          const BT = bw[YT],
            FT = null !== (rT = null !== (xT = lw[YT]) && void 0 !== xT ? xT : BT) && void 0 !== rT ? rT : null;
          yT || null === FT || pw((async () => {
            const {
              reportCappedWasmFailure: wT,
              reportUncappedWasmFailure: dT,
              reportWasmFailure: yT
            } = await NT.e(259).then((() => NT(37134))), rT = ew.has(YT) ? dT : void 0 === BT ? yT : wT, xT = function(TT) {
              let {
                kind: wT,
                site: NT,
                fatal: dT,
                details: yT
              } = TT;
              if ("crash" !== wT) return;
              return {
                ...yT,
                site: NT,
                fatal: String(dT)
              }
            }(TT), VT = () => {
              void 0 === xT ? rT(FT, mT, oT) : rT(FT, mT, oT, xT)
            };
            Lw(YT) ? (0, GT.b)(VT) : VT()
          }));
          dT && Ow((() => {
            Rw(TT, wT)
          }))
        }(WT, VT, hT, void 0 !== TT.countAs)), YT) {
        var RT;
        const wT = null !== (RT = TT.screen) && void 0 !== RT ? RT : {
          text: (0, PT.g)(WT, !0),
          reload: !0,
          stillBlocked: null
        };
        Ow((() => {
          Aw(wT)
        }))
      }
      return WT
    }

    function pw(TT) {
      Cw("counts", (async () => {
        const {
          peekVisitSessionId: wT
        } = await Promise.resolve().then((() => NT(1205)));
        null !== wT() && (await TT(), Ew = !0)
      }))
    }

    function nw() {
      Promise.all([Promise.resolve().then((() => NT(1205))), NT.e(259).then((() => NT(37134)))]).catch((TT => {
        console.warn(`${nT} the counts' modules didn't load ahead`, TT)
      }))
    }

    function vw(TT) {
      qw.has(TT.errorKind) || (qw.add(TT.errorKind), pw((async () => {
        const {
          reportClientError: wT
        } = await Promise.resolve().then((() => NT(2279)));
        wT(TT.errorKind, TT.error, TT.code, !0, void 0, TT.fields)
      })))
    }

    function Jw(TT, wT) {
      Cw("render_lost", (async () => {
        const [{
          reportClientError: dT
        }, {
          CAPPED_COUNTS_VISIT_CAP: yT
        }] = await Promise.all([Promise.resolve().then((() => NT(2279))), NT.e(259).then((() => NT(37134)))]);
        dT("render_lost", wT, TT, !0, yT)
      }))
    }

    function Ow(TT) {
      try {
        TT()
      } catch (wT) {
        try {
          console.warn(`${nT} could not send a report`, wT)
        } catch {}
      }
    }

    function Cw(TT, wT) {
      try {
        const NT = wT().catch((wT => {
          console.warn(`${nT} could not send the report to ${TT}`, wT)
        })).finally((() => {
          zw.delete(NT)
        }));
        zw.add(NT)
      } catch (NT) {
        console.warn(`${nT} could not send the report to ${TT}`, NT)
      }
    }
    async function Zw(TT) {
      let wT;
      (0, mT.g)();
      const NT = new Promise((NT => {
        wT = setTimeout(NT, TT)
      }));
      await Promise.race([Iw(), NT]), clearTimeout(wT)
    }
    async function Iw() {
      if (await Promise.allSettled([...zw]), Ew) try {
        const {
          flushClientAnalyticsEvents: TT
        } = await Promise.resolve().then((() => NT(1870)));
        await TT()
      } catch (TT) {
        console.warn(`${nT} could not send the counts`, TT)
      }
    }
    async function tw() {
      for (; zw.size > 0;) await Promise.allSettled([...zw])
    }

    function Qw() {
      Kw.clear(), jw = 0, Ew = !1, mw = 0, Ww.clear(), Pw = 0, qw.clear(), (0, BT.z)()
    }

    function Hw(TT) {
      const wT = "object" === typeof TT && null !== TT ? TT.type : TT;
      return "string" !== typeof wT ? "sky not named" : `sky ${JSON.stringify(Array.from(wT).slice(0,Vw).join(""))}`
    }

    function TN(TT, wT, NT, dT) {
      Pw += wT;
      for (const {
          code: YT,
          detail: GT
        }
        of TT) {
        var yT, rT, xT;
        const TT = (0, WT.pe)(YT),
          wT = (0, BT.h)(YT, GT),
          oT = (0, BT.q)(YT, GT),
          VT = wT ? "CORE-RenderLinkPending" : null !== oT ? (0, BT.o)(oT) : `CORE-${TT}`,
          hT = (0, BT.e)(YT, GT),
          mT = null === dT || void 0 === dT ? void 0 : dT(YT, GT),
          RT = void 0 !== (null === hT || void 0 === hT ? void 0 : hT.gpuDetails),
          ST = RT ? null === (yT = (0, MT.z)()) || void 0 === yT ? void 0 : yT.renderer : void 0,
          AT = RT ? ` ${(0,BT.t)()}` : "",
          DT = Array.from([ST && `gpu ${(0,FT.c)(ST)}`, mT].filter(Boolean).join("; ")).slice(0, ow).join(""),
          uT = `core error ${TT}${null!==(rT=null===hT||void 0===hT?void 0:hT.words)&&void 0!==rT?rT:""}${AT}${DT?`: ${DT}`:""}`,
          fT = {
            errorCode: String(YT),
            detail: String(GT),
            droppedBefore: String(Pw),
            wasmBuild: NT.wasm,
            clientVersion: NT.client,
            ...null === hT || void 0 === hT ? void 0 : hT.gpuDetails,
            ...NN(YT, GT)
          };
        (0, BT.k)(YT, GT) ? Ow((() => {
          console.info(`${nT} coreError ${VT}: ${uT} (not sent: a session's underwater twins note, no failure)`, fT)
        })): null !== hT && (0, BT.y)(hT) ? Ow((() => {
          console.warn(`${nT} coreError ${VT}: ${uT} (not sent: the session's render warnings of its kind went)`, fT)
        })) : wN(YT) ? Ow((() => {
          console.warn(`${nT} coreError ${VT}: ${uT} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, fT)
        })) : aw({
          kind: wT || "recovered" === oT ? "recovered" : yN(YT, GT),
          code: VT,
          site: vT,
          fatal: !1,
          message: uT,
          details: fT,
          instance: null !== (xT = null === hT || void 0 === hT ? void 0 : hT.instance) && void 0 !== xT ? xT : dN(YT, GT)
        })
      }
    }

    function wN(TT) {
      if (TT !== WT.F.AudioUnknownSound && TT !== WT.F.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: wT,
        lobbyName: NT
      } = (0, xT.e)();
      return null !== wT && (!!(0, dT.l)(wT) || TT === WT.F.AudioUnknownSound && (0, yT.g)(wT, NT))
    }

    function NN(TT, wT) {
      if (TT !== WT.F.RenderDeviceLost) return;
      const NT = wT >>> WT.N.LINKS_IN_FLIGHT_SHIFT & WT.N.LINKS_IN_FLIGHT_MAX,
        dT = wT >>> WT.N.OLDEST_LINK_SHIFT & WT.N.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(NT),
        oldestLinkMs: String(dT * WT.N.OLDEST_LINK_UNIT_MS)
      }
    }

    function dN(TT, wT) {
      return TT === WT.F.RenderDeviceLost && 0 !== (wT & WT.N.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function yN(TT, wT) {
      return TT === WT.F.JobsHeapGaveUp ? "meshHeap" : (0, BT.i)(TT, wT) ? "linksReadAfterView" : (0, BT.f)(TT, wT) ? "linkCensus" : "coreError"
    }

    function rN(TT) {
      return (0, zT.g)(TT instanceof sT.c ? TT.trap : TT, ET.C, ET.bb)
    }

    function xN(TT, wT, NT) {
      return GN(TT, wT, NT, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function YN(TT, wT, NT) {
      return GN(TT, wT, NT, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function GN(TT, wT, NT, dT, yT) {
      let {
        memoryDetails: rT = {},
        memoryStep: xT
      } = dT;
      const {
        code: YT,
        details: GT,
        message: oT
      } = (0, XT.M)(TT, wT), VT = [];
      Object.assign(GT, (0, aT.b)(TT.error)), null !== NT && (GT.trapKind = NT.kind, null !== NT.panic && (GT.panic = (0, zT.e)(NT.panic)), NT.refusedBytes > 0 && (GT.refusedAllocation = String(NT.refusedBytes)), VT.push((0, zT.k)(NT.kind, NT.refusedBytes))), void 0 !== xT && VT.push(`memory=${xT}`);
      const hT = TT.error instanceof oN;
      return aw({
        kind: "crash",
        code: YT,
        site: TT.site,
        fatal: yT,
        message: [...VT, oT].join("; "),
        details: {
          ...GT,
          ...rT,
          ...void 0 === xT ? {} : {
            memoryStep: xT
          }
        },
        error: TT.error,
        screen: hT ? hN("graphicsLost") : void 0
      })
    }
    class oN extends Error {}

    function VN(TT, wT, NT) {
      return aw({
        kind: "unsupported",
        code: wT,
        site: JT,
        fatal: !0,
        message: NT,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: TT,
          status: wT
        },
        screen: hN(TT)
      })
    }

    function hN(TT) {
      const wT = (0, rT.z)(DT.siteUsed),
        NT = (0, PT.v)(TT, wT),
        dT = "noContext" === TT || "graphicsLost" === TT ? (0, PT.o)(TT, wT) : null;
      return {
        text: NT,
        reload: "general:tryAgain" === NT.confirm,
        stillBlocked: dT
      }
    }

    function mN(TT, wT, NT) {
      return aw({
        kind: "recovered",
        code: "reprobed" === TT ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: JT,
        fatal: !1,
        message: NT,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: wT,
          step: TT
        }
      })
    }
    const WN = 9;

    function BN(TT) {
      const wT = "recovered" === TT.outcome ? "recovered" : "gave_up",
        NT = "load" === TT.step ? `wasm_load_${wT}${TT.oom?"_oom":""}` : `no_context_${wT}`;
      return "recovered" === TT.outcome ? `${NT}_t${Math.min(TT.tries,WN)}` : "load" === TT.step ? `${NT}_${TT.stage}` : NT
    }

    function FN(TT) {
      const {
        step: wT,
        outcome: NT,
        tries: dT,
        detail: yT,
        details: rT = {}
      } = TT, xT = "load" === TT.step ? {
        stage: TT.stage,
        ...TT.oom ? {
          oom: "true"
        } : {}
      } : {};
      return aw({
        kind: "recovered",
        code: BN(TT),
        site: JT,
        fatal: !1,
        message: yT,
        details: {
          ...rT,
          step: wT,
          outcome: NT,
          tries: String(dT),
          ...xT
        }
      })
    }

    function RN(TT) {
      return aw({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: xw,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: TT.join(",")
        }
      })
    }

    function SN(TT) {
      return aw({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: JT,
        fatal: !1,
        message: TT
      })
    }
    const AN = "reload=wasm";

    function DN(TT, wT, NT) {
      return aw({
        kind: "unsupported",
        code: wT,
        site: JT,
        fatal: !1,
        message: [AN, NT].join("; "),
        details: {
          cause: TT,
          status: wT,
          fallback: "wasmReload"
        }
      })
    }

    function MN() {
      const {
        code: TT,
        message: wT
      } = qT.c;
      return aw({
        kind: "unstreamedLoad",
        code: TT,
        site: JT,
        fatal: !1,
        message: wT
      })
    }
    class uN extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function fN(TT) {
      return TT instanceof gT.n ? 0 === TT.code ? "JOIN-matchmake" : `JOIN-${TT.code}` : TT instanceof gT.d ? 0 === TT.code ? `JOIN-${TT.stage}` : `JOIN-${TT.stage}-${TT.code}` : TT instanceof bT.e ? "JOIN-gameCode" : TT instanceof uN ? "JOIN-turnstilePage" : TT instanceof gT.z ? "JOIN-trafficCheck" : TT instanceof fT.f ? "JOIN-timeout" : "JOIN-network"
    }

    function kN(TT, wT) {
      const NT = (0, aT.f)(TT),
        dT = {
          wasmBuild: wT.wasm,
          clientVersion: wT.client
        },
        yT = TT instanceof uN ? {
          text: (0, PT.r)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        rT = (0, eT.e)(TT),
        xT = "expected" !== rT;
      return aw({
        kind: "join",
        code: fN(TT),
        site: OT,
        fatal: !0,
        message: NT,
        details: dT,
        error: TT,
        screen: yT,
        toTransport: xT,
        instance: rT
      })
    }

    function XN(TT, wT, NT) {
      var dT;
      const yT = (0, eT.e)(TT),
        rT = {
          cause: (TT instanceof gT.d || TT instanceof gT.n) && null !== (dT = TT.serverText) && void 0 !== dT ? dT : "",
          sinceJoinStart: (0, uT.c)(NT.sinceJoinStartMs),
          game: NT.game,
          ...(0, uT.e)(),
          wasmBuild: wT.wasm,
          clientVersion: wT.client
        };
      return aw({
        kind: "pageJoin",
        code: fN(TT),
        site: OT,
        fatal: !1,
        message: (0, aT.f)(TT),
        details: rT,
        error: TT,
        toTransport: "unrecognised" === yT,
        instance: yT
      })
    }
    const UN = {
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

    function lN(TT, wT) {
      let {
        unused: NT,
        answered: dT,
        eC: yT
      } = TT;
      const {
        code: rT,
        message: xT
      } = UN[NT], YT = {
        unused: NT,
        answered: String(dT),
        eC: String(yT),
        wasmBuild: wT.wasm,
        clientVersion: wT.client
      };
      return aw({
        kind: "seat",
        code: rT,
        site: OT,
        fatal: !1,
        message: xT,
        details: YT
      })
    }

    function bN(TT, wT, NT) {
      var dT;
      let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (dT = TT.name) && void 0 !== dT ? dT : String(TT.code);
      const rT = {
          closeCode: String(TT.code),
          recognised: String(null !== TT.name),
          closeReason: NT.closeReason,
          sinceJoined: (0, uT.c)(NT.sinceJoinedMs),
          game: NT.game,
          ...(0, uT.e)(),
          wasmBuild: wT.wasm,
          clientVersion: wT.client
        },
        xT = null === TT.name && !(0, uT.d)(TT.code);
      return aw({
        kind: "disconnect",
        code: yT,
        site: CT,
        fatal: !1,
        message: "Left room",
        details: rT,
        toTransport: xT
      })
    }

    function gN(TT, wT) {
      const NT = {
        ...(0, RT.A)(TT),
        wasmBuild: wT.wasm,
        clientVersion: wT.client
      };
      return aw({
        kind: "disconnect",
        code: `reconnect-${(0,RT.y)(TT)}`,
        site: OT,
        fatal: !1,
        message: "Reconnect failed",
        details: NT
      })
    }

    function eN(TT) {
      return TT.error instanceof iT.g ? `MODEL-${TT.error.status}` : TT.error instanceof cT.i ? "MODEL-ring" : "MODEL-network"
    }

    function LN(TT, wT) {
      const NT = eN(TT),
        dT = `model file ${TT.file} ${TT.startup?"(startup) ":""}could not load`,
        yT = {
          file: String(TT.file),
          url: TT.url,
          wasmBuild: wT.wasm,
          clientVersion: wT.client
        };
      return aw({
        kind: TT.startup ? "model" : "modelLate",
        code: NT,
        site: ZT,
        fatal: TT.startup,
        message: dT,
        details: yT,
        error: TT.error
      })
    }

    function EN(TT, wT) {
      const NT = {
        wasmBuild: wT.wasm,
        clientVersion: wT.client
      };
      return aw({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: IT,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: NT,
        error: TT
      })
    }

    function iN(TT, wT, NT) {
      const dT = {
        delayMs: String(wT),
        wasmBuild: NT.wasm,
        clientVersion: NT.client
      };
      TT instanceof iT.g && (dT.status = String(TT.status));
      return aw({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: IT,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: dT,
        error: TT
      })
    }

    function cN(TT, wT) {
      const NT = {
        wasmBuild: wT.wasm,
        clientVersion: wT.client
      };
      return aw({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: XT.H,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: NT,
        error: TT
      })
    }

    function KN(TT, wT) {
      const NT = {
        wasmBuild: wT.wasm,
        clientVersion: wT.client
      };
      return aw({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Nw,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: NT,
        error: TT
      })
    }

    function jN(TT, wT, NT, dT) {
      const yT = {
        wasmBuild: dT.wasm,
        clientVersion: dT.client
      };
      return aw({
        kind: "texturePackKeptOut",
        code: (0, hT.e)("wasm", TT, wT),
        site: dw,
        fatal: !1,
        message: wT.detail,
        details: yT,
        error: NT
      })
    }

    function PN(TT, wT) {
      const {
        frames: NT,
        acks: dT,
        mask: yT,
        outcome: rT
      } = TT, xT = {
        frames: String(NT),
        acks: String(dT),
        mask: String(yT),
        outcome: null !== rT && void 0 !== rT ? rT : "resynced",
        wasmBuild: wT.wasm,
        clientVersion: wT.client
      };
      return aw({
        kind: "recovered",
        code: "rejoined" === rT ? "CORE-eventOverflowRejoin" : "failed" === rT ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Tw,
        fatal: !1,
        message: `the event buffer refused records in ${NT} frames`,
        details: xT
      })
    }

    function qN(TT, wT, NT) {
      return aw({
        kind: "recovered",
        code: "CORE-workerLost",
        site: TT,
        fatal: !1,
        message: `a ${TT} worker was lost`,
        details: {
          reason: wT,
          wasmBuild: NT.wasm,
          clientVersion: NT.client
        }
      })
    }

    function zN(TT, wT, NT, dT) {
      const yT = {
          reason: TT,
          pageBuild: dT.build,
          pageAgeMin: String(Math.floor(dT.ageMs / 6e4)),
          wasmBuild: NT.wasm,
          clientVersion: NT.client
        },
        rT = wT ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return aw({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: XT.H,
        fatal: !1,
        message: rT,
        details: yT
      })
    }

    function sN(TT, wT, NT) {
      const dT = {
        wasmBuild: NT.wasm,
        clientVersion: NT.client
      };
      return aw({
        kind: "recovered",
        code: TT,
        site: XT.s,
        fatal: !1,
        message: wT,
        details: dT
      })
    }

    function aN(TT, wT) {
      const NT = {
        lastReason: TT,
        wasmBuild: wT.wasm,
        clientVersion: wT.client
      };
      return aw({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: XT.H,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: NT
      })
    }

    function pN(TT, wT, NT) {
      return aw({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: XT.p,
        fatal: !1,
        message: `${(0,LT.t)(TT)}: the session shed load`,
        details: {
          cause: TT,
          ...wT,
          wasmBuild: NT.wasm,
          clientVersion: NT.client
        }
      })
    }

    function nN(TT, wT, NT, dT) {
      var yT, rT;
      return {
        game: TT,
        cause: wT,
        census: null === NT ? "none" : JSON.stringify(NT),
        gpu: null !== (yT = null === (rT = (0, MT.z)()) || void 0 === rT ? void 0 : rT.renderer) && void 0 !== yT ? yT : "",
        browser: (0, BT.t)(),
        wasmBuild: dT.wasm,
        clientVersion: dT.client
      }
    }

    function vN(TT, wT, NT, dT) {
      const yT = (0, BT.x)(),
        rT = {
          ...nN(TT, wT, NT, dT),
          renderWarned: String(yT)
        },
        xT = `first view drew no whole terrain in ${KT.d/1e3} s, ${wT}${yT?", render warned":""}`;
      return aw({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: yw,
        fatal: !1,
        message: xT,
        details: rT
      })
    }

    function JN(TT, wT, NT, dT, yT) {
      const rT = {
          ...nN(TT, NT.cause, dT, yT),
          waitedMs: String(Math.round(wT.waitedMs)),
          visibleMs: String(Math.round(wT.visibleMs)),
          drawnMs: String(Math.round(wT.drawnMs)),
          frames: String(wT.frames),
          renderPending: String(NT.renderPending),
          viewWait: null === NT.wait ? "none" : NT.wait.slice(0, 6).join(",")
        },
        xT = (0, UT.l)(wT, NT);
      return aw({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: yw,
        fatal: !1,
        message: xT,
        details: rT
      })
    }

    function ON(TT, wT, NT, dT) {
      var yT, rT;
      const xT = {
          game: TT,
          step: wT.step,
          end: wT.end,
          matchmaking: String(NT.matchmaking),
          pack: String(NT.pack),
          videoAd: NT.videoAd,
          stepVisibleMs: String(Math.round(wT.stepVisibleMs)),
          visibleMs: String(Math.round(wT.visibleMs)),
          stepWaitedMs: String(Math.round(wT.stepWaitedMs)),
          waitedMs: String(Math.round(wT.waitedMs)),
          hides: String(wT.hides),
          seenMs: String(Math.round(wT.seenMs)),
          rafs: String(wT.rafs),
          timers: String(wT.timers),
          timerGapMs: String(Math.round(wT.timerGapMs)),
          gpu: null !== (yT = null === (rT = (0, MT.z)()) || void 0 === rT ? void 0 : rT.renderer) && void 0 !== yT ? yT : "",
          browser: (0, BT.t)(),
          wasmBuild: dT.wasm,
          clientVersion: dT.client
        },
        YT = (0, lT.i)(wT, NT);
      return aw({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: yw,
        fatal: !1,
        message: YT,
        details: xT
      })
    }

    function CN(TT, wT, NT, dT, yT) {
      const rT = (0, ST.g)(),
        xT = (0, ST.d)(TT, wT, NT, dT, rT),
        YT = {
          gpuModel: rT,
          wasmBuild: yT.wasm,
          clientVersion: yT.client
        };
      return aw({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: rw,
        fatal: !1,
        message: xT,
        details: YT
      })
    }
    const ZN = "pixel_n_change";

    function IN(TT, wT, NT, dT) {
      const yT = "CORE-pixelNChange";
      (0, YT.logClientMeasurement)(ZN, dT, {
        ...NT,
        code: yT,
        message: wT
      });
      const rT = {
        ...NT,
        ...Object.fromEntries(Object.entries(dT).map((TT => {
          let [wT, NT] = TT;
          return [wT, String(NT)]
        })))
      };
      return aw({
        kind: "pixelNChange",
        code: yT,
        site: Gw,
        fatal: !1,
        message: wT,
        details: rT,
        instance: TT,
        toTransport: !1
      })
    }

    function tN(TT, wT, NT) {
      return aw({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: TT,
        fatal: !1,
        message: `a ${TT} worker did not start`,
        details: {
          waitedMs: String(Math.round(wT)),
          wasmBuild: NT.wasm,
          clientVersion: NT.client
        }
      })
    }

    function QN(TT, wT, NT) {
      return aw({
        kind: "recovered",
        code: "CORE-replayFault",
        site: TT,
        fatal: !1,
        message: `the replay's ${TT} failed`,
        details: {
          wasmBuild: NT.wasm,
          clientVersion: NT.client
        },
        error: wT
      })
    }

    function HN(TT, wT) {
      const NT = {
          wasmBuild: wT.wasm,
          clientVersion: wT.client
        },
        dT = TT instanceof Error ? TT.message : String(TT);
      return aw({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Yw,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: NT,
        instance: dT,
        error: TT
      })
    }
    const Td = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function wd(TT) {
      if (0 === TT) return "none";
      const wT = [60, 600, 3600].find((wT => TT < wT));
      return void 0 === wT ? "ge3600" : `lt${wT}`
    }

    function Nd(TT, wT) {
      return null === TT ? "unbound" : (0, AT.j)(wT - TT)
    }

    function dd(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (TT & WT.N.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (TT & WT.N.LINKS_RUNNING) ? "links running" : "", `frames ${(0,FT.c)(wd(TT&WT.N.FRAMES))}`, `up ${(0,FT.c)(Nd(wT,NT))}`].filter(Boolean).join(", ")
    }

    function yd(TT, wT, NT) {
      const dT = "lost" === wT && void 0 !== NT ? ` (${NT})` : "";
      return `the ${TT} ${Td[wT]}${dT}`
    }
    const rd = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function xd(TT, wT, NT, dT) {
      var yT;
      let {
        restoreLost: rT = !1,
        adapterRemembered: xT = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, YT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const GT = null === NT || void 0 === NT ? void 0 : NT.message,
        oT = "pipeline_failed" === wT ? wT : NT instanceof kT.g ? "timeout" : (0, AT.o)("frames_refused" === wT, "string" === typeof GT ? GT : ""),
        VT = null === dT.boundAtMs ? "unbound" : `up${(0,AT.f)(YT-dT.boundAtMs)}`,
        hT = null === dT.adapter ? "no adapter" : (0, AT.l)(dT.adapter),
        mT = `${!0===dT.indirectHangs?" ih":""}${!0===dT.restoresSkipped?" nr":""}${rT?" rl":""}${xT?" ar":""}`,
        WT = `${oT} ${(0,kT.i)()?"hidden":"visible"} ${VT}${mT} ${hT}`;
      if ("webgpu" !== TT || "lost" !== wT && "frames_refused" !== wT) return {
        detail: WT,
        count: void 0
      };
      return {
        detail: WT,
        count: {
          errorKind: "render_lost",
          error: new Error(WT),
          code: (0, AT.u)(oT, null !== (yT = dT.boundAtMs) && void 0 !== yT ? yT : YT, YT).code,
          fields: {
            renderBackend: pT.b.webgpu
          }
        }
      }
    }

    function Yd(TT, wT, NT) {
      const {
        count: dT
      } = xd("webgpu", TT, wT, NT);
      void 0 !== dT && vw(dT)
    }
    const Gd = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function od(TT) {
      var wT;
      return null !== (wT = TT instanceof Error ? TT.reason : void 0) && void 0 !== wT ? wT : ""
    }

    function Vd(TT, wT, dT) {
      var yT, rT, xT, YT, GT;
      let {
        from: VT,
        cause: hT = "lost",
        restoreLost: mT = !1,
        adapterRemembered: WT = !1,
        error: RT,
        context: ST = rd,
        session: MT = Gd
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, uT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: fT,
        count: kT
      } = xd(TT, hT, RT, ST, {
        restoreLost: mT,
        adapterRemembered: WT
      }, uT), XT = {
        reloadFrom: null !== VT && void 0 !== VT ? VT : "",
        losses: String(wT),
        cause: hT,
        detail: fT,
        vendor: null !== (yT = null === (rT = ST.adapter) || void 0 === rT ? void 0 : rT.vendor) && void 0 !== yT ? yT : "",
        architecture: null !== (xT = null === (YT = ST.adapter) || void 0 === YT ? void 0 : YT.architecture) && void 0 !== xT ? xT : "",
        indirectHangs: String(ST.indirectHangs),
        restoresSkipped: String(ST.restoresSkipped),
        restoreLost: String(mT),
        adapterRemembered: String(WT),
        lossReason: od(RT),
        samples: String(MT.samples),
        sunShadows: String(MT.sunShadows),
        renderDistance: String(MT.renderDistance),
        gpuFamily: null !== (GT = (0, oT.f)()) && void 0 !== GT ? GT : "",
        browser: (0, BT.t)(),
        siteUsed: DT.siteUsed,
        wasmBuild: dT.wasm,
        clientVersion: dT.client
      }, UT = "webgpu" !== TT && void 0 !== VT ? function(TT, wT, NT, dT) {
        return `: ${TT}, ${wT?"restore lost":"not restored"}, up ${(0,FT.c)(Nd(NT,dT))}`
      }(VT, mT, ST.boundAtMs, uT) : "", lT = `${yd(TT,hT)}${UT}`, bT = aw({
        kind: "recovered",
        code: "CORE-renderLost",
        site: QT,
        fatal: !1,
        message: lT,
        details: XT,
        error: RT,
        countAs: kT
      });
      return Cw("ga", (async () => {
        const {
          logError: wT
        } = await Promise.resolve().then((() => NT(5512))), dT = `${AT.e["webgpu"===TT?"WebGPU":"WebGL2"]}\n Error: ${fT}`;
        wT("warning", dT), wT("error", dT)
      })), bT
    }

    function hd(TT, wT) {
      var NT, dT;
      const yT = null === TT.name ? "TEXTURE-sources" : null === TT.url ? "TEXTURE-nourl" : TT.error instanceof jT.c ? `TEXTURE-${TT.error.status}` : "TEXTURE-network",
        rT = null === TT.name ? "terrain textures could not load" : `terrain texture ${TT.name} could not load`,
        xT = {
          texture: null !== (NT = TT.name) && void 0 !== NT ? NT : "",
          url: null !== (dT = TT.url) && void 0 !== dT ? dT : "",
          wasmBuild: wT.wasm,
          clientVersion: wT.client
        };
      return aw({
        kind: "terrainTexture",
        code: yT,
        site: XT.D,
        fatal: !1,
        message: rT,
        details: xT,
        error: TT.error
      })
    }
    const md = {
      previewAnimations: {
        site: HT,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: ww,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Wd(TT, wT, NT, dT) {
      const {
        site: yT,
        prefix: rT,
        name: xT
      } = md[TT], {
        stage: YT,
        error: GT
      } = NT;
      return aw({
        kind: TT,
        code: "decode" === YT ? null === GT ? `${rT}-decode` : `${rT}-trap` : GT instanceof iT.g ? `${rT}-${GT.status}` : `${rT}-network`,
        site: yT,
        fatal: !1,
        message: "decode" === YT ? `${xT} did not decode` : `${xT} could not load`,
        details: {
          url: wT,
          wasmBuild: dT.wasm,
          clientVersion: dT.client
        },
        error: GT
      })
    }
    const Bd = "staleBuild";

    function Fd(TT, wT, NT) {
      const dT = {
          failedSite: TT.site,
          url: TT.url,
          from: TT.from,
          sameBuild: String(TT.from === wT),
          reloadMs: String(Math.max(0, Date.now() - TT.at)),
          wasmBuild: NT.wasm,
          clientVersion: NT.client
        },
        yT = `reloaded into a newer build after ${TT.site} failed to load: ${TT.error}`;
      return aw({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Bd,
        fatal: !1,
        message: yT,
        details: dT
      })
    }
  },
  39950: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      g: () => rT,
      i: () => xT
    });
    var dT = NT(39539);
    const yT = {
      horizontal: 2,
      vertical: 2
    };

    function rT(TT) {
      return TT()
    }

    function xT(TT, wT) {
      return null === wT ? TT : {
        horizontal: Math.min(TT.horizontal, wT.horizontal),
        vertical: Math.min(TT.vertical, wT.vertical)
      }
    }
    class YT {
      constructor(TT, wT, NT, dT) {
        let rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = TT, this.signals = wT, this.clock = NT, this.onCeiling = dT, this.log = rT, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = TT => this.pacing() || this.held ? new Promise(((wT, NT) => {
          this.queue.push((() => {
            let dT;
            try {
              dT = TT()
            } catch (yT) {
              dT = Promise.reject(yT)
            }
            return dT.then(wT, NT)
          })), this.pump()
        })) : TT(), this.ceiling = TT ? {
          ...yT
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const TT = this.reachableTarget();
        this.setCeiling(null !== TT && GT(yT, TT) ? null : {
          ...yT
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (TT ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(TT) {
        this.target = {
          ...TT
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
          generation: TT
        } = this;
        return wT => TT !== this.generation ? new Promise((() => {})) : this.pace(wT)
      }
      check() {
        if (null === this.joinedAt) return;
        const TT = this.clock.now(),
          wT = TT - this.joinedAt,
          NT = wT >= 36e4,
          dT = NT ? !this.gcHigh() : this.calm();
        wT >= 3e4 && this.signals.markBaseline(), TT - this.lastLogAt >= 3e4 && (this.lastLogAt = TT, this.logState(wT)), !this.loadsReleased && wT >= 18e4 && dT && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(wT/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: yT
        } = this, rT = this.reachableTarget(), xT = this.signals.sheds() > this.shedsAtJoin;
        if (xT && null !== yT && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(wT/1e3)} s after the join`)), null !== yT && null !== rT && !xT && dT && wT >= 9e4 && TT - this.lastStepAt >= 3e4) {
          var YT;
          const dT = function(TT, wT) {
            return TT.horizontal < wT.horizontal ? {
              horizontal: TT.horizontal + 1,
              vertical: TT.vertical
            } : TT.vertical < wT.vertical ? {
              horizontal: TT.horizontal,
              vertical: TT.vertical + 1
            } : null
          }(yT, rT);
          null === dT ? (this.lastStepAt = TT, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(wT/1e3)} s after the join`)) : (NT || (null !== (YT = this.signals.headroomBytes()) && void 0 !== YT ? YT : 1) > 0) && (this.lastStepAt = TT, this.rings++, this.setCeiling(GT(dT, rT) ? null : dT), this.log(`ring ${this.rings} up: render distance [${dT.horizontal}, ${dT.vertical}] of [${rT.horizontal}, ${rT.vertical}], ${Math.round(wT/1e3)} s after the join${NT?" (backstop)":""}`))
        }
        var oT;
        if (this.loadsReleased && (null === this.ceiling || xT)) return this.log(`done ${Math.round(wT/1e3)} s after the join: rings ${this.rings}`), null === (oT = this.stopCheck) || void 0 === oT || oT.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var TT;
        null === (TT = this.stopCheck) || void 0 === TT || TT.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(TT) {
        const wT = this.signals.gc(),
          NT = this.signals.headroomBytes(),
          yT = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(TT/1e3)} s: rings ${this.rings}, ceiling ${yT}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===wT?"-":wT.full30s}${!0===(null===wT||void 0===wT?void 0:wT.high)?" high":""}, headroom ` + (null === NT ? "-" : `${Math.round(NT/dT.h)} MiB`))
      }
      snapshot() {
        var TT, wT;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (TT = null === (wT = this.ceiling) || void 0 === wT ? void 0 : wT.horizontal) && void 0 !== TT ? TT : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const TT = this.signals.gc();
        return null === TT || TT.full30s <= 1 && !TT.high
      }
      gcHigh() {
        var TT;
        return !0 === (null === (TT = this.signals.gc()) || void 0 === TT ? void 0 : TT.high)
      }
      setCeiling(TT) {
        this.ceiling = TT, this.onCeiling(null === TT ? null : {
          ...TT
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var TT, wT, NT;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (TT = this.stopCheck) || void 0 === TT || TT.call(this), this.stopCheck = null, null !== this.ceiling && (wT = this.ceiling, NT = yT, wT.horizontal === NT.horizontal && wT.vertical === NT.vertical) || this.setCeiling({
          ...yT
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
        const TT = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!TT || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const TT = this.clock.now();
            if (this.pressureSince ??= TT, TT - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const TT = this.queue.shift();
          if (void 0 === TT) return;
          this.start(TT)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var TT;
        null === (TT = this.stopPump) || void 0 === TT || TT.call(this), this.stopPump = null
      }
      start(TT) {
        this.running++;
        const {
          generation: wT
        } = this;
        let NT = !1,
          dT = null;
        const yT = () => {
          var TT;
          NT || (NT = !0, null === (TT = dT) || void 0 === TT || TT(), wT === this.generation && (this.running--, this.pump()))
        };
        dT = this.clock.after(1e4, yT), TT().finally(yT)
      }
    }

    function GT(TT, wT) {
      return wT.horizontal <= TT.horizontal && wT.vertical <= TT.vertical
    }
  },
  39898: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT,
      d: () => yT,
      g: () => xT,
      k: () => GT
    });
    var dT = NT(7252);
    const yT = 3e4,
      rT = 900;

    function xT(TT, wT) {
      const NT = null === TT ? 0 : wT - TT;
      return NT <= rT ? NT : 0
    }
    class YT {
      constructor(TT) {
        this.Kh = TT, this.waitedMs = 0, this.lastMs = null
      }
      frame(TT, wT) {
        return !!wT || (this.waitedMs += xT(this.lastMs, TT), this.lastMs = TT, !(this.waitedMs < yT) && (this.Kh(), !0))
      }
    }

    function GT(TT, wT) {
      return 0 === (TT & dT.ab.ChunkRequested) ? "no_chunk_request" : 0 === (TT & dT.ab.ChunkStored) ? "chunk_not_stored" : 0 === (TT & dT.ab.MeshLanded) ? "not_meshed" : null === wT ? "no_frame_drawn" : 0 === wT.terrainParts ? "no_terrain_parts" : wT.terrainCompiling > 0 ? "terrain_compiling" : wT.terrainOpaque + wT.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39890: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      f: () => xT,
      i: () => hT,
      l: () => VT,
      m: () => oT
    });
    var dT = NT(869),
      yT = NT(39898);
    const rT = ["view", "startup", "skipped"];

    function xT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
      return 0 === TT.clientWidth || 0 === TT.clientHeight || 0 === wT.width || 0 === wT.height
    }

    function YT(TT) {
      if (null === TT) return "none";
      const [wT, NT, dT, yT] = TT, rT = [
        ["link", wT],
        ["terrain", NT],
        ["held", dT],
        ["other", yT]
      ];
      let xT = "none",
        YT = 0;
      for (const [GT, oT] of rT) oT > YT && (xT = GT, YT = oT);
      return xT
    }
    class GT {
      constructor(TT) {
        this.gap = TT, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(TT, wT) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = TT, wT || this.pageShown(TT))
      }
      pageShown(TT) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = TT, this.gap.restart(TT))
      }
      animationFrame(TT, wT, NT) {
        !this.open || null === this.visibleFromMs || TT <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === wT ? this.gap.paced() : "skipped" === wT ? this.undrawn.skipped++ : "none" === wT && this.undrawn[NT ? "startup" : "view"]++)
      }
      frame(TT) {
        this.open && (this.drawnMs += (0, yT.g)(this.lastFrameMs, TT), this.lastFrameMs = TT, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(TT, wT) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === TT) return this.gap.stop(), null;
        const NT = null === this.visibleFromMs ? null : this.gap.words(!1, wT);
        return this.gap.stop(), {
          end: TT,
          waitedMs: Math.max(wT - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(wT - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: NT
        }
      }
    }

    function oT(TT) {
      return TT < 5e3 ? "brief" : TT < 15e3 ? "short" : TT < 6e4 ? "long" : "very_long"
    }

    function VT(TT, wT) {
      var NT, dT;
      const yT = [...null === TT.page ? [] : TT.page.split(" "), ...rT.filter((wT => TT.undrawn[wT] > 0)).map((TT => `undrawn:${TT}`)), ...wT.canvasEmpty ? ["canvas:empty"] : []];
      return hT([
        ["", `first view unshown, ${wT.cause}, ended ${TT.end}`],
        [", ", 0 === TT.visibleMs ? "visible none" : `visible ${oT(TT.visibleMs)}`],
        [", ", 0 === TT.frames ? "no frames" : `drew ${oT(TT.drawnMs)}`], ...yT.map(((TT, wT) => [0 === wT ? ", " : " ", TT])), [", ", `waited ${oT(TT.waitedMs)}`],
        [", ", wT.bound ? "bound" : "unbound"], ...wT.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", wT.startupLoaded ? "startup in" : "startup out"],
        [", ", wT.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${YT(wT.wait)}${(null!==(NT=null===(dT=wT.wait)||void 0===dT?void 0:dT[4])&&void 0!==NT?NT:0)>0?" gapped":""}`]
      ])
    }

    function hT(TT) {
      let wT = "";
      for (const [NT, yT] of TT) {
        const TT = wT + NT + yT;
        if (TT.length > dT.fb) break;
        wT = TT
      }
      return wT
    }
  },
  39907: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      i: () => ST,
      k: () => FT,
      m: () => RT,
      n: () => mT,
      o: () => WT,
      q: () => VT,
      t: () => hT,
      u: () => BT
    });
    class dT extends Error {
      constructor(TT) {
        super(`the join's code did not load: ${TT instanceof Error?TT.message:String(TT)}`, {
          cause: TT
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === TT || void 0 === TT ? void 0 : TT.request
      }
    }
    let yT = null,
      rT = null,
      xT = null;
    const YT = [];
    let GT = null;

    function oT(TT, wT) {
      try {
        TT(wT)
      } catch (NT) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", NT)
      }
    }

    function VT() {
      return GT
    }

    function hT(TT) {
      null === GT ? YT.push(TT) : oT(TT, GT)
    }

    function mT(TT) {
      return yT ??= Promise.all([NT.e(132), NT.e(97), NT.e(196), NT.e(104), NT.e(239), NT.e(266), NT.e(130), NT.e(285), NT.e(125), NT.e(322), NT.e(323), NT.e(118), NT.e(263), NT.e(107), NT.e(56), NT.e(122), NT.e(205), NT.e(304), NT.e(153), NT.e(324), NT.e(79)]).then((() => NT(44050))).then((wT => {
        wT.loadAudio(TT), GT = wT;
        for (const TT of YT.splice(0)) oT(TT, wT);
        return wT
      })).catch((TT => {
        throw yT = null, TT
      })), yT
    }
    async function WT(TT, wT) {
      try {
        const NT = await mT(TT);
        await NT.loadClientGame(wT)
      } catch (NT) {
        throw new dT(NT)
      }
    }

    function BT(TT, wT) {
      rT = {
        running: TT,
        shell: wT
      }
    }

    function FT() {
      return xT
    }
    async function RT(TT) {
      const wT = rT;
      if ((null === wT || void 0 === wT ? void 0 : wT.running) !== TT) throw new Error("the core's session has ended");
      const NT = await mT(wT.shell.audio).catch((TT => {
        throw new dT(TT)
      }));
      if (null !== xT) return xT;
      if (rT !== wT || TT.isStopped) throw new Error("the core stopped while the game code loaded");
      if (xT = NT.startGameHost(TT, wT.shell), null === xT) throw new Error("the core's shared tables didn't read, so the game can't start");
      return xT
    }

    function ST() {
      null !== xT && (null !== GT ? GT.endGameHost(xT) : xT.closeGame()), xT = null, rT = null
    }
  },
  39910: (TT, wT, NT) => {
    NT.d(wT, {
      C: () => YT,
      d: () => oT,
      f: () => rT,
      i: () => xT,
      m: () => yT,
      n: () => WT,
      q: () => VT,
      t: () => GT,
      w: () => mT,
      z: () => hT
    });
    var dT = NT(2358);
    const yT = new Uint8Array([12]),
      rT = 2e3,
      xT = 257;

    function YT(TT) {
      const wT = new Uint8Array(4);
      return new DataView(wT.buffer).setUint32(0, TT, !0), wT
    }
    class GT extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class oT extends Error {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(TT), this.stage = wT, this.code = NT, this.serverText = dT, this.socketOpened = yT, this.name = "JoinError"
      }
    }
    class VT extends Error {
      constructor(TT) {
        super(TT), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class hT extends Error {
      constructor(TT) {
        super((0, dT.g)(TT), {
          cause: TT
        }), this.name = "TrafficCheckError"
      }
    }
    class mT extends Error {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(TT, {
          cause: NT
        }), this.networkLost = wT, this.httpStatus = dT, this.name = "SeatRequestError"
      }
    }
    class WT extends Error {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(TT), this.code = wT, this.serverText = NT, this.name = "MatchmakeError"
      }
    }
  },
  39918: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => RT,
      i: () => ST,
      e: () => FT
    });
    var dT = NT(4635),
      yT = NT(3287),
      rT = NT(11687),
      xT = NT(8851),
      YT = NT(39922);
    const GT = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      oT = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function VT(TT, wT) {
      if (TT instanceof xT.f) return {
        at: GT[wT],
        code: 0
      };
      const NT = (0, rT.i)(TT),
        dT = "number" === typeof NT ? NT : 0;
      return null !== (0, YT.c)(dT).name ? {
        at: "refused",
        code: dT
      } : {
        at: oT[wT],
        code: dT
      }
    }
    var hT = NT(39910),
      mT = NT(39924);
    const WT = "seat reservation expired.",
      BT = "early_leave";

    function FT(TT) {
      if (TT instanceof xT.f) return "expected";
      if (TT instanceof hT.w) return TT.networkLost ? "expected" : "unrecognised";
      if (TT instanceof hT.d) {
        if ("closed" === TT.stage && (0 === TT.code || (0, yT.d)(TT.code))) return "expected";
        if ("roomError" === TT.stage && (TT.serverText === WT || TT.serverText === BT)) return "expected"
      }
      return TT instanceof hT.d || TT instanceof hT.n ? null === (0, YT.c)(TT.code).name ? "unrecognised" : "known" : (0, dT.d)(TT) ? "expected" : TT instanceof hT.z || TT instanceof mT.b ? "known" : "unrecognised"
    }

    function RT(TT) {
      return TT instanceof xT.f ? "timedOut" : "expected" !== FT(TT) || (0, dT.d)(TT) || TT instanceof hT.d && 1001 === TT.code ? void 0 : "failed"
    }

    function ST(TT) {
      return TT instanceof hT.d && "attach" !== TT.stage ? VT(TT, "closed" !== TT.stage || TT.socketOpened ? "socket" : "socket_unopened") : TT instanceof hT.w ? {
        at: "seat_lost",
        code: TT.httpStatus
      } : TT instanceof hT.n || TT instanceof xT.f ? VT(TT, TT instanceof xT.f ? TT.leg : "seat") : void 0
    }
  },
  39927: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      g: () => mT,
      h: () => hT
    });
    var dT = NT(46);
    const yT = "wasmJoinWarm",
      rT = 8,
      xT = 64;

    function YT(TT) {
      return "number" === typeof TT && Number.isInteger(TT) && TT >= 0 && TT <= 4294967295
    }

    function GT(TT) {
      if ("object" !== typeof TT || null === TT) return !1;
      const {
        game: wT,
        codes: NT
      } = TT;
      return "string" === typeof wT && "" !== wT && Array.isArray(NT) && NT.every(YT)
    }

    function oT(TT) {
      const wT = TT.getItem(yT);
      return Array.isArray(wT) ? wT.filter(GT).slice(0, rT) : []
    }

    function VT(TT) {
      var wT;
      const NT = oT(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.i),
        yT = null === TT ? NT[0] : NT.find((wT => wT.game === TT));
      return Uint32Array.from(null !== (wT = null === yT || void 0 === yT ? void 0 : yT.codes.slice(0, xT)) && void 0 !== wT ? wT : [])
    }

    function hT() {
      var TT, wT;
      return null !== (TT = null === (wT = oT(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dT.i)[0]) || void 0 === wT ? void 0 : wT.game) && void 0 !== TT ? TT : null
    }

    function mT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dT.i;
      const GT = Array.from(wT).filter(YT).slice(0, xT);
      if ("" === TT || 0 === GT.length) return;
      const VT = oT(NT).filter((wT => wT.game !== TT));
      NT.setItem(yT, [{
        game: TT,
        codes: GT
      }, ...VT].slice(0, rT))
    }
  },
  39943: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => oT,
      g: () => VT,
      h: () => BT,
      i: () => mT
    });
    var dT = NT(3213),
      yT = NT(7249),
      rT = NT(39950),
      xT = NT(39954),
      YT = NT(39962),
      GT = NT(39548);
    const oT = 395,
      VT = 2147483648,
      hT = new Uint8Array(0);
    class mT extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class WT extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class BT {
      constructor(TT, wT, NT) {
        var dT, yT, YT, GT, oT;
        let VT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = TT, this.onFailure = NT, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.gh = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const hT = null !== (dT = VT.pace) && void 0 !== dT ? dT : rT.g,
          mT = null !== (yT = VT.fetchFile) && void 0 !== yT ? yT : TT => (0, xT.k)(TT);
        this.fetchFile = TT => hT((() => mT(TT))), this.build = (TT, NT) => hT((() => wT(TT, NT))), this.onWritten = null !== (YT = VT.onWritten) && void 0 !== YT ? YT : null, this.onTaken = null !== (GT = VT.onTaken) && void 0 !== GT ? GT : null, this.onPackFileFailed = null !== (oT = VT.onPackFileFailed) && void 0 !== oT ? oT : null, this.startupLeft = new Set(TT.startup);
        for (const rT of TT.startup) this.request(rT)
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
      drawnUrl(TT) {
        return this.drawn.get(TT)
      }
      request(TT) {
        const wT = this.pending.get(TT);
        if (!0 === (null === wT || void 0 === wT ? void 0 : wT.ask)) return;
        const NT = this.Jh(TT, !0);
        NT.recheck = void 0 !== wT;
        const dT = this.drawn.get(TT);
        if (void 0 !== dT) return NT.held = !0, NT.recheck = !0, void this.fetch(TT, NT, dT);
        this.fetchWanted(TT, NT)
      }
      async refresh() {
        const TT = ++this.refreshes,
          wT = new Set;
        for (const rT of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const TT of rT) 0 === (TT & xT.h) && wT.add(TT);
        const NT = [...wT];
        let dT;
        try {
          dT = await Promise.all(NT.map((TT => this.wanted(TT))))
        } catch {
          return null
        }
        if (TT !== this.refreshes) return null;
        const yT = {
          resent: 0,
          refetched: 0,
          delivered: NT.filter((TT => this.drawn.has(TT))).length
        };
        return NT.forEach(((TT, wT) => {
          const {
            url: NT,
            inPlaceOf: rT
          } = dT[wT], xT = this.pending.get(TT);
          if (void 0 !== xT) {
            if (xT.held || void 0 === xT.url) return void(xT.recheck = !0);
            if (xT.url === NT) return;
            yT.refetched++;
            const wT = this.Jh(TT, xT.ask);
            return wT.recheck = xT.recheck, void this.fetch(TT, wT, NT, rT)
          }
          const YT = this.written.get(TT);
          void 0 === YT ? this.drawn.get(TT) !== (null !== NT && void 0 !== NT ? NT : void 0) && (yT.resent++, this.fetch(TT, this.Jh(TT, !1), NT, rT)) : YT.url !== (null !== NT && void 0 !== NT ? NT : "") && (YT.attempt.recheck = !0)
        })), yT
      }
      taken(TT, wT) {
        const NT = new Set,
          dT = new Set;
        for (const yT of Array.from(wT)) 0 === (yT & VT) ? NT.add(yT) : dT.add((yT & ~VT) >>> 0);
        for (const [yT, rT] of this.written) rT.seq > TT || (this.written.delete(yT), NT.has(rT.seq) ? this.refusedFile(yT, rT) : this.takenFile(yT, rT, !rT.empty && !dT.has(rT.seq)))
      }
      takenFile(TT, wT, NT) {
        const {
          attempt: dT
        } = wT;
        if (NT) {
          var yT;
          this.drawn.set(TT, wT.url), this.undrawn.delete(TT), void 0 !== dT.inPlaceOf ? this.refusedPack.set(TT, dT.inPlaceOf) : dT.held || this.refusedPack.delete(TT), null === (yT = this.onTaken) || void 0 === yT || yT.call(this, TT, !0);
          const NT = this.pending.get(TT);
          if (!0 === (null === NT || void 0 === NT ? void 0 : NT.held) && NT.url !== wT.url) {
            const NT = this.Jh(TT, !0);
            NT.held = !0, NT.recheck = !0, this.fetch(TT, NT, wT.url)
          }
        } else {
          var rT;
          this.drawn.has(TT) || this.undrawn.add(TT), null === (rT = this.onTaken) || void 0 === rT || rT.call(this, TT, !1)
        }
        dT.recheck && this.resendIfChanged(TT)
      }
      refusedFile(TT, wT) {
        var NT, dT;
        if (null === (NT = this.onTaken) || void 0 === NT || NT.call(this, TT, !1), this.refusedPack.set(TT, wT.url), this.pending.has(TT)) return void(null === (dT = this.onPackFileFailed) || void 0 === dT || dT.call(this, TT, FT(wT.url)));
        const yT = this.Jh(TT, wT.attempt.ask);
        yT.recheck = wT.attempt.recheck, this.afterRefusal(TT, yT, wT.url)
      }
      async afterRefusal(TT, wT, NT) {
        var dT;
        let yT;
        try {
          yT = await this.wanted(TT)
        } catch (rT) {
          return void(this.pending.get(TT) === wT && this.giveUp(TT, wT, NT, rT))
        }
        this.pending.get(TT) === wT && (yT.inPlaceOf !== NT ? wT.ask || (null !== (dT = yT.url) && void 0 !== dT ? dT : void 0) !== this.drawn.get(TT) ? this.fetch(TT, wT, yT.url, yT.inPlaceOf) : this.pending.delete(TT) : this.fallBack(TT, wT, NT, FT(NT)))
      }
      Jh(TT, wT) {
        const NT = {
          url: void 0,
          ask: wT,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(TT, NT);
        for (let dT = this.ready.length - 1; dT >= 0; dT--) this.ready[dT].file === TT && this.ready.splice(dT, 1);
        return NT
      }
      async wanted(TT) {
        const wT = await this.files.url(TT);
        return null !== wT && this.refusedPack.get(TT) === wT ? {
          url: await this.files.shippedUrl(TT),
          inPlaceOf: wT
        } : {
          url: wT,
          inPlaceOf: void 0
        }
      }
      fetchWanted(TT, wT) {
        const NT = this.files.url(TT);
        NT instanceof Promise ? NT.then((NT => {
          this.fetchFound(TT, wT, NT)
        }), (NT => {
          this.pending.get(TT) === wT && this.giveUp(TT, wT, "", NT)
        })) : this.fetchFound(TT, wT, NT)
      }
      fetchFound(TT, wT, NT) {
        null !== NT && this.refusedPack.get(TT) === NT ? Promise.resolve(this.files.shippedUrl(TT)).then((dT => {
          this.fetch(TT, wT, dT, NT)
        }), (dT => {
          this.pending.get(TT) === wT && this.giveUp(TT, wT, NT, dT)
        })) : this.fetch(TT, wT, NT)
      }
      fetch(TT, wT, NT, dT) {
        this.pending.get(TT) === wT && (wT.url = NT, wT.inPlaceOf = dT, null !== NT ? this.load(TT, wT, NT) : this.buildFile(TT, wT, "", hT))
      }
      load(TT, wT, NT) {
        const dT = this.gh.get(TT);
        (null === dT || void 0 === dT ? void 0 : dT.url) !== NT ? this.fetchFile(NT).then((dT => {
          var yT, rT;
          this.pending.get(TT) === wT && (this.keptTotal += dT.byteLength - (null !== (yT = null === (rT = this.gh.get(TT)) || void 0 === rT ? void 0 : rT.glb.byteLength) && void 0 !== yT ? yT : 0), this.gh.set(TT, {
            url: NT,
            glb: dT
          }), this.buildFile(TT, wT, NT, dT))
        }), (dT => {
          this.pending.get(TT) === wT && this.fallBack(TT, wT, NT, dT)
        })) : this.buildFile(TT, wT, NT, dT.glb)
      }
      buildFile(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const rT = dT.byteLength > 0 && (0, xT.o)(NT) ? (TT | xT.e) >>> 0 : TT;
        this.queueRecord(TT, wT, NT, dT, this.build(rT, dT), yT)
      }
      queueRecord(TT, wT, NT, dT, rT, xT) {
        rT.then((rT => {
          if (this.pending.get(TT) !== wT) return;
          if (yT.m + (0, yT.He)(rT.byteLength) > yT.Rc) return void this.ringRefused(TT, wT, NT, new mT(`${RT(NT)}'s record is ${rT.byteLength-YT.b} bytes, past the cmd ring's ${yT.Rc}`), xT);
          const GT = {
            file: TT,
            url: NT,
            payload: rT,
            glb: dT,
            attempt: wT
          };
          xT ? this.ready.unshift(GT) : this.ready.push(GT)
        }))
      }
      async fallBack(TT, wT, NT, dT) {
        var yT;
        let rT = null,
          xT = dT;
        try {
          rT = await this.files.shippedUrl(TT)
        } catch (YT) {
          xT = YT
        }
        this.pending.get(TT) === wT && (null !== rT && rT !== NT ? (null === (yT = this.onPackFileFailed) || void 0 === yT || yT.call(this, TT, dT), wT.ask || this.drawn.get(TT) !== rT ? (wT.url = rT, wT.inPlaceOf = NT, this.load(TT, wT, rT)) : this.pending.delete(TT)) : this.giveUp(TT, wT, NT, xT))
      }
      ringRefused(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, xT.o)(NT) ? this.fallBack(TT, wT, NT, dT): this.giveUp(TT, wT, NT, dT, yT)
      }
      giveUp(TT, wT, NT, yT) {
        let rT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: TT,
          url: RT(NT),
          error: yT,
          startup: this.startupLeft.has(TT)
        }), wT.ask || !this.drawn.has(TT) ? (0, dT.U)(yT) ? this.queueRecord(TT, wT, NT, hT, Promise.resolve((0, YT.i)(TT, (0, GT.f)(yT))), rT) : this.buildFile(TT, wT, NT, hT, rT) : this.pending.delete(TT)
      }
      async resendIfChanged(TT) {
        var wT;
        if (0 !== (TT & xT.h)) return;
        let NT;
        try {
          NT = await this.wanted(TT)
        } catch {
          return
        }(null !== (wT = NT.url) && void 0 !== wT ? wT : void 0) === this.drawn.get(TT) || this.pending.has(TT) || this.written.has(TT) || this.fetch(TT, this.Jh(TT, !1), NT.url, NT.inPlaceOf)
      }
      drain(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === TT) return;
        let NT = 0,
          dT = 0;
        for (; dT < this.ready.length && NT < 262144;) {
          const xT = this.ready[dT];
          if (this.written.has(xT.file)) {
            dT++;
            continue
          }
          const GT = this.nextSeq;
          new DataView(xT.payload.buffer, xT.payload.byteOffset, xT.payload.byteLength).setUint32(YT.f, GT, !0);
          const hT = xT.attempt.held && xT.glb.byteLength > 0 && this.drawn.get(xT.file) === xT.url;
          if (TT(oT, hT ? 1 : 0, xT.payload)) {
            if (this.nextSeq = GT >= VT - 1 ? 1 : GT + 1, this.ready.splice(dT, 1), NT += xT.payload.byteLength, this.pending.delete(xT.file), this.startupLeft.delete(xT.file), this.written.set(xT.file, {
                seq: GT,
                url: xT.url,
                empty: 0 === xT.glb.byteLength,
                attempt: xT.attempt
              }), xT.glb.byteLength > 0) try {
              var yT;
              null === (yT = this.onWritten) || void 0 === yT || yT.call(this, xT.file, xT.glb)
            } catch (rT) {
              console.warn("ModelFeed: reading the file's images failed", rT)
            }
          } else {
            if (null === wT || 0 === xT.glb.byteLength || wT(xT.payload.byteLength)) return;
            this.ready.splice(dT, 1);
            const TT = new mT(`${RT(xT.url)}'s record is ${xT.payload.byteLength-YT.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(xT.file, xT.attempt, xT.url, TT, !0)
          }
        }
      }
    }

    function FT(TT) {
      return new WT(`presentation refused ${RT(TT)}`)
    }

    function RT(TT) {
      return TT.startsWith("data:") ? `${TT.slice(0,Math.min(Math.max(TT.indexOf(","),5),64))},...` : TT
    }
  },
  39954: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      h: () => rT,
      k: () => VT,
      o: () => YT,
      q: () => oT,
      r: () => GT
    });
    var dT = NT(3213),
      yT = NT(5755);
    const rT = 2147483648,
      xT = 1073741824;

    function YT(TT) {
      return TT.startsWith("data:")
    }

    function GT(TT) {
      let {
        onTableFailed: wT,
        packUrl: NT
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const dT = oT();
      dT.catch((TT => {
        null === wT || void 0 === wT || wT(TT)
      }));
      const yT = async wT => (await dT).fileUrl((wT & ~rT) >>> 0, TT);
      return {
        startup: [],
        url: async TT => {
          if (NT && 0 === (TT & rT)) {
            const wT = await dT,
              yT = wT.filePackName(TT),
              rT = null === yT || "lifeform" === wT.fileSource(TT) ? null : NT(yT);
            if (null !== rT) return rT
          }
          return yT(TT)
        },
        shippedUrl: yT
      }
    }

    function oT() {
      return NT.e(56).then((() => NT(44075)))
    }
    async function VT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return TT.startsWith("data:") ? (0, yT.c)(TT.slice(TT.indexOf(",") + 1), wT) : (0, dT.L)(TT, {
        spare: wT
      })
    }
  },
  39962: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      f: () => oT,
      h: () => BT,
      i: () => mT,
      k: () => hT,
      o: () => WT
    });
    const dT = 826427981,
      yT = 1,
      rT = 2,
      xT = 44,
      YT = 58,
      GT = 8,
      oT = 4;

    function VT(TT, wT, NT) {
      const yT = (new TextEncoder).encode(NT),
        rT = GT + 4 * (wT.length + 2),
        xT = new Uint8Array(rT + (yT.byteLength + 3 & -4)),
        YT = new DataView(xT.buffer);
      return YT.setUint32(0, TT, !0), YT.setUint32(GT, dT, !0), wT.forEach(((TT, wT) => {
        YT.setUint32(GT + 4 * (wT + 1), TT, !0)
      })), YT.setUint32(rT - 4, yT.byteLength, !0), xT.set(yT, rT), xT
    }

    function hT(TT, wT) {
      return VT(TT, [rT], wT)
    }

    function mT(TT, wT) {
      return VT(TT, [yT, YT], wT)
    }

    function WT(TT, wT) {
      return VT(TT, [yT, xT], wT)
    }

    function BT(TT) {
      const wT = GT;
      if (TT.byteLength < wT + 12) return !1;
      const NT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
      return NT.getUint32(wT, !0) === dT && NT.getUint32(wT + 4, !0) === yT && NT.getUint32(wT + 8, !0) === xT
    }
  },
  39760: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT,
      f: () => VT,
      g: () => xT,
      j: () => GT
    });
    var dT = NT(39548);
    class yT extends Error {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${TT}: the module trapped${NT?" in an earlier call":""}: ${String(wT)}`, {
          cause: wT
        }), this.site = TT, this.trap = wT, this.earlier = NT, this.name = "ModuleTrapError", wT instanceof Error && void 0 !== wT.stack && (this.stack = `${this.name}: ${this.message}\n${wT.stack}`)
      }
    }
    const rT = new WeakMap;

    function xT(TT) {
      return rT.has(TT)
    }

    function YT(TT, wT) {
      rT.has(TT) || rT.set(TT, wT)
    }

    function GT(TT, wT) {
      return !!(0, dT.c)(wT) && (YT(TT, wT), !0)
    }
    const oT = [
      ["error", TT => TT.error],
      ["unhandledrejection", TT => TT.reason]
    ];

    function VT(TT, wT, NT) {
      let xT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return rT.has(TT) ? Promise.reject(new yT(wT, rT.get(TT), !0)) : new Promise(((rT, GT) => {
        const VT = NT => {
            YT(TT, NT), WT(), GT(new yT(wT, NT))
          },
          hT = TT => {
            TT instanceof WebAssembly.RuntimeError ? VT(TT) : (WT(), GT(TT))
          },
          mT = oT.map((TT => {
            let [wT, NT] = TT;
            return [wT, TT => {
              const wT = NT(TT);
              (0, dT.c)(wT) && VT(wT)
            }]
          })),
          WT = () => {
            for (const [TT, wT] of mT) null === xT || void 0 === xT || xT.removeEventListener(TT, wT)
          };
        for (const [TT, wT] of mT) null === xT || void 0 === xT || xT.addEventListener(TT, wT);
        let BT;
        try {
          BT = NT()
        } catch (FT) {
          return void hT(FT)
        }
        BT.then((TT => {
          WT(), rT(TT)
        }), hT)
      }))
    }
  },
  39846: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => jT,
      f: () => ET,
      h: () => LT,
      i: () => eT,
      k: () => bT,
      o: () => uT,
      q: () => DT,
      s: () => MT,
      t: () => KT,
      x: () => sT,
      y: () => zT,
      z: () => aT
    });
    var dT = NT(7252),
      yT = NT(39852),
      rT = NT(37141);
    const xT = 1,
      YT = 18,
      GT = 19,
      oT = 20,
      VT = 21,
      hT = 22,
      mT = 23,
      WT = 24,
      BT = {
        [xT]: "link",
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
        [YT]: "retry linked",
        [GT]: "fallback linked",
        [oT]: "fallback failed",
        [VT]: "link stalled",
        [hT]: "link left pending",
        [mT]: "moved to general",
        [WT]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function FT(TT, wT, NT) {
      return TT === YT ? "program retry" : TT === xT ? "program link" : TT === VT ? "program link stall" : TT === hT ? "program link pending" : TT === GT || TT === oT || TT === mT || TT === WT ? `program ${wT} ${NT}` : "program"
    }
    const RT = 6,
      ST = 7,
      AT = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [RT]: "meshes pack retry recovered",
        [ST]: "meshes pack retry failed"
      };

    function DT(TT, wT) {
      return TT !== dT.q.RenderInternal ? null : wT === RT ? "recovered" : wT === ST ? "failed" : null
    }

    function MT(TT, wT) {
      return void 0 !== TT && null !== wT && TT.includes("model code") ? `${wT} pack: ${TT}` : TT
    }

    function uT(TT) {
      return "recovered" === TT ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const fT = {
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
      kT = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      XT = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      UT = {
        11: "none read after view",
        12: "some read after view"
      },
      lT = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...UT,
        ...XT,
        14: "underwater twins tripped"
      };

    function bT(TT, wT) {
      return TT === dT.q.RenderSerialLinks && void 0 !== XT[wT]
    }
    const gT = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function eT(TT, wT) {
      return TT === dT.q.RenderSerialLinks && void 0 !== UT[wT]
    }

    function LT(TT, wT) {
      return TT === dT.q.RenderInternal && (wT >>> 8 & 255) === hT
    }

    function ET(TT, wT) {
      return TT === dT.q.RenderSerialLinks && void 0 !== gT[15 & wT]
    }
    const iT = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function cT(TT, wT) {
      var NT;
      return null !== (NT = TT[wT]) && void 0 !== NT ? NT : (0, rT.c)(wT)
    }

    function KT() {
      return (0, rT.c)((0, yT.b)())
    }

    function jT(TT, wT) {
      switch (TT) {
        case dT.q.RenderSceneRowNotDrawn:
          return {
            words: ` ${cT(fT,wT)}`, instance: String(wT), group: String(TT)
          };
        case dT.q.RenderChunkMeshNotDrawn: {
          const NT = 0 === (128 & wT) ? "" : " shortage",
            dT = wT >>> 8;
          return {
            words: ` ${cT(kT,127&wT)}${NT}${0===dT?"":` kind ${(0,rT.c)(dT)}`}`,
            instance: String(wT),
            group: String(TT)
          }
        }
        case dT.q.RenderInternal: {
          const NT = cT(AT, 255 & wT),
            dT = wT >>> 8 & 255;
          if (0 === dT) {
            const dT = DT(TT, wT);
            return null !== dT ? {
              words: ` ${NT}`,
              instance: String(wT),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: dT
              }
            } : {
              words: ` ${NT}`,
              instance: String(wT),
              group: String(TT)
            }
          }
          const yT = cT(BT, dT),
            xT = wT >>> 16;
          return {
            words: ` ${NT} ${yT} program ${(0,rT.c)(xT)}`,
            instance: `${NT} ${yT} ${xT}`,
            group: FT(dT, yT, NT),
            gpuDetails: {
              programFailure: yT,
              program: String(xT)
            }
          }
        }
        case dT.q.RenderSerialLinks: {
          if (ET(TT, wT)) {
            const TT = function(TT) {
              const wT = (wT, NT) => (0, rT.c)(TT >>> wT & (1 << NT) - 1),
                NT = TT >>> 30 & 1 ? " restored" : "";
              return `link census ${gT[15&TT]} linked ${wT(22,8)} failed ${wT(4,6)} retried ${wT(10,6)} fallback ${wT(16,6)}${NT}`
            }(wT);
            return {
              words: ` ${TT}`,
              instance: String(15 & wT),
              group: "link census",
              gpuDetails: {
                linkCensus: TT
              }
            }
          }
          const NT = cT(lT, wT);
          return {
            words: ` ${NT}`,
            instance: String(wT),
            group: String(TT),
            gpuDetails: {
              serialLinks: NT
            }
          }
        }
        case dT.q.RenderGlErrorAfterRestore: {
          const NT = cT(iT, 65535 & wT),
            dT = wT >>> 16,
            yT = 65535 !== dT;
          return {
            words: ` ${NT}${yT?` program ${(0,rT.c)(dT)}`:""}`,
            instance: String(wT),
            group: String(TT),
            gpuDetails: yT ? {
              glError: NT,
              program: String(dT)
            } : {
              glError: NT
            }
          }
        }
        default:
          return null
      }
    }
    const PT = 2,
      qT = new Map;

    function zT(TT) {
      let {
        group: wT,
        instance: NT
      } = TT, dT = qT.get(wT);
      return void 0 === dT && (dT = [], qT.set(wT, dT)), !dT.includes(NT) && (dT.length >= PT || (dT.push(NT), !1))
    }

    function sT() {
      return qT.size > 0
    }

    function aT() {
      qT.clear()
    }
  },
  39924: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => kT,
      e: () => eT
    });
    var dT = NT(5383),
      yT = NT(5391),
      rT = NT(32),
      xT = NT(6200),
      YT = NT(918),
      GT = NT(46);
    NT(5370);
    const oT = {
        adreno_6: 1,
        adreno_7: .1
      },
      VT = "lowFullModelDraw";

    function hT() {
      const TT = (0, YT.q)(),
        wT = null === TT ? void 0 : oT[TT];
      return void 0 !== wT && function() {
        const TT = GT.i.getItem(VT);
        if ("number" === typeof TT && TT >= 0 && TT < 1) return TT;
        const wT = Math.random();
        return GT.i.setItem(VT, wT), wT
      }() >= wT
    }
    var mT = NT(7252),
      WT = NT(39927),
      BT = NT(39932),
      FT = NT(9050);

    function RT(TT, wT) {
      const NT = BT.m[wT.policy];
      if (void 0 !== wT.builtIn) return TT.setShaderPackPreset((0, dT.c)(wT.builtIn, wT.plantless), NT);
      const yT = (0, FT.d)(wT.variants);
      return TT.setShaderPack(yT.variantFlags, yT.hooks, yT.moduleCodes, (0, BT.G)(wT.layers), NT, wT.keepCircleShadows)
    }
    var ST = NT(39940);
    const AT = 0,
      DT = 1,
      MT = 2,
      uT = 4,
      fT = "shaderPack:failedToCompile";
    class kT extends Error {
      constructor(TT) {
        super(`the shader pack can't run in this game: ${TT}`), this.messageKey = TT, this.name = "ShaderPackJoinError"
      }
    }
    const XT = "strict";

    function UT(TT) {
      var wT;
      return null !== (wT = TT.harnessPolicy) && void 0 !== wT ? wT : XT
    }
    class lT {
      constructor(TT) {
        this.deps = TT, this.pagePack = void 0, this.loaded = null, this.policy = XT, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = TT.load().catch((wT => (TT.warn("the shader pack could not load: the game draws without it", wT), {
          status: "none"
        }))).then((async TT => (this.loaded = TT, "active" === TT.status && (this.handOverToPreviews(TT.pack, UT(TT)), this.policy = await this.homePolicy(TT), this.handOver()), TT)))
      }
      async join(TT) {
        this.leave();
        const wT = this.game,
          [NT, rT] = await Promise.all([this.pagePack, this.policyOf(TT)]);
        if (wT !== this.game || "none" === NT.status) return null;
        const xT = "active" === NT.status ? (0, dT.r)(NT.pack, rT) : (0, yT.l)(NT.variants, rT);
        if (xT && "active" === NT.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (xT) {
          const TT = this.cantRun(NT, rT);
          if (null !== TT) return TT
        } else if ("blocked" === NT.status || null === this.deps.core) return null;
        return this.policy = rT, this.handOver(), xT && this.refused ? fT : (this.joined = !0, this.offInThisGame = !xT, null)
      }
      async joinWithoutGame() {
        this.leave();
        const TT = await this.pagePack;
        if ("active" !== TT.status) return;
        const wT = UT(TT);
        wT !== this.policy && (this.policy = wT, this.handOver())
      }
      async replay(TT) {
        const wT = this.join(TT);
        this.replayGame = this.game;
        const NT = await wT;
        null === NT ? this.playable() : this.deps.failInGame(NT, !1)
      }
      cantRun(TT, wT) {
        const {
          core: NT,
          noWebGpu: dT
        } = this.deps;
        if ("blocked" === TT.status) {
          return "shaderPack:failedUnchecked" === TT.messageKey && null === NT && dT.noAdapter ? dT.messageKey : TT.messageKey
        }
        return this.refused || this.failedPolicies.has(wT) ? fT : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        const TT = this.codeInJoinedGame();
        return null === TT ? null : (0, ST.c)(TT, this.policy)
      }
      implInJoinedGame() {
        const TT = this.codeInJoinedGame();
        return null === TT ? null : (0, ST.b)(TT)
      }
      codeInJoinedGame() {
        var TT;
        return this.runsInJoinedGame() && "active" === (null === (TT = this.loaded) || void 0 === TT ? void 0 : TT.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(fT);
          else {
            null !== this.couldntRun ? this.notify(xT.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [TT, wT] of this.fallbackPolicies) wT.has(this.policy) && this.notifyFallback(TT)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(TT) {
        for (const {
            code: wT,
            detail: NT
          }
          of TT) {
          if (wT !== mT.q.RenderShaderPackNotRun) continue;
          const TT = 255 & NT;
          switch (TT) {
            case AT:
              this.refused = !0, this.failed();
              break;
            case DT:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case MT:
            case uT: {
              const wT = TT === uT ? "sky" : "model";
              let NT = this.fallbackPolicies.get(wT);
              NT || (NT = new Set, this.fallbackPolicies.set(wT, NT)), NT.add(this.policy), this.playing && this.notifyFallback(wT);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(fT) : this.failedWhileJoining = !0)
      }
      fail(TT) {
        const wT = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(TT, wT)
      }
      notifyFallback(TT) {
        this.notified.has(TT) || (this.notified.add(TT), this.notify(xT.h[TT].notice))
      }
      notify(TT, wT) {
        const NT = this.game;
        this.deps.notify(TT, (() => NT === this.game && this.joined), wT)
      }
      handOver() {
        var TT;
        const {
          core: wT
        } = this.deps;
        null !== wT && "active" === (null === (TT = this.loaded) || void 0 === TT ? void 0 : TT.status) && (RT(wT, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(TT, wT) {
        const {
          previews: NT
        } = this.deps;
        null !== NT && RT(NT, {
          ...TT,
          policy: wT
        })
      }
      homePolicy(TT) {
        const wT = this.deps.likelyGame();
        return null !== TT.harnessPolicy || null === wT ? Promise.resolve(UT(TT)) : this.policyOf(wT)
      }
      policyOf(TT) {
        return this.deps.policyOf(TT).catch((TT => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", TT), XT)))
      }
    }
    const bT = "wasmShaderPackNotice";
    let gT = !1;

    function eT(TT, wT, dT, yT) {
      return Promise.resolve().then((() => NT(5427))).then((wT => {
        let {
          noteShaderPackPresetRenderer: NT
        } = wT;
        NT((() => Promise.resolve(null !== TT)))
      })).catch((TT => {
        yT("the shader pack preset test could not load", TT)
      })), gT || (gT = !0, rT.h.subscribe(bT, (TT => {
        let {
          translationKey: wT,
          stillCurrent: NT,
          reasonKey: dT
        } = TT;
        NT() && rT.h.Xh("chat", (0, xT.j)(wT, dT))
      }))), new lT({
        load: LT,
        policyOf: ET,
        likelyGame: WT.h,
        core: TT,
        previews: wT,
        noWebGpu: dT,
        notify: (TT, wT, NT) => {
          const dT = {
            translationKey: TT,
            stillCurrent: wT,
            reasonKey: NT
          };
          rT.h.Xh(bT, dT, !0)
        },
        failInGame: (TT, wT) => {
          wT && NT.e(303).then((() => NT(41998))).then((TT => {
            let {
              reportShaderPackFailedInGame: wT
            } = TT;
            wT()
          })).catch((TT => {
            yT("the shader pack's failure could not be reported", TT)
          })), rT.h.Xh(xT.d, TT)
        },
        warn: yT
      })
    }
    async function LT() {
      const {
        shaderPackPage: TT,
        harnessShaderPackMode: wT
      } = await Promise.resolve().then((() => NT(5364))), yT = await TT.load();
      if ("active" !== yT.status) return yT;
      const {
        pack: rT
      } = yT;
      if (void 0 !== rT.builtIn) {
        const TT = (0, dT.l)(rT.builtIn) && hT();
        return {
          status: "active",
          pack: {
            builtIn: rT.builtIn,
            plantless: TT
          },
          harnessPolicy: wT()
        }
      }
      const {
        shaderPackTextures: xT
      } = await Promise.resolve().then((() => NT(5436)));
      return {
        status: "active",
        pack: {
          variants: rT.variants,
          layers: xT().layers,
          keepCircleShadows: rT.keepCircleShadows
        },
        harnessPolicy: wT()
      }
    }
    async function ET(TT) {
      var wT;
      const [{
        shaderPackPage: dT,
        harnessShaderPackMode: yT
      }, {
        getShaderPackPolicy: rT
      }] = await Promise.all([Promise.resolve().then((() => NT(5364))), NT.e(124).then((() => NT(53011)))]);
      return await dT.load(), null !== (wT = yT()) && void 0 !== wT ? wT : rT(TT)
    }
  },
  39971: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT,
      d: () => RT,
      f: () => GT,
      h: () => oT,
      k: () => VT,
      l: () => mT
    });
    var dT = NT(39625),
      yT = NT(39977);
    const rT = "atlas:",
      xT = 3e4;
    class YT extends Error {
      constructor(TT, wT) {
        super(`fetching ${TT} answered HTTP ${wT}`), this.url = TT, this.status = wT, this.name = "TerrainTextureFetchError"
      }
    }

    function GT(TT) {
      if (!TT.startsWith(rT)) return null;
      const wT = Number(TT.slice(rT.length));
      return Number.isInteger(wT) && wT >= 0 ? wT : null
    }
    async function oT() {
      const TT = await NT.e(10).then((() => NT(37636)));
      return {
        atlasSheets: TT.blockAtlasUrls,
        texture: wT => {
          var NT, dT, rT;
          return null !== (NT = null !== (dT = null !== (rT = TT.animatedBlockTextures[wT]) && void 0 !== rT ? rT : TT.rotatedBlockTextures[wT]) && void 0 !== dT ? dT : yT.e[wT]) && void 0 !== NT ? NT : null
        }
      }
    }
    async function VT(TT) {
      const wT = new AbortController,
        NT = setTimeout((() => {
          wT.abort(new DOMException(`${TT} took over ${xT} ms`, "TimeoutError"))
        }), xT);
      let dT;
      try {
        const NT = await fetch(TT, {
          signal: wT.signal
        });
        if (!NT.ok) throw new YT(TT, NT.status);
        dT = await NT.blob()
      } finally {
        clearTimeout(NT)
      }
      const yT = await createImageBitmap(dT, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return mT(yT)
      } finally {
        yT.close()
      }
    }
    const hT = 8192;

    function mT(TT) {
      const {
        width: wT,
        height: NT
      } = TT, yT = Math.max(1, Math.min(NT, hT)), rT = (0, dT.c)(wT, yT, {
        willReadFrequently: !0
      });
      if (!rT) throw new Error("no 2D context to read the texture back");
      rT.globalCompositeOperation = "copy";
      const xT = new Uint8Array(wT * NT * 4);
      for (let dT = 0; dT < NT; dT += yT) {
        const YT = Math.min(yT, NT - dT);
        rT.drawImage(TT, 0, dT, wT, YT, 0, 0, wT, YT), xT.set(rT.getImageData(0, 0, wT, YT).data, dT * wT * 4)
      }
      return {
        width: wT,
        height: NT,
        pixels: xT
      }
    }
    async function WT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VT;
      const dT = [],
        yT = await Promise.all(TT.map((async TT => {
          var yT, xT;
          const YT = null !== (yT = null === (xT = wT.decoded) || void 0 === xT ? void 0 : xT.call(wT, TT)) && void 0 !== yT ? yT : null,
            oT = null === YT ? function(TT, wT) {
              if (TT.startsWith(rT)) {
                var NT;
                const dT = GT(TT);
                return null === dT ? null : null !== (NT = wT.atlasSheets[dT]) && void 0 !== NT ? NT : null
              }
              return wT.texture(TT)
            }(TT, wT) : null,
            VT = null !== YT && void 0 !== YT ? YT : null === oT ? null : NT(oT);
          if (null === VT) return dT.push({
            name: TT,
            url: oT,
            error: new Error(`no URL for terrain texture ${TT}`)
          }), null;
          try {
            const wT = await VT;
            if (wT.pixels.byteLength !== wT.width * wT.height * 4) throw new Error(`decoded ${wT.pixels.byteLength} bytes for ${wT.width}x${wT.height} texels`);
            return {
              name: TT,
              texture: wT
            }
          } catch (hT) {
            return dT.push({
              name: TT,
              url: oT,
              error: hT
            }), null
          }
        }))),
        xT = yT.filter((TT => null !== TT)),
        YT = new Uint32Array(2 * xT.length);
      xT.forEach(((TT, wT) => {
        let {
          texture: NT
        } = TT;
        YT[2 * wT] = NT.width, YT[2 * wT + 1] = NT.height
      }));
      return {
        handOver: {
          names: xT.map((TT => {
            let {
              name: wT
            } = TT;
            return wT
          })),
          textures: xT.map((TT => {
            let {
              texture: wT
            } = TT;
            return wT.pixels
          })),
          sizes: YT
        },
        failures: dT
      }
    }
    const BT = [2e3, 1e4, 3e4, 6e4, 12e4];

    function FT() {}
    class RT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BT,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = TT, this.retryMs = wT, this.keepBelow = NT, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oT,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const dT = ++this.started,
          yT = {
            decode: NT.decode,
            wholeAtlas: NT.wholeAtlas
          };
        return this.loadAndHandOver(wT, yT, TT, (() => {
          var TT;
          return dT < this.landed || !1 === (null === (TT = NT.wanted) || void 0 === TT ? void 0 : TT.call(NT))
        }), {
          onTaken: (TT, NT) => {
            this.landed = dT, this.current = {
              mine: dT,
              sources: wT,
              load: yT,
              gh: TT,
              failed: NT
            }
          }
        })
      }
      restore(TT) {
        var wT;
        const NT = this.current;
        if (null === NT) return Promise.resolve(null);
        if ((null === (wT = this.restoring) || void 0 === wT ? void 0 : wT.mine) === NT.mine) return this.restoring.done;
        const dT = {
          mine: NT.mine,
          done: this.restoreLanded(NT, TT).finally((() => {
            this.restoring === dT && (this.restoring = null)
          }))
        };
        return this.restoring = dT, dT.done
      }
      async restoreLanded(TT, wT) {
        const NT = () => this.landed !== TT.mine,
          {
            gh: dT
          } = TT;
        if (null !== dT) return this.stopped() ? null : this.core.setTerrainTextures(dT.names, dT.textures, dT.sizes);
        let yT = wT;
        for (let rT = 0;; rT++) {
          const wT = this.retryMs.at(rT),
            dT = {
              allOrNothingExcept: void 0 === wT ? void 0 : TT.failed
            },
            xT = await this.loadAndHandOver(TT.sources, TT.load, yT, NT, dT);
          if (!1 !== xT || void 0 === wT || this.stopped()) return xT;
          if (yT = FT, await new Promise((TT => {
              setTimeout(TT, wT)
            })), NT()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const rT = this.core.terrainTextureNames();
        var xT;
        if (0 === rT.length) return null === (xT = yT.onTaken) || void 0 === xT || xT.call(yT, null, new Set), !0;
        let YT, oT;
        try {
          YT = await TT(), oT = await WT(rT, YT, wT.decode)
        } catch (RT) {
          return dT() ? null : (NT({
            name: null,
            url: null,
            error: RT
          }), !1)
        }
        if (dT() || this.stopped()) return null;
        for (const GT of oT.failures) NT(GT);
        const VT = yT.allOrNothingExcept;
        if (void 0 !== VT && oT.failures.some((TT => {
            let {
              name: wT
            } = TT;
            return null === wT || !VT.has(wT)
          })) || !0 === wT.wholeAtlas && oT.failures.some((TT => {
            let {
              name: wT
            } = TT;
            return null === wT || null !== GT(wT)
          }))) return !1;
        const {
          handOver: hT
        } = oT, mT = function(TT) {
          return TT.textures.reduce(((TT, wT) => TT + wT.byteLength), 0)
        }(hT) < this.keepBelow, BT = this.core.setTerrainTextures(hT.names, hT.textures, hT.sizes, mT ? void 0 : () => {
          !async function(TT, wT) {
            await wT;
            for (const {
                buffer: dT
              }
              of TT) {
              const TT = dT;
              var NT;
              if (!TT.detached) null === (NT = TT.transfer) || void 0 === NT || NT.call(TT, 0)
            }
          }(hT.textures, YT.heldUntil)
        });
        if (BT) {
          var FT;
          const TT = new Set(oT.failures.flatMap((TT => {
            let {
              name: wT
            } = TT;
            return null === wT ? [] : [wT]
          })));
          null === (FT = yT.onTaken) || void 0 === FT || FT.call(yT, mT ? hT : null, TT)
        }
        return BT
      }
    }
  },
  39985: (TT, wT, NT) => {
    function dT(TT) {
      return "fetch" === TT || "timeout" === TT || "integrity" === TT ? "download" : "browser"
    }
    NT.d(wT, {
      d: () => yT,
      g: () => GT,
      i: () => VT,
      m: () => YT,
      o: () => xT,
      r: () => oT,
      u: () => dT,
      v: () => rT
    });
    const yT = "https://discord.gg/playbloxd";

    function rT(TT, wT) {
      return "download" === TT ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === TT || "noContext" === TT || "graphicsLost" === TT ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${TT}Title`,
        help: `wasmUnsupported:${TT}Help${wT?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: wT ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: wT ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === TT ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function xT(TT, wT) {
      return {
        ...rT(TT, wT),
        help: wT ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${TT}StillHelp`
      }
    }

    function YT(TT) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${TT}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function GT(TT, wT) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: wT ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: TT.code
        },
        discordLink: wT,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function oT() {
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

    function VT(TT, wT, NT) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: NT ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: TT.reason
        },
        discordLink: null === TT.name,
        confirm: wT ? "general:reconnect" : TT.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39852: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      c: () => oT
    });
    var dT = NT(120),
      yT = NT(6385);
    const rT = "webgpuPipeline";

    function xT(TT) {
      return TT.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let YT = null;

    function GT() {
      if (null === YT) try {
        TT = (0, dT.getBrowserName)(), wT = (0, dT.getBrowserVersion)(), NT = (0, dT.getOperatingSystem)(), yT = (0, dT.getOperatingSystemVersion)(), YT = `${TT.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===wT?"unknown":xT(wT)}-${NT}${void 0===yT?"":`_${xT(yT)}`}`
      } catch (rT) {
        console.warn("The user agent couldn't be read for its browser code", rT), YT = "unknown"
      }
      var TT, wT, NT, yT;
      return YT
    }

    function oT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const wT = `WGPU-${GT()}`,
        dT = (TT, dT) => {
          const {
            reason: xT,
            message: YT
          } = dT, GT = String(YT);
          if ((0, yT.q)(xT, GT)) return;
          const oT = {
            pipeline: null !== TT && void 0 !== TT ? TT : "",
            reason: String(xT),
            browserMessage: GT
          };
          Promise.resolve().then((() => NT(39829))).then((TT => {
            let {
              reportCrash: NT
            } = TT;
            NT({
              kind: "coreError",
              code: wT,
              site: rT,
              fatal: !1,
              message: `${oT.pipeline} ${oT.reason}: ${oT.browserMessage}`,
              details: oT,
              error: dT
            })
          })).catch((TT => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", TT)
          }))
        },
        xT = TT.createRenderPipelineAsync;
      TT.createRenderPipelineAsync = function(TT) {
        return xT.call(this, TT).catch((wT => {
          throw dT(TT.label, wT), wT
        }))
      };
      const YT = TT.createComputePipelineAsync;
      TT.createComputePipelineAsync = function(TT) {
        return YT.call(this, TT).catch((wT => {
          throw dT(TT.label, wT), wT
        }))
      }
    }
  },
  9050: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => bT,
      h: () => gT,
      i: () => XT,
      j: () => kT
    });
    var dT = NT(5391);
    const yT = 8,
      rT = 3,
      xT = 1,
      YT = 2,
      GT = 4,
      oT = 8,
      VT = 16,
      hT = 32,
      mT = 64,
      WT = 128,
      BT = 256,
      FT = 512,
      RT = 1024,
      ST = 2048,
      AT = 16384,
      DT = 32768,
      MT = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", dT.i, dT.g];

    function uT(TT) {
      if (!TT) return 0;
      const wT = MT.indexOf(TT);
      if (wT <= 0) throw new Error(`"${TT}" is not a shader pack hook function`);
      return wT
    }

    function fT(TT) {
      if (0 === TT) return null;
      const wT = MT[TT];
      if (void 0 === wT) throw new Error(`${TT} is not a shader pack hook function id`);
      return wT
    }

    function kT(TT) {
      const wT = dT.d.length;
      return {
        strict: TT >= wT,
        program: dT.d[TT % wT]
      }
    }

    function XT(TT) {
      return Number(TT.strict) * dT.d.length + dT.d.indexOf(TT.program)
    }

    function UT(TT) {
      return "" === TT ? [] : TT.split(" ")
    }

    function lT(TT) {
      if (null === TT) return 0;
      if (TT === dT.i) return BT;
      if (TT === dT.g) return FT;
      throw new Error(`"${TT}" is not what bloxdSky calls`)
    }

    function bT(TT) {
      const wT = {
        variantFlags: new Uint16Array(yT),
        hooks: new Uint8Array(yT * rT),
        moduleCodes: Array(yT).fill(""),
        reads: Array(2 * yT).fill("")
      };
      for (const NT of TT) {
        const TT = XT(NT.key),
          dT = (TT, wT) => null === NT.hooks.surface || NT.reads.fragment.includes(TT) ? 0 : wT;
        wT.variantFlags[TT] = (NT.sceneDepth ? xT : 0) | (NT.movesVertices ? YT : 0) | (NT.sunShadow ? GT : 0) | (NT.airShadow ? oT : 0) | (NT.discards ? VT : 0) | dT("localPosition", hT) | dT("enchantSpeed", mT) | dT("enchantTier", WT) | lT(NT.sky) | (NT.noise ? RT : 0) | (NT.stars ? ST : 0) | (NT.texel ? AT : 0) | (NT.skyCells ? DT : 0), wT.hooks[TT * rT] = uT(NT.hooks.vertex), wT.hooks[TT * rT + 1] = uT(NT.hooks.surface), wT.hooks[TT * rT + 2] = uT(NT.hooks.light), wT.moduleCodes[TT] = NT.moduleCode, wT.reads[2 * TT] = NT.reads.vertex.join(" "), wT.reads[2 * TT + 1] = NT.reads.fragment.join(" ")
      }
      if (TT.some((TT => void 0 !== TT.retryModuleCode))) {
        const NT = Array(yT).fill("");
        for (const wT of TT) NT[XT(wT.key)] = wT.retryModuleCode ?? "";
        wT.moduleCodes.push(...NT)
      }
      return wT
    }

    function gT(TT) {
      const {
        hooks: wT,
        moduleCodes: NT,
        reads: hT
      } = TT;
      return Array.from(TT.variantFlags, ((TT, mT) => {
        const WT = mT * rT,
          MT = NT[yT + mT];
        return {
          key: kT(mT),
          hooks: {
            vertex: fT(wT[WT]),
            surface: fT(wT[WT + 1]),
            light: fT(wT[WT + 2])
          },
          moduleCode: NT[mT],
          sceneDepth: 0 !== (TT & xT),
          sunShadow: 0 !== (TT & GT),
          airShadow: 0 !== (TT & oT),
          movesVertices: 0 !== (TT & YT),
          discards: 0 !== (TT & VT),
          sky: 0 !== (TT & BT) ? dT.i : 0 !== (TT & FT) ? dT.g : null,
          noise: 0 !== (TT & RT),
          stars: 0 !== (TT & ST),
          texel: 0 !== (TT & AT),
          skyCells: 0 !== (TT & DT),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(NT[mT]),
          reads: {
            vertex: UT(hT[2 * mT]),
            fragment: UT(hT[2 * mT + 1])
          },
          ...MT ? {
            retryModuleCode: MT
          } : {}
        }
      }))
    }
  },
  39932: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => GT,
      D: () => xT,
      G: () => DT,
      J: () => RT,
      L: () => ST,
      M: () => AT,
      c: () => yT,
      d: () => dT,
      f: () => FT,
      i: () => WT,
      m: () => MT,
      p: () => VT,
      r: () => hT,
      v: () => rT,
      x: () => oT,
      z: () => YT
    });
    const dT = 3,
      yT = 0,
      rT = 1,
      xT = 2,
      YT = {
        uniform: 3,
        am: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      GT = 10,
      oT = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      VT = {
        texture: 14,
        sampler: 15
      },
      hT = 256,
      mT = "BloxdPackInputs",
      WT = "bloxdPackInputs",
      BT = [{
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
      FT = 80;

    function RT() {
      const TT = BT.map((TT => {
          let {
            name: wT,
            type: NT
          } = TT;
          return `    ${wT}: ${NT},\n`
        })).join(""),
        wT = `@group(${dT})`,
        NT = VT;
      return `struct ${mT} {\n${TT}}\n${wT} @binding(${yT}) var<uniform> ${WT}: ${mT};\n${wT} @binding(${NT.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${wT} @binding(${NT.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function ST() {
      const TT = new Uint8Array(hT * hT * 4);
      for (let wT = 0; wT < TT.length; wT++) {
        let NT = wT ^ wT >>> 16;
        NT = Math.imul(NT, 2146121005), NT ^= NT >>> 15, NT = Math.imul(NT, 2221713035), TT[wT] = (NT ^ NT >>> 16) >>> 24
      }
      return TT
    }

    function AT(TT, wT) {
      const NT = new DataView(TT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, FT),
        [dT, yT, rT, xT, YT, GT] = BT;
      NT.setFloat32(dT.offset, wT.seconds, !0), NT.setUint32(yT.offset, wT.lit ? 1 : 0, !0);
      for (let oT = 0; oT < 3; oT++) NT.setInt32(rT.offset + 4 * oT, wT.renderOffset[oT], !0), NT.setFloat32(xT.offset + 4 * oT, wT.sunDirection[oT], !0), NT.setFloat32(YT.offset + 4 * oT, wT.eyePosition[oT], !0), NT.setFloat32(GT.offset + 4 * oT, wT.shadowDirection[oT], !0)
    }

    function DT(TT) {
      const wT = new Uint32Array(Math.max(1, TT.length));
      return TT.forEach(((TT, NT) => {
        let {
          id: dT,
          rotation: yT
        } = TT;
        wT[NT] = 65535 & dT | (3 & yT) << 16
      })), wT
    }
    const MT = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  39989: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT,
      c: () => rT,
      e: () => GT,
      g: () => xT,
      k: () => yT
    });
    const dT = /^alloc_failed (\d+) bytes$/;

    function yT(TT, wT) {
      return rT(TT, wT) ? `trap=alloc_failed ${wT} bytes` : `trap=${TT}`
    }

    function rT(TT, wT) {
      return "unreachable" === TT && wT > 0
    }

    function xT(TT, wT, NT) {
      const dT = function(TT) {
        return TT instanceof WebAssembly.RuntimeError ? /unreachable/i.test(TT.message) ? "unreachable" : /out of bounds/i.test(TT.message) ? "out_of_bounds" : "runtime_error" : (TT instanceof RangeError || TT instanceof Error && "InternalError" === TT.name) && /call stack|recursion/i.test(TT.message) ? "stack_overflow" : "js_error"
      }(TT);
      if ("unreachable" !== dT) return {
        kind: dT,
        panic: null,
        refusedBytes: 0
      };
      const yT = wT(),
        rT = NT();
      return {
        kind: dT,
        panic: rT > 0 ? null : yT,
        refusedBytes: rT
      }
    }
    const YT = 300;

    function GT(TT) {
      return TT.replace(/\s*\n\s*/g, " / ").slice(0, YT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);