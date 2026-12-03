export const id = 86;
export const ids = [80, 86, 120];
export const modules = {
  36719: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      g: () => pU,
      k: () => NU,
      l: () => dU,
      p: () => nU
    });
    var tU = FU(101),
      aU = FU(2170);
    const gU = ".bloxdreplay",
      pU = "application/octet-stream";

    function nU() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${gU}`
    }

    function NU() {
      return !(0, tU.isMobileApp)()
    }

    function dU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU();
      return (0, aU.e)(new Blob([UU], {
        type: pU
      }), uU), uU
    }
  },
  40278: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => oU,
      c: () => WU
    });
    var tU = FU(721),
      aU = FU(34),
      gU = FU(10960);
    const pU = "replayFileKeptForReload",
      nU = "replayFileKeptForReloadAt",
      NU = "replayFileKeptForReloadTab",
      dU = 3e5,
      AU = 5e3;
    async function oU(UU, uU) {
      const FU = Date.now(),
        gU = {
          at: FU,
          bytes: UU,
          source: uU
        },
        dU = await Promise.race([(async () => await aU.e.setItem(nU, FU) && aU.e.setItem(pU, gU))(), (0, tU.X)(AU).then((() => !1))]);
      dU || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const oU = {
        at: FU,
        oo: dU
      };
      aU.i.setItem(NU, oU)
    }
    async function WU() {
      var UU;
      const uU = aU.i.getItem(NU);
      null !== uU && aU.i.removeItem(NU);
      const FU = Date.now(),
        tU = await aU.e.getItem(nU),
        AU = null !== uU && FU - uU.at <= dU,
        oU = null !== uU && tU === uU.at;
      let WU = null;
      if (null !== tU && (oU || ("number" !== typeof tU || FU - tU > dU)) && (WU = AU && oU && uU.oo ? await aU.e.getItem(pU) : null, await Promise.all([aU.e.removeItem(nU), aU.e.removeItem(pU)])), !AU) return null;
      if ((null === (UU = WU) || void 0 === UU ? void 0 : UU.at) !== uU.at) throw new Error(gU.b.replayNotKept.text);
      return {
        bytes: WU.bytes,
        source: WU.source
      }
    }
  },
  40262: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      f: () => gU,
      g: () => aU
    });
    const tU = [9];

    function aU(UU) {
      return tU.includes(UU)
    }

    function gU(UU) {
      return null !== UU && UU >= 3 && UU < tU[0]
    }
  },
  10960: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      c: () => dU,
      f: () => AU,
      i: () => NU
    });
    var tU = FU(25);
    const aU = 1500,
      gU = 1e3,
      pU = {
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
      nU = new Set(Object.values(pU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function NU(UU) {
      return UU instanceof Error && nU.has(UU.message) ? UU.message : void 0
    }

    function dU(UU) {
      tU.h.ao("hideBottomMessage", UU.text)
    }

    function AU(UU) {
      var uU;
      const FU = null !== (uU = UU.timeoutMs) && void 0 !== uU ? uU : "Error" === UU.type ? aU : gU;
      tU.h.ao("showBottomMessage", {
        message: UU.text,
        timeoutLength: FU,
        type: UU.type
      })
    }
  },
  40293: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      h: () => aU
    });
    const tU = "data-replay-ui-active",
      aU = [{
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
  40300: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      f: () => oU,
      g: () => AU
    });
    var tU = FU(22),
      aU = FU(25),
      gU = FU(40293);

    function pU() {
      const UU = {};
      for (const {
          group: uU
        }
        of gU.h) UU[uU] = !0;
      return UU
    }
    let nU = pU();

    function NU() {
      aU.h.ao("replayViewer|uiVisibilityChanged")
    }

    function dU() {
      return nU
    }

    function AU(UU, uU) {
      nU[UU] !== uU && (nU = {
        ...nU,
        [UU]: uU
      }, "nametag" === UU && tU.d.set({
        areNametagsHidden: !uU
      }), NU())
    }

    function oU() {
      nU = pU(), tU.d.set({
        areNametagsHidden: !1
      }), NU()
    }
  },
  42634: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => SU
    });
    var tU = FU(2170),
      aU = FU(1667),
      gU = FU(55),
      pU = FU(1331),
      nU = FU.n(pU),
      NU = FU(1796),
      dU = FU(101);
    const AU = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      oU = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function WU(UU) {
      return "webm" === UU ? AU : oU
    }

    function KU(UU) {
      for (const uU of UU)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(uU)) return uU;
      return null
    }

    function xU(UU) {
      return null !== KU(WU(UU))
    }
    var LU = FU(1548);
    const eU = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function bU() {
      return xU("webm") ? "webm" : xU("mp4") ? "mp4" : "webm"
    }

    function qU(UU) {
      let {
        cards: uU
      } = UU;
      return (0, LU.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: uU.map((UU => (0, LU.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, LU.jsx)("div", {
            className: nU()("ReplayVideoExportOptionCard", {
              Selected: UU.selected,
              Disabled: UU.disabled
            }),
            onClick: () => {
              UU.disabled || UU.onSelect()
            },
            children: (0, LU.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, LU.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: UU.label
              }), (0, LU.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: UU.description
              })]
            })
          }), UU.disabled && UU.disabledReason && (0, LU.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: UU.disabledReason
          })]
        }, UU.id)))
      })
    }
    const CU = (0, gU.memo)((function(UU) {
      let {
        hasPlaybackMark: uU,
        canIncludeUi: FU,
        includeUiDisabledReason: tU,
        selectionRef: aU,
        closePopup: pU
      } = UU;
      const nU = xU("webm") || xU("mp4"),
        [AU, oU] = (0, gU.useState)(bU),
        [WU, KU] = (0, gU.useState)(FU),
        CU = nU && xU(AU);
      if (!nU) {
        const UU = (0, dU.isMobile)() ? "screen recording" : "OBS";
        return (0, LU.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, LU.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, LU.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${UU}.`
          }), (0, LU.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, LU.jsx)(NU.W, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                aU.options = null, pU()
              },
              children: "Close"
            })
          })]
        })
      }
      const vU = uU ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        iU = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !WU,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            KU(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: WU,
          disabled: !FU,
          disabledReason: tU,
          onSelect: () => {
            KU(!0)
          }
        }],
        sU = eU.map((UU => {
          const uU = xU(UU.id);
          return {
            id: UU.id,
            label: UU.label,
            description: UU.description,
            selected: AU === UU.id,
            disabled: !uU,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              oU(UU.id)
            }
          }
        }));
      return (0, LU.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, LU.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, LU.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: vU
        }), (0, LU.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, LU.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, LU.jsx)(qU, {
            cards: iU
          })]
        }), (0, LU.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, LU.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, LU.jsx)(qU, {
            cards: sU
          })]
        }), (0, LU.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, LU.jsx)(NU.r, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !CU,
            onClick: () => {
              aU.options = {
                format: AU,
                includeUi: FU && WU
              }, pU()
            },
            children: "Export"
          }), (0, LU.jsx)(NU.W, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              aU.options = null, pU()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var vU = FU(36719),
      iU = FU(10960),
      sU = FU(6491),
      GU = FU(40293),
      PU = FU(40300);
    let hU = null;

    function EU() {
      return function() {
        const UU = (0, PU.e)();
        for (const {
            group: uU,
            dataAttr: FU
          }
          of GU.h)
          if (FU && UU[uU]) return !0;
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
    async function yU(UU, uU, FU) {
      return UU ? async function() {
        const UU = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const uU of UU.getAudioTracks()) uU.stop(), UU.removeTrack(uU);
        return UU
      }(): uU().captureStream(Math.max(1, Math.round(FU)))
    }
    var cU = FU(42438);
    let zU = !1;

    function JU(UU) {
      UU.holdInput(!1), (0, cU.e)(!1)
    }
    async function SU(UU) {
      var uU, FU;
      if ((0, cU.b)() || zU) return;
      const gU = UU();
      if (!gU) return;
      if (!(0, vU.k)()) return void aU.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: iU.b.appCantSave.text,
        confirmText: "OK"
      });
      zU = !0;
      let pU = null;
      const nU = gU.playbackMarkInTick,
        {
          canIncludeUi: NU,
          includeUiDisabledReason: dU
        } = EU();
      try {
        pU = await async function(UU) {
          let {
            hasPlaybackMark: uU,
            canIncludeUi: FU,
            includeUiDisabledReason: tU
          } = UU;
          const gU = {
              options: null
            },
            pU = aU.NotificationProvider.showCustomPopup({
              body: UU => (0, LU.jsx)(CU, {
                hasPlaybackMark: uU,
                canIncludeUi: FU,
                includeUiDisabledReason: tU,
                selectionRef: gU,
                closePopup: UU
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await pU.getResult() ? null : gU.options
        }({
          hasPlaybackMark: null !== nU,
          canIncludeUi: NU,
          includeUiDisabledReason: dU
        })
      } finally {
        zU = !1
      }
      if (!pU) return;
      const AU = null !== (uU = null === (FU = gU.startFailure) || void 0 === FU ? void 0 : FU.call(gU)) && void 0 !== uU ? uU : null;
      if (null !== AU) return void aU.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: AU
      });
      if (! function(UU) {
          return !(0, cU.b)() && ((0, cU.e)(!0), UU.holdInput(!0), !0)
        }(gU)) return;
      let oU = null;
      try {
        oU = await yU(pU.includeUi, (() => gU.canvas()), gU.pb)
      } catch (ZU) {
        return console.error("Failed to create video stream for export", ZU), JU(gU), void aU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ZU instanceof Error ? ZU.message : "Could not start capture."
        })
      }
      let xU = null;
      const eU = [];
      let bU = null,
        qU = null;
      try {
        var GU, PU, SU;
        xU = gU.playbackSpeed(), gU.closeViewer(), gU.setPlaybackSpeed(1), gU.pause(), gU.seekToTick(null !== nU && void 0 !== nU ? nU : 0);
        const UU = await async function() {
          const UU = sU.Howler.masterGain;
          if (!sU.Howler.ctx || !UU) return null;
          await sU.Howler.ctx.resume();
          const uU = sU.Howler.ctx.createMediaStreamDestination();
          UU.connect(uU), hU = uU;
          const [FU] = uU.stream.getAudioTracks();
          return null !== FU && void 0 !== FU ? FU : null
        }();
        qU = new MediaStream;
        for (const tU of oU.getVideoTracks()) qU.addTrack(tU);
        UU && qU.addTrack(UU);
        const uU = function(UU) {
          const uU = KU(WU(UU));
          if (!uU) throw new Error(`No MediaRecorder mime type available for ${UU}`);
          return uU
        }(pU.format);
        bU = new MediaRecorder(qU, {
          mimeType: uU,
          videoBitsPerSecond: 8e6
        }), bU.ondataavailable = UU => {
          UU.data.size > 0 && eU.push(UU.data)
        };
        const FU = new Promise((UU => {
          bU.onstop = () => {
            UU()
          }
        }));
        await (null === (GU = gU.seekSettled) || void 0 === GU ? void 0 : GU.call(gU));
        const [NU] = oU.getVideoTracks();
        bU.start(250), gU.play();
        const dU = await
        function(UU, uU, FU) {
          return new Promise((tU => {
            let aU = !1;
            const gU = UU => {
                aU || (aU = !0, nU(), uU.removeEventListener("ended", pU), tU(UU))
              },
              pU = () => {
                gU("captureLost")
              },
              nU = UU.watchPlayback((() => {
                UU.isPlaying() || gU("completed")
              }));
            uU.addEventListener("ended", pU), FU.onerror = () => {
              gU("recorderError")
            }, "ended" !== uU.readyState ? UU.isPlaying() || gU("completed") : gU("captureLost")
          }))
        }(gU, NU, bU);
        if (gU.pause(), "inactive" !== bU.state && bU.stop(), await FU, "captureLost" === dU) return void aU.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === dU) return void aU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const AU = null !== (PU = null === (SU = gU.playbackFailure) || void 0 === SU ? void 0 : SU.call(gU)) && void 0 !== PU ? PU : null;
        if (null !== AU) return void aU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${AU} Nothing was saved.`
        });
        const LU = new Blob(eU, {
          type: uU
        });
        LU.size > 0 ? (0, tU.e)(LU, function(UU, uU) {
          const FU = function(UU) {
            return "mp4" === UU ? "mp4" : "webm"
          }(uU);
          if (UU) return `${UU.replace(/\.bloxdreplay$/i,"")}.${FU}`;
          return `bloxd-replay-${Date.now()}.${FU}`
        }(gU.fileName(), pU.format)) : aU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (ZU) {
        console.error("Replay video export failed", ZU), aU.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ZU instanceof Error ? ZU.message : "Something went wrong while exporting."
        })
      } finally {
        if (bU && "inactive" !== bU.state) try {
          bU.stop()
        } catch (ZU) {
          console.error("Failed to stop MediaRecorder", ZU)
        }! function() {
          const UU = sU.Howler.masterGain;
          if (hU && UU) {
            try {
              UU.disconnect(hU)
            } catch (ZU) {
              console.error("Failed to disconnect Howler export tee", ZU)
            }
            hU = null
          } else hU = null
        }();
        for (const UU of oU.getTracks()) UU.stop();
        if (qU)
          for (const UU of qU.getTracks()) UU.stop();
        null !== xU && gU.setPlaybackSpeed(xU), gU.pause(), JU(gU), gU.reopenViewer()
      }
    }
  },
  6491: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Howl: () => aU.Howl,
      Howler: () => aU.Howler,
      musicOutput: () => CU,
      readyAudioContext: () => vU,
      whenAudioOutput: () => LU
    });
    var tU, aU = FU(6493),
      gU = FU(5441),
      pU = FU(6183);
    const nU = aU.Howler;

    function NU() {
      var UU, uU;
      if (nU.ctx || !nU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.f)()) return;
      const FU = navigator.audioSession;
      let tU;
      "auto" === (null === FU || void 0 === FU ? void 0 : FU.type) && (FU.type = "ambient");
      try {
        tU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aU = tU.createGain();
      aU.gain.setValueAtTime(nU._muted ? 0 : null !== (UU = nU._volume) && void 0 !== UU ? UU : 1, tU.currentTime), aU.connect(tU.destination), nU.ctx = tU, nU.masterGain = aU, null === (uU = nU._setup) || void 0 === uU || uU.call(nU)
    }
    nU._mobileUnloaded = !0;
    const dU = nU.volume.bind(aU.Howler);
    nU.volume = function() {
      return NU(), dU(...arguments)
    };
    const AU = nU.mute.bind(aU.Howler);
    nU.mute = UU => (NU(), AU(UU));
    const oU = aU.Howl.prototype,
      WU = oU.init;
    oU.init = function(UU) {
      return NU(), WU.call(this, UU)
    };
    let KU = [];
    const xU = nU._setup;

    function LU(UU) {
      nU.ctx && nU.masterGain ? UU() : KU.push(UU)
    }

    function eU() {
      for (; nU._html5AudioPool.length < nU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, nU._releaseHtml5Audio(UU)
      }
      for (const uU of nU._howls)
        if (!uU._webAudio)
          for (const FU of uU._getSoundIds()) {
            var UU;
            const tU = null === (UU = uU._soundById(FU)) || void 0 === UU ? void 0 : UU._node;
            tU && !tU._unlocked && (tU._unlocked = !0, tU.load())
          }
    }
    nU._setup = function() {
      if (null === xU || void 0 === xU || xU.call(this), nU.ctx && nU.masterGain && KU.length > 0) {
        const uU = KU;
        KU = [];
        for (const FU of uU) try {
          FU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, pU.f)() && (nU._unlockAudio = () => {
      const UU = nU.ctx;
      if (nU._audioUnlocked || !UU) return;
      nU.autoUnlock = !1;
      const uU = UU.createBuffer(1, 1, 22050);
      nU._scratchBuffer = uU;
      const FU = new AbortController;
      let tU = "afterPaint";
      const aU = () => {
          var tU;
          if (nU._audioUnlocked) return;
          null === (tU = nU._autoResume) || void 0 === tU || tU.call(nU);
          const aU = UU.createBufferSource();
          aU.buffer = uU, aU.connect(UU.destination), aU.start(0), UU.resume().catch((() => {})), aU.onended = () => {
            aU.disconnect(0), nU._audioUnlocked = !0, FU.abort();
            for (const UU of nU._howls) UU._emit("unlock")
          }
        },
        NU = () => {
          eU(), aU()
        },
        dU = uU => {
          if (eU(), "inTap" === tU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aU()
          } else "afterPaint" === tU && (tU = "queued", (0, gU.c)(uU.timeStamp, (() => {
            tU = "inTap", aU()
          })))
        };
      for (const gU of ["touchstart", "touchend"]) document.addEventListener(gU, NU, {
        capture: !0,
        signal: FU.signal
      });
      for (const gU of pU.b) document.addEventListener(gU, dU, {
        capture: !0,
        signal: FU.signal
      })
    });
    let bU = 0;
    const qU = null === (tU = nU._autoSuspend) || void 0 === tU ? void 0 : tU.bind(aU.Howler);

    function CU() {
      vU();
      const {
        ctx: UU,
        masterGain: uU
      } = nU;
      return UU && uU ? {
        ctx: UU,
        destination: uU,
        holdAwake: UU => {
          var uU, FU;
          (bU += UU ? 1 : -1, UU) ? null === (uU = nU._autoResume) || void 0 === uU || uU.call(nU): null === (FU = nU._autoSuspend) || void 0 === FU || FU.call(nU)
        },
        wake: () => {
          var uU;
          "running" !== UU.state && (null === (uU = nU._autoResume) || void 0 === uU || uU.call(nU), UU.resume().catch((() => {})))
        }
      } : null
    }

    function vU() {
      var UU;
      (nU.volume(), nU.ctx && nU.autoUnlock) && (null === (UU = nU._unlockAudio) || void 0 === UU || UU.call(nU))
    }
    qU && (nU._autoSuspend = () => bU > 0 ? aU.Howler : qU())
  },
  54256: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      d: () => aU
    });
    const tU = ["recording", "freecam", "keyframe"];

    function aU() {
      const UU = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(UU[1]) << 32n | BigInt(UU[0])
    }
  },
  67256: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      HOLD_TIMEOUT_MS: () => dU,
      ReplayViewer: () => oU
    });
    var tU = FU(10960),
      aU = FU(40278),
      gU = FU(40262),
      pU = FU(40300),
      nU = FU(6432),
      NU = FU(54256);
    const dU = 1e4,
      AU = new Set(["Zx"]);
    class oU {
      constructor(UU) {
        var uU;
        this.deps = UU, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (uU = UU.now) && void 0 !== uU ? uU : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== nU.md.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get ld() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? tU.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(UU, uU) {
        var FU, gU, pU, NU;
        const {
          client: dU
        } = this.deps;
        if (!this.playback) {
          if (!dU.setPlayback(!0)) throw new Error(tU.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const AU = this.epoch;
        let oU;
        try {
          oU = await dU.open(UU, (() => (0, aU.b)(UU, uU)))
        } finally {
          this.loadingOpens--
        }
        if (AU !== this.epoch && "reloading" !== oU) throw new Error(tU.b.coreStopped.text);
        if ("opening" !== oU) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const UU = function(UU) {
            switch (UU) {
              case "reloading":
                return null;
              case "stopped":
              case nU.cd.ModuleTrap:
                return tU.b.coreStopped;
              case nU.cd.ModuleLoad:
                return tU.b.viewerLoadFailed;
              case nU.cd.TooLarge:
                return tU.b.cantOpen
            }
          }(oU);
          if (null === UU) return;
          throw new Error(UU.text)
        }
        return this.rejectSave(new Error(tU.b.saveClosed.text)), this.fileName = null !== (FU = null !== (gU = uU.fileName) && void 0 !== gU ? gU : null === (pU = uU.fileHandle) || void 0 === pU ? void 0 : pU.name) && void 0 !== FU ? FU : null, this.fileHandle = null !== (NU = uU.fileHandle) && void 0 !== NU ? NU : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((UU, uU) => {
          this.pendingOpen = {
            resolve: UU,
            reject: uU
          }
        }))
      }
      play() {
        this.holds.has("Zx") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Zx")
      }
      seek(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = this.lastView;
        null !== FU && (uU || UU < FU.Bo) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(UU, uU)
      }
      setSpeed(UU) {
        this.deps.client.setSpeed(UU)
      }
      setCameraMode(UU) {
        this.deps.client.setCameraMode(UU)
      }
      cycleCameraMode() {
        const UU = this.lastView;
        null !== UU && UU.state !== nU.md.None && this.setCameraMode(NU.c[(NU.c.indexOf(UU.cameraMode) + 1) % NU.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(UU) {
        this.edited(this.deps.client.setKeyframe(UU))
      }
      moveKeyframe(UU, uU) {
        this.edited(this.deps.client.moveKeyframe(UU, uU))
      }
      deleteKeyframes(UU, uU) {
        this.edited(this.deps.client.deleteKeyframes(UU, uU))
      }
      setMark(UU) {
        this.edited(this.deps.client.setMark(UU))
      }
      crop(UU, uU) {
        return !(uU <= UU) && (null !== this.pendingSave ? (this.deps.notify(tU.b.saveBusy), !1) : !!this.deps.client.crop(UU, uU) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(tU.b.saveBusy.text)) : new Promise(((UU, uU) => {
          const FU = {
            resolve: UU,
            reject: uU
          };
          this.pendingSave = FU, this.editsAtSave = this.edits, this.deps.client.save((0, NU.d)()).then((UU => {
            this.pendingSave === FU && this.saveStarted(UU)
          }), (UU => {
            this.pendingSave === FU && this.rejectSave(UU instanceof Error ? UU : new Error(String(UU)))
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
      markSaved(UU, uU) {
        var FU, tU;
        this.fileHandle = UU, this.fileName = null !== (FU = null !== (tU = null === UU || void 0 === UU ? void 0 : UU.name) && void 0 !== tU ? tU : uU) && void 0 !== FU ? FU : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(tU.b.coreStopped.text)), this.rejectSave(new Error(tU.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var UU, uU, FU;
        const tU = this.deps.client.view(),
          aU = tU !== this.lastView;
        this.lastView = tU, this.opening && null !== tU && tU.state !== nU.md.None && tU.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, pU.f)()), this.cropAsked ? (this.cropAsked = !1, null !== tU && tU.state === nU.md.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== tU && tU.state !== nU.md.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const gU = 0 === this.settleFrames && 0 === (null !== (UU = null === (uU = (FU = this.deps).meshPending) || void 0 === uU ? void 0 : uU.call(FU)) && void 0 !== UU ? UU : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && gU && this.release("opening"), this.holds.has("seek") && gU && this.release("seek"), this.holds.has("crop") && !this.cropRunning && gU && this.release("crop");
        const NU = this.now();
        for (const [pU, nU] of this.holds) !AU.has(pU) && NU - nU >= dU && this.release(pU);
        this.saveRefused && !this.cropping && this.saveFailed(!1), aU && this.deps.onChange()
      }
      cropped() {
        (0, pU.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(UU) {
        switch (UU.reason) {
          case nU.cd.TooLarge:
            break;
          case nU.cd.Open:
          case nU.cd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const uU = (0, gU.f)(UU.version) ? tU.b.replayTooOld : tU.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(uU), this.settleOpen(new Error(uU.text));
            break
          }
          case nU.cd.Crop:
            if (UU.code === nU.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(tU.b.cropFailed);
            break;
          case nU.cd.ModuleTrap:
          case nU.cd.ModuleLoad:
          case nU.cd.Port:
            this.moduleEnded(UU.reason === nU.cd.ModuleTrap ? tU.b.coreStopped : tU.b.cantOpen);
            break;
          case nU.cd.NotLive:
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
        const uU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === uU || void 0 === uU || uU.resolve(UU)
      }
      saveFailed(UU) {
        this.rejectSave(new Error(UU ? tU.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(UU) {
        UU && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(tU.b.cropBusy.text)) : this.deps.notify(tU.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(UU) {
        const uU = this.pendingOpen;
        this.pendingOpen = null, null === UU ? null === uU || void 0 === uU || uU.resolve() : null === uU || void 0 === uU || uU.reject(UU)
      }
      rejectSave(UU) {
        const uU = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === uU || void 0 === uU || uU.reject(UU)
      }
      hold(UU) {
        const uU = 0 === this.holds.size;
        this.holds.set(UU, this.now()), uU && this.deps.setHoldDraws(!0)
      }
      release(UU) {
        this.holds.delete(UU) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  67250: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      MESH_TAIL_MS: () => dU,
      PLAY_START_TIMEOUT_MS: () => nU,
      startWasmReplayVideoExport: () => oU
    });
    var tU = FU(42634),
      aU = FU(67256),
      gU = FU(6432),
      pU = FU(3862);
    const nU = aU.HOLD_TIMEOUT_MS + 5e3,
      NU = 50,
      dU = 200;

    function AU(UU) {
      var uU;
      return (null === (uU = UU.view) || void 0 === uU ? void 0 : uU.state) === gU.md.Cropping || UU.ld.includes("crop")
    }

    function oU(UU) {
      return (0, tU.c)((() => function(UU) {
        var uU, FU, tU, aU, oU, WU;
        const KU = UU.viewer(),
          xU = null !== (uU = null === KU || void 0 === KU ? void 0 : KU.view) && void 0 !== uU ? uU : null,
          LU = UU.canvas();
        if (!KU || !xU || xU.state === gU.md.None || 0 === xU.totalTicks || !LU || AU(KU)) return null;
        const eU = null !== (FU = UU.now) && void 0 !== FU ? FU : () => performance.now(),
          bU = KU.id,
          qU = () => {
            const uU = UU.viewer();
            return uU === KU && uU.id === bU && uU.isOpen ? uU : null
          },
          CU = Math.min(null !== (tU = null === (aU = xU.mark) || void 0 === aU ? void 0 : aU.outTick) && void 0 !== tU ? tU : 1 / 0, xU.totalTicks - 1);
        let vU = null,
          iU = !1;
        const sU = () => {
          var UU, uU;
          return (null === (UU = qU()) || void 0 === UU || null === (uU = UU.view) || void 0 === uU ? void 0 : uU.state) === gU.md.Playing
        };
        return {
          pb: gU.Ad,
          playbackMarkInTick: null !== (oU = null === (WU = xU.mark) || void 0 === WU ? void 0 : WU.inTick) && void 0 !== oU ? oU : null,
          startFailure: () => {
            const UU = qU();
            return null === UU ? "Another replay opened. Export it again from there." : AU(UU) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var UU, uU;
            return null !== (UU = null === (uU = qU()) || void 0 === uU ? void 0 : uU.fileName) && void 0 !== UU ? UU : null
          },
          playbackSpeed: () => {
            var UU, uU, FU;
            return null !== (UU = null === (uU = qU()) || void 0 === uU || null === (FU = uU.view) || void 0 === FU ? void 0 : FU.speed) && void 0 !== UU ? UU : 1
          },
          setPlaybackSpeed: UU => {
            var uU;
            null === (uU = qU()) || void 0 === uU || uU.setSpeed(UU)
          },
          play: () => {
            var UU;
            iU = !1, vU = eU(), null === (UU = qU()) || void 0 === UU || UU.play()
          },
          pause: () => {
            var UU;
            null === (UU = qU()) || void 0 === UU || UU.pause()
          },
          seekToTick: UU => {
            var uU;
            null === (uU = qU()) || void 0 === uU || uU.seek(UU, !0)
          },
          seekSettled: () => new Promise((UU => {
            const uU = setInterval((() => {
              const FU = qU();
              null === FU ? (clearInterval(uU), UU()) : FU.ld.includes("seek") || (clearInterval(uU), setTimeout(UU, dU))
            }), NU)
          })),
          isPlaying: () => {
            var UU, uU, FU;
            return null !== vU && null !== qU() && (!!sU() || !iU && (null !== (UU = null === (uU = qU()) || void 0 === uU || null === (FU = uU.view) || void 0 === FU ? void 0 : FU.Bo) && void 0 !== UU ? UU : 0) < CU && eU() - vU < nU)
          },
          watchPlayback: uU => {
            const FU = UU.watchViewer((() => {
                iU ||= null !== vU && sU(), uU()
              })),
              tU = setTimeout(uU, nU + 1);
            return () => {
              clearTimeout(tU), FU()
            }
          },
          playbackFailure: () => {
            var UU, uU;
            const FU = qU();
            return null === FU ? "The replay closed before the video finished." : (null !== (UU = null === (uU = FU.view) || void 0 === uU ? void 0 : uU.Bo) && void 0 !== UU ? UU : 0) >= CU ? null : iU ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => LU,
          closeViewer: () => {
            UU.requestViewer("close")
          },
          reopenViewer: () => {
            UU.requestViewer("open")
          },
          holdInput: pU.h
        }
      }(UU)))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);