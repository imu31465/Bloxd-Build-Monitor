export const id = 200;
export const ids = [200];
export const modules = {
  38822: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      e: () => Qk
    });
    var rk = jk(975),
      Yk = jk(38831);

    function Qk() {
      var kk;
      return null !== (kk = (0, rk.w)()) && void 0 !== kk ? kk : "unknown"
    }

    function wk(kk, Rk, jk, rk, Qk) {
      const wk = null === Rk ? "untimed" : `${Math.round(Rk)} ms`;
      return `frames stalled, ${jk}, gpu ${(0,Yk.c)(Qk)}, blocking ${wk}, drawn ${Math.round(kk)} ms apart, timers ${rk.timers}, timer gap ${Math.round(rk.longestGapMs)} ms`
    }
  },
  12896: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      f: () => ck,
      g: () => wk,
      k: () => Uk,
      l: () => Ak,
      p: () => Ek,
      t: () => Ck
    });
    var rk = jk(933),
      Yk = jk(7094);

    function Qk(kk) {
      return wk(kk) === rk.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function wk(kk) {
      return "object" === typeof kk && null !== kk ? kk.code : void 0
    }
    const Tk = new Set([rk.c.failedConnectionArgs.code, rk.c.failedConnectionArgs2.code, rk.c.failedConnectionArgs4.code, rk.c.failedConnectionArgs5.code]);

    function ck(kk) {
      return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Tk.has(kk.code)
    }
    let yk = 0;

    function Uk() {
      return yk++, 1 === yk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ak(kk) {
      var Rk;
      return null !== (Rk = Object.keys(Yk.d).find((Rk => Yk.d[Rk] === kk))) && void 0 !== Rk ? Rk : null
    }

    function Ck(kk) {
      return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ek = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38831: (kk, Rk, jk) => {
    function rk(kk) {
      return String(kk).replace(/\d/g, (kk => String.fromCharCode(97 + Number(kk))))
    }
    jk.d(Rk, {
      c: () => rk
    })
  },
  41713: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk
    });
    var rk = jk(41702);
    const Yk = ["boot", "core_ready", "joined"];
    class Qk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = kk, this.frames = Rk, this.onOver = jk, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = kk, this.step = jk, this.stepAtMs = kk, Rk || this.show(kk), !0)
      }
      reach(kk, Rk) {
        !this.open || Yk.indexOf(kk) <= Yk.indexOf(this.step) || (this.step = kk, this.stepAtMs = Rk, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(Rk - this.visibleFromMs, 0), this.visibleFromMs = Rk, this.gap.restart(Rk)))
      }
      pageShown(kk) {
        this.open && null === this.visibleFromMs && this.show(kk)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(kk, Rk) {
        var jk, rk, Yk, Qk;
        const wk = this.startMs;
        if (null === wk || this.over) return null;
        const Tk = null === this.visibleFromMs ? 0 : Math.max(Rk - this.visibleFromMs, 0);
        if (this.visibleMs + Tk < 2e3) return "hidden" !== kk ? this.done() : null !== this.visibleFromMs && (this.hide(Rk), this.hides++), null;
        const ck = null === this.visibleFromMs ? null : this.gap.seen(Rk),
          yk = {
            end: kk,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + Tk,
            visibleMs: this.visibleMs + Tk,
            waitedMs: Math.max(Rk - wk, 0),
            stepWaitedMs: Math.max(Rk - this.stepAtMs, 0),
            hides: this.hides,
            page: null === ck ? "" : this.gap.words(!1, Rk),
            seenMs: null !== (jk = null === ck || void 0 === ck ? void 0 : ck.spanMs) && void 0 !== jk ? jk : 0,
            rafs: null !== (rk = null === ck || void 0 === ck ? void 0 : ck.rafs) && void 0 !== rk ? rk : 0,
            timers: null !== (Yk = null === ck || void 0 === ck ? void 0 : ck.timers) && void 0 !== Yk ? Yk : 0,
            timerGapMs: null !== (Qk = null === ck || void 0 === ck ? void 0 : ck.longestGapMs) && void 0 !== Qk ? Qk : 0
          };
        return this.done(), yk
      }
      show(kk) {
        this.visibleFromMs = kk, this.gap.restart(kk), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(kk) {
        if (null === this.visibleFromMs) return;
        const Rk = Math.max(kk - this.visibleFromMs, 0);
        this.visibleMs += Rk, this.stepVisibleMs += Rk, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function wk(kk, Rk) {
      const jk = [
        ["", `boot unshown, ${kk.step}, ended ${kk.end}`], ...Rk.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...Rk.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === Rk.videoAd ? [] : [
          [", ", `ad:${Rk.videoAd}`]
        ],
        [", ", `step visible ${(0,rk.i)(kk.stepVisibleMs)}`],
        [", ", `visible ${(0,rk.i)(kk.visibleMs)}`], ...kk.page.split(" ").filter((kk => "" !== kk)).map(((kk, Rk) => [0 === Rk ? ", " : " ", kk])), [", ", `waited ${(0,rk.i)(kk.waitedMs)}`], ...kk.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, rk.f)(jk)
    }
  },
  41736: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => yk,
      j: () => Tk,
      l: () => Qk
    });
    var rk = jk(933),
      Yk = jk(3436);

    function Qk(kk) {
      const Rk = kk.endsWith(rk.j);
      return {
        text: (Rk ? kk.slice(0, -rk.j.length) : kk) || null,
        dropsCache: Rk
      }
    }
    const wk = "Either your internet isn't working or this is a bug.";

    function Tk(kk, Rk) {
      const jk = yk(kk);
      return null !== jk.name && "" === rk.c[jk.name].text && null !== Rk ? Rk : jk.reason
    }
    const ck = "You were removed from the game.";

    function yk(kk) {
      var Rk;
      let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Qk = null !== (Rk = Object.keys(rk.c).find((Rk => rk.c[Rk].code === kk))) && void 0 !== Rk ? Rk : null;
      if (null === Qk) return {
        code: kk,
        name: Qk,
        reason: null !== jk && void 0 !== jk ? jk : `${wk}\nCode: ${kk}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Tk,
        canReconnect: yk = !1
      } = rk.c[Qk], Uk = kk === rk.c.outdatedVersion.code || kk === rk.c.loadRecaptchaError.code;
      return {
        code: kk,
        name: Qk,
        reason: "" !== Tk ? Tk : null !== jk && void 0 !== jk ? jk : kk === rk.c.gameOrPluginKick.code ? ck : `Code: ${kk}`,
        canReconnect: yk,
        automaticallyReconnect: (0, Yk.v)(kk),
        requiresRefresh: Uk
      }
    }
  },
  41673: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      g: () => Uk,
      j: () => wk,
      m: () => Yk,
      n: () => Tk,
      p: () => yk
    });
    class rk extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Yk(kk) {
      return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
    }
    const Qk = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function wk(kk) {
      var Rk;
      return kk instanceof WebAssembly.RuntimeError || kk instanceof rk || Yk(kk) && Qk.test(null !== (Rk = kk.stack) && void 0 !== Rk ? Rk : "")
    }

    function Tk(kk, Rk) {
      if (wk(kk)) throw kk;
      console.error(Rk, kk)
    }

    function ck(kk, Rk, jk, Yk, Qk) {
      if (Rk % Yk !== 0 || Rk + jk > kk.byteLength) throw new rk(`${Qk}: ${jk} bytes at ${Rk}, ${Yk}-aligned, outside ${kk.byteLength} bytes of memory`)
    }

    function yk(kk, Rk, jk, rk, Yk) {
      return 0 === jk ? null : (ck(Rk, jk, rk * kk.BYTES_PER_ELEMENT, kk.BYTES_PER_ELEMENT, Yk), new kk(Rk, jk, rk))
    }

    function Uk(kk, Rk, jk, rk, Yk) {
      return 0 === Rk ? null : (ck(kk, Rk, jk, rk, Yk), new DataView(kk, Rk, jk))
    }
  },
  41792: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk
    });
    const rk = {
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
  41654: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Gk,
      d: () => Lk,
      f: () => Ck,
      h: () => Ak
    });
    const rk = 2e3,
      Yk = "unavailable";
    let Qk = () => Promise.resolve().then((() => jk(2428))),
      wk = null,
      Tk = null,
      ck = yk();

    function yk() {
      let kk = () => {};
      return {
        promise: new Promise((Rk => {
          kk = () => {
            Rk(null)
          }
        })),
        resolve: kk
      }
    }

    function Uk() {
      if (null === wk) {
        const kk = Qk();
        wk = kk, kk.then((Rk => {
          wk === kk && (Tk = Rk)
        }), (() => {
          wk === kk && (wk = null)
        }))
      }
      return wk
    }

    function Ak() {
      Uk().catch((() => {}))
    }

    function Ck() {
      ck.resolve()
    }

    function Ek(kk, Rk, jk, rk) {
      if (null === kk) return {
        errorKind: Rk,
        fingerprint: Yk,
        dedupe: `${Rk}|${rk}`
      };
      const {
        fingerprint: Qk
      } = kk.clientErrorKey(Rk, jk, rk);
      return {
        errorKind: Rk,
        fingerprint: Qk,
        dedupe: Qk
      }
    }

    function Gk(kk, Rk, jk, rk) {
      return null === Tk ? rk ? (Ak(), Ek(null, kk, Rk, jk)) : null : Ek(Tk, kk, Rk, jk)
    }
    async function Lk(kk, Rk, jk) {
      let Yk;
      const Qk = new Promise((kk => {
        Yk = setTimeout((() => {
          kk(null)
        }), rk)
      }));
      try {
        return Ek(await Promise.race([Uk(), Qk, ck.promise]), kk, Rk, jk)
      } catch {
        return Ek(null, kk, Rk, jk)
      } finally {
        clearTimeout(Yk)
      }
    }
  },
  41650: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      BUILT_IN_ANIMATIONS_SITE: () => YR,
      CAMERA_DIRECTOR_SITE: () => UR,
      CORE_ERRORS_SITE: () => hk,
      EVENT_OVERFLOW_SITE: () => rR,
      FIRST_VIEW_SITE: () => TR,
      GraphicsLostError: () => Cj,
      HIDDEN_KILL_RETRY_WORDS: () => cr,
      JOIN_SITE: () => ek,
      LEAVE_SITE: () => Wk,
      MAIN_THREAD_SITE: () => cR,
      MODEL_FEED_SITE: () => Ok,
      MODEL_POOL_SITE: () => Mk,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => GR,
      NON_FATAL_REPORTS_PER_SESSION: () => xR,
      PIXEL_N_CHANGE_MEASUREMENT: () => Oj,
      PREVIEW_ANIMATIONS_SITE: () => jR,
      QUALITY_STEPS_SITE: () => AR,
      RENDER_RELOAD_SITE: () => RR,
      REQUEST_DEVICE_SITE: () => yR,
      TEXTURE_NAMES_SITE: () => kR,
      TEXTURE_PACK_FEED_SITE: () => QR,
      TEXTURE_PACK_SWAP_SITE: () => wR,
      TurnstilePageError: () => nj,
      WASM_LOAD_SITE: () => gk,
      countRenderLost: () => Cr,
      crashError: () => VR,
      crashReportsSettled: () => MR,
      deviceLossFields: () => Qj,
      deviceLossWords: () => Tr,
      flushCrashReports: () => WR,
      joinFailureCode: () => Kj,
      loadRecoveryCode: () => bj,
      lokiTransport: () => bR,
      modelFailureCode: () => oj,
      readTrap: () => cj,
      renderLoss: () => Ar,
      renderReloadMessage: () => yr,
      reportBootUnshown: () => ej,
      reportCameraDirectorFault: () => jr,
      reportCoreErrors: () => jj,
      reportCrash: () => sR,
      reportDataLoadFailure: () => Br,
      reportDisconnect: () => Hj,
      reportDroppedRequiredLimits: () => Ij,
      reportEventOverflow: () => fj,
      reportFirstViewNoTerrain: () => hj,
      reportFirstViewUnshown: () => gj,
      reportGlOpenReload: () => dj,
      reportLightFault: () => sj,
      reportLoadRecovery: () => Bj,
      reportLoadReload: () => Sj,
      reportMainStall: () => Wj,
      reportMemoryShed: () => Pj,
      reportModelFailure: () => tj,
      reportModelPoolFailure: () => Xj,
      reportModelsModuleRetry: () => xj,
      reportNoBackendRetry: () => Lj,
      reportPageJoinFailure: () => pj,
      reportPixelNChange: () => Mj,
      reportReconnectGaveUp: () => Zj,
      reportRenderRecovery: () => hR,
      reportRenderReload: () => Lr,
      reportReplayFault: () => Rr,
      reportStaleBuildReload: () => dr,
      reportStoppedCore: () => Uj,
      reportTerrainTextureFailure: () => Dr,
      reportTexturePackFeedLoadFailure: () => Nj,
      reportTexturePackKeptOut: () => vj,
      reportUnstreamedCoreLoad: () => qj,
      reportUnusedSeat: () => Fj,
      reportWorkerLost: () => ij,
      reportWorkerStartTimeout: () => kr,
      reportWorldgenGaveUp: () => uj,
      reportWorldgenLoadFailure: () => Jj,
      reportWorldgenWorkerLost: () => Vj,
      resetCrashReports: () => kj,
      setCrashAdPreload: () => pR,
      setCrashBackend: () => aR,
      setCrashCoreRecycles: () => zR,
      setCrashScreen: () => SR,
      setCrashTransport: () => dR,
      showCrash: () => yj,
      showJoinFailure: () => aj,
      showUnsupported: () => Ej,
      unknownSkyWords: () => Rj,
      unsupportedCrashScreen: () => Gj,
      warmCrashCounts: () => PR
    });
    var rk = jk(782),
      Yk = jk(138),
      Qk = jk(913),
      wk = jk(1802),
      Tk = jk(1663),
      ck = jk(1671),
      yk = jk(2440),
      Uk = jk(975),
      Ak = jk(6949),
      Ck = jk(2435),
      Ek = jk(6703),
      Gk = jk(41654),
      Lk = jk(7800),
      Dk = jk(41659),
      bk = jk(38831),
      Bk = jk(3436),
      Ik = jk(38822),
      dk = jk(6886),
      lk = jk(835),
      Sk = jk(803),
      qk = jk(3441),
      nk = jk(9562),
      Kk = jk(1163),
      ak = jk(41668),
      pk = jk(41702),
      zk = jk(41713),
      Fk = jk(41718),
      Hk = jk(41720),
      Zk = jk(41728),
      tk = jk(41631),
      Xk = jk(3369),
      xk = jk(3373),
      Jk = jk(41760),
      Nk = jk(41708),
      vk = jk(41788),
      fk = jk(41796),
      ik = jk(6265),
      Vk = jk(41802),
      sk = jk(41574),
      uk = jk(41354),
      Pk = jk(41807);
    const mk = "[bloxd-wasm-client]",
      hk = "coreErrors",
      gk = "wasmLoad",
      ek = "join",
      Wk = "leave",
      Ok = "modelFeed",
      Mk = "modelWorkerPool",
      kR = "textureNames",
      RR = "renderReload",
      jR = "previewAnimations",
      rR = "eventOverflow",
      YR = "builtInAnimations",
      QR = "texturePackFeed",
      wR = "texturePackSwap",
      TR = "firstView",
      cR = "mainThread",
      yR = "requestDevice",
      UR = "cameraDirector",
      AR = "qualitySteps",
      CR = 300,
      ER = 64,
      GR = 8;
    let LR = 0;
    const DR = new Set,
      bR = (kk, Rk) => {
        const jk = FR[kk.kind],
          rk = {
            backend: qR,
            adPreload: nR,
            coreRecycles: KR
          };
        if (null === jk) return void BR(kk, Rk, rk, null);
        const Yk = (0, Gk.b)(jk, kk.message, kk.code, kk.fatal);
        null === Yk ? eR("Loki", (async () => {
          BR(kk, Rk, rk, await (0, Gk.d)(jk, kk.message, kk.code))
        })) : BR(kk, Rk, rk, Yk)
      };

    function BR(kk, Rk, jk, rk) {
      let {
        backend: Yk,
        adPreload: Qk,
        coreRecycles: wk
      } = jk;
      const {
        kind: Tk,
        code: yk,
        site: Uk,
        fatal: Ak,
        details: Ek
      } = kk;
      if (!Ak)
        if (null === rk || (0, Ck.c)(rk.errorKind) || DR.has(rk.dedupe)) {
          if (LR >= GR) return;
          LR++
        } else DR.add(rk.dedupe);
      const Gk = {
        ...Ek,
        kind: Tk,
        code: yk,
        site: Uk,
        fatal: String(Ak),
        backend: Yk
      };
      Qk && (Gk.adPreload = "true"), wk > 0 && (Gk.coreRecycles = String(wk)), null !== rk && (Gk.errorKind = rk.errorKind, Gk.fingerprint = rk.fingerprint), Rk instanceof Error && "string" === typeof Rk.stack && (Gk.causeStack = Rk.stack.slice(0, 2e3)), (0, ck.yI)(VR(kk, Rk), Gk)
    }
    let IR = bR;

    function dR(kk) {
      const Rk = IR;
      return IR = kk, Rk
    }
    let lR = () => {};

    function SR(kk) {
      const Rk = lR;
      return lR = kk, Rk
    }
    let qR = "unpicked",
      nR = !1,
      KR = 0;

    function aR(kk) {
      qR = kk
    }

    function pR(kk) {
      nR = kk
    }

    function zR(kk) {
      KR = kk
    }
    const FR = {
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
      HR = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      ZR = new Set(["unstreamedLoad"]),
      oR = new Set(["linkCensus", "linksReadAfterView", "pixelNChange"]);

    function tR(kk) {
      return oR.has(kk) || ZR.has(kk)
    }
    let XR = !1;
    const xR = 20,
      JR = new Map;
    let NR = 0,
      vR = 0;
    const fR = new Set,
      iR = new Set;

    function VR(kk, Rk) {
      const jk = Object.assign(new Error(`${kk.code}: ${kk.message}`), {
        name: "WasmClientCrash",
        cause: null !== Rk && void 0 !== Rk ? Rk : void 0
      });
      return Rk instanceof Error && Rk.stack && (jk.stack = Rk.stack), jk
    }

    function sR(kk) {
      var Rk, rk;
      const {
        kind: Yk,
        code: Qk,
        site: wk,
        fatal: Tk,
        message: ck,
        error: Uk
      } = kk, Ak = !1 !== kk.toTransport && !ZR.has(Yk), Ck = !Tk && Ak && !oR.has(Yk), Ek = {
        kind: Yk,
        code: Qk,
        site: wk,
        fatal: Tk,
        message: ck,
        details: null !== (Rk = kk.details) && void 0 !== Rk ? Rk : {}
      };
      void 0 !== kk.countContext && (Ek.countContext = kk.countContext);
      const Gk = `${Qk}@${wk}${void 0===kk.instance?"":`#${kk.instance}`}${Tk?"!":""}`,
        Lk = (null !== (rk = JR.get(Gk)) && void 0 !== rk ? rk : 0) + 1;
      if (JR.set(Gk, Lk), 1 === Lk && (tR(Yk) || gR((() => {
          const Rk = kk.countAs;
          void 0 === Rk || fR.has(Rk.errorKind) ? (0, yk.k)(Yk, Qk, ck) : (0, yk.j)(Rk.errorKind, Rk.code, `${Rk.error.name}: ${Rk.error.message}`)
        }))), void 0 !== kk.countAs && 1 === Lk && mR(kk.countAs), Lk > 1 ? 0 === (Lk & Lk - 1) && gR((() => {
          console.warn(`${mk} ${Qk} at ${wk} reported ${Lk} times`)
        })) : Ck && NR >= xR ? gR((() => {
          console.warn(`${mk} ${Yk} ${Qk} at ${wk}: ${ck} (not sent: the session's ${xR} went)`, Ek.details, null !== Uk && void 0 !== Uk ? Uk : "")
        })) : (Ck && NR++, function(kk, Rk, rk, Yk) {
          var Qk, wk;
          const {
            kind: Tk,
            code: ck,
            site: Uk,
            fatal: Ak,
            message: Ck,
            details: Ek
          } = kk;
          gR((() => {
            (Ak ? console.error : console.warn)(`${mk} ${Tk} ${ck} at ${Uk}: ${Ck}`, Ek, null !== Rk && void 0 !== Rk ? Rk : "")
          }));
          const Gk = HR[Tk],
            Lk = null !== (Qk = null !== (wk = FR[Tk]) && void 0 !== wk ? wk : Gk) && void 0 !== Qk ? Qk : null;
          Yk || null === Lk || uR((async () => {
            const {
              reportCappedWasmFailure: Rk,
              reportUncappedWasmFailure: rk,
              reportWasmFailure: Yk
            } = await jk.e(288).then((() => jk(38815))), Qk = oR.has(Tk) ? rk : void 0 === Gk ? Yk : Rk, wk = function(kk) {
              let {
                kind: Rk,
                site: jk,
                fatal: rk,
                details: Yk,
                countContext: Qk
              } = kk;
              if ("crash" !== Rk) return Qk;
              return {
                ...Yk,
                site: jk,
                fatal: String(rk)
              }
            }(kk), Uk = () => {
              void 0 === wk ? Qk(Lk, Ck, ck) : Qk(Lk, Ck, ck, wk)
            };
            tR(Tk) ? (0, yk.d)(Uk) : Uk()
          }));
          rk && gR((() => {
            IR(kk, Rk)
          }))
        }(Ek, Uk, Ak, void 0 !== kk.countAs)), Tk) {
        var Dk;
        const Rk = null !== (Dk = kk.screen) && void 0 !== Dk ? Dk : {
          text: (0, fk.h)(Ek, !0),
          reload: !0,
          stillBlocked: null
        };
        gR((() => {
          lR(Rk)
        }))
      }
      return Ek
    }

    function uR(kk) {
      eR("counts", (async () => {
        const {
          peekVisitSessionId: Rk
        } = await Promise.resolve().then((() => jk(1245)));
        null !== Rk() && (await kk(), XR = !0)
      }))
    }

    function PR() {
      Promise.all([Promise.resolve().then((() => jk(1245))), jk.e(288).then((() => jk(38815)))]).catch((kk => {
        console.warn(`${mk} the counts' modules didn't load ahead`, kk)
      }))
    }

    function mR(kk) {
      fR.has(kk.errorKind) || (fR.add(kk.errorKind), uR((async () => {
        const {
          reportClientError: Rk
        } = await Promise.resolve().then((() => jk(2421)));
        Rk(kk.errorKind, kk.error, kk.code, !0, void 0, kk.fields)
      })))
    }

    function hR(kk, Rk) {
      eR("render_lost", (async () => {
        const [{
          reportClientError: rk
        }, {
          CAPPED_COUNTS_VISIT_CAP: Yk
        }] = await Promise.all([Promise.resolve().then((() => jk(2421))), jk.e(288).then((() => jk(38815)))]);
        rk("render_lost", Rk, kk, !0, Yk)
      }))
    }

    function gR(kk) {
      try {
        kk()
      } catch (Rk) {
        try {
          console.warn(`${mk} could not send a report`, Rk)
        } catch {}
      }
    }

    function eR(kk, Rk) {
      try {
        const jk = Rk().catch((Rk => {
          console.warn(`${mk} could not send the report to ${kk}`, Rk)
        })).finally((() => {
          iR.delete(jk)
        }));
        iR.add(jk)
      } catch (jk) {
        console.warn(`${mk} could not send the report to ${kk}`, jk)
      }
    }
    async function WR(kk) {
      let Rk;
      (0, Gk.f)();
      const jk = new Promise((jk => {
        Rk = setTimeout(jk, kk)
      }));
      await Promise.race([OR(), jk]), clearTimeout(Rk)
    }
    async function OR() {
      if (await Promise.allSettled([...iR]), XR) try {
        const {
          flushClientAnalyticsEvents: kk
        } = await Promise.resolve().then((() => jk(2009)));
        await kk()
      } catch (kk) {
        console.warn(`${mk} could not send the counts`, kk)
      }
    }
    async function MR() {
      for (; iR.size > 0;) await Promise.allSettled([...iR])
    }

    function kj() {
      JR.clear(), NR = 0, XR = !1, LR = 0, DR.clear(), vR = 0, fR.clear(), (0, Dk.T)()
    }

    function Rj(kk) {
      const Rk = "object" === typeof kk && null !== kk ? kk.type : kk;
      return "string" !== typeof Rk ? "sky not named" : `sky ${JSON.stringify(Array.from(Rk).slice(0,ER).join(""))}`
    }

    function jj(kk, Rk, jk, rk, Yk) {
      vR += Rk;
      for (const {
          code: yk,
          detail: Uk
        }
        of kk) {
        var Qk, wk, ck;
        const kk = (0, Lk.be)(yk),
          Rk = (0, Dk.x)(yk, Uk),
          Ck = Rk || (0, Dk.r)(yk, Uk),
          Ek = (0, Dk.K)(yk, Uk),
          Gk = Rk ? "CORE-RenderPreviewLinkPending" : Ck ? "CORE-RenderLinkPending" : null !== Ek ? (0, Dk.G)(Ek) : `CORE-${kk}`,
          Bk = (0, Dk.l)(yk, Uk),
          Ik = null === rk || void 0 === rk ? void 0 : rk(yk, Uk),
          dk = void 0 !== (null === Bk || void 0 === Bk ? void 0 : Bk.gpuDetails),
          lk = dk ? null === (Qk = (0, Sk.y)()) || void 0 === Qk ? void 0 : Qk.renderer : void 0,
          qk = dk ? ` ${(0,Dk.Q)()}` : "",
          nk = Array.from([lk && `gpu ${(0,bk.c)(lk)}`, Ik].filter(Boolean).join("; ")).slice(0, CR).join(""),
          Kk = `core error ${kk}${null!==(wk=null===Bk||void 0===Bk?void 0:Bk.words)&&void 0!==wk?wk:""}${qk}${nk?`: ${nk}`:""}`,
          ak = {
            errorCode: String(yk),
            detail: String(Uk),
            droppedBefore: String(vR),
            wasmBuild: jk.wasm,
            clientVersion: jk.client,
            ...null === Bk || void 0 === Bk ? void 0 : Bk.gpuDetails,
            ...Qj(yk, Uk)
          };
        if ((0, Dk.C)(yk, Uk) && (0, Ak.j)(), (0, Dk.y)(yk, Uk)) {
          const kk = (0, Dk.X)(yk, Uk, Dk.e);
          null !== kk && (0, Ak.e)(kk);
          const Rk = (0, Dk.X)(yk, Uk, Dk.h);
          null !== Rk && (0, Ak.h)(Rk), gR((() => {
            console.info(`${mk} coreError ${Gk}: ${Kk} (not sent: a session's underwater twins note, no failure)`, ak);
            const kk = (0, Dk._)(yk, Uk);
            null !== kk && (0, Tk.M)({
              path: kk,
              atMs: performance.now()
            })
          }))
        } else null !== Bk && (0, Dk.S)(Bk) ? gR((() => {
          console.warn(`${mk} coreError ${Gk}: ${Kk} (not sent: the session's render warnings of its kind went)`, ak)
        })) : Yj(yk) ? gR((() => {
          console.warn(`${mk} coreError ${Gk}: ${Kk} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, ak)
        })) : sR({
          kind: Ck || "recovered" === Ek ? "recovered" : Tj(yk, Uk),
          code: Gk,
          site: hk,
          fatal: !1,
          message: Kk,
          details: ak,
          instance: null !== (ck = null === Bk || void 0 === Bk ? void 0 : Bk.instance) && void 0 !== ck ? ck : wj(yk, Uk, Yk),
          countContext: (null === Bk || void 0 === Bk ? void 0 : Bk.countContext) && rj(Bk.countContext, Ik)
        })
      }
    }

    function rj(kk, Rk) {
      const jk = {
          ...kk
        },
        rk = "link_read" === kk.twinsCall ? (0, Dk.W)(Rk) : null;
      null !== rk && (jk.twinsProgram = rk);
      const Yk = (0, Uk.f)();
      return null !== Yk && (jk.gpuFamily = Yk), jk
    }

    function Yj(kk) {
      if (kk !== Lk.D.AudioUnknownSound && kk !== Lk.D.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Rk,
        lobbyName: jk
      } = (0, wk.e)();
      return null !== Rk && (!!(0, rk.j)(Rk) || kk === Lk.D.AudioUnknownSound && (0, Yk.l)(Rk, jk))
    }

    function Qj(kk, Rk) {
      if (kk !== Lk.D.RenderDeviceLost) return;
      const jk = Rk >>> Lk.L.LINKS_IN_FLIGHT_SHIFT & Lk.L.LINKS_IN_FLIGHT_MAX,
        rk = Rk >>> Lk.L.OLDEST_LINK_SHIFT & Lk.L.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(jk),
        oldestLinkMs: String(rk * Lk.L.OLDEST_LINK_UNIT_MS)
      }
    }

    function wj(kk, Rk, jk) {
      if (kk === Lk.D.RenderDeviceLost) return null !== jk && void 0 !== jk ? jk : 0 !== (Rk & Lk.L.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Tj(kk, Rk) {
      return kk === Lk.D.JobsHeapGaveUp ? "meshHeap" : (0, Dk.t)(kk, Rk) ? "linksReadAfterView" : (0, Dk.o)(kk, Rk) ? "linkCensus" : "coreError"
    }

    function cj(kk) {
      return (0, Vk.m)(kk instanceof sk.d ? kk.trap : kk, Xk.w, Xk.T)
    }

    function yj(kk, Rk, jk) {
      return Aj(kk, Rk, jk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Uj(kk, Rk, jk) {
      return Aj(kk, Rk, jk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Aj(kk, Rk, jk, rk, Yk) {
      let {
        memoryDetails: Qk = {},
        memoryStep: wk
      } = rk;
      const {
        code: Tk,
        details: ck,
        message: yk
      } = (0, ak.S)(kk, Rk), Uk = [];
      Object.assign(ck, (0, uk.c)(kk.error)), null !== jk && (ck.trapKind = jk.kind, null !== jk.panic && (ck.panic = (0, Vk.i)(jk.panic)), jk.refusedBytes > 0 && (ck.refusedAllocation = String(jk.refusedBytes)), Uk.push((0, Vk.q)(jk.kind, jk.refusedBytes))), void 0 !== wk && Uk.push(`memory=${wk}`);
      const Ak = kk.error instanceof Cj;
      return sR({
        kind: "crash",
        code: Tk,
        site: kk.site,
        fatal: Yk,
        message: [...Uk, yk].join("; "),
        details: {
          ...ck,
          ...Qk,
          ...void 0 === wk ? {} : {
            memoryStep: wk
          }
        },
        error: kk.error,
        screen: Ak ? Gj("graphicsLost") : void 0 !== wk ? Gj("memory") : void 0
      })
    }
    class Cj extends Error {}

    function Ej(kk, Rk, jk) {
      return sR({
        kind: "unsupported",
        code: Rk,
        site: gk,
        fatal: !0,
        message: jk,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: kk,
          status: Rk
        },
        screen: Gj(kk)
      })
    }

    function Gj(kk) {
      const Rk = (0, Qk.C)(lk.siteUsed),
        jk = (0, fk.x)(kk, Rk),
        rk = "noContext" === kk || "graphicsLost" === kk ? (0, fk.p)(kk, Rk) : null;
      return {
        text: jk,
        reload: "general:tryAgain" === jk.confirm,
        stillBlocked: rk
      }
    }

    function Lj(kk, Rk, jk) {
      return sR({
        kind: "recovered",
        code: "reprobed" === kk ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: gk,
        fatal: !1,
        message: jk,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Rk,
          step: kk
        }
      })
    }
    const Dj = 9;

    function bj(kk) {
      const Rk = "recovered" === kk.outcome ? "recovered" : "gave_up",
        jk = "load" === kk.step ? `wasm_load_${Rk}${kk.oom?"_oom":""}` : `no_context_${Rk}`;
      return "recovered" === kk.outcome ? `${jk}_t${Math.min(kk.tries,Dj)}` : "load" === kk.step ? `${jk}_${kk.stage}` : jk
    }

    function Bj(kk) {
      const {
        step: Rk,
        outcome: jk,
        tries: rk,
        detail: Yk,
        details: Qk = {}
      } = kk, wk = "load" === kk.step ? {
        stage: kk.stage,
        ...kk.oom ? {
          oom: "true"
        } : {}
      } : {};
      return sR({
        kind: "recovered",
        code: bj(kk),
        site: gk,
        fatal: !1,
        message: Yk,
        details: {
          ...Qk,
          step: Rk,
          outcome: jk,
          tries: String(rk),
          ...wk
        }
      })
    }

    function Ij(kk) {
      return sR({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: yR,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: kk.join(",")
        }
      })
    }

    function dj(kk) {
      return sR({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: gk,
        fatal: !1,
        message: kk
      })
    }
    const lj = "reload=wasm";

    function Sj(kk, Rk, jk) {
      return sR({
        kind: "unsupported",
        code: Rk,
        site: gk,
        fatal: !1,
        message: [lj, jk].join("; "),
        details: {
          cause: kk,
          status: Rk,
          fallback: "wasmReload"
        }
      })
    }

    function qj() {
      const {
        code: kk,
        message: Rk
      } = ik.b;
      return sR({
        kind: "unstreamedLoad",
        code: kk,
        site: gk,
        fatal: !1,
        message: Rk
      })
    }
    class nj extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Kj(kk) {
      return kk instanceof Hk.l ? 0 === kk.code ? "JOIN-matchmake" : `JOIN-${kk.code}` : kk instanceof Hk.c ? 0 === kk.code ? `JOIN-${kk.stage}` : `JOIN-${kk.stage}-${kk.code}` : kk instanceof Fk.e ? "JOIN-gameCode" : kk instanceof nj ? "JOIN-turnstilePage" : kk instanceof Hk.y ? "JOIN-trafficCheck" : kk instanceof nk.e ? "JOIN-timeout" : "JOIN-network"
    }

    function aj(kk, Rk) {
      const jk = (0, uk.k)(kk),
        rk = {
          wasmBuild: Rk.wasm,
          clientVersion: Rk.client
        },
        Yk = kk instanceof nj ? {
          text: (0, fk.s)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Qk = (0, Zk.i)(kk),
        wk = "expected" !== Qk;
      return sR({
        kind: "join",
        code: Kj(kk),
        site: ek,
        fatal: !0,
        message: jk,
        details: rk,
        error: kk,
        screen: Yk,
        toTransport: wk,
        instance: Qk
      })
    }

    function pj(kk, Rk, jk) {
      var rk;
      const Yk = (0, Zk.i)(kk),
        Qk = {
          cause: (kk instanceof Hk.c || kk instanceof Hk.l) && null !== (rk = kk.serverText) && void 0 !== rk ? rk : "",
          sinceJoinStart: (0, qk.e)(jk.sinceJoinStartMs),
          game: jk.game,
          ...(0, qk.k)(),
          wasmBuild: Rk.wasm,
          clientVersion: Rk.client
        };
      return sR({
        kind: "pageJoin",
        code: Kj(kk),
        site: ek,
        fatal: !1,
        message: (0, uk.k)(kk),
        details: Qk,
        error: kk,
        toTransport: "unrecognised" === Yk,
        instance: Yk
      })
    }
    const zj = {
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

    function Fj(kk, Rk) {
      let {
        unused: jk,
        answered: rk,
        xJ: Yk
      } = kk;
      const {
        code: Qk,
        message: wk
      } = zj[jk], Tk = {
        unused: jk,
        answered: String(rk),
        xJ: String(Yk),
        wasmBuild: Rk.wasm,
        clientVersion: Rk.client
      };
      return sR({
        kind: "seat",
        code: Qk,
        site: ek,
        fatal: !1,
        message: wk,
        details: Tk
      })
    }

    function Hj(kk, Rk, jk) {
      var rk;
      let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (rk = kk.name) && void 0 !== rk ? rk : String(kk.code);
      const Qk = {
          closeCode: String(kk.code),
          recognised: String(null !== kk.name),
          closeReason: jk.closeReason,
          sinceJoined: (0, qk.e)(jk.sinceJoinedMs),
          game: jk.game,
          ...(0, qk.k)(),
          wasmBuild: Rk.wasm,
          clientVersion: Rk.client
        },
        wk = null === kk.name && !(0, qk.h)(kk.code);
      return sR({
        kind: "disconnect",
        code: Yk,
        site: Wk,
        fatal: !1,
        message: "Left room",
        details: Qk,
        toTransport: wk
      })
    }

    function Zj(kk, Rk) {
      const jk = {
        ...(0, Bk.B)(kk),
        wasmBuild: Rk.wasm,
        clientVersion: Rk.client
      };
      return sR({
        kind: "disconnect",
        code: `reconnect-${(0,Bk.y)(kk)}`,
        site: ek,
        fatal: !1,
        message: "Reconnect failed",
        details: jk
      })
    }

    function oj(kk) {
      return kk.error instanceof xk.f ? `MODEL-${kk.error.status}` : kk.error instanceof Jk.k ? "MODEL-ring" : "MODEL-network"
    }

    function tj(kk, Rk) {
      const jk = oj(kk),
        rk = `model file ${kk.file} ${kk.startup?"(startup) ":""}could not load`,
        Yk = {
          file: String(kk.file),
          url: kk.url,
          wasmBuild: Rk.wasm,
          clientVersion: Rk.client
        };
      return sR({
        kind: kk.startup ? "model" : "modelLate",
        code: jk,
        site: Ok,
        fatal: kk.startup,
        message: rk,
        details: Yk,
        error: kk.error
      })
    }

    function Xj(kk, Rk) {
      const jk = {
        wasmBuild: Rk.wasm,
        clientVersion: Rk.client
      };
      return sR({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Mk,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: jk,
        error: kk
      })
    }

    function xj(kk, Rk, jk) {
      const rk = {
        delayMs: String(Rk),
        wasmBuild: jk.wasm,
        clientVersion: jk.client
      };
      kk instanceof xk.f && (rk.status = String(kk.status));
      return sR({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Mk,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: rk,
        error: kk
      })
    }

    function Jj(kk, Rk) {
      const jk = {
        wasmBuild: Rk.wasm,
        clientVersion: Rk.client
      };
      return sR({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: ak.M,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: jk,
        error: kk
      })
    }

    function Nj(kk, Rk) {
      const jk = {
        wasmBuild: Rk.wasm,
        clientVersion: Rk.client
      };
      return sR({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: QR,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: jk,
        error: kk
      })
    }

    function vj(kk, Rk, jk, rk) {
      const Yk = {
        wasmBuild: rk.wasm,
        clientVersion: rk.client
      };
      return sR({
        kind: "texturePackKeptOut",
        code: (0, Ek.f)("wasm", kk, Rk),
        site: wR,
        fatal: !1,
        message: Rk.detail,
        details: Yk,
        error: jk
      })
    }

    function fj(kk, Rk) {
      const {
        frames: jk,
        acks: rk,
        mask: Yk,
        outcome: Qk
      } = kk, wk = {
        frames: String(jk),
        acks: String(rk),
        mask: String(Yk),
        outcome: null !== Qk && void 0 !== Qk ? Qk : "resynced",
        wasmBuild: Rk.wasm,
        clientVersion: Rk.client
      };
      return sR({
        kind: "recovered",
        code: "rejoined" === Qk ? "CORE-eventOverflowRejoin" : "failed" === Qk ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: rR,
        fatal: !1,
        message: `the event buffer refused records in ${jk} frames`,
        details: wk
      })
    }

    function ij(kk, Rk, jk) {
      return sR({
        kind: "recovered",
        code: "CORE-workerLost",
        site: kk,
        fatal: !1,
        message: `a ${kk} worker was lost`,
        details: {
          reason: Rk,
          wasmBuild: jk.wasm,
          clientVersion: jk.client
        }
      })
    }

    function Vj(kk, Rk, jk, rk) {
      const Yk = {
          reason: kk,
          pageBuild: rk.build,
          pageAgeMin: String(Math.floor(rk.ageMs / 6e4)),
          wasmBuild: jk.wasm,
          clientVersion: jk.client
        },
        Qk = Rk ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return sR({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: ak.M,
        fatal: !1,
        message: Qk,
        details: Yk
      })
    }

    function sj(kk, Rk, jk) {
      const rk = {
        wasmBuild: jk.wasm,
        clientVersion: jk.client
      };
      return sR({
        kind: "recovered",
        code: kk,
        site: ak.v,
        fatal: !1,
        message: Rk,
        details: rk
      })
    }

    function uj(kk, Rk) {
      const jk = {
        lastReason: kk,
        wasmBuild: Rk.wasm,
        clientVersion: Rk.client
      };
      return sR({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: ak.M,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: jk
      })
    }

    function Pj(kk, Rk, jk) {
      return sR({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: ak.r,
        fatal: !1,
        message: `${(0,tk.p)(kk)}: the session shed load`,
        details: {
          cause: kk,
          ...Rk,
          wasmBuild: jk.wasm,
          clientVersion: jk.client
        }
      })
    }

    function mj(kk, Rk, jk, rk) {
      var Yk, Qk;
      return {
        game: kk,
        cause: Rk,
        census: null === jk ? "none" : JSON.stringify(jk),
        gpu: null !== (Yk = null === (Qk = (0, Sk.y)()) || void 0 === Qk ? void 0 : Qk.renderer) && void 0 !== Yk ? Yk : "",
        browser: (0, Dk.Q)(),
        wasmBuild: rk.wasm,
        clientVersion: rk.client
      }
    }

    function hj(kk, Rk, jk, rk) {
      const Yk = (0, Dk.R)(),
        Qk = {
          ...mj(kk, Rk, jk, rk),
          renderWarned: String(Yk)
        },
        wk = `first view drew no whole terrain in ${Nk.d/1e3} s, ${Rk}${Yk?", render warned":""}`;
      return sR({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: TR,
        fatal: !1,
        message: wk,
        details: Qk
      })
    }

    function gj(kk, Rk, jk, rk, Yk) {
      const Qk = {
          ...mj(kk, jk.cause, rk, Yk),
          waitedMs: String(Math.round(Rk.waitedMs)),
          visibleMs: String(Math.round(Rk.visibleMs)),
          drawnMs: String(Math.round(Rk.drawnMs)),
          frames: String(Rk.frames),
          renderPending: String(jk.renderPending),
          viewWait: null === jk.wait ? "none" : jk.wait.slice(0, 6).join(",")
        },
        wk = (0, pk.g)(Rk, jk);
      return sR({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: TR,
        fatal: !1,
        message: wk,
        details: Qk
      })
    }

    function ej(kk, Rk, jk, rk) {
      var Yk, Qk;
      const wk = {
          game: kk,
          step: Rk.step,
          end: Rk.end,
          matchmaking: String(jk.matchmaking),
          pack: String(jk.pack),
          videoAd: jk.videoAd,
          stepVisibleMs: String(Math.round(Rk.stepVisibleMs)),
          visibleMs: String(Math.round(Rk.visibleMs)),
          stepWaitedMs: String(Math.round(Rk.stepWaitedMs)),
          waitedMs: String(Math.round(Rk.waitedMs)),
          hides: String(Rk.hides),
          seenMs: String(Math.round(Rk.seenMs)),
          rafs: String(Rk.rafs),
          timers: String(Rk.timers),
          timerGapMs: String(Math.round(Rk.timerGapMs)),
          gpu: null !== (Yk = null === (Qk = (0, Sk.y)()) || void 0 === Qk ? void 0 : Qk.renderer) && void 0 !== Yk ? Yk : "",
          browser: (0, Dk.Q)(),
          wasmBuild: rk.wasm,
          clientVersion: rk.client
        },
        Tk = (0, zk.h)(Rk, jk);
      return sR({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: TR,
        fatal: !1,
        message: Tk,
        details: wk
      })
    }

    function Wj(kk, Rk, jk, rk, Yk) {
      const Qk = (0, Ik.e)(),
        wk = (0, Ik.d)(kk, Rk, jk, rk, Qk),
        Tk = {
          gpuModel: Qk,
          wasmBuild: Yk.wasm,
          clientVersion: Yk.client
        };
      return sR({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: cR,
        fatal: !1,
        message: wk,
        details: Tk
      })
    }
    const Oj = "pixel_n_change";

    function Mj(kk, Rk, jk, rk) {
      const Yk = "CORE-pixelNChange";
      (0, ck.logClientMeasurement)(Oj, rk, {
        ...jk,
        code: Yk,
        message: Rk
      });
      const Qk = {
        ...jk,
        ...Object.fromEntries(Object.entries(rk).map((kk => {
          let [Rk, jk] = kk;
          return [Rk, String(jk)]
        })))
      };
      return sR({
        kind: "pixelNChange",
        code: Yk,
        site: AR,
        fatal: !1,
        message: Rk,
        details: Qk,
        instance: kk,
        toTransport: !1
      })
    }

    function kr(kk, Rk, jk) {
      return sR({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: kk,
        fatal: !1,
        message: `a ${kk} worker did not start`,
        details: {
          waitedMs: String(Math.round(Rk)),
          wasmBuild: jk.wasm,
          clientVersion: jk.client
        }
      })
    }

    function Rr(kk, Rk, jk) {
      return sR({
        kind: "recovered",
        code: "CORE-replayFault",
        site: kk,
        fatal: !1,
        message: `the replay's ${kk} failed`,
        details: {
          wasmBuild: jk.wasm,
          clientVersion: jk.client
        },
        error: Rk
      })
    }

    function jr(kk, Rk) {
      const jk = {
          wasmBuild: Rk.wasm,
          clientVersion: Rk.client
        },
        rk = kk instanceof Error ? kk.message : String(kk);
      return sR({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: UR,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: jk,
        instance: rk,
        error: kk
      })
    }
    const rr = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Yr(kk) {
      if (0 === kk) return "none";
      const Rk = [60, 600, 3600].find((Rk => kk < Rk));
      return void 0 === Rk ? "ge3600" : `lt${Rk}`
    }

    function Qr(kk, Rk) {
      return null === kk ? "unbound" : (0, dk.i)(Rk - kk)
    }
    const wr = ["first", "second", "third"];

    function Tr(kk, Rk) {
      var jk;
      let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", Yk > 0 ? `hidden restore ${null!==(jk=wr[Yk-1])&&void 0!==jk?jk:(0,bk.c)(String(Yk))}` : "", 0 !== (kk & Lk.L.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (kk & Lk.L.LINKS_RUNNING) ? "links running" : "", `frames ${(0,bk.c)(Yr(kk&Lk.L.FRAMES))}`, `up ${(0,bk.c)(Qr(Rk,rk))}`].filter(Boolean).join(", ")
    }
    const cr = ", reloading on webgpu after a hidden gpu process kill";

    function yr(kk, Rk, jk) {
      const rk = "lost" === Rk && void 0 !== jk ? ` (${jk})` : "";
      return `the ${kk} ${rr[Rk]}${rk}`
    }
    const Ur = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Ar(kk, Rk, jk, rk) {
      var Yk;
      let {
        restoreLost: Qk = !1,
        adapterRemembered: wk = !1,
        hiddenKillRetry: Tk = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const yk = null === jk || void 0 === jk ? void 0 : jk.message,
        Uk = "pipeline_failed" === Rk ? Rk : jk instanceof Kk.e ? "timeout" : (0, dk.s)("frames_refused" === Rk, "string" === typeof yk ? yk : "", "destroyed" === Gr(jk)),
        Ak = null === rk.boundAtMs ? "unbound" : `up${(0,dk.f)(ck-rk.boundAtMs)}`,
        Ck = null === rk.adapter ? "no adapter" : (0, dk.o)(rk.adapter),
        Ek = `${!0===rk.indirectHangs?" ih":""}${!0===rk.restoresSkipped?" nr":""}${Qk?" rl":""}${wk?" ar":""}${Tk?" hk":""}`,
        Gk = `${Uk} ${(0,Kk.f)()?"hidden":"visible"} ${Ak}${Ek} ${Ck}`;
      if ("webgpu" !== kk || "lost" !== Rk && "frames_refused" !== Rk) return {
        detail: Gk,
        count: void 0
      };
      return {
        detail: Gk,
        count: {
          errorKind: "render_lost",
          error: new Error(Gk),
          code: (0, dk.z)(Uk, null !== (Yk = rk.boundAtMs) && void 0 !== Yk ? Yk : ck, ck).code,
          fields: {
            renderBackend: Pk.e.webgpu
          }
        }
      }
    }

    function Cr(kk, Rk, jk) {
      const {
        count: rk
      } = Ar("webgpu", kk, Rk, jk);
      void 0 !== rk && mR(rk)
    }
    const Er = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Gr(kk) {
      var Rk;
      return null !== (Rk = kk instanceof Error ? kk.reason : void 0) && void 0 !== Rk ? Rk : ""
    }

    function Lr(kk, Rk, rk) {
      var Yk, Qk, wk, Tk, ck;
      let {
        from: yk,
        cause: Ak = "lost",
        restoreLost: Ck = !1,
        adapterRemembered: Ek = !1,
        error: Gk,
        context: Lk = Ur,
        session: Bk = Er,
        hiddenRestores: Ik = 0,
        hiddenKillRetry: Sk = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: nk,
        count: Kk
      } = Ar(kk, Ak, Gk, Lk, {
        restoreLost: Ck,
        adapterRemembered: Ek,
        hiddenKillRetry: Sk
      }, qk), ak = {
        reloadFrom: null !== yk && void 0 !== yk ? yk : "",
        losses: String(Rk),
        cause: Ak,
        detail: nk,
        vendor: null !== (Yk = null === (Qk = Lk.adapter) || void 0 === Qk ? void 0 : Qk.vendor) && void 0 !== Yk ? Yk : "",
        architecture: null !== (wk = null === (Tk = Lk.adapter) || void 0 === Tk ? void 0 : Tk.architecture) && void 0 !== wk ? wk : "",
        indirectHangs: String(Lk.indirectHangs),
        restoresSkipped: String(Lk.restoresSkipped),
        restoreLost: String(Ck),
        adapterRemembered: String(Ek),
        lossReason: Gr(Gk),
        hiddenRestores: String(Ik),
        hiddenKillRetry: String(Sk),
        samples: String(Bk.samples),
        sunShadows: String(Bk.sunShadows),
        renderDistance: String(Bk.renderDistance),
        gpuFamily: null !== (ck = (0, Uk.f)()) && void 0 !== ck ? ck : "",
        browser: (0, Dk.Q)(),
        siteUsed: lk.siteUsed,
        wasmBuild: rk.wasm,
        clientVersion: rk.client
      }, pk = "webgpu" !== kk && void 0 !== yk ? function(kk, Rk, jk, rk) {
        return `: ${kk}, ${Rk?"restore lost":"not restored"}, up ${(0,bk.c)(Qr(jk,rk))}`
      }(yk, Ck, Lk.boundAtMs, qk) : "", zk = Sk ? cr : "", Fk = `${yr(kk,Ak)}${pk}${zk}`, Hk = sR({
        kind: "recovered",
        code: "CORE-renderLost",
        site: RR,
        fatal: !1,
        message: Fk,
        details: ak,
        error: Gk,
        countAs: Kk
      });
      return eR("ga", (async () => {
        const {
          logError: Rk
        } = await Promise.resolve().then((() => jk(5890))), rk = `${dk.e["webgpu"===kk?"WebGPU":"WebGL2"]}\n Error: ${nk}`;
        Rk("warning", rk), Rk("error", rk)
      })), Hk
    }

    function Dr(kk, Rk) {
      var jk, rk;
      const Yk = null === kk.name ? "TEXTURE-sources" : null === kk.url ? "TEXTURE-nourl" : kk.error instanceof vk.c ? `TEXTURE-${kk.error.status}` : "TEXTURE-network",
        Qk = null === kk.name ? "terrain textures could not load" : `terrain texture ${kk.name} could not load`,
        wk = {
          texture: null !== (jk = kk.name) && void 0 !== jk ? jk : "",
          url: null !== (rk = kk.url) && void 0 !== rk ? rk : "",
          wasmBuild: Rk.wasm,
          clientVersion: Rk.client
        };
      return sR({
        kind: "terrainTexture",
        code: Yk,
        site: ak.J,
        fatal: !1,
        message: Qk,
        details: wk,
        error: kk.error
      })
    }
    const br = {
      previewAnimations: {
        site: jR,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: YR,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Br(kk, Rk, jk, rk) {
      const {
        site: Yk,
        prefix: Qk,
        name: wk
      } = br[kk], {
        stage: Tk,
        error: ck
      } = jk;
      return sR({
        kind: kk,
        code: "decode" === Tk ? null === ck ? `${Qk}-decode` : `${Qk}-trap` : ck instanceof xk.f ? `${Qk}-${ck.status}` : `${Qk}-network`,
        site: Yk,
        fatal: !1,
        message: "decode" === Tk ? `${wk} did not decode` : `${wk} could not load`,
        details: {
          url: Rk,
          wasmBuild: rk.wasm,
          clientVersion: rk.client
        },
        error: ck
      })
    }
    const Ir = "staleBuild";

    function dr(kk, Rk, jk) {
      const rk = {
          failedSite: kk.site,
          url: kk.url,
          from: kk.from,
          sameBuild: String(kk.from === Rk),
          reloadMs: String(Math.max(0, Date.now() - kk.at)),
          wasmBuild: jk.wasm,
          clientVersion: jk.client
        },
        Yk = `reloaded into a newer build after ${kk.site} failed to load: ${kk.error}`;
      return sR({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Ir,
        fatal: !1,
        message: Yk,
        details: rk
      })
    }
  },
  41768: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      i: () => Qk,
      j: () => wk
    });
    var rk = jk(41349);
    const Yk = {
      horizontal: 2,
      vertical: 2
    };

    function Qk(kk) {
      return kk()
    }

    function wk(kk, Rk) {
      return null === Rk ? kk : {
        horizontal: Math.min(kk.horizontal, Rk.horizontal),
        vertical: Math.min(kk.vertical, Rk.vertical)
      }
    }
    class Tk {
      constructor(kk, Rk, jk, rk) {
        let Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = kk, this.signals = Rk, this.clock = jk, this.onCeiling = rk, this.log = Qk, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = kk => this.pacing() || this.held ? new Promise(((Rk, jk) => {
          this.queue.push((() => {
            let rk;
            try {
              rk = kk()
            } catch (Yk) {
              rk = Promise.reject(Yk)
            }
            return rk.then(Rk, jk)
          })), this.pump()
        })) : kk(), this.ceiling = kk ? {
          ...Yk
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const kk = this.reachableTarget();
        this.setCeiling(null !== kk && ck(Yk, kk) ? null : {
          ...Yk
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (kk ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(kk) {
        this.target = {
          ...kk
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
          generation: kk
        } = this;
        return Rk => kk !== this.generation ? new Promise((() => {})) : this.pace(Rk)
      }
      check() {
        if (null === this.joinedAt) return;
        const kk = this.clock.now(),
          Rk = kk - this.joinedAt,
          jk = Rk >= 36e4,
          rk = jk ? !this.gcHigh() : this.calm();
        Rk >= 3e4 && this.signals.markBaseline(), kk - this.lastLogAt >= 3e4 && (this.lastLogAt = kk, this.logState(Rk)), !this.loadsReleased && Rk >= 18e4 && rk && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Rk/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Yk
        } = this, Qk = this.reachableTarget(), wk = this.signals.sheds() > this.shedsAtJoin;
        if (wk && null !== Yk && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(Rk/1e3)} s after the join`)), null !== Yk && null !== Qk && !wk && rk && Rk >= 9e4 && kk - this.lastStepAt >= 3e4) {
          var Tk;
          const rk = function(kk, Rk) {
            return kk.horizontal < Rk.horizontal ? {
              horizontal: kk.horizontal + 1,
              vertical: kk.vertical
            } : kk.vertical < Rk.vertical ? {
              horizontal: kk.horizontal,
              vertical: kk.vertical + 1
            } : null
          }(Yk, Qk);
          null === rk ? (this.lastStepAt = kk, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(Rk/1e3)} s after the join`)) : (jk || (null !== (Tk = this.signals.headroomBytes()) && void 0 !== Tk ? Tk : 1) > 0) && (this.lastStepAt = kk, this.rings++, this.setCeiling(ck(rk, Qk) ? null : rk), this.log(`ring ${this.rings} up: render distance [${rk.horizontal}, ${rk.vertical}] of [${Qk.horizontal}, ${Qk.vertical}], ${Math.round(Rk/1e3)} s after the join${jk?" (backstop)":""}`))
        }
        var yk;
        if (this.loadsReleased && (null === this.ceiling || wk)) return this.log(`done ${Math.round(Rk/1e3)} s after the join: rings ${this.rings}`), null === (yk = this.stopCheck) || void 0 === yk || yk.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var kk;
        null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(kk) {
        const Rk = this.signals.gc(),
          jk = this.signals.headroomBytes(),
          Yk = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(kk/1e3)} s: rings ${this.rings}, ceiling ${Yk}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Rk?"-":Rk.full30s}${!0===(null===Rk||void 0===Rk?void 0:Rk.high)?" high":""}, headroom ` + (null === jk ? "-" : `${Math.round(jk/rk.d)} MiB`))
      }
      snapshot() {
        var kk, Rk;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (kk = null === (Rk = this.ceiling) || void 0 === Rk ? void 0 : Rk.horizontal) && void 0 !== kk ? kk : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const kk = this.signals.gc();
        return null === kk || kk.full30s <= 1 && !kk.high
      }
      gcHigh() {
        var kk;
        return !0 === (null === (kk = this.signals.gc()) || void 0 === kk ? void 0 : kk.high)
      }
      setCeiling(kk) {
        this.ceiling = kk, this.onCeiling(null === kk ? null : {
          ...kk
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var kk, Rk, jk;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = null, null !== this.ceiling && (Rk = this.ceiling, jk = Yk, Rk.horizontal === jk.horizontal && Rk.vertical === jk.vertical) || this.setCeiling({
          ...Yk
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
        const kk = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!kk || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const kk = this.clock.now();
            if (this.pressureSince ??= kk, kk - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const kk = this.queue.shift();
          if (void 0 === kk) return;
          this.start(kk)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var kk;
        null === (kk = this.stopPump) || void 0 === kk || kk.call(this), this.stopPump = null
      }
      start(kk) {
        this.running++;
        const {
          generation: Rk
        } = this;
        let jk = !1,
          rk = null;
        const Yk = () => {
          var kk;
          jk || (jk = !0, null === (kk = rk) || void 0 === kk || kk(), Rk === this.generation && (this.running--, this.pump()))
        };
        rk = this.clock.after(1e4, Yk), kk().finally(Yk)
      }
    }

    function ck(kk, Rk) {
      return Rk.horizontal <= kk.horizontal && Rk.vertical <= kk.vertical
    }
  },
  41708: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => Yk,
      e: () => wk,
      i: () => ck
    });
    var rk = jk(7802);
    const Yk = 3e4,
      Qk = 900;

    function wk(kk, Rk) {
      const jk = null === kk ? 0 : Rk - kk;
      return jk <= Qk ? jk : 0
    }
    class Tk {
      constructor(kk) {
        this.lA = kk, this.waitedMs = 0, this.lastMs = null
      }
      frame(kk, Rk) {
        return !!Rk || (this.waitedMs += wk(this.lastMs, kk), this.lastMs = kk, !(this.waitedMs < Yk) && (this.lA(), !0))
      }
    }

    function ck(kk, Rk) {
      return 0 === (kk & rk.V.ChunkRequested) ? "no_chunk_request" : 0 === (kk & rk.V.ChunkStored) ? "chunk_not_stored" : 0 === (kk & rk.V.MeshLanded) ? "not_meshed" : null === Rk ? "no_frame_drawn" : 0 === Rk.terrainParts ? "no_terrain_parts" : Rk.terrainCompiling > 0 ? "terrain_compiling" : Rk.terrainOpaque + Rk.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  41702: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      d: () => wk,
      f: () => Ak,
      g: () => Uk,
      i: () => yk
    });
    var rk = jk(920),
      Yk = jk(41708);
    const Qk = ["view", "startup", "skipped"];

    function wk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
      return 0 === kk.clientWidth || 0 === kk.clientHeight || 0 === Rk.width || 0 === Rk.height
    }

    function Tk(kk) {
      if (null === kk) return "none";
      const [Rk, jk, rk, Yk] = kk, Qk = [
        ["link", Rk],
        ["terrain", jk],
        ["held", rk],
        ["other", Yk]
      ];
      let wk = "none",
        Tk = 0;
      for (const [ck, yk] of Qk) yk > Tk && (wk = ck, Tk = yk);
      return wk
    }
    class ck {
      constructor(kk) {
        this.gap = kk, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(kk, Rk) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = kk, Rk || this.pageShown(kk))
      }
      pageShown(kk) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = kk, this.gap.restart(kk))
      }
      animationFrame(kk, Rk, jk) {
        !this.open || null === this.visibleFromMs || kk <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Rk ? this.gap.paced() : "skipped" === Rk ? this.undrawn.skipped++ : "none" === Rk && this.undrawn[jk ? "startup" : "view"]++)
      }
      frame(kk) {
        this.open && (this.drawnMs += (0, Yk.e)(this.lastFrameMs, kk), this.lastFrameMs = kk, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(kk, Rk) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === kk) return this.gap.stop(), null;
        const jk = null === this.visibleFromMs ? null : this.gap.words(!1, Rk);
        return this.gap.stop(), {
          end: kk,
          waitedMs: Math.max(Rk - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Rk - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: jk
        }
      }
    }

    function yk(kk) {
      return kk < 5e3 ? "brief" : kk < 15e3 ? "short" : kk < 6e4 ? "long" : "very_long"
    }

    function Uk(kk, Rk) {
      var jk, rk;
      const Yk = [...null === kk.page ? [] : kk.page.split(" "), ...Qk.filter((Rk => kk.undrawn[Rk] > 0)).map((kk => `undrawn:${kk}`)), ...Rk.canvasEmpty ? ["canvas:empty"] : []];
      return Ak([
        ["", `first view unshown, ${Rk.cause}, ended ${kk.end}`],
        [", ", 0 === kk.visibleMs ? "visible none" : `visible ${yk(kk.visibleMs)}`],
        [", ", 0 === kk.frames ? "no frames" : `drew ${yk(kk.drawnMs)}`], ...Yk.map(((kk, Rk) => [0 === Rk ? ", " : " ", kk])), [", ", `waited ${yk(kk.waitedMs)}`],
        [", ", Rk.bound ? "bound" : "unbound"], ...Rk.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", Rk.startupLoaded ? "startup in" : "startup out"],
        [", ", Rk.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${Tk(Rk.wait)}${(null!==(jk=null===(rk=Rk.wait)||void 0===rk?void 0:rk[4])&&void 0!==jk?jk:0)>0?" gapped":""}`]
      ])
    }

    function Ak(kk) {
      let Rk = "";
      for (const [jk, Yk] of kk) {
        const kk = Rk + jk + Yk;
        if (kk.length > rk.lb) break;
        Rk = kk
      }
      return Rk
    }
  },
  41718: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      f: () => bk,
      i: () => Lk,
      j: () => Dk,
      k: () => Ck,
      m: () => Ek,
      o: () => Uk,
      p: () => Ak,
      s: () => Gk
    });
    class rk extends Error {
      constructor(kk) {
        super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
          cause: kk
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === kk || void 0 === kk ? void 0 : kk.request
      }
    }
    let Yk = null,
      Qk = null,
      wk = null;
    const Tk = [];
    let ck = null;

    function yk(kk, Rk) {
      try {
        kk(Rk)
      } catch (jk) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", jk)
      }
    }

    function Uk() {
      return ck
    }

    function Ak(kk) {
      null === ck ? Tk.push(kk) : yk(kk, ck)
    }

    function Ck(kk) {
      return Yk ??= Promise.all([jk.e(104), jk.e(139), jk.e(219), jk.e(110), jk.e(260), jk.e(296), jk.e(137), jk.e(315), jk.e(132), jk.e(351), jk.e(294), jk.e(352), jk.e(115), jk.e(116), jk.e(264), jk.e(61), jk.e(128), jk.e(363), jk.e(337), jk.e(354), jk.e(168), jk.e(314), jk.e(355), jk.e(84)]).then((() => jk(46384))).then((Rk => {
        Rk.loadAudio(kk), ck = Rk;
        for (const kk of Tk.splice(0)) yk(kk, Rk);
        return Rk
      })).catch((kk => {
        throw Yk = null, kk
      })), Yk
    }
    async function Ek(kk, Rk) {
      try {
        const jk = await Ck(kk);
        await jk.loadClientGame(Rk)
      } catch (jk) {
        throw new rk(jk)
      }
    }

    function Gk(kk, Rk) {
      Qk = {
        running: kk,
        shell: Rk
      }
    }

    function Lk() {
      return wk
    }
    async function Dk(kk) {
      const Rk = Qk;
      if ((null === Rk || void 0 === Rk ? void 0 : Rk.running) !== kk) throw new Error("the core's session has ended");
      const jk = await Ck(Rk.shell.audio).catch((kk => {
        throw new rk(kk)
      }));
      if (null !== wk) return wk;
      if (Qk !== Rk || kk.isStopped) throw new Error("the core stopped while the game code loaded");
      if (wk = jk.startGameHost(kk, Rk.shell), null === wk) throw new Error("the core's shared tables didn't read, so the game can't start");
      return wk
    }

    function bk() {
      null !== wk && (null !== ck ? ck.endGameHost(wk) : wk.closeGame()), wk = null, Qk = null
    }
  },
  41720: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      d: () => Qk,
      f: () => wk,
      i: () => Yk,
      l: () => Ek,
      o: () => Uk,
      s: () => ck,
      u: () => Ck,
      y: () => Ak,
      z: () => Tk
    });
    var rk = jk(2486);
    const Yk = new Uint8Array([12]),
      Qk = 2e3,
      wk = 257;

    function Tk(kk) {
      const Rk = new Uint8Array(4);
      return new DataView(Rk.buffer).setUint32(0, kk, !0), Rk
    }
    class ck extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class yk extends Error {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(kk), this.stage = Rk, this.code = jk, this.serverText = rk, this.socketOpened = Yk, this.name = "JoinError"
      }
    }
    class Uk extends Error {
      constructor(kk) {
        super(kk), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Ak extends Error {
      constructor(kk) {
        super((0, rk.f)(kk), {
          cause: kk
        }), this.name = "TrafficCheckError"
      }
    }
    class Ck extends Error {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(kk, {
          cause: jk
        }), this.networkLost = Rk, this.httpStatus = rk, this.name = "SeatRequestError"
      }
    }
    class Ek extends Error {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(kk), this.code = Rk, this.serverText = jk, this.name = "MatchmakeError"
      }
    }
  },
  41728: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      l: () => bk,
      i: () => Lk
    });
    var rk = jk(4929),
      Yk = jk(3441),
      Qk = jk(12896),
      wk = jk(9562),
      Tk = jk(41736);
    const ck = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      yk = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Uk(kk, Rk) {
      if (kk instanceof wk.e) return {
        at: ck[Rk],
        code: 0
      };
      const jk = (0, Qk.g)(kk),
        rk = "number" === typeof jk ? jk : 0;
      return null !== (0, Tk.f)(rk).name ? {
        at: "refused",
        code: rk
      } : {
        at: yk[Rk],
        code: rk
      }
    }
    var Ak = jk(41720),
      Ck = jk(41743);
    const Ek = "seat reservation expired.",
      Gk = "early_leave";

    function Lk(kk) {
      if (kk instanceof wk.e) return "expected";
      if (kk instanceof Ak.u) return kk.networkLost ? "expected" : "unrecognised";
      if (kk instanceof Ak.c) {
        if ("closed" === kk.stage && (0 === kk.code || (0, Yk.h)(kk.code))) return "expected";
        if ("roomError" === kk.stage && (kk.serverText === Ek || kk.serverText === Gk)) return "expected"
      }
      return kk instanceof Ak.c || kk instanceof Ak.l ? null === (0, Tk.f)(kk.code).name ? "unrecognised" : "known" : (0, rk.f)(kk) ? "expected" : kk instanceof Ak.y || kk instanceof Ck.e ? "known" : "unrecognised"
    }

    function Dk(kk) {
      return kk instanceof wk.e ? "timedOut" : "expected" !== Lk(kk) || (0, rk.f)(kk) || kk instanceof Ak.c && 1001 === kk.code ? void 0 : "failed"
    }

    function bk(kk) {
      return kk instanceof Ak.c && "attach" !== kk.stage ? Uk(kk, "closed" !== kk.stage || kk.socketOpened ? "socket" : "socket_unopened") : kk instanceof Ak.u ? {
        at: "seat_lost",
        code: kk.httpStatus
      } : kk instanceof Ak.l || kk instanceof wk.e ? Uk(kk, kk instanceof wk.e ? kk.leg : "seat") : void 0
    }
  },
  41748: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      d: () => Ck,
      e: () => Ak
    });
    var rk = jk(39);
    const Yk = "wasmJoinWarm",
      Qk = 8,
      wk = 64;

    function Tk(kk) {
      return "number" === typeof kk && Number.isInteger(kk) && kk >= 0 && kk <= 4294967295
    }

    function ck(kk) {
      if ("object" !== typeof kk || null === kk) return !1;
      const {
        game: Rk,
        codes: jk
      } = kk;
      return "string" === typeof Rk && "" !== Rk && Array.isArray(jk) && jk.every(Tk)
    }

    function yk(kk) {
      const Rk = kk.getItem(Yk);
      return Array.isArray(Rk) ? Rk.filter(ck).slice(0, Qk) : []
    }

    function Uk(kk) {
      var Rk;
      const jk = yk(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rk.k),
        Yk = null === kk ? jk[0] : jk.find((Rk => Rk.game === kk));
      return Uint32Array.from(null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.codes.slice(0, wk)) && void 0 !== Rk ? Rk : [])
    }

    function Ak() {
      var kk, Rk;
      return null !== (kk = null === (Rk = yk(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rk.k)[0]) || void 0 === Rk ? void 0 : Rk.game) && void 0 !== kk ? kk : null
    }

    function Ck(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rk.k;
      const ck = Array.from(Rk).filter(Tk).slice(0, wk);
      if ("" === kk || 0 === ck.length) return;
      const Uk = yk(jk).filter((Rk => Rk.game !== kk));
      jk.setItem(Yk, [{
        game: kk,
        codes: ck
      }, ...Uk].slice(0, Qk))
    }
  },
  41760: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      g: () => Uk,
      i: () => Gk,
      k: () => Ck
    });
    var rk = jk(3373),
      Yk = jk(7800),
      Qk = jk(41768),
      wk = jk(41772),
      Tk = jk(41781),
      ck = jk(41354);
    const yk = 395,
      Uk = 2147483648,
      Ak = new Uint8Array(0);
    class Ck extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Ek extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Gk {
      constructor(kk, Rk, jk) {
        var rk, Yk, Tk, ck, yk;
        let Uk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = kk, this.onFailure = jk, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.DA = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const Ak = null !== (rk = Uk.pace) && void 0 !== rk ? rk : Qk.i,
          Ck = null !== (Yk = Uk.fetchFile) && void 0 !== Yk ? Yk : kk => (0, wk.j)(kk);
        this.fetchFile = kk => Ak((() => Ck(kk))), this.build = (kk, jk) => Ak((() => Rk(kk, jk))), this.onWritten = null !== (Tk = Uk.onWritten) && void 0 !== Tk ? Tk : null, this.onTaken = null !== (ck = Uk.onTaken) && void 0 !== ck ? ck : null, this.onPackFileFailed = null !== (yk = Uk.onPackFileFailed) && void 0 !== yk ? yk : null, this.startupLeft = new Set(kk.startup);
        for (const Qk of kk.startup) this.request(Qk)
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
      drawnUrl(kk) {
        return this.drawn.get(kk)
      }
      request(kk) {
        const Rk = this.pending.get(kk);
        if (!0 === (null === Rk || void 0 === Rk ? void 0 : Rk.ask)) return;
        const jk = this.HA(kk, !0);
        jk.recheck = void 0 !== Rk;
        const rk = this.drawn.get(kk);
        if (void 0 !== rk) return jk.held = !0, jk.recheck = !0, void this.fetch(kk, jk, rk);
        this.fetchWanted(kk, jk)
      }
      async refresh() {
        const kk = ++this.refreshes,
          Rk = new Set;
        for (const Qk of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const kk of Qk) 0 === (kk & wk.g) && Rk.add(kk);
        const jk = [...Rk];
        let rk;
        try {
          rk = await Promise.all(jk.map((kk => this.wanted(kk))))
        } catch {
          return null
        }
        if (kk !== this.refreshes) return null;
        const Yk = {
          resent: 0,
          refetched: 0,
          delivered: jk.filter((kk => this.drawn.has(kk))).length
        };
        return jk.forEach(((kk, Rk) => {
          const {
            url: jk,
            inPlaceOf: Qk
          } = rk[Rk], wk = this.pending.get(kk);
          if (void 0 !== wk) {
            if (wk.held || void 0 === wk.url) return void(wk.recheck = !0);
            if (wk.url === jk) return;
            Yk.refetched++;
            const Rk = this.HA(kk, wk.ask);
            return Rk.recheck = wk.recheck, void this.fetch(kk, Rk, jk, Qk)
          }
          const Tk = this.written.get(kk);
          void 0 === Tk ? this.drawn.get(kk) !== (null !== jk && void 0 !== jk ? jk : void 0) && (Yk.resent++, this.fetch(kk, this.HA(kk, !1), jk, Qk)) : Tk.url !== (null !== jk && void 0 !== jk ? jk : "") && (Tk.attempt.recheck = !0)
        })), Yk
      }
      taken(kk, Rk) {
        const jk = new Set,
          rk = new Set;
        for (const Yk of Array.from(Rk)) 0 === (Yk & Uk) ? jk.add(Yk) : rk.add((Yk & ~Uk) >>> 0);
        for (const [Yk, Qk] of this.written) Qk.seq > kk || (this.written.delete(Yk), jk.has(Qk.seq) ? this.refusedFile(Yk, Qk) : this.takenFile(Yk, Qk, !Qk.empty && !rk.has(Qk.seq)))
      }
      takenFile(kk, Rk, jk) {
        const {
          attempt: rk
        } = Rk;
        if (jk) {
          var Yk;
          this.drawn.set(kk, Rk.url), this.undrawn.delete(kk), void 0 !== rk.inPlaceOf ? this.refusedPack.set(kk, rk.inPlaceOf) : rk.held || this.refusedPack.delete(kk), null === (Yk = this.onTaken) || void 0 === Yk || Yk.call(this, kk, !0);
          const jk = this.pending.get(kk);
          if (!0 === (null === jk || void 0 === jk ? void 0 : jk.held) && jk.url !== Rk.url) {
            const jk = this.HA(kk, !0);
            jk.held = !0, jk.recheck = !0, this.fetch(kk, jk, Rk.url)
          }
        } else {
          var Qk;
          this.drawn.has(kk) || this.undrawn.add(kk), null === (Qk = this.onTaken) || void 0 === Qk || Qk.call(this, kk, !1)
        }
        rk.recheck && this.resendIfChanged(kk)
      }
      refusedFile(kk, Rk) {
        var jk, rk;
        if (null === (jk = this.onTaken) || void 0 === jk || jk.call(this, kk, !1), this.refusedPack.set(kk, Rk.url), this.pending.has(kk)) return void(null === (rk = this.onPackFileFailed) || void 0 === rk || rk.call(this, kk, Lk(Rk.url)));
        const Yk = this.HA(kk, Rk.attempt.ask);
        Yk.recheck = Rk.attempt.recheck, this.afterRefusal(kk, Yk, Rk.url)
      }
      async afterRefusal(kk, Rk, jk) {
        var rk;
        let Yk;
        try {
          Yk = await this.wanted(kk)
        } catch (Qk) {
          return void(this.pending.get(kk) === Rk && this.giveUp(kk, Rk, jk, Qk))
        }
        this.pending.get(kk) === Rk && (Yk.inPlaceOf !== jk ? Rk.ask || (null !== (rk = Yk.url) && void 0 !== rk ? rk : void 0) !== this.drawn.get(kk) ? this.fetch(kk, Rk, Yk.url, Yk.inPlaceOf) : this.pending.delete(kk) : this.fallBack(kk, Rk, jk, Lk(jk)))
      }
      HA(kk, Rk) {
        const jk = {
          url: void 0,
          ask: Rk,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(kk, jk);
        for (let rk = this.ready.length - 1; rk >= 0; rk--) this.ready[rk].file === kk && this.ready.splice(rk, 1);
        return jk
      }
      async wanted(kk) {
        const Rk = await this.files.url(kk);
        return null !== Rk && this.refusedPack.get(kk) === Rk ? {
          url: await this.files.shippedUrl(kk),
          inPlaceOf: Rk
        } : {
          url: Rk,
          inPlaceOf: void 0
        }
      }
      fetchWanted(kk, Rk) {
        const jk = this.files.url(kk);
        jk instanceof Promise ? jk.then((jk => {
          this.fetchFound(kk, Rk, jk)
        }), (jk => {
          this.pending.get(kk) === Rk && this.giveUp(kk, Rk, "", jk)
        })) : this.fetchFound(kk, Rk, jk)
      }
      fetchFound(kk, Rk, jk) {
        null !== jk && this.refusedPack.get(kk) === jk ? Promise.resolve(this.files.shippedUrl(kk)).then((rk => {
          this.fetch(kk, Rk, rk, jk)
        }), (rk => {
          this.pending.get(kk) === Rk && this.giveUp(kk, Rk, jk, rk)
        })) : this.fetch(kk, Rk, jk)
      }
      fetch(kk, Rk, jk, rk) {
        this.pending.get(kk) === Rk && (Rk.url = jk, Rk.inPlaceOf = rk, null !== jk ? this.load(kk, Rk, jk) : this.buildFile(kk, Rk, "", Ak))
      }
      load(kk, Rk, jk) {
        const rk = this.DA.get(kk);
        (null === rk || void 0 === rk ? void 0 : rk.url) !== jk ? this.fetchFile(jk).then((rk => {
          var Yk, Qk;
          this.pending.get(kk) === Rk && (this.keptTotal += rk.byteLength - (null !== (Yk = null === (Qk = this.DA.get(kk)) || void 0 === Qk ? void 0 : Qk.glb.byteLength) && void 0 !== Yk ? Yk : 0), this.DA.set(kk, {
            url: jk,
            glb: rk
          }), this.buildFile(kk, Rk, jk, rk))
        }), (rk => {
          this.pending.get(kk) === Rk && this.fallBack(kk, Rk, jk, rk)
        })) : this.buildFile(kk, Rk, jk, rk.glb)
      }
      buildFile(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Qk = rk.byteLength > 0 && (0, wk.m)(jk) ? (kk | wk.e) >>> 0 : kk;
        this.queueRecord(kk, Rk, jk, rk, this.build(Qk, rk), Yk)
      }
      queueRecord(kk, Rk, jk, rk, Qk, wk) {
        Qk.then((Qk => {
          if (this.pending.get(kk) !== Rk) return;
          if (Yk.n + (0, Yk.te)(Qk.byteLength) > Yk.Ic) return void this.ringRefused(kk, Rk, jk, new Ck(`${Dk(jk)}'s record is ${Qk.byteLength-Tk.c} bytes, past the cmd ring's ${Yk.Ic}`), wk);
          const ck = {
            file: kk,
            url: jk,
            payload: Qk,
            glb: rk,
            attempt: Rk
          };
          wk ? this.ready.unshift(ck) : this.ready.push(ck)
        }))
      }
      async fallBack(kk, Rk, jk, rk) {
        var Yk;
        let Qk = null,
          wk = rk;
        try {
          Qk = await this.files.shippedUrl(kk)
        } catch (Tk) {
          wk = Tk
        }
        this.pending.get(kk) === Rk && (null !== Qk && Qk !== jk ? (null === (Yk = this.onPackFileFailed) || void 0 === Yk || Yk.call(this, kk, rk), Rk.ask || this.drawn.get(kk) !== Qk ? (Rk.url = Qk, Rk.inPlaceOf = jk, this.load(kk, Rk, Qk)) : this.pending.delete(kk)) : this.giveUp(kk, Rk, jk, wk))
      }
      ringRefused(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, wk.m)(jk) ? this.fallBack(kk, Rk, jk, rk): this.giveUp(kk, Rk, jk, rk, Yk)
      }
      giveUp(kk, Rk, jk, Yk) {
        let Qk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: kk,
          url: Dk(jk),
          error: Yk,
          startup: this.startupLeft.has(kk)
        }), Rk.ask || !this.drawn.has(kk) ? (0, rk.O)(Yk) ? this.queueRecord(kk, Rk, jk, Ak, Promise.resolve((0, Tk.n)(kk, (0, ck.k)(Yk))), Qk) : this.buildFile(kk, Rk, jk, Ak, Qk) : this.pending.delete(kk)
      }
      async resendIfChanged(kk) {
        var Rk;
        if (0 !== (kk & wk.g)) return;
        let jk;
        try {
          jk = await this.wanted(kk)
        } catch {
          return
        }(null !== (Rk = jk.url) && void 0 !== Rk ? Rk : void 0) === this.drawn.get(kk) || this.pending.has(kk) || this.written.has(kk) || this.fetch(kk, this.HA(kk, !1), jk.url, jk.inPlaceOf)
      }
      drain(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === kk) return;
        let jk = 0,
          rk = 0;
        for (; rk < this.ready.length && jk < 262144;) {
          const wk = this.ready[rk];
          if (this.written.has(wk.file)) {
            rk++;
            continue
          }
          const ck = this.nextSeq;
          new DataView(wk.payload.buffer, wk.payload.byteOffset, wk.payload.byteLength).setUint32(Tk.g, ck, !0);
          const Ak = wk.attempt.held && wk.glb.byteLength > 0 && this.drawn.get(wk.file) === wk.url;
          if (kk(yk, Ak ? 1 : 0, wk.payload)) {
            if (this.nextSeq = ck >= Uk - 1 ? 1 : ck + 1, this.ready.splice(rk, 1), jk += wk.payload.byteLength, this.pending.delete(wk.file), this.startupLeft.delete(wk.file), this.written.set(wk.file, {
                seq: ck,
                url: wk.url,
                empty: 0 === wk.glb.byteLength,
                attempt: wk.attempt
              }), wk.glb.byteLength > 0) try {
              var Yk;
              null === (Yk = this.onWritten) || void 0 === Yk || Yk.call(this, wk.file, wk.glb)
            } catch (Qk) {
              console.warn("ModelFeed: reading the file's images failed", Qk)
            }
          } else {
            if (null === Rk || 0 === wk.glb.byteLength || Rk(wk.payload.byteLength)) return;
            this.ready.splice(rk, 1);
            const kk = new Ck(`${Dk(wk.url)}'s record is ${wk.payload.byteLength-Tk.c} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(wk.file, wk.attempt, wk.url, kk, !0)
          }
        }
      }
    }

    function Lk(kk) {
      return new Ek(`presentation refused ${Dk(kk)}`)
    }

    function Dk(kk) {
      return kk.startsWith("data:") ? `${kk.slice(0,Math.min(Math.max(kk.indexOf(","),5),64))},...` : kk
    }
  },
  41772: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Qk,
      j: () => Uk,
      m: () => Tk,
      n: () => yk,
      p: () => ck
    });
    var rk = jk(3373),
      Yk = jk(6239);
    const Qk = 2147483648,
      wk = 1073741824;

    function Tk(kk) {
      return kk.startsWith("data:")
    }

    function ck(kk) {
      let {
        onTableFailed: Rk,
        packUrl: jk
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const rk = yk();
      rk.catch((kk => {
        null === Rk || void 0 === Rk || Rk(kk)
      }));
      const Yk = async Rk => (await rk).fileUrl((Rk & ~Qk) >>> 0, kk);
      return {
        startup: [],
        url: async kk => {
          if (jk && 0 === (kk & Qk)) {
            const Rk = await rk,
              Yk = Rk.filePackName(kk),
              Qk = null === Yk || "lifeform" === Rk.fileSource(kk) ? null : jk(Yk);
            if (null !== Qk) return Qk
          }
          return Yk(kk)
        },
        shippedUrl: Yk
      }
    }

    function yk() {
      return jk.e(61).then((() => jk(46400)))
    }
    async function Uk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return kk.startsWith("data:") ? (0, Yk.d)(kk.slice(kk.indexOf(",") + 1), Rk) : (0, rk.E)(kk, {
        spare: Rk
      })
    }
  },
  41781: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      g: () => yk,
      j: () => Gk,
      n: () => Ck,
      p: () => Ak,
      r: () => Ek
    });
    const rk = 826427981,
      Yk = 1,
      Qk = 2,
      wk = 44,
      Tk = 58,
      ck = 8,
      yk = 4;

    function Uk(kk, Rk, jk) {
      const Yk = (new TextEncoder).encode(jk),
        Qk = ck + 4 * (Rk.length + 2),
        wk = new Uint8Array(Qk + (Yk.byteLength + 3 & -4)),
        Tk = new DataView(wk.buffer);
      return Tk.setUint32(0, kk, !0), Tk.setUint32(ck, rk, !0), Rk.forEach(((kk, Rk) => {
        Tk.setUint32(ck + 4 * (Rk + 1), kk, !0)
      })), Tk.setUint32(Qk - 4, Yk.byteLength, !0), wk.set(Yk, Qk), wk
    }

    function Ak(kk, Rk) {
      return Uk(kk, [Qk], Rk)
    }

    function Ck(kk, Rk) {
      return Uk(kk, [Yk, Tk], Rk)
    }

    function Ek(kk, Rk) {
      return Uk(kk, [Yk, wk], Rk)
    }

    function Gk(kk) {
      const Rk = ck;
      if (kk.byteLength < Rk + 12) return !1;
      const jk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      return jk.getUint32(Rk, !0) === rk && jk.getUint32(Rk + 4, !0) === Yk && jk.getUint32(Rk + 8, !0) === wk
    }
  },
  41574: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      h: () => Uk,
      i: () => wk,
      m: () => ck
    });
    var rk = jk(41354);
    class Yk extends Error {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${kk}: the module trapped${jk?" in an earlier call":""}: ${String(Rk)}`, {
          cause: Rk
        }), this.site = kk, this.trap = Rk, this.earlier = jk, this.name = "ModuleTrapError", Rk instanceof Error && void 0 !== Rk.stack && (this.stack = `${this.name}: ${this.message}\n${Rk.stack}`)
      }
    }
    const Qk = new WeakMap;

    function wk(kk) {
      return Qk.has(kk)
    }

    function Tk(kk, Rk) {
      Qk.has(kk) || Qk.set(kk, Rk)
    }

    function ck(kk, Rk) {
      return !!(0, rk.g)(Rk) && (Tk(kk, Rk), !0)
    }
    const yk = [
      ["error", kk => kk.error],
      ["unhandledrejection", kk => kk.reason]
    ];

    function Uk(kk, Rk, jk) {
      let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Qk.has(kk) ? Promise.reject(new Yk(Rk, Qk.get(kk), !0)) : new Promise(((Qk, ck) => {
        const Uk = jk => {
            Tk(kk, jk), Ek(), ck(new Yk(Rk, jk))
          },
          Ak = kk => {
            kk instanceof WebAssembly.RuntimeError ? Uk(kk) : (Ek(), ck(kk))
          },
          Ck = yk.map((kk => {
            let [Rk, jk] = kk;
            return [Rk, kk => {
              const Rk = jk(kk);
              (0, rk.g)(Rk) && Uk(Rk)
            }]
          })),
          Ek = () => {
            for (const [kk, Rk] of Ck) null === wk || void 0 === wk || wk.removeEventListener(kk, Rk)
          };
        for (const [kk, Rk] of Ck) null === wk || void 0 === wk || wk.addEventListener(kk, Rk);
        let Gk;
        try {
          Gk = jk()
        } catch (Lk) {
          return void Ak(Lk)
        }
        Gk.then((kk => {
          Ek(), Qk(kk)
        }), Ak)
      }))
    }
  },
  41659: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => Vk,
      G: () => qk,
      K: () => lk,
      M: () => Sk,
      Q: () => Ok,
      R: () => rR,
      S: () => jR,
      T: () => YR,
      W: () => Xk,
      X: () => ik,
      _: () => tk,
      e: () => Nk,
      h: () => vk,
      l: () => Mk,
      o: () => gk,
      r: () => mk,
      t: () => Pk,
      x: () => hk,
      y: () => sk
    });
    var rk = jk(920),
      Yk = jk(7802),
      Qk = jk(41664),
      wk = jk(38831);
    const Tk = 1,
      ck = 18,
      yk = 19,
      Uk = 20,
      Ak = 21,
      Ck = 22,
      Ek = 25,
      Gk = 23,
      Lk = 24,
      Dk = {
        [Tk]: "link",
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
        [ck]: "retry linked",
        [yk]: "fallback linked",
        [Uk]: "fallback failed",
        [Ak]: "link stalled",
        [Ck]: "link left pending",
        [Gk]: "moved to general",
        [Lk]: "moved to unlit",
        [Ek]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function bk(kk, Rk, jk) {
      return kk === ck ? "program retry" : kk === Tk ? "program link" : kk === Ak ? "program link stall" : kk === Ck ? "program link pending" : kk === Ek ? "program preview link pending" : kk === yk || kk === Uk || kk === Gk || kk === Lk ? `program ${Rk} ${jk}` : "program"
    }
    const Bk = 6,
      Ik = 7,
      dk = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Bk]: "meshes pack retry recovered",
        [Ik]: "meshes pack retry failed"
      };

    function lk(kk, Rk) {
      return kk !== Yk.m.RenderInternal ? null : Rk === Bk ? "recovered" : Rk === Ik ? "failed" : null
    }

    function Sk(kk, Rk) {
      return void 0 !== kk && null !== Rk && kk.includes("model code") ? `${Rk} pack: ${kk}` : kk
    }

    function qk(kk) {
      return "recovered" === kk ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const nk = {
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
      Kk = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      ak = 13,
      pk = 14,
      zk = 15,
      Fk = {
        [ak]: "underwater twins path",
        [zk]: "underwater twins built"
      };

    function Hk(kk) {
      return kk >>> 8 & 15
    }

    function Zk(kk) {
      var Rk;
      return null !== (Rk = rk.Wb[kk - 1]) && void 0 !== Rk ? Rk : null
    }

    function tk(kk, Rk) {
      if (kk !== Yk.m.RenderSerialLinks || (255 & Rk) !== ak) return null;
      const jk = Hk(Rk);
      if (0 === jk) return "twins_on";
      const rk = Zk(jk);
      return null === rk ? null : `twins_off_${rk}`
    }

    function Xk(kk) {
      var Rk;
      const jk = null === (Rk = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== kk && void 0 !== kk ? kk : "")) || void 0 === Rk ? void 0 : Rk[1];
      return null !== jk && void 0 !== jk ? jk : null
    }
    const xk = {
        11: "none read after view",
        12: "some read after view"
      },
      Jk = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...xk,
        ...Fk,
        [pk]: "underwater twins tripped"
      },
      Nk = 16,
      vk = 17,
      fk = 5;

    function ik(kk, Rk, jk) {
      return kk === Yk.m.RenderSerialLinks && (Rk & (1 << fk) - 1) === jk ? Rk >>> fk : null
    }

    function Vk(kk, Rk) {
      return kk === Yk.m.RenderSerialLinks && (255 & Rk) === pk
    }

    function sk(kk, Rk) {
      return kk === Yk.m.RenderSerialLinks && (void 0 !== Fk[255 & Rk] || null !== ik(kk, Rk, Nk) || null !== ik(kk, Rk, vk))
    }
    const uk = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Pk(kk, Rk) {
      return kk === Yk.m.RenderSerialLinks && void 0 !== xk[Rk]
    }

    function mk(kk, Rk) {
      return kk === Yk.m.RenderInternal && (Rk >>> 8 & 255) === Ck
    }

    function hk(kk, Rk) {
      return kk === Yk.m.RenderInternal && (Rk >>> 8 & 255) === Ek
    }

    function gk(kk, Rk) {
      return kk === Yk.m.RenderSerialLinks && void 0 !== uk[15 & Rk]
    }
    const ek = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Wk(kk, Rk) {
      var jk;
      return null !== (jk = kk[Rk]) && void 0 !== jk ? jk : (0, wk.c)(Rk)
    }

    function Ok() {
      return (0, wk.c)((0, Qk.b)())
    }

    function Mk(kk, Rk) {
      switch (kk) {
        case Yk.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${Wk(nk,Rk)}`, instance: String(Rk), group: String(kk)
          };
        case Yk.m.RenderChunkMeshNotDrawn: {
          const jk = 0 === (128 & Rk) ? "" : " shortage",
            rk = Rk >>> 8;
          return {
            words: ` ${Wk(Kk,127&Rk)}${jk}${0===rk?"":` kind ${(0,wk.c)(rk)}`}`,
            instance: String(Rk),
            group: String(kk)
          }
        }
        case Yk.m.RenderInternal: {
          const jk = Wk(dk, 255 & Rk),
            rk = Rk >>> 8 & 255;
          if (0 === rk) {
            const rk = lk(kk, Rk);
            return null !== rk ? {
              words: ` ${jk}`,
              instance: String(Rk),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: rk
              }
            } : {
              words: ` ${jk}`,
              instance: String(Rk),
              group: String(kk)
            }
          }
          const Yk = Wk(Dk, rk),
            Qk = Rk >>> 16;
          return {
            words: ` ${jk} ${Yk} program ${(0,wk.c)(Qk)}`,
            instance: `${jk} ${Yk} ${Qk}`,
            group: bk(rk, Yk, jk),
            gpuDetails: {
              programFailure: Yk,
              program: String(Qk)
            }
          }
        }
        case Yk.m.RenderSerialLinks: {
          if (gk(kk, Rk)) {
            const kk = function(kk) {
              const Rk = (Rk, jk) => (0, wk.c)(kk >>> Rk & (1 << jk) - 1),
                jk = kk >>> 30 & 1 ? " restored" : "";
              return `link census ${uk[15&kk]} linked ${Rk(22,8)} failed ${Rk(4,6)} retried ${Rk(10,6)} fallback ${Rk(16,6)}${jk}`
            }(Rk);
            return {
              words: ` ${kk}`,
              instance: String(15 & Rk),
              group: "link census",
              gpuDetails: {
                linkCensus: kk
              }
            }
          }
          const jk = 255 & Rk;
          if (jk === pk || void 0 !== Fk[jk]) {
            const Yk = Wk(Jk, jk),
              Qk = jk === pk ? function(kk) {
                var Rk;
                const jk = Hk(kk),
                  Yk = {
                    twinsTrip: null !== (Rk = Zk(jk)) && void 0 !== Rk ? Rk : String(jk)
                  },
                  Qk = rk.Vb[(kk >>> 12 & 15) - 1];
                return void 0 !== Qk && (Yk.twinsCall = Qk, Yk.twinsCallMs = String(kk >>> 16)), Yk
              }(Rk) : void 0;
            return {
              words: ` ${Yk}`,
              instance: String(jk),
              group: String(kk),
              gpuDetails: {
                serialLinks: Yk,
                ...Qk
              },
              countContext: Qk
            }
          }
          const Yk = ik(kk, Rk, Nk),
            Qk = ik(kk, Rk, vk),
            Tk = null !== Yk ? `underwater twins ready ${Yk} ms after view` : null !== Qk ? `underwater twins slowest step ${Qk} ms` : Wk(Jk, Rk);
          return {
            words: ` ${Tk}`,
            instance: String(Rk),
            group: String(kk),
            gpuDetails: {
              serialLinks: Tk
            }
          }
        }
        case Yk.m.RenderGlErrorAfterRestore: {
          const jk = Wk(ek, 65535 & Rk),
            rk = Rk >>> 16,
            Yk = 65535 !== rk;
          return {
            words: ` ${jk}${Yk?` program ${(0,wk.c)(rk)}`:""}`,
            instance: String(Rk),
            group: String(kk),
            gpuDetails: Yk ? {
              glError: jk,
              program: String(rk)
            } : {
              glError: jk
            }
          }
        }
        default:
          return null
      }
    }
    const kR = 2,
      RR = new Map;

    function jR(kk) {
      let {
        group: Rk,
        instance: jk
      } = kk, rk = RR.get(Rk);
      return void 0 === rk && (rk = [], RR.set(Rk, rk)), !rk.includes(jk) && (rk.length >= kR || (rk.push(jk), !1))
    }

    function rR() {
      return RR.size > 0
    }

    function YR() {
      RR.clear()
    }
  },
  41743: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ak,
      i: () => Xk
    });
    var rk = jk(5739),
      Yk = jk(5744),
      Qk = jk(2503),
      wk = jk(29),
      Tk = jk(6691),
      ck = jk(5907),
      yk = jk(975),
      Uk = jk(39),
      Ak = (jk(5722), jk(5800));
    const Ck = "lowFullModelDraw";

    function Ek() {
      const kk = (0, yk.t)(),
        Rk = null === kk ? void 0 : function(kk) {
          return "adreno_6" === kk ? (0, Ak.f)() ? .1 : 1 : "adreno_7" === kk ? .1 : void 0
        }(kk);
      return void 0 !== Rk && function() {
        const kk = Uk.k.getItem(Ck);
        if ("number" === typeof kk && kk >= 0 && kk < 1) return kk;
        const Rk = Math.random();
        return Uk.k.setItem(Ck, Rk), Rk
      }() >= Rk
    }
    var Gk = jk(7802),
      Lk = jk(41748),
      Dk = jk(41755),
      bk = jk(10129);

    function Bk(kk, Rk) {
      const jk = Dk.m[Rk.policy];
      if (void 0 !== Rk.builtIn) return kk.setShaderPackPreset((0, rk.e)(Rk.builtIn, Rk.plantless), jk);
      const Yk = (0, bk.d)(Rk.variants);
      return kk.setShaderPack(Yk.variantFlags, Yk.hooks, Yk.moduleCodes, (0, Dk.K)(Rk.layers), jk, Rk.keepCircleShadows)
    }
    var Ik = jk(41758);
    const dk = 0,
      lk = 1,
      Sk = 2,
      qk = 3,
      nk = 4,
      Kk = "shaderPack:failedToCompile";
    class ak extends Error {
      constructor(kk) {
        super(`the shader pack can't run in this game: ${kk}`), this.messageKey = kk, this.name = "ShaderPackJoinError"
      }
    }
    let pk = !1;
    const zk = "strict";

    function Fk(kk) {
      var Rk;
      return null !== (Rk = kk.harnessPolicy) && void 0 !== Rk ? Rk : zk
    }
    class Hk {
      constructor(kk) {
        this.deps = kk, this.pagePack = void 0, this.loaded = null, this.policy = zk, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = kk.load().catch((Rk => (kk.warn("the shader pack could not load: the game draws without it", Rk), {
          status: "none"
        }))).then((async kk => (this.loaded = kk, "active" === kk.status && (this.handOverToPreviews(kk.pack, Fk(kk)), this.policy = await this.homePolicy(kk), this.handOver()), kk)))
      }
      async join(kk) {
        this.leave();
        const Rk = this.game,
          [jk, Qk] = await Promise.all([this.pagePack, this.policyOf(kk)]);
        if (Rk !== this.game || "none" === jk.status || pk) return null;
        const wk = "active" === jk.status ? (0, rk.t)(jk.pack, Qk) : (0, Yk.n)(jk.variants, Qk);
        if (wk && "active" === jk.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (wk) {
          const kk = this.cantRun(jk, Qk);
          if (null !== kk) return kk
        } else if ("blocked" === jk.status || null === this.packCore()) return null;
        return this.policy = Qk, this.handOver(), wk && this.refused ? Kk : (this.joined = !0, this.offInThisGame = !wk, null)
      }
      async joinWithoutGame() {
        this.leave();
        const kk = await this.pagePack;
        if ("active" !== kk.status || pk) return;
        const Rk = Fk(kk);
        Rk !== this.policy && (this.policy = Rk, this.handOver())
      }
      async replay(kk) {
        var Rk;
        const jk = this.join(kk);
        this.replayGame = this.game;
        const rk = await jk;
        null === rk ? (await (null === (Rk = this.deps.looks) || void 0 === Rk ? void 0 : Rk.ensure(this.joinedGlLook()).catch((kk => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", kk)
        }))), this.playable()) : this.deps.failInGame(rk, !1)
      }
      cantRun(kk, Rk) {
        const {
          noWebGpu: jk
        } = this.deps, rk = this.packCore();
        if ("blocked" === kk.status) {
          return "shaderPack:failedUnchecked" === kk.messageKey && null === rk && jk.noAdapter ? jk.messageKey : kk.messageKey
        }
        return this.refused || this.failedPolicies.has(Rk) ? Kk : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !pk
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const kk = this.codeInJoinedGame();
        return null === kk ? null : (0, Ik.d)(kk, this.policy)
      }
      implInJoinedGame() {
        const kk = this.codeInJoinedGame();
        return null === kk ? null : (0, Ik.c)(kk)
      }
      codeInJoinedGame() {
        var kk;
        return this.runsInJoinedGame() && "active" === (null === (kk = this.loaded) || void 0 === kk ? void 0 : kk.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Kk);
          else {
            null !== this.couldntRun ? this.notify(Tk.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [kk, Rk] of this.fallbackPolicies) Rk.has(this.policy) && this.notifyFallback(kk)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(kk) {
        for (const {
            code: Rk,
            detail: jk
          }
          of kk) {
          if (Rk !== Gk.m.RenderShaderPackNotRun) continue;
          const kk = 255 & jk;
          if (null === this.deps.looks || kk === qk) switch (kk) {
            case dk:
              this.refused = !0, this.failed();
              break;
            case lk:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Sk:
            case nk: {
              const Rk = kk === nk ? "sky" : "model";
              let jk = this.fallbackPolicies.get(Rk);
              jk || (jk = new Set, this.fallbackPolicies.set(Rk, jk)), jk.add(this.policy), this.playing && this.notifyFallback(Rk);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (pk) return;
        pk = !0, this.deps.droppedToClassic();
        const {
          looks: kk,
          core: Rk,
          previews: jk
        } = this.deps, rk = () => {
          for (const kk of [Rk, jk]) null !== kk && kk.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === kk) return void rk();
        (async () => {
          for (let jk = 1;; jk++) try {
            return void await kk.ensure("classic")
          } catch (Rk) {
            if (3 === jk) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", Rk);
            await (0, Qk.e)(2e3)
          }
        })().finally(rk)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(Kk) : this.failedWhileJoining = !0)
      }
      fail(kk) {
        const Rk = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(kk, Rk)
      }
      notifyFallback(kk) {
        this.notified.has(kk) || (this.notified.add(kk), this.notify(Tk.k[kk].notice))
      }
      notify(kk, Rk) {
        const jk = this.game;
        this.deps.notify(kk, (() => jk === this.game && this.joined), Rk)
      }
      packCore() {
        const kk = this.loaded;
        return null === this.deps.looks || "active" === (null === kk || void 0 === kk ? void 0 : kk.status) && void 0 !== kk.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var kk;
        const Rk = this.packCore();
        null !== Rk && "active" === (null === (kk = this.loaded) || void 0 === kk ? void 0 : kk.status) && (Bk(Rk, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(kk, Rk) {
        const {
          previews: jk
        } = this.deps;
        null === jk || null !== this.deps.looks && void 0 === kk.builtIn || Bk(jk, {
          ...kk,
          policy: Rk
        })
      }
      homePolicy(kk) {
        const Rk = this.deps.likelyGame();
        return null !== kk.harnessPolicy || null === Rk ? Promise.resolve(Fk(kk)) : this.policyOf(Rk)
      }
      policyOf(kk) {
        return this.deps.policyOf(kk).catch((kk => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", kk), zk)))
      }
    }
    const Zk = "wasmShaderPackNotice";
    let tk = !1;

    function Xk(kk, Rk, Yk, Qk, yk) {
      let Uk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Ak = Promise.all([Promise.resolve().then((() => jk(5784))), Promise.resolve().then((() => jk(5802)))]).then((Rk => {
        let [{
          noteShaderPackPresetRenderer: jk
        }, {
          noteShaderPackPresetV2Renderer: rk,
          presetV2RendererOf: Yk
        }] = Rk;
        jk((() => Promise.resolve(null !== kk && "webgpu" === (null === yk || void 0 === yk ? void 0 : yk.backend)))), rk(Yk(null !== kk, yk))
      })).catch((kk => {
        Qk("the shader pack preset test could not load", kk)
      }));
      return tk || (tk = !0, wk.l.subscribe(Zk, (kk => {
        let {
          translationKey: Rk,
          stillCurrent: jk,
          reasonKey: rk
        } = kk;
        jk() && wk.l.EA("chat", (0, Tk.m)(Rk, rk))
      }))), new Hk({
        load: async () => (await Ak, async function(kk, Rk) {
          const {
            shaderPackPage: Yk,
            harnessShaderPackMode: Qk
          } = await Promise.resolve().then((() => jk(5713))), wk = await Yk.load();
          if ("active" !== wk.status) return wk;
          const {
            pack: Tk
          } = wk;
          if (void 0 !== Tk.builtIn) {
            if (null !== kk) {
              if (pk) return {
                status: "none"
              };
              try {
                await kk.ensure("low")
              } catch (yk) {
                return Rk("WebGL2's built-in Low look did not load: the page draws the default's", yk), {
                  status: "none"
                }
              }
            }
            const jk = (0, rk.o)(Tk.builtIn) && (null !== kk || Ek());
            return {
              status: "active",
              pack: {
                builtIn: Tk.builtIn,
                plantless: jk
              },
              harnessPolicy: Qk()
            }
          }
          const {
            shaderPackTextures: ck
          } = await Promise.resolve().then((() => jk(5810)));
          return {
            status: "active",
            pack: {
              variants: Tk.variants,
              layers: ck().layers,
              keepCircleShadows: Tk.keepCircleShadows
            },
            harnessPolicy: Qk()
          }
        }(Uk, Qk)),
        policyOf: xk,
        likelyGame: Lk.e,
        core: kk,
        previews: Rk,
        noWebGpu: Yk,
        notify: (kk, Rk, jk) => {
          const rk = {
            translationKey: kk,
            stillCurrent: Rk,
            reasonKey: jk
          };
          wk.l.EA(Zk, rk, !0)
        },
        failInGame: (kk, Rk) => {
          Rk && jk.e(330).then((() => jk(44022))).then((kk => {
            let {
              reportShaderPackFailedInGame: Rk
            } = kk;
            Rk()
          })).catch((kk => {
            Qk("the shader pack's failure could not be reported", kk)
          })), wk.l.EA(Tk.g, kk)
        },
        looks: Uk,
        droppedToClassic: () => {
          (0, ck.g)(), jk.e(330).then((() => jk(44022))).then((kk => {
            let {
              reportLowDroppedToClassic: Rk
            } = kk;
            Rk()
          })).catch((kk => {
            Qk("the built-in Low's drop to the default look could not be reported", kk)
          }))
        },
        warn: Qk
      })
    }
    async function xk(kk) {
      var Rk;
      const [{
        shaderPackPage: rk,
        harnessShaderPackMode: Yk
      }, {
        getShaderPackPolicy: Qk
      }] = await Promise.all([Promise.resolve().then((() => jk(5713))), jk.e(331).then((() => jk(55211)))]);
      return await rk.load(), null !== (Rk = Yk()) && void 0 !== Rk ? Rk : Qk(kk)
    }
  },
  41788: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => Dk,
      j: () => ck,
      m: () => yk,
      n: () => Uk,
      o: () => Ck
    });
    var rk = jk(41422),
      Yk = jk(41792);
    const Qk = "atlas:",
      wk = 3e4;
    class Tk extends Error {
      constructor(kk, Rk) {
        super(`fetching ${kk} answered HTTP ${Rk}`), this.url = kk, this.status = Rk, this.name = "TerrainTextureFetchError"
      }
    }

    function ck(kk) {
      if (!kk.startsWith(Qk)) return null;
      const Rk = Number(kk.slice(Qk.length));
      return Number.isInteger(Rk) && Rk >= 0 ? Rk : null
    }
    async function yk() {
      const kk = await jk.e(10).then((() => jk(39373)));
      return {
        atlasSheets: kk.blockAtlasUrls,
        texture: Rk => {
          var jk, rk, Qk;
          return null !== (jk = null !== (rk = null !== (Qk = kk.animatedBlockTextures[Rk]) && void 0 !== Qk ? Qk : kk.rotatedBlockTextures[Rk]) && void 0 !== rk ? rk : Yk.c[Rk]) && void 0 !== jk ? jk : null
        }
      }
    }
    async function Uk(kk) {
      const Rk = new AbortController,
        jk = setTimeout((() => {
          Rk.abort(new DOMException(`${kk} took over ${wk} ms`, "TimeoutError"))
        }), wk);
      let rk;
      try {
        const jk = await fetch(kk, {
          signal: Rk.signal
        });
        if (!jk.ok) throw new Tk(kk, jk.status);
        rk = await jk.blob()
      } finally {
        clearTimeout(jk)
      }
      const Yk = await createImageBitmap(rk, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Ck(Yk)
      } finally {
        Yk.close()
      }
    }
    const Ak = 8192;

    function Ck(kk) {
      const {
        width: Rk,
        height: jk
      } = kk, Yk = Math.max(1, Math.min(jk, Ak)), Qk = (0, rk.e)(Rk, Yk, {
        willReadFrequently: !0
      });
      if (!Qk) throw new Error("no 2D context to read the texture back");
      Qk.globalCompositeOperation = "copy";
      const wk = new Uint8Array(Rk * jk * 4);
      for (let rk = 0; rk < jk; rk += Yk) {
        const Tk = Math.min(Yk, jk - rk);
        Qk.drawImage(kk, 0, rk, Rk, Tk, 0, 0, Rk, Tk), wk.set(Qk.getImageData(0, 0, Rk, Tk).data, rk * Rk * 4)
      }
      return {
        width: Rk,
        height: jk,
        pixels: wk
      }
    }
    async function Ek(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Uk;
      const rk = [],
        Yk = await Promise.all(kk.map((async kk => {
          var Yk, wk;
          const Tk = null !== (Yk = null === (wk = Rk.decoded) || void 0 === wk ? void 0 : wk.call(Rk, kk)) && void 0 !== Yk ? Yk : null,
            yk = null === Tk ? function(kk, Rk) {
              if (kk.startsWith(Qk)) {
                var jk;
                const rk = ck(kk);
                return null === rk ? null : null !== (jk = Rk.atlasSheets[rk]) && void 0 !== jk ? jk : null
              }
              return Rk.texture(kk)
            }(kk, Rk) : null,
            Uk = null !== Tk && void 0 !== Tk ? Tk : null === yk ? null : jk(yk);
          if (null === Uk) return rk.push({
            name: kk,
            url: yk,
            error: new Error(`no URL for terrain texture ${kk}`)
          }), null;
          try {
            const Rk = await Uk;
            if (Rk.pixels.byteLength !== Rk.width * Rk.height * 4) throw new Error(`decoded ${Rk.pixels.byteLength} bytes for ${Rk.width}x${Rk.height} texels`);
            return {
              name: kk,
              texture: Rk
            }
          } catch (Ak) {
            return rk.push({
              name: kk,
              url: yk,
              error: Ak
            }), null
          }
        }))),
        wk = Yk.filter((kk => null !== kk)),
        Tk = new Uint32Array(2 * wk.length);
      wk.forEach(((kk, Rk) => {
        let {
          texture: jk
        } = kk;
        Tk[2 * Rk] = jk.width, Tk[2 * Rk + 1] = jk.height
      }));
      return {
        handOver: {
          names: wk.map((kk => {
            let {
              name: Rk
            } = kk;
            return Rk
          })),
          textures: wk.map((kk => {
            let {
              texture: Rk
            } = kk;
            return Rk.pixels
          })),
          sizes: Tk
        },
        failures: rk
      }
    }
    const Gk = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Lk() {}
    class Dk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gk,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = kk, this.retryMs = Rk, this.keepBelow = jk, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yk,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const rk = ++this.started,
          Yk = {
            decode: jk.decode,
            wholeAtlas: jk.wholeAtlas
          };
        return this.loadAndHandOver(Rk, Yk, kk, (() => {
          var kk;
          return rk < this.landed || !1 === (null === (kk = jk.wanted) || void 0 === kk ? void 0 : kk.call(jk))
        }), {
          onTaken: (kk, jk) => {
            this.landed = rk, this.current = {
              mine: rk,
              sources: Rk,
              load: Yk,
              DA: kk,
              failed: jk
            }
          }
        })
      }
      restore(kk) {
        var Rk;
        const jk = this.current;
        if (null === jk) return Promise.resolve(null);
        if ((null === (Rk = this.restoring) || void 0 === Rk ? void 0 : Rk.mine) === jk.mine) return this.restoring.done;
        const rk = {
          mine: jk.mine,
          done: this.restoreLanded(jk, kk).finally((() => {
            this.restoring === rk && (this.restoring = null)
          }))
        };
        return this.restoring = rk, rk.done
      }
      async restoreLanded(kk, Rk) {
        const jk = () => this.landed !== kk.mine,
          {
            DA: rk
          } = kk;
        if (null !== rk) return this.stopped() ? null : this.core.setTerrainTextures(rk.names, rk.textures, rk.sizes);
        let Yk = Rk;
        for (let Qk = 0;; Qk++) {
          const Rk = this.retryMs.at(Qk),
            rk = {
              allOrNothingExcept: void 0 === Rk ? void 0 : kk.failed
            },
            wk = await this.loadAndHandOver(kk.sources, kk.load, Yk, jk, rk);
          if (!1 !== wk || void 0 === Rk || this.stopped()) return wk;
          if (Yk = Lk, await new Promise((kk => {
              setTimeout(kk, Rk)
            })), jk()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Qk = this.core.terrainTextureNames();
        var wk;
        if (0 === Qk.length) return null === (wk = Yk.onTaken) || void 0 === wk || wk.call(Yk, null, new Set), !0;
        let Tk, yk;
        try {
          Tk = await kk(), yk = await Ek(Qk, Tk, Rk.decode)
        } catch (Dk) {
          return rk() ? null : (jk({
            name: null,
            url: null,
            error: Dk
          }), !1)
        }
        if (rk() || this.stopped()) return null;
        for (const ck of yk.failures) jk(ck);
        const Uk = Yk.allOrNothingExcept;
        if (void 0 !== Uk && yk.failures.some((kk => {
            let {
              name: Rk
            } = kk;
            return null === Rk || !Uk.has(Rk)
          })) || !0 === Rk.wholeAtlas && yk.failures.some((kk => {
            let {
              name: Rk
            } = kk;
            return null === Rk || null !== ck(Rk)
          }))) return !1;
        const {
          handOver: Ak
        } = yk, Ck = function(kk) {
          return kk.textures.reduce(((kk, Rk) => kk + Rk.byteLength), 0)
        }(Ak) < this.keepBelow, Gk = this.core.setTerrainTextures(Ak.names, Ak.textures, Ak.sizes, Ck ? void 0 : () => {
          !async function(kk, Rk) {
            await Rk;
            for (const {
                buffer: rk
              }
              of kk) {
              const kk = rk;
              var jk;
              if (!kk.detached) null === (jk = kk.transfer) || void 0 === jk || jk.call(kk, 0)
            }
          }(Ak.textures, Tk.heldUntil)
        });
        if (Gk) {
          var Lk;
          const kk = new Set(yk.failures.flatMap((kk => {
            let {
              name: Rk
            } = kk;
            return null === Rk ? [] : [Rk]
          })));
          null === (Lk = Yk.onTaken) || void 0 === Lk || Lk.call(Yk, Ck ? Ak : null, kk)
        }
        return Gk
      }
    }
  },
  41796: (kk, Rk, jk) => {
    function rk(kk) {
      return "fetch" === kk || "timeout" === kk || "integrity" === kk ? "download" : "browser"
    }
    jk.d(Rk, {
      d: () => Yk,
      h: () => ck,
      k: () => Uk,
      l: () => Tk,
      p: () => wk,
      s: () => yk,
      u: () => rk,
      x: () => Qk
    });
    const Yk = "https://discord.gg/playbloxd";

    function Qk(kk, Rk) {
      return "download" === kk ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === kk || "noContext" === kk || "graphicsLost" === kk ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${kk}Title`,
        help: `wasmUnsupported:${kk}Help${Rk?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Rk ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Rk ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === kk ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function wk(kk, Rk) {
      return {
        ...Qk(kk, Rk),
        help: Rk ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${kk}StillHelp`
      }
    }

    function Tk(kk) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${kk}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function ck(kk, Rk) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Rk ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: kk.code
        },
        discordLink: Rk,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function yk() {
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

    function Uk(kk, Rk, jk) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: jk ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: kk.reason
        },
        discordLink: null === kk.name,
        confirm: Rk ? "general:reconnect" : kk.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41664: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      e: () => yk
    });
    var rk = jk(117),
      Yk = jk(6886);
    const Qk = "webgpuPipeline";

    function wk(kk) {
      return kk.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Tk = null;

    function ck() {
      if (null === Tk) try {
        kk = (0, rk.getBrowserName)(), Rk = (0, rk.getBrowserVersion)(), jk = (0, rk.getOperatingSystem)(), Yk = (0, rk.getOperatingSystemVersion)(), Tk = `${kk.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Rk?"unknown":wk(Rk)}-${jk}${void 0===Yk?"":`_${wk(Yk)}`}`
      } catch (Qk) {
        console.warn("The user agent couldn't be read for its browser code", Qk), Tk = "unknown"
      }
      var kk, Rk, jk, Yk;
      return Tk
    }

    function yk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Rk = `WGPU-${ck()}`,
        rk = (kk, rk) => {
          const {
            reason: wk,
            message: Tk
          } = rk, ck = String(Tk);
          if ((0, Yk.x)(wk, ck)) return;
          const yk = {
            pipeline: null !== kk && void 0 !== kk ? kk : "",
            reason: String(wk),
            browserMessage: ck
          };
          Promise.resolve().then((() => jk(41650))).then((kk => {
            let {
              reportCrash: jk
            } = kk;
            jk({
              kind: "coreError",
              code: Rk,
              site: Qk,
              fatal: !1,
              message: `${yk.pipeline} ${yk.reason}: ${yk.browserMessage}`,
              details: yk,
              error: rk
            })
          })).catch((kk => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", kk)
          }))
        },
        wk = kk.createRenderPipelineAsync;
      kk.createRenderPipelineAsync = function(kk) {
        return wk.call(this, kk).catch((Rk => {
          throw rk(kk.label, Rk), Rk
        }))
      };
      const Tk = kk.createComputePipelineAsync;
      kk.createComputePipelineAsync = function(kk) {
        return Tk.call(this, kk).catch((Rk => {
          throw rk(kk.label, Rk), Rk
        }))
      }
    }
  },
  10129: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => pk,
      h: () => zk,
      k: () => nk,
      o: () => qk
    });
    var rk = jk(5744);
    const Yk = 8,
      Qk = 3,
      wk = 1,
      Tk = 2,
      ck = 4,
      yk = 8,
      Uk = 16,
      Ak = 32,
      Ck = 64,
      Ek = 128,
      Gk = 256,
      Lk = 512,
      Dk = 1024,
      bk = 2048,
      Bk = 16384,
      Ik = 32768,
      dk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", rk.j, rk.h];

    function lk(kk) {
      if (!kk) return 0;
      const Rk = dk.indexOf(kk);
      if (Rk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
      return Rk
    }

    function Sk(kk) {
      if (0 === kk) return null;
      const Rk = dk[kk];
      if (void 0 === Rk) throw new Error(`${kk} is not a shader pack hook function id`);
      return Rk
    }

    function qk(kk) {
      const Rk = rk.d.length;
      return {
        strict: kk >= Rk,
        program: rk.d[kk % Rk]
      }
    }

    function nk(kk) {
      return Number(kk.strict) * rk.d.length + rk.d.indexOf(kk.program)
    }

    function Kk(kk) {
      return "" === kk ? [] : kk.split(" ")
    }

    function ak(kk) {
      if (null === kk) return 0;
      if (kk === rk.j) return Gk;
      if (kk === rk.h) return Lk;
      throw new Error(`"${kk}" is not what bloxdSky calls`)
    }

    function pk(kk) {
      const Rk = {
        variantFlags: new Uint16Array(Yk),
        hooks: new Uint8Array(Yk * Qk),
        moduleCodes: Array(Yk).fill(""),
        reads: Array(2 * Yk).fill("")
      };
      for (const jk of kk) {
        const kk = nk(jk.key),
          rk = (kk, Rk) => null === jk.hooks.surface || jk.reads.fragment.includes(kk) ? 0 : Rk;
        Rk.variantFlags[kk] = (jk.sceneDepth ? wk : 0) | (jk.movesVertices ? Tk : 0) | (jk.sunShadow ? ck : 0) | (jk.airShadow ? yk : 0) | (jk.discards ? Uk : 0) | rk("localPosition", Ak) | rk("enchantSpeed", Ck) | rk("enchantTier", Ek) | ak(jk.sky) | (jk.noise ? Dk : 0) | (jk.stars ? bk : 0) | (jk.texel ? Bk : 0) | (jk.skyCells ? Ik : 0), Rk.hooks[kk * Qk] = lk(jk.hooks.vertex), Rk.hooks[kk * Qk + 1] = lk(jk.hooks.surface), Rk.hooks[kk * Qk + 2] = lk(jk.hooks.light), Rk.moduleCodes[kk] = jk.moduleCode, Rk.reads[2 * kk] = jk.reads.vertex.join(" "), Rk.reads[2 * kk + 1] = jk.reads.fragment.join(" ")
      }
      if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
        const jk = Array(Yk).fill("");
        for (const Rk of kk) jk[nk(Rk.key)] = Rk.retryModuleCode ?? "";
        Rk.moduleCodes.push(...jk)
      }
      return Rk
    }

    function zk(kk) {
      const {
        hooks: Rk,
        moduleCodes: jk,
        reads: Ak
      } = kk;
      return Array.from(kk.variantFlags, ((kk, Ck) => {
        const Ek = Ck * Qk,
          dk = jk[Yk + Ck];
        return {
          key: qk(Ck),
          hooks: {
            vertex: Sk(Rk[Ek]),
            surface: Sk(Rk[Ek + 1]),
            light: Sk(Rk[Ek + 2])
          },
          moduleCode: jk[Ck],
          sceneDepth: 0 !== (kk & wk),
          sunShadow: 0 !== (kk & ck),
          airShadow: 0 !== (kk & yk),
          movesVertices: 0 !== (kk & Tk),
          discards: 0 !== (kk & Uk),
          sky: 0 !== (kk & Gk) ? rk.j : 0 !== (kk & Lk) ? rk.h : null,
          noise: 0 !== (kk & Dk),
          stars: 0 !== (kk & bk),
          texel: 0 !== (kk & Bk),
          skyCells: 0 !== (kk & Ik),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(jk[Ck]),
          reads: {
            vertex: Kk(Ak[2 * Ck]),
            fragment: Kk(Ak[2 * Ck + 1])
          },
          ...dk ? {
            retryModuleCode: dk
          } : {}
        }
      }))
    }
  },
  41755: (kk, Rk, jk) => {
    jk.d(Rk, {
      D: () => Tk,
      H: () => ck,
      I: () => wk,
      K: () => Ik,
      M: () => Dk,
      O: () => bk,
      P: () => Bk,
      e: () => Yk,
      i: () => rk,
      k: () => Lk,
      l: () => Ek,
      m: () => dk,
      p: () => Uk,
      s: () => Ak,
      w: () => Qk,
      z: () => yk
    });
    const rk = 3,
      Yk = 0,
      Qk = 1,
      wk = 2,
      Tk = {
        uniform: 3,
        tC: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      ck = 10,
      yk = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Uk = {
        texture: 14,
        sampler: 15
      },
      Ak = 256,
      Ck = "BloxdPackInputs",
      Ek = "bloxdPackInputs",
      Gk = [{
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
      Lk = 80;

    function Dk() {
      const kk = Gk.map((kk => {
          let {
            name: Rk,
            type: jk
          } = kk;
          return `    ${Rk}: ${jk},\n`
        })).join(""),
        Rk = `@group(${rk})`,
        jk = Uk;
      return `struct ${Ck} {\n${kk}}\n${Rk} @binding(${Yk}) var<uniform> ${Ek}: ${Ck};\n${Rk} @binding(${jk.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Rk} @binding(${jk.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function bk() {
      const kk = new Uint8Array(Ak * Ak * 4);
      for (let Rk = 0; Rk < kk.length; Rk++) {
        let jk = Rk ^ Rk >>> 16;
        jk = Math.imul(jk, 2146121005), jk ^= jk >>> 15, jk = Math.imul(jk, 2221713035), kk[Rk] = (jk ^ jk >>> 16) >>> 24
      }
      return kk
    }

    function Bk(kk, Rk) {
      const jk = new DataView(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Lk),
        [rk, Yk, Qk, wk, Tk, ck] = Gk;
      jk.setFloat32(rk.offset, Rk.seconds, !0), jk.setUint32(Yk.offset, Rk.lit ? 1 : 0, !0);
      for (let yk = 0; yk < 3; yk++) jk.setInt32(Qk.offset + 4 * yk, Rk.renderOffset[yk], !0), jk.setFloat32(wk.offset + 4 * yk, Rk.sunDirection[yk], !0), jk.setFloat32(Tk.offset + 4 * yk, Rk.eyePosition[yk], !0), jk.setFloat32(ck.offset + 4 * yk, Rk.shadowDirection[yk], !0)
    }

    function Ik(kk) {
      const Rk = new Uint32Array(Math.max(1, kk.length));
      return kk.forEach(((kk, jk) => {
        let {
          id: rk,
          rotation: Yk
        } = kk;
        Rk[jk] = 65535 & rk | (3 & Yk) << 16
      })), Rk
    }
    const dk = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  41802: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk,
      f: () => Qk,
      i: () => ck,
      m: () => wk,
      q: () => Yk
    });
    const rk = /^alloc_failed (\d+) bytes$/;

    function Yk(kk, Rk) {
      return Qk(kk, Rk) ? `trap=alloc_failed ${Rk} bytes` : `trap=${kk}`
    }

    function Qk(kk, Rk) {
      return "unreachable" === kk && Rk > 0
    }

    function wk(kk, Rk, jk) {
      const rk = function(kk) {
        return kk instanceof WebAssembly.RuntimeError ? /unreachable/i.test(kk.message) ? "unreachable" : /out of bounds/i.test(kk.message) ? "out_of_bounds" : "runtime_error" : (kk instanceof RangeError || kk instanceof Error && "InternalError" === kk.name) && /call stack|recursion/i.test(kk.message) ? "stack_overflow" : "js_error"
      }(kk);
      if ("unreachable" !== rk) return {
        kind: rk,
        panic: null,
        refusedBytes: 0
      };
      const Yk = Rk(),
        Qk = jk();
      return {
        kind: rk,
        panic: Qk > 0 ? null : Yk,
        refusedBytes: Qk
      }
    }
    const Tk = 300;

    function ck(kk) {
      return kk.replace(/\s*\n\s*/g, " / ").slice(0, Tk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);