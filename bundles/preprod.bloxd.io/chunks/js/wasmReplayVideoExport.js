export const id = 86;
export const ids = [80, 86, 120];
export const modules = {
  36638: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Ys,
      m: () => rs,
      n: () => Es,
      o: () => Xs
    });
    var fs = xs(117),
      Bs = xs(2116);
    const Gs = ".bloxdreplay",
      Ys = "application/octet-stream";

    function Xs() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Gs}`
    }

    function rs() {
      return !(0, fs.isMobileApp)()
    }

    function Es(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xs();
      return (0, Bs.d)(new Blob([ss], {
        type: Ys
      }), ds), ds
    }
  },
  40150: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns,
      f: () => Ks
    });
    var fs = xs(744),
      Bs = xs(31),
      Gs = xs(10999);
    const Ys = "replayFileKeptForReload",
      Xs = "replayFileKeptForReloadAt",
      rs = "replayFileKeptForReloadTab",
      Es = 3e5,
      qs = 5e3;
    async function Ns(ss, ds) {
      const xs = Date.now(),
        Gs = {
          at: xs,
          bytes: ss,
          source: ds
        },
        Es = await Promise.race([(async () => await Bs.g.setItem(Xs, xs) && Bs.g.setItem(Ys, Gs))(), (0, fs.Z)(qs).then((() => !1))]);
      Es || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Ns = {
        at: xs,
        KE: Es
      };
      Bs.m.setItem(rs, Ns)
    }
    async function Ks() {
      var ss;
      const ds = Bs.m.getItem(rs);
      null !== ds && Bs.m.removeItem(rs);
      const xs = Date.now(),
        fs = await Bs.g.getItem(Xs),
        qs = null !== ds && xs - ds.at <= Es,
        Ns = null !== ds && fs === ds.at;
      let Ks = null;
      if (null !== fs && (Ns || ("number" !== typeof fs || xs - fs > Es)) && (Ks = qs && Ns && ds.KE ? await Bs.g.getItem(Ys) : null, await Promise.all([Bs.g.removeItem(Xs), Bs.g.removeItem(Ys)])), !qs) return null;
      if ((null === (ss = Ks) || void 0 === ss ? void 0 : ss.at) !== ds.at) throw new Error(Gs.c.replayNotKept.text);
      return {
        bytes: Ks.bytes,
        source: Ks.source
      }
    }
  },
  40131: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      f: () => Gs,
      h: () => Bs
    });
    const fs = [9];

    function Bs(ss) {
      return fs.includes(ss)
    }

    function Gs(ss) {
      return null !== ss && ss >= 3 && ss < fs[0]
    }
  },
  10999: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      e: () => Es,
      h: () => qs,
      k: () => rs
    });
    var fs = xs(19);
    const Bs = 1500,
      Gs = 1e3,
      Ys = {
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
      Xs = new Set(Object.values(Ys).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function rs(ss) {
      return ss instanceof Error && Xs.has(ss.message) ? ss.message : void 0
    }

    function Es(ss) {
      fs.k.EE("hideBottomMessage", ss.text)
    }

    function qs(ss) {
      var ds;
      const xs = null !== (ds = ss.timeoutMs) && void 0 !== ds ? ds : "Error" === ss.type ? Bs : Gs;
      fs.k.EE("showBottomMessage", {
        message: ss.text,
        timeoutLength: xs,
        type: ss.type
      })
    }
  },
  40163: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      f: () => Bs
    });
    const fs = "data-replay-ui-active",
      Bs = [{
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
  40167: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      h: () => Ns,
      i: () => qs
    });
    var fs = xs(16),
      Bs = xs(19),
      Gs = xs(40163);

    function Ys() {
      const ss = {};
      for (const {
          group: ds
        }
        of Gs.f) ss[ds] = !0;
      return ss
    }
    let Xs = Ys();

    function rs() {
      Bs.k.EE("replayViewer|uiVisibilityChanged")
    }

    function Es() {
      return Xs
    }

    function qs(ss, ds) {
      Xs[ss] !== ds && (Xs = {
        ...Xs,
        [ss]: ds
      }, "nametag" === ss && fs.c.set({
        areNametagsHidden: !ds
      }), rs())
    }

    function Ns() {
      Xs = Ys(), fs.c.set({
        areNametagsHidden: !1
      }), rs()
    }
  },
  42584: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ts
    });
    var fs = xs(2116),
      Bs = xs(1636),
      Gs = xs(66),
      Ys = xs(1311),
      Xs = xs.n(Ys),
      rs = xs(1774),
      Es = xs(117);
    const qs = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Ns = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Ks(ss) {
      return "webm" === ss ? qs : Ns
    }

    function ws(ss) {
      for (const ds of ss)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(ds)) return ds;
      return null
    }

    function Ls(ss) {
      return null !== ws(Ks(ss))
    }
    var Vs = xs(1518);
    const Fs = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function is() {
      return Ls("webm") ? "webm" : Ls("mp4") ? "mp4" : "webm"
    }

    function Os(ss) {
      let {
        cards: ds
      } = ss;
      return (0, Vs.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: ds.map((ss => (0, Vs.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Vs.jsx)("div", {
            className: Xs()("ReplayVideoExportOptionCard", {
              Selected: ss.selected,
              Disabled: ss.disabled
            }),
            onClick: () => {
              ss.disabled || ss.onSelect()
            },
            children: (0, Vs.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Vs.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ss.label
              }), (0, Vs.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ss.description
              })]
            })
          }), ss.disabled && ss.disabledReason && (0, Vs.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ss.disabledReason
          })]
        }, ss.id)))
      })
    }
    const ps = (0, Gs.memo)((function(ss) {
      let {
        hasPlaybackMark: ds,
        canIncludeUi: xs,
        includeUiDisabledReason: fs,
        selectionRef: Bs,
        closePopup: Ys
      } = ss;
      const Xs = Ls("webm") || Ls("mp4"),
        [qs, Ns] = (0, Gs.useState)(is),
        [Ks, ws] = (0, Gs.useState)(xs),
        ps = Xs && Ls(qs);
      if (!Xs) {
        const ss = (0, Es.isMobile)() ? "screen recording" : "OBS";
        return (0, Vs.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, Vs.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, Vs.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ss}.`
          }), (0, Vs.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, Vs.jsx)(rs.Q, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                Bs.options = null, Ys()
              },
              children: "Close"
            })
          })]
        })
      }
      const us = ds ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        gs = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Ks,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            ws(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Ks,
          disabled: !xs,
          disabledReason: fs,
          onSelect: () => {
            ws(!0)
          }
        }],
        es = Fs.map((ss => {
          const ds = Ls(ss.id);
          return {
            id: ss.id,
            label: ss.label,
            description: ss.description,
            selected: qs === ss.id,
            disabled: !ds,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Ns(ss.id)
            }
          }
        }));
      return (0, Vs.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, Vs.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, Vs.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: us
        }), (0, Vs.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Vs.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Vs.jsx)(Os, {
            cards: gs
          })]
        }), (0, Vs.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Vs.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Vs.jsx)(Os, {
            cards: es
          })]
        }), (0, Vs.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, Vs.jsx)(rs.l, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !ps,
            onClick: () => {
              Bs.options = {
                format: qs,
                includeUi: xs && Ks
              }, Ys()
            },
            children: "Export"
          }), (0, Vs.jsx)(rs.Q, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              Bs.options = null, Ys()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var us = xs(36638),
      gs = xs(10999),
      es = xs(6668),
      Rs = xs(40163),
      Ss = xs(40167);
    let bs = null;

    function Ws() {
      return function() {
        const ss = (0, Ss.d)();
        for (const {
            group: ds,
            dataAttr: xs
          }
          of Rs.f)
          if (xs && ss[ds]) return !0;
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
    async function cs(ss, ds, xs) {
      return ss ? async function() {
        const ss = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const ds of ss.getAudioTracks()) ds.stop(), ss.removeTrack(ds);
        return ss
      }(): ds().captureStream(Math.max(1, Math.round(xs)))
    }
    var Hs = xs(42404);
    let vs = !1;

    function Us(ss) {
      ss.holdInput(!1), (0, Hs.d)(!1)
    }
    async function Ts(ss) {
      var ds, xs;
      if ((0, Hs.c)() || vs) return;
      const Gs = ss();
      if (!Gs) return;
      if (!(0, us.m)()) return void Bs.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: gs.c.appCantSave.text,
        confirmText: "OK"
      });
      vs = !0;
      let Ys = null;
      const Xs = Gs.playbackMarkInTick,
        {
          canIncludeUi: rs,
          includeUiDisabledReason: Es
        } = Ws();
      try {
        Ys = await async function(ss) {
          let {
            hasPlaybackMark: ds,
            canIncludeUi: xs,
            includeUiDisabledReason: fs
          } = ss;
          const Gs = {
              options: null
            },
            Ys = Bs.NotificationProvider.showCustomPopup({
              body: ss => (0, Vs.jsx)(ps, {
                hasPlaybackMark: ds,
                canIncludeUi: xs,
                includeUiDisabledReason: fs,
                selectionRef: Gs,
                closePopup: ss
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Ys.getResult() ? null : Gs.options
        }({
          hasPlaybackMark: null !== Xs,
          canIncludeUi: rs,
          includeUiDisabledReason: Es
        })
      } finally {
        vs = !1
      }
      if (!Ys) return;
      const qs = null !== (ds = null === (xs = Gs.startFailure) || void 0 === xs ? void 0 : xs.call(Gs)) && void 0 !== ds ? ds : null;
      if (null !== qs) return void Bs.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: qs
      });
      if (! function(ss) {
          return !(0, Hs.c)() && ((0, Hs.d)(!0), ss.holdInput(!0), !0)
        }(Gs)) return;
      let Ns = null;
      try {
        Ns = await cs(Ys.includeUi, (() => Gs.canvas()), Gs.dV)
      } catch (ys) {
        return console.error("Failed to create video stream for export", ys), Us(Gs), void Bs.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ys instanceof Error ? ys.message : "Could not start capture."
        })
      }
      let Ls = null;
      const Fs = [];
      let is = null,
        Os = null;
      try {
        var Rs, Ss, Ts;
        Ls = Gs.playbackSpeed(), Gs.closeViewer(), Gs.setPlaybackSpeed(1), Gs.pause(), Gs.seekToTick(null !== Xs && void 0 !== Xs ? Xs : 0);
        const ss = await async function() {
          const ss = es.Howler.masterGain;
          if (!es.Howler.ctx || !ss) return null;
          await es.Howler.ctx.resume();
          const ds = es.Howler.ctx.createMediaStreamDestination();
          ss.connect(ds), bs = ds;
          const [xs] = ds.stream.getAudioTracks();
          return null !== xs && void 0 !== xs ? xs : null
        }();
        Os = new MediaStream;
        for (const fs of Ns.getVideoTracks()) Os.addTrack(fs);
        ss && Os.addTrack(ss);
        const ds = function(ss) {
          const ds = ws(Ks(ss));
          if (!ds) throw new Error(`No MediaRecorder mime type available for ${ss}`);
          return ds
        }(Ys.format);
        is = new MediaRecorder(Os, {
          mimeType: ds,
          videoBitsPerSecond: 8e6
        }), is.ondataavailable = ss => {
          ss.data.size > 0 && Fs.push(ss.data)
        };
        const xs = new Promise((ss => {
          is.onstop = () => {
            ss()
          }
        }));
        await (null === (Rs = Gs.seekSettled) || void 0 === Rs ? void 0 : Rs.call(Gs));
        const [rs] = Ns.getVideoTracks();
        is.start(250), Gs.play();
        const Es = await
        function(ss, ds, xs) {
          return new Promise((fs => {
            let Bs = !1;
            const Gs = ss => {
                Bs || (Bs = !0, Xs(), ds.removeEventListener("ended", Ys), fs(ss))
              },
              Ys = () => {
                Gs("captureLost")
              },
              Xs = ss.watchPlayback((() => {
                ss.isPlaying() || Gs("completed")
              }));
            ds.addEventListener("ended", Ys), xs.onerror = () => {
              Gs("recorderError")
            }, "ended" !== ds.readyState ? ss.isPlaying() || Gs("completed") : Gs("captureLost")
          }))
        }(Gs, rs, is);
        if (Gs.pause(), "inactive" !== is.state && is.stop(), await xs, "captureLost" === Es) return void Bs.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Es) return void Bs.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const qs = null !== (Ss = null === (Ts = Gs.playbackFailure) || void 0 === Ts ? void 0 : Ts.call(Gs)) && void 0 !== Ss ? Ss : null;
        if (null !== qs) return void Bs.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${qs} Nothing was saved.`
        });
        const Vs = new Blob(Fs, {
          type: ds
        });
        Vs.size > 0 ? (0, fs.d)(Vs, function(ss, ds) {
          const xs = function(ss) {
            return "mp4" === ss ? "mp4" : "webm"
          }(ds);
          if (ss) return `${ss.replace(/\.bloxdreplay$/i,"")}.${xs}`;
          return `bloxd-replay-${Date.now()}.${xs}`
        }(Gs.fileName(), Ys.format)) : Bs.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (ys) {
        console.error("Replay video export failed", ys), Bs.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ys instanceof Error ? ys.message : "Something went wrong while exporting."
        })
      } finally {
        if (is && "inactive" !== is.state) try {
          is.stop()
        } catch (ys) {
          console.error("Failed to stop MediaRecorder", ys)
        }! function() {
          const ss = es.Howler.masterGain;
          if (bs && ss) {
            try {
              ss.disconnect(bs)
            } catch (ys) {
              console.error("Failed to disconnect Howler export tee", ys)
            }
            bs = null
          } else bs = null
        }();
        for (const ss of Ns.getTracks()) ss.stop();
        if (Os)
          for (const ss of Os.getTracks()) ss.stop();
        null !== Ls && Gs.setPlaybackSpeed(Ls), Gs.pause(), Us(Gs), Gs.reopenViewer()
      }
    }
  },
  6668: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Howl: () => Bs.Howl,
      Howler: () => Bs.Howler,
      howlerOutput: () => rs,
      musicOutput: () => us,
      readyAudioContext: () => gs,
      whenAudioOutput: () => Fs
    });
    var fs, Bs = xs(6674),
      Gs = xs(5313),
      Ys = xs(6094);
    const Xs = Bs.Howler,
      rs = Xs;

    function Es() {
      var ss, ds;
      if (Xs.ctx || !Xs.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ys.h)()) return;
      const xs = navigator.audioSession;
      let fs;
      "auto" === (null === xs || void 0 === xs ? void 0 : xs.type) && (xs.type = "ambient");
      try {
        fs = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Bs = fs.createGain();
      Bs.gain.setValueAtTime(Xs._muted ? 0 : null !== (ss = Xs._volume) && void 0 !== ss ? ss : 1, fs.currentTime), Bs.connect(fs.destination), Xs.ctx = fs, Xs.masterGain = Bs, null === (ds = Xs._setup) || void 0 === ds || ds.call(Xs)
    }
    Xs._mobileUnloaded = !0;
    const qs = Xs.volume.bind(Bs.Howler);
    Xs.volume = function() {
      return Es(), qs(...arguments)
    };
    const Ns = Xs.mute.bind(Bs.Howler);
    Xs.mute = ss => (Es(), Ns(ss));
    const Ks = Bs.Howl.prototype,
      ws = Ks.init;
    Ks.init = function(ss) {
      return Es(), ws.call(this, ss)
    };
    let Ls = [];
    const Vs = Xs._setup;

    function Fs(ss) {
      Xs.ctx && Xs.masterGain ? ss() : Ls.push(ss)
    }

    function is() {
      for (; Xs._html5AudioPool.length < Xs.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, Xs._releaseHtml5Audio(ss)
      }
      for (const ds of Xs._howls)
        if (!ds._webAudio)
          for (const xs of ds._getSoundIds()) {
            var ss;
            const fs = null === (ss = ds._soundById(xs)) || void 0 === ss ? void 0 : ss._node;
            fs && !fs._unlocked && (fs._unlocked = !0, fs.load())
          }
    }
    Xs._setup = function() {
      if (null === Vs || void 0 === Vs || Vs.call(this), Xs.ctx && Xs.masterGain && Ls.length > 0) {
        const ds = Ls;
        Ls = [];
        for (const xs of ds) try {
          xs()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, Ys.h)() && (Xs._unlockAudio = () => {
      const ss = Xs.ctx;
      if (Xs._audioUnlocked || !ss) return;
      Xs.autoUnlock = !1;
      const ds = ss.createBuffer(1, 1, 22050);
      Xs._scratchBuffer = ds;
      const xs = new AbortController;
      let fs = "afterPaint";
      const Bs = () => {
          var fs;
          if (Xs._audioUnlocked) return;
          null === (fs = Xs._autoResume) || void 0 === fs || fs.call(Xs);
          const Bs = ss.createBufferSource();
          Bs.buffer = ds, Bs.connect(ss.destination), Bs.start(0), ss.resume().catch((() => {})), Bs.onended = () => {
            Bs.disconnect(0), Xs._audioUnlocked = !0, xs.abort();
            for (const ss of Xs._howls) ss._emit("unlock")
          }
        },
        rs = () => {
          is(), Bs()
        },
        Es = ds => {
          if (is(), "inTap" === fs) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Bs()
          } else "afterPaint" === fs && (fs = "queued", (0, Gs.c)(ds.timeStamp, (() => {
            fs = "inTap", Bs()
          })))
        };
      for (const Gs of ["touchstart", "touchend"]) document.addEventListener(Gs, rs, {
        capture: !0,
        signal: xs.signal
      });
      for (const Gs of Ys.e) document.addEventListener(Gs, Es, {
        capture: !0,
        signal: xs.signal
      })
    });
    let Os = 0;
    const ps = null === (fs = Xs._autoSuspend) || void 0 === fs ? void 0 : fs.bind(Bs.Howler);

    function us() {
      gs();
      const {
        ctx: ss,
        masterGain: ds
      } = Xs;
      return ss && ds ? {
        ctx: ss,
        destination: ds,
        holdAwake: ss => {
          var ds, xs;
          (Os += ss ? 1 : -1, ss) ? null === (ds = Xs._autoResume) || void 0 === ds || ds.call(Xs): null === (xs = Xs._autoSuspend) || void 0 === xs || xs.call(Xs)
        },
        sleep: () => {
          var ds;
          if (Os > 0 || "suspending" === Xs.state || "running" !== ss.state) return;
          Xs._suspendTimer && (clearTimeout(Xs._suspendTimer), Xs._suspendTimer = null), null === (ds = Xs._autoSuspend) || void 0 === ds || ds.call(Xs);
          const xs = Xs._suspendTimer;
          if (null === xs || void 0 === xs) return;
          clearTimeout(xs), Xs._suspendTimer = null, Xs.state = "suspending";
          const fs = () => {
            var ss, ds;
            (Xs.state = "suspended", Xs._resumeAfterSuspend) && (delete Xs._resumeAfterSuspend, null === (ss = Xs._autoResume) || void 0 === ss || ss.call(Xs), null === (ds = Xs._autoSuspend) || void 0 === ds || ds.call(Xs))
          };
          ss.suspend().then(fs, fs)
        },
        wake: () => {
          var ds;
          "running" !== ss.state && (null === (ds = Xs._autoResume) || void 0 === ds || ds.call(Xs), ss.resume().catch((() => {})))
        }
      } : null
    }

    function gs() {
      var ss;
      (Xs.volume(), Xs.ctx && Xs.autoUnlock) && (null === (ss = Xs._unlockAudio) || void 0 === ss || ss.call(Xs))
    }
    ps && (Xs._autoSuspend = () => Os > 0 ? Bs.Howler : ps())
  },
  53946: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      g: () => Bs
    });
    const fs = ["recording", "freecam", "keyframe"];

    function Bs() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  67157: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      HOLD_TIMEOUT_MS: () => Es,
      ReplayViewer: () => Ns
    });
    var fs = xs(10999),
      Bs = xs(40150),
      Gs = xs(40131),
      Ys = xs(40167),
      Xs = xs(6603),
      rs = xs(53946);
    const Es = 1e4,
      qs = new Set(["eK"]);
    class Ns {
      constructor(ss) {
        var ds;
        this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (ds = ss.now) && void 0 !== ds ? ds : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Xs.xd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get er() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? fs.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ss, ds) {
        var xs, Gs, Ys, rs;
        const {
          client: Es
        } = this.deps;
        if (!this.playback) {
          if (!Es.setPlayback(!0)) throw new Error(fs.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const qs = this.epoch;
        let Ns;
        try {
          Ns = await Es.open(ss, (() => (0, Bs.e)(ss, ds)))
        } finally {
          this.loadingOpens--
        }
        if (qs !== this.epoch && "reloading" !== Ns) throw new Error(fs.c.coreStopped.text);
        if ("opening" !== Ns) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ss = function(ss) {
            switch (ss) {
              case "reloading":
                return null;
              case "stopped":
              case Xs.md.ModuleTrap:
                return fs.c.coreStopped;
              case Xs.md.ModuleLoad:
                return fs.c.viewerLoadFailed;
              case Xs.md.TooLarge:
                return fs.c.cantOpen
            }
          }(Ns);
          if (null === ss) return;
          throw new Error(ss.text)
        }
        return this.rejectSave(new Error(fs.c.saveClosed.text)), this.fileName = null !== (xs = null !== (Gs = ds.fileName) && void 0 !== Gs ? Gs : null === (Ys = ds.fileHandle) || void 0 === Ys ? void 0 : Ys.name) && void 0 !== xs ? xs : null, this.fileHandle = null !== (rs = ds.fileHandle) && void 0 !== rs ? rs : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ss, ds) => {
          this.pendingOpen = {
            resolve: ss,
            reject: ds
          }
        }))
      }
      play() {
        this.holds.has("eK") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("eK")
      }
      seek(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = this.lastView;
        null !== xs && (ds || ss < xs.zE) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, ds)
      }
      setSpeed(ss) {
        this.deps.client.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.client.setCameraMode(ss)
      }
      cycleCameraMode() {
        const ss = this.lastView;
        null !== ss && ss.state !== Xs.xd.None && this.setCameraMode(rs.c[(rs.c.indexOf(ss.cameraMode) + 1) % rs.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ss) {
        this.edited(this.deps.client.setKeyframe(ss))
      }
      moveKeyframe(ss, ds) {
        this.edited(this.deps.client.moveKeyframe(ss, ds))
      }
      deleteKeyframes(ss, ds) {
        this.edited(this.deps.client.deleteKeyframes(ss, ds))
      }
      setMark(ss) {
        this.edited(this.deps.client.setMark(ss))
      }
      crop(ss, ds) {
        return !(ds <= ss) && (null !== this.pendingSave ? (this.deps.notify(fs.c.saveBusy), !1) : !!this.deps.client.crop(ss, ds) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(fs.c.saveBusy.text)) : new Promise(((ss, ds) => {
          const xs = {
            resolve: ss,
            reject: ds
          };
          this.pendingSave = xs, this.editsAtSave = this.edits, this.deps.client.save((0, rs.g)()).then((ss => {
            this.pendingSave === xs && this.saveStarted(ss)
          }), (ss => {
            this.pendingSave === xs && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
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
      markSaved(ss, ds) {
        var xs, fs;
        this.fileHandle = ss, this.fileName = null !== (xs = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== fs ? fs : ds) && void 0 !== xs ? xs : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(fs.c.coreStopped.text)), this.rejectSave(new Error(fs.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ss, ds, xs;
        const fs = this.deps.client.view(),
          Bs = fs !== this.lastView;
        this.lastView = fs, this.opening && null !== fs && fs.state !== Xs.xd.None && fs.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ys.h)()), this.cropAsked ? (this.cropAsked = !1, null !== fs && fs.state === Xs.xd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== fs && fs.state !== Xs.xd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Gs = 0 === this.settleFrames && 0 === (null !== (ss = null === (ds = (xs = this.deps).meshPending) || void 0 === ds ? void 0 : ds.call(xs)) && void 0 !== ss ? ss : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Gs && this.release("opening"), this.holds.has("seek") && Gs && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Gs && this.release("crop");
        const rs = this.now();
        for (const [Ys, Xs] of this.holds) !qs.has(Ys) && rs - Xs >= Es && this.release(Ys);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Bs && this.deps.onChange()
      }
      cropped() {
        (0, Ys.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ss) {
        switch (ss.reason) {
          case Xs.md.TooLarge:
            break;
          case Xs.md.Open:
          case Xs.md.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ds = (0, Gs.f)(ss.version) ? fs.c.replayTooOld : fs.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(ds), this.settleOpen(new Error(ds.text));
            break
          }
          case Xs.md.Crop:
            if (ss.code === Xs.id.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(fs.c.cropFailed);
            break;
          case Xs.md.ModuleTrap:
          case Xs.md.ModuleLoad:
          case Xs.md.Port:
            this.moduleEnded(ss.reason === Xs.md.ModuleTrap ? fs.c.coreStopped : fs.c.cantOpen);
            break;
          case Xs.md.NotLive:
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
        const ds = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ds || void 0 === ds || ds.resolve(ss)
      }
      saveFailed(ss) {
        this.rejectSave(new Error(ss ? fs.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ss) {
        ss && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(fs.c.cropBusy.text)) : this.deps.notify(fs.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ss) {
        const ds = this.pendingOpen;
        this.pendingOpen = null, null === ss ? null === ds || void 0 === ds || ds.resolve() : null === ds || void 0 === ds || ds.reject(ss)
      }
      rejectSave(ss) {
        const ds = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ds || void 0 === ds || ds.reject(ss)
      }
      hold(ss) {
        const ds = 0 === this.holds.size;
        this.holds.set(ss, this.now()), ds && this.deps.setHoldDraws(!0)
      }
      release(ss) {
        this.holds.delete(ss) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  67151: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      MESH_TAIL_MS: () => Es,
      PLAY_START_TIMEOUT_MS: () => Xs,
      startWasmReplayVideoExport: () => Ns
    });
    var fs = xs(42584),
      Bs = xs(67157),
      Gs = xs(6603),
      Ys = xs(3831);
    const Xs = Bs.HOLD_TIMEOUT_MS + 5e3,
      rs = 50,
      Es = 200;

    function qs(ss) {
      var ds;
      return (null === (ds = ss.view) || void 0 === ds ? void 0 : ds.state) === Gs.xd.Cropping || ss.er.includes("crop")
    }

    function Ns(ss) {
      return (0, fs.d)((() => function(ss) {
        var ds, xs, fs, Bs, Ns, Ks;
        const ws = ss.viewer(),
          Ls = null !== (ds = null === ws || void 0 === ws ? void 0 : ws.view) && void 0 !== ds ? ds : null,
          Vs = ss.canvas();
        if (!ws || !Ls || Ls.state === Gs.xd.None || 0 === Ls.totalTicks || !Vs || qs(ws)) return null;
        const Fs = null !== (xs = ss.now) && void 0 !== xs ? xs : () => performance.now(),
          is = ws.id,
          Os = () => {
            const ds = ss.viewer();
            return ds === ws && ds.id === is && ds.isOpen ? ds : null
          },
          ps = Math.min(null !== (fs = null === (Bs = Ls.mark) || void 0 === Bs ? void 0 : Bs.outTick) && void 0 !== fs ? fs : 1 / 0, Ls.totalTicks - 1);
        let us = null,
          gs = !1;
        const es = () => {
          var ss, ds;
          return (null === (ss = Os()) || void 0 === ss || null === (ds = ss.view) || void 0 === ds ? void 0 : ds.state) === Gs.xd.Playing
        };
        return {
          dV: Gs.Ld,
          playbackMarkInTick: null !== (Ns = null === (Ks = Ls.mark) || void 0 === Ks ? void 0 : Ks.inTick) && void 0 !== Ns ? Ns : null,
          startFailure: () => {
            const ss = Os();
            return null === ss ? "Another replay opened. Export it again from there." : qs(ss) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ss, ds;
            return null !== (ss = null === (ds = Os()) || void 0 === ds ? void 0 : ds.fileName) && void 0 !== ss ? ss : null
          },
          playbackSpeed: () => {
            var ss, ds, xs;
            return null !== (ss = null === (ds = Os()) || void 0 === ds || null === (xs = ds.view) || void 0 === xs ? void 0 : xs.speed) && void 0 !== ss ? ss : 1
          },
          setPlaybackSpeed: ss => {
            var ds;
            null === (ds = Os()) || void 0 === ds || ds.setSpeed(ss)
          },
          play: () => {
            var ss;
            gs = !1, us = Fs(), null === (ss = Os()) || void 0 === ss || ss.play()
          },
          pause: () => {
            var ss;
            null === (ss = Os()) || void 0 === ss || ss.pause()
          },
          seekToTick: ss => {
            var ds;
            null === (ds = Os()) || void 0 === ds || ds.seek(ss, !0)
          },
          seekSettled: () => new Promise((ss => {
            const ds = setInterval((() => {
              const xs = Os();
              null === xs ? (clearInterval(ds), ss()) : xs.er.includes("seek") || (clearInterval(ds), setTimeout(ss, Es))
            }), rs)
          })),
          isPlaying: () => {
            var ss, ds, xs;
            return null !== us && null !== Os() && (!!es() || !gs && (null !== (ss = null === (ds = Os()) || void 0 === ds || null === (xs = ds.view) || void 0 === xs ? void 0 : xs.zE) && void 0 !== ss ? ss : 0) < ps && Fs() - us < Xs)
          },
          watchPlayback: ds => {
            const xs = ss.watchViewer((() => {
                gs ||= null !== us && es(), ds()
              })),
              fs = setTimeout(ds, Xs + 1);
            return () => {
              clearTimeout(fs), xs()
            }
          },
          playbackFailure: () => {
            var ss, ds;
            const xs = Os();
            return null === xs ? "The replay closed before the video finished." : (null !== (ss = null === (ds = xs.view) || void 0 === ds ? void 0 : ds.zE) && void 0 !== ss ? ss : 0) >= ps ? null : gs ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Vs,
          closeViewer: () => {
            ss.requestViewer("close")
          },
          reopenViewer: () => {
            ss.requestViewer("open")
          },
          holdInput: Ys.h
        }
      }(ss)))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);