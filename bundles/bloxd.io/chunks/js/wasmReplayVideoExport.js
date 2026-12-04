export const id = 86;
export const ids = [80, 86, 120];
export const modules = {
  36407: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => bs,
      j: () => vs,
      n: () => Fs,
      p: () => gs
    });
    var Ps = qs(90),
      as = qs(2126);
    const Ys = ".bloxdreplay",
      bs = "application/octet-stream";

    function gs() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Ys}`
    }

    function vs() {
      return !(0, Ps.isMobileApp)()
    }

    function Fs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gs();
      return (0, as.d)(new Blob([ss], {
        type: bs
      }), Ms), Ms
    }
  },
  39958: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs,
      f: () => ds
    });
    var Ps = qs(766),
      as = qs(36),
      Ys = qs(10933);
    const bs = "replayFileKeptForReload",
      gs = "replayFileKeptForReloadAt",
      vs = "replayFileKeptForReloadTab",
      Fs = 3e5,
      zs = 5e3;
    async function Xs(ss, Ms) {
      const qs = Date.now(),
        Ys = {
          at: qs,
          bytes: ss,
          source: Ms
        },
        Fs = await Promise.race([(async () => await as.f.setItem(gs, qs) && as.f.setItem(bs, Ys))(), (0, Ps.O)(zs).then((() => !1))]);
      Fs || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Xs = {
        at: qs,
        uz: Fs
      };
      as.l.setItem(vs, Xs)
    }
    async function ds() {
      var ss;
      const Ms = as.l.getItem(vs);
      null !== Ms && as.l.removeItem(vs);
      const qs = Date.now(),
        Ps = await as.f.getItem(gs),
        zs = null !== Ms && qs - Ms.at <= Fs,
        Xs = null !== Ms && Ps === Ms.at;
      let ds = null;
      if (null !== Ps && (Xs || ("number" !== typeof Ps || qs - Ps > Fs)) && (ds = zs && Xs && Ms.uz ? await as.f.getItem(bs) : null, await Promise.all([as.f.removeItem(gs), as.f.removeItem(bs)])), !zs) return null;
      if ((null === (ss = ds) || void 0 === ss ? void 0 : ss.at) !== Ms.at) throw new Error(Ys.b.replayNotKept.text);
      return {
        bytes: ds.bytes,
        source: ds.source
      }
    }
  },
  39945: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      f: () => Ys,
      j: () => as
    });
    const Ps = [9];

    function as(ss) {
      return Ps.includes(ss)
    }

    function Ys(ss) {
      return null !== ss && ss >= 3 && ss < Ps[0]
    }
  },
  10933: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      e: () => Fs,
      i: () => zs,
      j: () => vs
    });
    var Ps = qs(28);
    const as = 1500,
      Ys = 1e3,
      bs = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      gs = new Set(Object.values(bs).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function vs(ss) {
      return ss instanceof Error && gs.has(ss.message) ? ss.message : void 0
    }

    function Fs(ss) {
      Ps.l.ez("hideBottomMessage", ss.text)
    }

    function zs(ss) {
      var Ms;
      const qs = null !== (Ms = ss.timeoutMs) && void 0 !== Ms ? Ms : "Error" === ss.type ? as : Ys;
      Ps.l.ez("showBottomMessage", {
        message: ss.text,
        timeoutLength: qs,
        type: ss.type
      })
    }
  },
  39965: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      e: () => as
    });
    const Ps = "data-replay-ui-active",
      as = [{
        group: "middleTextTop",
        dataAttr: "data-replay-hide-middle-text-top",
        label: "Middle text top"
      }, {
        group: "middleTextUpper",
        dataAttr: "data-replay-hide-middle-text-upper",
        label: "Middle text upper"
      }, {
        group: "middleTextLower",
        dataAttr: "data-replay-hide-middle-text-lower",
        label: "Middle text lower"
      }, {
        group: "rightInfoText",
        dataAttr: "data-replay-hide-right-info-text",
        label: "Right info text"
      }, {
        group: "crosshair",
        dataAttr: "data-replay-hide-crosshair",
        label: "Crosshair"
      }, {
        group: "flyingMiddleText",
        dataAttr: "data-replay-hide-flying-middle-text",
        label: "Flying middle text"
      }, {
        group: "hotbar",
        dataAttr: "data-replay-hide-hotbar",
        label: "Hotbar (shop, inventory, item name)"
      }, {
        group: "auraBar",
        dataAttr: "data-replay-hide-aura-bar",
        label: "Aura XP bar"
      }, {
        group: "healthAndShield",
        dataAttr: "data-replay-hide-health-and-shield",
        label: "Health bar and shield bar"
      }, {
        group: "effectInfo",
        dataAttr: "data-replay-hide-effect-info",
        label: "Effect info"
      }, {
        group: "nametag",
        dataAttr: null,
        label: "Nametags"
      }, {
        group: "everythingElse",
        dataAttr: "data-replay-hide-everything-else",
        label: "Everything else"
      }]
  },
  39967: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs,
      i: () => Xs,
      j: () => zs
    });
    var Ps = qs(25),
      as = qs(28),
      Ys = qs(39965);

    function bs() {
      const ss = {};
      for (const {
          group: Ms
        }
        of Ys.e) ss[Ms] = !0;
      return ss
    }
    let gs = bs();

    function vs() {
      as.l.ez("replayViewer|uiVisibilityChanged")
    }

    function Fs() {
      return gs
    }

    function zs(ss, Ms) {
      gs[ss] !== Ms && (gs = {
        ...gs,
        [ss]: Ms
      }, "nametag" === ss && Ps.d.set({
        areNametagsHidden: !Ms
      }), vs())
    }

    function Xs() {
      gs = bs(), Ps.d.set({
        areNametagsHidden: !1
      }), vs()
    }
  },
  42368: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Is
    });
    var Ps = qs(2126),
      as = qs(1666),
      Ys = qs(60),
      bs = qs(1345),
      gs = qs.n(bs),
      vs = qs(1785),
      Fs = qs(90);
    const zs = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Xs = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function ds(ss) {
      return "webm" === ss ? zs : Xs
    }

    function os(ss) {
      for (const Ms of ss)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Ms)) return Ms;
      return null
    }

    function Bs(ss) {
      return null !== os(ds(ss))
    }
    var Os = qs(1552);
    const is = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Ds() {
      return Bs("webm") ? "webm" : Bs("mp4") ? "mp4" : "webm"
    }

    function ts(ss) {
      let {
        cards: Ms
      } = ss;
      return (0, Os.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Ms.map((ss => (0, Os.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Os.jsx)("div", {
            className: gs()("ReplayVideoExportOptionCard", {
              Selected: ss.selected,
              Disabled: ss.disabled
            }),
            onClick: () => {
              ss.disabled || ss.onSelect()
            },
            children: (0, Os.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Os.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ss.label
              }), (0, Os.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ss.description
              })]
            })
          }), ss.disabled && ss.disabledReason && (0, Os.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ss.disabledReason
          })]
        }, ss.id)))
      })
    }
    const Gs = (0, Ys.memo)((function(ss) {
      let {
        hasPlaybackMark: Ms,
        canIncludeUi: qs,
        includeUiDisabledReason: Ps,
        selectionRef: as,
        closePopup: bs
      } = ss;
      const gs = Bs("webm") || Bs("mp4"),
        [zs, Xs] = (0, Ys.useState)(Ds),
        [ds, os] = (0, Ys.useState)(qs),
        Gs = gs && Bs(zs);
      if (!gs) {
        const ss = (0, Fs.isMobile)() ? "screen recording" : "OBS";
        return (0, Os.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, Os.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, Os.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ss}.`
          }), (0, Os.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, Os.jsx)(vs.J, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                as.options = null, bs()
              },
              children: "Close"
            })
          })]
        })
      }
      const Zs = Ms ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Us = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !ds,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            os(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: ds,
          disabled: !qs,
          disabledReason: Ps,
          onSelect: () => {
            os(!0)
          }
        }],
        Qs = is.map((ss => {
          const Ms = Bs(ss.id);
          return {
            id: ss.id,
            label: ss.label,
            description: ss.description,
            selected: zs === ss.id,
            disabled: !Ms,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Xs(ss.id)
            }
          }
        }));
      return (0, Os.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, Os.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, Os.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: Zs
        }), (0, Os.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Os.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Os.jsx)(ts, {
            cards: Us
          })]
        }), (0, Os.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Os.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Os.jsx)(ts, {
            cards: Qs
          })]
        }), (0, Os.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, Os.jsx)(vs.j, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !Gs,
            onClick: () => {
              as.options = {
                format: zs,
                includeUi: qs && ds
              }, bs()
            },
            children: "Export"
          }), (0, Os.jsx)(vs.J, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              as.options = null, bs()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Zs = qs(36407),
      Us = qs(10933),
      Qs = qs(6575),
      Ws = qs(39965),
      Es = qs(39967);
    let cs = null;

    function Ss() {
      return function() {
        const ss = (0, Es.e)();
        for (const {
            group: Ms,
            dataAttr: qs
          }
          of Ws.e)
          if (qs && ss[Ms]) return !0;
        return !1
      }() ? function() {
        var ss;
        return "function" === typeof(null === (ss = navigator.mediaDevices) || void 0 === ss ? void 0 : ss.getDisplayMedia)
      }() ? {
        canIncludeUi: !0,
        includeUiDisabledReason: null
      } : {
        canIncludeUi: !1,
        includeUiDisabledReason: "Not supported on this device"
      } : {
        canIncludeUi: !1,
        includeUiDisabledReason: "No UI to include"
      }
    }
    async function ps(ss, Ms, qs) {
      return ss ? async function() {
        const ss = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Ms of ss.getAudioTracks()) Ms.stop(), ss.removeTrack(Ms);
        return ss
      }(): Ms().captureStream(Math.max(1, Math.round(qs)))
    }
    var Hs = qs(42175);
    let Ks = !1;

    function ns(ss) {
      ss.holdInput(!1), (0, Hs.g)(!1)
    }
    async function Is(ss) {
      var Ms, qs;
      if ((0, Hs.d)() || Ks) return;
      const Ys = ss();
      if (!Ys) return;
      if (!(0, Zs.j)()) return void as.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Us.b.appCantSave.text,
        confirmText: "OK"
      });
      Ks = !0;
      let bs = null;
      const gs = Ys.playbackMarkInTick,
        {
          canIncludeUi: vs,
          includeUiDisabledReason: Fs
        } = Ss();
      try {
        bs = await async function(ss) {
          let {
            hasPlaybackMark: Ms,
            canIncludeUi: qs,
            includeUiDisabledReason: Ps
          } = ss;
          const Ys = {
              options: null
            },
            bs = as.NotificationProvider.showCustomPopup({
              body: ss => (0, Os.jsx)(Gs, {
                hasPlaybackMark: Ms,
                canIncludeUi: qs,
                includeUiDisabledReason: Ps,
                selectionRef: Ys,
                closePopup: ss
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await bs.getResult() ? null : Ys.options
        }({
          hasPlaybackMark: null !== gs,
          canIncludeUi: vs,
          includeUiDisabledReason: Fs
        })
      } finally {
        Ks = !1
      }
      if (!bs) return;
      const zs = null !== (Ms = null === (qs = Ys.startFailure) || void 0 === qs ? void 0 : qs.call(Ys)) && void 0 !== Ms ? Ms : null;
      if (null !== zs) return void as.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: zs
      });
      if (! function(ss) {
          return !(0, Hs.d)() && ((0, Hs.g)(!0), ss.holdInput(!0), !0)
        }(Ys)) return;
      let Xs = null;
      try {
        Xs = await ps(bs.includeUi, (() => Ys.canvas()), Ys.uJ)
      } catch (ks) {
        return console.error("Failed to create video stream for export", ks), ns(Ys), void as.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ks instanceof Error ? ks.message : "Could not start capture."
        })
      }
      let Bs = null;
      const is = [];
      let Ds = null,
        ts = null;
      try {
        var Ws, Es, Is;
        Bs = Ys.playbackSpeed(), Ys.closeViewer(), Ys.setPlaybackSpeed(1), Ys.pause(), Ys.seekToTick(null !== gs && void 0 !== gs ? gs : 0);
        const ss = await async function() {
          const ss = Qs.Howler.masterGain;
          if (!Qs.Howler.ctx || !ss) return null;
          await Qs.Howler.ctx.resume();
          const Ms = Qs.Howler.ctx.createMediaStreamDestination();
          ss.connect(Ms), cs = Ms;
          const [qs] = Ms.stream.getAudioTracks();
          return null !== qs && void 0 !== qs ? qs : null
        }();
        ts = new MediaStream;
        for (const Ps of Xs.getVideoTracks()) ts.addTrack(Ps);
        ss && ts.addTrack(ss);
        const Ms = function(ss) {
          const Ms = os(ds(ss));
          if (!Ms) throw new Error(`No MediaRecorder mime type available for ${ss}`);
          return Ms
        }(bs.format);
        Ds = new MediaRecorder(ts, {
          mimeType: Ms,
          videoBitsPerSecond: 8e6
        }), Ds.ondataavailable = ss => {
          ss.data.size > 0 && is.push(ss.data)
        };
        const qs = new Promise((ss => {
          Ds.onstop = () => {
            ss()
          }
        }));
        await (null === (Ws = Ys.seekSettled) || void 0 === Ws ? void 0 : Ws.call(Ys));
        const [vs] = Xs.getVideoTracks();
        Ds.start(250), Ys.play();
        const Fs = await
        function(ss, Ms, qs) {
          return new Promise((Ps => {
            let as = !1;
            const Ys = ss => {
                as || (as = !0, gs(), Ms.removeEventListener("ended", bs), Ps(ss))
              },
              bs = () => {
                Ys("captureLost")
              },
              gs = ss.watchPlayback((() => {
                ss.isPlaying() || Ys("completed")
              }));
            Ms.addEventListener("ended", bs), qs.onerror = () => {
              Ys("recorderError")
            }, "ended" !== Ms.readyState ? ss.isPlaying() || Ys("completed") : Ys("captureLost")
          }))
        }(Ys, vs, Ds);
        if (Ys.pause(), "inactive" !== Ds.state && Ds.stop(), await qs, "captureLost" === Fs) return void as.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Fs) return void as.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const zs = null !== (Es = null === (Is = Ys.playbackFailure) || void 0 === Is ? void 0 : Is.call(Ys)) && void 0 !== Es ? Es : null;
        if (null !== zs) return void as.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${zs} Nothing was saved.`
        });
        const Os = new Blob(is, {
          type: Ms
        });
        Os.size > 0 ? (0, Ps.d)(Os, function(ss, Ms) {
          const qs = function(ss) {
            return "mp4" === ss ? "mp4" : "webm"
          }(Ms);
          if (ss) return `${ss.replace(/\.bloxdreplay$/i,"")}.${qs}`;
          return `bloxd-replay-${Date.now()}.${qs}`
        }(Ys.fileName(), bs.format)) : as.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (ks) {
        console.error("Replay video export failed", ks), as.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ks instanceof Error ? ks.message : "Something went wrong while exporting."
        })
      } finally {
        if (Ds && "inactive" !== Ds.state) try {
          Ds.stop()
        } catch (ks) {
          console.error("Failed to stop MediaRecorder", ks)
        }! function() {
          const ss = Qs.Howler.masterGain;
          if (cs && ss) {
            try {
              ss.disconnect(cs)
            } catch (ks) {
              console.error("Failed to disconnect Howler export tee", ks)
            }
            cs = null
          } else cs = null
        }();
        for (const ss of Xs.getTracks()) ss.stop();
        if (ts)
          for (const ss of ts.getTracks()) ss.stop();
        null !== Bs && Ys.setPlaybackSpeed(Bs), Ys.pause(), ns(Ys), Ys.reopenViewer()
      }
    }
  },
  6575: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Howl: () => as.Howl,
      Howler: () => as.Howler,
      howlerOutput: () => vs,
      musicOutput: () => Zs,
      readyAudioContext: () => Us,
      whenAudioOutput: () => is
    });
    var Ps, as = qs(6577),
      Ys = qs(5257),
      bs = qs(6018);
    const gs = as.Howler,
      vs = gs;

    function Fs() {
      var ss, Ms;
      if (gs.ctx || !gs.usingWebAudio || "undefined" === typeof AudioContext || !(0, bs.g)()) return;
      const qs = navigator.audioSession;
      let Ps;
      "auto" === (null === qs || void 0 === qs ? void 0 : qs.type) && (qs.type = "ambient");
      try {
        Ps = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const as = Ps.createGain();
      as.gain.setValueAtTime(gs._muted ? 0 : null !== (ss = gs._volume) && void 0 !== ss ? ss : 1, Ps.currentTime), as.connect(Ps.destination), gs.ctx = Ps, gs.masterGain = as, null === (Ms = gs._setup) || void 0 === Ms || Ms.call(gs)
    }
    gs._mobileUnloaded = !0;
    const zs = gs.volume.bind(as.Howler);
    gs.volume = function() {
      return Fs(), zs(...arguments)
    };
    const Xs = gs.mute.bind(as.Howler);
    gs.mute = ss => (Fs(), Xs(ss));
    const ds = as.Howl.prototype,
      os = ds.init;
    ds.init = function(ss) {
      return Fs(), os.call(this, ss)
    };
    let Bs = [];
    const Os = gs._setup;

    function is(ss) {
      gs.ctx && gs.masterGain ? ss() : Bs.push(ss)
    }

    function Ds() {
      for (; gs._html5AudioPool.length < gs.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, gs._releaseHtml5Audio(ss)
      }
      for (const Ms of gs._howls)
        if (!Ms._webAudio)
          for (const qs of Ms._getSoundIds()) {
            var ss;
            const Ps = null === (ss = Ms._soundById(qs)) || void 0 === ss ? void 0 : ss._node;
            Ps && !Ps._unlocked && (Ps._unlocked = !0, Ps.load())
          }
    }
    gs._setup = function() {
      if (null === Os || void 0 === Os || Os.call(this), gs.ctx && gs.masterGain && Bs.length > 0) {
        const Ms = Bs;
        Bs = [];
        for (const qs of Ms) try {
          qs()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, bs.g)() && (gs._unlockAudio = () => {
      const ss = gs.ctx;
      if (gs._audioUnlocked || !ss) return;
      gs.autoUnlock = !1;
      const Ms = ss.createBuffer(1, 1, 22050);
      gs._scratchBuffer = Ms;
      const qs = new AbortController;
      let Ps = "afterPaint";
      const as = () => {
          var Ps;
          if (gs._audioUnlocked) return;
          null === (Ps = gs._autoResume) || void 0 === Ps || Ps.call(gs);
          const as = ss.createBufferSource();
          as.buffer = Ms, as.connect(ss.destination), as.start(0), ss.resume().catch((() => {})), as.onended = () => {
            as.disconnect(0), gs._audioUnlocked = !0, qs.abort();
            for (const ss of gs._howls) ss._emit("unlock")
          }
        },
        vs = () => {
          Ds(), as()
        },
        Fs = Ms => {
          if (Ds(), "inTap" === Ps) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), as()
          } else "afterPaint" === Ps && (Ps = "queued", (0, Ys.d)(Ms.timeStamp, (() => {
            Ps = "inTap", as()
          })))
        };
      for (const Ys of ["touchstart", "touchend"]) document.addEventListener(Ys, vs, {
        capture: !0,
        signal: qs.signal
      });
      for (const Ys of bs.b) document.addEventListener(Ys, Fs, {
        capture: !0,
        signal: qs.signal
      })
    });
    let ts = 0;
    const Gs = null === (Ps = gs._autoSuspend) || void 0 === Ps ? void 0 : Ps.bind(as.Howler);

    function Zs() {
      Us();
      const {
        ctx: ss,
        masterGain: Ms
      } = gs;
      return ss && Ms ? {
        ctx: ss,
        destination: Ms,
        holdAwake: ss => {
          var Ms, qs;
          (ts += ss ? 1 : -1, ss) ? null === (Ms = gs._autoResume) || void 0 === Ms || Ms.call(gs): null === (qs = gs._autoSuspend) || void 0 === qs || qs.call(gs)
        },
        sleep: () => {
          var Ms;
          if (ts > 0 || "suspending" === gs.state || "running" !== ss.state) return;
          gs._suspendTimer && (clearTimeout(gs._suspendTimer), gs._suspendTimer = null), null === (Ms = gs._autoSuspend) || void 0 === Ms || Ms.call(gs);
          const qs = gs._suspendTimer;
          if (null === qs || void 0 === qs) return;
          clearTimeout(qs), gs._suspendTimer = null, gs.state = "suspending";
          const Ps = () => {
            var ss, Ms;
            (gs.state = "suspended", gs._resumeAfterSuspend) && (delete gs._resumeAfterSuspend, null === (ss = gs._autoResume) || void 0 === ss || ss.call(gs), null === (Ms = gs._autoSuspend) || void 0 === Ms || Ms.call(gs))
          };
          ss.suspend().then(Ps, Ps)
        },
        wake: () => {
          var Ms;
          "running" !== ss.state && (null === (Ms = gs._autoResume) || void 0 === Ms || Ms.call(gs), ss.resume().catch((() => {})))
        }
      } : null
    }

    function Us() {
      var ss;
      (gs.volume(), gs.ctx && gs.autoUnlock) && (null === (ss = gs._unlockAudio) || void 0 === ss || ss.call(gs))
    }
    Gs && (gs._autoSuspend = () => ts > 0 ? as.Howler : Gs())
  },
  53980: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps,
      f: () => as
    });
    const Ps = ["recording", "freecam", "keyframe"];

    function as() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  67250: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      HOLD_TIMEOUT_MS: () => Fs,
      ReplayViewer: () => Xs
    });
    var Ps = qs(10933),
      as = qs(39958),
      Ys = qs(39945),
      bs = qs(39967),
      gs = qs(6510),
      vs = qs(53980);
    const Fs = 1e4,
      zs = new Set(["WB"]);
    class Xs {
      constructor(ss) {
        var Ms;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Ms = ss.now) && void 0 !== Ms ? Ms : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== gs.Ed.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get fb() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Ps.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, Ms) {
        var qs, Ys, bs, vs;
        const {
          client: Fs
        } = this.deps;
        if (!this.playback) {
          if (!Fs.setPlayback(!0)) throw new Error(Ps.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const zs = this.epoch;
        let Xs;
        try {
          Xs = await Fs.open(ss, (() => (0, as.e)(ss, Ms)))
        } finally {
          this.loadingOpens--
        }
        if (zs !== this.epoch && "reloading" !== Xs) throw new Error(Ps.b.coreStopped.text);
        if ("opening" !== Xs) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case gs.vd.ModuleTrap:
                return Ps.b.coreStopped;
              case gs.vd.ModuleLoad:
                return Ps.b.viewerLoadFailed;
              case gs.vd.TooLarge:
                return Ps.b.cantOpen
            }
          }(Xs);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(Ps.b.saveClosed.text)), this.fileName = null !== (qs = null !== (Ys = Ms.fileName) && void 0 !== Ys ? Ys : null === (bs = Ms.fileHandle) || void 0 === bs ? void 0 : bs.name) && void 0 !== qs ? qs : null, this.fileHandle = null !== (vs = Ms.fileHandle) && void 0 !== vs ? vs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, Ms) => {
          this.pendingOpen = {
            resolve: ss,
            reject: Ms
          }
        }))
      }
      play() {
        this.holds.has("WB") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("WB")
      }
      seek(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = this.lastView;
        null !== qs && (Ms || ss < qs.iX) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, Ms)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== gs.Ed.None && this.setCameraMode(vs.e[(vs.e.indexOf(ss.cameraMode) + 1) % vs.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, Ms) {
        this.edited(this.deps.client.moveKeyframe(ss, Ms))
      }
      deleteKeyframes(ss, Ms) {
        this.edited(this.deps.client.deleteKeyframes(ss, Ms))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, Ms) {
        return !(Ms <= ss) && (null !== this.pendingSave ? (this.deps.notify(Ps.b.saveBusy), !1) : !!this.deps.client.crop(ss, Ms) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Ps.b.saveBusy.text)) : new Promise(((ss, Ms) => {
          const qs = {
            resolve: ss,
            reject: Ms
          };
          this.pendingSave = qs, this.editsAtSave = this.edits, this.deps.client.save((0, vs.f)()).then((ss => {
            this.pendingSave === qs && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === qs && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
          }))
        }))
      }
      saveStarted(ss) {
        switch (ss) {
          case "sealing":
            return;
          case "busy":
            return void this.saveFailed(!0);
          case "refused":
            return void(this.saveRefused = !0);
          case "tooLarge":
            return void this.saveFailed(!1)
        }
      }
      markSaved(ss, Ms) {
        var qs, Ps;
        this.fileHandle = ss, this.fileName = null !== (qs = null !== (Ps = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== Ps ? Ps : Ms) && void 0 !== qs ? qs : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Ps.b.coreStopped.text)), this.rejectSave(new Error(Ps.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, Ms, qs;
        const Ps = this.deps.client.view(),
          as = Ps !== this.lastView;
        this.lastView = Ps, this.opening && null !== Ps && Ps.state !== gs.Ed.None && Ps.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, bs.i)()), this.cropAsked ? (this.cropAsked = !1, null !== Ps && Ps.state === gs.Ed.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Ps && Ps.state !== gs.Ed.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Ys = 0 === this.settleFrames && 0 === (null !== (ss = null === (Ms = (qs = this.deps).meshPending) || void 0 === Ms ? void 0 : Ms.call(qs)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Ys && this.release("opening"), this.holds.has("seek") && Ys && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Ys && this.release("crop");
        const vs = this.now();
        for (const [bs, gs] of this.holds) !zs.has(bs) && vs - gs >= Fs && this.release(bs);
        this.saveRefused && !this.cropping && this.saveFailed(!1), as && this.deps.onChange()
      }
      cropped() {
        (0, bs.i)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case gs.vd.TooLarge:
            break;
          case gs.vd.Open:
          case gs.vd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Ms = (0, Ys.f)(ss.version) ? Ps.b.replayTooOld : Ps.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Ms), this.settleOpen(new Error(Ms.text));
            break
          }
          case gs.vd.Crop:
            if (ss.code === gs.sd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Ps.b.cropFailed);
            break;
          case gs.vd.ModuleTrap:
          case gs.vd.ModuleLoad:
          case gs.vd.Port:
            this.moduleEnded(ss.reason === gs.vd.ModuleTrap ? Ps.b.coreStopped : Ps.b.cantOpen);
            break;
          case gs.vd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ss.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ss) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ss), this.settleOpen(new Error(ss.text))
      }
      saveDone(ss) {
        const Ms = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Ms || void 0 === Ms || Ms.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? Ps.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Ps.b.cropBusy.text)) : this.deps.notify(Ps.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const Ms = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === Ms || void 0 === Ms || Ms.resolve() : null === Ms || void 0 === Ms || Ms.reject(ss)
      }
      rejectSave(ss) {
        const Ms = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Ms || void 0 === Ms || Ms.reject(ss)
      }
      hold(ss) {
        const Ms = 0 === this.holds.size;
        this.holds.set(ss, this.now()), Ms && this.deps.setHoldDraws(!0)
      }
      release(ss) {
        this.holds.delete(ss) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  67245: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      MESH_TAIL_MS: () => Fs,
      PLAY_START_TIMEOUT_MS: () => gs,
      startWasmReplayVideoExport: () => Xs
    });
    var Ps = qs(42368),
      as = qs(67250),
      Ys = qs(6510),
      bs = qs(3802);
    const gs = as.HOLD_TIMEOUT_MS + 5e3,
      vs = 50,
      Fs = 200;

    function zs(ss) {
      var Ms;
      return (null === (Ms = ss.view) || void 0 === Ms ? void 0 : Ms.state) === Ys.Ed.Cropping || ss.fb.includes("crop")
    }

    function Xs(ss) {
      return (0, Ps.d)((() => function(ss) {
        var Ms, qs, Ps, as, Xs, ds;
        const os = ss.viewer(),
          Bs = null !== (Ms = null === os || void 0 === os ? void 0 : os.view) && void 0 !== Ms ? Ms : null,
          Os = ss.canvas();
        if (!os || !Bs || Bs.state === Ys.Ed.None || 0 === Bs.totalTicks || !Os || zs(os)) return null;
        const is = null !== (qs = ss.now) && void 0 !== qs ? qs : () => performance.now(),
          Ds = os.id,
          ts = () => {
            const Ms = ss.viewer();
            return Ms === os && Ms.id === Ds && Ms.isOpen ? Ms : null
          },
          Gs = Math.min(null !== (Ps = null === (as = Bs.mark) || void 0 === as ? void 0 : as.outTick) && void 0 !== Ps ? Ps : 1 / 0, Bs.totalTicks - 1);
        let Zs = null,
          Us = !1;
        const Qs = () => {
          var ss, Ms;
          return (null === (ss = ts()) || void 0 === ss || null === (Ms = ss.view) || void 0 === Ms ? void 0 : Ms.state) === Ys.Ed.Playing
        };
        return {
          uJ: Ys.Ud,
          playbackMarkInTick: null !== (Xs = null === (ds = Bs.mark) || void 0 === ds ? void 0 : ds.inTick) && void 0 !== Xs ? Xs : null,
          startFailure: () => {
            const ss = ts();
            return null === ss ? "Another replay opened. Export it again from there." : zs(ss) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = ts()) || void 0 === Ms ? void 0 : Ms.fileName) && void 0 !== ss ? ss : null
          },
          playbackSpeed: () => {
            var ss, Ms, qs;
            return null !== (ss = null === (Ms = ts()) || void 0 === Ms || null === (qs = Ms.view) || void 0 === qs ? void 0 : qs.speed) && void 0 !== ss ? ss : 1
          },
          setPlaybackSpeed: ss => {
            var Ms;
            null === (Ms = ts()) || void 0 === Ms || Ms.setSpeed(ss)
          },
          play: () => {
            var ss;
            Us = !1, Zs = is(), null === (ss = ts()) || void 0 === ss || ss.play()
          },
          pause: () => {
            var ss;
            null === (ss = ts()) || void 0 === ss || ss.pause()
          },
          seekToTick: ss => {
            var Ms;
            null === (Ms = ts()) || void 0 === Ms || Ms.seek(ss, !0)
          },
          seekSettled: () => new Promise((ss => {
            const Ms = setInterval((() => {
              const qs = ts();
              null === qs ? (clearInterval(Ms), ss()) : qs.fb.includes("seek") || (clearInterval(Ms), setTimeout(ss, Fs))
            }), vs)
          })),
          isPlaying: () => {
            var ss, Ms, qs;
            return null !== Zs && null !== ts() && (!!Qs() || !Us && (null !== (ss = null === (Ms = ts()) || void 0 === Ms || null === (qs = Ms.view) || void 0 === qs ? void 0 : qs.iX) && void 0 !== ss ? ss : 0) < Gs && is() - Zs < gs)
          },
          watchPlayback: Ms => {
            const qs = ss.watchViewer((() => {
                Us ||= null !== Zs && Qs(), Ms()
              })),
              Ps = setTimeout(Ms, gs + 1);
            return () => {
              clearTimeout(Ps), qs()
            }
          },
          playbackFailure: () => {
            var ss, Ms;
            const qs = ts();
            return null === qs ? "The replay closed before the video finished." : (null !== (ss = null === (Ms = qs.view) || void 0 === Ms ? void 0 : Ms.iX) && void 0 !== ss ? ss : 0) >= Gs ? null : Us ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Os,
          closeViewer: () => {
            ss.requestViewer("close")
          },
          reopenViewer: () => {
            ss.requestViewer("open")
          },
          holdInput: bs.c
        }
      }(ss)))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);