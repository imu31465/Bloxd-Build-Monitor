export const id = 86;
export const ids = [80, 86, 120];
export const modules = {
  36578: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      g: () => eI,
      j: () => MI,
      l: () => OI,
      m: () => gI
    });
    var WI = sI(117),
      QI = sI(2212);
    const TI = ".bloxdreplay",
      eI = "application/octet-stream";

    function gI() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${TI}`
    }

    function MI() {
      return !(0, WI.isMobileApp)()
    }

    function OI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gI();
      return (0, QI.d)(new Blob([II], {
        type: eI
      }), RI), RI
    }
  },
  40119: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => cI
    });
    var WI = sI(744),
      QI = sI(43),
      TI = sI(10966);
    const eI = "replayFileKeptForReload",
      gI = "replayFileKeptForReloadAt",
      MI = "replayFileKeptForReloadTab",
      OI = 3e5,
      lI = 5e3;
    async function AI(II, RI) {
      const sI = Date.now(),
        TI = {
          at: sI,
          bytes: II,
          source: RI
        },
        OI = await Promise.race([(async () => await QI.i.setItem(gI, sI) && QI.i.setItem(eI, TI))(), (0, WI.V)(lI).then((() => !1))]);
      OI || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const AI = {
        at: sI,
        gA: OI
      };
      QI.n.setItem(MI, AI)
    }
    async function cI() {
      var II;
      const RI = QI.n.getItem(MI);
      null !== RI && QI.n.removeItem(MI);
      const sI = Date.now(),
        WI = await QI.i.getItem(gI),
        lI = null !== RI && sI - RI.at <= OI,
        AI = null !== RI && WI === RI.at;
      let cI = null;
      if (null !== WI && (AI || ("number" !== typeof WI || sI - WI > OI)) && (cI = lI && AI && RI.gA ? await QI.i.getItem(eI) : null, await Promise.all([QI.i.removeItem(gI), QI.i.removeItem(eI)])), !lI) return null;
      if ((null === (II = cI) || void 0 === II ? void 0 : II.at) !== RI.at) throw new Error(TI.d.replayNotKept.text);
      return {
        bytes: cI.bytes,
        source: cI.source
      }
    }
  },
  40101: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      h: () => TI,
      i: () => QI
    });
    const WI = [9];

    function QI(II) {
      return WI.includes(II)
    }

    function TI(II) {
      return null !== II && II >= 3 && II < WI[0]
    }
  },
  10966: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => OI,
      h: () => lI,
      k: () => MI
    });
    var WI = sI(35);
    const QI = 1500,
      TI = 1e3,
      eI = {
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
      gI = new Set(Object.values(eI).filter((II => "Error" === II.type)).map((II => II.text)));

    function MI(II) {
      return II instanceof Error && gI.has(II.message) ? II.message : void 0
    }

    function OI(II) {
      WI.m.QA("hideBottomMessage", II.text)
    }

    function lI(II) {
      var RI;
      const sI = null !== (RI = II.timeoutMs) && void 0 !== RI ? RI : "Error" === II.type ? QI : TI;
      WI.m.QA("showBottomMessage", {
        message: II.text,
        timeoutLength: sI,
        type: II.type
      })
    }
  },
  40128: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      f: () => QI
    });
    const WI = "data-replay-ui-active",
      QI = [{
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
  40136: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI,
      f: () => AI,
      h: () => lI
    });
    var WI = sI(30),
      QI = sI(35),
      TI = sI(40128);

    function eI() {
      const II = {};
      for (const {
          group: RI
        }
        of TI.f) II[RI] = !0;
      return II
    }
    let gI = eI();

    function MI() {
      QI.m.QA("replayViewer|uiVisibilityChanged")
    }

    function OI() {
      return gI
    }

    function lI(II, RI) {
      gI[II] !== RI && (gI = {
        ...gI,
        [II]: RI
      }, "nametag" === II && WI.b.set({
        areNametagsHidden: !RI
      }), MI())
    }

    function AI() {
      gI = eI(), WI.b.set({
        areNametagsHidden: !1
      }), MI()
    }
  },
  42478: (II, RI, sI) => {
    sI.d(RI, {
      c: () => ZI
    });
    var WI = sI(2212),
      QI = sI(1703),
      TI = sI(73),
      eI = sI(1368),
      gI = sI.n(eI),
      MI = sI(1829),
      OI = sI(117);
    const lI = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      AI = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function cI(II) {
      return "webm" === II ? lI : AI
    }

    function zI(II) {
      for (const RI of II)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(RI)) return RI;
      return null
    }

    function JI(II) {
      return null !== zI(cI(II))
    }
    var qI = sI(1575);
    const XI = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function wI() {
      return JI("webm") ? "webm" : JI("mp4") ? "mp4" : "webm"
    }

    function EI(II) {
      let {
        cards: RI
      } = II;
      return (0, qI.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: RI.map((II => (0, qI.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, qI.jsx)("div", {
            className: gI()("ReplayVideoExportOptionCard", {
              Selected: II.selected,
              Disabled: II.disabled
            }),
            onClick: () => {
              II.disabled || II.onSelect()
            },
            children: (0, qI.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, qI.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: II.label
              }), (0, qI.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: II.description
              })]
            })
          }), II.disabled && II.disabledReason && (0, qI.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: II.disabledReason
          })]
        }, II.id)))
      })
    }
    const kI = (0, TI.memo)((function(II) {
      let {
        hasPlaybackMark: RI,
        canIncludeUi: sI,
        includeUiDisabledReason: WI,
        selectionRef: QI,
        closePopup: eI
      } = II;
      const gI = JI("webm") || JI("mp4"),
        [lI, AI] = (0, TI.useState)(wI),
        [cI, zI] = (0, TI.useState)(sI),
        kI = gI && JI(lI);
      if (!gI) {
        const II = (0, OI.isMobile)() ? "screen recording" : "OBS";
        return (0, qI.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, qI.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, qI.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${II}.`
          }), (0, qI.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, qI.jsx)(MI.R, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                QI.options = null, eI()
              },
              children: "Close"
            })
          })]
        })
      }
      const bI = RI ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        xI = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !cI,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            zI(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: cI,
          disabled: !sI,
          disabledReason: WI,
          onSelect: () => {
            zI(!0)
          }
        }],
        SI = XI.map((II => {
          const RI = JI(II.id);
          return {
            id: II.id,
            label: II.label,
            description: II.description,
            selected: lI === II.id,
            disabled: !RI,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              AI(II.id)
            }
          }
        }));
      return (0, qI.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, qI.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, qI.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: bI
        }), (0, qI.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, qI.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, qI.jsx)(EI, {
            cards: xI
          })]
        }), (0, qI.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, qI.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, qI.jsx)(EI, {
            cards: SI
          })]
        }), (0, qI.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, qI.jsx)(MI.s, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !kI,
            onClick: () => {
              QI.options = {
                format: lI,
                includeUi: sI && cI
              }, eI()
            },
            children: "Export"
          }), (0, qI.jsx)(MI.R, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              QI.options = null, eI()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var bI = sI(36578),
      xI = sI(10966),
      SI = sI(6515),
      HI = sI(40128),
      pI = sI(40136);
    let vI = null;

    function KI() {
      return function() {
        const II = (0, pI.d)();
        for (const {
            group: RI,
            dataAttr: sI
          }
          of HI.f)
          if (sI && II[RI]) return !0;
        return !1
      }() ? function() {
        var II;
        return "function" === typeof(null === (II = navigator.mediaDevices) || void 0 === II ? void 0 : II.getDisplayMedia)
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
    async function rI(II, RI, sI) {
      return II ? async function() {
        const II = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const RI of II.getAudioTracks()) RI.stop(), II.removeTrack(RI);
        return II
      }(): RI().captureStream(Math.max(1, Math.round(sI)))
    }
    var dI = sI(42293);
    let jI = !1;

    function nI(II) {
      II.holdInput(!1), (0, dI.e)(!1)
    }
    async function ZI(II) {
      var RI, sI;
      if ((0, dI.d)() || jI) return;
      const TI = II();
      if (!TI) return;
      if (!(0, bI.j)()) return void QI.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: xI.d.appCantSave.text,
        confirmText: "OK"
      });
      jI = !0;
      let eI = null;
      const gI = TI.playbackMarkInTick,
        {
          canIncludeUi: MI,
          includeUiDisabledReason: OI
        } = KI();
      try {
        eI = await async function(II) {
          let {
            hasPlaybackMark: RI,
            canIncludeUi: sI,
            includeUiDisabledReason: WI
          } = II;
          const TI = {
              options: null
            },
            eI = QI.NotificationProvider.showCustomPopup({
              body: II => (0, qI.jsx)(kI, {
                hasPlaybackMark: RI,
                canIncludeUi: sI,
                includeUiDisabledReason: WI,
                selectionRef: TI,
                closePopup: II
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await eI.getResult() ? null : TI.options
        }({
          hasPlaybackMark: null !== gI,
          canIncludeUi: MI,
          includeUiDisabledReason: OI
        })
      } finally {
        jI = !1
      }
      if (!eI) return;
      const lI = null !== (RI = null === (sI = TI.startFailure) || void 0 === sI ? void 0 : sI.call(TI)) && void 0 !== RI ? RI : null;
      if (null !== lI) return void QI.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: lI
      });
      if (! function(II) {
          return !(0, dI.d)() && ((0, dI.e)(!0), II.holdInput(!0), !0)
        }(TI)) return;
      let AI = null;
      try {
        AI = await rI(eI.includeUi, (() => TI.canvas()), TI.tX)
      } catch (LI) {
        return console.error("Failed to create video stream for export", LI), nI(TI), void QI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: LI instanceof Error ? LI.message : "Could not start capture."
        })
      }
      let JI = null;
      const XI = [];
      let wI = null,
        EI = null;
      try {
        var HI, pI, ZI;
        JI = TI.playbackSpeed(), TI.closeViewer(), TI.setPlaybackSpeed(1), TI.pause(), TI.seekToTick(null !== gI && void 0 !== gI ? gI : 0);
        const II = await async function() {
          const II = SI.Howler.masterGain;
          if (!SI.Howler.ctx || !II) return null;
          await SI.Howler.ctx.resume();
          const RI = SI.Howler.ctx.createMediaStreamDestination();
          II.connect(RI), vI = RI;
          const [sI] = RI.stream.getAudioTracks();
          return null !== sI && void 0 !== sI ? sI : null
        }();
        EI = new MediaStream;
        for (const WI of AI.getVideoTracks()) EI.addTrack(WI);
        II && EI.addTrack(II);
        const RI = function(II) {
          const RI = zI(cI(II));
          if (!RI) throw new Error(`No MediaRecorder mime type available for ${II}`);
          return RI
        }(eI.format);
        wI = new MediaRecorder(EI, {
          mimeType: RI,
          videoBitsPerSecond: 8e6
        }), wI.ondataavailable = II => {
          II.data.size > 0 && XI.push(II.data)
        };
        const sI = new Promise((II => {
          wI.onstop = () => {
            II()
          }
        }));
        await (null === (HI = TI.seekSettled) || void 0 === HI ? void 0 : HI.call(TI));
        const [MI] = AI.getVideoTracks();
        wI.start(250), TI.play();
        const OI = await
        function(II, RI, sI) {
          return new Promise((WI => {
            let QI = !1;
            const TI = II => {
                QI || (QI = !0, gI(), RI.removeEventListener("ended", eI), WI(II))
              },
              eI = () => {
                TI("captureLost")
              },
              gI = II.watchPlayback((() => {
                II.isPlaying() || TI("completed")
              }));
            RI.addEventListener("ended", eI), sI.onerror = () => {
              TI("recorderError")
            }, "ended" !== RI.readyState ? II.isPlaying() || TI("completed") : TI("captureLost")
          }))
        }(TI, MI, wI);
        if (TI.pause(), "inactive" !== wI.state && wI.stop(), await sI, "captureLost" === OI) return void QI.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === OI) return void QI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const lI = null !== (pI = null === (ZI = TI.playbackFailure) || void 0 === ZI ? void 0 : ZI.call(TI)) && void 0 !== pI ? pI : null;
        if (null !== lI) return void QI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${lI} Nothing was saved.`
        });
        const qI = new Blob(XI, {
          type: RI
        });
        qI.size > 0 ? (0, WI.d)(qI, function(II, RI) {
          const sI = function(II) {
            return "mp4" === II ? "mp4" : "webm"
          }(RI);
          if (II) return `${II.replace(/\.bloxdreplay$/i,"")}.${sI}`;
          return `bloxd-replay-${Date.now()}.${sI}`
        }(TI.fileName(), eI.format)) : QI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (LI) {
        console.error("Replay video export failed", LI), QI.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: LI instanceof Error ? LI.message : "Something went wrong while exporting."
        })
      } finally {
        if (wI && "inactive" !== wI.state) try {
          wI.stop()
        } catch (LI) {
          console.error("Failed to stop MediaRecorder", LI)
        }! function() {
          const II = SI.Howler.masterGain;
          if (vI && II) {
            try {
              II.disconnect(vI)
            } catch (LI) {
              console.error("Failed to disconnect Howler export tee", LI)
            }
            vI = null
          } else vI = null
        }();
        for (const II of AI.getTracks()) II.stop();
        if (EI)
          for (const II of EI.getTracks()) II.stop();
        null !== JI && TI.setPlaybackSpeed(JI), TI.pause(), nI(TI), TI.reopenViewer()
      }
    }
  },
  6515: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Howl: () => QI.Howl,
      Howler: () => QI.Howler,
      musicOutput: () => kI,
      readyAudioContext: () => bI,
      whenAudioOutput: () => qI
    });
    var WI, QI = sI(6517),
      TI = sI(5379),
      eI = sI(6167);
    const gI = QI.Howler;

    function MI() {
      var II, RI;
      if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, eI.g)()) return;
      const sI = navigator.audioSession;
      let WI;
      "auto" === (null === sI || void 0 === sI ? void 0 : sI.type) && (sI.type = "ambient");
      try {
        WI = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const QI = WI.createGain();
      QI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, WI.currentTime), QI.connect(WI.destination), gI.ctx = WI, gI.masterGain = QI, null === (RI = gI._setup) || void 0 === RI || RI.call(gI)
    }
    gI._mobileUnloaded = !0;
    const OI = gI.volume.bind(QI.Howler);
    gI.volume = function() {
      return MI(), OI(...arguments)
    };
    const lI = gI.mute.bind(QI.Howler);
    gI.mute = II => (MI(), lI(II));
    const AI = QI.Howl.prototype,
      cI = AI.init;
    AI.init = function(II) {
      return MI(), cI.call(this, II)
    };
    let zI = [];
    const JI = gI._setup;

    function qI(II) {
      gI.ctx && gI.masterGain ? II() : zI.push(II)
    }

    function XI() {
      for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
        const II = new Audio;
        II._unlocked = !0, gI._releaseHtml5Audio(II)
      }
      for (const RI of gI._howls)
        if (!RI._webAudio)
          for (const sI of RI._getSoundIds()) {
            var II;
            const WI = null === (II = RI._soundById(sI)) || void 0 === II ? void 0 : II._node;
            WI && !WI._unlocked && (WI._unlocked = !0, WI.load())
          }
    }
    gI._setup = function() {
      if (null === JI || void 0 === JI || JI.call(this), gI.ctx && gI.masterGain && zI.length > 0) {
        const RI = zI;
        zI = [];
        for (const sI of RI) try {
          sI()
        } catch (II) {
          console.error("Audio output waiter failed", II)
        }
      }
    }, (0, eI.g)() && (gI._unlockAudio = () => {
      const II = gI.ctx;
      if (gI._audioUnlocked || !II) return;
      gI.autoUnlock = !1;
      const RI = II.createBuffer(1, 1, 22050);
      gI._scratchBuffer = RI;
      const sI = new AbortController;
      let WI = "afterPaint";
      const QI = () => {
          var WI;
          if (gI._audioUnlocked) return;
          null === (WI = gI._autoResume) || void 0 === WI || WI.call(gI);
          const QI = II.createBufferSource();
          QI.buffer = RI, QI.connect(II.destination), QI.start(0), II.resume().catch((() => {})), QI.onended = () => {
            QI.disconnect(0), gI._audioUnlocked = !0, sI.abort();
            for (const II of gI._howls) II._emit("unlock")
          }
        },
        MI = () => {
          XI(), QI()
        },
        OI = RI => {
          if (XI(), "inTap" === WI) {
            if ("running" === II.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), QI()
          } else "afterPaint" === WI && (WI = "queued", (0, TI.c)(RI.timeStamp, (() => {
            WI = "inTap", QI()
          })))
        };
      for (const TI of ["touchstart", "touchend"]) document.addEventListener(TI, MI, {
        capture: !0,
        signal: sI.signal
      });
      for (const TI of eI.b) document.addEventListener(TI, OI, {
        capture: !0,
        signal: sI.signal
      })
    });
    let wI = 0;
    const EI = null === (WI = gI._autoSuspend) || void 0 === WI ? void 0 : WI.bind(QI.Howler);

    function kI() {
      bI();
      const {
        ctx: II,
        masterGain: RI
      } = gI;
      return II && RI ? {
        ctx: II,
        destination: RI,
        holdAwake: II => {
          var RI, sI;
          (wI += II ? 1 : -1, II) ? null === (RI = gI._autoResume) || void 0 === RI || RI.call(gI): null === (sI = gI._autoSuspend) || void 0 === sI || sI.call(gI)
        },
        wake: () => {
          var RI;
          "running" !== II.state && (null === (RI = gI._autoResume) || void 0 === RI || RI.call(gI), II.resume().catch((() => {})))
        }
      } : null
    }

    function bI() {
      var II;
      (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
    }
    EI && (gI._autoSuspend = () => wI > 0 ? QI.Howler : EI())
  },
  53999: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      g: () => QI
    });
    const WI = ["recording", "freecam", "keyframe"];

    function QI() {
      const II = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(II[1]) << 32n | BigInt(II[0])
    }
  },
  67037: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      HOLD_TIMEOUT_MS: () => OI,
      ReplayViewer: () => AI
    });
    var WI = sI(10966),
      QI = sI(40119),
      TI = sI(40101),
      eI = sI(40136),
      gI = sI(6446),
      MI = sI(53999);
    const OI = 1e4,
      lI = new Set(["XJ"]);
    class AI {
      constructor(II) {
        var RI;
        this.deps = II, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (RI = II.now) && void 0 !== RI ? RI : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== gI.xd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get GO() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? WI.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(II, RI) {
        var sI, TI, eI, MI;
        const {
          client: OI
        } = this.deps;
        if (!this.playback) {
          if (!OI.setPlayback(!0)) throw new Error(WI.d.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const lI = this.epoch;
        let AI;
        try {
          AI = await OI.open(II, (() => (0, QI.c)(II, RI)))
        } finally {
          this.loadingOpens--
        }
        if (lI !== this.epoch && "reloading" !== AI) throw new Error(WI.d.coreStopped.text);
        if ("opening" !== AI) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const II = function(II) {
            switch (II) {
              case "reloading":
                return null;
              case "stopped":
              case gI.od.ModuleTrap:
                return WI.d.coreStopped;
              case gI.od.ModuleLoad:
                return WI.d.viewerLoadFailed;
              case gI.od.TooLarge:
                return WI.d.cantOpen
            }
          }(AI);
          if (null === II) return;
          throw new Error(II.text)
        }
        return this.rejectSave(new Error(WI.d.saveClosed.text)), this.fileName = null !== (sI = null !== (TI = RI.fileName) && void 0 !== TI ? TI : null === (eI = RI.fileHandle) || void 0 === eI ? void 0 : eI.name) && void 0 !== sI ? sI : null, this.fileHandle = null !== (MI = RI.fileHandle) && void 0 !== MI ? MI : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((II, RI) => {
          this.pendingOpen = {
            resolve: II,
            reject: RI
          }
        }))
      }
      play() {
        this.holds.has("XJ") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("XJ")
      }
      seek(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = this.lastView;
        null !== sI && (RI || II < sI.nA) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(II, RI)
      }
      setSpeed(II) {
        this.deps.client.setSpeed(II)
      }
      setCameraMode(II) {
        this.deps.client.setCameraMode(II)
      }
      cycleCameraMode() {
        const II = this.lastView;
        null !== II && II.state !== gI.xd.None && this.setCameraMode(MI.c[(MI.c.indexOf(II.cameraMode) + 1) % MI.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(II) {
        this.edited(this.deps.client.setKeyframe(II))
      }
      moveKeyframe(II, RI) {
        this.edited(this.deps.client.moveKeyframe(II, RI))
      }
      deleteKeyframes(II, RI) {
        this.edited(this.deps.client.deleteKeyframes(II, RI))
      }
      setMark(II) {
        this.edited(this.deps.client.setMark(II))
      }
      crop(II, RI) {
        return !(RI <= II) && (null !== this.pendingSave ? (this.deps.notify(WI.d.saveBusy), !1) : !!this.deps.client.crop(II, RI) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(WI.d.saveBusy.text)) : new Promise(((II, RI) => {
          const sI = {
            resolve: II,
            reject: RI
          };
          this.pendingSave = sI, this.editsAtSave = this.edits, this.deps.client.save((0, MI.g)()).then((II => {
            this.pendingSave === sI && this.saveStarted(II)
          }), (II => {
            this.pendingSave === sI && this.rejectSave(II instanceof Error ? II : new Error(String(II)))
          }))
        }))
      }
      saveStarted(II) {
        switch (II) {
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
      markSaved(II, RI) {
        var sI, WI;
        this.fileHandle = II, this.fileName = null !== (sI = null !== (WI = null === II || void 0 === II ? void 0 : II.name) && void 0 !== WI ? WI : RI) && void 0 !== sI ? sI : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(WI.d.coreStopped.text)), this.rejectSave(new Error(WI.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var II, RI, sI;
        const WI = this.deps.client.view(),
          QI = WI !== this.lastView;
        this.lastView = WI, this.opening && null !== WI && WI.state !== gI.xd.None && WI.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, eI.f)()), this.cropAsked ? (this.cropAsked = !1, null !== WI && WI.state === gI.xd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== WI && WI.state !== gI.xd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const TI = 0 === this.settleFrames && 0 === (null !== (II = null === (RI = (sI = this.deps).meshPending) || void 0 === RI ? void 0 : RI.call(sI)) && void 0 !== II ? II : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && TI && this.release("opening"), this.holds.has("seek") && TI && this.release("seek"), this.holds.has("crop") && !this.cropRunning && TI && this.release("crop");
        const MI = this.now();
        for (const [eI, gI] of this.holds) !lI.has(eI) && MI - gI >= OI && this.release(eI);
        this.saveRefused && !this.cropping && this.saveFailed(!1), QI && this.deps.onChange()
      }
      cropped() {
        (0, eI.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(II) {
        switch (II.reason) {
          case gI.od.TooLarge:
            break;
          case gI.od.Open:
          case gI.od.NothingStaged: {
            this.opening = !1, this.release("opening");
            const RI = (0, TI.h)(II.version) ? WI.d.replayTooOld : WI.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(RI), this.settleOpen(new Error(RI.text));
            break
          }
          case gI.od.Crop:
            if (II.code === gI.kd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(WI.d.cropFailed);
            break;
          case gI.od.ModuleTrap:
          case gI.od.ModuleLoad:
          case gI.od.Port:
            this.moduleEnded(II.reason === gI.od.ModuleTrap ? WI.d.coreStopped : WI.d.cantOpen);
            break;
          case gI.od.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${II.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(II) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(II), this.settleOpen(new Error(II.text))
      }
      saveDone(II) {
        const RI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === RI || void 0 === RI || RI.resolve(II)
      }
      saveFailed(II) {
        this.rejectSave(new Error(II ? WI.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(II) {
        II && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(WI.d.cropBusy.text)) : this.deps.notify(WI.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(II) {
        const RI = this.pendingOpen;
        this.pendingOpen = null, null === II ? null === RI || void 0 === RI || RI.resolve() : null === RI || void 0 === RI || RI.reject(II)
      }
      rejectSave(II) {
        const RI = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === RI || void 0 === RI || RI.reject(II)
      }
      hold(II) {
        const RI = 0 === this.holds.size;
        this.holds.set(II, this.now()), RI && this.deps.setHoldDraws(!0)
      }
      release(II) {
        this.holds.delete(II) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  67031: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      MESH_TAIL_MS: () => OI,
      PLAY_START_TIMEOUT_MS: () => gI,
      startWasmReplayVideoExport: () => AI
    });
    var WI = sI(42478),
      QI = sI(67037),
      TI = sI(6446),
      eI = sI(3834);
    const gI = QI.HOLD_TIMEOUT_MS + 5e3,
      MI = 50,
      OI = 200;

    function lI(II) {
      var RI;
      return (null === (RI = II.view) || void 0 === RI ? void 0 : RI.state) === TI.xd.Cropping || II.GO.includes("crop")
    }

    function AI(II) {
      return (0, WI.c)((() => function(II) {
        var RI, sI, WI, QI, AI, cI;
        const zI = II.viewer(),
          JI = null !== (RI = null === zI || void 0 === zI ? void 0 : zI.view) && void 0 !== RI ? RI : null,
          qI = II.canvas();
        if (!zI || !JI || JI.state === TI.xd.None || 0 === JI.totalTicks || !qI || lI(zI)) return null;
        const XI = null !== (sI = II.now) && void 0 !== sI ? sI : () => performance.now(),
          wI = zI.id,
          EI = () => {
            const RI = II.viewer();
            return RI === zI && RI.id === wI && RI.isOpen ? RI : null
          },
          kI = Math.min(null !== (WI = null === (QI = JI.mark) || void 0 === QI ? void 0 : QI.outTick) && void 0 !== WI ? WI : 1 / 0, JI.totalTicks - 1);
        let bI = null,
          xI = !1;
        const SI = () => {
          var II, RI;
          return (null === (II = EI()) || void 0 === II || null === (RI = II.view) || void 0 === RI ? void 0 : RI.state) === TI.xd.Playing
        };
        return {
          tX: TI.Od,
          playbackMarkInTick: null !== (AI = null === (cI = JI.mark) || void 0 === cI ? void 0 : cI.inTick) && void 0 !== AI ? AI : null,
          startFailure: () => {
            const II = EI();
            return null === II ? "Another replay opened. Export it again from there." : lI(II) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var II, RI;
            return null !== (II = null === (RI = EI()) || void 0 === RI ? void 0 : RI.fileName) && void 0 !== II ? II : null
          },
          playbackSpeed: () => {
            var II, RI, sI;
            return null !== (II = null === (RI = EI()) || void 0 === RI || null === (sI = RI.view) || void 0 === sI ? void 0 : sI.speed) && void 0 !== II ? II : 1
          },
          setPlaybackSpeed: II => {
            var RI;
            null === (RI = EI()) || void 0 === RI || RI.setSpeed(II)
          },
          play: () => {
            var II;
            xI = !1, bI = XI(), null === (II = EI()) || void 0 === II || II.play()
          },
          pause: () => {
            var II;
            null === (II = EI()) || void 0 === II || II.pause()
          },
          seekToTick: II => {
            var RI;
            null === (RI = EI()) || void 0 === RI || RI.seek(II, !0)
          },
          seekSettled: () => new Promise((II => {
            const RI = setInterval((() => {
              const sI = EI();
              null === sI ? (clearInterval(RI), II()) : sI.GO.includes("seek") || (clearInterval(RI), setTimeout(II, OI))
            }), MI)
          })),
          isPlaying: () => {
            var II, RI, sI;
            return null !== bI && null !== EI() && (!!SI() || !xI && (null !== (II = null === (RI = EI()) || void 0 === RI || null === (sI = RI.view) || void 0 === sI ? void 0 : sI.nA) && void 0 !== II ? II : 0) < kI && XI() - bI < gI)
          },
          watchPlayback: RI => {
            const sI = II.watchViewer((() => {
                xI ||= null !== bI && SI(), RI()
              })),
              WI = setTimeout(RI, gI + 1);
            return () => {
              clearTimeout(WI), sI()
            }
          },
          playbackFailure: () => {
            var II, RI;
            const sI = EI();
            return null === sI ? "The replay closed before the video finished." : (null !== (II = null === (RI = sI.view) || void 0 === RI ? void 0 : RI.nA) && void 0 !== II ? II : 0) >= kI ? null : xI ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => qI,
          closeViewer: () => {
            II.requestViewer("close")
          },
          reopenViewer: () => {
            II.requestViewer("open")
          },
          holdInput: eI.f
        }
      }(II)))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);