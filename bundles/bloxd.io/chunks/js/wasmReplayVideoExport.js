export const id = 88;
export const ids = [82, 88, 123];
export const modules = {
  37391: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      g: () => uN,
      h: () => HN,
      j: () => FN,
      k: () => KN
    });
    var tN = eN(125),
      ON = eN(2169);
    const VN = ".bloxdreplay",
      uN = "application/octet-stream";

    function KN() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${VN}`
    }

    function HN() {
      return !(0, tN.isMobileApp)()
    }

    function FN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KN();
      return (0, ON.d)(new Blob([NN], {
        type: uN
      }), nN), nN
    }
  },
  41135: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN,
      g: () => dN
    });
    var tN = eN(742),
      ON = eN(40),
      VN = eN(11812);
    const uN = "replayFileKeptForReload",
      KN = "replayFileKeptForReloadAt",
      HN = "replayFileKeptForReloadTab",
      FN = 3e5,
      fN = 5e3;
    async function rN(NN, nN) {
      const eN = Date.now(),
        VN = {
          at: eN,
          bytes: NN,
          source: nN
        },
        FN = await Promise.race([(async () => await ON.e.setItem(KN, eN) && ON.e.setItem(uN, VN))(), (0, tN.P)(fN).then((() => !1))]);
      FN || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const rN = {
        at: eN,
        jr: FN
      };
      ON.i.setItem(HN, rN)
    }
    async function dN() {
      var NN;
      const nN = ON.i.getItem(HN);
      null !== nN && ON.i.removeItem(HN);
      const eN = Date.now(),
        tN = await ON.e.getItem(KN),
        fN = null !== nN && eN - nN.at <= FN,
        rN = null !== nN && tN === nN.at;
      let dN = null;
      if (null !== tN && (rN || ("number" !== typeof tN || eN - tN > FN)) && (dN = fN && rN && nN.jr ? await ON.e.getItem(uN) : null, await Promise.all([ON.e.removeItem(KN), ON.e.removeItem(uN)])), !fN) return null;
      if ((null === (NN = dN) || void 0 === NN ? void 0 : NN.at) !== nN.at) throw new Error(VN.e.replayNotKept.text);
      return {
        bytes: dN.bytes,
        source: dN.source
      }
    }
  },
  41118: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      d: () => VN,
      f: () => ON
    });
    const tN = [9];

    function ON(NN) {
      return tN.includes(NN)
    }

    function VN(NN) {
      return null !== NN && NN >= 3 && NN < tN[0]
    }
  },
  11812: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      f: () => FN,
      h: () => fN,
      i: () => HN
    });
    var tN = eN(27);
    const ON = 1500,
      VN = 1e3,
      uN = {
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
      KN = new Set(Object.values(uN).filter((NN => "Error" === NN.type)).map((NN => NN.text)));

    function HN(NN) {
      return NN instanceof Error && KN.has(NN.message) ? NN.message : void 0
    }

    function FN(NN) {
      tN.k.dr("hideBottomMessage", NN.text)
    }

    function fN(NN) {
      var nN;
      const eN = null !== (nN = NN.timeoutMs) && void 0 !== nN ? nN : "Error" === NN.type ? ON : VN;
      tN.k.dr("showBottomMessage", {
        message: NN.text,
        timeoutLength: eN,
        type: NN.type
      })
    }
  },
  41147: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      g: () => ON
    });
    const tN = "data-replay-ui-active",
      ON = [{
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
  41151: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      f: () => rN,
      g: () => fN
    });
    var tN = eN(21),
      ON = eN(27),
      VN = eN(41147);

    function uN() {
      const NN = {};
      for (const {
          group: nN
        }
        of VN.g) NN[nN] = !0;
      return NN
    }
    let KN = uN();

    function HN() {
      ON.k.dr("replayViewer|uiVisibilityChanged")
    }

    function FN() {
      return KN
    }

    function fN(NN, nN) {
      KN[NN] !== nN && (KN = {
        ...KN,
        [NN]: nN
      }, "nametag" === NN && tN.d.set({
        areNametagsHidden: !nN
      }), HN())
    }

    function rN() {
      KN = uN(), tN.d.set({
        areNametagsHidden: !1
      }), HN()
    }
  },
  43609: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => yN
    });
    var tN = eN(2169),
      ON = eN(1666),
      VN = eN(77),
      uN = eN(1354),
      KN = eN.n(uN),
      HN = eN(1797),
      FN = eN(125);
    const fN = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      rN = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function dN(NN) {
      return "webm" === NN ? fN : rN
    }

    function LN(NN) {
      for (const nN of NN)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(nN)) return nN;
      return null
    }

    function BN(NN) {
      return null !== LN(dN(NN))
    }
    var jN = eN(1521);
    const TN = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function hN() {
      return BN("webm") ? "webm" : BN("mp4") ? "mp4" : "webm"
    }

    function RN(NN) {
      let {
        cards: nN
      } = NN;
      return (0, jN.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: nN.map((NN => (0, jN.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, jN.jsx)("div", {
            className: KN()("ReplayVideoExportOptionCard", {
              Selected: NN.selected,
              Disabled: NN.disabled
            }),
            onClick: () => {
              NN.disabled || NN.onSelect()
            },
            children: (0, jN.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, jN.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: NN.label
              }), (0, jN.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: NN.description
              })]
            })
          }), NN.disabled && NN.disabledReason && (0, jN.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: NN.disabledReason
          })]
        }, NN.id)))
      })
    }
    const XN = (0, VN.memo)((function(NN) {
      let {
        hasPlaybackMark: nN,
        canIncludeUi: eN,
        includeUiDisabledReason: tN,
        selectionRef: ON,
        closePopup: uN
      } = NN;
      const KN = BN("webm") || BN("mp4"),
        [fN, rN] = (0, VN.useState)(hN),
        [dN, LN] = (0, VN.useState)(eN),
        XN = KN && BN(fN);
      if (!KN) {
        const NN = (0, FN.isMobile)() ? "screen recording" : "OBS";
        return (0, jN.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, jN.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, jN.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${NN}.`
          }), (0, jN.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, jN.jsx)(HN.T, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                ON.options = null, uN()
              },
              children: "Close"
            })
          })]
        })
      }
      const YN = nN ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        gN = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !dN,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            LN(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: dN,
          disabled: !eN,
          disabledReason: tN,
          onSelect: () => {
            LN(!0)
          }
        }],
        JN = TN.map((NN => {
          const nN = BN(NN.id);
          return {
            id: NN.id,
            label: NN.label,
            description: NN.description,
            selected: fN === NN.id,
            disabled: !nN,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              rN(NN.id)
            }
          }
        }));
      return (0, jN.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, jN.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, jN.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: YN
        }), (0, jN.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, jN.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, jN.jsx)(RN, {
            cards: gN
          })]
        }), (0, jN.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, jN.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, jN.jsx)(RN, {
            cards: JN
          })]
        }), (0, jN.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, jN.jsx)(HN.m, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !XN,
            onClick: () => {
              ON.options = {
                format: fN,
                includeUi: eN && dN
              }, uN()
            },
            children: "Export"
          }), (0, jN.jsx)(HN.T, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              ON.options = null, uN()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var YN = eN(37391),
      gN = eN(11812),
      JN = eN(7287),
      iN = eN(41147),
      wN = eN(41151);
    let ZN = null;

    function bN() {
      return function() {
        const NN = (0, wN.b)();
        for (const {
            group: nN,
            dataAttr: eN
          }
          of iN.g)
          if (eN && NN[nN]) return !0;
        return !1
      }() ? function() {
        var NN;
        return "function" === typeof(null === (NN = navigator.mediaDevices) || void 0 === NN ? void 0 : NN.getDisplayMedia)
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
    async function GN(NN, nN, eN) {
      return NN ? async function() {
        const NN = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const nN of NN.getAudioTracks()) nN.stop(), NN.removeTrack(nN);
        return NN
      }(): nN().captureStream(Math.max(1, Math.round(eN)))
    }
    var sN = eN(43423);
    let cN = !1;

    function oN(NN) {
      NN.holdInput(!1), (0, sN.e)(!1)
    }
    async function yN(NN) {
      var nN, eN;
      if ((0, sN.b)() || cN) return;
      const VN = NN();
      if (!VN) return;
      if (!(0, YN.h)()) return void ON.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: gN.e.appCantSave.text,
        confirmText: "OK"
      });
      cN = !0;
      let uN = null;
      const KN = VN.playbackMarkInTick,
        {
          canIncludeUi: HN,
          includeUiDisabledReason: FN
        } = bN();
      try {
        uN = await async function(NN) {
          let {
            hasPlaybackMark: nN,
            canIncludeUi: eN,
            includeUiDisabledReason: tN
          } = NN;
          const VN = {
              options: null
            },
            uN = ON.NotificationProvider.showCustomPopup({
              body: NN => (0, jN.jsx)(XN, {
                hasPlaybackMark: nN,
                canIncludeUi: eN,
                includeUiDisabledReason: tN,
                selectionRef: VN,
                closePopup: NN
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await uN.getResult() ? null : VN.options
        }({
          hasPlaybackMark: null !== KN,
          canIncludeUi: HN,
          includeUiDisabledReason: FN
        })
      } finally {
        cN = !1
      }
      if (!uN) return;
      const fN = null !== (nN = null === (eN = VN.startFailure) || void 0 === eN ? void 0 : eN.call(VN)) && void 0 !== nN ? nN : null;
      if (null !== fN) return void ON.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: fN
      });
      if (! function(NN) {
          return !(0, sN.b)() && ((0, sN.e)(!0), NN.holdInput(!0), !0)
        }(VN)) return;
      let rN = null;
      try {
        rN = await GN(uN.includeUi, (() => VN.canvas()), VN.qT)
      } catch (CN) {
        return console.error("Failed to create video stream for export", CN), oN(VN), void ON.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: CN instanceof Error ? CN.message : "Could not start capture."
        })
      }
      let BN = null;
      const TN = [];
      let hN = null,
        RN = null;
      try {
        var iN, wN, yN;
        BN = VN.playbackSpeed(), VN.closeViewer(), VN.setPlaybackSpeed(1), VN.pause(), VN.seekToTick(null !== KN && void 0 !== KN ? KN : 0);
        const NN = await async function() {
          const NN = JN.Howler.masterGain;
          if (!JN.Howler.ctx || !NN) return null;
          await JN.Howler.ctx.resume();
          const nN = JN.Howler.ctx.createMediaStreamDestination();
          NN.connect(nN), ZN = nN;
          const [eN] = nN.stream.getAudioTracks();
          return null !== eN && void 0 !== eN ? eN : null
        }();
        RN = new MediaStream;
        for (const tN of rN.getVideoTracks()) RN.addTrack(tN);
        NN && RN.addTrack(NN);
        const nN = function(NN) {
          const nN = LN(dN(NN));
          if (!nN) throw new Error(`No MediaRecorder mime type available for ${NN}`);
          return nN
        }(uN.format);
        hN = new MediaRecorder(RN, {
          mimeType: nN,
          videoBitsPerSecond: 8e6
        }), hN.ondataavailable = NN => {
          NN.data.size > 0 && TN.push(NN.data)
        };
        const eN = new Promise((NN => {
          hN.onstop = () => {
            NN()
          }
        }));
        await (null === (iN = VN.seekSettled) || void 0 === iN ? void 0 : iN.call(VN));
        const [HN] = rN.getVideoTracks();
        hN.start(250), VN.play();
        const FN = await
        function(NN, nN, eN) {
          return new Promise((tN => {
            let ON = !1;
            const VN = NN => {
                ON || (ON = !0, KN(), nN.removeEventListener("ended", uN), tN(NN))
              },
              uN = () => {
                VN("captureLost")
              },
              KN = NN.watchPlayback((() => {
                NN.isPlaying() || VN("completed")
              }));
            nN.addEventListener("ended", uN), eN.onerror = () => {
              VN("recorderError")
            }, "ended" !== nN.readyState ? NN.isPlaying() || VN("completed") : VN("captureLost")
          }))
        }(VN, HN, hN);
        if (VN.pause(), "inactive" !== hN.state && hN.stop(), await eN, "captureLost" === FN) return void ON.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === FN) return void ON.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const fN = null !== (wN = null === (yN = VN.playbackFailure) || void 0 === yN ? void 0 : yN.call(VN)) && void 0 !== wN ? wN : null;
        if (null !== fN) return void ON.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${fN} Nothing was saved.`
        });
        const jN = new Blob(TN, {
          type: nN
        });
        jN.size > 0 ? (0, tN.d)(jN, function(NN, nN) {
          const eN = function(NN) {
            return "mp4" === NN ? "mp4" : "webm"
          }(nN);
          if (NN) return `${NN.replace(/\.bloxdreplay$/i,"")}.${eN}`;
          return `bloxd-replay-${Date.now()}.${eN}`
        }(VN.fileName(), uN.format)) : ON.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (CN) {
        console.error("Replay video export failed", CN), ON.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: CN instanceof Error ? CN.message : "Something went wrong while exporting."
        })
      } finally {
        if (hN && "inactive" !== hN.state) try {
          hN.stop()
        } catch (CN) {
          console.error("Failed to stop MediaRecorder", CN)
        }! function() {
          const NN = JN.Howler.masterGain;
          if (ZN && NN) {
            try {
              NN.disconnect(ZN)
            } catch (CN) {
              console.error("Failed to disconnect Howler export tee", CN)
            }
            ZN = null
          } else ZN = null
        }();
        for (const NN of rN.getTracks()) NN.stop();
        if (RN)
          for (const NN of RN.getTracks()) NN.stop();
        null !== BN && VN.setPlaybackSpeed(BN), VN.pause(), oN(VN), VN.reopenViewer()
      }
    }
  },
  7287: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Howl: () => ON.Howl,
      Howler: () => ON.Howler,
      howlerOutput: () => HN,
      howlerResumed: () => iN,
      musicOutput: () => YN,
      readyAudioContext: () => ZN,
      resumeHowler: () => JN,
      whenAudioOutput: () => TN
    });
    var tN, ON = eN(7289),
      VN = eN(5911),
      uN = eN(6675);
    const KN = ON.Howler,
      HN = KN;

    function FN() {
      var NN, nN;
      if (KN.ctx || !KN.usingWebAudio || "undefined" === typeof AudioContext || !(0, uN.j)()) return;
      const eN = navigator.audioSession;
      let tN;
      "auto" === (null === eN || void 0 === eN ? void 0 : eN.type) && (eN.type = "ambient");
      try {
        tN = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ON = tN.createGain();
      ON.gain.setValueAtTime(KN._muted ? 0 : null !== (NN = KN._volume) && void 0 !== NN ? NN : 1, tN.currentTime), ON.connect(tN.destination), KN.ctx = tN, KN.masterGain = ON, null === (nN = KN._setup) || void 0 === nN || nN.call(KN)
    }
    KN._mobileUnloaded = !0;
    const fN = KN.volume.bind(ON.Howler);
    KN.volume = function() {
      return FN(), fN(...arguments)
    };
    const rN = KN.mute.bind(ON.Howler);
    KN.mute = NN => (FN(), rN(NN));
    const dN = ON.Howl.prototype,
      LN = dN.init;
    dN.init = function(NN) {
      return FN(), LN.call(this, NN)
    };
    let BN = [];
    const jN = KN._setup;

    function TN(NN) {
      KN.ctx && KN.masterGain ? NN() : BN.push(NN)
    }

    function hN() {
      for (; KN._html5AudioPool.length < KN.html5PoolSize;) {
        const NN = new Audio;
        NN._unlocked = !0, KN._releaseHtml5Audio(NN)
      }
      for (const nN of KN._howls)
        if (!nN._webAudio)
          for (const eN of nN._getSoundIds()) {
            var NN;
            const tN = null === (NN = nN._soundById(eN)) || void 0 === NN ? void 0 : NN._node;
            tN && !tN._unlocked && (tN._unlocked = !0, tN.load())
          }
    }
    KN._setup = function() {
      if (null === jN || void 0 === jN || jN.call(this), KN.ctx && KN.masterGain && BN.length > 0) {
        const nN = BN;
        BN = [];
        for (const eN of nN) try {
          eN()
        } catch (NN) {
          console.error("Audio output waiter failed", NN)
        }
      }
    }, (0, uN.j)() && (KN._unlockAudio = () => {
      const NN = KN.ctx;
      if (KN._audioUnlocked || !NN) return;
      KN.autoUnlock = !1;
      const nN = NN.createBuffer(1, 1, 22050);
      KN._scratchBuffer = nN;
      const eN = new AbortController;
      let tN = "afterPaint";
      const ON = () => {
          var tN;
          if (KN._audioUnlocked) return;
          null === (tN = KN._autoResume) || void 0 === tN || tN.call(KN);
          const ON = NN.createBufferSource();
          ON.buffer = nN, ON.connect(NN.destination), ON.start(0), NN.resume().catch((() => {})), ON.onended = () => {
            ON.disconnect(0), KN._audioUnlocked = !0, eN.abort();
            for (const NN of KN._howls) NN._emit("unlock")
          }
        },
        HN = () => {
          hN(), ON()
        },
        FN = nN => {
          if (hN(), "inTap" === tN) {
            if ("running" === NN.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ON()
          } else "afterPaint" === tN && (tN = "queued", (0, VN.b)(nN.timeStamp, (() => {
            tN = "inTap", ON()
          })))
        };
      for (const VN of ["touchstart", "touchend"]) document.addEventListener(VN, HN, {
        capture: !0,
        signal: eN.signal
      });
      for (const VN of uN.b) document.addEventListener(VN, FN, {
        capture: !0,
        signal: eN.signal
      })
    });
    let RN = 0;
    const XN = null === (tN = KN._autoSuspend) || void 0 === tN ? void 0 : tN.bind(ON.Howler);

    function YN() {
      ZN();
      const {
        ctx: NN,
        masterGain: nN
      } = KN;
      return NN && nN ? {
        ctx: NN,
        destination: nN,
        holdAwake: NN => {
          var nN, eN;
          (RN += NN ? 1 : -1, NN) ? null === (nN = KN._autoResume) || void 0 === nN || nN.call(KN): null === (eN = KN._autoSuspend) || void 0 === eN || eN.call(KN)
        },
        sleep: () => {
          var nN;
          if (RN > 0 || "suspending" === KN.state || "running" !== NN.state) return;
          gN(), null === (nN = KN._autoSuspend) || void 0 === nN || nN.call(KN);
          const eN = KN._suspendTimer;
          if (null === eN || void 0 === eN) return;
          clearTimeout(eN), KN._suspendTimer = null, KN.state = "suspending";
          const tN = () => {
            var NN, nN;
            (KN.state = "suspended", KN._resumeAfterSuspend) && (delete KN._resumeAfterSuspend, null === (NN = KN._autoResume) || void 0 === NN || NN.call(KN), null === (nN = KN._autoSuspend) || void 0 === nN || nN.call(KN))
          };
          NN.suspend().then(tN, tN)
        },
        wake: JN
      } : null
    }

    function gN() {
      KN._suspendTimer && (clearTimeout(KN._suspendTimer), KN._suspendTimer = null)
    }

    function JN() {
      const NN = KN.ctx;
      if (NN && "running" !== NN.state) {
        if ("suspending" === KN.state) return KN._resumeAfterSuspend = !0, void NN.resume().catch((() => {}));
        gN(), NN.resume().then(wN, (() => {}))
      }
    }

    function iN() {
      "suspending" !== KN.state ? wN() : KN._resumeAfterSuspend = !0
    }

    function wN() {
      var NN;
      KN.state = "running";
      for (const nN of KN._howls) nN._emit("resume");
      null === (NN = KN._autoSuspend) || void 0 === NN || NN.call(KN)
    }

    function ZN() {
      var NN;
      (KN.volume(), KN.ctx && KN.autoUnlock) && (null === (NN = KN._unlockAudio) || void 0 === NN || NN.call(KN))
    }
    XN && (KN._autoSuspend = () => RN > 0 ? ON.Howler : XN())
  },
  55336: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      e: () => ON
    });
    const tN = ["recording", "freecam", "keyframe"];

    function ON() {
      const NN = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(NN[1]) << 32n | BigInt(NN[0])
    }
  },
  68482: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      HOLD_TIMEOUT_MS: () => FN,
      ReplayViewer: () => rN
    });
    var tN = eN(11812),
      ON = eN(41135),
      VN = eN(41118),
      uN = eN(41151),
      KN = eN(7215),
      HN = eN(55336);
    const FN = 1e4,
      fN = new Set(["cB"]);
    class rN {
      constructor(NN) {
        var nN;
        this.deps = NN, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (nN = NN.now) && void 0 !== nN ? nN : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== KN.vd.None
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
        return this.cropping ? tN.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(NN, nN) {
        var eN, VN, uN, HN;
        const {
          client: FN
        } = this.deps;
        if (!this.playback) {
          if (!FN.setPlayback(!0)) throw new Error(tN.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const fN = this.epoch;
        let rN;
        try {
          rN = await FN.open(NN, (() => (0, ON.c)(NN, nN)))
        } finally {
          this.loadingOpens--
        }
        if (fN !== this.epoch && "reloading" !== rN) throw new Error(tN.e.coreStopped.text);
        if ("opening" !== rN) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const NN = function(NN) {
            switch (NN) {
              case "reloading":
                return null;
              case "stopped":
              case KN.ld.ModuleTrap:
                return tN.e.coreStopped;
              case KN.ld.ModuleLoad:
                return tN.e.viewerLoadFailed;
              case KN.ld.TooLarge:
                return tN.e.cantOpen
            }
          }(rN);
          if (null === NN) return;
          throw new Error(NN.text)
        }
        return this.rejectSave(new Error(tN.e.saveClosed.text)), this.fileName = null !== (eN = null !== (VN = nN.fileName) && void 0 !== VN ? VN : null === (uN = nN.fileHandle) || void 0 === uN ? void 0 : uN.name) && void 0 !== eN ? eN : null, this.fileHandle = null !== (HN = nN.fileHandle) && void 0 !== HN ? HN : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((NN, nN) => {
          this.pendingOpen = {
            resolve: NN,
            reject: nN
          }
        }))
      }
      play() {
        this.holds.has("cB") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("cB")
      }
      seek(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = this.lastView;
        null !== eN && (nN || NN < eN.kr) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(NN, nN)
      }
      setSpeed(NN) {
        this.deps.client.setSpeed(NN)
      }
      setCameraMode(NN) {
        this.deps.client.setCameraMode(NN)
      }
      cycleCameraMode() {
        const NN = this.lastView;
        null !== NN && NN.state !== KN.vd.None && this.setCameraMode(HN.d[(HN.d.indexOf(NN.cameraMode) + 1) % HN.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(NN) {
        this.edited(this.deps.client.setKeyframe(NN))
      }
      moveKeyframe(NN, nN) {
        this.edited(this.deps.client.moveKeyframe(NN, nN))
      }
      deleteKeyframes(NN, nN) {
        this.edited(this.deps.client.deleteKeyframes(NN, nN))
      }
      setMark(NN) {
        this.edited(this.deps.client.setMark(NN))
      }
      crop(NN, nN) {
        return !(nN <= NN) && (null !== this.pendingSave ? (this.deps.notify(tN.e.saveBusy), !1) : !!this.deps.client.crop(NN, nN) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(tN.e.saveBusy.text)) : new Promise(((NN, nN) => {
          const eN = {
            resolve: NN,
            reject: nN
          };
          this.pendingSave = eN, this.editsAtSave = this.edits, this.deps.client.save((0, HN.e)()).then((NN => {
            this.pendingSave === eN && this.saveStarted(NN)
          }), (NN => {
            this.pendingSave === eN && this.rejectSave(NN instanceof Error ? NN : new Error(String(NN)))
          }))
        }))
      }
      saveStarted(NN) {
        switch (NN) {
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
      markSaved(NN, nN) {
        var eN, tN;
        this.fileHandle = NN, this.fileName = null !== (eN = null !== (tN = null === NN || void 0 === NN ? void 0 : NN.name) && void 0 !== tN ? tN : nN) && void 0 !== eN ? eN : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(tN.e.coreStopped.text)), this.rejectSave(new Error(tN.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var NN, nN, eN;
        const tN = this.deps.client.view(),
          ON = tN !== this.lastView;
        this.lastView = tN, this.opening && null !== tN && tN.state !== KN.vd.None && tN.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, uN.f)()), this.cropAsked ? (this.cropAsked = !1, null !== tN && tN.state === KN.vd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== tN && tN.state !== KN.vd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const VN = 0 === this.settleFrames && 0 === (null !== (NN = null === (nN = (eN = this.deps).meshPending) || void 0 === nN ? void 0 : nN.call(eN)) && void 0 !== NN ? NN : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && VN && this.release("opening"), this.holds.has("seek") && VN && this.release("seek"), this.holds.has("crop") && !this.cropRunning && VN && this.release("crop");
        const HN = this.now();
        for (const [uN, KN] of this.holds) !fN.has(uN) && HN - KN >= FN && this.release(uN);
        this.saveRefused && !this.cropping && this.saveFailed(!1), ON && this.deps.onChange()
      }
      cropped() {
        (0, uN.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(NN) {
        switch (NN.reason) {
          case KN.ld.TooLarge:
            break;
          case KN.ld.Open:
          case KN.ld.NothingStaged: {
            this.opening = !1, this.release("opening");
            const nN = (0, VN.d)(NN.version) ? tN.e.replayTooOld : tN.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(nN), this.settleOpen(new Error(nN.text));
            break
          }
          case KN.ld.Crop:
            if (NN.code === KN.jd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(tN.e.cropFailed);
            break;
          case KN.ld.ModuleTrap:
          case KN.ld.ModuleLoad:
          case KN.ld.Port:
            this.moduleEnded(NN.reason === KN.ld.ModuleTrap ? tN.e.coreStopped : tN.e.cantOpen);
            break;
          case KN.ld.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${NN.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(NN) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(NN), this.settleOpen(new Error(NN.text))
      }
      saveDone(NN) {
        const nN = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === nN || void 0 === nN || nN.resolve(NN)
      }
      saveFailed(NN) {
        this.rejectSave(new Error(NN ? tN.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(NN) {
        NN && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(tN.e.cropBusy.text)) : this.deps.notify(tN.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(NN) {
        const nN = this.pendingOpen;
        this.pendingOpen = null, null === NN ? null === nN || void 0 === nN || nN.resolve() : null === nN || void 0 === nN || nN.reject(NN)
      }
      rejectSave(NN) {
        const nN = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === nN || void 0 === nN || nN.reject(NN)
      }
      hold(NN) {
        const nN = 0 === this.holds.size;
        this.holds.set(NN, this.now()), nN && this.deps.setHoldDraws(!0)
      }
      release(NN) {
        this.holds.delete(NN) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  68474: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      MESH_TAIL_MS: () => FN,
      PLAY_START_TIMEOUT_MS: () => KN,
      startWasmReplayVideoExport: () => rN
    });
    var tN = eN(43609),
      ON = eN(68482),
      VN = eN(7215),
      uN = eN(3985);
    const KN = ON.HOLD_TIMEOUT_MS + 5e3,
      HN = 50,
      FN = 200;

    function fN(NN) {
      var nN;
      return (null === (nN = NN.view) || void 0 === nN ? void 0 : nN.state) === VN.vd.Cropping || NN.held.includes("crop")
    }

    function rN(NN) {
      return (0, tN.b)((() => function(NN) {
        var nN, eN, tN, ON, rN, dN;
        const LN = NN.viewer(),
          BN = null !== (nN = null === LN || void 0 === LN ? void 0 : LN.view) && void 0 !== nN ? nN : null,
          jN = NN.canvas();
        if (!LN || !BN || BN.state === VN.vd.None || 0 === BN.totalTicks || !jN || fN(LN)) return null;
        const TN = null !== (eN = NN.now) && void 0 !== eN ? eN : () => performance.now(),
          hN = LN.id,
          RN = () => {
            const nN = NN.viewer();
            return nN === LN && nN.id === hN && nN.isOpen ? nN : null
          },
          XN = Math.min(null !== (tN = null === (ON = BN.mark) || void 0 === ON ? void 0 : ON.outTick) && void 0 !== tN ? tN : 1 / 0, BN.totalTicks - 1);
        let YN = null,
          gN = !1;
        const JN = () => {
          var NN, nN;
          return (null === (NN = RN()) || void 0 === NN || null === (nN = NN.view) || void 0 === nN ? void 0 : nN.state) === VN.vd.Playing
        };
        return {
          qT: VN.Jd,
          playbackMarkInTick: null !== (rN = null === (dN = BN.mark) || void 0 === dN ? void 0 : dN.inTick) && void 0 !== rN ? rN : null,
          startFailure: () => {
            const NN = RN();
            return null === NN ? "Another replay opened. Export it again from there." : fN(NN) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var NN, nN;
            return null !== (NN = null === (nN = RN()) || void 0 === nN ? void 0 : nN.fileName) && void 0 !== NN ? NN : null
          },
          playbackSpeed: () => {
            var NN, nN, eN;
            return null !== (NN = null === (nN = RN()) || void 0 === nN || null === (eN = nN.view) || void 0 === eN ? void 0 : eN.speed) && void 0 !== NN ? NN : 1
          },
          setPlaybackSpeed: NN => {
            var nN;
            null === (nN = RN()) || void 0 === nN || nN.setSpeed(NN)
          },
          play: () => {
            var NN;
            gN = !1, YN = TN(), null === (NN = RN()) || void 0 === NN || NN.play()
          },
          pause: () => {
            var NN;
            null === (NN = RN()) || void 0 === NN || NN.pause()
          },
          seekToTick: NN => {
            var nN;
            null === (nN = RN()) || void 0 === nN || nN.seek(NN, !0)
          },
          seekSettled: () => new Promise((NN => {
            const nN = setInterval((() => {
              const eN = RN();
              null === eN ? (clearInterval(nN), NN()) : eN.held.includes("seek") || (clearInterval(nN), setTimeout(NN, FN))
            }), HN)
          })),
          isPlaying: () => {
            var NN, nN, eN;
            return null !== YN && null !== RN() && (!!JN() || !gN && (null !== (NN = null === (nN = RN()) || void 0 === nN || null === (eN = nN.view) || void 0 === eN ? void 0 : eN.kr) && void 0 !== NN ? NN : 0) < XN && TN() - YN < KN)
          },
          watchPlayback: nN => {
            const eN = NN.watchViewer((() => {
                gN ||= null !== YN && JN(), nN()
              })),
              tN = setTimeout(nN, KN + 1);
            return () => {
              clearTimeout(tN), eN()
            }
          },
          playbackFailure: () => {
            var NN, nN;
            const eN = RN();
            return null === eN ? "The replay closed before the video finished." : (null !== (NN = null === (nN = eN.view) || void 0 === nN ? void 0 : nN.kr) && void 0 !== NN ? NN : 0) >= XN ? null : gN ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => jN,
          closeViewer: () => {
            NN.requestViewer("close")
          },
          reopenViewer: () => {
            NN.requestViewer("open")
          },
          holdInput: uN.f
        }
      }(NN)))
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);