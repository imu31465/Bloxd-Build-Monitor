export const id = 80;
export const ids = [74, 80, 111];
export const modules = {
  38951: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Hs,
      i: () => as
    });
    var Ts = fs(641),
      ws = fs(34),
      Ds = fs(10361);
    const Ks = "replayFileKeptForReload",
      ls = "replayFileKeptForReloadAt",
      Fs = "replayFileKeptForReloadTab",
      vs = 3e5,
      Us = 5e3;
    async function Hs(ss, Qs) {
      const fs = Date.now(),
        Ds = {
          at: fs,
          bytes: ss,
          source: Qs
        },
        vs = await Promise.race([(async () => await ws.g.setItem(ls, fs) && ws.g.setItem(Ks, Ds))(), (0, Ts.U)(Us).then((() => !1))]);
      vs || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Hs = {
        at: fs,
        QH: vs
      };
      ws.o.setItem(Fs, Hs)
    }
    async function as() {
      var ss;
      const Qs = ws.o.getItem(Fs);
      null !== Qs && ws.o.removeItem(Fs);
      const fs = Date.now(),
        Ts = await ws.g.getItem(ls),
        Us = null !== Qs && fs - Qs.at <= vs,
        Hs = null !== Qs && Ts === Qs.at;
      let as = null;
      if (null !== Ts && (Hs || ("number" !== typeof Ts || fs - Ts > vs)) && (as = Us && Hs && Qs.QH ? await ws.g.getItem(Ks) : null, await Promise.all([ws.g.removeItem(ls), ws.g.removeItem(Ks)])), !Us) return null;
      if ((null === (ss = as) || void 0 === ss ? void 0 : ss.at) !== Qs.at) throw new Error(Ds.b.replayNotKept.text);
      return {
        bytes: as.bytes,
        source: as.source
      }
    }
  },
  38940: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      f: () => Ds,
      j: () => ws
    });
    const Ts = [9];

    function ws(ss) {
      return Ts.includes(ss)
    }

    function Ds(ss) {
      return null !== ss && ss >= 3 && ss < Ts[0]
    }
  },
  10361: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      c: () => vs,
      e: () => Us,
      g: () => Fs
    });
    var Ts = fs(28);
    const ws = 1500,
      Ds = 1e3,
      Ks = {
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
      ls = new Set(Object.values(Ks).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function Fs(ss) {
      return ss instanceof Error && ls.has(ss.message) ? ss.message : void 0
    }

    function vs(ss) {
      Ts.k.oU("hideBottomMessage", ss.text)
    }

    function Us(ss) {
      var Qs;
      const fs = null !== (Qs = ss.timeoutMs) && void 0 !== Qs ? Qs : "Error" === ss.type ? ws : Ds;
      Ts.k.oU("showBottomMessage", {
        message: ss.text,
        timeoutLength: fs,
        type: ss.type
      })
    }
  },
  38960: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      h: () => ws
    });
    const Ts = "data-replay-ui-active",
      ws = [{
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
  38966: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs,
      c: () => Hs,
      g: () => Us
    });
    var Ts = fs(20),
      ws = fs(28),
      Ds = fs(38960);

    function Ks() {
      const ss = {};
      for (const {
          group: Qs
        }
        of Ds.h) ss[Qs] = !0;
      return ss
    }
    let ls = Ks();

    function Fs() {
      ws.k.oU("replayViewer|uiVisibilityChanged")
    }

    function vs() {
      return ls
    }

    function Us(ss, Qs) {
      ls[ss] !== Qs && (ls = {
        ...ls,
        [ss]: Qs
      }, "nametag" === ss && Ts.d.set({
        areNametagsHidden: !Qs
      }), Fs())
    }

    function Hs() {
      ls = Ks(), Ts.d.set({
        areNametagsHidden: !1
      }), Fs()
    }
  },
  41317: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ts
    });
    var Ts = fs(1932),
      ws = fs(1521),
      Ds = fs(53),
      Ks = fs(1165),
      ls = fs.n(Ks),
      Fs = fs(1602),
      vs = fs(101);
    const Us = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Hs = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function as(ss) {
      return "webm" === ss ? Us : Hs
    }

    function Bs(ss) {
      for (const Qs of ss)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Qs)) return Qs;
      return null
    }

    function Os(ss) {
      return null !== Bs(as(ss))
    }
    var As = fs(1357);
    const Ms = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function ys() {
      return Os("webm") ? "webm" : Os("mp4") ? "mp4" : "webm"
    }

    function es(ss) {
      let {
        cards: Qs
      } = ss;
      return (0, As.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Qs.map((ss => (0, As.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, As.jsx)("div", {
            className: ls()("ReplayVideoExportOptionCard", {
              Selected: ss.selected,
              Disabled: ss.disabled
            }),
            onClick: () => {
              ss.disabled || ss.onSelect()
            },
            children: (0, As.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, As.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ss.label
              }), (0, As.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ss.description
              })]
            })
          }), ss.disabled && ss.disabledReason && (0, As.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ss.disabledReason
          })]
        }, ss.id)))
      })
    }
    const ns = (0, Ds.memo)((function(ss) {
      let {
        hasPlaybackMark: Qs,
        canIncludeUi: fs,
        includeUiDisabledReason: Ts,
        selectionRef: ws,
        closePopup: Ks
      } = ss;
      const ls = Os("webm") || Os("mp4"),
        [Us, Hs] = (0, Ds.useState)(ys),
        [as, Bs] = (0, Ds.useState)(fs),
        ns = ls && Os(Us);
      if (!ls) {
        const ss = (0, vs.isMobile)() ? "screen recording" : "OBS";
        return (0, As.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, As.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, As.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ss}.`
          }), (0, As.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, As.jsx)(Fs.J, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                ws.options = null, Ks()
              },
              children: "Close"
            })
          })]
        })
      }
      const Ns = Qs ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        cs = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !as,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Bs(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: as,
          disabled: !fs,
          disabledReason: Ts,
          onSelect: () => {
            Bs(!0)
          }
        }],
        Gs = Ms.map((ss => {
          const Qs = Os(ss.id);
          return {
            id: ss.id,
            label: ss.label,
            description: ss.description,
            selected: Us === ss.id,
            disabled: !Qs,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Hs(ss.id)
            }
          }
        }));
      return (0, As.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, As.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, As.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: Ns
        }), (0, As.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, As.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, As.jsx)(es, {
            cards: cs
          })]
        }), (0, As.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, As.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, As.jsx)(es, {
            cards: Gs
          })]
        }), (0, As.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, As.jsx)(Fs.o, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !ns,
            onClick: () => {
              ws.options = {
                format: Us,
                includeUi: fs && as
              }, Ks()
            },
            children: "Export"
          }), (0, As.jsx)(Fs.J, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              ws.options = null, Ks()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Ns = fs(5988),
      cs = fs(38960),
      Gs = fs(38966);
    let Cs = null;

    function ks() {
      return function() {
        const ss = (0, Gs.b)();
        for (const {
            group: Qs,
            dataAttr: fs
          }
          of cs.h)
          if (fs && ss[Qs]) return !0;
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
    async function hs(ss, Qs, fs) {
      return ss ? async function() {
        const ss = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Qs of ss.getAudioTracks()) Qs.stop(), ss.removeTrack(Qs);
        return ss
      }(): Qs().captureStream(Math.max(1, Math.round(fs)))
    }
    var Zs = fs(41151);
    let Ls = !1;

    function ds(ss) {
      ss.holdInput(!1), (0, Zs.d)(!1)
    }
    async function ts(ss) {
      var Qs, fs;
      if ((0, Zs.b)() || Ls) return;
      const Ds = ss();
      if (!Ds) return;
      Ls = !0;
      let Ks = null;
      const ls = Ds.playbackMarkInTick,
        {
          canIncludeUi: Fs,
          includeUiDisabledReason: vs
        } = ks();
      try {
        Ks = await async function(ss) {
          let {
            hasPlaybackMark: Qs,
            canIncludeUi: fs,
            includeUiDisabledReason: Ts
          } = ss;
          const Ds = {
              options: null
            },
            Ks = ws.NotificationProvider.showCustomPopup({
              body: ss => (0, As.jsx)(ns, {
                hasPlaybackMark: Qs,
                canIncludeUi: fs,
                includeUiDisabledReason: Ts,
                selectionRef: Ds,
                closePopup: ss
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Ks.getResult() ? null : Ds.options
        }({
          hasPlaybackMark: null !== ls,
          canIncludeUi: Fs,
          includeUiDisabledReason: vs
        })
      } finally {
        Ls = !1
      }
      if (!Ks) return;
      const Us = null !== (Qs = null === (fs = Ds.startFailure) || void 0 === fs ? void 0 : fs.call(Ds)) && void 0 !== Qs ? Qs : null;
      if (null !== Us) return void ws.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Us
      });
      if (! function(ss) {
          return !(0, Zs.b)() && ((0, Zs.d)(!0), ss.holdInput(!0), !0)
        }(Ds)) return;
      let Hs = null;
      try {
        Hs = await hs(Ks.includeUi, (() => Ds.canvas()), Ds.qM)
      } catch (rs) {
        return console.error("Failed to create video stream for export", rs), ds(Ds), void ws.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: rs instanceof Error ? rs.message : "Could not start capture."
        })
      }
      let Os = null;
      const Ms = [];
      let ys = null,
        es = null;
      try {
        var cs, Gs, ts;
        Os = Ds.playbackSpeed(), Ds.closeViewer(), Ds.setPlaybackSpeed(1), Ds.pause(), Ds.seekToTick(null !== ls && void 0 !== ls ? ls : 0);
        const ss = await async function() {
          const ss = Ns.Howler.masterGain;
          if (!Ns.Howler.ctx || !ss) return null;
          await Ns.Howler.ctx.resume();
          const Qs = Ns.Howler.ctx.createMediaStreamDestination();
          ss.connect(Qs), Cs = Qs;
          const [fs] = Qs.stream.getAudioTracks();
          return null !== fs && void 0 !== fs ? fs : null
        }();
        es = new MediaStream;
        for (const Ts of Hs.getVideoTracks()) es.addTrack(Ts);
        ss && es.addTrack(ss);
        const Qs = function(ss) {
          const Qs = Bs(as(ss));
          if (!Qs) throw new Error(`No MediaRecorder mime type available for ${ss}`);
          return Qs
        }(Ks.format);
        ys = new MediaRecorder(es, {
          mimeType: Qs,
          videoBitsPerSecond: 8e6
        }), ys.ondataavailable = ss => {
          ss.data.size > 0 && Ms.push(ss.data)
        };
        const fs = new Promise((ss => {
          ys.onstop = () => {
            ss()
          }
        }));
        await (null === (cs = Ds.seekSettled) || void 0 === cs ? void 0 : cs.call(Ds));
        const [Fs] = Hs.getVideoTracks();
        ys.start(250), Ds.play();
        const vs = await
        function(ss, Qs, fs) {
          return new Promise((Ts => {
            let ws = !1;
            const Ds = ss => {
                ws || (ws = !0, ls(), Qs.removeEventListener("ended", Ks), Ts(ss))
              },
              Ks = () => {
                Ds("captureLost")
              },
              ls = ss.watchPlayback((() => {
                ss.isPlaying() || Ds("completed")
              }));
            Qs.addEventListener("ended", Ks), fs.onerror = () => {
              Ds("recorderError")
            }, "ended" !== Qs.readyState ? ss.isPlaying() || Ds("completed") : Ds("captureLost")
          }))
        }(Ds, Fs, ys);
        if (Ds.pause(), "inactive" !== ys.state && ys.stop(), await fs, "captureLost" === vs) return void ws.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === vs) return void ws.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Us = null !== (Gs = null === (ts = Ds.playbackFailure) || void 0 === ts ? void 0 : ts.call(Ds)) && void 0 !== Gs ? Gs : null;
        if (null !== Us) return void ws.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Us} Nothing was saved.`
        });
        const As = new Blob(Ms, {
          type: Qs
        });
        As.size > 0 ? (0, Ts.c)(As, function(ss, Qs) {
          const fs = function(ss) {
            return "mp4" === ss ? "mp4" : "webm"
          }(Qs);
          if (ss) return `${ss.replace(/\.bloxdreplay$/i,"")}.${fs}`;
          return `bloxd-replay-${Date.now()}.${fs}`
        }(Ds.fileName(), Ks.format)) : ws.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (rs) {
        console.error("Replay video export failed", rs), ws.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: rs instanceof Error ? rs.message : "Something went wrong while exporting."
        })
      } finally {
        if (ys && "inactive" !== ys.state) try {
          ys.stop()
        } catch (rs) {
          console.error("Failed to stop MediaRecorder", rs)
        }! function() {
          const ss = Ns.Howler.masterGain;
          if (Cs && ss) {
            try {
              ss.disconnect(Cs)
            } catch (rs) {
              console.error("Failed to disconnect Howler export tee", rs)
            }
            Cs = null
          } else Cs = null
        }();
        for (const ss of Hs.getTracks()) ss.stop();
        if (es)
          for (const ss of es.getTracks()) ss.stop();
        null !== Os && Ds.setPlaybackSpeed(Os), Ds.pause(), ds(Ds), Ds.reopenViewer()
      }
    }
  },
  5988: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Howl: () => ws.Howl,
      Howler: () => ws.Howler,
      musicOutput: () => Ms,
      readyAudioContext: () => ys
    });
    var Ts, ws = fs(5996),
      Ds = fs(4924),
      Ks = fs(5735);
    const ls = ws.Howler;

    function Fs() {
      var ss, Qs;
      if (ls.ctx || !ls.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ks.i)()) return;
      const fs = navigator.audioSession;
      let Ts;
      "auto" === (null === fs || void 0 === fs ? void 0 : fs.type) && (fs.type = "ambient");
      try {
        Ts = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ws = Ts.createGain();
      ws.gain.setValueAtTime(ls._muted ? 0 : null !== (ss = ls._volume) && void 0 !== ss ? ss : 1, Ts.currentTime), ws.connect(Ts.destination), ls.ctx = Ts, ls.masterGain = ws, null === (Qs = ls._setup) || void 0 === Qs || Qs.call(ls)
    }
    ls._mobileUnloaded = !0;
    const vs = ls.volume.bind(ws.Howler);
    ls.volume = function() {
      return Fs(), vs(...arguments)
    };
    const Us = ls.mute.bind(ws.Howler);
    ls.mute = ss => (Fs(), Us(ss));
    const Hs = ws.Howl.prototype,
      as = Hs.init;

    function Bs() {
      for (; ls._html5AudioPool.length < ls.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, ls._releaseHtml5Audio(ss)
      }
      for (const Qs of ls._howls)
        if (!Qs._webAudio)
          for (const fs of Qs._getSoundIds()) {
            var ss;
            const Ts = null === (ss = Qs._soundById(fs)) || void 0 === ss ? void 0 : ss._node;
            Ts && !Ts._unlocked && (Ts._unlocked = !0, Ts.load())
          }
    }
    Hs.init = function(ss) {
      return Fs(), as.call(this, ss)
    }, (0, Ks.i)() && (ls._unlockAudio = () => {
      const ss = ls.ctx;
      if (ls._audioUnlocked || !ss) return;
      ls.autoUnlock = !1;
      const Qs = ss.createBuffer(1, 1, 22050);
      ls._scratchBuffer = Qs;
      const fs = new AbortController;
      let Ts = "afterPaint";
      const ws = () => {
          var Ts;
          if (ls._audioUnlocked) return;
          null === (Ts = ls._autoResume) || void 0 === Ts || Ts.call(ls);
          const ws = ss.createBufferSource();
          ws.buffer = Qs, ws.connect(ss.destination), ws.start(0), ss.resume().catch((() => {})), ws.onended = () => {
            ws.disconnect(0), ls._audioUnlocked = !0, fs.abort();
            for (const ss of ls._howls) ss._emit("unlock")
          }
        },
        Fs = () => {
          Bs(), ws()
        },
        vs = Qs => {
          if (Bs(), "inTap" === Ts) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ws()
          } else "afterPaint" === Ts && (Ts = "queued", (0, Ds.e)(Qs.timeStamp, (() => {
            Ts = "inTap", ws()
          })))
        };
      for (const Ds of ["touchstart", "touchend"]) document.addEventListener(Ds, Fs, {
        capture: !0,
        signal: fs.signal
      });
      for (const Ds of Ks.e) document.addEventListener(Ds, vs, {
        capture: !0,
        signal: fs.signal
      })
    });
    let Os = 0;
    const As = null === (Ts = ls._autoSuspend) || void 0 === Ts ? void 0 : Ts.bind(ws.Howler);

    function Ms() {
      ys();
      const {
        ctx: ss,
        masterGain: Qs
      } = ls;
      return ss && Qs ? {
        ctx: ss,
        destination: Qs,
        holdAwake: ss => {
          var Qs, fs;
          (Os += ss ? 1 : -1, ss) ? null === (Qs = ls._autoResume) || void 0 === Qs || Qs.call(ls): null === (fs = ls._autoSuspend) || void 0 === fs || fs.call(ls)
        },
        wake: () => {
          var Qs;
          "running" !== ss.state && (null === (Qs = ls._autoResume) || void 0 === Qs || Qs.call(ls), ss.resume().catch((() => {})))
        }
      } : null
    }

    function ys() {
      var ss;
      (ls.volume(), ls.ctx && ls.autoUnlock) && (null === (ss = ls._unlockAudio) || void 0 === ss || ss.call(ls))
    }
    As && (ls._autoSuspend = () => Os > 0 ? ws.Howler : As())
  },
  52438: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      g: () => ws
    });
    const Ts = ["recording", "freecam", "keyframe"];

    function ws() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  65112: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      HOLD_TIMEOUT_MS: () => vs,
      ReplayViewer: () => Hs
    });
    var Ts = fs(10361),
      ws = fs(38951),
      Ds = fs(38940),
      Ks = fs(38966),
      ls = fs(5926),
      Fs = fs(52438);
    const vs = 1e4,
      Us = new Set(["UO"]);
    class Hs {
      constructor(ss) {
        var Qs;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Qs = ss.now) && void 0 !== Qs ? Qs : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== ls.ud.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get Vl() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Ts.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, Qs) {
        var fs, Ds, Ks, Fs;
        const {
          client: vs
        } = this.deps;
        if (!this.playback) {
          if (!vs.setPlayback(!0)) throw new Error(Ts.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Us = this.epoch;
        let Hs;
        try {
          Hs = await vs.open(ss, (() => (0, ws.e)(ss, Qs)))
        } finally {
          this.loadingOpens--
        }
        if (Us !== this.epoch && "reloading" !== Hs) throw new Error(Ts.b.coreStopped.text);
        if ("opening" !== Hs) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case ls.kd.ModuleTrap:
                return Ts.b.coreStopped;
              case ls.kd.ModuleLoad:
                return Ts.b.viewerLoadFailed;
              case ls.kd.TooLarge:
                return Ts.b.cantOpen
            }
          }(Hs);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(Ts.b.saveClosed.text)), this.fileName = null !== (fs = null !== (Ds = Qs.fileName) && void 0 !== Ds ? Ds : null === (Ks = Qs.fileHandle) || void 0 === Ks ? void 0 : Ks.name) && void 0 !== fs ? fs : null, this.fileHandle = null !== (Fs = Qs.fileHandle) && void 0 !== Fs ? Fs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, Qs) => {
          this.pendingOpen = {
            resolve: ss,
            reject: Qs
          }
        }))
      }
      play() {
        this.holds.has("UO") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("UO")
      }
      seek(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = this.lastView;
        null !== fs && (Qs || ss < fs.kH) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, Qs)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== ls.ud.None && this.setCameraMode(Fs.e[(Fs.e.indexOf(ss.cameraMode) + 1) % Fs.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, Qs) {
        this.edited(this.deps.client.moveKeyframe(ss, Qs))
      }
      deleteKeyframes(ss, Qs) {
        this.edited(this.deps.client.deleteKeyframes(ss, Qs))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, Qs) {
        return !(Qs <= ss) && (null !== this.pendingSave ? (this.deps.notify(Ts.b.saveBusy), !1) : !!this.deps.client.crop(ss, Qs) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Ts.b.saveBusy.text)) : new Promise(((ss, Qs) => {
          const fs = {
            resolve: ss,
            reject: Qs
          };
          this.pendingSave = fs, this.editsAtSave = this.edits, this.deps.client.save((0, Fs.g)()).then((ss => {
            this.pendingSave === fs && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === fs && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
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
      markSaved(ss, Qs) {
        var fs, Ts;
        this.fileHandle = ss, this.fileName = null !== (fs = null !== (Ts = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== Ts ? Ts : Qs) && void 0 !== fs ? fs : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Ts.b.coreStopped.text)), this.rejectSave(new Error(Ts.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, Qs, fs;
        const Ts = this.deps.client.view(),
          ws = Ts !== this.lastView;
        this.lastView = Ts, this.opening && null !== Ts && Ts.state !== ls.ud.None && Ts.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ks.c)()), this.cropAsked ? (this.cropAsked = !1, null !== Ts && Ts.state === ls.ud.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Ts && Ts.state !== ls.ud.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Ds = 0 === this.settleFrames && 0 === (null !== (ss = null === (Qs = (fs = this.deps).meshPending) || void 0 === Qs ? void 0 : Qs.call(fs)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Ds && this.release("opening"), this.holds.has("seek") && Ds && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Ds && this.release("crop");
        const Fs = this.now();
        for (const [Ks, ls] of this.holds) !Us.has(Ks) && Fs - ls >= vs && this.release(Ks);
        this.saveRefused && !this.cropping && this.saveFailed(!1), ws && this.deps.onChange()
      }
      cropped() {
        (0, Ks.c)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case ls.kd.TooLarge:
            break;
          case ls.kd.Open:
          case ls.kd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Qs = (0, Ds.f)(ss.version) ? Ts.b.replayTooOld : Ts.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Qs), this.settleOpen(new Error(Qs.text));
            break
          }
          case ls.kd.Crop:
            if (ss.code === ls.id.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Ts.b.cropFailed);
            break;
          case ls.kd.ModuleTrap:
          case ls.kd.ModuleLoad:
          case ls.kd.Port:
            this.moduleEnded(ss.reason === ls.kd.ModuleTrap ? Ts.b.coreStopped : Ts.b.cantOpen);
            break;
          case ls.kd.NotLive:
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
        const Qs = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Qs || void 0 === Qs || Qs.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? Ts.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Ts.b.cropBusy.text)) : this.deps.notify(Ts.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const Qs = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === Qs || void 0 === Qs || Qs.resolve() : null === Qs || void 0 === Qs || Qs.reject(ss)
      }
      rejectSave(ss) {
        const Qs = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Qs || void 0 === Qs || Qs.reject(ss)
      }
      hold(ss) {
        const Qs = 0 === this.holds.size;
        this.holds.set(ss, this.now()), Qs && this.deps.setHoldDraws(!0)
      }
      release(ss) {
        this.holds.delete(ss) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65108: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      MESH_TAIL_MS: () => vs,
      PLAY_START_TIMEOUT_MS: () => ls,
      startWasmReplayVideoExport: () => Hs
    });
    var Ts = fs(41317),
      ws = fs(65112),
      Ds = fs(5926),
      Ks = fs(3496);
    const ls = ws.HOLD_TIMEOUT_MS + 5e3,
      Fs = 50,
      vs = 200;

    function Us(ss) {
      var Qs;
      return (null === (Qs = ss.view) || void 0 === Qs ? void 0 : Qs.state) === Ds.ud.Cropping || ss.Vl.includes("crop")
    }

    function Hs(ss) {
      return (0, Ts.e)((() => function(ss) {
        var Qs, fs, Ts, ws, Hs, as;
        const Bs = ss.viewer(),
          Os = null !== (Qs = null === Bs || void 0 === Bs ? void 0 : Bs.view) && void 0 !== Qs ? Qs : null,
          As = ss.canvas();
        if (!Bs || !Os || Os.state === Ds.ud.None || 0 === Os.totalTicks || !As || Us(Bs)) return null;
        const Ms = null !== (fs = ss.now) && void 0 !== fs ? fs : () => performance.now(),
          ys = Bs.id,
          es = () => {
            const Qs = ss.viewer();
            return Qs === Bs && Qs.id === ys && Qs.isOpen ? Qs : null
          },
          ns = Math.min(null !== (Ts = null === (ws = Os.mark) || void 0 === ws ? void 0 : ws.outTick) && void 0 !== Ts ? Ts : 1 / 0, Os.totalTicks - 1);
        let Ns = null,
          cs = !1;
        const Gs = () => {
          var ss, Qs;
          return (null === (ss = es()) || void 0 === ss || null === (Qs = ss.view) || void 0 === Qs ? void 0 : Qs.state) === Ds.ud.Playing
        };
        return {
          qM: Ds.Kd,
          playbackMarkInTick: null !== (Hs = null === (as = Os.mark) || void 0 === as ? void 0 : as.inTick) && void 0 !== Hs ? Hs : null,
          startFailure: () => {
            const ss = es();
            return null === ss ? "Another replay opened. Export it again from there." : Us(ss) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ss, Qs;
            return null !== (ss = null === (Qs = es()) || void 0 === Qs ? void 0 : Qs.fileName) && void 0 !== ss ? ss : null
          },
          playbackSpeed: () => {
            var ss, Qs, fs;
            return null !== (ss = null === (Qs = es()) || void 0 === Qs || null === (fs = Qs.view) || void 0 === fs ? void 0 : fs.speed) && void 0 !== ss ? ss : 1
          },
          setPlaybackSpeed: ss => {
            var Qs;
            null === (Qs = es()) || void 0 === Qs || Qs.setSpeed(ss)
          },
          play: () => {
            var ss;
            cs = !1, Ns = Ms(), null === (ss = es()) || void 0 === ss || ss.play()
          },
          pause: () => {
            var ss;
            null === (ss = es()) || void 0 === ss || ss.pause()
          },
          seekToTick: ss => {
            var Qs;
            null === (Qs = es()) || void 0 === Qs || Qs.seek(ss, !0)
          },
          seekSettled: () => new Promise((ss => {
            const Qs = setInterval((() => {
              const fs = es();
              null === fs ? (clearInterval(Qs), ss()) : fs.Vl.includes("seek") || (clearInterval(Qs), setTimeout(ss, vs))
            }), Fs)
          })),
          isPlaying: () => {
            var ss, Qs, fs;
            return null !== Ns && null !== es() && (!!Gs() || !cs && (null !== (ss = null === (Qs = es()) || void 0 === Qs || null === (fs = Qs.view) || void 0 === fs ? void 0 : fs.kH) && void 0 !== ss ? ss : 0) < ns && Ms() - Ns < ls)
          },
          watchPlayback: Qs => {
            const fs = ss.watchViewer((() => {
                cs ||= null !== Ns && Gs(), Qs()
              })),
              Ts = setTimeout(Qs, ls + 1);
            return () => {
              clearTimeout(Ts), fs()
            }
          },
          playbackFailure: () => {
            var ss, Qs;
            const fs = es();
            return null === fs ? "The replay closed before the video finished." : (null !== (ss = null === (Qs = fs.view) || void 0 === Qs ? void 0 : Qs.kH) && void 0 !== ss ? ss : 0) >= ns ? null : cs ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => As,
          closeViewer: () => {
            ss.requestViewer("close")
          },
          reopenViewer: () => {
            ss.requestViewer("open")
          },
          holdInput: Ks.h
        }
      }(ss)))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);