export const id = 152;
export const ids = [150, 152];
export const modules = {
  13884: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      g: () => Gk,
      h: () => wk,
      i: () => Yk,
      k: () => dk,
      n: () => Kk,
      q: () => uk
    });
    var Xk = Ck(900),
      Sk = Ck(8779);

    function Tk(kk) {
      return wk(kk) === Xk.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function wk(kk) {
      return "object" === typeof kk && null !== kk ? kk.code : void 0
    }
    const ik = new Set([Xk.e.failedConnectionArgs.code, Xk.e.failedConnectionArgs2.code, Xk.e.failedConnectionArgs4.code, Xk.e.failedConnectionArgs5.code]);

    function Gk(kk) {
      return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && ik.has(kk.code)
    }
    let Vk = 0;

    function Yk() {
      return Vk++, 1 === Vk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function dk(kk) {
      var ek;
      return null !== (ek = Object.keys(Sk.b).find((ek => Sk.b[ek] === kk))) && void 0 !== ek ? ek : null
    }

    function uk(kk) {
      return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Kk = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42541: (kk, ek, Ck) => {
    function Xk(kk) {
      return String(kk).replace(/\d/g, (kk => String.fromCharCode(97 + Number(kk))))
    }
    Ck.d(ek, {
      e: () => Xk
    })
  },
  42594: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      h: () => wk
    });
    var Xk = Ck(42585);
    const Sk = ["boot", "core_ready", "joined"];
    class Tk {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = kk, this.frames = ek, this.onOver = Ck, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = kk, this.step = Ck, this.stepAtMs = kk, ek || this.show(kk), !0)
      }
      reach(kk, ek) {
        !this.open || Sk.indexOf(kk) <= Sk.indexOf(this.step) || (this.step = kk, this.stepAtMs = ek, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(ek - this.visibleFromMs, 0), this.visibleFromMs = ek, this.gap.restart(ek)))
      }
      pageShown(kk) {
        this.open && null === this.visibleFromMs && this.show(kk)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(kk, ek) {
        var Ck, Xk, Sk, Tk;
        const wk = this.startMs;
        if (null === wk || this.over) return null;
        const ik = null === this.visibleFromMs ? 0 : Math.max(ek - this.visibleFromMs, 0);
        if (this.visibleMs + ik < 2e3) return "hidden" !== kk ? this.done() : null !== this.visibleFromMs && (this.hide(ek), this.hides++), null;
        const Gk = null === this.visibleFromMs ? null : this.gap.seen(ek),
          Vk = {
            end: kk,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + ik,
            visibleMs: this.visibleMs + ik,
            waitedMs: Math.max(ek - wk, 0),
            stepWaitedMs: Math.max(ek - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Gk ? "" : this.gap.words(!1, ek),
            seenMs: null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.spanMs) && void 0 !== Ck ? Ck : 0,
            rafs: null !== (Xk = null === Gk || void 0 === Gk ? void 0 : Gk.rafs) && void 0 !== Xk ? Xk : 0,
            timers: null !== (Sk = null === Gk || void 0 === Gk ? void 0 : Gk.timers) && void 0 !== Sk ? Sk : 0,
            timerGapMs: null !== (Tk = null === Gk || void 0 === Gk ? void 0 : Gk.longestGapMs) && void 0 !== Tk ? Tk : 0
          };
        return this.done(), Vk
      }
      show(kk) {
        this.visibleFromMs = kk, this.gap.restart(kk), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(kk) {
        if (null === this.visibleFromMs) return;
        const ek = Math.max(kk - this.visibleFromMs, 0);
        this.visibleMs += ek, this.stepVisibleMs += ek, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function wk(kk, ek) {
      const Ck = [
        ["", `boot unshown, ${kk.step}, ended ${kk.end}`], ...ek.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...ek.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === ek.videoAd ? [] : [
          [", ", `ad:${ek.videoAd}`]
        ],
        [", ", `step visible ${(0,Xk.n)(kk.stepVisibleMs)}`],
        [", ", `visible ${(0,Xk.n)(kk.visibleMs)}`], ...kk.page.split(" ").filter((kk => "" !== kk)).map(((kk, ek) => [0 === ek ? ", " : " ", kk])), [", ", `waited ${(0,Xk.n)(kk.waitedMs)}`], ...kk.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, Xk.j)(Ck)
    }
  },
  42625: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      h: () => Vk,
      j: () => ik,
      l: () => Tk
    });
    var Xk = Ck(900),
      Sk = Ck(3631);

    function Tk(kk) {
      const ek = kk.endsWith(Xk.r);
      return {
        text: (ek ? kk.slice(0, -Xk.r.length) : kk) || null,
        dropsCache: ek
      }
    }
    const wk = "Either your internet isn't working or this is a bug.";

    function ik(kk, ek) {
      const Ck = Vk(kk);
      return null !== Ck.name && "" === Xk.e[Ck.name].text && null !== ek ? ek : Ck.reason
    }
    const Gk = "You were removed from the game.";

    function Vk(kk) {
      var ek;
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Tk = null !== (ek = Object.keys(Xk.e).find((ek => Xk.e[ek].code === kk))) && void 0 !== ek ? ek : null;
      if (null === Tk) return {
        code: kk,
        name: Tk,
        reason: null !== Ck && void 0 !== Ck ? Ck : `${wk}\nCode: ${kk}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: ik,
        canReconnect: Vk = !1
      } = Xk.e[Tk], Yk = kk === Xk.e.outdatedVersion.code || kk === Xk.e.loadRecaptchaError.code;
      return {
        code: kk,
        name: Tk,
        reason: "" !== ik ? ik : null !== Ck && void 0 !== Ck ? Ck : kk === Xk.e.gameOrPluginKick.code ? Gk : `Code: ${kk}`,
        canReconnect: Vk,
        automaticallyReconnect: (0, Sk.s)(kk),
        requiresRefresh: Yk
      }
    }
  },
  42682: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk
    });
    const Xk = {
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
  42527: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Qk,
      d: () => Jk,
      g: () => uk,
      k: () => dk
    });
    const Xk = 2e3,
      Sk = "unavailable";
    let Tk = () => Promise.resolve().then((() => Ck(2541))),
      wk = null,
      ik = null,
      Gk = Vk();

    function Vk() {
      let kk = () => {};
      return {
        promise: new Promise((ek => {
          kk = () => {
            ek(null)
          }
        })),
        resolve: kk
      }
    }

    function Yk() {
      if (null === wk) {
        const kk = Tk();
        wk = kk, kk.then((ek => {
          wk === kk && (ik = ek)
        }), (() => {
          wk === kk && (wk = null)
        }))
      }
      return wk
    }

    function dk() {
      Yk().catch((() => {}))
    }

    function uk() {
      Gk.resolve()
    }

    function Kk(kk, ek, Ck, Xk) {
      if (null === kk) return {
        errorKind: ek,
        fingerprint: Sk,
        dedupe: `${ek}|${Xk}`
      };
      const {
        fingerprint: Tk
      } = kk.clientErrorKey(ek, Ck, Xk);
      return {
        errorKind: ek,
        fingerprint: Tk,
        dedupe: Tk
      }
    }

    function Qk(kk, ek, Ck, Xk) {
      return null === ik ? Xk ? (dk(), Kk(null, kk, ek, Ck)) : null : Kk(ik, kk, ek, Ck)
    }
    async function Jk(kk, ek, Ck) {
      let Sk;
      const Tk = new Promise((kk => {
        Sk = setTimeout((() => {
          kk(null)
        }), Xk)
      }));
      try {
        return Kk(await Promise.race([Yk(), Tk, Gk.promise]), kk, ek, Ck)
      } catch {
        return Kk(null, kk, ek, Ck)
      } finally {
        clearTimeout(Sk)
      }
    }
  },
  42520: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      BUILT_IN_ANIMATIONS_SITE: () => Me,
      CAMERA_DIRECTOR_SITE: () => Ee,
      CORE_ERRORS_SITE: () => Re,
      EVENT_OVERFLOW_SITE: () => re,
      FIRST_VIEW_SITE: () => ze,
      GraphicsLostError: () => kX,
      HIDDEN_KILL_RETRY_WORDS: () => XS,
      HIDDEN_RESTORE_FALLBACK_WORDS: () => CS,
      JOIN_SITE: () => pe,
      LEAVE_SITE: () => ne,
      MAIN_THREAD_SITE: () => he,
      MODEL_FEED_SITE: () => fe,
      MODEL_POOL_SITE: () => Ze,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => We,
      NON_FATAL_REPORTS_PER_SESSION: () => dC,
      PIXEL_N_CHANGE_MEASUREMENT: () => WX,
      PREVIEW_ANIMATIONS_SITE: () => be,
      QUALITY_STEPS_SITE: () => se,
      RENDER_RELOAD_SITE: () => qe,
      REQUEST_DEVICE_SITE: () => De,
      TEXTURE_NAMES_SITE: () => ae,
      TEXTURE_PACK_FEED_SITE: () => je,
      TEXTURE_PACK_SWAP_SITE: () => Le,
      TurnstilePageError: () => QX,
      WASM_LOAD_SITE: () => le,
      countGlOpenBack: () => VX,
      countRenderLost: () => wS,
      crashError: () => cC,
      crashReportsSettled: () => zC,
      deviceLossFields: () => WC,
      deviceLossWords: () => eS,
      flushCrashReports: () => jC,
      joinFailureCode: () => JX,
      loadRecoveryCode: () => oX,
      lokiTransport: () => me,
      modelFailureCode: () => RX,
      noteGlOpenFailure: () => GX,
      readTrap: () => mC,
      renderLoss: () => TS,
      renderReloadMessage: () => SS,
      reportBootUnshown: () => IX,
      reportCameraDirectorFault: () => gX,
      reportCoreErrors: () => EC,
      reportCrash: () => AC,
      reportDataLoadFailure: () => uS,
      reportDisconnect: () => yX,
      reportDroppedRequiredLimits: () => wX,
      reportEventOverflow: () => qX,
      reportFirstViewNoTerrain: () => EX,
      reportFirstViewUnshown: () => sX,
      reportGlOpenReload: () => iX,
      reportLightFault: () => LX,
      reportLoadRecovery: () => TX,
      reportLoadReload: () => uX,
      reportMainStall: () => tX,
      reportMemoryShed: () => hX,
      reportModelFailure: () => lX,
      reportModelPoolFailure: () => pX,
      reportModelsModuleRetry: () => nX,
      reportNoBackendRetry: () => XX,
      reportNoGraphicsScreen: () => pC,
      reportPageJoinFailure: () => xX,
      reportPixelNChange: () => HX,
      reportQualityStepsThrew: () => vX,
      reportReconnectGaveUp: () => UX,
      reportRenderRecovery: () => lC,
      reportRenderReload: () => VS,
      reportReplayFault: () => OX,
      reportStaleBuildReload: () => QS,
      reportStoppedCore: () => gC,
      reportTerrainTextureFailure: () => YS,
      reportTexturePackFeedLoadFailure: () => ZX,
      reportTexturePackKeptOut: () => aX,
      reportUnstreamedCoreLoad: () => KX,
      reportUnusedSeat: () => AX,
      reportWorkerLost: () => bX,
      reportWorkerStartTimeout: () => mX,
      reportWorldgenGaveUp: () => zX,
      reportWorldgenLoadFailure: () => fX,
      reportWorldgenWorkerLost: () => rX,
      reportWorldgenWorkerTrapped: () => jX,
      resetCrashReports: () => hC,
      sendOffGameLoss: () => ZC,
      setCrashAdPreload: () => SC,
      setCrashBackend: () => XC,
      setCrashCoreRecycles: () => oC,
      setCrashScreen: () => Fe,
      setCrashTransport: () => Ne,
      showCrash: () => OC,
      showJoinFailure: () => PX,
      showUnsupported: () => eX,
      unknownSkyWords: () => DC,
      unsupportedCrashScreen: () => CX,
      warmCrashCounts: () => UC
    });
    var Xk = Ck(149),
      Sk = Ck(132),
      Tk = Ck(1808),
      wk = Ck(1635),
      ik = Ck(1644),
      Gk = Ck(2554),
      Vk = Ck(946),
      Yk = Ck(7666),
      dk = Ck(2547),
      uk = Ck(7391),
      Kk = Ck(42527),
      Qk = Ck(1244);
    const Jk = "wasm client fatal panic",
      Pk = 120,
      xk = 160,
      ck = new RegExp(`^(?:${["called `Option::unwrap\\(\\)` on a `None` value","index out of bounds: the len is \\d+ but the index is \\d+","range (?:start|end) index \\d+ out of range for slice of length \\d+","slice index starts at \\d+ but ends at \\d+","attempt to (?:add|subtract|multiply|divide|negate|shift left|shift right|calculate the remainder)[a-z ]*","(?:RefCell )?already (?:mutably )?borrowed","internal error: entered unreachable code","not (?:yet )?implemented","capacity overflow","explicit panic"].join("|")})`),
      Ak = /^(called `Result::unwrap\(\)` on an `Err` value|a WebGPU call failed): JsValue\((.*)/,
      yk = /^\w{1,40}: (?:GPU\w+\.\w+: [A-Za-z ]+|Failed to execute '\w+' on 'GPU\w+')/,
      Uk = /^TypeError: (?:(?:null|undefined) is not an object \(evaluating '[\w$.()[\], ]{1,80}'\)|Cannot read properties of (?:null|undefined) \(reading '\w{1,40}'\))/;

    function Rk(kk) {
      var ek, Ck, Xk, Sk, Tk, wk;
      const [, ik, Gk] = null !== (ek = Ak.exec(kk)) && void 0 !== ek ? ek : [];
      var Vk;
      if (void 0 === Gk) return null === (Vk = ck.exec(kk)) || void 0 === Vk ? void 0 : Vk[0];
      const Yk = "a WebGPU call failed" === ik ? null === (Ck = /^\w{1,40}(?=:)/.exec(Gk)) || void 0 === Ck ? void 0 : Ck[0] : void 0;
      return null !== (Xk = null !== (Sk = null === (Tk = yk.exec(Gk)) || void 0 === Tk ? void 0 : Tk[0]) && void 0 !== Sk ? Sk : null === (wk = Uk.exec(Gk)) || void 0 === wk ? void 0 : wk[0]) && void 0 !== Xk ? Xk : Yk && `${Yk}: withheld`
    }

    function lk(kk) {
      var ek, Ck;
      const [, Xk, Sk] = null !== (ek = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(kk)) && void 0 !== ek ? ek : [];
      return void 0 === Xk || void 0 === Sk ? {
        at: "unknown",
        words: "withheld"
      } : {
        at: Xk.slice(-Pk),
        words: (null !== (Ck = Rk(Sk)) && void 0 !== Ck ? Ck : "withheld").slice(0, xk)
      }
    }
    let pk = !1;
    var nk = Ck(8610),
      fk = Ck(42533),
      Zk = Ck(42541),
      ak = Ck(42544),
      qk = Ck(3631);
    var bk = Ck(7568),
      rk = Ck(814),
      Mk = Ck(116),
      jk = Ck(782),
      Lk = Ck(3637),
      zk = Ck(10385),
      hk = Ck(1152),
      Dk = Ck(1227),
      Ek = Ck(42551),
      sk = Ck(42585),
      Ik = Ck(42594),
      tk = Ck(6897),
      Wk = Ck(42602),
      Hk = Ck(42610),
      vk = Ck(8612);
    const mk = new Map([
        [vk.I.SetCamDir, "set_cam_dir"],
        [vk.I.SetCameraZoom, "set_camera_zoom"],
        [vk.I.PlayerZoom, "player_zoom_option"],
        [vk.I.ForcedDirection, "forced_camera_direction_option"],
        [448, "third_person_for"],
        [vk.I.ScriptedPose, "scripted_pose"],
        [450, "freecam_move"],
        [451, "scripted_release"],
        [452, "set_zoom"],
        [453, "swap_zoom"],
        [454, "freecam"],
        [455, "second_centres"],
        [456, "set_camera_far"],
        [457, "highlight_cell"],
        [458, "camera_turn"],
        [459, "predict_follow_target"]
      ]),
      Ok = new Map([
        [vk.J.Length, "length"],
        [vk.J.NotFinite, "not_finite"],
        [vk.J.ZeroDirection, "zero_direction"],
        [vk.J.OutOfRange, "out_of_range"],
        [vk.J.UnknownKind, "unknown_kind"]
      ]);

    function gk(kk, ek) {
      var Ck, Xk;
      if (kk !== nk.bb.CameraCmdBad) return;
      const Sk = 65535 & ek,
        Tk = ek >>> 16;
      return {
        lastErrorDetail: `${null!==(Ck=mk.get(Sk))&&void 0!==Ck?Ck:`cmd_${Sk}`}:${null!==(Xk=Ok.get(Tk))&&void 0!==Xk?Xk:`kind_${Tk}`}`
      }
    }
    var Nk = Ck(42615),
      Bk = Ck(42622),
      Fk = Ck(42508),
      ke = Ck(3568),
      ee = Ck(3577),
      Ce = Ck(42656);
    const Xe = 99999,
      Se = 999999,
      oe = 9999999,
      Te = 999999999;

    function we(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xe;
      return null === kk || void 0 === kk ? "none" : String(Math.min(ek, Math.max(0, Math.round(kk))))
    }
    var ie = Ck(42588),
      Ge = Ck(42676),
      Ve = Ck(42691);
    const Ye = 250,
      de = 16;

    function ue(kk, ek) {
      const Ck = performance.now(),
        Xk = (kk, ek) => performance.now() - Ck < Ye ? function(kk, ek) {
          let Ck = null;
          try {
            const Xk = document.createElement("canvas");
            if (Xk.width = de, Xk.height = de, Ck = Xk.getContext(kk, ek), null === Ck) return "none";
            if (Ck.isContextLost()) return "lost";
            Ck.clearColor(1, 0, 1, 1), Ck.clear(Ck.COLOR_BUFFER_BIT);
            const Sk = new Uint8Array(4);
            return Ck.readPixels(0, 0, 1, 1, Ck.RGBA, Ck.UNSIGNED_BYTE, Sk), Ck.isContextLost() ? "lost" : "255,0,255,255" === Sk.join() ? "alive" : "wrong"
          } catch {
            return "threw"
          } finally {
            try {
              var Xk, Sk;
              null === (Xk = Ck) || void 0 === Xk || null === (Sk = Xk.getExtension("WEBGL_lose_context")) || void 0 === Sk || Sk.loseContext()
            } catch {}
          }
        }(kk, ek) : "skipped";
      return {
        game: Xk(kk, {
          alpha: !0,
          premultipliedAlpha: !0,
          antialias: ek,
          depth: !0,
          stencil: !1,
          preserveDrawingBuffer: !1,
          powerPreference: jk.d
        }),
        plain: Xk("webgl2", {
          antialias: !1
        }),
        webgl1: Xk("webgl", {
          antialias: !1
        })
      }
    }
    var Ke = Ck(42700),
      Qe = Ck(42450),
      Je = Ck(42708),
      Pe = Ck(6867),
      xe = Ck(42716),
      ce = Ck(42441),
      Ae = Ck(42258),
      ye = Ck(42721);
    const Ue = "[bloxd-wasm-client]",
      Re = "coreErrors",
      le = "wasmLoad",
      pe = "join",
      ne = "leave",
      fe = "modelFeed",
      Ze = "modelWorkerPool",
      ae = "textureNames",
      qe = "renderReload",
      be = "previewAnimations",
      re = "eventOverflow",
      Me = "builtInAnimations",
      je = "texturePackFeed",
      Le = "texturePackSwap",
      ze = "firstView",
      he = "mainThread",
      De = "requestDevice",
      Ee = "cameraDirector",
      se = "qualitySteps",
      Ie = 300,
      te = 64,
      We = 8;
    let He = 0;
    const ve = new Set,
      me = (kk, ek) => {
        const Ck = TC[kk.kind],
          Xk = {
            backend: kC,
            adPreload: eC,
            coreRecycles: CC
          };
        if (null === Ck) return void Oe(kk, ek, Xk, null);
        const Sk = (0, Kk.b)(Ck, kk.message, kk.code, kk.fatal);
        null === Sk ? MC("Loki", (async () => {
          Oe(kk, ek, Xk, await (0, Kk.d)(Ck, kk.message, kk.code))
        })) : Oe(kk, ek, Xk, Sk)
      };

    function Oe(kk, ek, Ck, Xk) {
      let {
        backend: Sk,
        adPreload: Tk,
        coreRecycles: wk
      } = Ck;
      const {
        kind: Gk,
        code: Vk,
        site: Yk,
        fatal: uk,
        details: Kk
      } = kk;
      if (!uk)
        if (null === Xk || (0, dk.c)(Xk.errorKind) || ve.has(Xk.dedupe)) {
          if (He >= We) return;
          He++
        } else ve.add(Xk.dedupe);
      const Qk = {
        ...Kk,
        kind: Gk,
        code: Vk,
        site: Yk,
        fatal: String(uk),
        backend: Sk
      };
      Tk && (Qk.adPreload = "true"), wk > 0 && (Qk.coreRecycles = String(wk)), null !== Xk && (Qk.errorKind = Xk.errorKind, Qk.fingerprint = Xk.fingerprint), ek instanceof Error && "string" === typeof ek.stack && (Qk.causeStack = ek.stack.slice(0, 2e3)), (0, ik.jy)(cC(kk, ek), Qk)
    }
    let ge = me;

    function Ne(kk) {
      const ek = ge;
      return ge = kk, ek
    }
    let Be = () => {};

    function Fe(kk) {
      const ek = Be;
      return Be = kk, ek
    }
    let kC = "unpicked",
      eC = !1,
      CC = 0;

    function XC(kk) {
      kC = kk
    }

    function SC(kk) {
      eC = kk
    }

    function oC(kk) {
      CC = kk
    }
    const TC = {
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
        pixelNChange: "wasm_load",
        glOpenMeasure: "wasm_load"
      },
      wC = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      iC = new Set(["unstreamedLoad", "glOpenMeasure"]),
      GC = new Set(["linkCensus", "linksReadAfterView", "pixelNChange", "glOpenMeasure"]);

    function VC(kk) {
      return GC.has(kk) || iC.has(kk)
    }
    let YC = !1;
    const dC = 20,
      uC = new Map;
    let KC = 0,
      QC = 0;
    const JC = new Set;
    let PC = null;
    const xC = new Set;

    function cC(kk, ek) {
      const Ck = Object.assign(new Error(`${kk.code}: ${kk.message}`), {
        name: "WasmClientCrash",
        cause: null !== ek && void 0 !== ek ? ek : void 0
      });
      return ek instanceof Error && ek.stack && (Ck.stack = ek.stack), Ck
    }

    function AC(kk) {
      var ek, Xk;
      const {
        kind: Sk,
        code: Tk,
        site: wk,
        fatal: ik,
        message: Vk,
        error: Yk
      } = kk, dk = !1 !== kk.toTransport && !iC.has(Sk), uk = !ik && dk && !GC.has(Sk), Kk = {
        kind: Sk,
        code: Tk,
        site: wk,
        fatal: ik,
        message: Vk,
        details: null !== (ek = kk.details) && void 0 !== ek ? ek : {}
      };
      void 0 !== kk.countContext && (Kk.countContext = kk.countContext);
      const Qk = `${Tk}@${wk}${void 0===kk.instance?"":`#${kk.instance}`}${ik?"!":""}`,
        Jk = (null !== (Xk = uC.get(Qk)) && void 0 !== Xk ? Xk : 0) + 1;
      if (uC.set(Qk, Jk), 1 === Jk && (VC(Sk) || rC((() => {
          const ek = kk.countAs;
          void 0 === ek || JC.has(ek.errorKind) ? (0, Gk.h)(Sk, Tk, Vk) : (0, Gk.f)(ek.errorKind, ek.code, `${ek.error.name}: ${ek.error.message}`)
        }))), void 0 !== kk.countAs && 1 === Jk && RC(kk.countAs), Jk > 1 ? 0 === (Jk & Jk - 1) && rC((() => {
          console.warn(`${Ue} ${Tk} at ${wk} reported ${Jk} times`)
        })) : uk && KC >= dC ? rC((() => {
          console.warn(`${Ue} ${Sk} ${Tk} at ${wk}: ${Vk} (not sent: the session's ${dC} went)`, Kk.details, null !== Yk && void 0 !== Yk ? Yk : "")
        })) : (uk && KC++, function(kk, ek, Xk, Sk) {
          var Tk, wk;
          const {
            kind: ik,
            code: Vk,
            site: Yk,
            fatal: dk,
            message: uk,
            details: Kk
          } = kk;
          rC((() => {
            (dk ? console.error : console.warn)(`${Ue} ${ik} ${Vk} at ${Yk}: ${uk}`, Kk, null !== ek && void 0 !== ek ? ek : "")
          }));
          const Qk = wC[ik],
            Jk = null !== (Tk = null !== (wk = TC[ik]) && void 0 !== wk ? wk : Qk) && void 0 !== Tk ? Tk : null;
          Sk || null === Jk || yC((async () => {
            const {
              reportCappedWasmFailure: ek,
              reportUncappedWasmFailure: Xk,
              reportWasmFailure: Sk
            } = await Ck.e(304).then((() => Ck(42247))), Tk = GC.has(ik) ? Xk : void 0 === Qk ? Sk : ek, wk = function(kk) {
              let {
                kind: ek,
                site: Ck,
                fatal: Xk,
                details: Sk,
                countContext: Tk
              } = kk;
              if ("crash" !== ek) return Tk;
              return {
                ...Sk,
                site: Ck,
                fatal: String(Xk)
              }
            }(kk), Yk = () => {
              void 0 === wk ? Tk(Jk, uk, Vk) : Tk(Jk, uk, Vk, wk)
            };
            VC(ik) ? (0, Gk.d)(Yk) : Yk()
          }));
          Xk && rC((() => {
            ge(kk, ek)
          }))
        }(Kk, Yk, dk, void 0 !== kk.countAs)), ik) {
        var Pk;
        const ek = null !== (Pk = kk.screen) && void 0 !== Pk ? Pk : {
          text: (0, Je.d)(Kk, !0),
          reload: !0,
          stillBlocked: null
        };
        rC((() => {
          Be(ek)
        }))
      }
      return Kk
    }

    function yC(kk) {
      MC("counts", (async () => {
        null !== (0, Dk.u)() && (await kk(), YC = !0)
      }))
    }

    function UC() {
      Ck.e(304).then((() => Ck(42247))).catch((kk => {
        console.warn(`${Ue} the counts' module didn't load ahead`, kk)
      }))
    }

    function RC(kk) {
      JC.has(kk.errorKind) || (JC.add(kk.errorKind), yC((async () => {
        const {
          reportClientError: ek
        } = await Promise.resolve().then((() => Ck(2534)));
        ek(kk.errorKind, kk.error, kk.code, !0, void 0, kk.fields)
      })))
    }

    function lC(kk, ek) {
      MC("render_lost", (async () => {
        const [{
          reportClientError: Xk
        }, {
          CAPPED_COUNTS_VISIT_CAP: Sk
        }] = await Promise.all([Promise.resolve().then((() => Ck(2534))), Ck.e(304).then((() => Ck(42247)))]);
        Xk("render_lost", ek, kk, !0, Sk)
      }))
    }

    function pC(kk, ek) {
      const {
        noGraphics: Xk
      } = kk;
      if (void 0 === Xk) return;
      const Sk = null !== PC;
      PC = qC(kk), Sk || yC((async () => {
        const {
          reportAnalyticsClick: kk
        } = await Promise.resolve().then((() => Ck(2043)));
        kk({
          id: "play.no_graphics_screen",
          value: `${Xk}:${(0,Mk.isMobileApp)()?"app":"web"}:${ek}`
        })
      }))
    }
    const nC = 10;
    let fC = [];

    function ZC(kk) {
      MC("counts", (async () => {
        if (null === (0, Dk.u)()) {
          if (0 === fC.length) {
            const kk = (0, Dk.q)((() => {
              kk();
              const ek = fC;
              fC = [], MC("counts", (() => aC(ek)))
            }))
          }
          fC.length < nC && fC.push({
            ...kk,
            idle: !0
          })
        } else await aC([kk])
      }))
    }
    async function aC(kk) {
      const {
        reportOffGameLoss: ek
      } = await Ck.e(357).then((() => Ck(46014)));
      for (const Ck of kk) ek(Ck);
      YC = !0
    }

    function qC(kk) {
      let {
        noGraphics: ek,
        help: Ck
      } = kk;
      return void 0 === ek ? null : `${ek}:${Ck.slice(Ck.indexOf(":")+1)}`
    }

    function bC(kk, ek) {
      return null === ek ? kk : {
        ...kk,
        noGlScreen: ek
      }
    }

    function rC(kk) {
      try {
        kk()
      } catch (ek) {
        try {
          console.warn(`${Ue} could not send a report`, ek)
        } catch {}
      }
    }

    function MC(kk, ek) {
      try {
        const Ck = ek().catch((ek => {
          console.warn(`${Ue} could not send the report to ${kk}`, ek)
        })).finally((() => {
          xC.delete(Ck)
        }));
        xC.add(Ck)
      } catch (Ck) {
        console.warn(`${Ue} could not send the report to ${kk}`, Ck)
      }
    }
    async function jC(kk) {
      let ek;
      (0, Kk.g)();
      const Ck = new Promise((Ck => {
        ek = setTimeout(Ck, kk)
      }));
      await Promise.race([LC(), Ck]), clearTimeout(ek)
    }
    async function LC() {
      if (await Promise.allSettled([...xC]), YC) try {
        const {
          flushClientAnalyticsEvents: kk
        } = await Promise.resolve().then((() => Ck(2056)));
        await kk()
      } catch (kk) {
        console.warn(`${Ue} could not send the counts`, kk)
      }
    }
    async function zC() {
      for (; xC.size > 0;) await Promise.allSettled([...xC])
    }

    function hC() {
      uC.clear(), PC = null, KC = 0, YC = !1, He = 0, ve.clear(), QC = 0, JC.clear(), fC = [], pk = !1, (0, fk.D)()
    }

    function DC(kk) {
      const ek = "object" === typeof kk && null !== kk ? kk.type : kk;
      return "string" !== typeof ek ? "sky not named" : `sky ${JSON.stringify(Array.from(ek).slice(0,te).join(""))}`
    }

    function EC(kk, ek, Ck, Xk, Sk, Tk) {
      QC += ek;
      for (const {
          code: dk,
          detail: uk
        }
        of kk) {
        var ik, Gk, Vk;
        const kk = (0, nk.Te)(dk),
          ek = (0, fk.l)(dk, uk),
          Kk = ek || (0, fk.i)(dk, uk),
          Qk = (0, fk.u)(dk, uk),
          Jk = ek ? "CORE-RenderPreviewLinkPending" : Kk ? "CORE-RenderLinkPending" : null !== Qk ? (0, fk.s)(Qk) : `CORE-${kk}`,
          Pk = (0, fk.f)(dk, uk),
          xk = null === Xk || void 0 === Xk ? void 0 : Xk(dk, uk),
          ck = void 0 !== (null === Pk || void 0 === Pk ? void 0 : Pk.gpuDetails),
          Ak = ck ? null === (ik = (0, jk.A)()) || void 0 === ik ? void 0 : ik.renderer : void 0,
          yk = ck ? ` ${(0,fk.w)()}` : "",
          Uk = Array.from([Ak && `gpu ${(0,Zk.e)(Ak)}`, xk].filter(Boolean).join("; ")).slice(0, Ie).join(""),
          Rk = `core error ${kk}${null!==(Gk=null===Pk||void 0===Pk?void 0:Pk.words)&&void 0!==Gk?Gk:""}${yk}${Uk?`: ${Uk}`:""}`,
          lk = dk === nk.bb.RenderDeviceLost ? Tk : void 0,
          pk = (0, Hk.e)(dk, uk),
          qk = gk(dk, uk),
          bk = lk ? IC({
            ...lk
          }) : null !== pk && void 0 !== pk ? pk : qk,
          rk = {
            errorCode: String(dk),
            detail: String(uk),
            droppedBefore: String(QC),
            wasmBuild: Ck.wasm,
            clientVersion: Ck.client,
            ...null === Pk || void 0 === Pk ? void 0 : Pk.gpuDetails,
            ...WC(dk, uk),
            ...lk,
            ...pk,
            ...qk
          };
        if ((0, fk.q)(dk, uk) && (0, Yk.g)(), (0, fk.m)(dk, uk)) {
          const kk = (0, fk.H)(dk, uk, fk.b);
          null !== kk && (0, Yk.b)(kk);
          const ek = (0, fk.H)(dk, uk, fk.c);
          null !== ek && (0, Yk.e)(ek), rC((() => {
            console.info(`${Ue} coreError ${Jk}: ${Rk} (not sent: a session's underwater twins note, no failure)`, rk);
            const kk = (0, fk.J)(dk, uk);
            null !== kk && (0, wk.Y)({
              path: kk,
              atMs: performance.now()
            })
          }))
        } else null !== Pk && (0, fk.z)(Pk) ? rC((() => {
          console.warn(`${Ue} coreError ${Jk}: ${Rk} (not sent: the session's render warnings of its kind went)`, rk)
        })) : tC(dk) ? rC((() => {
          console.warn(`${Ue} coreError ${Jk}: ${Rk} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, rk)
        })) : AC({
          kind: Kk || "recovered" === Qk ? "recovered" : vC(dk, uk),
          code: Jk,
          site: Re,
          fatal: !1,
          message: Rk,
          details: rk,
          instance: dk === nk.bb.PresentationStateFull ? (0, ak.e)(uk) : null !== (Vk = null === Pk || void 0 === Pk ? void 0 : Pk.instance) && void 0 !== Vk ? Vk : HC(dk, uk, Sk),
          countContext: null !== Pk && void 0 !== Pk && Pk.countContext ? sC(Pk.countContext, xk) : bk
        })
      }
    }

    function sC(kk, ek) {
      const Ck = {
          ...kk
        },
        Xk = "link_read" === kk.twinsCall ? (0, fk.F)(ek) : null;
      return null !== Xk && (Ck.twinsProgram = Xk), IC(Ck)
    }

    function IC(kk) {
      const ek = (0, Vk.h)();
      return null !== ek && (kk.gpuFamily = ek), kk
    }

    function tC(kk) {
      if (kk !== nk.bb.AudioUnknownSound && kk !== nk.bb.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: ek,
        lobbyName: Ck
      } = (0, Tk.c)();
      return null !== ek && (!!(0, Xk.k)(ek) || kk === nk.bb.AudioUnknownSound && (0, Sk.l)(ek, Ck))
    }

    function WC(kk, ek) {
      if (kk !== nk.bb.RenderDeviceLost) return;
      const Ck = ek >>> nk.ib.LINKS_IN_FLIGHT_SHIFT & nk.ib.LINKS_IN_FLIGHT_MAX,
        Xk = ek >>> nk.ib.OLDEST_LINK_SHIFT & nk.ib.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Ck),
        oldestLinkMs: String(Xk * nk.ib.OLDEST_LINK_UNIT_MS)
      }
    }

    function HC(kk, ek, Ck) {
      if (kk === nk.bb.RenderDeviceLost) return null !== Ck && void 0 !== Ck ? Ck : 0 !== (ek & nk.ib.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function vC(kk, ek) {
      return kk === nk.bb.JobsHeapGaveUp ? "meshHeap" : (0, fk.k)(kk, ek) ? "linksReadAfterView" : (0, fk.g)(kk, ek) ? "linkCensus" : "coreError"
    }

    function mC(kk) {
      return (0, xe.i)(kk instanceof ce.c ? kk.trap : kk, ke.x, ke.V)
    }

    function OC(kk, ek, Ck) {
      return BC(kk, ek, Ck, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function gC(kk, ek, Ck) {
      return BC(kk, ek, Ck, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function NC(kk) {
      let {
        kind: ek,
        panic: Ck,
        refusedBytes: Xk
      } = kk;
      const Sk = {
        trapKind: ek
      };
      return null !== Ck && (Sk.panic = (0, xe.g)(Ck)), Xk > 0 && (Sk.refusedAllocation = String(Xk)), Sk
    }

    function BC(kk, ek, Ck, Xk, Sk) {
      let {
        memoryDetails: Tk = {},
        memoryStep: wk
      } = Xk;
      const {
        code: Gk,
        details: Vk,
        message: Yk
      } = (0, Ek.K)(kk, ek), dk = [];
      if (Object.assign(Vk, (0, Ae.d)(kk.error)), null !== Ck) {
        Object.assign(Vk, NC(Ck)), dk.push((0, xe.k)(Ck.kind, Ck.refusedBytes));
        const {
          panic: kk
        } = Ck;
        Sk && null !== kk && rC((() => {
          ! function(kk, ek) {
            let {
              code: Ck,
              backend: Xk,
              clientVersion: Sk
            } = ek;
            pk || (pk = !0, (0, ik.logClientLineFromEveryPage)(Jk, {
              ...(0, Qk.d)(),
              ...lk(kk),
              code: Ck,
              backend: Xk,
              clientVersion: Sk
            }))
          }(kk, {
            code: Gk,
            backend: kC,
            clientVersion: ek.client
          })
        }))
      }
      void 0 !== wk && dk.push(`memory=${wk}`);
      const uk = kk.error instanceof kX;
      return AC({
        kind: "crash",
        code: Gk,
        site: kk.site,
        fatal: Sk,
        message: [...dk, Yk].join("; "),
        details: {
          ...Vk,
          ...Tk,
          ...void 0 === wk ? {} : {
            memoryStep: wk
          }
        },
        error: kk.error,
        screen: uk ? CX("graphicsLost") : void 0 !== wk ? CX("memory") : FC(kk.error, Gk)
      })
    }

    function FC(kk, ek) {
      if (!(kk instanceof ce.c) && (0, Qe.i)(kk) && (0, Mk.isMobileAndIOS)() && !(0, rk.isDiscordClient)()) return {
        text: (0, Je.e)({
          code: ek
        }, (0, Mk.isMobileApp)(), Mk.featureFlags.useDiscord),
        reload: !0,
        stillBlocked: null
      }
    }
    class kX extends Error {}

    function eX(kk, ek, Ck) {
      var Xk;
      let {
        details: Sk = {},
        stillNone: Tk = !1,
        facts: wk
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ik = CX(kk, Tk);
      return AC({
        kind: "unsupported",
        code: ek,
        site: le,
        fatal: !0,
        message: Ck,
        details: {
          ...Sk,
          cause: kk,
          status: ek
        },
        screen: ik,
        countContext: wk && bC(wk, null !== (Xk = qC(ik.text)) && void 0 !== Xk ? Xk : PC)
      })
    }

    function CX(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ck = (0, Ke.d)(),
        Xk = (0, Je.x)(kk, Ck),
        Sk = "noContext" === kk || "graphicsLost" === kk ? (0, Je.n)(kk, Ck) : null;
      return {
        text: ek && "noContext" === kk ? (0, Je.n)(kk, Ck) : Xk,
        reload: "general:tryAgain" === Xk.confirm,
        stillBlocked: Sk
      }
    }

    function XX(kk, ek, Ck, Xk, Sk) {
      return AC({
        kind: "recovered",
        code: "reprobed" === kk ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: le,
        fatal: !1,
        message: Ck,
        details: {
          ...Xk,
          decline: ek,
          step: kk
        },
        countContext: bC(Sk, PC)
      })
    }
    const SX = 9;

    function oX(kk) {
      const ek = "recovered" === kk.outcome ? "recovered" : "gave_up",
        Ck = "load" === kk.step ? `wasm_load_${ek}${kk.oom?"_oom":""}` : `no_context_${ek}`;
      return "recovered" === kk.outcome ? `${Ck}_t${Math.min(kk.tries,SX)}` : "load" === kk.step ? `${Ck}_${kk.stage}` : Ck
    }

    function TX(kk) {
      const {
        step: ek,
        outcome: Ck,
        tries: Xk,
        detail: Sk,
        details: Tk = {}
      } = kk, wk = "load" === kk.step ? {
        stage: kk.stage,
        ...kk.oom ? {
          oom: "true"
        } : {}
      } : {};
      return AC({
        kind: "recovered",
        code: oX(kk),
        site: le,
        fatal: !1,
        message: Sk,
        details: {
          ...Tk,
          step: ek,
          outcome: Ck,
          tries: String(Xk),
          ...wk
        },
        countContext: "noContext" === kk.step ? bC(kk.facts, PC) : void 0
      })
    }

    function wX(kk) {
      return AC({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: De,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: kk.join(",")
        }
      })
    }

    function iX(kk) {
      return AC({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: le,
        fatal: !1,
        message: kk
      })
    }

    function GX(kk, ek) {
      if ((0, Ve.d)((0, Dk.u)())) {
        const {
          game: Ck,
          plain: Xk,
          webgl1: Sk
        } = ue(kk, ek);
        YX("gl_open_probe", `${"webgl"===kk?"first version ":""}game options ${Ck}, plain ${Xk}, first version ${Sk}`)
      }
    }

    function VX() {
      const kk = (0, Ve.j)((0, Dk.u)());
      null !== kk && YX("gl_open_back", `${kk.how}, ${kk.after}`)
    }

    function YX(kk, ek) {
      AC({
        kind: "glOpenMeasure",
        code: kk,
        site: le,
        fatal: !1,
        message: ek
      })
    }
    const dX = "reload=wasm";

    function uX(kk, ek, Ck) {
      return AC({
        kind: "unsupported",
        code: ek,
        site: le,
        fatal: !1,
        message: [dX, Ck].join("; "),
        details: {
          cause: kk,
          status: ek,
          fallback: "wasmReload"
        }
      })
    }

    function KX() {
      const {
        code: kk,
        message: ek
      } = Pe.b;
      return AC({
        kind: "unstreamedLoad",
        code: kk,
        site: le,
        fatal: !1,
        message: ek
      })
    }
    class QX extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function JX(kk) {
      return kk instanceof Nk.j ? 0 === kk.code ? "JOIN-matchmake" : `JOIN-${kk.code}` : kk instanceof Nk.d ? 0 === kk.code ? `JOIN-${kk.stage}` : `JOIN-${kk.stage}-${kk.code}` : kk instanceof Wk.c ? "JOIN-gameCode" : kk instanceof QX ? "JOIN-turnstilePage" : kk instanceof Nk.t ? "JOIN-trafficCheck" : kk instanceof zk.e ? "JOIN-timeout" : "JOIN-network"
    }

    function PX(kk, ek) {
      const Ck = (0, Ae.h)(kk),
        Xk = {
          wasmBuild: ek.wasm,
          clientVersion: ek.client
        },
        Sk = kk instanceof QX ? {
          text: (0, Je.r)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Tk = (0, Bk.g)(kk),
        wk = "expected" !== Tk;
      return AC({
        kind: "join",
        code: JX(kk),
        site: pe,
        fatal: !0,
        message: Ck,
        details: Xk,
        error: kk,
        screen: Sk,
        toTransport: wk,
        instance: Tk
      })
    }

    function xX(kk, ek, Ck) {
      var Xk;
      const Sk = (0, Bk.g)(kk),
        Tk = {
          cause: (kk instanceof Nk.d || kk instanceof Nk.j) && null !== (Xk = kk.serverText) && void 0 !== Xk ? Xk : "",
          sinceJoinStart: (0, Lk.d)(Ck.sinceJoinStartMs),
          game: Ck.game,
          ...(0, Lk.j)(),
          wasmBuild: ek.wasm,
          clientVersion: ek.client
        };
      return AC({
        kind: "pageJoin",
        code: JX(kk),
        site: pe,
        fatal: !1,
        message: (0, Ae.h)(kk),
        details: Tk,
        error: kk,
        toTransport: "unrecognised" === Sk,
        instance: Sk
      })
    }
    const cX = {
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

    function AX(kk, ek) {
      let {
        unused: Ck,
        answered: Xk,
        vy: Sk
      } = kk;
      const {
        code: Tk,
        message: wk
      } = cX[Ck], ik = {
        unused: Ck,
        answered: String(Xk),
        vy: String(Sk),
        wasmBuild: ek.wasm,
        clientVersion: ek.client
      };
      return AC({
        kind: "seat",
        code: Tk,
        site: pe,
        fatal: !1,
        message: wk,
        details: ik
      })
    }

    function yX(kk, ek, Ck) {
      var Xk;
      let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Xk = kk.name) && void 0 !== Xk ? Xk : String(kk.code);
      const Tk = {
          closeCode: String(kk.code),
          recognised: String(null !== kk.name),
          closeReason: Ck.closeReason,
          sinceJoined: (0, Lk.d)(Ck.sinceJoinedMs),
          game: Ck.game,
          ...(0, Lk.j)(),
          wasmBuild: ek.wasm,
          clientVersion: ek.client
        },
        wk = null === kk.name && !(0, Lk.g)(kk.code);
      return AC({
        kind: "disconnect",
        code: Sk,
        site: ne,
        fatal: !1,
        message: "Left room",
        details: Tk,
        toTransport: wk
      })
    }

    function UX(kk, ek) {
      const Ck = {
        ...(0, qk.y)(kk),
        wasmBuild: ek.wasm,
        clientVersion: ek.client
      };
      return AC({
        kind: "disconnect",
        code: `reconnect-${(0,qk.u)(kk)}`,
        site: pe,
        fatal: !1,
        message: "Reconnect failed",
        details: Ck
      })
    }

    function RX(kk) {
      return kk.error instanceof ee.e ? `MODEL-${kk.error.status}` : kk.error instanceof Ce.k ? "MODEL-ring" : "MODEL-network"
    }

    function lX(kk, ek) {
      const Ck = RX(kk),
        Xk = `model file ${kk.file} ${kk.startup?"(startup) ":""}could not load`,
        Sk = {
          file: String(kk.file),
          url: kk.url,
          wasmBuild: ek.wasm,
          clientVersion: ek.client
        };
      return AC({
        kind: kk.startup ? "model" : "modelLate",
        code: Ck,
        site: fe,
        fatal: kk.startup,
        message: Xk,
        details: Sk,
        error: kk.error
      })
    }

    function pX(kk, ek) {
      const Ck = {
        wasmBuild: ek.wasm,
        clientVersion: ek.client
      };
      return AC({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Ze,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Ck,
        error: kk
      })
    }

    function nX(kk, ek, Ck) {
      const Xk = {
        delayMs: String(ek),
        wasmBuild: Ck.wasm,
        clientVersion: Ck.client
      };
      kk instanceof ee.e && (Xk.status = String(kk.status));
      return AC({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Ze,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Xk,
        error: kk
      })
    }

    function fX(kk, ek) {
      const Ck = {
        wasmBuild: ek.wasm,
        clientVersion: ek.client
      };
      return AC({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Ek.E,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Ck,
        error: kk
      })
    }

    function ZX(kk, ek) {
      const Ck = {
        wasmBuild: ek.wasm,
        clientVersion: ek.client
      };
      return AC({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: je,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Ck,
        error: kk
      })
    }

    function aX(kk, ek, Ck, Xk) {
      const Sk = {
        wasmBuild: Xk.wasm,
        clientVersion: Xk.client
      };
      return AC({
        kind: "texturePackKeptOut",
        code: (0, uk.e)("wasm", kk, ek),
        site: Le,
        fatal: !1,
        message: ek.detail,
        details: Sk,
        error: Ck
      })
    }

    function qX(kk, ek) {
      const {
        frames: Ck,
        acks: Xk,
        mask: Sk,
        outcome: Tk
      } = kk, wk = {
        frames: String(Ck),
        acks: String(Xk),
        mask: String(Sk),
        outcome: null !== Tk && void 0 !== Tk ? Tk : "resynced",
        wasmBuild: ek.wasm,
        clientVersion: ek.client
      };
      return AC({
        kind: "recovered",
        code: "rejoined" === Tk ? "CORE-eventOverflowRejoin" : "failed" === Tk ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: re,
        fatal: !1,
        message: `the event buffer refused records in ${Ck} frames`,
        details: wk
      })
    }

    function bX(kk, ek, Ck) {
      return AC({
        kind: "recovered",
        code: "CORE-workerLost",
        site: kk,
        fatal: !1,
        message: `a ${kk} worker was lost`,
        details: {
          reason: ek,
          wasmBuild: Ck.wasm,
          clientVersion: Ck.client
        }
      })
    }

    function rX(kk, ek, Ck, Xk) {
      const Sk = {
          reason: kk,
          pageBuild: Xk.build,
          pageAgeMin: String(Math.floor(Xk.ageMs / 6e4)),
          wasmBuild: Ck.wasm,
          clientVersion: Ck.client
        },
        Tk = ek ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return AC({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Ek.E,
        fatal: !1,
        message: Tk,
        details: Sk
      })
    }
    const MX = ["first", "second", "third", "fourth"];

    function jX(kk, ek, Ck, Xk) {
      var Sk;
      const Tk = (0, xe.k)(kk.kind, kk.refusedBytes),
        wk = {
          ...NC(kk),
          wasmMemoryMiB: String(Math.floor(kk.memoryBytes / 2 ** 20)),
          errorCount: String(ek)
        },
        ik = {
          ...wk,
          wasmBuild: Xk.wasm,
          clientVersion: Xk.client
        },
        Gk = null !== (Sk = MX[ek - 1]) && void 0 !== Sk ? Sk : "later";
      return AC({
        kind: "recovered",
        code: "CORE-worldgenWorkerTrapped",
        site: Ek.E,
        fatal: !1,
        message: `${Tk}; a world-gen worker trapped, the page's ${Gk}: ${Ck?"restarted":"chunks come whole"}`,
        details: ik,
        instance: String(ek),
        countContext: wk
      })
    }

    function LX(kk, ek, Ck) {
      const Xk = {
        wasmBuild: Ck.wasm,
        clientVersion: Ck.client
      };
      return AC({
        kind: "recovered",
        code: kk,
        site: Ek.o,
        fatal: !1,
        message: ek,
        details: Xk
      })
    }

    function zX(kk, ek) {
      const Ck = {
        lastReason: kk,
        wasmBuild: ek.wasm,
        clientVersion: ek.client
      };
      return AC({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Ek.E,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Ck
      })
    }

    function hX(kk, ek, Ck) {
      return AC({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Ek.n,
        fatal: !1,
        message: `${(0,Fk.s)(kk)}: the session shed load`,
        details: {
          cause: kk,
          ...ek,
          wasmBuild: Ck.wasm,
          clientVersion: Ck.client
        }
      })
    }

    function DX(kk, ek, Ck, Xk) {
      var Sk, Tk;
      return {
        game: kk,
        cause: ek,
        census: null === Ck ? "none" : JSON.stringify(Ck),
        gpu: null !== (Sk = null === (Tk = (0, jk.A)()) || void 0 === Tk ? void 0 : Tk.renderer) && void 0 !== Sk ? Sk : "",
        browser: (0, fk.w)(),
        wasmBuild: Xk.wasm,
        clientVersion: Xk.client
      }
    }

    function EX(kk, ek, Ck, Xk, Sk) {
      const Tk = (0, fk.y)(),
        wk = IC(function(kk) {
          const {
            connection: ek,
            sinceServerMessageMs: Ck,
            chunks: Xk,
            worldgen: Sk,
            worldgenWaiting: Tk
          } = kk, {
            pingSentId: wk,
            pingIdAtJoin: ik,
            wsBufferedBytes: Gk,
            netOutDropped: Vk,
            bytesReceived: Yk,
            sinceJoinMs: dk
          } = kk, uk = null !== kk.pingAnswered && kk.pingAnswered.id > ik ? kk.pingAnswered : null, Kk = [ek, we(Ck, Se), we(null === Xk || void 0 === Xk ? void 0 : Xk.received), we(null === Xk || void 0 === Xk ? void 0 : Xk.ik), we(null === Xk || void 0 === Xk ? void 0 : Xk.stored), Sk, we(Tk), we(null === Xk || void 0 === Xk ? void 0 : Xk.generated)], Qk = [we(wk - ik), we(null === uk ? null : uk.id - ik), we(null === uk || void 0 === uk ? void 0 : uk.roundTripMs, Se), we(Gk, oe), we(Vk), we(Yk, Te), we(dk, Se), we(null === Xk || void 0 === Xk ? void 0 : Xk.requestsWaiting), we(0 === (null === Xk || void 0 === Xk ? void 0 : Xk.requestsWaiting) ? null : null === Xk || void 0 === Xk ? void 0 : Xk.oldestRequestMs, Se)];
          return {
            loadState: Kk.join(":"),
            loadLink: Qk.join(":")
          }
        }(Xk)),
        ik = {
          ...DX(kk, ek, Ck, Sk),
          renderWarned: String(Tk),
          ...wk
        },
        Gk = `first view drew no whole terrain in ${ie.h/1e3} s, ${ek}${Tk?", render warned":""}`;
      return AC({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: ze,
        fatal: !1,
        message: Gk,
        details: ik,
        countContext: wk
      })
    }

    function sX(kk, ek, Ck, Xk, Sk) {
      const Tk = {
          ...DX(kk, Ck.cause, Xk, Sk),
          waitedMs: String(Math.round(ek.waitedMs)),
          visibleMs: String(Math.round(ek.visibleMs)),
          drawnMs: String(Math.round(ek.drawnMs)),
          frames: String(ek.frames),
          renderPending: String(Ck.renderPending),
          viewWait: null === Ck.wait ? "none" : Ck.wait.slice(0, 6).join(",")
        },
        wk = (0, sk.l)(ek, Ck);
      return AC({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: ze,
        fatal: !1,
        message: wk,
        details: Tk
      })
    }

    function IX(kk, ek, Ck, Xk) {
      var Sk, Tk;
      const wk = {
          game: kk,
          step: ek.step,
          end: ek.end,
          matchmaking: String(Ck.matchmaking),
          pack: String(Ck.pack),
          videoAd: Ck.videoAd,
          stepVisibleMs: String(Math.round(ek.stepVisibleMs)),
          visibleMs: String(Math.round(ek.visibleMs)),
          stepWaitedMs: String(Math.round(ek.stepWaitedMs)),
          waitedMs: String(Math.round(ek.waitedMs)),
          hides: String(ek.hides),
          seenMs: String(Math.round(ek.seenMs)),
          rafs: String(ek.rafs),
          timers: String(ek.timers),
          timerGapMs: String(Math.round(ek.timerGapMs)),
          gpu: null !== (Sk = null === (Tk = (0, jk.A)()) || void 0 === Tk ? void 0 : Tk.renderer) && void 0 !== Sk ? Sk : "",
          browser: (0, fk.w)(),
          wasmBuild: Xk.wasm,
          clientVersion: Xk.client
        },
        ik = (0, Ik.h)(ek, Ck);
      return AC({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: ze,
        fatal: !1,
        message: ik,
        details: wk
      })
    }

    function tX(kk, ek, Ck, Xk, Sk) {
      const Tk = function() {
          var kk;
          return null !== (kk = (0, Vk.D)()) && void 0 !== kk ? kk : "unknown"
        }(),
        wk = function(kk, ek, Ck, Xk, Sk) {
          const Tk = null === ek ? "untimed" : `${Math.round(ek)} ms`;
          return `frames stalled, ${Ck}, gpu ${(0,Zk.e)(Sk)}, blocking ${Tk}, drawn ${Math.round(kk)} ms apart, timers ${Xk.timers}, timer gap ${Math.round(Xk.longestGapMs)} ms`
        }(kk, ek, Ck, Xk, Tk),
        ik = {
          gpuModel: Tk,
          wasmBuild: Sk.wasm,
          clientVersion: Sk.client
        };
      return AC({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: he,
        fatal: !1,
        message: wk,
        details: ik
      })
    }
    const WX = "pixel_n_change";

    function HX(kk, ek, Ck, Xk) {
      const Sk = "CORE-pixelNChange";
      (0, ik.logClientMeasurement)(WX, Xk, {
        ...Ck,
        code: Sk,
        message: ek
      });
      const Tk = {
        ...Ck,
        ...Object.fromEntries(Object.entries(Xk).map((kk => {
          let [ek, Ck] = kk;
          return [ek, String(Ck)]
        })))
      };
      return AC({
        kind: "pixelNChange",
        code: Sk,
        site: se,
        fatal: !1,
        message: ek,
        details: Tk,
        instance: kk,
        toTransport: !1
      })
    }

    function vX(kk, ek) {
      const Ck = `the quality steps threw at ${kk}: ${(0,Ae.h)(ek)}`;
      return AC({
        kind: "recovered",
        code: "CORE-qualityStepsThrew",
        site: se,
        fatal: !1,
        message: Ck,
        details: {
          at: kk
        },
        error: ek
      })
    }

    function mX(kk, ek, Ck) {
      return AC({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: kk,
        fatal: !1,
        message: `a ${kk} worker did not start`,
        details: {
          waitedMs: String(Math.round(ek)),
          wasmBuild: Ck.wasm,
          clientVersion: Ck.client
        }
      })
    }

    function OX(kk, ek, Ck) {
      return AC({
        kind: "recovered",
        code: "CORE-replayFault",
        site: kk,
        fatal: !1,
        message: `the replay's ${kk} failed`,
        details: {
          wasmBuild: Ck.wasm,
          clientVersion: Ck.client
        },
        error: ek
      })
    }

    function gX(kk, ek) {
      const Ck = {
          wasmBuild: ek.wasm,
          clientVersion: ek.client
        },
        Xk = kk instanceof Error ? kk.message : String(kk);
      return AC({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Ee,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Ck,
        instance: Xk,
        error: kk
      })
    }
    const NX = {
      lost: "render device was lost",
      frames_refused: "render device refused a call",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function BX(kk) {
      if (0 === kk) return "none";
      const ek = [60, 600, 3600].find((ek => kk < ek));
      return void 0 === ek ? "ge3600" : `lt${ek}`
    }

    function FX(kk, ek) {
      return null === kk ? "unbound" : (0, bk.h)(ek - kk)
    }
    const kS = ["first", "second", "third"];

    function eS(kk, ek) {
      var Ck;
      let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now(),
        Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      return [arguments.length > 4 && void 0 !== arguments[4] && arguments[4] ? "light" : "", Sk > 0 ? `hidden restore ${null!==(Ck=kS[Sk-1])&&void 0!==Ck?Ck:(0,Zk.e)(String(Sk))}` : "", 0 !== (kk & nk.ib.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (kk & nk.ib.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Zk.e)(BX(kk&nk.ib.FRAMES))}`, `up ${(0,Zk.e)(FX(ek,Xk))}`].filter(Boolean).join(", ") + (0, tk.e)() + (0, tk.p)()
    }
    const CS = ", hidden restore fell back: ",
      XS = ", reloading on webgpu after a hidden gpu process kill";

    function SS(kk, ek, Ck) {
      const Xk = "lost" === ek && void 0 !== Ck ? ` (${Ck})` : "";
      return `the ${kk} ${NX[ek]}${Xk}`
    }
    const oS = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function TS(kk, ek, Ck, Xk) {
      var Sk;
      let {
        restoreLost: Tk = !1,
        adapterRemembered: wk = !1,
        hiddenKillRetry: ik = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Gk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Vk = null === Ck || void 0 === Ck ? void 0 : Ck.message,
        Yk = "pipeline_failed" === ek ? ek : Ck instanceof hk.e ? "timeout" : (0, bk.o)("frames_refused" === ek, "string" === typeof Vk ? Vk : "", "destroyed" === GS(Ck)),
        dk = null === Xk.boundAtMs ? "unbound" : `up${(0,bk.f)(Gk-Xk.boundAtMs)}`,
        uk = null === Xk.adapter ? "no adapter" : (0, bk.l)(Xk.adapter),
        Kk = `${!0===Xk.indirectHangs?" ih":""}${!0===Xk.restoresSkipped?" nr":""}${Tk?" rl":""}${wk?" ar":""}${ik?" hk":""}`,
        Qk = `${Yk} ${(0,hk.f)()?"hidden":"visible"} ${dk}${Kk} ${uk}${(0,tk.e)()}${(0,tk.p)()}`;
      if ("webgpu" !== kk || "lost" !== ek && "frames_refused" !== ek) return {
        detail: Qk,
        count: void 0
      };
      return {
        detail: Qk,
        count: {
          errorKind: "render_lost",
          error: new Error(Qk),
          code: (0, bk.v)(Yk, null !== (Sk = Xk.boundAtMs) && void 0 !== Sk ? Sk : Gk, Gk).code,
          fields: {
            renderBackend: ye.e.webgpu
          }
        }
      }
    }

    function wS(kk, ek, Ck) {
      const {
        count: Xk
      } = TS("webgpu", kk, ek, Ck);
      void 0 !== Xk && RC(Xk)
    }
    const iS = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function GS(kk) {
      var ek;
      return null !== (ek = kk instanceof Error ? kk.reason : void 0) && void 0 !== ek ? ek : ""
    }

    function VS(kk, ek, Xk) {
      var Sk, Tk, wk, ik, Gk;
      let {
        from: Yk,
        cause: dk = "lost",
        restoreLost: uk = !1,
        adapterRemembered: Kk = !1,
        error: Qk,
        context: Jk = oS,
        session: Pk = iS,
        hiddenRestores: xk = 0,
        hiddenKillRetry: ck = !1,
        hiddenRestoreFallback: Ak = null
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Uk,
        count: Rk
      } = TS(kk, dk, Qk, Jk, {
        restoreLost: uk,
        adapterRemembered: Kk,
        hiddenKillRetry: ck
      }, yk), lk = {
        reloadFrom: null !== Yk && void 0 !== Yk ? Yk : "",
        losses: String(ek),
        cause: dk,
        detail: Uk,
        vendor: null !== (Sk = null === (Tk = Jk.adapter) || void 0 === Tk ? void 0 : Tk.vendor) && void 0 !== Sk ? Sk : "",
        architecture: null !== (wk = null === (ik = Jk.adapter) || void 0 === ik ? void 0 : ik.architecture) && void 0 !== wk ? wk : "",
        indirectHangs: String(Jk.indirectHangs),
        restoresSkipped: String(Jk.restoresSkipped),
        restoreLost: String(uk),
        adapterRemembered: String(Kk),
        lossReason: GS(Qk),
        hiddenRestores: String(xk),
        hiddenKillRetry: String(ck),
        hiddenRestoreFallback: null !== Ak && void 0 !== Ak ? Ak : "",
        samples: String(Pk.samples),
        sunShadows: String(Pk.sunShadows),
        renderDistance: String(Pk.renderDistance),
        gpuFamily: null !== (Gk = (0, Vk.h)()) && void 0 !== Gk ? Gk : "",
        browser: (0, fk.w)(),
        siteUsed: rk.siteUsed,
        wasmBuild: Xk.wasm,
        clientVersion: Xk.client
      }, pk = "webgpu" !== kk && void 0 !== Yk ? function(kk, ek, Ck, Xk) {
        return `: ${kk}, ${ek?"restore lost":"not restored"}, up ${(0,Zk.e)(FX(Ck,Xk))}`
      }(Yk, uk, Jk.boundAtMs, yk) : "", nk = ck ? XS : "", ak = null === Ak ? "" : `${CS}${Ak.replaceAll("_"," ")}`, qk = `${SS(kk,dk)}${pk}${ak}${nk}${(0,tk.e)()}${(0,tk.p)()}`, Mk = AC({
        kind: "recovered",
        code: "CORE-renderLost",
        site: qe,
        fatal: !1,
        message: qk,
        details: lk,
        error: Qk,
        countAs: Rk
      });
      return MC("ga", (async () => {
        const {
          logError: ek
        } = await Promise.resolve().then((() => Ck(6394))), Xk = `${bk.c["webgpu"===kk?"WebGPU":"WebGL2"]}\n Error: ${Uk}`;
        ek("warning", Xk), ek("error", Xk)
      })), Mk
    }

    function YS(kk, ek) {
      var Ck, Xk;
      const Sk = null === kk.name ? "TEXTURE-sources" : null === kk.url ? "TEXTURE-nourl" : kk.error instanceof Ge.d ? `TEXTURE-${kk.error.status}` : "TEXTURE-network",
        Tk = null === kk.name ? "terrain textures could not load" : `terrain texture ${kk.name} could not load`,
        wk = {
          texture: null !== (Ck = kk.name) && void 0 !== Ck ? Ck : "",
          url: null !== (Xk = kk.url) && void 0 !== Xk ? Xk : "",
          wasmBuild: ek.wasm,
          clientVersion: ek.client
        };
      return AC({
        kind: "terrainTexture",
        code: Sk,
        site: Ek.D,
        fatal: !1,
        message: Tk,
        details: wk,
        error: kk.error
      })
    }
    const dS = {
      previewAnimations: {
        site: be,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: Me,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function uS(kk, ek, Ck, Xk) {
      const {
        site: Sk,
        prefix: Tk,
        name: wk
      } = dS[kk], {
        stage: ik,
        error: Gk
      } = Ck;
      return AC({
        kind: kk,
        code: "decode" === ik ? null === Gk ? `${Tk}-decode` : `${Tk}-trap` : Gk instanceof ee.e ? `${Tk}-${Gk.status}` : `${Tk}-network`,
        site: Sk,
        fatal: !1,
        message: "decode" === ik ? `${wk} did not decode` : `${wk} could not load`,
        details: {
          url: ek,
          wasmBuild: Xk.wasm,
          clientVersion: Xk.client
        },
        error: Gk
      })
    }
    const KS = "staleBuild";

    function QS(kk, ek, Ck) {
      const Xk = {
          failedSite: kk.site,
          url: kk.url,
          from: kk.from,
          sameBuild: String(kk.from === ek),
          reloadMs: String(Math.max(0, Date.now() - kk.at)),
          wasmBuild: Ck.wasm,
          clientVersion: Ck.client
        },
        Sk = `reloaded into a newer build after ${kk.site} failed to load: ${kk.error}`;
      return AC({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: KS,
        fatal: !1,
        message: Sk,
        details: Xk
      })
    }
  },
  42661: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Tk,
      k: () => wk
    });
    var Xk = Ck(42255);
    const Sk = {
      horizontal: 2,
      vertical: 2
    };

    function Tk(kk) {
      return kk()
    }

    function wk(kk, ek) {
      return null === ek ? kk : {
        horizontal: Math.min(kk.horizontal, ek.horizontal),
        vertical: Math.min(kk.vertical, ek.vertical)
      }
    }
    class ik {
      constructor(kk, ek, Ck, Xk) {
        let Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = kk, this.signals = ek, this.clock = Ck, this.onCeiling = Xk, this.log = Tk, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = kk => this.pacing() || this.held ? new Promise(((ek, Ck) => {
          this.queue.push((() => {
            let Xk;
            try {
              Xk = kk()
            } catch (Sk) {
              Xk = Promise.reject(Sk)
            }
            return Xk.then(ek, Ck)
          })), this.pump()
        })) : kk(), this.ceiling = kk ? {
          ...Sk
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const kk = this.reachableTarget();
        this.setCeiling(null !== kk && Gk(Sk, kk) ? null : {
          ...Sk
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
        return ek => kk !== this.generation ? new Promise((() => {})) : this.pace(ek)
      }
      check() {
        if (null === this.joinedAt) return;
        const kk = this.clock.now(),
          ek = kk - this.joinedAt,
          Ck = ek >= 36e4,
          Xk = Ck ? !this.gcHigh() : this.calm();
        ek >= 3e4 && this.signals.markBaseline(), kk - this.lastLogAt >= 3e4 && (this.lastLogAt = kk, this.logState(ek)), !this.loadsReleased && ek >= 18e4 && Xk && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(ek/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Sk
        } = this, Tk = this.reachableTarget(), wk = this.signals.sheds() > this.shedsAtJoin;
        if (wk && null !== Sk && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(ek/1e3)} s after the join`)), null !== Sk && null !== Tk && !wk && Xk && ek >= 9e4 && kk - this.lastStepAt >= 3e4) {
          var ik;
          const Xk = function(kk, ek) {
            return kk.horizontal < ek.horizontal ? {
              horizontal: kk.horizontal + 1,
              vertical: kk.vertical
            } : kk.vertical < ek.vertical ? {
              horizontal: kk.horizontal,
              vertical: kk.vertical + 1
            } : null
          }(Sk, Tk);
          null === Xk ? (this.lastStepAt = kk, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(ek/1e3)} s after the join`)) : (Ck || (null !== (ik = this.signals.headroomBytes()) && void 0 !== ik ? ik : 1) > 0) && (this.lastStepAt = kk, this.rings++, this.setCeiling(Gk(Xk, Tk) ? null : Xk), this.log(`ring ${this.rings} up: render distance [${Xk.horizontal}, ${Xk.vertical}] of [${Tk.horizontal}, ${Tk.vertical}], ${Math.round(ek/1e3)} s after the join${Ck?" (backstop)":""}`))
        }
        var Vk;
        if (this.loadsReleased && (null === this.ceiling || wk)) return this.log(`done ${Math.round(ek/1e3)} s after the join: rings ${this.rings}`), null === (Vk = this.stopCheck) || void 0 === Vk || Vk.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var kk;
        null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(kk) {
        const ek = this.signals.gc(),
          Ck = this.signals.headroomBytes(),
          Sk = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(kk/1e3)} s: rings ${this.rings}, ceiling ${Sk}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===ek?"-":ek.full30s}${!0===(null===ek||void 0===ek?void 0:ek.high)?" high":""}, headroom ` + (null === Ck ? "-" : `${Math.round(Ck/Xk.g)} MiB`))
      }
      snapshot() {
        var kk, ek;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (kk = null === (ek = this.ceiling) || void 0 === ek ? void 0 : ek.horizontal) && void 0 !== kk ? kk : -1,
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
        var kk, ek, Ck;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = null, null !== this.ceiling && (ek = this.ceiling, Ck = Sk, ek.horizontal === Ck.horizontal && ek.vertical === Ck.vertical) || this.setCeiling({
          ...Sk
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
          generation: ek
        } = this;
        let Ck = !1,
          Xk = null;
        const Sk = () => {
          var kk;
          Ck || (Ck = !0, null === (kk = Xk) || void 0 === kk || kk(), ek === this.generation && (this.running--, this.pump()))
        };
        Xk = this.clock.after(1e4, Sk), kk().finally(Sk)
      }
    }

    function Gk(kk, ek) {
      return ek.horizontal <= kk.horizontal && ek.vertical <= kk.vertical
    }
  },
  42588: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => Sk,
      k: () => wk,
      m: () => Gk
    });
    var Xk = Ck(8612);
    const Sk = 3e4,
      Tk = 900;

    function wk(kk, ek) {
      const Ck = null === kk ? 0 : ek - kk;
      return Ck <= Tk ? Ck : 0
    }
    class ik {
      constructor(kk) {
        this.report = kk, this.waitedMs = 0, this.lastMs = null
      }
      frame(kk, ek) {
        return !!ek || (this.waitedMs += wk(this.lastMs, kk), this.lastMs = kk, !(this.waitedMs < Sk) && (this.report(), !0))
      }
    }

    function Gk(kk, ek) {
      return 0 === (kk & Xk.Eb.ChunkRequested) ? "no_chunk_request" : 0 === (kk & Xk.Eb.ChunkStored) ? "chunk_not_stored" : 0 === (kk & Xk.Eb.MeshLanded) ? "not_meshed" : null === ek ? "no_frame_drawn" : 0 === ek.terrainParts ? "no_terrain_parts" : ek.terrainCompiling > 0 ? "terrain_compiling" : ek.terrainOpaque + ek.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42585: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      f: () => wk,
      j: () => dk,
      l: () => Yk,
      n: () => Vk
    });
    var Xk = Ck(891),
      Sk = Ck(42588);
    const Tk = ["view", "startup", "skipped"];

    function wk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
      return 0 === kk.clientWidth || 0 === kk.clientHeight || 0 === ek.width || 0 === ek.height
    }

    function ik(kk) {
      if (null === kk) return "none";
      const [ek, Ck, Xk, Sk] = kk, Tk = [
        ["link", ek],
        ["terrain", Ck],
        ["held", Xk],
        ["other", Sk]
      ];
      let wk = "none",
        ik = 0;
      for (const [Gk, Vk] of Tk) Vk > ik && (wk = Gk, ik = Vk);
      return wk
    }
    class Gk {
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
      playerChunk(kk, ek) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = kk, ek || this.pageShown(kk))
      }
      pageShown(kk) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = kk, this.gap.restart(kk))
      }
      animationFrame(kk, ek, Ck) {
        !this.open || null === this.visibleFromMs || kk <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === ek ? this.gap.paced() : "skipped" === ek ? this.undrawn.skipped++ : "none" === ek && this.undrawn[Ck ? "startup" : "view"]++)
      }
      frame(kk) {
        this.open && (this.drawnMs += (0, Sk.k)(this.lastFrameMs, kk), this.lastFrameMs = kk, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(kk, ek) {
        if (null === this.chunkAtMs || this.over) return null;
        if (this.over = !0, "ad" === kk) return this.gap.stop(), null;
        const Ck = null === this.visibleFromMs ? null : this.gap.words(!1, ek);
        return this.gap.stop(), {
          end: kk,
          waitedMs: Math.max(ek - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(ek - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Ck
        }
      }
    }

    function Vk(kk) {
      return kk < 5e3 ? "brief" : kk < 15e3 ? "short" : kk < 6e4 ? "long" : "very_long"
    }

    function Yk(kk, ek) {
      var Ck, Xk;
      const Sk = [...null === kk.page ? [] : kk.page.split(" "), ...Tk.filter((ek => kk.undrawn[ek] > 0)).map((kk => `undrawn:${kk}`)), ...ek.canvasEmpty ? ["canvas:empty"] : []];
      return dk([
        ["", `first view unshown, ${ek.cause}, ended ${kk.end}`],
        [", ", 0 === kk.visibleMs ? "visible none" : `visible ${Vk(kk.visibleMs)}`],
        [", ", 0 === kk.frames ? "no frames" : `drew ${Vk(kk.drawnMs)}`], ...Sk.map(((kk, ek) => [0 === ek ? ", " : " ", kk])), [", ", `waited ${Vk(kk.waitedMs)}`],
        [", ", ek.bound ? "bound" : "unbound"], ...ek.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", ek.startupLoaded ? "startup in" : "startup out"],
        [", ", ek.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${ik(ek.wait)}${(null!==(Ck=null===(Xk=ek.wait)||void 0===Xk?void 0:Xk[4])&&void 0!==Ck?Ck:0)>0?" gapped":""}`]
      ])
    }

    function dk(kk) {
      let ek = "";
      for (const [Ck, Sk] of kk) {
        const kk = ek + Ck + Sk;
        if (kk.length > Xk.Cb) break;
        ek = kk
      }
      return ek
    }
  },
  42691: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      f: () => dk,
      j: () => uk
    });
    var Xk = Ck(2607),
      Sk = Ck(1653);
    const Tk = "glOpenFailure",
      wk = "glOpenFailedVisit",
      ik = 6048e5,
      Gk = " reloading",
      Vk = [
        [12e4, "within two minutes"],
        [6e5, "within ten minutes"],
        [36e5, "within an hour"],
        [864e5, "within a day"]
      ];

    function Yk(kk) {
      const ek = null !== kk && (0, Sk.o)((0, Sk.z)(), wk) !== kk;
      try {
        var Ck, Xk;
        if (null !== kk) null === (Xk = (0, Sk.z)()) || void 0 === Xk || Xk.setItem(wk, kk);
        null === (Ck = (0, Sk.k)()) || void 0 === Ck || Ck.setItem(Tk, String(Date.now()))
      } catch {}
      return ek
    }

    function dk() {
      const kk = (0, Sk.o)((0, Sk.k)(), Tk);
      try {
        var ek;
        if (null !== kk) null === (ek = (0, Sk.k)()) || void 0 === ek || ek.setItem(Tk, `${kk}${Gk}`)
      } catch {}
    }

    function uk(kk) {
      var ek;
      const Ck = (0, Sk.o)((0, Sk.k)(), Tk);
      if (null === Ck) return null;
      try {
        var Yk;
        null === (Yk = (0, Sk.k)()) || void 0 === Yk || Yk.removeItem(Tk)
      } catch {}
      const dk = Date.now() - parseInt(Ck, 10);
      if (!(dk >= 0 && dk < ik)) return null;
      const uk = null !== kk && (0, Sk.o)((0, Sk.z)(), wk) === kk,
        Kk = Vk.find((kk => {
          let [ek] = kk;
          return dk < ek
        }));
      return {
        how: Xk.q && Ck.endsWith(Gk) ? "after the reload" : uk ? "same visit" : "new visit",
        after: null !== (ek = null === Kk || void 0 === Kk ? void 0 : Kk[1]) && void 0 !== ek ? ek : "within a week"
      }
    }
  },
  42450: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk,
      f: () => wk,
      i: () => Sk,
      m: () => Tk
    });
    const Xk = 1e4;

    function Sk(kk) {
      return kk instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(kk.message)
    }

    function Tk(kk) {
      return kk instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(kk.message)
    }
    class wk {
      constructor(kk) {
        var ek, Ck;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = kk => {
          var ek;
          kk.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (ek = this.wake) || void 0 === ek || ek.call(this)
        }, this.onRestored = () => {
          var kk;
          this.restoredSeen = !0, null === (kk = this.wake) || void 0 === kk || kk.call(this)
        };
        const Xk = kk;
        this.target = "function" === typeof(null === Xk || void 0 === Xk ? void 0 : Xk.addEventListener) && "function" === typeof Xk.removeEventListener ? Xk : null, null === (ek = this.target) || void 0 === ek || ek.addEventListener("webglcontextlost", this.onLost), null === (Ck = this.target) || void 0 === Ck || Ck.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const kk = Date.now();
        return new Promise((ek => {
          let Ck = null;
          const Sk = kk => {
              this.wake = null, null !== Ck && clearTimeout(Ck), ek(kk)
            },
            Tk = () => {
              if (this.restoredSeen) return void Sk("restored");
              null !== Ck && clearTimeout(Ck);
              const ek = Date.now() - kk,
                wk = this.lossSeen ? Xk : 1e3;
              ek >= wk ? Sk(this.lossSeen ? "not_restored" : "no_loss_event") : Ck = setTimeout(Tk, wk - ek)
            };
          this.wake = Tk, Tk()
        }))
      }
      stop() {
        var kk, ek;
        this.wake = null, null === (kk = this.target) || void 0 === kk || kk.removeEventListener("webglcontextlost", this.onLost), null === (ek = this.target) || void 0 === ek || ek.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  42700: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk
    });
    var Xk = Ck(116),
      Sk = Ck(7475),
      Tk = Ck(814);

    function wk() {
      var kk;
      if ((0, Xk.isMobileApp)()) return "app";
      if ("desktopMicrosoftStore" === Tk.siteUsed || (0, Tk.isDiscordClient)()) return "openBrowser";
      const ek = (0, Xk.pageOperatingSystem)();
      if ("ios" === ek) return "iphone";
      if ("chrome_os" === ek) return "chromebook";
      if (null === ek) return "otherBrowser";
      const Ck = (0, Xk.getBrowserFamily)();
      return "windows" === ek || "linux" === ek || "macos" === ek && "other" !== Ck ? "graphics" === (null === (kk = (0, Sk.n)(Ck, ek, !1)) || void 0 === kk ? void 0 : kk.settingName) ? "graphicsSetting" : "hardwareSetting" : "otherBrowser"
    }
  },
  42610: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      e: () => Yk
    });
    var Xk = Ck(8610);
    const Sk = {
        Loaded: 0,
        Decode: 1,
        Fetch: 2,
        Size: 3,
        Stalled: 4,
        HttpRefused: 5,
        HttpServer: 6,
        Qd: 7,
        NoUrl: 8,
        NoImage: 9,
        Offline: 10,
        Other: 11
      },
      Tk = new Map([
        [Sk.Decode, "decode"],
        [Sk.Fetch, "network"],
        [Sk.Size, "size"],
        [Sk.Stalled, "stalled"],
        [Sk.HttpRefused, "http_4xx"],
        [Sk.HttpServer, "http_5xx"],
        [Sk.Qd, "chunk"],
        [Sk.NoUrl, "no_url"],
        [Sk.NoImage, "no_image"],
        [Sk.Offline, "offline"]
      ]),
      wk = 128,
      ik = new Map([
        [235, "grey_armour"],
        [236, "block"],
        [237, "attachment"],
        [238, "item_particle"],
        [239, "particle"],
        [253, "cape"],
        [254, "mob"],
        [255, "armour"]
      ]),
      Gk = 254,
      Vk = 4294967295;

    function Yk(kk, ek) {
      var Ck;
      if (kk !== Xk.bb.PresentationImageFailed) return;
      if (ek >>> 0 === Vk) return {
        image: "not_named"
      };
      const Sk = ek >>> 24,
        ik = null !== (Ck = Tk.get(Sk & ~wk)) && void 0 !== Ck ? Ck : "other";
      return {
        image: `${dk(ek>>>16&255,65535&ek)}:${ik}${0===(Sk&wk)?"":":kept"}`
      }
    }

    function dk(kk, ek) {
      var Ck;
      return kk === Gk && 0 === ek ? "player_skin" : null !== (Ck = ik.get(kk)) && void 0 !== Ck ? Ck : kk < 235 ? "model" : "mob_part"
    }
  },
  42615: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      e: () => Tk,
      g: () => wk,
      i: () => Sk,
      j: () => Kk,
      l: () => Yk,
      p: () => Gk,
      q: () => uk,
      t: () => dk,
      x: () => ik
    });
    var Xk = Ck(2626);
    const Sk = new Uint8Array([12]),
      Tk = 2e3,
      wk = 257;

    function ik(kk) {
      const ek = new Uint8Array(4);
      return new DataView(ek.buffer).setUint32(0, kk, !0), ek
    }
    class Gk extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Vk extends Error {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(kk), this.stage = ek, this.code = Ck, this.serverText = Xk, this.socketOpened = Sk, this.name = "JoinError"
      }
    }
    class Yk extends Error {
      constructor(kk) {
        super(kk), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class dk extends Error {
      constructor(kk) {
        super((0, Xk.c)(kk), {
          cause: kk
        }), this.name = "TrafficCheckError"
      }
    }
    class uk extends Error {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(kk, {
          cause: Ck
        }), this.networkLost = ek, this.httpStatus = Xk, this.name = "SeatRequestError"
      }
    }
    class Kk extends Error {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(kk), this.code = ek, this.serverText = Ck, this.name = "MatchmakeError"
      }
    }
  },
  42622: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      i: () => xk,
      g: () => Jk
    });
    var Xk = Ck(1852),
      Sk = Ck(3637),
      Tk = Ck(13884),
      wk = Ck(10385),
      ik = Ck(42625);
    const Gk = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Vk = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Yk(kk, ek) {
      if (kk instanceof wk.e) return {
        at: Gk[ek],
        code: 0
      };
      const Ck = (0, Tk.h)(kk),
        Xk = "number" === typeof Ck ? Ck : 0;
      return null !== (0, ik.h)(Xk).name ? {
        at: "refused",
        code: Xk
      } : {
        at: Vk[ek],
        code: Xk
      }
    }
    var dk = Ck(42615),
      uk = Ck(42634);
    const Kk = "seat reservation expired.",
      Qk = "early_leave";

    function Jk(kk) {
      if (kk instanceof wk.e) return "expected";
      if (kk instanceof dk.q) return kk.networkLost ? "expected" : "unrecognised";
      if (kk instanceof dk.d) {
        if ("closed" === kk.stage && (0 === kk.code || (0, Sk.g)(kk.code))) return "expected";
        if ("roomError" === kk.stage && (kk.serverText === Kk || kk.serverText === Qk)) return "expected"
      }
      return kk instanceof dk.d || kk instanceof dk.j ? null === (0, ik.h)(kk.code).name ? "unrecognised" : "known" : (0, Xk.g)(kk) ? "expected" : kk instanceof dk.t || kk instanceof uk.e ? "known" : "unrecognised"
    }

    function Pk(kk) {
      return kk instanceof wk.e ? "timedOut" : "expected" !== Jk(kk) || (0, Xk.g)(kk) || kk instanceof dk.d && 1001 === kk.code ? void 0 : "failed"
    }

    function xk(kk) {
      return kk instanceof dk.d && "attach" !== kk.stage ? Yk(kk, "closed" !== kk.stage || kk.socketOpened ? "socket" : "socket_unopened") : kk instanceof dk.q ? {
        at: "seat_lost",
        code: kk.httpStatus
      } : kk instanceof dk.j || kk instanceof wk.e ? Yk(kk, kk instanceof wk.e ? kk.leg : "seat") : void 0
    }
  },
  42640: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      f: () => uk,
      j: () => dk
    });
    var Xk = Ck(34);
    const Sk = "wasmJoinWarm",
      Tk = 8,
      wk = 64;

    function ik(kk) {
      return "number" === typeof kk && Number.isInteger(kk) && kk >= 0 && kk <= 4294967295
    }

    function Gk(kk) {
      if ("object" !== typeof kk || null === kk) return !1;
      const {
        game: ek,
        codes: Ck
      } = kk;
      return "string" === typeof ek && "" !== ek && Array.isArray(Ck) && Ck.every(ik)
    }

    function Vk(kk) {
      const ek = kk.getItem(Sk);
      return Array.isArray(ek) ? ek.filter(Gk).slice(0, Tk) : []
    }

    function Yk(kk) {
      var ek;
      const Ck = Vk(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk.f),
        Sk = null === kk ? Ck[0] : Ck.find((ek => ek.game === kk));
      return Uint32Array.from(null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.codes.slice(0, wk)) && void 0 !== ek ? ek : [])
    }

    function dk() {
      var kk, ek;
      return null !== (kk = null === (ek = Vk(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xk.f)[0]) || void 0 === ek ? void 0 : ek.game) && void 0 !== kk ? kk : null
    }

    function uk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xk.f;
      const Gk = Array.from(ek).filter(ik).slice(0, wk);
      if ("" === kk || 0 === Gk.length) return;
      const Yk = Vk(Ck).filter((ek => ek.game !== kk));
      Ck.setItem(Sk, [{
        game: kk,
        codes: Gk
      }, ...Yk].slice(0, Tk))
    }
  },
  42656: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      h: () => Yk,
      j: () => Qk,
      k: () => uk
    });
    var Xk = Ck(3577),
      Sk = Ck(8610),
      Tk = Ck(42661),
      wk = Ck(42663),
      ik = Ck(42671),
      Gk = Ck(42258);
    const Vk = 395,
      Yk = 2147483648,
      dk = new Uint8Array(0);
    class uk extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Kk extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Qk {
      constructor(kk, ek, Ck) {
        var Xk, Sk, ik, Gk, Vk;
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = kk, this.onFailure = Ck, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.broken = new Set, this.od = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const dk = null !== (Xk = Yk.pace) && void 0 !== Xk ? Xk : Tk.g,
          uk = null !== (Sk = Yk.fetchFile) && void 0 !== Sk ? Sk : kk => (0, wk.j)(kk);
        this.fetchFile = kk => dk((() => uk(kk))), this.build = (kk, Ck) => dk((() => ek(kk, Ck))), this.onWritten = null !== (ik = Yk.onWritten) && void 0 !== ik ? ik : null, this.onTaken = null !== (Gk = Yk.onTaken) && void 0 !== Gk ? Gk : null, this.onPackFileFailed = null !== (Vk = Yk.onPackFileFailed) && void 0 !== Vk ? Vk : null, this.startupLeft = new Set(kk.startup);
        for (const Tk of kk.startup) this.request(Tk)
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
      get lacksModel() {
        return this.undrawn.size > 0 || this.broken.size > 0
      }
      get keptBytes() {
        return this.keptTotal
      }
      drawnUrl(kk) {
        return this.drawn.get(kk)
      }
      request(kk) {
        const ek = this.pending.get(kk);
        if (!0 === (null === ek || void 0 === ek ? void 0 : ek.ask)) return;
        const Ck = this.xd(kk, !0);
        Ck.recheck = void 0 !== ek;
        const Xk = this.drawn.get(kk);
        if (void 0 !== Xk) return Ck.held = !0, Ck.recheck = !0, void this.fetch(kk, Ck, Xk);
        this.fetchWanted(kk, Ck)
      }
      async refresh() {
        const kk = ++this.refreshes,
          ek = new Set;
        for (const Tk of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const kk of Tk) 0 === (kk & wk.i) && ek.add(kk);
        const Ck = [...ek];
        let Xk;
        try {
          Xk = await Promise.all(Ck.map((kk => this.wanted(kk))))
        } catch {
          return null
        }
        if (kk !== this.refreshes) return null;
        const Sk = {
          resent: 0,
          refetched: 0,
          delivered: Ck.filter((kk => this.drawn.has(kk))).length
        };
        return Ck.forEach(((kk, ek) => {
          const {
            url: Ck,
            inPlaceOf: Tk
          } = Xk[ek], wk = this.pending.get(kk);
          if (void 0 !== wk) {
            if (wk.held || void 0 === wk.url) return void(wk.recheck = !0);
            if (wk.url === Ck) return;
            Sk.refetched++;
            const ek = this.xd(kk, wk.ask);
            return ek.recheck = wk.recheck, void this.fetch(kk, ek, Ck, Tk)
          }
          const ik = this.written.get(kk);
          void 0 === ik ? this.drawn.get(kk) !== (null !== Ck && void 0 !== Ck ? Ck : void 0) && (Sk.resent++, this.fetch(kk, this.xd(kk, !1), Ck, Tk)) : ik.url !== (null !== Ck && void 0 !== Ck ? Ck : "") && (ik.attempt.recheck = !0)
        })), Sk
      }
      taken(kk, ek) {
        const Ck = new Set,
          Xk = new Set;
        for (const Sk of Array.from(ek)) 0 === (Sk & Yk) ? Ck.add(Sk) : Xk.add((Sk & ~Yk) >>> 0);
        for (const [Sk, Tk] of this.written) Tk.seq > kk || (this.written.delete(Sk), Ck.has(Tk.seq) ? this.refusedFile(Sk, Tk) : this.takenFile(Sk, Tk, !Tk.empty && !Xk.has(Tk.seq)))
      }
      takenFile(kk, ek, Ck) {
        const {
          attempt: Xk
        } = ek;
        if (Ck) {
          var Sk;
          this.drawn.set(kk, ek.url), this.undrawn.delete(kk), ek.failed ? this.broken.add(kk) : this.broken.delete(kk), void 0 !== Xk.inPlaceOf ? this.refusedPack.set(kk, Xk.inPlaceOf) : Xk.held || this.refusedPack.delete(kk), null === (Sk = this.onTaken) || void 0 === Sk || Sk.call(this, kk, !0);
          const Ck = this.pending.get(kk);
          if (!0 === (null === Ck || void 0 === Ck ? void 0 : Ck.held) && Ck.url !== ek.url) {
            const Ck = this.xd(kk, !0);
            Ck.held = !0, Ck.recheck = !0, this.fetch(kk, Ck, ek.url)
          }
        } else {
          var Tk;
          this.drawn.has(kk) || this.undrawn.add(kk), null === (Tk = this.onTaken) || void 0 === Tk || Tk.call(this, kk, !1)
        }
        Xk.recheck && this.resendIfChanged(kk)
      }
      refusedFile(kk, ek) {
        var Ck, Xk;
        if (null === (Ck = this.onTaken) || void 0 === Ck || Ck.call(this, kk, !1), this.refusedPack.set(kk, ek.url), this.pending.has(kk)) return void(null === (Xk = this.onPackFileFailed) || void 0 === Xk || Xk.call(this, kk, Jk(ek.url)));
        const Sk = this.xd(kk, ek.attempt.ask);
        Sk.recheck = ek.attempt.recheck, this.afterRefusal(kk, Sk, ek.url)
      }
      async afterRefusal(kk, ek, Ck) {
        var Xk;
        let Sk;
        try {
          Sk = await this.wanted(kk)
        } catch (Tk) {
          return void(this.pending.get(kk) === ek && this.giveUp(kk, ek, Ck, Tk))
        }
        this.pending.get(kk) === ek && (Sk.inPlaceOf !== Ck ? ek.ask || (null !== (Xk = Sk.url) && void 0 !== Xk ? Xk : void 0) !== this.drawn.get(kk) ? this.fetch(kk, ek, Sk.url, Sk.inPlaceOf) : this.pending.delete(kk) : this.fallBack(kk, ek, Ck, Jk(Ck)))
      }
      xd(kk, ek) {
        const Ck = {
          url: void 0,
          ask: ek,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(kk, Ck);
        for (let Xk = this.ready.length - 1; Xk >= 0; Xk--) this.ready[Xk].file === kk && this.ready.splice(Xk, 1);
        return Ck
      }
      async wanted(kk) {
        const ek = await this.files.url(kk);
        return null !== ek && this.refusedPack.get(kk) === ek ? {
          url: await this.files.shippedUrl(kk),
          inPlaceOf: ek
        } : {
          url: ek,
          inPlaceOf: void 0
        }
      }
      fetchWanted(kk, ek) {
        const Ck = this.files.url(kk);
        Ck instanceof Promise ? Ck.then((Ck => {
          this.fetchFound(kk, ek, Ck)
        }), (Ck => {
          this.pending.get(kk) === ek && this.giveUp(kk, ek, "", Ck)
        })) : this.fetchFound(kk, ek, Ck)
      }
      fetchFound(kk, ek, Ck) {
        null !== Ck && this.refusedPack.get(kk) === Ck ? Promise.resolve(this.files.shippedUrl(kk)).then((Xk => {
          this.fetch(kk, ek, Xk, Ck)
        }), (Xk => {
          this.pending.get(kk) === ek && this.giveUp(kk, ek, Ck, Xk)
        })) : this.fetch(kk, ek, Ck)
      }
      fetch(kk, ek, Ck, Xk) {
        this.pending.get(kk) === ek && (ek.url = Ck, ek.inPlaceOf = Xk, null !== Ck ? this.load(kk, ek, Ck) : this.buildFile(kk, ek, "", dk))
      }
      load(kk, ek, Ck) {
        const Xk = this.od.get(kk);
        (null === Xk || void 0 === Xk ? void 0 : Xk.url) !== Ck ? this.fetchFile(Ck).then((Xk => {
          var Sk, Tk;
          this.pending.get(kk) === ek && (this.keptTotal += Xk.byteLength - (null !== (Sk = null === (Tk = this.od.get(kk)) || void 0 === Tk ? void 0 : Tk.glb.byteLength) && void 0 !== Sk ? Sk : 0), this.od.set(kk, {
            url: Ck,
            glb: Xk
          }), this.buildFile(kk, ek, Ck, Xk))
        }), (Xk => {
          this.pending.get(kk) === ek && this.fallBack(kk, ek, Ck, Xk)
        })) : this.buildFile(kk, ek, Ck, Xk.glb)
      }
      buildFile(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Tk = Xk.byteLength > 0 && (0, wk.n)(Ck) ? (kk | wk.e) >>> 0 : kk;
        this.queueRecord(kk, ek, Ck, Xk, this.build(Tk, Xk), Sk)
      }
      queueRecord(kk, ek, Ck, Xk, Tk, wk) {
        Tk.then((Tk => {
          if (this.pending.get(kk) !== ek) return;
          if (Sk.O + (0, Sk.ff)(Tk.byteLength) > Sk.pd) return void this.ringRefused(kk, ek, Ck, new uk(`${Pk(Ck)}'s record is ${Tk.byteLength-ik.d} bytes, past the cmd ring's ${Sk.pd}`), wk);
          const Gk = {
            file: kk,
            url: Ck,
            payload: Tk,
            glb: Xk,
            attempt: ek
          };
          wk ? this.ready.unshift(Gk) : this.ready.push(Gk)
        }))
      }
      async fallBack(kk, ek, Ck, Xk) {
        var Sk;
        let Tk = null,
          wk = Xk;
        try {
          Tk = await this.files.shippedUrl(kk)
        } catch (ik) {
          wk = ik
        }
        this.pending.get(kk) === ek && (null !== Tk && Tk !== Ck ? (null === (Sk = this.onPackFileFailed) || void 0 === Sk || Sk.call(this, kk, Xk), ek.ask || this.drawn.get(kk) !== Tk ? (ek.url = Tk, ek.inPlaceOf = Ck, this.load(kk, ek, Tk)) : this.pending.delete(kk)) : this.giveUp(kk, ek, Ck, wk))
      }
      ringRefused(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, wk.n)(Ck) ? this.fallBack(kk, ek, Ck, Xk): this.giveUp(kk, ek, Ck, Xk, Sk)
      }
      giveUp(kk, ek, Ck, Sk) {
        let Tk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: kk,
          url: Pk(Ck),
          error: Sk,
          startup: this.startupLeft.has(kk)
        }), ek.ask || !this.drawn.has(kk) ? (0, Xk.P)(Sk) ? this.queueRecord(kk, ek, Ck, dk, Promise.resolve((0, ik.p)(kk, (0, Gk.h)(Sk))), Tk) : this.buildFile(kk, ek, Ck, dk, Tk) : this.pending.delete(kk)
      }
      async resendIfChanged(kk) {
        var ek;
        if (0 !== (kk & wk.i)) return;
        let Ck;
        try {
          Ck = await this.wanted(kk)
        } catch {
          return
        }(null !== (ek = Ck.url) && void 0 !== ek ? ek : void 0) === this.drawn.get(kk) || this.pending.has(kk) || this.written.has(kk) || this.fetch(kk, this.xd(kk, !1), Ck.url, Ck.inPlaceOf)
      }
      drain(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === kk) return;
        let Ck = 0,
          Xk = 0;
        for (; Xk < this.ready.length && Ck < 262144;) {
          const wk = this.ready[Xk];
          if (this.written.has(wk.file)) {
            Xk++;
            continue
          }
          const Gk = this.nextSeq;
          new DataView(wk.payload.buffer, wk.payload.byteOffset, wk.payload.byteLength).setUint32(ik.h, Gk, !0);
          const dk = wk.attempt.held && wk.glb.byteLength > 0 && this.drawn.get(wk.file) === wk.url;
          if (kk(Vk, dk ? 1 : 0, wk.payload)) {
            if (this.nextSeq = Gk >= Yk - 1 ? 1 : Gk + 1, this.ready.splice(Xk, 1), Ck += wk.payload.byteLength, this.pending.delete(wk.file), this.startupLeft.delete(wk.file), this.written.set(wk.file, {
                seq: Gk,
                url: wk.url,
                empty: 0 === wk.glb.byteLength,
                failed: (0, ik.i)(wk.payload),
                attempt: wk.attempt
              }), wk.glb.byteLength > 0) try {
              var Sk;
              null === (Sk = this.onWritten) || void 0 === Sk || Sk.call(this, wk.file, wk.glb)
            } catch (Tk) {
              console.warn("ModelFeed: reading the file's images failed", Tk)
            }
          } else {
            if (null === ek || 0 === wk.glb.byteLength || ek(wk.payload.byteLength)) return;
            this.ready.splice(Xk, 1);
            const kk = new uk(`${Pk(wk.url)}'s record is ${wk.payload.byteLength-ik.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(wk.file, wk.attempt, wk.url, kk, !0)
          }
        }
      }
    }

    function Jk(kk) {
      return new Kk(`presentation refused ${Pk(kk)}`)
    }

    function Pk(kk) {
      return kk.startsWith("data:") ? `${kk.slice(0,Math.min(Math.max(kk.indexOf(","),5),64))},...` : kk
    }
  },
  42663: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      i: () => Tk,
      j: () => Yk,
      n: () => ik,
      q: () => Vk,
      u: () => Gk
    });
    var Xk = Ck(3577),
      Sk = Ck(6832);
    const Tk = 2147483648,
      wk = 1073741824;

    function ik(kk) {
      return kk.startsWith("data:")
    }

    function Gk(kk) {
      let {
        onTableFailed: ek,
        packUrl: Ck
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Vk().catch((kk => {
        null === ek || void 0 === ek || ek(kk)
      }));
      const Xk = async ek => (await Vk()).fileUrl((ek & ~Tk) >>> 0, kk);
      return {
        startup: [],
        url: async kk => {
          if (Ck && 0 === (kk & Tk)) {
            const ek = await Vk(),
              Xk = ek.filePackName(kk),
              Sk = null === Xk || "lifeform" === ek.fileSource(kk) ? null : Ck(Xk);
            if (null !== Sk) return Sk
          }
          return Xk(kk)
        },
        shippedUrl: Xk
      }
    }

    function Vk() {
      return Ck.e(60).then((() => Ck(46044)))
    }
    async function Yk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return kk.startsWith("data:") ? (0, Sk.d)(kk.slice(kk.indexOf(",") + 1), ek) : (0, Xk.E)(kk, {
        spare: ek
      })
    }
  },
  42671: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      h: () => Yk,
      i: () => Jk,
      l: () => Pk,
      p: () => Kk,
      r: () => uk,
      v: () => Qk
    });
    const Xk = 826427981,
      Sk = 0,
      Tk = 1,
      wk = 2,
      ik = 44,
      Gk = 58,
      Vk = 8,
      Yk = 4;

    function dk(kk, ek, Ck) {
      const Sk = (new TextEncoder).encode(Ck),
        Tk = Vk + 4 * (ek.length + 2),
        wk = new Uint8Array(Tk + (Sk.byteLength + 3 & -4)),
        ik = new DataView(wk.buffer);
      return ik.setUint32(0, kk, !0), ik.setUint32(Vk, Xk, !0), ek.forEach(((kk, ek) => {
        ik.setUint32(Vk + 4 * (ek + 1), kk, !0)
      })), ik.setUint32(Tk - 4, Sk.byteLength, !0), wk.set(Sk, Tk), wk
    }

    function uk(kk, ek) {
      return dk(kk, [wk], ek)
    }

    function Kk(kk, ek) {
      return dk(kk, [Tk, Gk], ek)
    }

    function Qk(kk, ek) {
      return dk(kk, [Tk, ik], ek)
    }

    function Jk(kk) {
      const ek = Vk;
      if (kk.byteLength < ek + 8) return !1;
      const Ck = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      return Ck.getUint32(ek, !0) === Xk && Ck.getUint32(ek + 4, !0) !== Sk
    }

    function Pk(kk) {
      const ek = Vk;
      if (kk.byteLength < ek + 12) return !1;
      const Ck = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      return Ck.getUint32(ek, !0) === Xk && Ck.getUint32(ek + 4, !0) === Tk && Ck.getUint32(ek + 8, !0) === ik
    }
  },
  42441: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      f: () => Yk,
      j: () => wk,
      k: () => Gk
    });
    var Xk = Ck(42258);
    class Sk extends Error {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${kk}: the module trapped${Ck?" in an earlier call":""}: ${String(ek)}`, {
          cause: ek
        }), this.site = kk, this.trap = ek, this.earlier = Ck, this.name = "ModuleTrapError", ek instanceof Error && void 0 !== ek.stack && (this.stack = `${this.name}: ${this.message}\n${ek.stack}`)
      }
    }
    const Tk = new WeakMap;

    function wk(kk) {
      return Tk.has(kk)
    }

    function ik(kk, ek) {
      Tk.has(kk) || Tk.set(kk, ek)
    }

    function Gk(kk, ek) {
      return !!(0, Xk.f)(ek) && (ik(kk, ek), !0)
    }
    const Vk = [
      ["error", kk => kk.error],
      ["unhandledrejection", kk => kk.reason]
    ];

    function Yk(kk, ek, Ck) {
      let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Tk.has(kk) ? Promise.reject(new Sk(ek, Tk.get(kk), !0)) : new Promise(((Tk, Gk) => {
        const Yk = Ck => {
            ik(kk, Ck), Kk(), Gk(new Sk(ek, Ck))
          },
          dk = kk => {
            kk instanceof WebAssembly.RuntimeError ? Yk(kk) : (Kk(), Gk(kk))
          },
          uk = Vk.map((kk => {
            let [ek, Ck] = kk;
            return [ek, kk => {
              const ek = Ck(kk);
              (0, Xk.f)(ek) && Yk(ek)
            }]
          })),
          Kk = () => {
            for (const [kk, ek] of uk) null === wk || void 0 === wk || wk.removeEventListener(kk, ek)
          };
        for (const [kk, ek] of uk) null === wk || void 0 === wk || wk.addEventListener(kk, ek);
        let Qk;
        try {
          Qk = Ck()
        } catch (Jk) {
          return void dk(Jk)
        }
        Qk.then((kk => {
          Kk(), Tk(kk)
        }), dk)
      }))
    }
  },
  42533: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => Se,
      F: () => jk,
      H: () => sk,
      J: () => Mk,
      b: () => hk,
      c: () => Dk,
      f: () => Fk,
      g: () => Ok,
      i: () => vk,
      k: () => Hk,
      l: () => mk,
      m: () => tk,
      q: () => Ik,
      s: () => lk,
      u: () => Uk,
      v: () => Rk,
      w: () => Bk,
      y: () => Xe,
      z: () => Ce
    });
    var Xk = Ck(891),
      Sk = Ck(8612),
      Tk = Ck(42536),
      wk = Ck(42541);
    const ik = 1,
      Gk = 18,
      Vk = 19,
      Yk = 20,
      dk = 21,
      uk = 22,
      Kk = 25,
      Qk = 23,
      Jk = 24,
      Pk = {
        [ik]: "link",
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
        [Gk]: "retry linked",
        [Vk]: "fallback linked",
        [Yk]: "fallback failed",
        [dk]: "link stalled",
        [uk]: "link left pending",
        [Qk]: "moved to general",
        [Jk]: "moved to unlit",
        [Kk]: "preview link left pending",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function xk(kk, ek, Ck) {
      return kk === Gk ? "program retry" : kk === ik ? "program link" : kk === dk ? "program link stall" : kk === uk ? "program link pending" : kk === Kk ? "program preview link pending" : kk === Vk || kk === Yk || kk === Qk || kk === Jk ? `program ${ek} ${Ck}` : "program"
    }
    const ck = 6,
      Ak = 7,
      yk = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [ck]: "meshes pack retry recovered",
        [Ak]: "meshes pack retry failed"
      };

    function Uk(kk, ek) {
      return kk !== Sk.P.RenderInternal ? null : ek === ck ? "recovered" : ek === Ak ? "failed" : null
    }

    function Rk(kk, ek) {
      return void 0 !== kk && null !== ek && kk.includes("model code") ? `${ek} pack: ${kk}` : kk
    }

    function lk(kk) {
      return "recovered" === kk ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const pk = {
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
      nk = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      fk = 13,
      Zk = 14,
      ak = 15,
      qk = {
        [fk]: "underwater twins path",
        [ak]: "underwater twins built"
      };

    function bk(kk) {
      return kk >>> 8 & 15
    }

    function rk(kk) {
      var ek;
      return null !== (ek = Xk.tc[kk - 1]) && void 0 !== ek ? ek : null
    }

    function Mk(kk, ek) {
      if (kk !== Sk.P.RenderSerialLinks || (255 & ek) !== fk) return null;
      const Ck = bk(ek);
      if (0 === Ck) return "twins_on";
      const Xk = rk(Ck);
      return null === Xk ? null : `twins_off_${Xk}`
    }

    function jk(kk) {
      var ek;
      const Ck = null === (ek = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== kk && void 0 !== kk ? kk : "")) || void 0 === ek ? void 0 : ek[1];
      return null !== Ck && void 0 !== Ck ? Ck : null
    }
    const Lk = {
        11: "none read after view",
        12: "some read after view"
      },
      zk = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Lk,
        ...qk,
        [Zk]: "underwater twins tripped"
      },
      hk = 16,
      Dk = 17,
      Ek = 5;

    function sk(kk, ek, Ck) {
      return kk === Sk.P.RenderSerialLinks && (ek & (1 << Ek) - 1) === Ck ? ek >>> Ek : null
    }

    function Ik(kk, ek) {
      return kk === Sk.P.RenderSerialLinks && (255 & ek) === Zk
    }

    function tk(kk, ek) {
      return kk === Sk.P.RenderSerialLinks && (void 0 !== qk[255 & ek] || null !== sk(kk, ek, hk) || null !== sk(kk, ek, Dk))
    }
    const Wk = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Hk(kk, ek) {
      return kk === Sk.P.RenderSerialLinks && void 0 !== Lk[ek]
    }

    function vk(kk, ek) {
      return kk === Sk.P.RenderInternal && (ek >>> 8 & 255) === uk
    }

    function mk(kk, ek) {
      return kk === Sk.P.RenderInternal && (ek >>> 8 & 255) === Kk
    }

    function Ok(kk, ek) {
      return kk === Sk.P.RenderSerialLinks && void 0 !== Wk[15 & ek]
    }
    const gk = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Nk(kk, ek) {
      var Ck;
      return null !== (Ck = kk[ek]) && void 0 !== Ck ? Ck : (0, wk.e)(ek)
    }

    function Bk() {
      return (0, wk.e)((0, Tk.e)())
    }

    function Fk(kk, ek) {
      switch (kk) {
        case Sk.P.RenderSceneRowNotDrawn:
          return {
            words: ` ${Nk(pk,ek)}`, instance: String(ek), group: String(kk)
          };
        case Sk.P.RenderChunkMeshNotDrawn: {
          const Ck = 0 === (128 & ek) ? "" : " shortage",
            Xk = ek >>> 8;
          return {
            words: ` ${Nk(nk,127&ek)}${Ck}${0===Xk?"":` kind ${(0,wk.e)(Xk)}`}`,
            instance: String(ek),
            group: String(kk)
          }
        }
        case Sk.P.RenderInternal: {
          const Ck = Nk(yk, 255 & ek),
            Xk = ek >>> 8 & 255;
          if (0 === Xk) {
            const Xk = Uk(kk, ek);
            return null !== Xk ? {
              words: ` ${Ck}`,
              instance: String(ek),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: Xk
              }
            } : {
              words: ` ${Ck}`,
              instance: String(ek),
              group: String(kk)
            }
          }
          const Sk = Nk(Pk, Xk),
            Tk = ek >>> 16;
          return {
            words: ` ${Ck} ${Sk} program ${(0,wk.e)(Tk)}`,
            instance: `${Ck} ${Sk} ${Tk}`,
            group: xk(Xk, Sk, Ck),
            gpuDetails: {
              programFailure: Sk,
              program: String(Tk)
            }
          }
        }
        case Sk.P.RenderSerialLinks: {
          if (Ok(kk, ek)) {
            const kk = function(kk) {
              const ek = (ek, Ck) => (0, wk.e)(kk >>> ek & (1 << Ck) - 1),
                Ck = kk >>> 30 & 1 ? " restored" : "";
              return `link census ${Wk[15&kk]} linked ${ek(22,8)} failed ${ek(4,6)} retried ${ek(10,6)} fallback ${ek(16,6)}${Ck}`
            }(ek);
            return {
              words: ` ${kk}`,
              instance: String(15 & ek),
              group: "link census",
              gpuDetails: {
                linkCensus: kk
              }
            }
          }
          const Ck = 255 & ek;
          if (Ck === Zk || void 0 !== qk[Ck]) {
            const Sk = Nk(zk, Ck),
              Tk = Ck === Zk ? function(kk) {
                var ek;
                const Ck = bk(kk),
                  Sk = {
                    twinsTrip: null !== (ek = rk(Ck)) && void 0 !== ek ? ek : String(Ck)
                  },
                  Tk = Xk.sc[(kk >>> 12 & 15) - 1];
                return void 0 !== Tk && (Sk.twinsCall = Tk, Sk.twinsCallMs = String(kk >>> 16)), Sk
              }(ek) : void 0;
            return {
              words: ` ${Sk}`,
              instance: String(Ck),
              group: String(kk),
              gpuDetails: {
                serialLinks: Sk,
                ...Tk
              },
              countContext: Tk
            }
          }
          const Sk = sk(kk, ek, hk),
            Tk = sk(kk, ek, Dk),
            ik = null !== Sk ? `underwater twins ready ${Sk} ms after view` : null !== Tk ? `underwater twins slowest step ${Tk} ms` : Nk(zk, ek);
          return {
            words: ` ${ik}`,
            instance: String(ek),
            group: String(kk),
            gpuDetails: {
              serialLinks: ik
            }
          }
        }
        case Sk.P.RenderGlErrorAfterRestore: {
          const Ck = Nk(gk, 65535 & ek),
            Xk = ek >>> 16,
            Sk = 65535 !== Xk;
          return {
            words: ` ${Ck}${Sk?` program ${(0,wk.e)(Xk)}`:""}`,
            instance: String(ek),
            group: String(kk),
            gpuDetails: Sk ? {
              glError: Ck,
              program: String(Xk)
            } : {
              glError: Ck
            }
          }
        }
        default:
          return null
      }
    }
    const ke = 2,
      ee = new Map;

    function Ce(kk) {
      let {
        group: ek,
        instance: Ck
      } = kk, Xk = ee.get(ek);
      return void 0 === Xk && (Xk = [], ee.set(ek, Xk)), !Xk.includes(Ck) && (Xk.length >= ke || (Xk.push(Ck), !1))
    }

    function Xe() {
      return ee.size > 0
    }

    function Se() {
      ee.clear()
    }
  },
  42634: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => fk,
      i: () => jk
    });
    var Xk = Ck(6481),
      Sk = Ck(6484),
      Tk = Ck(2453),
      wk = Ck(26),
      ik = Ck(7380),
      Gk = Ck(6421),
      Vk = Ck(946),
      Yk = Ck(34),
      dk = (Ck(6452), Ck(6464));
    const uk = "lowFullModelDraw";

    function Kk() {
      const kk = (0, Vk.A)(),
        ek = null === kk ? void 0 : function(kk) {
          return "adreno_6" === kk ? (0, dk.d)() ? .1 : 1 : "adreno_7" === kk ? .1 : void 0
        }(kk);
      return void 0 !== ek && function() {
        const kk = Yk.f.getItem(uk);
        if ("number" === typeof kk && kk >= 0 && kk < 1) return kk;
        const ek = Math.random();
        return Yk.f.setItem(uk, ek), ek
      }() >= ek
    }
    var Qk = Ck(8612),
      Jk = Ck(42640),
      Pk = Ck(42647),
      xk = Ck(11183);

    function ck(kk, ek) {
      const Ck = Pk.l[ek.policy];
      if (void 0 !== ek.builtIn) return kk.setShaderPackPreset((0, Xk.d)(ek.builtIn, ek.plantless), Ck);
      const Sk = (0, xk.e)(ek.variants);
      return kk.setShaderPack(Sk.variantFlags, Sk.hooks, Sk.moduleCodes, (0, Pk.H)(ek.layers), Ck, ek.keepCircleShadows)
    }
    var Ak = Ck(42654);
    const yk = 0,
      Uk = 1,
      Rk = 2,
      lk = 3,
      pk = 4,
      nk = "shaderPack:failedToCompile";
    class fk extends Error {
      constructor(kk) {
        super(`the shader pack can't run in this game: ${kk}`), this.messageKey = kk, this.name = "ShaderPackJoinError"
      }
    }
    let Zk = !1;
    const ak = "strict";

    function qk(kk) {
      var ek;
      return null !== (ek = kk.harnessPolicy) && void 0 !== ek ? ek : ak
    }
    class bk {
      constructor(kk) {
        this.deps = kk, this.pagePack = void 0, this.loaded = null, this.policy = ak, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = kk.load().catch((ek => (kk.warn("the shader pack could not load: the game draws without it", ek), {
          status: "none"
        }))).then((async kk => (this.loaded = kk, "active" === kk.status && (this.handOverToPreviews(kk.pack, qk(kk)), this.policy = await this.homePolicy(kk), this.handOver()), kk)))
      }
      async join(kk) {
        this.leave();
        const ek = this.game,
          [Ck, Tk] = await Promise.all([this.pagePack, this.policyOf(kk)]);
        if (ek !== this.game || "none" === Ck.status || Zk) return null;
        const wk = "active" === Ck.status ? (0, Xk.q)(Ck.pack, Tk) : (0, Sk.r)(Ck.variants, Tk);
        if (wk && "active" === Ck.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (wk) {
          const kk = this.cantRun(Ck, Tk);
          if (null !== kk) return kk
        } else if ("blocked" === Ck.status || null === this.packCore()) return null;
        return this.policy = Tk, this.handOver(), wk && this.refused ? nk : (this.joined = !0, this.offInThisGame = !wk, null)
      }
      async joinWithoutGame() {
        this.leave();
        const kk = await this.pagePack;
        if ("active" !== kk.status || Zk) return;
        const ek = qk(kk);
        ek !== this.policy && (this.policy = ek, this.handOver())
      }
      async replay(kk) {
        var ek;
        const Ck = this.join(kk);
        this.replayGame = this.game;
        const Xk = await Ck;
        null === Xk ? (await (null === (ek = this.deps.looks) || void 0 === ek ? void 0 : ek.ensure(this.joinedGlLook()).catch((kk => {
          this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", kk)
        }))), this.playable()) : this.deps.failInGame(Xk, !1)
      }
      cantRun(kk, ek) {
        const {
          noWebGpu: Ck
        } = this.deps, Xk = this.packCore();
        if ("blocked" === kk.status) {
          return "shaderPack:failedUnchecked" === kk.messageKey && null === Xk && Ck.noAdapter ? Ck.messageKey : kk.messageKey
        }
        return this.refused || this.failedPolicies.has(ek) ? nk : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame && !Zk
      }
      joinedGlLook() {
        return this.runsInJoinedGame() ? "low" : "classic"
      }
      reachInJoinedGame() {
        const kk = this.codeInJoinedGame();
        return null === kk ? null : (0, Ak.f)(kk, this.policy)
      }
      implInJoinedGame() {
        const kk = this.codeInJoinedGame();
        return null === kk ? null : (0, Ak.b)(kk)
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
          if (this.playing = !0, this.failedWhileJoining) this.fail(nk);
          else {
            null !== this.couldntRun ? this.notify(ik.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [kk, ek] of this.fallbackPolicies) ek.has(this.policy) && this.notifyFallback(kk)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(kk) {
        for (const {
            code: ek,
            detail: Ck
          }
          of kk) {
          if (ek !== Qk.P.RenderShaderPackNotRun) continue;
          const kk = 255 & Ck;
          if (null === this.deps.looks || kk === lk) switch (kk) {
            case yk:
              this.refused = !0, this.failed();
              break;
            case Uk:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Rk:
            case pk: {
              const ek = kk === pk ? "sky" : "model";
              let Ck = this.fallbackPolicies.get(ek);
              Ck || (Ck = new Set, this.fallbackPolicies.set(ek, Ck)), Ck.add(this.policy), this.playing && this.notifyFallback(ek);
              break
            }
          } else this.dropToClassic()
        }
      }
      dropToClassic() {
        if (Zk) return;
        Zk = !0, this.deps.droppedToClassic();
        const {
          looks: kk,
          core: ek,
          previews: Ck
        } = this.deps, Xk = () => {
          for (const kk of [ek, Ck]) null !== kk && kk.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
        };
        if (null === kk) return void Xk();
        (async () => {
          for (let Ck = 1;; Ck++) try {
            return void await kk.ensure("classic")
          } catch (ek) {
            if (3 === Ck) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", ek);
            await (0, Tk.c)(2e3)
          }
        })().finally(Xk)
      }
      failed() {
        this.runsInJoinedGame() && (this.playing ? this.fail(nk) : this.failedWhileJoining = !0)
      }
      fail(kk) {
        const ek = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(kk, ek)
      }
      notifyFallback(kk) {
        this.notified.has(kk) || (this.notified.add(kk), this.notify(ik.e[kk].notice))
      }
      notify(kk, ek) {
        const Ck = this.game;
        this.deps.notify(kk, (() => Ck === this.game && this.joined), ek)
      }
      packCore() {
        const kk = this.loaded;
        return null === this.deps.looks || "active" === (null === kk || void 0 === kk ? void 0 : kk.status) && void 0 !== kk.pack.builtIn ? this.deps.core : null
      }
      handOver() {
        var kk;
        const ek = this.packCore();
        null !== ek && "active" === (null === (kk = this.loaded) || void 0 === kk ? void 0 : kk.status) && (ck(ek, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(kk, ek) {
        const {
          previews: Ck
        } = this.deps;
        null === Ck || null !== this.deps.looks && void 0 === kk.builtIn || ck(Ck, {
          ...kk,
          policy: ek
        })
      }
      homePolicy(kk) {
        const ek = this.deps.likelyGame();
        return null !== kk.harnessPolicy || null === ek ? Promise.resolve(qk(kk)) : this.policyOf(ek)
      }
      policyOf(kk) {
        return this.deps.policyOf(kk).catch((kk => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", kk), ak)))
      }
    }
    const rk = "wasmShaderPackNotice";
    let Mk = !1;

    function jk(kk, ek, Sk, Tk, Vk) {
      let Yk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const dk = "compatibility_mode" === (null === Vk || void 0 === Vk ? void 0 : Vk.reason),
        uk = dk ? null : kk,
        Qk = dk ? null : ek,
        Pk = Promise.all([Promise.resolve().then((() => Ck(6439))), Promise.resolve().then((() => Ck(6468)))]).then((kk => {
          let [{
            noteShaderPackPresetRenderer: ek
          }, {
            noteShaderPackPresetV2Renderer: Ck,
            presetV2RendererOf: Xk
          }] = kk;
          ek((() => Promise.resolve(null !== uk && "webgpu" === (null === Vk || void 0 === Vk ? void 0 : Vk.backend)))), Ck(Xk(null !== uk, Vk))
        })).catch((kk => {
          Tk("the shader pack preset test could not load", kk)
        }));
      return Mk || (Mk = !0, wk.k.subscribe(rk, (kk => {
        let {
          translationKey: ek,
          stillCurrent: Ck,
          reasonKey: Xk
        } = kk;
        Ck() && wk.k.Xd("chat", (0, ik.h)(ek, Xk))
      }))), new bk({
        load: async () => (await Pk, async function(kk, ek) {
          const {
            shaderPackPage: Sk,
            harnessShaderPackMode: Tk
          } = await Ck.e(166).then((() => Ck(42894))), wk = await Sk.load();
          if ("active" !== wk.status) return wk;
          const {
            pack: ik
          } = wk;
          if (void 0 !== ik.builtIn) {
            if (null !== kk) {
              if (Zk) return {
                status: "none"
              };
              try {
                await kk.ensure("low")
              } catch (Vk) {
                return ek("WebGL2's built-in Low look did not load: the page draws the default's", Vk), {
                  status: "none"
                }
              }
            }
            const Ck = (0, Xk.k)(ik.builtIn) && (null !== kk || Kk());
            return {
              status: "active",
              pack: {
                builtIn: ik.builtIn,
                plantless: Ck
              },
              harnessPolicy: Tk()
            }
          }
          const {
            shaderPackTextures: Gk
          } = await Ck.e(167).then((() => Ck(11176)));
          return {
            status: "active",
            pack: {
              variants: ik.variants,
              layers: Gk().layers,
              keepCircleShadows: ik.keepCircleShadows
            },
            harnessPolicy: Tk()
          }
        }(Yk, Tk)),
        policyOf: Lk,
        likelyGame: Jk.j,
        core: uk,
        previews: Qk,
        noWebGpu: Sk,
        notify: (kk, ek, Ck) => {
          const Xk = {
            translationKey: kk,
            stillCurrent: ek,
            reasonKey: Ck
          };
          wk.k.Xd(rk, Xk, !0)
        },
        failInGame: (kk, ek) => {
          ek && Promise.all([Ck.e(166), Ck.e(328)]).then((() => Ck(44803))).then((kk => {
            let {
              reportShaderPackFailedInGame: ek
            } = kk;
            ek()
          })).catch((kk => {
            Tk("the shader pack's failure could not be reported", kk)
          })), wk.k.Xd(ik.d, kk)
        },
        looks: Yk,
        droppedToClassic: () => {
          (0, Gk.h)(), Promise.all([Ck.e(166), Ck.e(328)]).then((() => Ck(44803))).then((kk => {
            let {
              reportLowDroppedToClassic: ek
            } = kk;
            ek()
          })).catch((kk => {
            Tk("the built-in Low's drop to the default look could not be reported", kk)
          }))
        },
        warn: Tk
      })
    }
    async function Lk(kk) {
      var ek;
      const [{
        shaderPackPage: Xk,
        harnessShaderPackMode: Sk
      }, {
        getShaderPackPolicy: Tk
      }] = await Promise.all([Ck.e(166).then((() => Ck(42894))), Ck.e(329).then((() => Ck(54951)))]);
      return await Xk.load(), null !== (ek = Sk()) && void 0 !== ek ? ek : Tk(kk)
    }
  },
  42544: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      h: () => Tk
    });
    var Xk = Ck(8610);
    const Sk = new Map([
      [1, "entities"],
      [2, "particle bursts"],
      [3, "particle systems"],
      [4, "particle rings"],
      [5, "particle opts"],
      [6, "particle updates"],
      [7, "view model"],
      [8, "animations"],
      [9, "text"]
    ]);

    function Tk(kk) {
      const ek = Sk.get(kk >>> Xk.he.STORE_SHIFT);
      return void 0 === ek ? "unnamed store full" : `${ek} full at ${kk&Xk.he.ROWS}`
    }

    function wk(kk) {
      return "store " + (kk >>> Xk.he.STORE_SHIFT)
    }
  },
  42676: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      e: () => Pk,
      i: () => Gk,
      m: () => Vk,
      q: () => Yk,
      s: () => uk
    });
    var Xk = Ck(42319),
      Sk = Ck(42682);
    const Tk = "atlas:",
      wk = 3e4;
    class ik extends Error {
      constructor(kk, ek) {
        super(`fetching ${kk} answered HTTP ${ek}`), this.url = kk, this.status = ek, this.name = "TerrainTextureFetchError"
      }
    }

    function Gk(kk) {
      if (!kk.startsWith(Tk)) return null;
      const ek = Number(kk.slice(Tk.length));
      return Number.isInteger(ek) && ek >= 0 ? ek : null
    }
    async function Vk() {
      const kk = await Ck.e(9).then((() => Ck(40385)));
      return {
        atlasSheets: kk.blockAtlasUrls,
        texture: ek => {
          var Ck, Xk, Tk;
          return null !== (Ck = null !== (Xk = null !== (Tk = kk.animatedBlockTextures[ek]) && void 0 !== Tk ? Tk : kk.rotatedBlockTextures[ek]) && void 0 !== Xk ? Xk : Sk.d[ek]) && void 0 !== Ck ? Ck : null
        }
      }
    }
    async function Yk(kk) {
      const ek = new AbortController,
        Ck = setTimeout((() => {
          ek.abort(new DOMException(`${kk} took over ${wk} ms`, "TimeoutError"))
        }), wk);
      let Xk;
      try {
        const Ck = await fetch(kk, {
          signal: ek.signal
        });
        if (!Ck.ok) throw new ik(kk, Ck.status);
        Xk = await Ck.blob()
      } finally {
        clearTimeout(Ck)
      }
      const Sk = await createImageBitmap(Xk, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return uk(Sk)
      } finally {
        Sk.close()
      }
    }
    const dk = 8192;

    function uk(kk) {
      const {
        width: ek,
        height: Ck
      } = kk, Sk = Math.max(1, Math.min(Ck, dk)), Tk = (0, Xk.e)(ek, Sk, {
        willReadFrequently: !0
      });
      if (!Tk) throw new Error("no 2D context to read the texture back");
      Tk.globalCompositeOperation = "copy";
      const wk = new Uint8Array(ek * Ck * 4);
      for (let Xk = 0; Xk < Ck; Xk += Sk) {
        const ik = Math.min(Sk, Ck - Xk);
        Tk.drawImage(kk, 0, Xk, ek, ik, 0, 0, ek, ik), wk.set(Tk.getImageData(0, 0, ek, ik).data, Xk * ek * 4)
      }
      return {
        width: ek,
        height: Ck,
        pixels: wk
      }
    }
    async function Kk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yk;
      const Xk = [],
        Sk = await Promise.all(kk.map((async kk => {
          var Sk, wk;
          const ik = null !== (Sk = null === (wk = ek.decoded) || void 0 === wk ? void 0 : wk.call(ek, kk)) && void 0 !== Sk ? Sk : null,
            Vk = null === ik ? function(kk, ek) {
              if (kk.startsWith(Tk)) {
                var Ck;
                const Xk = Gk(kk);
                return null === Xk ? null : null !== (Ck = ek.atlasSheets[Xk]) && void 0 !== Ck ? Ck : null
              }
              return ek.texture(kk)
            }(kk, ek) : null,
            Yk = null !== ik && void 0 !== ik ? ik : null === Vk ? null : Ck(Vk);
          if (null === Yk) return Xk.push({
            name: kk,
            url: Vk,
            error: new Error(`no URL for terrain texture ${kk}`)
          }), null;
          try {
            const ek = await Yk;
            if (ek.pixels.byteLength !== ek.width * ek.height * 4) throw new Error(`decoded ${ek.pixels.byteLength} bytes for ${ek.width}x${ek.height} texels`);
            return {
              name: kk,
              texture: ek
            }
          } catch (dk) {
            return Xk.push({
              name: kk,
              url: Vk,
              error: dk
            }), null
          }
        }))),
        wk = Sk.filter((kk => null !== kk)),
        ik = new Uint32Array(2 * wk.length);
      wk.forEach(((kk, ek) => {
        let {
          texture: Ck
        } = kk;
        ik[2 * ek] = Ck.width, ik[2 * ek + 1] = Ck.height
      }));
      return {
        handOver: {
          names: wk.map((kk => {
            let {
              name: ek
            } = kk;
            return ek
          })),
          textures: wk.map((kk => {
            let {
              texture: ek
            } = kk;
            return ek.pixels
          })),
          sizes: ik
        },
        failures: Xk
      }
    }
    const Qk = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Jk() {}
    class Pk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = kk, this.retryMs = ek, this.keepBelow = Ck, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vk,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Xk = ++this.started,
          Sk = {
            decode: Ck.decode,
            wholeAtlas: Ck.wholeAtlas
          };
        return this.loadAndHandOver(ek, Sk, kk, (() => {
          var kk;
          return Xk < this.landed || !1 === (null === (kk = Ck.wanted) || void 0 === kk ? void 0 : kk.call(Ck))
        }), {
          onTaken: (kk, Ck) => {
            this.landed = Xk, this.current = {
              mine: Xk,
              sources: ek,
              load: Sk,
              od: kk,
              failed: Ck
            }
          }
        })
      }
      restore(kk) {
        var ek;
        const Ck = this.current;
        if (null === Ck) return Promise.resolve(null);
        if ((null === (ek = this.restoring) || void 0 === ek ? void 0 : ek.mine) === Ck.mine) return this.restoring.done;
        const Xk = {
          mine: Ck.mine,
          done: this.restoreLanded(Ck, kk).finally((() => {
            this.restoring === Xk && (this.restoring = null)
          }))
        };
        return this.restoring = Xk, Xk.done
      }
      async restoreLanded(kk, ek) {
        const Ck = () => this.landed !== kk.mine,
          {
            od: Xk
          } = kk;
        if (null !== Xk) return this.stopped() ? null : this.core.setTerrainTextures(Xk.names, Xk.textures, Xk.sizes);
        let Sk = ek;
        for (let Tk = 0;; Tk++) {
          const ek = this.retryMs.at(Tk),
            Xk = {
              allOrNothingExcept: void 0 === ek ? void 0 : kk.failed
            },
            wk = await this.loadAndHandOver(kk.sources, kk.load, Sk, Ck, Xk);
          if (!1 !== wk || void 0 === ek || this.stopped()) return wk;
          if (Sk = Jk, await new Promise((kk => {
              setTimeout(kk, ek)
            })), Ck()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Tk = this.core.terrainTextureNames();
        var wk;
        if (0 === Tk.length) return null === (wk = Sk.onTaken) || void 0 === wk || wk.call(Sk, null, new Set), !0;
        let ik, Vk;
        try {
          ik = await kk(), Vk = await Kk(Tk, ik, ek.decode)
        } catch (Pk) {
          return Xk() ? null : (Ck({
            name: null,
            url: null,
            error: Pk
          }), !1)
        }
        if (Xk() || this.stopped()) return null;
        for (const Gk of Vk.failures) Ck(Gk);
        const Yk = Sk.allOrNothingExcept;
        if (void 0 !== Yk && Vk.failures.some((kk => {
            let {
              name: ek
            } = kk;
            return null === ek || !Yk.has(ek)
          })) || !0 === ek.wholeAtlas && Vk.failures.some((kk => {
            let {
              name: ek
            } = kk;
            return null === ek || null !== Gk(ek)
          }))) return !1;
        const {
          handOver: dk
        } = Vk, uk = function(kk) {
          return kk.textures.reduce(((kk, ek) => kk + ek.byteLength), 0)
        }(dk) < this.keepBelow, Qk = this.core.setTerrainTextures(dk.names, dk.textures, dk.sizes, uk ? void 0 : () => {
          !async function(kk, ek) {
            await ek;
            for (const {
                buffer: Xk
              }
              of kk) {
              const kk = Xk;
              var Ck;
              if (!kk.detached) null === (Ck = kk.transfer) || void 0 === Ck || Ck.call(kk, 0)
            }
          }(dk.textures, ik.heldUntil)
        });
        if (Qk) {
          var Jk;
          const kk = new Set(Vk.failures.flatMap((kk => {
            let {
              name: ek
            } = kk;
            return null === ek ? [] : [ek]
          })));
          null === (Jk = Sk.onTaken) || void 0 === Jk || Jk.call(Sk, uk ? dk : null, kk)
        }
        return Qk
      }
    }
  },
  42708: (kk, ek, Ck) => {
    function Xk(kk) {
      return "fetch" === kk || "timeout" === kk || "integrity" === kk ? "download" : "browser"
    }
    Ck.d(ek, {
      b: () => Sk,
      d: () => uk,
      e: () => Kk,
      i: () => Jk,
      m: () => dk,
      n: () => Yk,
      r: () => Qk,
      t: () => Xk,
      x: () => Vk
    });
    const Sk = "https://discord.gg/playbloxd",
      Tk = {
        app: {
          first: "wasmUnsupported:noContextHelpApp",
          still: "wasmUnsupported:noContextStillHelpApp"
        },
        graphicsSetting: {
          first: "wasmUnsupported:noContextHelpGraphics",
          still: "wasmUnsupported:noContextStillHelpGraphics"
        },
        hardwareSetting: {
          first: "wasmUnsupported:noContextHelp",
          still: "wasmUnsupported:noContextStillHelp"
        },
        openBrowser: {
          first: "wasmUnsupported:noContextHelpOpenBrowser",
          still: "wasmUnsupported:noContextStillHelpOpenBrowser"
        },
        otherBrowser: {
          first: "wasmUnsupported:noContextHelpOtherBrowser",
          still: "wasmUnsupported:noContextStillHelpOtherBrowser"
        },
        iphone: {
          first: "wasmUnsupported:noContextHelpWait",
          still: "wasmUnsupported:noContextStillHelpWait"
        },
        chromebook: {
          first: "wasmUnsupported:noContextHelpWait",
          still: "wasmUnsupported:noContextStillHelpWait"
        }
      },
      wk = {
        first: "wasmUnsupported:graphicsLostHelpApp",
        still: "wasmUnsupported:stillBlockedHelpApp"
      },
      ik = {
        waiting: {
          closeBrowser: {
            first: "wasmUnsupported:graphicsLostHelpReload",
            still: "wasmUnsupported:graphicsLostStillHelpReload"
          },
          iphone: {
            first: "wasmUnsupported:graphicsLostHelpReloadDevice",
            still: "wasmUnsupported:graphicsLostStillHelpReloadIphone"
          },
          chromebook: {
            first: "wasmUnsupported:graphicsLostHelpReloadDevice",
            still: "wasmUnsupported:graphicsLostStillHelpReloadChromebook"
          }
        },
        framed: {
          closeBrowser: {
            first: "wasmUnsupported:graphicsLostHelp",
            still: "wasmUnsupported:graphicsLostStillHelp"
          },
          iphone: Tk.iphone,
          chromebook: Tk.chromebook
        },
        last: {
          closeBrowser: {
            first: "wasmUnsupported:graphicsLostHelpTryAgain",
            still: "wasmUnsupported:graphicsLostStillHelpTryAgain"
          },
          iphone: {
            first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
            still: "wasmUnsupported:graphicsLostStillHelpTryAgainIphone"
          },
          chromebook: {
            first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
            still: "wasmUnsupported:graphicsLostStillHelpTryAgainChromebook"
          }
        }
      };

    function Gk(kk, ek, Ck) {
      return "noContext" === kk || "openBrowser" === ek ? Tk[ek] : "app" === ek ? wk : ik[Ck]["iphone" === ek || "chromebook" === ek ? ek : "closeBrowser"]
    }

    function Vk(kk, ek) {
      const Ck = "app" === ek;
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
        help: "memory" === kk ? "wasmUnsupported:memory" + (Ck ? "HelpApp" : "Help") : Gk(kk, ek, "last").first,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back",
        ..."memory" !== kk && {
          noGraphics: kk
        }
      } : {
        icon: "face-dizzy",
        title: Ck ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Ck ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === kk ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Yk(kk, ek) {
      return {
        ...Vk(kk, ek),
        help: Gk(kk, ek, "last").still
      }
    }

    function dk(kk, ek, Ck) {
      let {
        stillNone: Xk,
        keepsTrying: Sk,
        framed: Tk
      } = Ck;
      const wk = Gk(kk, ek, Tk ? "framed" : "waiting"),
        ik = {
          ...Vk(kk, ek),
          help: Xk ? wk.still : wk.first
        };
      return Sk ? {
        ...ik,
        note: "wasmUnsupported:keepsTrying"
      } : ik
    }

    function uk(kk, ek) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: ek ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: kk.code
        },
        discordLink: ek,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Kk(kk, ek, Ck) {
      const Xk = ek ? "wasmScreens:glOpenLostHelpApp" : Ck ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
      return {
        ...uk(kk, Ck),
        help: Xk
      }
    }

    function Qk() {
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

    function Jk(kk, ek, Ck) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Ck ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: kk.reason
        },
        discordLink: null === kk.name,
        confirm: ek ? "general:reconnect" : kk.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  42536: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      i: () => Vk
    });
    var Xk = Ck(116),
      Sk = Ck(7568);
    const Tk = "webgpuPipeline";

    function wk(kk) {
      return kk.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let ik = null;

    function Gk() {
      if (null === ik) try {
        kk = (0, Xk.getBrowserName)(), ek = (0, Xk.getBrowserVersion)(), Ck = (0, Xk.getOperatingSystem)(), Sk = (0, Xk.getOperatingSystemVersion)(), ik = `${kk.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===ek?"unknown":wk(ek)}-${Ck}${void 0===Sk?"":`_${wk(Sk)}`}`
      } catch (Tk) {
        console.warn("The user agent couldn't be read for its browser code", Tk), ik = "unknown"
      }
      var kk, ek, Ck, Sk;
      return ik
    }

    function Vk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const ek = `WGPU-${Gk()}`,
        Xk = (kk, Xk) => {
          const {
            reason: wk,
            message: ik
          } = Xk, Gk = String(ik);
          if ((0, Sk.t)(wk, Gk)) return;
          const Vk = {
            pipeline: null !== kk && void 0 !== kk ? kk : "",
            reason: String(wk),
            browserMessage: Gk
          };
          Promise.resolve().then((() => Ck(42520))).then((kk => {
            let {
              reportCrash: Ck
            } = kk;
            Ck({
              kind: "coreError",
              code: ek,
              site: Tk,
              fatal: !1,
              message: `${Vk.pipeline} ${Vk.reason}: ${Vk.browserMessage}`,
              details: Vk,
              error: Xk
            })
          })).catch((kk => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", kk)
          }))
        },
        wk = kk.createRenderPipelineAsync;
      kk.createRenderPipelineAsync = function(kk) {
        return wk.call(this, kk).catch((ek => {
          throw Xk(kk.label, ek), ek
        }))
      };
      const ik = kk.createComputePipelineAsync;
      kk.createComputePipelineAsync = function(kk) {
        return ik.call(this, kk).catch((ek => {
          throw Xk(kk.label, ek), ek
        }))
      }
    }
  },
  8779: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Tk,
      D: () => ik,
      F: () => Vk,
      b: () => wk,
      e: () => Sk,
      f: () => dk,
      h: () => uk,
      i: () => Pk,
      l: () => Gk,
      p: () => Xk,
      t: () => Kk,
      v: () => Qk,
      x: () => Jk
    });
    const Xk = ["public", "unlisted", "private"],
      Sk = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Tk = 20,
      wk = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      ik = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Gk = ["default", "customSchematic"],
      Vk = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Yk = ["survival", "peaceful", "creative"],
      dk = ["default", "flat", "twoDimensions", "skyGrid"],
      uk = ["dayNight", "fallDamage", "survivalGuns"],
      Kk = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Qk(kk) {
      return Yk.includes(kk)
    }

    function Jk(kk) {
      return dk.includes(kk)
    }
    const Pk = ["global", "perLobby", "none"]
  },
  11183: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ak,
      h: () => qk,
      k: () => nk,
      n: () => pk
    });
    var Xk = Ck(6484);
    const Sk = 8,
      Tk = 3,
      wk = 1,
      ik = 2,
      Gk = 4,
      Vk = 8,
      Yk = 16,
      dk = 32,
      uk = 64,
      Kk = 128,
      Qk = 256,
      Jk = 512,
      Pk = 1024,
      xk = 2048,
      ck = 4096,
      Ak = 16384,
      yk = 32768,
      Uk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Xk.n, Xk.k];

    function Rk(kk) {
      if (!kk) return 0;
      const ek = Uk.indexOf(kk);
      if (ek <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
      return ek
    }

    function lk(kk) {
      if (0 === kk) return null;
      const ek = Uk[kk];
      if (void 0 === ek) throw new Error(`${kk} is not a shader pack hook function id`);
      return ek
    }

    function pk(kk) {
      const ek = Xk.c.length;
      return {
        strict: kk >= ek,
        program: Xk.c[kk % ek]
      }
    }

    function nk(kk) {
      return Number(kk.strict) * Xk.c.length + Xk.c.indexOf(kk.program)
    }

    function fk(kk) {
      return "" === kk ? [] : kk.split(" ")
    }

    function Zk(kk) {
      if (null === kk) return 0;
      if (kk === Xk.n) return Qk;
      if (kk === Xk.k) return Jk;
      throw new Error(`"${kk}" is not what bloxdSky calls`)
    }

    function ak(kk) {
      const ek = {
        variantFlags: new Uint16Array(Sk),
        hooks: new Uint8Array(Sk * Tk),
        moduleCodes: Array(Sk).fill(""),
        reads: Array(2 * Sk).fill("")
      };
      for (const Ck of kk) {
        const kk = nk(Ck.key),
          Xk = (kk, ek) => null === Ck.hooks.surface || Ck.reads.fragment.includes(kk) ? 0 : ek;
        ek.variantFlags[kk] = (Ck.sceneDepth ? wk : 0) | (Ck.movesVertices ? ik : 0) | (Ck.sunShadow ? Gk : 0) | (Ck.airShadow ? Vk : 0) | (Ck.discards ? Yk : 0) | Xk("localPosition", dk) | Xk("enchantSpeed", uk) | Xk("enchantTier", Kk) | Zk(Ck.sky) | (Ck.noise ? Pk : 0) | (Ck.stars ? xk : 0) | (Ck.fogsLast ? ck : 0) | (Ck.texel ? Ak : 0) | (Ck.skyCells ? yk : 0), ek.hooks[kk * Tk] = Rk(Ck.hooks.vertex), ek.hooks[kk * Tk + 1] = Rk(Ck.hooks.surface), ek.hooks[kk * Tk + 2] = Rk(Ck.hooks.light), ek.moduleCodes[kk] = Ck.moduleCode, ek.reads[2 * kk] = Ck.reads.vertex.join(" "), ek.reads[2 * kk + 1] = Ck.reads.fragment.join(" ")
      }
      if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
        const Ck = Array(Sk).fill("");
        for (const ek of kk) Ck[nk(ek.key)] = ek.retryModuleCode ?? "";
        ek.moduleCodes.push(...Ck)
      }
      return ek
    }

    function qk(kk) {
      const {
        hooks: ek,
        moduleCodes: Ck,
        reads: dk
      } = kk;
      return Array.from(kk.variantFlags, ((kk, uk) => {
        const Kk = uk * Tk,
          Uk = Ck[Sk + uk];
        return {
          key: pk(uk),
          hooks: {
            vertex: lk(ek[Kk]),
            surface: lk(ek[Kk + 1]),
            light: lk(ek[Kk + 2])
          },
          moduleCode: Ck[uk],
          sceneDepth: 0 !== (kk & wk),
          sunShadow: 0 !== (kk & Gk),
          airShadow: 0 !== (kk & Vk),
          movesVertices: 0 !== (kk & ik),
          discards: 0 !== (kk & Yk),
          sky: 0 !== (kk & Qk) ? Xk.n : 0 !== (kk & Jk) ? Xk.k : null,
          noise: 0 !== (kk & Pk),
          stars: 0 !== (kk & xk),
          fogsLast: 0 !== (kk & ck),
          texel: 0 !== (kk & Ak),
          skyCells: 0 !== (kk & yk),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Ck[uk]),
          reads: {
            vertex: fk(dk[2 * uk]),
            fragment: fk(dk[2 * uk + 1])
          },
          ...Uk ? {
            retryModuleCode: Uk
          } : {}
        }
      }))
    }
  },
  42647: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => Gk,
      E: () => wk,
      H: () => Ak,
      I: () => Pk,
      J: () => xk,
      L: () => ck,
      c: () => Sk,
      d: () => Xk,
      e: () => Jk,
      h: () => Kk,
      l: () => yk,
      m: () => Yk,
      o: () => dk,
      s: () => Tk,
      u: () => Vk,
      x: () => ik
    });
    const Xk = 3,
      Sk = 0,
      Tk = 1,
      wk = 2,
      ik = {
        uniform: 3,
        Hu: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Gk = 10,
      Vk = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Yk = {
        texture: 14,
        sampler: 15
      },
      dk = 256,
      uk = "BloxdPackInputs",
      Kk = "bloxdPackInputs",
      Qk = [{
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
      Jk = 80;

    function Pk() {
      const kk = Qk.map((kk => {
          let {
            name: ek,
            type: Ck
          } = kk;
          return `    ${ek}: ${Ck},\n`
        })).join(""),
        ek = `@group(${Xk})`,
        Ck = Yk;
      return `struct ${uk} {\n${kk}}\n${ek} @binding(${Sk}) var<uniform> ${Kk}: ${uk};\n${ek} @binding(${Ck.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ek} @binding(${Ck.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function xk() {
      const kk = new Uint8Array(dk * dk * 4);
      for (let ek = 0; ek < kk.length; ek++) {
        let Ck = ek ^ ek >>> 16;
        Ck = Math.imul(Ck, 2146121005), Ck ^= Ck >>> 15, Ck = Math.imul(Ck, 2221713035), kk[ek] = (Ck ^ Ck >>> 16) >>> 24
      }
      return kk
    }

    function ck(kk, ek) {
      const Ck = new DataView(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Jk),
        [Xk, Sk, Tk, wk, ik, Gk] = Qk;
      Ck.setFloat32(Xk.offset, ek.seconds, !0), Ck.setUint32(Sk.offset, ek.lit ? 1 : 0, !0);
      for (let Vk = 0; Vk < 3; Vk++) Ck.setInt32(Tk.offset + 4 * Vk, ek.renderOffset[Vk], !0), Ck.setFloat32(wk.offset + 4 * Vk, ek.sunDirection[Vk], !0), Ck.setFloat32(ik.offset + 4 * Vk, ek.eyePosition[Vk], !0), Ck.setFloat32(Gk.offset + 4 * Vk, ek.shadowDirection[Vk], !0)
    }

    function Ak(kk) {
      const ek = new Uint32Array(Math.max(1, kk.length));
      return kk.forEach(((kk, Ck) => {
        let {
          id: Xk,
          rotation: Sk
        } = kk;
        ek[Ck] = 65535 & Xk | (3 & Sk) << 16
      })), ek
    }
    const yk = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  42716: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      f: () => Tk,
      g: () => Gk,
      i: () => wk,
      k: () => Sk
    });
    const Xk = /^alloc_failed (\d+) bytes$/;

    function Sk(kk, ek) {
      return Tk(kk, ek) ? `trap=alloc_failed ${ek} bytes` : `trap=${kk}`
    }

    function Tk(kk, ek) {
      return "unreachable" === kk && ek > 0
    }

    function wk(kk, ek, Ck) {
      const Xk = function(kk) {
        return kk instanceof WebAssembly.RuntimeError ? /unreachable/i.test(kk.message) ? "unreachable" : /out of bounds/i.test(kk.message) ? "out_of_bounds" : "runtime_error" : (kk instanceof RangeError || kk instanceof Error && "InternalError" === kk.name) && /call stack|recursion/i.test(kk.message) ? "stack_overflow" : "js_error"
      }(kk);
      if ("unreachable" !== Xk) return {
        kind: Xk,
        panic: null,
        refusedBytes: 0
      };
      const Sk = ek(),
        Tk = Ck();
      return {
        kind: Xk,
        panic: Tk > 0 ? null : Sk,
        refusedBytes: Tk
      }
    }
    const ik = 300;

    function Gk(kk) {
      return kk.replace(/\s*\n\s*/g, " / ").slice(0, ik)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);