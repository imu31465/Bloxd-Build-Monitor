export const id = 88;
export const ids = [82, 88, 123];
export const modules = {
  37283: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      g: () => Es,
      i: () => bs,
      j: () => os,
      l: () => Ks
    });
    var us = Gs(100),
      ns = Gs(2110);
    const cs = ".bloxdreplay",
      Es = "application/octet-stream";

    function Ks() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${cs}`
    }

    function bs() {
      return !(0, us.isMobileApp)()
    }

    function os(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks();
      return (0, ns.b)(new Blob([ss], {
        type: Es
      }), ws), ws
    }
  },
  40969: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us,
      g: () => Ps
    });
    var us = Gs(701),
      ns = Gs(41),
      cs = Gs(11531);
    const Es = "replayFileKeptForReload",
      Ks = "replayFileKeptForReloadAt",
      bs = "replayFileKeptForReloadTab",
      os = 3e5,
      Zs = 5e3;
    async function Us(ss, ws) {
      const Gs = Date.now(),
        cs = {
          at: Gs,
          bytes: ss,
          source: ws
        },
        os = await Promise.race([(async () => await ns.e.setItem(Ks, Gs) && ns.e.setItem(Es, cs))(), (0, us.R)(Zs).then((() => !1))]);
      os || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Us = {
        at: Gs,
        Uo: os
      };
      ns.h.setItem(bs, Us)
    }
    async function Ps() {
      var ss;
      const ws = ns.h.getItem(bs);
      null !== ws && ns.h.removeItem(bs);
      const Gs = Date.now(),
        us = await ns.e.getItem(Ks),
        Zs = null !== ws && Gs - ws.at <= os,
        Us = null !== ws && us === ws.at;
      let Ps = null;
      if (null !== us && (Us || ("number" !== typeof us || Gs - us > os)) && (Ps = Zs && Us && ws.Uo ? await ns.e.getItem(Es) : null, await Promise.all([ns.e.removeItem(Ks), ns.e.removeItem(Es)])), !Zs) return null;
      if ((null === (ss = Ps) || void 0 === ss ? void 0 : ss.at) !== ws.at) throw new Error(cs.e.replayNotKept.text);
      return {
        bytes: Ps.bytes,
        source: Ps.source
      }
    }
  },
  40957: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      g: () => cs,
      k: () => ns
    });
    const us = [9];

    function ns(ss) {
      return us.includes(ss)
    }

    function cs(ss) {
      return null !== ss && ss >= 3 && ss < us[0]
    }
  },
  11531: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => os,
      j: () => Zs,
      n: () => bs
    });
    var us = Gs(25);
    const ns = 1500,
      cs = 1e3,
      Es = {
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
      Ks = new Set(Object.values(Es).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function bs(ss) {
      return ss instanceof Error && Ks.has(ss.message) ? ss.message : void 0
    }

    function os(ss) {
      us.j.bo("hideBottomMessage", ss.text)
    }

    function Zs(ss) {
      var ws;
      const Gs = null !== (ws = ss.timeoutMs) && void 0 !== ws ? ws : "Error" === ss.type ? ns : cs;
      us.j.bo("showBottomMessage", {
        message: ss.text,
        timeoutLength: Gs,
        type: ss.type
      })
    }
  },
  40984: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      h: () => ns
    });
    const us = "data-replay-ui-active",
      ns = [{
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
  40988: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      h: () => Us,
      k: () => Zs
    });
    var us = Gs(22),
      ns = Gs(25),
      cs = Gs(40984);

    function Es() {
      const ss = {};
      for (const {
          group: ws
        }
        of cs.h) ss[ws] = !0;
      return ss
    }
    let Ks = Es();

    function bs() {
      ns.j.bo("replayViewer|uiVisibilityChanged")
    }

    function os() {
      return Ks
    }

    function Zs(ss, ws) {
      Ks[ss] !== ws && (Ks = {
        ...Ks,
        [ss]: ws
      }, "nametag" === ss && us.e.set({
        areNametagsHidden: !ws
      }), bs())
    }

    function Us() {
      Ks = Es(), us.e.set({
        areNametagsHidden: !1
      }), bs()
    }
  },
  43305: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Hs
    });
    var us = Gs(2110),
      ns = Gs(1618),
      cs = Gs(67),
      Es = Gs(1294),
      Ks = Gs.n(Es),
      bs = Gs(1733),
      os = Gs(100);
    const Zs = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Us = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Ps(ss) {
      return "webm" === ss ? Zs : Us
    }

    function xs(ss) {
      for (const ws of ss)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(ws)) return ws;
      return null
    }

    function qs(ss) {
      return null !== xs(Ps(ss))
    }
    var ks = Gs(1481);
    const Qs = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Ms() {
      return qs("webm") ? "webm" : qs("mp4") ? "mp4" : "webm"
    }

    function ls(ss) {
      let {
        cards: ws
      } = ss;
      return (0, ks.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: ws.map((ss => (0, ks.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, ks.jsx)("div", {
            className: Ks()("ReplayVideoExportOptionCard", {
              Selected: ss.selected,
              Disabled: ss.disabled
            }),
            onClick: () => {
              ss.disabled || ss.onSelect()
            },
            children: (0, ks.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, ks.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ss.label
              }), (0, ks.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ss.description
              })]
            })
          }), ss.disabled && ss.disabledReason && (0, ks.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ss.disabledReason
          })]
        }, ss.id)))
      })
    }
    const Cs = (0, cs.memo)((function(ss) {
      let {
        hasPlaybackMark: ws,
        canIncludeUi: Gs,
        includeUiDisabledReason: us,
        selectionRef: ns,
        closePopup: Es
      } = ss;
      const Ks = qs("webm") || qs("mp4"),
        [Zs, Us] = (0, cs.useState)(Ms),
        [Ps, xs] = (0, cs.useState)(Gs),
        Cs = Ks && qs(Zs);
      if (!Ks) {
        const ss = (0, os.isMobile)() ? "screen recording" : "OBS";
        return (0, ks.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, ks.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, ks.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ss}.`
          }), (0, ks.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, ks.jsx)(bs.X, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                ns.options = null, Es()
              },
              children: "Close"
            })
          })]
        })
      }
      const ms = ws ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        gs = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Ps,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            xs(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Ps,
          disabled: !Gs,
          disabledReason: us,
          onSelect: () => {
            xs(!0)
          }
        }],
        rs = Qs.map((ss => {
          const ws = qs(ss.id);
          return {
            id: ss.id,
            label: ss.label,
            description: ss.description,
            selected: Zs === ss.id,
            disabled: !ws,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Us(ss.id)
            }
          }
        }));
      return (0, ks.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, ks.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, ks.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: ms
        }), (0, ks.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ks.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, ks.jsx)(ls, {
            cards: gs
          })]
        }), (0, ks.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ks.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, ks.jsx)(ls, {
            cards: rs
          })]
        }), (0, ks.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, ks.jsx)(bs.q, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !Cs,
            onClick: () => {
              ns.options = {
                format: Zs,
                includeUi: Gs && Ps
              }, Es()
            },
            children: "Export"
          }), (0, ks.jsx)(bs.X, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              ns.options = null, Es()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var ms = Gs(37283),
      gs = Gs(11531),
      rs = Gs(7143),
      Ds = Gs(40984),
      ys = Gs(40988);
    let Fs = null;

    function zs() {
      return function() {
        const ss = (0, ys.e)();
        for (const {
            group: ws,
            dataAttr: Gs
          }
          of Ds.h)
          if (Gs && ss[ws]) return !0;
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
    async function Os(ss, ws, Gs) {
      return ss ? async function() {
        const ss = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const ws of ss.getAudioTracks()) ws.stop(), ss.removeTrack(ws);
        return ss
      }(): ws().captureStream(Math.max(1, Math.round(Gs)))
    }
    var Is = Gs(43128);
    let es = !1;

    function Bs(ss) {
      ss.holdInput(!1), (0, Is.g)(!1)
    }
    async function Hs(ss) {
      var ws, Gs;
      if ((0, Is.e)() || es) return;
      const cs = ss();
      if (!cs) return;
      if (!(0, ms.i)()) return void ns.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: gs.e.appCantSave.text,
        confirmText: "OK"
      });
      es = !0;
      let Es = null;
      const Ks = cs.playbackMarkInTick,
        {
          canIncludeUi: bs,
          includeUiDisabledReason: os
        } = zs();
      try {
        Es = await async function(ss) {
          let {
            hasPlaybackMark: ws,
            canIncludeUi: Gs,
            includeUiDisabledReason: us
          } = ss;
          const cs = {
              options: null
            },
            Es = ns.NotificationProvider.showCustomPopup({
              body: ss => (0, ks.jsx)(Cs, {
                hasPlaybackMark: ws,
                canIncludeUi: Gs,
                includeUiDisabledReason: us,
                selectionRef: cs,
                closePopup: ss
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Es.getResult() ? null : cs.options
        }({
          hasPlaybackMark: null !== Ks,
          canIncludeUi: bs,
          includeUiDisabledReason: os
        })
      } finally {
        es = !1
      }
      if (!Es) return;
      const Zs = null !== (ws = null === (Gs = cs.startFailure) || void 0 === Gs ? void 0 : Gs.call(cs)) && void 0 !== ws ? ws : null;
      if (null !== Zs) return void ns.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Zs
      });
      if (! function(ss) {
          return !(0, Is.e)() && ((0, Is.g)(!0), ss.holdInput(!0), !0)
        }(cs)) return;
      let Us = null;
      try {
        Us = await Os(Es.includeUi, (() => cs.canvas()), cs.bk)
      } catch (Ts) {
        return console.error("Failed to create video stream for export", Ts), Bs(cs), void ns.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Ts instanceof Error ? Ts.message : "Could not start capture."
        })
      }
      let qs = null;
      const Qs = [];
      let Ms = null,
        ls = null;
      try {
        var Ds, ys, Hs;
        qs = cs.playbackSpeed(), cs.closeViewer(), cs.setPlaybackSpeed(1), cs.pause(), cs.seekToTick(null !== Ks && void 0 !== Ks ? Ks : 0);
        const ss = await async function() {
          const ss = rs.Howler.masterGain;
          if (!rs.Howler.ctx || !ss) return null;
          await rs.Howler.ctx.resume();
          const ws = rs.Howler.ctx.createMediaStreamDestination();
          ss.connect(ws), Fs = ws;
          const [Gs] = ws.stream.getAudioTracks();
          return null !== Gs && void 0 !== Gs ? Gs : null
        }();
        ls = new MediaStream;
        for (const us of Us.getVideoTracks()) ls.addTrack(us);
        ss && ls.addTrack(ss);
        const ws = function(ss) {
          const ws = xs(Ps(ss));
          if (!ws) throw new Error(`No MediaRecorder mime type available for ${ss}`);
          return ws
        }(Es.format);
        Ms = new MediaRecorder(ls, {
          mimeType: ws,
          videoBitsPerSecond: 8e6
        }), Ms.ondataavailable = ss => {
          ss.data.size > 0 && Qs.push(ss.data)
        };
        const Gs = new Promise((ss => {
          Ms.onstop = () => {
            ss()
          }
        }));
        await (null === (Ds = cs.seekSettled) || void 0 === Ds ? void 0 : Ds.call(cs));
        const [bs] = Us.getVideoTracks();
        Ms.start(250), cs.play();
        const os = await
        function(ss, ws, Gs) {
          return new Promise((us => {
            let ns = !1;
            const cs = ss => {
                ns || (ns = !0, Ks(), ws.removeEventListener("ended", Es), us(ss))
              },
              Es = () => {
                cs("captureLost")
              },
              Ks = ss.watchPlayback((() => {
                ss.isPlaying() || cs("completed")
              }));
            ws.addEventListener("ended", Es), Gs.onerror = () => {
              cs("recorderError")
            }, "ended" !== ws.readyState ? ss.isPlaying() || cs("completed") : cs("captureLost")
          }))
        }(cs, bs, Ms);
        if (cs.pause(), "inactive" !== Ms.state && Ms.stop(), await Gs, "captureLost" === os) return void ns.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === os) return void ns.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Zs = null !== (ys = null === (Hs = cs.playbackFailure) || void 0 === Hs ? void 0 : Hs.call(cs)) && void 0 !== ys ? ys : null;
        if (null !== Zs) return void ns.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Zs} Nothing was saved.`
        });
        const ks = new Blob(Qs, {
          type: ws
        });
        ks.size > 0 ? (0, us.b)(ks, function(ss, ws) {
          const Gs = function(ss) {
            return "mp4" === ss ? "mp4" : "webm"
          }(ws);
          if (ss) return `${ss.replace(/\.bloxdreplay$/i,"")}.${Gs}`;
          return `bloxd-replay-${Date.now()}.${Gs}`
        }(cs.fileName(), Es.format)) : ns.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Ts) {
        console.error("Replay video export failed", Ts), ns.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Ts instanceof Error ? Ts.message : "Something went wrong while exporting."
        })
      } finally {
        if (Ms && "inactive" !== Ms.state) try {
          Ms.stop()
        } catch (Ts) {
          console.error("Failed to stop MediaRecorder", Ts)
        }! function() {
          const ss = rs.Howler.masterGain;
          if (Fs && ss) {
            try {
              ss.disconnect(Fs)
            } catch (Ts) {
              console.error("Failed to disconnect Howler export tee", Ts)
            }
            Fs = null
          } else Fs = null
        }();
        for (const ss of Us.getTracks()) ss.stop();
        if (ls)
          for (const ss of ls.getTracks()) ss.stop();
        null !== qs && cs.setPlaybackSpeed(qs), cs.pause(), Bs(cs), cs.reopenViewer()
      }
    }
  },
  7143: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Howl: () => ns.Howl,
      Howler: () => ns.Howler,
      howlerOutput: () => bs,
      howlerResumed: () => Ds,
      musicOutput: () => ms,
      readyAudioContext: () => Fs,
      resumeHowler: () => rs,
      whenAudioOutput: () => Qs
    });
    var us, ns = Gs(7147),
      cs = Gs(5767),
      Es = Gs(6523);
    const Ks = ns.Howler,
      bs = Ks;

    function os() {
      var ss, ws;
      if (Ks.ctx || !Ks.usingWebAudio || "undefined" === typeof AudioContext || !(0, Es.l)()) return;
      const Gs = navigator.audioSession;
      let us;
      "auto" === (null === Gs || void 0 === Gs ? void 0 : Gs.type) && (Gs.type = "ambient");
      try {
        us = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ns = us.createGain();
      ns.gain.setValueAtTime(Ks._muted ? 0 : null !== (ss = Ks._volume) && void 0 !== ss ? ss : 1, us.currentTime), ns.connect(us.destination), Ks.ctx = us, Ks.masterGain = ns, null === (ws = Ks._setup) || void 0 === ws || ws.call(Ks)
    }
    Ks._mobileUnloaded = !0;
    const Zs = Ks.volume.bind(ns.Howler);
    Ks.volume = function() {
      return os(), Zs(...arguments)
    };
    const Us = Ks.mute.bind(ns.Howler);
    Ks.mute = ss => (os(), Us(ss));
    const Ps = ns.Howl.prototype,
      xs = Ps.init;
    Ps.init = function(ss) {
      return os(), xs.call(this, ss)
    };
    let qs = [];
    const ks = Ks._setup;

    function Qs(ss) {
      Ks.ctx && Ks.masterGain ? ss() : qs.push(ss)
    }

    function Ms() {
      for (; Ks._html5AudioPool.length < Ks.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, Ks._releaseHtml5Audio(ss)
      }
      for (const ws of Ks._howls)
        if (!ws._webAudio)
          for (const Gs of ws._getSoundIds()) {
            var ss;
            const us = null === (ss = ws._soundById(Gs)) || void 0 === ss ? void 0 : ss._node;
            us && !us._unlocked && (us._unlocked = !0, us.load())
          }
    }
    Ks._setup = function() {
      if (null === ks || void 0 === ks || ks.call(this), Ks.ctx && Ks.masterGain && qs.length > 0) {
        const ws = qs;
        qs = [];
        for (const Gs of ws) try {
          Gs()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, Es.l)() && (Ks._unlockAudio = () => {
      const ss = Ks.ctx;
      if (Ks._audioUnlocked || !ss) return;
      Ks.autoUnlock = !1;
      const ws = ss.createBuffer(1, 1, 22050);
      Ks._scratchBuffer = ws;
      const Gs = new AbortController;
      let us = "afterPaint";
      const ns = () => {
          var us;
          if (Ks._audioUnlocked) return;
          null === (us = Ks._autoResume) || void 0 === us || us.call(Ks);
          const ns = ss.createBufferSource();
          ns.buffer = ws, ns.connect(ss.destination), ns.start(0), ss.resume().catch((() => {})), ns.onended = () => {
            ns.disconnect(0), Ks._audioUnlocked = !0, Gs.abort();
            for (const ss of Ks._howls) ss._emit("unlock")
          }
        },
        bs = () => {
          Ms(), ns()
        },
        os = ws => {
          if (Ms(), "inTap" === us) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ns()
          } else "afterPaint" === us && (us = "queued", (0, cs.b)(ws.timeStamp, (() => {
            us = "inTap", ns()
          })))
        };
      for (const cs of ["touchstart", "touchend"]) document.addEventListener(cs, bs, {
        capture: !0,
        signal: Gs.signal
      });
      for (const cs of Es.d) document.addEventListener(cs, os, {
        capture: !0,
        signal: Gs.signal
      })
    });
    let ls = 0;
    const Cs = null === (us = Ks._autoSuspend) || void 0 === us ? void 0 : us.bind(ns.Howler);

    function ms() {
      Fs();
      const {
        ctx: ss,
        masterGain: ws
      } = Ks;
      return ss && ws ? {
        ctx: ss,
        destination: ws,
        holdAwake: ss => {
          var ws, Gs;
          (ls += ss ? 1 : -1, ss) ? null === (ws = Ks._autoResume) || void 0 === ws || ws.call(Ks): null === (Gs = Ks._autoSuspend) || void 0 === Gs || Gs.call(Ks)
        },
        sleep: () => {
          var ws;
          if (ls > 0 || "suspending" === Ks.state || "running" !== ss.state) return;
          gs(), null === (ws = Ks._autoSuspend) || void 0 === ws || ws.call(Ks);
          const Gs = Ks._suspendTimer;
          if (null === Gs || void 0 === Gs) return;
          clearTimeout(Gs), Ks._suspendTimer = null, Ks.state = "suspending";
          const us = () => {
            var ss, ws;
            (Ks.state = "suspended", Ks._resumeAfterSuspend) && (delete Ks._resumeAfterSuspend, null === (ss = Ks._autoResume) || void 0 === ss || ss.call(Ks), null === (ws = Ks._autoSuspend) || void 0 === ws || ws.call(Ks))
          };
          ss.suspend().then(us, us)
        },
        wake: rs
      } : null
    }

    function gs() {
      Ks._suspendTimer && (clearTimeout(Ks._suspendTimer), Ks._suspendTimer = null)
    }

    function rs() {
      const ss = Ks.ctx;
      if (ss && "running" !== ss.state) {
        if ("suspending" === Ks.state) return Ks._resumeAfterSuspend = !0, void ss.resume().catch((() => {}));
        gs(), ss.resume().then(ys, (() => {}))
      }
    }

    function Ds() {
      "suspending" !== Ks.state ? ys() : Ks._resumeAfterSuspend = !0
    }

    function ys() {
      var ss;
      Ks.state = "running";
      for (const ws of Ks._howls) ws._emit("resume");
      null === (ss = Ks._autoSuspend) || void 0 === ss || ss.call(Ks)
    }

    function Fs() {
      var ss;
      (Ks.volume(), Ks.ctx && Ks.autoUnlock) && (null === (ss = Ks._unlockAudio) || void 0 === ss || ss.call(Ks))
    }
    Cs && (Ks._autoSuspend = () => ls > 0 ? ns.Howler : Cs())
  },
  54988: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      d: () => ns
    });
    const us = ["recording", "freecam", "keyframe"];

    function ns() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  68191: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      HOLD_TIMEOUT_MS: () => os,
      ReplayViewer: () => Us
    });
    var us = Gs(11531),
      ns = Gs(40969),
      cs = Gs(40957),
      Es = Gs(40988),
      Ks = Gs(7073),
      bs = Gs(54988);
    const os = 1e4,
      Zs = new Set(["zP"]);
    class Us {
      constructor(ss) {
        var ws;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (ws = ss.now) && void 0 !== ws ? ws : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ks.td.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get held() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? us.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, ws) {
        var Gs, cs, Es, bs;
        const {
          client: os
        } = this.deps;
        if (!this.playback) {
          if (!os.setPlayback(!0)) throw new Error(us.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Zs = this.epoch;
        let Us;
        try {
          Us = await os.open(ss, (() => (0, ns.d)(ss, ws)))
        } finally {
          this.loadingOpens--
        }
        if (Zs !== this.epoch && "reloading" !== Us) throw new Error(us.e.coreStopped.text);
        if ("opening" !== Us) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case Ks.id.ModuleTrap:
                return us.e.coreStopped;
              case Ks.id.ModuleLoad:
                return us.e.viewerLoadFailed;
              case Ks.id.TooLarge:
                return us.e.cantOpen
            }
          }(Us);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(us.e.saveClosed.text)), this.fileName = null !== (Gs = null !== (cs = ws.fileName) && void 0 !== cs ? cs : null === (Es = ws.fileHandle) || void 0 === Es ? void 0 : Es.name) && void 0 !== Gs ? Gs : null, this.fileHandle = null !== (bs = ws.fileHandle) && void 0 !== bs ? bs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, ws) => {
          this.pendingOpen = {
            resolve: ss,
            reject: ws
          }
        }))
      }
      play() {
        this.holds.has("zP") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("zP")
      }
      seek(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = this.lastView;
        null !== Gs && (ws || ss < Gs.vo) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, ws)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== Ks.td.None && this.setCameraMode(bs.c[(bs.c.indexOf(ss.cameraMode) + 1) % bs.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, ws) {
        this.edited(this.deps.client.moveKeyframe(ss, ws))
      }
      deleteKeyframes(ss, ws) {
        this.edited(this.deps.client.deleteKeyframes(ss, ws))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, ws) {
        return !(ws <= ss) && (null !== this.pendingSave ? (this.deps.notify(us.e.saveBusy), !1) : !!this.deps.client.crop(ss, ws) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(us.e.saveBusy.text)) : new Promise(((ss, ws) => {
          const Gs = {
            resolve: ss,
            reject: ws
          };
          this.pendingSave = Gs, this.editsAtSave = this.edits, this.deps.client.save((0, bs.d)()).then((ss => {
            this.pendingSave === Gs && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === Gs && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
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
      markSaved(ss, ws) {
        var Gs, us;
        this.fileHandle = ss, this.fileName = null !== (Gs = null !== (us = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== us ? us : ws) && void 0 !== Gs ? Gs : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(us.e.coreStopped.text)), this.rejectSave(new Error(us.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, ws, Gs;
        const us = this.deps.client.view(),
          ns = us !== this.lastView;
        this.lastView = us, this.opening && null !== us && us.state !== Ks.td.None && us.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Es.h)()), this.cropAsked ? (this.cropAsked = !1, null !== us && us.state === Ks.td.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== us && us.state !== Ks.td.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const cs = 0 === this.settleFrames && 0 === (null !== (ss = null === (ws = (Gs = this.deps).meshPending) || void 0 === ws ? void 0 : ws.call(Gs)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && cs && this.release("opening"), this.holds.has("seek") && cs && this.release("seek"), this.holds.has("crop") && !this.cropRunning && cs && this.release("crop");
        const bs = this.now();
        for (const [Es, Ks] of this.holds) !Zs.has(Es) && bs - Ks >= os && this.release(Es);
        this.saveRefused && !this.cropping && this.saveFailed(!1), ns && this.deps.onChange()
      }
      cropped() {
        (0, Es.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case Ks.id.TooLarge:
            break;
          case Ks.id.Open:
          case Ks.id.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ws = (0, cs.g)(ss.version) ? us.e.replayTooOld : us.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(ws), this.settleOpen(new Error(ws.text));
            break
          }
          case Ks.id.Crop:
            if (ss.code === Ks.gd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(us.e.cropFailed);
            break;
          case Ks.id.ModuleTrap:
          case Ks.id.ModuleLoad:
          case Ks.id.Port:
            this.moduleEnded(ss.reason === Ks.id.ModuleTrap ? us.e.coreStopped : us.e.cantOpen);
            break;
          case Ks.id.NotLive:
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
        const ws = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ws || void 0 === ws || ws.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? us.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(us.e.cropBusy.text)) : this.deps.notify(us.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const ws = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === ws || void 0 === ws || ws.resolve() : null === ws || void 0 === ws || ws.reject(ss)
      }
      rejectSave(ss) {
        const ws = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ws || void 0 === ws || ws.reject(ss)
      }
      hold(ss) {
        const ws = 0 === this.holds.size;
        this.holds.set(ss, this.now()), ws && this.deps.setHoldDraws(!0)
      }
      release(ss) {
        this.holds.delete(ss) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  68188: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      MESH_TAIL_MS: () => os,
      PLAY_START_TIMEOUT_MS: () => Ks,
      startWasmReplayVideoExport: () => Us
    });
    var us = Gs(43305),
      ns = Gs(68191),
      cs = Gs(7073),
      Es = Gs(3861);
    const Ks = ns.HOLD_TIMEOUT_MS + 5e3,
      bs = 50,
      os = 200;

    function Zs(ss) {
      var ws;
      return (null === (ws = ss.view) || void 0 === ws ? void 0 : ws.state) === cs.td.Cropping || ss.held.includes("crop")
    }

    function Us(ss) {
      return (0, us.d)((() => function(ss) {
        var ws, Gs, us, ns, Us, Ps;
        const xs = ss.viewer(),
          qs = null !== (ws = null === xs || void 0 === xs ? void 0 : xs.view) && void 0 !== ws ? ws : null,
          ks = ss.canvas();
        if (!xs || !qs || qs.state === cs.td.None || 0 === qs.totalTicks || !ks || Zs(xs)) return null;
        const Qs = null !== (Gs = ss.now) && void 0 !== Gs ? Gs : () => performance.now(),
          Ms = xs.id,
          ls = () => {
            const ws = ss.viewer();
            return ws === xs && ws.id === Ms && ws.isOpen ? ws : null
          },
          Cs = Math.min(null !== (us = null === (ns = qs.mark) || void 0 === ns ? void 0 : ns.outTick) && void 0 !== us ? us : 1 / 0, qs.totalTicks - 1);
        let ms = null,
          gs = !1;
        const rs = () => {
          var ss, ws;
          return (null === (ss = ls()) || void 0 === ss || null === (ws = ss.view) || void 0 === ws ? void 0 : ws.state) === cs.td.Playing
        };
        return {
          bk: cs.Gd,
          playbackMarkInTick: null !== (Us = null === (Ps = qs.mark) || void 0 === Ps ? void 0 : Ps.inTick) && void 0 !== Us ? Us : null,
          startFailure: () => {
            const ss = ls();
            return null === ss ? "Another replay opened. Export it again from there." : Zs(ss) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ss, ws;
            return null !== (ss = null === (ws = ls()) || void 0 === ws ? void 0 : ws.fileName) && void 0 !== ss ? ss : null
          },
          playbackSpeed: () => {
            var ss, ws, Gs;
            return null !== (ss = null === (ws = ls()) || void 0 === ws || null === (Gs = ws.view) || void 0 === Gs ? void 0 : Gs.speed) && void 0 !== ss ? ss : 1
          },
          setPlaybackSpeed: ss => {
            var ws;
            null === (ws = ls()) || void 0 === ws || ws.setSpeed(ss)
          },
          play: () => {
            var ss;
            gs = !1, ms = Qs(), null === (ss = ls()) || void 0 === ss || ss.play()
          },
          pause: () => {
            var ss;
            null === (ss = ls()) || void 0 === ss || ss.pause()
          },
          seekToTick: ss => {
            var ws;
            null === (ws = ls()) || void 0 === ws || ws.seek(ss, !0)
          },
          seekSettled: () => new Promise((ss => {
            const ws = setInterval((() => {
              const Gs = ls();
              null === Gs ? (clearInterval(ws), ss()) : Gs.held.includes("seek") || (clearInterval(ws), setTimeout(ss, os))
            }), bs)
          })),
          isPlaying: () => {
            var ss, ws, Gs;
            return null !== ms && null !== ls() && (!!rs() || !gs && (null !== (ss = null === (ws = ls()) || void 0 === ws || null === (Gs = ws.view) || void 0 === Gs ? void 0 : Gs.vo) && void 0 !== ss ? ss : 0) < Cs && Qs() - ms < Ks)
          },
          watchPlayback: ws => {
            const Gs = ss.watchViewer((() => {
                gs ||= null !== ms && rs(), ws()
              })),
              us = setTimeout(ws, Ks + 1);
            return () => {
              clearTimeout(us), Gs()
            }
          },
          playbackFailure: () => {
            var ss, ws;
            const Gs = ls();
            return null === Gs ? "The replay closed before the video finished." : (null !== (ss = null === (ws = Gs.view) || void 0 === ws ? void 0 : ws.vo) && void 0 !== ss ? ss : 0) >= Cs ? null : gs ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => ks,
          closeViewer: () => {
            ss.requestViewer("close")
          },
          reopenViewer: () => {
            ss.requestViewer("open")
          },
          holdInput: Es.f
        }
      }(ss)))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);