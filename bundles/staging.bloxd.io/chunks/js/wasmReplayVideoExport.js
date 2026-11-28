export const id = 79;
export const ids = [73, 79, 110];
export const modules = {
  38438: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Vt,
      e: () => pt
    });
    var dt = bt(645),
      qt = bt(27),
      Kt = bt(38408);
    const Wt = "replayFileKeptForReload",
      Dt = "replayFileKeptForReloadAt",
      Qt = "replayFileKeptForReloadTab",
      Ct = 3e5,
      Jt = 5e3;
    async function Vt(tt, jt) {
      const bt = Date.now(),
        Kt = {
          at: bt,
          bytes: tt,
          source: jt
        },
        Ct = await Promise.race([(async () => await qt.e.setItem(Dt, bt) && qt.e.setItem(Wt, Kt))(), (0, dt.K)(Jt).then((() => !1))]);
      Ct || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Vt = {
        at: bt,
        tJ: Ct
      };
      qt.j.setItem(Qt, Vt)
    }
    async function pt() {
      var tt;
      const jt = qt.j.getItem(Qt);
      null !== jt && qt.j.removeItem(Qt);
      const bt = Date.now(),
        dt = await qt.e.getItem(Dt),
        Jt = null !== jt && bt - jt.at <= Ct,
        Vt = null !== jt && dt === jt.at;
      let pt = null;
      if (null !== dt && (Vt || ("number" !== typeof dt || bt - dt > Ct)) && (pt = Jt && Vt && jt.tJ ? await qt.e.getItem(Wt) : null, await Promise.all([qt.e.removeItem(Dt), qt.e.removeItem(Wt)])), !Jt) return null;
      if ((null === (tt = pt) || void 0 === tt ? void 0 : tt.at) !== jt.at) throw new Error(Kt.e.replayNotKept.text);
      return {
        bytes: pt.bytes,
        source: pt.source
      }
    }
  },
  38435: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      h: () => Kt,
      k: () => qt
    });
    const dt = [9];

    function qt(tt) {
      return dt.includes(tt)
    }

    function Kt(tt) {
      return null !== tt && tt >= 3 && tt < dt[0]
    }
  },
  38408: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      f: () => Ct,
      h: () => Qt
    });
    var dt = bt(19);
    const qt = 1500,
      Kt = 1e3,
      Wt = {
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
      Dt = new Set(Object.values(Wt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Qt(tt) {
      return tt instanceof Error && Dt.has(tt.message) ? tt.message : void 0
    }

    function Ct(tt) {
      var jt;
      const bt = null !== (jt = tt.timeoutMs) && void 0 !== jt ? jt : "Error" === tt.type ? qt : Kt;
      dt.k.kC("showBottomMessage", {
        message: tt.text,
        timeoutLength: bt,
        type: tt.type
      })
    }
  },
  38446: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      g: () => qt
    });
    const dt = "data-replay-ui-active",
      qt = [{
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
  38449: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct,
      g: () => Vt,
      h: () => Jt
    });
    var dt = bt(16),
      qt = bt(19),
      Kt = bt(38446);

    function Wt() {
      const tt = {};
      for (const {
          group: jt
        }
        of Kt.g) tt[jt] = !0;
      return tt
    }
    let Dt = Wt();

    function Qt() {
      qt.k.kC("replayViewer|uiVisibilityChanged")
    }

    function Ct() {
      return Dt
    }

    function Jt(tt, jt) {
      Dt[tt] !== jt && (Dt = {
        ...Dt,
        [tt]: jt
      }, "nametag" === tt && dt.e.set({
        areNametagsHidden: !jt
      }), Qt())
    }

    function Vt() {
      Dt = Wt(), dt.e.set({
        areNametagsHidden: !1
      }), Qt()
    }
  },
  40740: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ht
    });
    var dt = bt(1893),
      qt = bt(1461),
      Kt = bt(44),
      Wt = bt(1116),
      Dt = bt.n(Wt),
      Qt = bt(1545),
      Ct = bt(75);
    const Jt = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Vt = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function pt(tt) {
      return "webm" === tt ? Jt : Vt
    }

    function It(tt) {
      for (const jt of tt)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(jt)) return jt;
      return null
    }

    function Tt(tt) {
      return null !== It(pt(tt))
    }
    var nt = bt(1317);
    const ot = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function rt() {
      return Tt("webm") ? "webm" : Tt("mp4") ? "mp4" : "webm"
    }

    function it(tt) {
      let {
        cards: jt
      } = tt;
      return (0, nt.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: jt.map((tt => (0, nt.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, nt.jsx)("div", {
            className: Dt()("ReplayVideoExportOptionCard", {
              Selected: tt.selected,
              Disabled: tt.disabled
            }),
            onClick: () => {
              tt.disabled || tt.onSelect()
            },
            children: (0, nt.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, nt.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: tt.label
              }), (0, nt.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: tt.description
              })]
            })
          }), tt.disabled && tt.disabledReason && (0, nt.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: tt.disabledReason
          })]
        }, tt.id)))
      })
    }
    const Rt = (0, Kt.memo)((function(tt) {
      let {
        hasPlaybackMark: jt,
        canIncludeUi: bt,
        includeUiDisabledReason: dt,
        selectionRef: qt,
        closePopup: Wt
      } = tt;
      const Dt = Tt("webm") || Tt("mp4"),
        [Jt, Vt] = (0, Kt.useState)(rt),
        [pt, It] = (0, Kt.useState)(bt),
        Rt = Dt && Tt(Jt);
      if (!Dt) {
        const tt = (0, Ct.isMobile)() ? "screen recording" : "OBS";
        return (0, nt.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, nt.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, nt.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${tt}.`
          }), (0, nt.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, nt.jsx)(Qt.H, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                qt.options = null, Wt()
              },
              children: "Close"
            })
          })]
        })
      }
      const zt = jt ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        lt = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !pt,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            It(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: pt,
          disabled: !bt,
          disabledReason: dt,
          onSelect: () => {
            It(!0)
          }
        }],
        Bt = ot.map((tt => {
          const jt = Tt(tt.id);
          return {
            id: tt.id,
            label: tt.label,
            description: tt.description,
            selected: Jt === tt.id,
            disabled: !jt,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Vt(tt.id)
            }
          }
        }));
      return (0, nt.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, nt.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, nt.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: zt
        }), (0, nt.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, nt.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, nt.jsx)(it, {
            cards: lt
          })]
        }), (0, nt.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, nt.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, nt.jsx)(it, {
            cards: Bt
          })]
        }), (0, nt.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, nt.jsx)(Qt.q, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !Rt,
            onClick: () => {
              qt.options = {
                format: Jt,
                includeUi: bt && pt
              }, Wt()
            },
            children: "Export"
          }), (0, nt.jsx)(Qt.H, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              qt.options = null, Wt()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var zt = bt(5645),
      lt = bt(38446),
      Bt = bt(38449);
    let Yt = null;

    function Nt() {
      return function() {
        const tt = (0, Bt.d)();
        for (const {
            group: jt,
            dataAttr: bt
          }
          of lt.g)
          if (bt && tt[jt]) return !0;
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
    async function vt(tt, jt, bt) {
      return tt ? async function() {
        const tt = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const jt of tt.getAudioTracks()) jt.stop(), tt.removeTrack(jt);
        return tt
      }(): jt().captureStream(Math.max(1, Math.round(bt)))
    }
    var Ot = bt(40563);
    let St = !1;

    function Mt(tt) {
      tt.holdInput(!1), (0, Ot.h)(!1)
    }
    async function Ht(tt) {
      var jt, bt;
      if ((0, Ot.e)() || St) return;
      const Kt = tt();
      if (!Kt) return;
      St = !0;
      let Wt = null;
      const Dt = Kt.playbackMarkInTick,
        {
          canIncludeUi: Qt,
          includeUiDisabledReason: Ct
        } = Nt();
      try {
        Wt = await async function(tt) {
          let {
            hasPlaybackMark: jt,
            canIncludeUi: bt,
            includeUiDisabledReason: dt
          } = tt;
          const Kt = {
              options: null
            },
            Wt = qt.NotificationProvider.showCustomPopup({
              body: tt => (0, nt.jsx)(Rt, {
                hasPlaybackMark: jt,
                canIncludeUi: bt,
                includeUiDisabledReason: dt,
                selectionRef: Kt,
                closePopup: tt
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Wt.getResult() ? null : Kt.options
        }({
          hasPlaybackMark: null !== Dt,
          canIncludeUi: Qt,
          includeUiDisabledReason: Ct
        })
      } finally {
        St = !1
      }
      if (!Wt) return;
      const Jt = null !== (jt = null === (bt = Kt.startFailure) || void 0 === bt ? void 0 : bt.call(Kt)) && void 0 !== jt ? jt : null;
      if (null !== Jt) return void qt.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Jt
      });
      if (! function(tt) {
          return !(0, Ot.e)() && ((0, Ot.h)(!0), tt.holdInput(!0), !0)
        }(Kt)) return;
      let Vt = null;
      try {
        Vt = await vt(Wt.includeUi, (() => Kt.canvas()), Kt.hG)
      } catch (ct) {
        return console.error("Failed to create video stream for export", ct), Mt(Kt), void qt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ct instanceof Error ? ct.message : "Could not start capture."
        })
      }
      let Tt = null;
      const ot = [];
      let rt = null,
        it = null;
      try {
        var lt, Bt, Ht;
        Tt = Kt.playbackSpeed(), Kt.closeViewer(), Kt.setPlaybackSpeed(1), Kt.pause(), Kt.seekToTick(null !== Dt && void 0 !== Dt ? Dt : 0);
        const tt = await async function() {
          const tt = zt.Howler.masterGain;
          if (!zt.Howler.ctx || !tt) return null;
          await zt.Howler.ctx.resume();
          const jt = zt.Howler.ctx.createMediaStreamDestination();
          tt.connect(jt), Yt = jt;
          const [bt] = jt.stream.getAudioTracks();
          return null !== bt && void 0 !== bt ? bt : null
        }();
        it = new MediaStream;
        for (const dt of Vt.getVideoTracks()) it.addTrack(dt);
        tt && it.addTrack(tt);
        const jt = function(tt) {
          const jt = It(pt(tt));
          if (!jt) throw new Error(`No MediaRecorder mime type available for ${tt}`);
          return jt
        }(Wt.format);
        rt = new MediaRecorder(it, {
          mimeType: jt,
          videoBitsPerSecond: 8e6
        }), rt.ondataavailable = tt => {
          tt.data.size > 0 && ot.push(tt.data)
        };
        const bt = new Promise((tt => {
          rt.onstop = () => {
            tt()
          }
        }));
        await (null === (lt = Kt.seekSettled) || void 0 === lt ? void 0 : lt.call(Kt));
        const [Qt] = Vt.getVideoTracks();
        rt.start(250), Kt.play();
        const Ct = await
        function(tt, jt, bt) {
          return new Promise((dt => {
            let qt = !1;
            const Kt = tt => {
                qt || (qt = !0, Dt(), jt.removeEventListener("ended", Wt), dt(tt))
              },
              Wt = () => {
                Kt("captureLost")
              },
              Dt = tt.watchPlayback((() => {
                tt.isPlaying() || Kt("completed")
              }));
            jt.addEventListener("ended", Wt), bt.onerror = () => {
              Kt("recorderError")
            }, "ended" !== jt.readyState ? tt.isPlaying() || Kt("completed") : Kt("captureLost")
          }))
        }(Kt, Qt, rt);
        if (Kt.pause(), "inactive" !== rt.state && rt.stop(), await bt, "captureLost" === Ct) return void qt.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Ct) return void qt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Jt = null !== (Bt = null === (Ht = Kt.playbackFailure) || void 0 === Ht ? void 0 : Ht.call(Kt)) && void 0 !== Bt ? Bt : null;
        if (null !== Jt) return void qt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Jt} Nothing was saved.`
        });
        const nt = new Blob(ot, {
          type: jt
        });
        nt.size > 0 ? (0, dt.e)(nt, function(tt, jt) {
          const bt = function(tt) {
            return "mp4" === tt ? "mp4" : "webm"
          }(jt);
          if (tt) return `${tt.replace(/\.bloxdreplay$/i,"")}.${bt}`;
          return `bloxd-replay-${Date.now()}.${bt}`
        }(Kt.fileName(), Wt.format)) : qt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (ct) {
        console.error("Replay video export failed", ct), qt.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ct instanceof Error ? ct.message : "Something went wrong while exporting."
        })
      } finally {
        if (rt && "inactive" !== rt.state) try {
          rt.stop()
        } catch (ct) {
          console.error("Failed to stop MediaRecorder", ct)
        }! function() {
          const tt = zt.Howler.masterGain;
          if (Yt && tt) {
            try {
              tt.disconnect(Yt)
            } catch (ct) {
              console.error("Failed to disconnect Howler export tee", ct)
            }
            Yt = null
          } else Yt = null
        }();
        for (const tt of Vt.getTracks()) tt.stop();
        if (it)
          for (const tt of it.getTracks()) tt.stop();
        null !== Tt && Kt.setPlaybackSpeed(Tt), Kt.pause(), Mt(Kt), Kt.reopenViewer()
      }
    }
  },
  5645: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      Howl: () => qt.Howl,
      Howler: () => qt.Howler,
      musicOutput: () => ot,
      readyAudioContext: () => rt
    });
    var dt, qt = bt(5648),
      Kt = bt(4690),
      Wt = bt(5390);
    const Dt = qt.Howler;

    function Qt() {
      var tt, jt;
      if (Dt.ctx || !Dt.usingWebAudio || "undefined" === typeof AudioContext || !(0, Wt.i)()) return;
      const bt = navigator.audioSession;
      let dt;
      "auto" === (null === bt || void 0 === bt ? void 0 : bt.type) && (bt.type = "ambient");
      try {
        dt = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const qt = dt.createGain();
      qt.gain.setValueAtTime(Dt._muted ? 0 : null !== (tt = Dt._volume) && void 0 !== tt ? tt : 1, dt.currentTime), qt.connect(dt.destination), Dt.ctx = dt, Dt.masterGain = qt, null === (jt = Dt._setup) || void 0 === jt || jt.call(Dt)
    }
    Dt._mobileUnloaded = !0;
    const Ct = Dt.volume.bind(qt.Howler);
    Dt.volume = function() {
      return Qt(), Ct(...arguments)
    };
    const Jt = Dt.mute.bind(qt.Howler);
    Dt.mute = tt => (Qt(), Jt(tt));
    const Vt = qt.Howl.prototype,
      pt = Vt.init;

    function It() {
      for (; Dt._html5AudioPool.length < Dt.html5PoolSize;) {
        const tt = new Audio;
        tt._unlocked = !0, Dt._releaseHtml5Audio(tt)
      }
      for (const jt of Dt._howls)
        if (!jt._webAudio)
          for (const bt of jt._getSoundIds()) {
            var tt;
            const dt = null === (tt = jt._soundById(bt)) || void 0 === tt ? void 0 : tt._node;
            dt && !dt._unlocked && (dt._unlocked = !0, dt.load())
          }
    }
    Vt.init = function(tt) {
      return Qt(), pt.call(this, tt)
    }, (0, Wt.i)() && (Dt._unlockAudio = () => {
      const tt = Dt.ctx;
      if (Dt._audioUnlocked || !tt) return;
      Dt.autoUnlock = !1;
      const jt = tt.createBuffer(1, 1, 22050);
      Dt._scratchBuffer = jt;
      const bt = new AbortController;
      let dt = "afterPaint";
      const qt = () => {
          var dt;
          if (Dt._audioUnlocked) return;
          null === (dt = Dt._autoResume) || void 0 === dt || dt.call(Dt);
          const qt = tt.createBufferSource();
          qt.buffer = jt, qt.connect(tt.destination), qt.start(0), tt.resume().catch((() => {})), qt.onended = () => {
            qt.disconnect(0), Dt._audioUnlocked = !0, bt.abort();
            for (const tt of Dt._howls) tt._emit("unlock")
          }
        },
        Qt = () => {
          It(), qt()
        },
        Ct = jt => {
          if (It(), "inTap" === dt) {
            if ("running" === tt.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), qt()
          } else "afterPaint" === dt && (dt = "queued", (0, Kt.b)(jt.timeStamp, (() => {
            dt = "inTap", qt()
          })))
        };
      for (const Kt of ["touchstart", "touchend"]) document.addEventListener(Kt, Qt, {
        capture: !0,
        signal: bt.signal
      });
      for (const Kt of Wt.c) document.addEventListener(Kt, Ct, {
        capture: !0,
        signal: bt.signal
      })
    });
    let Tt = 0;
    const nt = null === (dt = Dt._autoSuspend) || void 0 === dt ? void 0 : dt.bind(qt.Howler);

    function ot() {
      rt();
      const {
        ctx: tt,
        masterGain: jt
      } = Dt;
      return tt && jt ? {
        ctx: tt,
        destination: jt,
        holdAwake: tt => {
          var jt, bt;
          (Tt += tt ? 1 : -1, tt) ? null === (jt = Dt._autoResume) || void 0 === jt || jt.call(Dt): null === (bt = Dt._autoSuspend) || void 0 === bt || bt.call(Dt)
        },
        wake: () => {
          var jt;
          "running" !== tt.state && (null === (jt = Dt._autoResume) || void 0 === jt || jt.call(Dt), tt.resume().catch((() => {})))
        }
      } : null
    }

    function rt() {
      var tt;
      (Dt.volume(), Dt.ctx && Dt.autoUnlock) && (null === (tt = Dt._unlockAudio) || void 0 === tt || tt.call(Dt))
    }
    nt && (Dt._autoSuspend = () => Tt > 0 ? qt.Howler : nt())
  },
  54962: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      e: () => qt
    });
    const dt = ["recording", "freecam", "keyframe"];

    function qt() {
      const tt = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(tt[1]) << 32n | BigInt(tt[0])
    }
  },
  64635: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      HOLD_TIMEOUT_MS: () => Ct,
      ReplayViewer: () => Vt
    });
    var dt = bt(38408),
      qt = bt(38438),
      Kt = bt(38435),
      Wt = bt(38449),
      Dt = bt(5589),
      Qt = bt(54962);
    const Ct = 1e4,
      Jt = new Set(["JI"]);
    class Vt {
      constructor(tt) {
        var jt;
        this.deps = tt, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (jt = tt.now) && void 0 !== jt ? jt : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Dt.ud.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get ED() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? dt.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(tt, jt) {
        var bt, Kt, Wt, Qt;
        const {
          client: Ct
        } = this.deps;
        if (!this.playback) {
          if (!Ct.setPlayback(!0)) throw new Error(dt.e.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Jt = this.epoch;
        let Vt;
        try {
          Vt = await Ct.open(tt, (() => (0, qt.d)(tt, jt)))
        } finally {
          this.loadingOpens--
        }
        if (Jt !== this.epoch && "reloading" !== Vt) throw new Error(dt.e.coreStopped.text);
        if ("opening" !== Vt) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const tt = function(tt) {
            switch (tt) {
              case "reloading":
                return null;
              case "stopped":
              case Dt.kd.ModuleTrap:
                return dt.e.coreStopped;
              case Dt.kd.ModuleLoad:
                return dt.e.viewerLoadFailed;
              case Dt.kd.TooLarge:
                return dt.e.cantOpen
            }
          }(Vt);
          if (null === tt) return;
          throw new Error(tt.text)
        }
        return this.rejectSave(new Error(dt.e.saveClosed.text)), this.fileName = null !== (bt = null !== (Kt = jt.fileName) && void 0 !== Kt ? Kt : null === (Wt = jt.fileHandle) || void 0 === Wt ? void 0 : Wt.name) && void 0 !== bt ? bt : null, this.fileHandle = null !== (Qt = jt.fileHandle) && void 0 !== Qt ? Qt : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((tt, jt) => {
          this.pendingOpen = {
            resolve: tt,
            reject: jt
          }
        }))
      }
      play() {
        this.holds.has("JI") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("JI")
      }
      seek(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = this.lastView;
        null !== bt && (jt || tt < bt.BJ) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(tt, jt)
      }
      setSpeed(tt) {
        this.deps.client.setSpeed(tt)
      }
      setCameraMode(tt) {
        this.deps.client.setCameraMode(tt)
      }
      cycleCameraMode() {
        const tt = this.lastView;
        null !== tt && tt.state !== Dt.ud.None && this.setCameraMode(Qt.c[(Qt.c.indexOf(tt.cameraMode) + 1) % Qt.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(tt) {
        this.edited(this.deps.client.setKeyframe(tt))
      }
      moveKeyframe(tt, jt) {
        this.edited(this.deps.client.moveKeyframe(tt, jt))
      }
      deleteKeyframes(tt, jt) {
        this.edited(this.deps.client.deleteKeyframes(tt, jt))
      }
      setMark(tt) {
        this.edited(this.deps.client.setMark(tt))
      }
      crop(tt, jt) {
        return !(jt <= tt) && (null !== this.pendingSave ? (this.deps.notify(dt.e.saveBusy), !1) : !!this.deps.client.crop(tt, jt) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(dt.e.saveBusy.text)) : new Promise(((tt, jt) => {
          const bt = {
            resolve: tt,
            reject: jt
          };
          this.pendingSave = bt, this.editsAtSave = this.edits, this.deps.client.save((0, Qt.e)()).then((tt => {
            this.pendingSave === bt && this.saveStarted(tt)
          }), (tt => {
            this.pendingSave === bt && this.rejectSave(tt instanceof Error ? tt : new Error(String(tt)))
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
      markSaved(tt, jt) {
        var bt, dt;
        this.fileHandle = tt, this.fileName = null !== (bt = null !== (dt = null === tt || void 0 === tt ? void 0 : tt.name) && void 0 !== dt ? dt : jt) && void 0 !== bt ? bt : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(dt.e.coreStopped.text)), this.rejectSave(new Error(dt.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var tt, jt, bt;
        const dt = this.deps.client.view(),
          qt = dt !== this.lastView;
        this.lastView = dt, this.opening && null !== dt && dt.state !== Dt.ud.None && dt.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Wt.g)()), this.cropAsked ? (this.cropAsked = !1, null !== dt && dt.state === Dt.ud.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== dt && dt.state !== Dt.ud.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Kt = 0 === this.settleFrames && 0 === (null !== (tt = null === (jt = (bt = this.deps).meshPending) || void 0 === jt ? void 0 : jt.call(bt)) && void 0 !== tt ? tt : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Kt && this.release("opening"), this.holds.has("seek") && Kt && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Kt && this.release("crop");
        const Qt = this.now();
        for (const [Wt, Dt] of this.holds) !Jt.has(Wt) && Qt - Dt >= Ct && this.release(Wt);
        this.saveRefused && !this.cropping && this.saveFailed(!1), qt && this.deps.onChange()
      }
      cropped() {
        (0, Wt.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(tt) {
        switch (tt.reason) {
          case Dt.kd.TooLarge:
            break;
          case Dt.kd.Open:
          case Dt.kd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const jt = (0, Kt.h)(tt.version) ? dt.e.replayTooOld : dt.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(jt), this.settleOpen(new Error(jt.text));
            break
          }
          case Dt.kd.Crop:
            if (tt.code === Dt.hd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(dt.e.cropFailed);
            break;
          case Dt.kd.ModuleTrap:
          case Dt.kd.ModuleLoad:
          case Dt.kd.Port:
            this.moduleEnded(tt.reason === Dt.kd.ModuleTrap ? dt.e.coreStopped : dt.e.cantOpen);
            break;
          case Dt.kd.NotLive:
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
        const jt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jt || void 0 === jt || jt.resolve(tt)
      }
      saveFailed(tt) {
        this.rejectSave(new Error(tt ? dt.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(tt) {
        tt && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(dt.e.cropBusy.text)) : this.deps.notify(dt.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(tt) {
        const jt = this.pendingOpen;
        this.pendingOpen = null, null === tt ? null === jt || void 0 === jt || jt.resolve() : null === jt || void 0 === jt || jt.reject(tt)
      }
      rejectSave(tt) {
        const jt = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jt || void 0 === jt || jt.reject(tt)
      }
      hold(tt) {
        const jt = 0 === this.holds.size;
        this.holds.set(tt, this.now()), jt && this.deps.setHoldDraws(!0)
      }
      release(tt) {
        this.holds.delete(tt) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  64632: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      MESH_TAIL_MS: () => Ct,
      PLAY_START_TIMEOUT_MS: () => Dt,
      startWasmReplayVideoExport: () => Vt
    });
    var dt = bt(40740),
      qt = bt(64635),
      Kt = bt(5589),
      Wt = bt(3343);
    const Dt = qt.HOLD_TIMEOUT_MS + 5e3,
      Qt = 50,
      Ct = 200;

    function Jt(tt) {
      var jt;
      return (null === (jt = tt.view) || void 0 === jt ? void 0 : jt.state) === Kt.ud.Cropping || tt.ED.includes("crop")
    }

    function Vt(tt) {
      return (0, dt.b)((() => function(tt) {
        var jt, bt, dt, qt, Vt, pt;
        const It = tt.viewer(),
          Tt = null !== (jt = null === It || void 0 === It ? void 0 : It.view) && void 0 !== jt ? jt : null,
          nt = tt.canvas();
        if (!It || !Tt || Tt.state === Kt.ud.None || 0 === Tt.totalTicks || !nt || Jt(It)) return null;
        const ot = null !== (bt = tt.now) && void 0 !== bt ? bt : () => performance.now(),
          rt = It.id,
          it = () => {
            const jt = tt.viewer();
            return jt === It && jt.id === rt && jt.isOpen ? jt : null
          },
          Rt = Math.min(null !== (dt = null === (qt = Tt.mark) || void 0 === qt ? void 0 : qt.outTick) && void 0 !== dt ? dt : 1 / 0, Tt.totalTicks - 1);
        let zt = null,
          lt = !1;
        const Bt = () => {
          var tt, jt;
          return (null === (tt = it()) || void 0 === tt || null === (jt = tt.view) || void 0 === jt ? void 0 : jt.state) === Kt.ud.Playing
        };
        return {
          hG: Kt.Kd,
          playbackMarkInTick: null !== (Vt = null === (pt = Tt.mark) || void 0 === pt ? void 0 : pt.inTick) && void 0 !== Vt ? Vt : null,
          startFailure: () => {
            const tt = it();
            return null === tt ? "Another replay opened. Export it again from there." : Jt(tt) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var tt, jt;
            return null !== (tt = null === (jt = it()) || void 0 === jt ? void 0 : jt.fileName) && void 0 !== tt ? tt : null
          },
          playbackSpeed: () => {
            var tt, jt, bt;
            return null !== (tt = null === (jt = it()) || void 0 === jt || null === (bt = jt.view) || void 0 === bt ? void 0 : bt.speed) && void 0 !== tt ? tt : 1
          },
          setPlaybackSpeed: tt => {
            var jt;
            null === (jt = it()) || void 0 === jt || jt.setSpeed(tt)
          },
          play: () => {
            var tt;
            lt = !1, zt = ot(), null === (tt = it()) || void 0 === tt || tt.play()
          },
          pause: () => {
            var tt;
            null === (tt = it()) || void 0 === tt || tt.pause()
          },
          seekToTick: tt => {
            var jt;
            null === (jt = it()) || void 0 === jt || jt.seek(tt, !0)
          },
          seekSettled: () => new Promise((tt => {
            const jt = setInterval((() => {
              const bt = it();
              null === bt ? (clearInterval(jt), tt()) : bt.ED.includes("seek") || (clearInterval(jt), setTimeout(tt, Ct))
            }), Qt)
          })),
          isPlaying: () => {
            var tt, jt, bt;
            return null !== zt && null !== it() && (!!Bt() || !lt && (null !== (tt = null === (jt = it()) || void 0 === jt || null === (bt = jt.view) || void 0 === bt ? void 0 : bt.BJ) && void 0 !== tt ? tt : 0) < Rt && ot() - zt < Dt)
          },
          watchPlayback: jt => {
            const bt = tt.watchViewer((() => {
                lt ||= null !== zt && Bt(), jt()
              })),
              dt = setTimeout(jt, Dt + 1);
            return () => {
              clearTimeout(dt), bt()
            }
          },
          playbackFailure: () => {
            var tt, jt;
            const bt = it();
            return null === bt ? "The replay closed before the video finished." : (null !== (tt = null === (jt = bt.view) || void 0 === jt ? void 0 : jt.BJ) && void 0 !== tt ? tt : 0) >= Rt ? null : lt ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => nt,
          closeViewer: () => {
            tt.requestViewer("close")
          },
          reopenViewer: () => {
            tt.requestViewer("open")
          },
          holdInput: Wt.c
        }
      }(tt)))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);