export const id = 86;
export const ids = [80, 86, 120];
export const modules = {
  36484: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      f: () => Ps,
      g: () => zs,
      k: () => hs,
      l: () => Os
    });
    var ks = ts(91),
      os = ts(2097);
    const Es = ".bloxdreplay",
      Ps = "application/octet-stream";

    function Os() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Es}`
    }

    function zs() {
      return !(0, ks.isMobileApp)()
    }

    function hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os();
      return (0, os.c)(new Blob([ss], {
        type: Ps
      }), Cs), Cs
    }
  },
  40064: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs,
      f: () => Ds
    });
    var ks = ts(707),
      os = ts(21),
      Es = ts(11169);
    const Ps = "replayFileKeptForReload",
      Os = "replayFileKeptForReloadAt",
      zs = "replayFileKeptForReloadTab",
      hs = 3e5,
      ps = 5e3;
    async function xs(ss, Cs) {
      const ts = Date.now(),
        Es = {
          at: ts,
          bytes: ss,
          source: Cs
        },
        hs = await Promise.race([(async () => await os.f.setItem(Os, ts) && os.f.setItem(Ps, Es))(), (0, ks.S)(ps).then((() => !1))]);
      hs || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xs = {
        at: ts,
        Gx: hs
      };
      os.m.setItem(zs, xs)
    }
    async function Ds() {
      var ss;
      const Cs = os.m.getItem(zs);
      null !== Cs && os.m.removeItem(zs);
      const ts = Date.now(),
        ks = await os.f.getItem(Os),
        ps = null !== Cs && ts - Cs.at <= hs,
        xs = null !== Cs && ks === Cs.at;
      let Ds = null;
      if (null !== ks && (xs || ("number" !== typeof ks || ts - ks > hs)) && (Ds = ps && xs && Cs.Gx ? await os.f.getItem(Ps) : null, await Promise.all([os.f.removeItem(Os), os.f.removeItem(Ps)])), !ps) return null;
      if ((null === (ss = Ds) || void 0 === ss ? void 0 : ss.at) !== Cs.at) throw new Error(Es.b.replayNotKept.text);
      return {
        bytes: Ds.bytes,
        source: Ds.source
      }
    }
  },
  40049: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      e: () => Es,
      g: () => os
    });
    const ks = [9];

    function os(ss) {
      return ks.includes(ss)
    }

    function Es(ss) {
      return null !== ss && ss >= 3 && ss < ks[0]
    }
  },
  11169: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      f: () => hs,
      g: () => ps,
      h: () => zs
    });
    var ks = ts(14);
    const os = 1500,
      Es = 1e3,
      Ps = {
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
      Os = new Set(Object.values(Ps).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function zs(ss) {
      return ss instanceof Error && Os.has(ss.message) ? ss.message : void 0
    }

    function hs(ss) {
      ks.j.vx("hideBottomMessage", ss.text)
    }

    function ps(ss) {
      var Cs;
      const ts = null !== (Cs = ss.timeoutMs) && void 0 !== Cs ? Cs : "Error" === ss.type ? os : Es;
      ks.j.vx("showBottomMessage", {
        message: ss.text,
        timeoutLength: ts,
        type: ss.type
      })
    }
  },
  40079: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      g: () => os
    });
    const ks = "data-replay-ui-active",
      os = [{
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
  40088: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs,
      f: () => xs,
      g: () => ps
    });
    var ks = ts(12),
      os = ts(14),
      Es = ts(40079);

    function Ps() {
      const ss = {};
      for (const {
          group: Cs
        }
        of Es.g) ss[Cs] = !0;
      return ss
    }
    let Os = Ps();

    function zs() {
      os.j.vx("replayViewer|uiVisibilityChanged")
    }

    function hs() {
      return Os
    }

    function ps(ss, Cs) {
      Os[ss] !== Cs && (Os = {
        ...Os,
        [ss]: Cs
      }, "nametag" === ss && ks.c.set({
        areNametagsHidden: !Cs
      }), zs())
    }

    function xs() {
      Os = Ps(), ks.c.set({
        areNametagsHidden: !1
      }), zs()
    }
  },
  42442: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => bs
    });
    var ks = ts(2097),
      os = ts(1636),
      Es = ts(49),
      Ps = ts(1325),
      Os = ts.n(Ps),
      zs = ts(1766),
      hs = ts(91);
    const ps = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      xs = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Ds(ss) {
      return "webm" === ss ? ps : xs
    }

    function qs(ss) {
      for (const Cs of ss)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Cs)) return Cs;
      return null
    }

    function fs(ss) {
      return null !== qs(Ds(ss))
    }
    var Hs = ts(1516);
    const Ts = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Ms() {
      return fs("webm") ? "webm" : fs("mp4") ? "mp4" : "webm"
    }

    function ws(ss) {
      let {
        cards: Cs
      } = ss;
      return (0, Hs.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Cs.map((ss => (0, Hs.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Hs.jsx)("div", {
            className: Os()("ReplayVideoExportOptionCard", {
              Selected: ss.selected,
              Disabled: ss.disabled
            }),
            onClick: () => {
              ss.disabled || ss.onSelect()
            },
            children: (0, Hs.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Hs.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ss.label
              }), (0, Hs.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ss.description
              })]
            })
          }), ss.disabled && ss.disabledReason && (0, Hs.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ss.disabledReason
          })]
        }, ss.id)))
      })
    }
    const Xs = (0, Es.memo)((function(ss) {
      let {
        hasPlaybackMark: Cs,
        canIncludeUi: ts,
        includeUiDisabledReason: ks,
        selectionRef: os,
        closePopup: Ps
      } = ss;
      const Os = fs("webm") || fs("mp4"),
        [ps, xs] = (0, Es.useState)(Ms),
        [Ds, qs] = (0, Es.useState)(ts),
        Xs = Os && fs(ps);
      if (!Os) {
        const ss = (0, hs.isMobile)() ? "screen recording" : "OBS";
        return (0, Hs.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, Hs.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, Hs.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ss}.`
          }), (0, Hs.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, Hs.jsx)(zs.H, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                os.options = null, Ps()
              },
              children: "Close"
            })
          })]
        })
      }
      const As = Cs ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Ss = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Ds,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            qs(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Ds,
          disabled: !ts,
          disabledReason: ks,
          onSelect: () => {
            qs(!0)
          }
        }],
        us = Ts.map((ss => {
          const Cs = fs(ss.id);
          return {
            id: ss.id,
            label: ss.label,
            description: ss.description,
            selected: ps === ss.id,
            disabled: !Cs,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              xs(ss.id)
            }
          }
        }));
      return (0, Hs.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, Hs.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, Hs.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: As
        }), (0, Hs.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Hs.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Hs.jsx)(ws, {
            cards: Ss
          })]
        }), (0, Hs.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Hs.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Hs.jsx)(ws, {
            cards: us
          })]
        }), (0, Hs.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, Hs.jsx)(zs.h, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !Xs,
            onClick: () => {
              os.options = {
                format: ps,
                includeUi: ts && Ds
              }, Ps()
            },
            children: "Export"
          }), (0, Hs.jsx)(zs.H, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              os.options = null, Ps()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var As = ts(36484),
      Ss = ts(11169),
      us = ts(6727),
      ns = ts(40079),
      vs = ts(40088);
    let ls = null;

    function Vs() {
      return function() {
        const ss = (0, vs.d)();
        for (const {
            group: Cs,
            dataAttr: ts
          }
          of ns.g)
          if (ts && ss[Cs]) return !0;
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
    async function Gs(ss, Cs, ts) {
      return ss ? async function() {
        const ss = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Cs of ss.getAudioTracks()) Cs.stop(), ss.removeTrack(Cs);
        return ss
      }(): Cs().captureStream(Math.max(1, Math.round(ts)))
    }
    var as = ts(42242);
    let Fs = !1;

    function Bs(ss) {
      ss.holdInput(!1), (0, as.g)(!1)
    }
    async function bs(ss) {
      var Cs, ts;
      if ((0, as.c)() || Fs) return;
      const Es = ss();
      if (!Es) return;
      if (!(0, As.g)()) return void os.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Ss.b.appCantSave.text,
        confirmText: "OK"
      });
      Fs = !0;
      let Ps = null;
      const Os = Es.playbackMarkInTick,
        {
          canIncludeUi: zs,
          includeUiDisabledReason: hs
        } = Vs();
      try {
        Ps = await async function(ss) {
          let {
            hasPlaybackMark: Cs,
            canIncludeUi: ts,
            includeUiDisabledReason: ks
          } = ss;
          const Es = {
              options: null
            },
            Ps = os.NotificationProvider.showCustomPopup({
              body: ss => (0, Hs.jsx)(Xs, {
                hasPlaybackMark: Cs,
                canIncludeUi: ts,
                includeUiDisabledReason: ks,
                selectionRef: Es,
                closePopup: ss
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Ps.getResult() ? null : Es.options
        }({
          hasPlaybackMark: null !== Os,
          canIncludeUi: zs,
          includeUiDisabledReason: hs
        })
      } finally {
        Fs = !1
      }
      if (!Ps) return;
      const ps = null !== (Cs = null === (ts = Es.startFailure) || void 0 === ts ? void 0 : ts.call(Es)) && void 0 !== Cs ? Cs : null;
      if (null !== ps) return void os.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: ps
      });
      if (! function(ss) {
          return !(0, as.c)() && ((0, as.g)(!0), ss.holdInput(!0), !0)
        }(Es)) return;
      let xs = null;
      try {
        xs = await Gs(Ps.includeUi, (() => Es.canvas()), Es.zM)
      } catch (cs) {
        return console.error("Failed to create video stream for export", cs), Bs(Es), void os.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: cs instanceof Error ? cs.message : "Could not start capture."
        })
      }
      let fs = null;
      const Ts = [];
      let Ms = null,
        ws = null;
      try {
        var ns, vs, bs;
        fs = Es.playbackSpeed(), Es.closeViewer(), Es.setPlaybackSpeed(1), Es.pause(), Es.seekToTick(null !== Os && void 0 !== Os ? Os : 0);
        const ss = await async function() {
          const ss = us.Howler.masterGain;
          if (!us.Howler.ctx || !ss) return null;
          await us.Howler.ctx.resume();
          const Cs = us.Howler.ctx.createMediaStreamDestination();
          ss.connect(Cs), ls = Cs;
          const [ts] = Cs.stream.getAudioTracks();
          return null !== ts && void 0 !== ts ? ts : null
        }();
        ws = new MediaStream;
        for (const ks of xs.getVideoTracks()) ws.addTrack(ks);
        ss && ws.addTrack(ss);
        const Cs = function(ss) {
          const Cs = qs(Ds(ss));
          if (!Cs) throw new Error(`No MediaRecorder mime type available for ${ss}`);
          return Cs
        }(Ps.format);
        Ms = new MediaRecorder(ws, {
          mimeType: Cs,
          videoBitsPerSecond: 8e6
        }), Ms.ondataavailable = ss => {
          ss.data.size > 0 && Ts.push(ss.data)
        };
        const ts = new Promise((ss => {
          Ms.onstop = () => {
            ss()
          }
        }));
        await (null === (ns = Es.seekSettled) || void 0 === ns ? void 0 : ns.call(Es));
        const [zs] = xs.getVideoTracks();
        Ms.start(250), Es.play();
        const hs = await
        function(ss, Cs, ts) {
          return new Promise((ks => {
            let os = !1;
            const Es = ss => {
                os || (os = !0, Os(), Cs.removeEventListener("ended", Ps), ks(ss))
              },
              Ps = () => {
                Es("captureLost")
              },
              Os = ss.watchPlayback((() => {
                ss.isPlaying() || Es("completed")
              }));
            Cs.addEventListener("ended", Ps), ts.onerror = () => {
              Es("recorderError")
            }, "ended" !== Cs.readyState ? ss.isPlaying() || Es("completed") : Es("captureLost")
          }))
        }(Es, zs, Ms);
        if (Es.pause(), "inactive" !== Ms.state && Ms.stop(), await ts, "captureLost" === hs) return void os.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === hs) return void os.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const ps = null !== (vs = null === (bs = Es.playbackFailure) || void 0 === bs ? void 0 : bs.call(Es)) && void 0 !== vs ? vs : null;
        if (null !== ps) return void os.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${ps} Nothing was saved.`
        });
        const Hs = new Blob(Ts, {
          type: Cs
        });
        Hs.size > 0 ? (0, ks.c)(Hs, function(ss, Cs) {
          const ts = function(ss) {
            return "mp4" === ss ? "mp4" : "webm"
          }(Cs);
          if (ss) return `${ss.replace(/\.bloxdreplay$/i,"")}.${ts}`;
          return `bloxd-replay-${Date.now()}.${ts}`
        }(Es.fileName(), Ps.format)) : os.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (cs) {
        console.error("Replay video export failed", cs), os.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: cs instanceof Error ? cs.message : "Something went wrong while exporting."
        })
      } finally {
        if (Ms && "inactive" !== Ms.state) try {
          Ms.stop()
        } catch (cs) {
          console.error("Failed to stop MediaRecorder", cs)
        }! function() {
          const ss = us.Howler.masterGain;
          if (ls && ss) {
            try {
              ss.disconnect(ls)
            } catch (cs) {
              console.error("Failed to disconnect Howler export tee", cs)
            }
            ls = null
          } else ls = null
        }();
        for (const ss of xs.getTracks()) ss.stop();
        if (ws)
          for (const ss of ws.getTracks()) ss.stop();
        null !== fs && Es.setPlaybackSpeed(fs), Es.pause(), Bs(Es), Es.reopenViewer()
      }
    }
  },
  6727: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Howl: () => os.Howl,
      Howler: () => os.Howler,
      howlerOutput: () => zs,
      musicOutput: () => As,
      readyAudioContext: () => Ss,
      whenAudioOutput: () => Ts
    });
    var ks, os = ts(6731),
      Es = ts(5368),
      Ps = ts(6144);
    const Os = os.Howler,
      zs = Os;

    function hs() {
      var ss, Cs;
      if (Os.ctx || !Os.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ps.k)()) return;
      const ts = navigator.audioSession;
      let ks;
      "auto" === (null === ts || void 0 === ts ? void 0 : ts.type) && (ts.type = "ambient");
      try {
        ks = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const os = ks.createGain();
      os.gain.setValueAtTime(Os._muted ? 0 : null !== (ss = Os._volume) && void 0 !== ss ? ss : 1, ks.currentTime), os.connect(ks.destination), Os.ctx = ks, Os.masterGain = os, null === (Cs = Os._setup) || void 0 === Cs || Cs.call(Os)
    }
    Os._mobileUnloaded = !0;
    const ps = Os.volume.bind(os.Howler);
    Os.volume = function() {
      return hs(), ps(...arguments)
    };
    const xs = Os.mute.bind(os.Howler);
    Os.mute = ss => (hs(), xs(ss));
    const Ds = os.Howl.prototype,
      qs = Ds.init;
    Ds.init = function(ss) {
      return hs(), qs.call(this, ss)
    };
    let fs = [];
    const Hs = Os._setup;

    function Ts(ss) {
      Os.ctx && Os.masterGain ? ss() : fs.push(ss)
    }

    function Ms() {
      for (; Os._html5AudioPool.length < Os.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, Os._releaseHtml5Audio(ss)
      }
      for (const Cs of Os._howls)
        if (!Cs._webAudio)
          for (const ts of Cs._getSoundIds()) {
            var ss;
            const ks = null === (ss = Cs._soundById(ts)) || void 0 === ss ? void 0 : ss._node;
            ks && !ks._unlocked && (ks._unlocked = !0, ks.load())
          }
    }
    Os._setup = function() {
      if (null === Hs || void 0 === Hs || Hs.call(this), Os.ctx && Os.masterGain && fs.length > 0) {
        const Cs = fs;
        fs = [];
        for (const ts of Cs) try {
          ts()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, Ps.k)() && (Os._unlockAudio = () => {
      const ss = Os.ctx;
      if (Os._audioUnlocked || !ss) return;
      Os.autoUnlock = !1;
      const Cs = ss.createBuffer(1, 1, 22050);
      Os._scratchBuffer = Cs;
      const ts = new AbortController;
      let ks = "afterPaint";
      const os = () => {
          var ks;
          if (Os._audioUnlocked) return;
          null === (ks = Os._autoResume) || void 0 === ks || ks.call(Os);
          const os = ss.createBufferSource();
          os.buffer = Cs, os.connect(ss.destination), os.start(0), ss.resume().catch((() => {})), os.onended = () => {
            os.disconnect(0), Os._audioUnlocked = !0, ts.abort();
            for (const ss of Os._howls) ss._emit("unlock")
          }
        },
        zs = () => {
          Ms(), os()
        },
        hs = Cs => {
          if (Ms(), "inTap" === ks) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), os()
          } else "afterPaint" === ks && (ks = "queued", (0, Es.b)(Cs.timeStamp, (() => {
            ks = "inTap", os()
          })))
        };
      for (const Es of ["touchstart", "touchend"]) document.addEventListener(Es, zs, {
        capture: !0,
        signal: ts.signal
      });
      for (const Es of Ps.c) document.addEventListener(Es, hs, {
        capture: !0,
        signal: ts.signal
      })
    });
    let ws = 0;
    const Xs = null === (ks = Os._autoSuspend) || void 0 === ks ? void 0 : ks.bind(os.Howler);

    function As() {
      Ss();
      const {
        ctx: ss,
        masterGain: Cs
      } = Os;
      return ss && Cs ? {
        ctx: ss,
        destination: Cs,
        holdAwake: ss => {
          var Cs, ts;
          (ws += ss ? 1 : -1, ss) ? null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os): null === (ts = Os._autoSuspend) || void 0 === ts || ts.call(Os)
        },
        sleep: () => {
          var Cs;
          if (ws > 0 || "suspending" === Os.state || "running" !== ss.state) return;
          Os._suspendTimer && (clearTimeout(Os._suspendTimer), Os._suspendTimer = null), null === (Cs = Os._autoSuspend) || void 0 === Cs || Cs.call(Os);
          const ts = Os._suspendTimer;
          if (null === ts || void 0 === ts) return;
          clearTimeout(ts), Os._suspendTimer = null, Os.state = "suspending";
          const ks = () => {
            var ss, Cs;
            (Os.state = "suspended", Os._resumeAfterSuspend) && (delete Os._resumeAfterSuspend, null === (ss = Os._autoResume) || void 0 === ss || ss.call(Os), null === (Cs = Os._autoSuspend) || void 0 === Cs || Cs.call(Os))
          };
          ss.suspend().then(ks, ks)
        },
        wake: () => {
          var Cs;
          "running" !== ss.state && (null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os), ss.resume().catch((() => {})))
        }
      } : null
    }

    function Ss() {
      var ss;
      (Os.volume(), Os.ctx && Os.autoUnlock) && (null === (ss = Os._unlockAudio) || void 0 === ss || ss.call(Os))
    }
    Xs && (Os._autoSuspend = () => ws > 0 ? os.Howler : Xs())
  },
  53939: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      i: () => os
    });
    const ks = ["recording", "freecam", "keyframe"];

    function os() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  67135: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      HOLD_TIMEOUT_MS: () => hs,
      ReplayViewer: () => xs
    });
    var ks = ts(11169),
      os = ts(40064),
      Es = ts(40049),
      Ps = ts(40088),
      Os = ts(6656),
      zs = ts(53939);
    const hs = 1e4,
      ps = new Set(["Wf"]);
    class xs {
      constructor(ss) {
        var Cs;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Cs = ss.now) && void 0 !== Cs ? Cs : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Os.zd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get hO() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? ks.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, Cs) {
        var ts, Es, Ps, zs;
        const {
          client: hs
        } = this.deps;
        if (!this.playback) {
          if (!hs.setPlayback(!0)) throw new Error(ks.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const ps = this.epoch;
        let xs;
        try {
          xs = await hs.open(ss, (() => (0, os.c)(ss, Cs)))
        } finally {
          this.loadingOpens--
        }
        if (ps !== this.epoch && "reloading" !== xs) throw new Error(ks.b.coreStopped.text);
        if ("opening" !== xs) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case Os.pd.ModuleTrap:
                return ks.b.coreStopped;
              case Os.pd.ModuleLoad:
                return ks.b.viewerLoadFailed;
              case Os.pd.TooLarge:
                return ks.b.cantOpen
            }
          }(xs);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(ks.b.saveClosed.text)), this.fileName = null !== (ts = null !== (Es = Cs.fileName) && void 0 !== Es ? Es : null === (Ps = Cs.fileHandle) || void 0 === Ps ? void 0 : Ps.name) && void 0 !== ts ? ts : null, this.fileHandle = null !== (zs = Cs.fileHandle) && void 0 !== zs ? zs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, Cs) => {
          this.pendingOpen = {
            resolve: ss,
            reject: Cs
          }
        }))
      }
      play() {
        this.holds.has("Wf") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Wf")
      }
      seek(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = this.lastView;
        null !== ts && (Cs || ss < ts.kD) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, Cs)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== Os.zd.None && this.setCameraMode(zs.e[(zs.e.indexOf(ss.cameraMode) + 1) % zs.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, Cs) {
        this.edited(this.deps.client.moveKeyframe(ss, Cs))
      }
      deleteKeyframes(ss, Cs) {
        this.edited(this.deps.client.deleteKeyframes(ss, Cs))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, Cs) {
        return !(Cs <= ss) && (null !== this.pendingSave ? (this.deps.notify(ks.b.saveBusy), !1) : !!this.deps.client.crop(ss, Cs) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(ks.b.saveBusy.text)) : new Promise(((ss, Cs) => {
          const ts = {
            resolve: ss,
            reject: Cs
          };
          this.pendingSave = ts, this.editsAtSave = this.edits, this.deps.client.save((0, zs.i)()).then((ss => {
            this.pendingSave === ts && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === ts && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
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
      markSaved(ss, Cs) {
        var ts, ks;
        this.fileHandle = ss, this.fileName = null !== (ts = null !== (ks = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== ks ? ks : Cs) && void 0 !== ts ? ts : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(ks.b.coreStopped.text)), this.rejectSave(new Error(ks.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, Cs, ts;
        const ks = this.deps.client.view(),
          os = ks !== this.lastView;
        this.lastView = ks, this.opening && null !== ks && ks.state !== Os.zd.None && ks.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ps.f)()), this.cropAsked ? (this.cropAsked = !1, null !== ks && ks.state === Os.zd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== ks && ks.state !== Os.zd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Es = 0 === this.settleFrames && 0 === (null !== (ss = null === (Cs = (ts = this.deps).meshPending) || void 0 === Cs ? void 0 : Cs.call(ts)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Es && this.release("opening"), this.holds.has("seek") && Es && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Es && this.release("crop");
        const zs = this.now();
        for (const [Ps, Os] of this.holds) !ps.has(Ps) && zs - Os >= hs && this.release(Ps);
        this.saveRefused && !this.cropping && this.saveFailed(!1), os && this.deps.onChange()
      }
      cropped() {
        (0, Ps.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case Os.pd.TooLarge:
            break;
          case Os.pd.Open:
          case Os.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Cs = (0, Es.e)(ss.version) ? ks.b.replayTooOld : ks.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Cs), this.settleOpen(new Error(Cs.text));
            break
          }
          case Os.pd.Crop:
            if (ss.code === Os.md.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(ks.b.cropFailed);
            break;
          case Os.pd.ModuleTrap:
          case Os.pd.ModuleLoad:
          case Os.pd.Port:
            this.moduleEnded(ss.reason === Os.pd.ModuleTrap ? ks.b.coreStopped : ks.b.cantOpen);
            break;
          case Os.pd.NotLive:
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
        const Cs = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Cs || void 0 === Cs || Cs.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? ks.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(ks.b.cropBusy.text)) : this.deps.notify(ks.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const Cs = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === Cs || void 0 === Cs || Cs.resolve() : null === Cs || void 0 === Cs || Cs.reject(ss)
      }
      rejectSave(ss) {
        const Cs = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Cs || void 0 === Cs || Cs.reject(ss)
      }
      hold(ss) {
        const Cs = 0 === this.holds.size;
        this.holds.set(ss, this.now()), Cs && this.deps.setHoldDraws(!0)
      }
      release(ss) {
        this.holds.delete(ss) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  67126: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      MESH_TAIL_MS: () => hs,
      PLAY_START_TIMEOUT_MS: () => Os,
      startWasmReplayVideoExport: () => xs
    });
    var ks = ts(42442),
      os = ts(67135),
      Es = ts(6656),
      Ps = ts(3821);
    const Os = os.HOLD_TIMEOUT_MS + 5e3,
      zs = 50,
      hs = 200;

    function ps(ss) {
      var Cs;
      return (null === (Cs = ss.view) || void 0 === Cs ? void 0 : Cs.state) === Es.zd.Cropping || ss.hO.includes("crop")
    }

    function xs(ss) {
      return (0, ks.e)((() => function(ss) {
        var Cs, ts, ks, os, xs, Ds;
        const qs = ss.viewer(),
          fs = null !== (Cs = null === qs || void 0 === qs ? void 0 : qs.view) && void 0 !== Cs ? Cs : null,
          Hs = ss.canvas();
        if (!qs || !fs || fs.state === Es.zd.None || 0 === fs.totalTicks || !Hs || ps(qs)) return null;
        const Ts = null !== (ts = ss.now) && void 0 !== ts ? ts : () => performance.now(),
          Ms = qs.id,
          ws = () => {
            const Cs = ss.viewer();
            return Cs === qs && Cs.id === Ms && Cs.isOpen ? Cs : null
          },
          Xs = Math.min(null !== (ks = null === (os = fs.mark) || void 0 === os ? void 0 : os.outTick) && void 0 !== ks ? ks : 1 / 0, fs.totalTicks - 1);
        let As = null,
          Ss = !1;
        const us = () => {
          var ss, Cs;
          return (null === (ss = ws()) || void 0 === ss || null === (Cs = ss.view) || void 0 === Cs ? void 0 : Cs.state) === Es.zd.Playing
        };
        return {
          zM: Es.Ld,
          playbackMarkInTick: null !== (xs = null === (Ds = fs.mark) || void 0 === Ds ? void 0 : Ds.inTick) && void 0 !== xs ? xs : null,
          startFailure: () => {
            const ss = ws();
            return null === ss ? "Another replay opened. Export it again from there." : ps(ss) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = ws()) || void 0 === Cs ? void 0 : Cs.fileName) && void 0 !== ss ? ss : null
          },
          playbackSpeed: () => {
            var ss, Cs, ts;
            return null !== (ss = null === (Cs = ws()) || void 0 === Cs || null === (ts = Cs.view) || void 0 === ts ? void 0 : ts.speed) && void 0 !== ss ? ss : 1
          },
          setPlaybackSpeed: ss => {
            var Cs;
            null === (Cs = ws()) || void 0 === Cs || Cs.setSpeed(ss)
          },
          play: () => {
            var ss;
            Ss = !1, As = Ts(), null === (ss = ws()) || void 0 === ss || ss.play()
          },
          pause: () => {
            var ss;
            null === (ss = ws()) || void 0 === ss || ss.pause()
          },
          seekToTick: ss => {
            var Cs;
            null === (Cs = ws()) || void 0 === Cs || Cs.seek(ss, !0)
          },
          seekSettled: () => new Promise((ss => {
            const Cs = setInterval((() => {
              const ts = ws();
              null === ts ? (clearInterval(Cs), ss()) : ts.hO.includes("seek") || (clearInterval(Cs), setTimeout(ss, hs))
            }), zs)
          })),
          isPlaying: () => {
            var ss, Cs, ts;
            return null !== As && null !== ws() && (!!us() || !Ss && (null !== (ss = null === (Cs = ws()) || void 0 === Cs || null === (ts = Cs.view) || void 0 === ts ? void 0 : ts.kD) && void 0 !== ss ? ss : 0) < Xs && Ts() - As < Os)
          },
          watchPlayback: Cs => {
            const ts = ss.watchViewer((() => {
                Ss ||= null !== As && us(), Cs()
              })),
              ks = setTimeout(Cs, Os + 1);
            return () => {
              clearTimeout(ks), ts()
            }
          },
          playbackFailure: () => {
            var ss, Cs;
            const ts = ws();
            return null === ts ? "The replay closed before the video finished." : (null !== (ss = null === (Cs = ts.view) || void 0 === Cs ? void 0 : Cs.kD) && void 0 !== ss ? ss : 0) >= Xs ? null : Ss ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Hs,
          closeViewer: () => {
            ss.requestViewer("close")
          },
          reopenViewer: () => {
            ss.requestViewer("open")
          },
          holdInput: Ps.e
        }
      }(ss)))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);