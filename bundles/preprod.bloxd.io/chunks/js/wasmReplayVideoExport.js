export const id = 88;
export const ids = [82, 88, 123];
export const modules = {
  37414: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      e: () => bt,
      f: () => Gt,
      i: () => et,
      l: () => Ut
    });
    var Lt = ht(97),
      Rt = ht(2187);
    const At = ".bloxdreplay",
      bt = "application/octet-stream";

    function Ut() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${At}`
    }

    function Gt() {
      return !(0, Lt.isMobileApp)()
    }

    function et(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ut();
      return (0, Rt.b)(new Blob([tt], {
        type: bt
      }), pt), pt
    }
  },
  41108: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => mt,
      f: () => Tt
    });
    var Lt = ht(723),
      Rt = ht(39),
      At = ht(11620);
    const bt = "replayFileKeptForReload",
      Ut = "replayFileKeptForReloadAt",
      Gt = "replayFileKeptForReloadTab",
      et = 3e5,
      kt = 5e3;
    async function mt(tt, pt) {
      const ht = Date.now(),
        At = {
          at: ht,
          bytes: tt,
          source: pt
        },
        et = await Promise.race([(async () => await Rt.f.setItem(Ut, ht) && Rt.f.setItem(bt, At))(), (0, Lt.R)(kt).then((() => !1))]);
      et || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const mt = {
        at: ht,
        km: et
      };
      Rt.h.setItem(Gt, mt)
    }
    async function Tt() {
      var tt;
      const pt = Rt.h.getItem(Gt);
      null !== pt && Rt.h.removeItem(Gt);
      const ht = Date.now(),
        Lt = await Rt.f.getItem(Ut),
        kt = null !== pt && ht - pt.at <= et,
        mt = null !== pt && Lt === pt.at;
      let Tt = null;
      if (null !== Lt && (mt || ("number" !== typeof Lt || ht - Lt > et)) && (Tt = kt && mt && pt.km ? await Rt.f.getItem(bt) : null, await Promise.all([Rt.f.removeItem(Ut), Rt.f.removeItem(bt)])), !kt) return null;
      if ((null === (tt = Tt) || void 0 === tt ? void 0 : tt.at) !== pt.at) throw new Error(At.b.replayNotKept.text);
      return {
        bytes: Tt.bytes,
        source: Tt.source
      }
    }
  },
  41096: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      h: () => At,
      i: () => Rt
    });
    const Lt = [9];

    function Rt(tt) {
      return Lt.includes(tt)
    }

    function At(tt) {
      return null !== tt && tt >= 3 && tt < Lt[0]
    }
  },
  11620: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      c: () => et,
      d: () => kt,
      e: () => Gt
    });
    var Lt = ht(26);
    const Rt = 1500,
      At = 1e3,
      bt = {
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
      Ut = new Set(Object.values(bt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Gt(tt) {
      return tt instanceof Error && Ut.has(tt.message) ? tt.message : void 0
    }

    function et(tt) {
      Lt.m.bm("hideBottomMessage", tt.text)
    }

    function kt(tt) {
      var pt;
      const ht = null !== (pt = tt.timeoutMs) && void 0 !== pt ? pt : "Error" === tt.type ? Rt : At;
      Lt.m.bm("showBottomMessage", {
        message: tt.text,
        timeoutLength: ht,
        type: tt.type
      })
    }
  },
  41116: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt,
      d: () => Rt
    });
    const Lt = "data-replay-ui-active",
      Rt = [{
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
  41123: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et,
      e: () => mt,
      i: () => kt
    });
    var Lt = ht(22),
      Rt = ht(26),
      At = ht(41116);

    function bt() {
      const tt = {};
      for (const {
          group: pt
        }
        of At.d) tt[pt] = !0;
      return tt
    }
    let Ut = bt();

    function Gt() {
      Rt.m.bm("replayViewer|uiVisibilityChanged")
    }

    function et() {
      return Ut
    }

    function kt(tt, pt) {
      Ut[tt] !== pt && (Ut = {
        ...Ut,
        [tt]: pt
      }, "nametag" === tt && Lt.b.set({
        areNametagsHidden: !pt
      }), Gt())
    }

    function mt() {
      Ut = bt(), Lt.b.set({
        areNametagsHidden: !1
      }), Gt()
    }
  },
  43620: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => dt
    });
    var Lt = ht(2187),
      Rt = ht(1631),
      At = ht(64),
      bt = ht(1330),
      Ut = ht.n(bt),
      Gt = ht(1762),
      et = ht(97);
    const kt = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      mt = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Tt(tt) {
      return "webm" === tt ? kt : mt
    }

    function Ot(tt) {
      for (const pt of tt)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(pt)) return pt;
      return null
    }

    function rt(tt) {
      return null !== Ot(Tt(tt))
    }
    var ft = ht(1504);
    const Kt = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function it() {
      return rt("webm") ? "webm" : rt("mp4") ? "mp4" : "webm"
    }

    function qt(tt) {
      let {
        cards: pt
      } = tt;
      return (0, ft.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: pt.map((tt => (0, ft.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, ft.jsx)("div", {
            className: Ut()("ReplayVideoExportOptionCard", {
              Selected: tt.selected,
              Disabled: tt.disabled
            }),
            onClick: () => {
              tt.disabled || tt.onSelect()
            },
            children: (0, ft.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, ft.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: tt.label
              }), (0, ft.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: tt.description
              })]
            })
          }), tt.disabled && tt.disabledReason && (0, ft.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: tt.disabledReason
          })]
        }, tt.id)))
      })
    }
    const ot = (0, At.memo)((function(tt) {
      let {
        hasPlaybackMark: pt,
        canIncludeUi: ht,
        includeUiDisabledReason: Lt,
        selectionRef: Rt,
        closePopup: bt
      } = tt;
      const Ut = rt("webm") || rt("mp4"),
        [kt, mt] = (0, At.useState)(it),
        [Tt, Ot] = (0, At.useState)(ht),
        ot = Ut && rt(kt);
      if (!Ut) {
        const tt = (0, et.isMobile)() ? "screen recording" : "OBS";
        return (0, ft.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, ft.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, ft.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${tt}.`
          }), (0, ft.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, ft.jsx)(Gt.J, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                Rt.options = null, bt()
              },
              children: "Close"
            })
          })]
        })
      }
      const It = pt ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Qt = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Tt,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Ot(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Tt,
          disabled: !ht,
          disabledReason: Lt,
          onSelect: () => {
            Ot(!0)
          }
        }],
        Yt = Kt.map((tt => {
          const pt = rt(tt.id);
          return {
            id: tt.id,
            label: tt.label,
            description: tt.description,
            selected: kt === tt.id,
            disabled: !pt,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              mt(tt.id)
            }
          }
        }));
      return (0, ft.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, ft.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, ft.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: It
        }), (0, ft.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ft.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, ft.jsx)(qt, {
            cards: Qt
          })]
        }), (0, ft.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ft.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, ft.jsx)(qt, {
            cards: Yt
          })]
        }), (0, ft.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, ft.jsx)(Gt.m, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !ot,
            onClick: () => {
              Rt.options = {
                format: kt,
                includeUi: ht && Tt
              }, bt()
            },
            children: "Export"
          }), (0, ft.jsx)(Gt.J, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              Rt.options = null, bt()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var It = ht(37414),
      Qt = ht(11620),
      Yt = ht(7199),
      Bt = ht(41116),
      Dt = ht(41123);
    let Mt = null;

    function Ct() {
      return function() {
        const tt = (0, Dt.b)();
        for (const {
            group: pt,
            dataAttr: ht
          }
          of Bt.d)
          if (ht && tt[pt]) return !0;
        return !1
      }() ? function() {
        var tt;
        return "function" === typeof(null === (tt = navigator.mediaDevices) || void 0 === tt ? void 0 : tt.getDisplayMedia)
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
    async function jt(tt, pt, ht) {
      return tt ? async function() {
        const tt = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const pt of tt.getAudioTracks()) pt.stop(), tt.removeTrack(pt);
        return tt
      }(): pt().captureStream(Math.max(1, Math.round(ht)))
    }
    var lt = ht(43409);
    let Xt = !1;

    function st(tt) {
      tt.holdInput(!1), (0, lt.c)(!1)
    }
    async function dt(tt) {
      var pt, ht;
      if ((0, lt.b)() || Xt) return;
      const At = tt();
      if (!At) return;
      if (!(0, It.f)()) return void Rt.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Qt.b.appCantSave.text,
        confirmText: "OK"
      });
      Xt = !0;
      let bt = null;
      const Ut = At.playbackMarkInTick,
        {
          canIncludeUi: Gt,
          includeUiDisabledReason: et
        } = Ct();
      try {
        bt = await async function(tt) {
          let {
            hasPlaybackMark: pt,
            canIncludeUi: ht,
            includeUiDisabledReason: Lt
          } = tt;
          const At = {
              options: null
            },
            bt = Rt.NotificationProvider.showCustomPopup({
              body: tt => (0, ft.jsx)(ot, {
                hasPlaybackMark: pt,
                canIncludeUi: ht,
                includeUiDisabledReason: Lt,
                selectionRef: At,
                closePopup: tt
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await bt.getResult() ? null : At.options
        }({
          hasPlaybackMark: null !== Ut,
          canIncludeUi: Gt,
          includeUiDisabledReason: et
        })
      } finally {
        Xt = !1
      }
      if (!bt) return;
      const kt = null !== (pt = null === (ht = At.startFailure) || void 0 === ht ? void 0 : ht.call(At)) && void 0 !== pt ? pt : null;
      if (null !== kt) return void Rt.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: kt
      });
      if (! function(tt) {
          return !(0, lt.b)() && ((0, lt.c)(!0), tt.holdInput(!0), !0)
        }(At)) return;
      let mt = null;
      try {
        mt = await jt(bt.includeUi, (() => At.canvas()), At.Ri)
      } catch (Wt) {
        return console.error("Failed to create video stream for export", Wt), st(At), void Rt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Wt instanceof Error ? Wt.message : "Could not start capture."
        })
      }
      let rt = null;
      const Kt = [];
      let it = null,
        qt = null;
      try {
        var Bt, Dt, dt;
        rt = At.playbackSpeed(), At.closeViewer(), At.setPlaybackSpeed(1), At.pause(), At.seekToTick(null !== Ut && void 0 !== Ut ? Ut : 0);
        const tt = await async function() {
          const tt = Yt.Howler.masterGain;
          if (!Yt.Howler.ctx || !tt) return null;
          await Yt.Howler.ctx.resume();
          const pt = Yt.Howler.ctx.createMediaStreamDestination();
          tt.connect(pt), Mt = pt;
          const [ht] = pt.stream.getAudioTracks();
          return null !== ht && void 0 !== ht ? ht : null
        }();
        qt = new MediaStream;
        for (const Lt of mt.getVideoTracks()) qt.addTrack(Lt);
        tt && qt.addTrack(tt);
        const pt = function(tt) {
          const pt = Ot(Tt(tt));
          if (!pt) throw new Error(`No MediaRecorder mime type available for ${tt}`);
          return pt
        }(bt.format);
        it = new MediaRecorder(qt, {
          mimeType: pt,
          videoBitsPerSecond: 8e6
        }), it.ondataavailable = tt => {
          tt.data.size > 0 && Kt.push(tt.data)
        };
        const ht = new Promise((tt => {
          it.onstop = () => {
            tt()
          }
        }));
        await (null === (Bt = At.seekSettled) || void 0 === Bt ? void 0 : Bt.call(At));
        const [Gt] = mt.getVideoTracks();
        it.start(250), At.play();
        const et = await
        function(tt, pt, ht) {
          return new Promise((Lt => {
            let Rt = !1;
            const At = tt => {
                Rt || (Rt = !0, Ut(), pt.removeEventListener("ended", bt), Lt(tt))
              },
              bt = () => {
                At("captureLost")
              },
              Ut = tt.watchPlayback((() => {
                tt.isPlaying() || At("completed")
              }));
            pt.addEventListener("ended", bt), ht.onerror = () => {
              At("recorderError")
            }, "ended" !== pt.readyState ? tt.isPlaying() || At("completed") : At("captureLost")
          }))
        }(At, Gt, it);
        if (At.pause(), "inactive" !== it.state && it.stop(), await ht, "captureLost" === et) return void Rt.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === et) return void Rt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const kt = null !== (Dt = null === (dt = At.playbackFailure) || void 0 === dt ? void 0 : dt.call(At)) && void 0 !== Dt ? Dt : null;
        if (null !== kt) return void Rt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${kt} Nothing was saved.`
        });
        const ft = new Blob(Kt, {
          type: pt
        });
        ft.size > 0 ? (0, Lt.b)(ft, function(tt, pt) {
          const ht = function(tt) {
            return "mp4" === tt ? "mp4" : "webm"
          }(pt);
          if (tt) return `${tt.replace(/\.bloxdreplay$/i,"")}.${ht}`;
          return `bloxd-replay-${Date.now()}.${ht}`
        }(At.fileName(), bt.format)) : Rt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Wt) {
        console.error("Replay video export failed", Wt), Rt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Wt instanceof Error ? Wt.message : "Something went wrong while exporting."
        })
      } finally {
        if (it && "inactive" !== it.state) try {
          it.stop()
        } catch (Wt) {
          console.error("Failed to stop MediaRecorder", Wt)
        }! function() {
          const tt = Yt.Howler.masterGain;
          if (Mt && tt) {
            try {
              tt.disconnect(Mt)
            } catch (Wt) {
              console.error("Failed to disconnect Howler export tee", Wt)
            }
            Mt = null
          } else Mt = null
        }();
        for (const tt of mt.getTracks()) tt.stop();
        if (qt)
          for (const tt of qt.getTracks()) tt.stop();
        null !== rt && At.setPlaybackSpeed(rt), At.pause(), st(At), At.reopenViewer()
      }
    }
  },
  7199: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Howl: () => Rt.Howl,
      Howler: () => Rt.Howler,
      howlerOutput: () => Gt,
      howlerResumed: () => Bt,
      musicOutput: () => It,
      readyAudioContext: () => Mt,
      resumeHowler: () => Yt,
      whenAudioOutput: () => Kt
    });
    var Lt, Rt = ht(7203),
      At = ht(5821),
      bt = ht(6644);
    const Ut = Rt.Howler,
      Gt = Ut;

    function et() {
      var tt, pt;
      if (Ut.ctx || !Ut.usingWebAudio || "undefined" === typeof AudioContext || !(0, bt.g)()) return;
      const ht = navigator.audioSession;
      let Lt;
      "auto" === (null === ht || void 0 === ht ? void 0 : ht.type) && (ht.type = "ambient");
      try {
        Lt = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Rt = Lt.createGain();
      Rt.gain.setValueAtTime(Ut._muted ? 0 : null !== (tt = Ut._volume) && void 0 !== tt ? tt : 1, Lt.currentTime), Rt.connect(Lt.destination), Ut.ctx = Lt, Ut.masterGain = Rt, null === (pt = Ut._setup) || void 0 === pt || pt.call(Ut)
    }
    Ut._mobileUnloaded = !0;
    const kt = Ut.volume.bind(Rt.Howler);
    Ut.volume = function() {
      return et(), kt(...arguments)
    };
    const mt = Ut.mute.bind(Rt.Howler);
    Ut.mute = tt => (et(), mt(tt));
    const Tt = Rt.Howl.prototype,
      Ot = Tt.init;
    Tt.init = function(tt) {
      return et(), Ot.call(this, tt)
    };
    let rt = [];
    const ft = Ut._setup;

    function Kt(tt) {
      Ut.ctx && Ut.masterGain ? tt() : rt.push(tt)
    }

    function it() {
      for (; Ut._html5AudioPool.length < Ut.html5PoolSize;) {
        const tt = new Audio;
        tt._unlocked = !0, Ut._releaseHtml5Audio(tt)
      }
      for (const pt of Ut._howls)
        if (!pt._webAudio)
          for (const ht of pt._getSoundIds()) {
            var tt;
            const Lt = null === (tt = pt._soundById(ht)) || void 0 === tt ? void 0 : tt._node;
            Lt && !Lt._unlocked && (Lt._unlocked = !0, Lt.load())
          }
    }
    Ut._setup = function() {
      if (null === ft || void 0 === ft || ft.call(this), Ut.ctx && Ut.masterGain && rt.length > 0) {
        const pt = rt;
        rt = [];
        for (const ht of pt) try {
          ht()
        } catch (tt) {
          console.error("Audio output waiter failed", tt)
        }
      }
    }, (0, bt.g)() && (Ut._unlockAudio = () => {
      const tt = Ut.ctx;
      if (Ut._audioUnlocked || !tt) return;
      Ut.autoUnlock = !1;
      const pt = tt.createBuffer(1, 1, 22050);
      Ut._scratchBuffer = pt;
      const ht = new AbortController;
      let Lt = "afterPaint";
      const Rt = () => {
          var Lt;
          if (Ut._audioUnlocked) return;
          null === (Lt = Ut._autoResume) || void 0 === Lt || Lt.call(Ut);
          const Rt = tt.createBufferSource();
          Rt.buffer = pt, Rt.connect(tt.destination), Rt.start(0), tt.resume().catch((() => {})), Rt.onended = () => {
            Rt.disconnect(0), Ut._audioUnlocked = !0, ht.abort();
            for (const tt of Ut._howls) tt._emit("unlock")
          }
        },
        Gt = () => {
          it(), Rt()
        },
        et = pt => {
          if (it(), "inTap" === Lt) {
            if ("running" === tt.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Rt()
          } else "afterPaint" === Lt && (Lt = "queued", (0, At.c)(pt.timeStamp, (() => {
            Lt = "inTap", Rt()
          })))
        };
      for (const At of ["touchstart", "touchend"]) document.addEventListener(At, Gt, {
        capture: !0,
        signal: ht.signal
      });
      for (const At of bt.c) document.addEventListener(At, et, {
        capture: !0,
        signal: ht.signal
      })
    });
    let qt = 0;
    const ot = null === (Lt = Ut._autoSuspend) || void 0 === Lt ? void 0 : Lt.bind(Rt.Howler);

    function It() {
      Mt();
      const {
        ctx: tt,
        masterGain: pt
      } = Ut;
      return tt && pt ? {
        ctx: tt,
        destination: pt,
        holdAwake: tt => {
          var pt, ht;
          (qt += tt ? 1 : -1, tt) ? null === (pt = Ut._autoResume) || void 0 === pt || pt.call(Ut): null === (ht = Ut._autoSuspend) || void 0 === ht || ht.call(Ut)
        },
        sleep: () => {
          var pt;
          if (qt > 0 || "suspending" === Ut.state || "running" !== tt.state) return;
          Qt(), null === (pt = Ut._autoSuspend) || void 0 === pt || pt.call(Ut);
          const ht = Ut._suspendTimer;
          if (null === ht || void 0 === ht) return;
          clearTimeout(ht), Ut._suspendTimer = null, Ut.state = "suspending";
          const Lt = () => {
            var tt, pt;
            (Ut.state = "suspended", Ut._resumeAfterSuspend) && (delete Ut._resumeAfterSuspend, null === (tt = Ut._autoResume) || void 0 === tt || tt.call(Ut), null === (pt = Ut._autoSuspend) || void 0 === pt || pt.call(Ut))
          };
          tt.suspend().then(Lt, Lt)
        },
        wake: Yt
      } : null
    }

    function Qt() {
      Ut._suspendTimer && (clearTimeout(Ut._suspendTimer), Ut._suspendTimer = null)
    }

    function Yt() {
      const tt = Ut.ctx;
      if (tt && "running" !== tt.state) {
        if ("suspending" === Ut.state) return Ut._resumeAfterSuspend = !0, void tt.resume().catch((() => {}));
        Qt(), tt.resume().then(Dt, (() => {}))
      }
    }

    function Bt() {
      "suspending" !== Ut.state ? Dt() : Ut._resumeAfterSuspend = !0
    }

    function Dt() {
      var tt;
      Ut.state = "running";
      for (const pt of Ut._howls) pt._emit("resume");
      null === (tt = Ut._autoSuspend) || void 0 === tt || tt.call(Ut)
    }

    function Mt() {
      var tt;
      (Ut.volume(), Ut.ctx && Ut.autoUnlock) && (null === (tt = Ut._unlockAudio) || void 0 === tt || tt.call(Ut))
    }
    ot && (Ut._autoSuspend = () => qt > 0 ? Rt.Howler : ot())
  },
  55336: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      e: () => Rt
    });
    const Lt = ["recording", "freecam", "keyframe"];

    function Rt() {
      const tt = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(tt[1]) << 32n | BigInt(tt[0])
    }
  },
  68392: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      HOLD_TIMEOUT_MS: () => et,
      ReplayViewer: () => mt
    });
    var Lt = ht(11620),
      Rt = ht(41108),
      At = ht(41096),
      bt = ht(41123),
      Ut = ht(7139),
      Gt = ht(55336);
    const et = 1e4,
      kt = new Set(["Dr"]);
    class mt {
      constructor(tt) {
        var pt;
        this.deps = tt, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (pt = tt.now) && void 0 !== pt ? pt : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ut.nd.None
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
        return this.cropping ? Lt.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(tt, pt) {
        var ht, At, bt, Gt;
        const {
          client: et
        } = this.deps;
        if (!this.playback) {
          if (!et.setPlayback(!0)) throw new Error(Lt.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const kt = this.epoch;
        let mt;
        try {
          mt = await et.open(tt, (() => (0, Rt.d)(tt, pt)))
        } finally {
          this.loadingOpens--
        }
        if (kt !== this.epoch && "reloading" !== mt) throw new Error(Lt.b.coreStopped.text);
        if ("opening" !== mt) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const tt = function(tt) {
            switch (tt) {
              case "reloading":
                return null;
              case "stopped":
              case Ut.ad.ModuleTrap:
                return Lt.b.coreStopped;
              case Ut.ad.ModuleLoad:
                return Lt.b.viewerLoadFailed;
              case Ut.ad.TooLarge:
                return Lt.b.cantOpen
            }
          }(mt);
          if (null === tt) return;
          throw new Error(tt.text)
        }
        return this.rejectSave(new Error(Lt.b.saveClosed.text)), this.fileName = null !== (ht = null !== (At = pt.fileName) && void 0 !== At ? At : null === (bt = pt.fileHandle) || void 0 === bt ? void 0 : bt.name) && void 0 !== ht ? ht : null, this.fileHandle = null !== (Gt = pt.fileHandle) && void 0 !== Gt ? Gt : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((tt, pt) => {
          this.pendingOpen = {
            resolve: tt,
            reject: pt
          }
        }))
      }
      play() {
        this.holds.has("Dr") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Dr")
      }
      seek(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = this.lastView;
        null !== ht && (pt || tt < ht.Pm) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(tt, pt)
      }
      setSpeed(tt) {
        this.deps.client.setSpeed(tt)
      }
      setCameraMode(tt) {
        this.deps.client.setCameraMode(tt)
      }
      cycleCameraMode() {
        const tt = this.lastView;
        null !== tt && tt.state !== Ut.nd.None && this.setCameraMode(Gt.d[(Gt.d.indexOf(tt.cameraMode) + 1) % Gt.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(tt) {
        this.edited(this.deps.client.setKeyframe(tt))
      }
      moveKeyframe(tt, pt) {
        this.edited(this.deps.client.moveKeyframe(tt, pt))
      }
      deleteKeyframes(tt, pt) {
        this.edited(this.deps.client.deleteKeyframes(tt, pt))
      }
      setMark(tt) {
        this.edited(this.deps.client.setMark(tt))
      }
      crop(tt, pt) {
        return !(pt <= tt) && (null !== this.pendingSave ? (this.deps.notify(Lt.b.saveBusy), !1) : !!this.deps.client.crop(tt, pt) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Lt.b.saveBusy.text)) : new Promise(((tt, pt) => {
          const ht = {
            resolve: tt,
            reject: pt
          };
          this.pendingSave = ht, this.editsAtSave = this.edits, this.deps.client.save((0, Gt.e)()).then((tt => {
            this.pendingSave === ht && this.saveStarted(tt)
          }), (tt => {
            this.pendingSave === ht && this.rejectSave(tt instanceof Error ? tt : new Error(String(tt)))
          }))
        }))
      }
      saveStarted(tt) {
        switch (tt) {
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
      markSaved(tt, pt) {
        var ht, Lt;
        this.fileHandle = tt, this.fileName = null !== (ht = null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.name) && void 0 !== Lt ? Lt : pt) && void 0 !== ht ? ht : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Lt.b.coreStopped.text)), this.rejectSave(new Error(Lt.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var tt, pt, ht;
        const Lt = this.deps.client.view(),
          Rt = Lt !== this.lastView;
        this.lastView = Lt, this.opening && null !== Lt && Lt.state !== Ut.nd.None && Lt.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, bt.e)()), this.cropAsked ? (this.cropAsked = !1, null !== Lt && Lt.state === Ut.nd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Lt && Lt.state !== Ut.nd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const At = 0 === this.settleFrames && 0 === (null !== (tt = null === (pt = (ht = this.deps).meshPending) || void 0 === pt ? void 0 : pt.call(ht)) && void 0 !== tt ? tt : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && At && this.release("opening"), this.holds.has("seek") && At && this.release("seek"), this.holds.has("crop") && !this.cropRunning && At && this.release("crop");
        const Gt = this.now();
        for (const [bt, Ut] of this.holds) !kt.has(bt) && Gt - Ut >= et && this.release(bt);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Rt && this.deps.onChange()
      }
      cropped() {
        (0, bt.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(tt) {
        switch (tt.reason) {
          case Ut.ad.TooLarge:
            break;
          case Ut.ad.Open:
          case Ut.ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const pt = (0, At.h)(tt.version) ? Lt.b.replayTooOld : Lt.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(pt), this.settleOpen(new Error(pt.text));
            break
          }
          case Ut.ad.Crop:
            if (tt.code === Ut.$c.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Lt.b.cropFailed);
            break;
          case Ut.ad.ModuleTrap:
          case Ut.ad.ModuleLoad:
          case Ut.ad.Port:
            this.moduleEnded(tt.reason === Ut.ad.ModuleTrap ? Lt.b.coreStopped : Lt.b.cantOpen);
            break;
          case Ut.ad.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${tt.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(tt) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(tt), this.settleOpen(new Error(tt.text))
      }
      saveDone(tt) {
        const pt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === pt || void 0 === pt || pt.resolve(tt)
      }
      saveFailed(tt) {
        this.rejectSave(new Error(tt ? Lt.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(tt) {
        tt && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Lt.b.cropBusy.text)) : this.deps.notify(Lt.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(tt) {
        const pt = this.pendingOpen;
        this.pendingOpen = null, null === tt ? null === pt || void 0 === pt || pt.resolve() : null === pt || void 0 === pt || pt.reject(tt)
      }
      rejectSave(tt) {
        const pt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === pt || void 0 === pt || pt.reject(tt)
      }
      hold(tt) {
        const pt = 0 === this.holds.size;
        this.holds.set(tt, this.now()), pt && this.deps.setHoldDraws(!0)
      }
      release(tt) {
        this.holds.delete(tt) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  68388: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      MESH_TAIL_MS: () => et,
      PLAY_START_TIMEOUT_MS: () => Ut,
      startWasmReplayVideoExport: () => mt
    });
    var Lt = ht(43620),
      Rt = ht(68392),
      At = ht(7139),
      bt = ht(3921);
    const Ut = Rt.HOLD_TIMEOUT_MS + 5e3,
      Gt = 50,
      et = 200;

    function kt(tt) {
      var pt;
      return (null === (pt = tt.view) || void 0 === pt ? void 0 : pt.state) === At.nd.Cropping || tt.held.includes("crop")
    }

    function mt(tt) {
      return (0, Lt.c)((() => function(tt) {
        var pt, ht, Lt, Rt, mt, Tt;
        const Ot = tt.viewer(),
          rt = null !== (pt = null === Ot || void 0 === Ot ? void 0 : Ot.view) && void 0 !== pt ? pt : null,
          ft = tt.canvas();
        if (!Ot || !rt || rt.state === At.nd.None || 0 === rt.totalTicks || !ft || kt(Ot)) return null;
        const Kt = null !== (ht = tt.now) && void 0 !== ht ? ht : () => performance.now(),
          it = Ot.id,
          qt = () => {
            const pt = tt.viewer();
            return pt === Ot && pt.id === it && pt.isOpen ? pt : null
          },
          ot = Math.min(null !== (Lt = null === (Rt = rt.mark) || void 0 === Rt ? void 0 : Rt.outTick) && void 0 !== Lt ? Lt : 1 / 0, rt.totalTicks - 1);
        let It = null,
          Qt = !1;
        const Yt = () => {
          var tt, pt;
          return (null === (tt = qt()) || void 0 === tt || null === (pt = tt.view) || void 0 === pt ? void 0 : pt.state) === At.nd.Playing
        };
        return {
          Ri: At.xd,
          playbackMarkInTick: null !== (mt = null === (Tt = rt.mark) || void 0 === Tt ? void 0 : Tt.inTick) && void 0 !== mt ? mt : null,
          startFailure: () => {
            const tt = qt();
            return null === tt ? "Another replay opened. Export it again from there." : kt(tt) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var tt, pt;
            return null !== (tt = null === (pt = qt()) || void 0 === pt ? void 0 : pt.fileName) && void 0 !== tt ? tt : null
          },
          playbackSpeed: () => {
            var tt, pt, ht;
            return null !== (tt = null === (pt = qt()) || void 0 === pt || null === (ht = pt.view) || void 0 === ht ? void 0 : ht.speed) && void 0 !== tt ? tt : 1
          },
          setPlaybackSpeed: tt => {
            var pt;
            null === (pt = qt()) || void 0 === pt || pt.setSpeed(tt)
          },
          play: () => {
            var tt;
            Qt = !1, It = Kt(), null === (tt = qt()) || void 0 === tt || tt.play()
          },
          pause: () => {
            var tt;
            null === (tt = qt()) || void 0 === tt || tt.pause()
          },
          seekToTick: tt => {
            var pt;
            null === (pt = qt()) || void 0 === pt || pt.seek(tt, !0)
          },
          seekSettled: () => new Promise((tt => {
            const pt = setInterval((() => {
              const ht = qt();
              null === ht ? (clearInterval(pt), tt()) : ht.held.includes("seek") || (clearInterval(pt), setTimeout(tt, et))
            }), Gt)
          })),
          isPlaying: () => {
            var tt, pt, ht;
            return null !== It && null !== qt() && (!!Yt() || !Qt && (null !== (tt = null === (pt = qt()) || void 0 === pt || null === (ht = pt.view) || void 0 === ht ? void 0 : ht.Pm) && void 0 !== tt ? tt : 0) < ot && Kt() - It < Ut)
          },
          watchPlayback: pt => {
            const ht = tt.watchViewer((() => {
                Qt ||= null !== It && Yt(), pt()
              })),
              Lt = setTimeout(pt, Ut + 1);
            return () => {
              clearTimeout(Lt), ht()
            }
          },
          playbackFailure: () => {
            var tt, pt;
            const ht = qt();
            return null === ht ? "The replay closed before the video finished." : (null !== (tt = null === (pt = ht.view) || void 0 === pt ? void 0 : pt.Pm) && void 0 !== tt ? tt : 0) >= ot ? null : Qt ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => ft,
          closeViewer: () => {
            tt.requestViewer("close")
          },
          reopenViewer: () => {
            tt.requestViewer("open")
          },
          holdInput: bt.d
        }
      }(tt)))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);