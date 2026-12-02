export const id = 84;
export const ids = [78, 84, 118];
export const modules = {
  36401: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => DU,
      g: () => VU,
      h: () => MU,
      j: () => ZU,
      k: () => kU
    });
    var qU = yU(99),
      RU = yU(2111);
    const DU = ".bloxdreplay",
      VU = "application/octet-stream";

    function kU() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${DU}`
    }

    function MU() {
      return !(0, qU.isMobileApp)()
    }

    function ZU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kU();
      return (0, RU.d)(new Blob([UU], {
        type: VU
      }), oU), oU
    }
  },
  39875: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => TU,
      f: () => hU
    });
    var qU = yU(734),
      RU = yU(38),
      DU = yU(10724);
    const VU = "replayFileKeptForReload",
      kU = "replayFileKeptForReloadAt",
      MU = "replayFileKeptForReloadTab",
      ZU = 3e5,
      nU = 5e3;
    async function TU(UU, oU) {
      const yU = Date.now(),
        DU = {
          at: yU,
          bytes: UU,
          source: oU
        },
        ZU = await Promise.race([(async () => await RU.h.setItem(kU, yU) && RU.h.setItem(VU, DU))(), (0, qU.Z)(nU).then((() => !1))]);
      ZU || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const TU = {
        at: yU,
        TT: ZU
      };
      RU.n.setItem(MU, TU)
    }
    async function hU() {
      var UU;
      const oU = RU.n.getItem(MU);
      null !== oU && RU.n.removeItem(MU);
      const yU = Date.now(),
        qU = await RU.h.getItem(kU),
        nU = null !== oU && yU - oU.at <= ZU,
        TU = null !== oU && qU === oU.at;
      let hU = null;
      if (null !== qU && (TU || ("number" !== typeof qU || yU - qU > ZU)) && (hU = nU && TU && oU.TT ? await RU.h.getItem(VU) : null, await Promise.all([RU.h.removeItem(kU), RU.h.removeItem(VU)])), !nU) return null;
      if ((null === (UU = hU) || void 0 === UU ? void 0 : UU.at) !== oU.at) throw new Error(DU.d.replayNotKept.text);
      return {
        bytes: hU.bytes,
        source: hU.source
      }
    }
  },
  39853: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU,
      e: () => DU,
      g: () => RU
    });
    const qU = [9];

    function RU(UU) {
      return qU.includes(UU)
    }

    function DU(UU) {
      return null !== UU && UU >= 3 && UU < qU[0]
    }
  },
  10724: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      f: () => ZU,
      j: () => nU,
      l: () => MU
    });
    var qU = yU(28);
    const RU = 1500,
      DU = 1e3,
      VU = {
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
      kU = new Set(Object.values(VU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function MU(UU) {
      return UU instanceof Error && kU.has(UU.message) ? UU.message : void 0
    }

    function ZU(UU) {
      qU.m.MT("hideBottomMessage", UU.text)
    }

    function nU(UU) {
      var oU;
      const yU = null !== (oU = UU.timeoutMs) && void 0 !== oU ? oU : "Error" === UU.type ? RU : DU;
      qU.m.MT("showBottomMessage", {
        message: UU.text,
        timeoutLength: yU,
        type: UU.type
      })
    }
  },
  39881: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU,
      f: () => RU
    });
    const qU = "data-replay-ui-active",
      RU = [{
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
  39886: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => ZU,
      f: () => TU,
      i: () => nU
    });
    var qU = yU(21),
      RU = yU(28),
      DU = yU(39881);

    function VU() {
      const UU = {};
      for (const {
          group: oU
        }
        of DU.f) UU[oU] = !0;
      return UU
    }
    let kU = VU();

    function MU() {
      RU.m.MT("replayViewer|uiVisibilityChanged")
    }

    function ZU() {
      return kU
    }

    function nU(UU, oU) {
      kU[UU] !== oU && (kU = {
        ...kU,
        [UU]: oU
      }, "nametag" === UU && qU.e.set({
        areNametagsHidden: !oU
      }), MU())
    }

    function TU() {
      kU = VU(), qU.e.set({
        areNametagsHidden: !1
      }), MU()
    }
  },
  42231: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => HU
    });
    var qU = yU(2111),
      RU = yU(1687),
      DU = yU(68),
      VU = yU(1350),
      kU = yU.n(VU),
      MU = yU(1799),
      ZU = yU(99);
    const nU = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      TU = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function hU(UU) {
      return "webm" === UU ? nU : TU
    }

    function PU(UU) {
      for (const oU of UU)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(oU)) return oU;
      return null
    }

    function pU(UU) {
      return null !== PU(hU(UU))
    }
    var mU = yU(1548);
    const CU = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function wU() {
      return pU("webm") ? "webm" : pU("mp4") ? "mp4" : "webm"
    }

    function KU(UU) {
      let {
        cards: oU
      } = UU;
      return (0, mU.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: oU.map((UU => (0, mU.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, mU.jsx)("div", {
            className: kU()("ReplayVideoExportOptionCard", {
              Selected: UU.selected,
              Disabled: UU.disabled
            }),
            onClick: () => {
              UU.disabled || UU.onSelect()
            },
            children: (0, mU.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, mU.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: UU.label
              }), (0, mU.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: UU.description
              })]
            })
          }), UU.disabled && UU.disabledReason && (0, mU.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: UU.disabledReason
          })]
        }, UU.id)))
      })
    }
    const FU = (0, DU.memo)((function(UU) {
      let {
        hasPlaybackMark: oU,
        canIncludeUi: yU,
        includeUiDisabledReason: qU,
        selectionRef: RU,
        closePopup: VU
      } = UU;
      const kU = pU("webm") || pU("mp4"),
        [nU, TU] = (0, DU.useState)(wU),
        [hU, PU] = (0, DU.useState)(yU),
        FU = kU && pU(nU);
      if (!kU) {
        const UU = (0, ZU.isMobile)() ? "screen recording" : "OBS";
        return (0, mU.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, mU.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, mU.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${UU}.`
          }), (0, mU.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, mU.jsx)(MU.L, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                RU.options = null, VU()
              },
              children: "Close"
            })
          })]
        })
      }
      const eU = oU ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        lU = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !hU,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            PU(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: hU,
          disabled: !yU,
          disabledReason: qU,
          onSelect: () => {
            PU(!0)
          }
        }],
        sU = CU.map((UU => {
          const oU = pU(UU.id);
          return {
            id: UU.id,
            label: UU.label,
            description: UU.description,
            selected: nU === UU.id,
            disabled: !oU,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              TU(UU.id)
            }
          }
        }));
      return (0, mU.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, mU.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, mU.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: eU
        }), (0, mU.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, mU.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, mU.jsx)(KU, {
            cards: lU
          })]
        }), (0, mU.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, mU.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, mU.jsx)(KU, {
            cards: sU
          })]
        }), (0, mU.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, mU.jsx)(MU.l, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !FU,
            onClick: () => {
              RU.options = {
                format: nU,
                includeUi: yU && hU
              }, VU()
            },
            children: "Export"
          }), (0, mU.jsx)(MU.L, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              RU.options = null, VU()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var eU = yU(36401),
      lU = yU(10724),
      sU = yU(6353),
      rU = yU(39881),
      aU = yU(39886);
    let OU = null;

    function JU() {
      return function() {
        const UU = (0, aU.b)();
        for (const {
            group: oU,
            dataAttr: yU
          }
          of rU.f)
          if (yU && UU[oU]) return !0;
        return !1
      }() ? function() {
        var UU;
        return "function" === typeof(null === (UU = navigator.mediaDevices) || void 0 === UU ? void 0 : UU.getDisplayMedia)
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
    async function GU(UU, oU, yU) {
      return UU ? async function() {
        const UU = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const oU of UU.getAudioTracks()) oU.stop(), UU.removeTrack(oU);
        return UU
      }(): oU().captureStream(Math.max(1, Math.round(yU)))
    }
    var YU = yU(42063);
    let QU = !1;

    function AU(UU) {
      UU.holdInput(!1), (0, YU.e)(!1)
    }
    async function HU(UU) {
      var oU, yU;
      if ((0, YU.b)() || QU) return;
      const DU = UU();
      if (!DU) return;
      if (!(0, eU.h)()) return void RU.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: lU.d.appCantSave.text,
        confirmText: "OK"
      });
      QU = !0;
      let VU = null;
      const kU = DU.playbackMarkInTick,
        {
          canIncludeUi: MU,
          includeUiDisabledReason: ZU
        } = JU();
      try {
        VU = await async function(UU) {
          let {
            hasPlaybackMark: oU,
            canIncludeUi: yU,
            includeUiDisabledReason: qU
          } = UU;
          const DU = {
              options: null
            },
            VU = RU.NotificationProvider.showCustomPopup({
              body: UU => (0, mU.jsx)(FU, {
                hasPlaybackMark: oU,
                canIncludeUi: yU,
                includeUiDisabledReason: qU,
                selectionRef: DU,
                closePopup: UU
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await VU.getResult() ? null : DU.options
        }({
          hasPlaybackMark: null !== kU,
          canIncludeUi: MU,
          includeUiDisabledReason: ZU
        })
      } finally {
        QU = !1
      }
      if (!VU) return;
      const nU = null !== (oU = null === (yU = DU.startFailure) || void 0 === yU ? void 0 : yU.call(DU)) && void 0 !== oU ? oU : null;
      if (null !== nU) return void RU.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: nU
      });
      if (! function(UU) {
          return !(0, YU.b)() && ((0, YU.e)(!0), UU.holdInput(!0), !0)
        }(DU)) return;
      let TU = null;
      try {
        TU = await GU(VU.includeUi, (() => DU.canvas()), DU.yw)
      } catch (bU) {
        return console.error("Failed to create video stream for export", bU), AU(DU), void RU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: bU instanceof Error ? bU.message : "Could not start capture."
        })
      }
      let pU = null;
      const CU = [];
      let wU = null,
        KU = null;
      try {
        var rU, aU, HU;
        pU = DU.playbackSpeed(), DU.closeViewer(), DU.setPlaybackSpeed(1), DU.pause(), DU.seekToTick(null !== kU && void 0 !== kU ? kU : 0);
        const UU = await async function() {
          const UU = sU.Howler.masterGain;
          if (!sU.Howler.ctx || !UU) return null;
          await sU.Howler.ctx.resume();
          const oU = sU.Howler.ctx.createMediaStreamDestination();
          UU.connect(oU), OU = oU;
          const [yU] = oU.stream.getAudioTracks();
          return null !== yU && void 0 !== yU ? yU : null
        }();
        KU = new MediaStream;
        for (const qU of TU.getVideoTracks()) KU.addTrack(qU);
        UU && KU.addTrack(UU);
        const oU = function(UU) {
          const oU = PU(hU(UU));
          if (!oU) throw new Error(`No MediaRecorder mime type available for ${UU}`);
          return oU
        }(VU.format);
        wU = new MediaRecorder(KU, {
          mimeType: oU,
          videoBitsPerSecond: 8e6
        }), wU.ondataavailable = UU => {
          UU.data.size > 0 && CU.push(UU.data)
        };
        const yU = new Promise((UU => {
          wU.onstop = () => {
            UU()
          }
        }));
        await (null === (rU = DU.seekSettled) || void 0 === rU ? void 0 : rU.call(DU));
        const [MU] = TU.getVideoTracks();
        wU.start(250), DU.play();
        const ZU = await
        function(UU, oU, yU) {
          return new Promise((qU => {
            let RU = !1;
            const DU = UU => {
                RU || (RU = !0, kU(), oU.removeEventListener("ended", VU), qU(UU))
              },
              VU = () => {
                DU("captureLost")
              },
              kU = UU.watchPlayback((() => {
                UU.isPlaying() || DU("completed")
              }));
            oU.addEventListener("ended", VU), yU.onerror = () => {
              DU("recorderError")
            }, "ended" !== oU.readyState ? UU.isPlaying() || DU("completed") : DU("captureLost")
          }))
        }(DU, MU, wU);
        if (DU.pause(), "inactive" !== wU.state && wU.stop(), await yU, "captureLost" === ZU) return void RU.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === ZU) return void RU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const nU = null !== (aU = null === (HU = DU.playbackFailure) || void 0 === HU ? void 0 : HU.call(DU)) && void 0 !== aU ? aU : null;
        if (null !== nU) return void RU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${nU} Nothing was saved.`
        });
        const mU = new Blob(CU, {
          type: oU
        });
        mU.size > 0 ? (0, qU.d)(mU, function(UU, oU) {
          const yU = function(UU) {
            return "mp4" === UU ? "mp4" : "webm"
          }(oU);
          if (UU) return `${UU.replace(/\.bloxdreplay$/i,"")}.${yU}`;
          return `bloxd-replay-${Date.now()}.${yU}`
        }(DU.fileName(), VU.format)) : RU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (bU) {
        console.error("Replay video export failed", bU), RU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: bU instanceof Error ? bU.message : "Something went wrong while exporting."
        })
      } finally {
        if (wU && "inactive" !== wU.state) try {
          wU.stop()
        } catch (bU) {
          console.error("Failed to stop MediaRecorder", bU)
        }! function() {
          const UU = sU.Howler.masterGain;
          if (OU && UU) {
            try {
              UU.disconnect(OU)
            } catch (bU) {
              console.error("Failed to disconnect Howler export tee", bU)
            }
            OU = null
          } else OU = null
        }();
        for (const UU of TU.getTracks()) UU.stop();
        if (KU)
          for (const UU of KU.getTracks()) UU.stop();
        null !== pU && DU.setPlaybackSpeed(pU), DU.pause(), AU(DU), DU.reopenViewer()
      }
    }
  },
  6353: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      Howl: () => RU.Howl,
      Howler: () => RU.Howler,
      musicOutput: () => FU,
      readyAudioContext: () => eU,
      whenAudioOutput: () => mU
    });
    var qU, RU = yU(6356),
      DU = yU(5298),
      VU = yU(6045);
    const kU = RU.Howler;

    function MU() {
      var UU, oU;
      if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
      const yU = navigator.audioSession;
      let qU;
      "auto" === (null === yU || void 0 === yU ? void 0 : yU.type) && (yU.type = "ambient");
      try {
        qU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const RU = qU.createGain();
      RU.gain.setValueAtTime(kU._muted ? 0 : null !== (UU = kU._volume) && void 0 !== UU ? UU : 1, qU.currentTime), RU.connect(qU.destination), kU.ctx = qU, kU.masterGain = RU, null === (oU = kU._setup) || void 0 === oU || oU.call(kU)
    }
    kU._mobileUnloaded = !0;
    const ZU = kU.volume.bind(RU.Howler);
    kU.volume = function() {
      return MU(), ZU(...arguments)
    };
    const nU = kU.mute.bind(RU.Howler);
    kU.mute = UU => (MU(), nU(UU));
    const TU = RU.Howl.prototype,
      hU = TU.init;
    TU.init = function(UU) {
      return MU(), hU.call(this, UU)
    };
    let PU = [];
    const pU = kU._setup;

    function mU(UU) {
      kU.ctx && kU.masterGain ? UU() : PU.push(UU)
    }

    function CU() {
      for (; kU._html5AudioPool.length < kU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, kU._releaseHtml5Audio(UU)
      }
      for (const oU of kU._howls)
        if (!oU._webAudio)
          for (const yU of oU._getSoundIds()) {
            var UU;
            const qU = null === (UU = oU._soundById(yU)) || void 0 === UU ? void 0 : UU._node;
            qU && !qU._unlocked && (qU._unlocked = !0, qU.load())
          }
    }
    kU._setup = function() {
      if (null === pU || void 0 === pU || pU.call(this), kU.ctx && kU.masterGain && PU.length > 0) {
        const oU = PU;
        PU = [];
        for (const yU of oU) try {
          yU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, VU.l)() && (kU._unlockAudio = () => {
      const UU = kU.ctx;
      if (kU._audioUnlocked || !UU) return;
      kU.autoUnlock = !1;
      const oU = UU.createBuffer(1, 1, 22050);
      kU._scratchBuffer = oU;
      const yU = new AbortController;
      let qU = "afterPaint";
      const RU = () => {
          var qU;
          if (kU._audioUnlocked) return;
          null === (qU = kU._autoResume) || void 0 === qU || qU.call(kU);
          const RU = UU.createBufferSource();
          RU.buffer = oU, RU.connect(UU.destination), RU.start(0), UU.resume().catch((() => {})), RU.onended = () => {
            RU.disconnect(0), kU._audioUnlocked = !0, yU.abort();
            for (const UU of kU._howls) UU._emit("unlock")
          }
        },
        MU = () => {
          CU(), RU()
        },
        ZU = oU => {
          if (CU(), "inTap" === qU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), RU()
          } else "afterPaint" === qU && (qU = "queued", (0, DU.c)(oU.timeStamp, (() => {
            qU = "inTap", RU()
          })))
        };
      for (const DU of ["touchstart", "touchend"]) document.addEventListener(DU, MU, {
        capture: !0,
        signal: yU.signal
      });
      for (const DU of VU.e) document.addEventListener(DU, ZU, {
        capture: !0,
        signal: yU.signal
      })
    });
    let wU = 0;
    const KU = null === (qU = kU._autoSuspend) || void 0 === qU ? void 0 : qU.bind(RU.Howler);

    function FU() {
      eU();
      const {
        ctx: UU,
        masterGain: oU
      } = kU;
      return UU && oU ? {
        ctx: UU,
        destination: oU,
        holdAwake: UU => {
          var oU, yU;
          (wU += UU ? 1 : -1, UU) ? null === (oU = kU._autoResume) || void 0 === oU || oU.call(kU): null === (yU = kU._autoSuspend) || void 0 === yU || yU.call(kU)
        },
        wake: () => {
          var oU;
          "running" !== UU.state && (null === (oU = kU._autoResume) || void 0 === oU || oU.call(kU), UU.resume().catch((() => {})))
        }
      } : null
    }

    function eU() {
      var UU;
      (kU.volume(), kU.ctx && kU.autoUnlock) && (null === (UU = kU._unlockAudio) || void 0 === UU || UU.call(kU))
    }
    KU && (kU._autoSuspend = () => wU > 0 ? RU.Howler : KU())
  },
  53825: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => qU,
      e: () => RU
    });
    const qU = ["recording", "freecam", "keyframe"];

    function RU() {
      const UU = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(UU[1]) << 32n | BigInt(UU[0])
    }
  },
  66754: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      HOLD_TIMEOUT_MS: () => ZU,
      ReplayViewer: () => TU
    });
    var qU = yU(10724),
      RU = yU(39875),
      DU = yU(39853),
      VU = yU(39886),
      kU = yU(6296),
      MU = yU(53825);
    const ZU = 1e4,
      nU = new Set(["Jp"]);
    class TU {
      constructor(UU) {
        var oU;
        this.deps = UU, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (oU = UU.now) && void 0 !== oU ? oU : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== kU.qd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get AZ() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? qU.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(UU, oU) {
        var yU, DU, VU, MU;
        const {
          client: ZU
        } = this.deps;
        if (!this.playback) {
          if (!ZU.setPlayback(!0)) throw new Error(qU.d.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const nU = this.epoch;
        let TU;
        try {
          TU = await ZU.open(UU, (() => (0, RU.b)(UU, oU)))
        } finally {
          this.loadingOpens--
        }
        if (nU !== this.epoch && "reloading" !== TU) throw new Error(qU.d.coreStopped.text);
        if ("opening" !== TU) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const UU = function(UU) {
            switch (UU) {
              case "reloading":
                return null;
              case "stopped":
              case kU.hd.ModuleTrap:
                return qU.d.coreStopped;
              case kU.hd.ModuleLoad:
                return qU.d.viewerLoadFailed;
              case kU.hd.TooLarge:
                return qU.d.cantOpen
            }
          }(TU);
          if (null === UU) return;
          throw new Error(UU.text)
        }
        return this.rejectSave(new Error(qU.d.saveClosed.text)), this.fileName = null !== (yU = null !== (DU = oU.fileName) && void 0 !== DU ? DU : null === (VU = oU.fileHandle) || void 0 === VU ? void 0 : VU.name) && void 0 !== yU ? yU : null, this.fileHandle = null !== (MU = oU.fileHandle) && void 0 !== MU ? MU : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((UU, oU) => {
          this.pendingOpen = {
            resolve: UU,
            reject: oU
          }
        }))
      }
      play() {
        this.holds.has("Jp") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Jp")
      }
      seek(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yU = this.lastView;
        null !== yU && (oU || UU < yU.NT) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(UU, oU)
      }
      setSpeed(UU) {
        this.deps.client.setSpeed(UU)
      }
      setCameraMode(UU) {
        this.deps.client.setCameraMode(UU)
      }
      cycleCameraMode() {
        const UU = this.lastView;
        null !== UU && UU.state !== kU.qd.None && this.setCameraMode(MU.d[(MU.d.indexOf(UU.cameraMode) + 1) % MU.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(UU) {
        this.edited(this.deps.client.setKeyframe(UU))
      }
      moveKeyframe(UU, oU) {
        this.edited(this.deps.client.moveKeyframe(UU, oU))
      }
      deleteKeyframes(UU, oU) {
        this.edited(this.deps.client.deleteKeyframes(UU, oU))
      }
      setMark(UU) {
        this.edited(this.deps.client.setMark(UU))
      }
      crop(UU, oU) {
        return !(oU <= UU) && (null !== this.pendingSave ? (this.deps.notify(qU.d.saveBusy), !1) : !!this.deps.client.crop(UU, oU) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(qU.d.saveBusy.text)) : new Promise(((UU, oU) => {
          const yU = {
            resolve: UU,
            reject: oU
          };
          this.pendingSave = yU, this.editsAtSave = this.edits, this.deps.client.save((0, MU.e)()).then((UU => {
            this.pendingSave === yU && this.saveStarted(UU)
          }), (UU => {
            this.pendingSave === yU && this.rejectSave(UU instanceof Error ? UU : new Error(String(UU)))
          }))
        }))
      }
      saveStarted(UU) {
        switch (UU) {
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
      markSaved(UU, oU) {
        var yU, qU;
        this.fileHandle = UU, this.fileName = null !== (yU = null !== (qU = null === UU || void 0 === UU ? void 0 : UU.name) && void 0 !== qU ? qU : oU) && void 0 !== yU ? yU : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(qU.d.coreStopped.text)), this.rejectSave(new Error(qU.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var UU, oU, yU;
        const qU = this.deps.client.view(),
          RU = qU !== this.lastView;
        this.lastView = qU, this.opening && null !== qU && qU.state !== kU.qd.None && qU.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, VU.f)()), this.cropAsked ? (this.cropAsked = !1, null !== qU && qU.state === kU.qd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== qU && qU.state !== kU.qd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const DU = 0 === this.settleFrames && 0 === (null !== (UU = null === (oU = (yU = this.deps).meshPending) || void 0 === oU ? void 0 : oU.call(yU)) && void 0 !== UU ? UU : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && DU && this.release("opening"), this.holds.has("seek") && DU && this.release("seek"), this.holds.has("crop") && !this.cropRunning && DU && this.release("crop");
        const MU = this.now();
        for (const [VU, kU] of this.holds) !nU.has(VU) && MU - kU >= ZU && this.release(VU);
        this.saveRefused && !this.cropping && this.saveFailed(!1), RU && this.deps.onChange()
      }
      cropped() {
        (0, VU.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(UU) {
        switch (UU.reason) {
          case kU.hd.TooLarge:
            break;
          case kU.hd.Open:
          case kU.hd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const oU = (0, DU.e)(UU.version) ? qU.d.replayTooOld : qU.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(oU), this.settleOpen(new Error(oU.text));
            break
          }
          case kU.hd.Crop:
            if (UU.code === kU.gd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(qU.d.cropFailed);
            break;
          case kU.hd.ModuleTrap:
          case kU.hd.ModuleLoad:
          case kU.hd.Port:
            this.moduleEnded(UU.reason === kU.hd.ModuleTrap ? qU.d.coreStopped : qU.d.cantOpen);
            break;
          case kU.hd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${UU.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(UU) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(UU), this.settleOpen(new Error(UU.text))
      }
      saveDone(UU) {
        const oU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === oU || void 0 === oU || oU.resolve(UU)
      }
      saveFailed(UU) {
        this.rejectSave(new Error(UU ? qU.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(UU) {
        UU && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(qU.d.cropBusy.text)) : this.deps.notify(qU.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(UU) {
        const oU = this.pendingOpen;
        this.pendingOpen = null, null === UU ? null === oU || void 0 === oU || oU.resolve() : null === oU || void 0 === oU || oU.reject(UU)
      }
      rejectSave(UU) {
        const oU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === oU || void 0 === oU || oU.reject(UU)
      }
      hold(UU) {
        const oU = 0 === this.holds.size;
        this.holds.set(UU, this.now()), oU && this.deps.setHoldDraws(!0)
      }
      release(UU) {
        this.holds.delete(UU) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  66752: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      MESH_TAIL_MS: () => ZU,
      PLAY_START_TIMEOUT_MS: () => kU,
      startWasmReplayVideoExport: () => TU
    });
    var qU = yU(42231),
      RU = yU(66754),
      DU = yU(6296),
      VU = yU(3737);
    const kU = RU.HOLD_TIMEOUT_MS + 5e3,
      MU = 50,
      ZU = 200;

    function nU(UU) {
      var oU;
      return (null === (oU = UU.view) || void 0 === oU ? void 0 : oU.state) === DU.qd.Cropping || UU.AZ.includes("crop")
    }

    function TU(UU) {
      return (0, qU.b)((() => function(UU) {
        var oU, yU, qU, RU, TU, hU;
        const PU = UU.viewer(),
          pU = null !== (oU = null === PU || void 0 === PU ? void 0 : PU.view) && void 0 !== oU ? oU : null,
          mU = UU.canvas();
        if (!PU || !pU || pU.state === DU.qd.None || 0 === pU.totalTicks || !mU || nU(PU)) return null;
        const CU = null !== (yU = UU.now) && void 0 !== yU ? yU : () => performance.now(),
          wU = PU.id,
          KU = () => {
            const oU = UU.viewer();
            return oU === PU && oU.id === wU && oU.isOpen ? oU : null
          },
          FU = Math.min(null !== (qU = null === (RU = pU.mark) || void 0 === RU ? void 0 : RU.outTick) && void 0 !== qU ? qU : 1 / 0, pU.totalTicks - 1);
        let eU = null,
          lU = !1;
        const sU = () => {
          var UU, oU;
          return (null === (UU = KU()) || void 0 === UU || null === (oU = UU.view) || void 0 === oU ? void 0 : oU.state) === DU.qd.Playing
        };
        return {
          yw: DU.Hd,
          playbackMarkInTick: null !== (TU = null === (hU = pU.mark) || void 0 === hU ? void 0 : hU.inTick) && void 0 !== TU ? TU : null,
          startFailure: () => {
            const UU = KU();
            return null === UU ? "Another replay opened. Export it again from there." : nU(UU) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var UU, oU;
            return null !== (UU = null === (oU = KU()) || void 0 === oU ? void 0 : oU.fileName) && void 0 !== UU ? UU : null
          },
          playbackSpeed: () => {
            var UU, oU, yU;
            return null !== (UU = null === (oU = KU()) || void 0 === oU || null === (yU = oU.view) || void 0 === yU ? void 0 : yU.speed) && void 0 !== UU ? UU : 1
          },
          setPlaybackSpeed: UU => {
            var oU;
            null === (oU = KU()) || void 0 === oU || oU.setSpeed(UU)
          },
          play: () => {
            var UU;
            lU = !1, eU = CU(), null === (UU = KU()) || void 0 === UU || UU.play()
          },
          pause: () => {
            var UU;
            null === (UU = KU()) || void 0 === UU || UU.pause()
          },
          seekToTick: UU => {
            var oU;
            null === (oU = KU()) || void 0 === oU || oU.seek(UU, !0)
          },
          seekSettled: () => new Promise((UU => {
            const oU = setInterval((() => {
              const yU = KU();
              null === yU ? (clearInterval(oU), UU()) : yU.AZ.includes("seek") || (clearInterval(oU), setTimeout(UU, ZU))
            }), MU)
          })),
          isPlaying: () => {
            var UU, oU, yU;
            return null !== eU && null !== KU() && (!!sU() || !lU && (null !== (UU = null === (oU = KU()) || void 0 === oU || null === (yU = oU.view) || void 0 === yU ? void 0 : yU.NT) && void 0 !== UU ? UU : 0) < FU && CU() - eU < kU)
          },
          watchPlayback: oU => {
            const yU = UU.watchViewer((() => {
                lU ||= null !== eU && sU(), oU()
              })),
              qU = setTimeout(oU, kU + 1);
            return () => {
              clearTimeout(qU), yU()
            }
          },
          playbackFailure: () => {
            var UU, oU;
            const yU = KU();
            return null === yU ? "The replay closed before the video finished." : (null !== (UU = null === (oU = yU.view) || void 0 === oU ? void 0 : oU.NT) && void 0 !== UU ? UU : 0) >= FU ? null : lU ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => mU,
          closeViewer: () => {
            UU.requestViewer("close")
          },
          reopenViewer: () => {
            UU.requestViewer("open")
          },
          holdInput: VU.e
        }
      }(UU)))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);