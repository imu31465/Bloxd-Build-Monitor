export const id = 86;
export const ids = [80, 86, 120];
export const modules = {
  36428: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      f: () => uF,
      h: () => bF,
      i: () => oF,
      j: () => iF
    });
    var KF = IF(120),
      sF = IF(2044);
    const AF = ".bloxdreplay",
      uF = "application/octet-stream";

    function iF() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${AF}`
    }

    function bF() {
      return !(0, KF.isMobileApp)()
    }

    function oF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iF();
      return (0, sF.d)(new Blob([FF], {
        type: uF
      }), cF), cF
    }
  },
  39971: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      f: () => kF
    });
    var KF = IF(741),
      sF = IF(49),
      AF = IF(10967);
    const uF = "replayFileKeptForReload",
      iF = "replayFileKeptForReloadAt",
      bF = "replayFileKeptForReloadTab",
      oF = 3e5,
      rF = 5e3;
    async function GF(FF, cF) {
      const IF = Date.now(),
        AF = {
          at: IF,
          bytes: FF,
          source: cF
        },
        oF = await Promise.race([(async () => await sF.e.setItem(iF, IF) && sF.e.setItem(uF, AF))(), (0, KF.G)(rF).then((() => !1))]);
      oF || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const GF = {
        at: IF,
        SG: oF
      };
      sF.i.setItem(bF, GF)
    }
    async function kF() {
      var FF;
      const cF = sF.i.getItem(bF);
      null !== cF && sF.i.removeItem(bF);
      const IF = Date.now(),
        KF = await sF.e.getItem(iF),
        rF = null !== cF && IF - cF.at <= oF,
        GF = null !== cF && KF === cF.at;
      let kF = null;
      if (null !== KF && (GF || ("number" !== typeof KF || IF - KF > oF)) && (kF = rF && GF && cF.SG ? await sF.e.getItem(uF) : null, await Promise.all([sF.e.removeItem(iF), sF.e.removeItem(uF)])), !rF) return null;
      if ((null === (FF = kF) || void 0 === FF ? void 0 : FF.at) !== cF.at) throw new Error(AF.b.replayNotKept.text);
      return {
        bytes: kF.bytes,
        source: kF.source
      }
    }
  },
  39956: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF,
      e: () => AF,
      f: () => sF
    });
    const KF = [9];

    function sF(FF) {
      return KF.includes(FF)
    }

    function AF(FF) {
      return null !== FF && FF >= 3 && FF < KF[0]
    }
  },
  10967: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      f: () => oF,
      j: () => rF,
      k: () => bF
    });
    var KF = IF(34);
    const sF = 1500,
      AF = 1e3,
      uF = {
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
      iF = new Set(Object.values(uF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function bF(FF) {
      return FF instanceof Error && iF.has(FF.message) ? FF.message : void 0
    }

    function oF(FF) {
      KF.k.YG("hideBottomMessage", FF.text)
    }

    function rF(FF) {
      var cF;
      const IF = null !== (cF = FF.timeoutMs) && void 0 !== cF ? cF : "Error" === FF.type ? sF : AF;
      KF.k.YG("showBottomMessage", {
        message: FF.text,
        timeoutLength: IF,
        type: FF.type
      })
    }
  },
  39978: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      h: () => sF
    });
    const KF = "data-replay-ui-active",
      sF = [{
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
  39983: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      i: () => GF,
      m: () => rF
    });
    var KF = IF(26),
      sF = IF(34),
      AF = IF(39978);

    function uF() {
      const FF = {};
      for (const {
          group: cF
        }
        of AF.h) FF[cF] = !0;
      return FF
    }
    let iF = uF();

    function bF() {
      sF.k.YG("replayViewer|uiVisibilityChanged")
    }

    function oF() {
      return iF
    }

    function rF(FF, cF) {
      iF[FF] !== cF && (iF = {
        ...iF,
        [FF]: cF
      }, "nametag" === FF && KF.c.set({
        areNametagsHidden: !cF
      }), bF())
    }

    function GF() {
      iF = uF(), KF.c.set({
        areNametagsHidden: !1
      }), bF()
    }
  },
  42285: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => qF
    });
    var KF = IF(2044),
      sF = IF(1590),
      AF = IF(83),
      uF = IF(1294),
      iF = IF.n(uF),
      bF = IF(1714),
      oF = IF(120);
    const rF = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      GF = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function kF(FF) {
      return "webm" === FF ? rF : GF
    }

    function QF(FF) {
      for (const cF of FF)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(cF)) return cF;
      return null
    }

    function YF(FF) {
      return null !== QF(kF(FF))
    }
    var zF = IF(1490);
    const BF = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function JF() {
      return YF("webm") ? "webm" : YF("mp4") ? "mp4" : "webm"
    }

    function SF(FF) {
      let {
        cards: cF
      } = FF;
      return (0, zF.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: cF.map((FF => (0, zF.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, zF.jsx)("div", {
            className: iF()("ReplayVideoExportOptionCard", {
              Selected: FF.selected,
              Disabled: FF.disabled
            }),
            onClick: () => {
              FF.disabled || FF.onSelect()
            },
            children: (0, zF.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, zF.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: FF.label
              }), (0, zF.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: FF.description
              })]
            })
          }), FF.disabled && FF.disabledReason && (0, zF.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: FF.disabledReason
          })]
        }, FF.id)))
      })
    }
    const VF = (0, AF.memo)((function(FF) {
      let {
        hasPlaybackMark: cF,
        canIncludeUi: IF,
        includeUiDisabledReason: KF,
        selectionRef: sF,
        closePopup: uF
      } = FF;
      const iF = YF("webm") || YF("mp4"),
        [rF, GF] = (0, AF.useState)(JF),
        [kF, QF] = (0, AF.useState)(IF),
        VF = iF && YF(rF);
      if (!iF) {
        const FF = (0, oF.isMobile)() ? "screen recording" : "OBS";
        return (0, zF.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, zF.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, zF.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${FF}.`
          }), (0, zF.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, zF.jsx)(bF.J, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                sF.options = null, uF()
              },
              children: "Close"
            })
          })]
        })
      }
      const tF = cF ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        RF = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !kF,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            QF(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: kF,
          disabled: !IF,
          disabledReason: KF,
          onSelect: () => {
            QF(!0)
          }
        }],
        pF = BF.map((FF => {
          const cF = YF(FF.id);
          return {
            id: FF.id,
            label: FF.label,
            description: FF.description,
            selected: rF === FF.id,
            disabled: !cF,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              GF(FF.id)
            }
          }
        }));
      return (0, zF.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, zF.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, zF.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: tF
        }), (0, zF.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zF.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, zF.jsx)(SF, {
            cards: RF
          })]
        }), (0, zF.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zF.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, zF.jsx)(SF, {
            cards: pF
          })]
        }), (0, zF.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, zF.jsx)(bF.m, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !VF,
            onClick: () => {
              sF.options = {
                format: rF,
                includeUi: IF && kF
              }, uF()
            },
            children: "Export"
          }), (0, zF.jsx)(bF.J, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              sF.options = null, uF()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var tF = IF(36428),
      RF = IF(10967),
      pF = IF(6568),
      fF = IF(39978),
      MF = IF(39983);
    let eF = null;

    function DF() {
      return function() {
        const FF = (0, MF.e)();
        for (const {
            group: cF,
            dataAttr: IF
          }
          of fF.h)
          if (IF && FF[cF]) return !0;
        return !1
      }() ? function() {
        var FF;
        return "function" === typeof(null === (FF = navigator.mediaDevices) || void 0 === FF ? void 0 : FF.getDisplayMedia)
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
    async function LF(FF, cF, IF) {
      return FF ? async function() {
        const FF = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const cF of FF.getAudioTracks()) cF.stop(), FF.removeTrack(cF);
        return FF
      }(): cF().captureStream(Math.max(1, Math.round(IF)))
    }
    var CF = IF(42089);
    let xF = !1;

    function aF(FF) {
      FF.holdInput(!1), (0, CF.d)(!1)
    }
    async function qF(FF) {
      var cF, IF;
      if ((0, CF.c)() || xF) return;
      const AF = FF();
      if (!AF) return;
      if (!(0, tF.h)()) return void sF.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: RF.b.appCantSave.text,
        confirmText: "OK"
      });
      xF = !0;
      let uF = null;
      const iF = AF.playbackMarkInTick,
        {
          canIncludeUi: bF,
          includeUiDisabledReason: oF
        } = DF();
      try {
        uF = await async function(FF) {
          let {
            hasPlaybackMark: cF,
            canIncludeUi: IF,
            includeUiDisabledReason: KF
          } = FF;
          const AF = {
              options: null
            },
            uF = sF.NotificationProvider.showCustomPopup({
              body: FF => (0, zF.jsx)(VF, {
                hasPlaybackMark: cF,
                canIncludeUi: IF,
                includeUiDisabledReason: KF,
                selectionRef: AF,
                closePopup: FF
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await uF.getResult() ? null : AF.options
        }({
          hasPlaybackMark: null !== iF,
          canIncludeUi: bF,
          includeUiDisabledReason: oF
        })
      } finally {
        xF = !1
      }
      if (!uF) return;
      const rF = null !== (cF = null === (IF = AF.startFailure) || void 0 === IF ? void 0 : IF.call(AF)) && void 0 !== cF ? cF : null;
      if (null !== rF) return void sF.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: rF
      });
      if (! function(FF) {
          return !(0, CF.c)() && ((0, CF.d)(!0), FF.holdInput(!0), !0)
        }(AF)) return;
      let GF = null;
      try {
        GF = await LF(uF.includeUi, (() => AF.canvas()), AF.KJ)
      } catch (PF) {
        return console.error("Failed to create video stream for export", PF), aF(AF), void sF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: PF instanceof Error ? PF.message : "Could not start capture."
        })
      }
      let YF = null;
      const BF = [];
      let JF = null,
        SF = null;
      try {
        var fF, MF, qF;
        YF = AF.playbackSpeed(), AF.closeViewer(), AF.setPlaybackSpeed(1), AF.pause(), AF.seekToTick(null !== iF && void 0 !== iF ? iF : 0);
        const FF = await async function() {
          const FF = pF.Howler.masterGain;
          if (!pF.Howler.ctx || !FF) return null;
          await pF.Howler.ctx.resume();
          const cF = pF.Howler.ctx.createMediaStreamDestination();
          FF.connect(cF), eF = cF;
          const [IF] = cF.stream.getAudioTracks();
          return null !== IF && void 0 !== IF ? IF : null
        }();
        SF = new MediaStream;
        for (const KF of GF.getVideoTracks()) SF.addTrack(KF);
        FF && SF.addTrack(FF);
        const cF = function(FF) {
          const cF = QF(kF(FF));
          if (!cF) throw new Error(`No MediaRecorder mime type available for ${FF}`);
          return cF
        }(uF.format);
        JF = new MediaRecorder(SF, {
          mimeType: cF,
          videoBitsPerSecond: 8e6
        }), JF.ondataavailable = FF => {
          FF.data.size > 0 && BF.push(FF.data)
        };
        const IF = new Promise((FF => {
          JF.onstop = () => {
            FF()
          }
        }));
        await (null === (fF = AF.seekSettled) || void 0 === fF ? void 0 : fF.call(AF));
        const [bF] = GF.getVideoTracks();
        JF.start(250), AF.play();
        const oF = await
        function(FF, cF, IF) {
          return new Promise((KF => {
            let sF = !1;
            const AF = FF => {
                sF || (sF = !0, iF(), cF.removeEventListener("ended", uF), KF(FF))
              },
              uF = () => {
                AF("captureLost")
              },
              iF = FF.watchPlayback((() => {
                FF.isPlaying() || AF("completed")
              }));
            cF.addEventListener("ended", uF), IF.onerror = () => {
              AF("recorderError")
            }, "ended" !== cF.readyState ? FF.isPlaying() || AF("completed") : AF("captureLost")
          }))
        }(AF, bF, JF);
        if (AF.pause(), "inactive" !== JF.state && JF.stop(), await IF, "captureLost" === oF) return void sF.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === oF) return void sF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const rF = null !== (MF = null === (qF = AF.playbackFailure) || void 0 === qF ? void 0 : qF.call(AF)) && void 0 !== MF ? MF : null;
        if (null !== rF) return void sF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${rF} Nothing was saved.`
        });
        const zF = new Blob(BF, {
          type: cF
        });
        zF.size > 0 ? (0, KF.d)(zF, function(FF, cF) {
          const IF = function(FF) {
            return "mp4" === FF ? "mp4" : "webm"
          }(cF);
          if (FF) return `${FF.replace(/\.bloxdreplay$/i,"")}.${IF}`;
          return `bloxd-replay-${Date.now()}.${IF}`
        }(AF.fileName(), uF.format)) : sF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (PF) {
        console.error("Replay video export failed", PF), sF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: PF instanceof Error ? PF.message : "Something went wrong while exporting."
        })
      } finally {
        if (JF && "inactive" !== JF.state) try {
          JF.stop()
        } catch (PF) {
          console.error("Failed to stop MediaRecorder", PF)
        }! function() {
          const FF = pF.Howler.masterGain;
          if (eF && FF) {
            try {
              FF.disconnect(eF)
            } catch (PF) {
              console.error("Failed to disconnect Howler export tee", PF)
            }
            eF = null
          } else eF = null
        }();
        for (const FF of GF.getTracks()) FF.stop();
        if (SF)
          for (const FF of SF.getTracks()) FF.stop();
        null !== YF && AF.setPlaybackSpeed(YF), AF.pause(), aF(AF), AF.reopenViewer()
      }
    }
  },
  6568: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Howl: () => sF.Howl,
      Howler: () => sF.Howler,
      howlerOutput: () => bF,
      musicOutput: () => tF,
      readyAudioContext: () => RF,
      whenAudioOutput: () => BF
    });
    var KF, sF = IF(6575),
      AF = IF(5212),
      uF = IF(6008);
    const iF = sF.Howler,
      bF = iF;

    function oF() {
      var FF, cF;
      if (iF.ctx || !iF.usingWebAudio || "undefined" === typeof AudioContext || !(0, uF.g)()) return;
      const IF = navigator.audioSession;
      let KF;
      "auto" === (null === IF || void 0 === IF ? void 0 : IF.type) && (IF.type = "ambient");
      try {
        KF = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sF = KF.createGain();
      sF.gain.setValueAtTime(iF._muted ? 0 : null !== (FF = iF._volume) && void 0 !== FF ? FF : 1, KF.currentTime), sF.connect(KF.destination), iF.ctx = KF, iF.masterGain = sF, null === (cF = iF._setup) || void 0 === cF || cF.call(iF)
    }
    iF._mobileUnloaded = !0;
    const rF = iF.volume.bind(sF.Howler);
    iF.volume = function() {
      return oF(), rF(...arguments)
    };
    const GF = iF.mute.bind(sF.Howler);
    iF.mute = FF => (oF(), GF(FF));
    const kF = sF.Howl.prototype,
      QF = kF.init;
    kF.init = function(FF) {
      return oF(), QF.call(this, FF)
    };
    let YF = [];
    const zF = iF._setup;

    function BF(FF) {
      iF.ctx && iF.masterGain ? FF() : YF.push(FF)
    }

    function JF() {
      for (; iF._html5AudioPool.length < iF.html5PoolSize;) {
        const FF = new Audio;
        FF._unlocked = !0, iF._releaseHtml5Audio(FF)
      }
      for (const cF of iF._howls)
        if (!cF._webAudio)
          for (const IF of cF._getSoundIds()) {
            var FF;
            const KF = null === (FF = cF._soundById(IF)) || void 0 === FF ? void 0 : FF._node;
            KF && !KF._unlocked && (KF._unlocked = !0, KF.load())
          }
    }
    iF._setup = function() {
      if (null === zF || void 0 === zF || zF.call(this), iF.ctx && iF.masterGain && YF.length > 0) {
        const cF = YF;
        YF = [];
        for (const IF of cF) try {
          IF()
        } catch (FF) {
          console.error("Audio output waiter failed", FF)
        }
      }
    }, (0, uF.g)() && (iF._unlockAudio = () => {
      const FF = iF.ctx;
      if (iF._audioUnlocked || !FF) return;
      iF.autoUnlock = !1;
      const cF = FF.createBuffer(1, 1, 22050);
      iF._scratchBuffer = cF;
      const IF = new AbortController;
      let KF = "afterPaint";
      const sF = () => {
          var KF;
          if (iF._audioUnlocked) return;
          null === (KF = iF._autoResume) || void 0 === KF || KF.call(iF);
          const sF = FF.createBufferSource();
          sF.buffer = cF, sF.connect(FF.destination), sF.start(0), FF.resume().catch((() => {})), sF.onended = () => {
            sF.disconnect(0), iF._audioUnlocked = !0, IF.abort();
            for (const FF of iF._howls) FF._emit("unlock")
          }
        },
        bF = () => {
          JF(), sF()
        },
        oF = cF => {
          if (JF(), "inTap" === KF) {
            if ("running" === FF.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sF()
          } else "afterPaint" === KF && (KF = "queued", (0, AF.d)(cF.timeStamp, (() => {
            KF = "inTap", sF()
          })))
        };
      for (const AF of ["touchstart", "touchend"]) document.addEventListener(AF, bF, {
        capture: !0,
        signal: IF.signal
      });
      for (const AF of uF.c) document.addEventListener(AF, oF, {
        capture: !0,
        signal: IF.signal
      })
    });
    let SF = 0;
    const VF = null === (KF = iF._autoSuspend) || void 0 === KF ? void 0 : KF.bind(sF.Howler);

    function tF() {
      RF();
      const {
        ctx: FF,
        masterGain: cF
      } = iF;
      return FF && cF ? {
        ctx: FF,
        destination: cF,
        holdAwake: FF => {
          var cF, IF;
          (SF += FF ? 1 : -1, FF) ? null === (cF = iF._autoResume) || void 0 === cF || cF.call(iF): null === (IF = iF._autoSuspend) || void 0 === IF || IF.call(iF)
        },
        sleep: () => {
          var cF;
          if (SF > 0 || "suspending" === iF.state || "running" !== FF.state) return;
          iF._suspendTimer && (clearTimeout(iF._suspendTimer), iF._suspendTimer = null), null === (cF = iF._autoSuspend) || void 0 === cF || cF.call(iF);
          const IF = iF._suspendTimer;
          if (null === IF || void 0 === IF) return;
          clearTimeout(IF), iF._suspendTimer = null, iF.state = "suspending";
          const KF = () => {
            var FF, cF;
            (iF.state = "suspended", iF._resumeAfterSuspend) && (delete iF._resumeAfterSuspend, null === (FF = iF._autoResume) || void 0 === FF || FF.call(iF), null === (cF = iF._autoSuspend) || void 0 === cF || cF.call(iF))
          };
          FF.suspend().then(KF, KF)
        },
        wake: () => {
          var cF;
          "running" !== FF.state && (null === (cF = iF._autoResume) || void 0 === cF || cF.call(iF), FF.resume().catch((() => {})))
        }
      } : null
    }

    function RF() {
      var FF;
      (iF.volume(), iF.ctx && iF.autoUnlock) && (null === (FF = iF._unlockAudio) || void 0 === FF || FF.call(iF))
    }
    VF && (iF._autoSuspend = () => SF > 0 ? sF.Howler : VF())
  },
  53834: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => sF
    });
    const KF = ["recording", "freecam", "keyframe"];

    function sF() {
      const FF = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(FF[1]) << 32n | BigInt(FF[0])
    }
  },
  67005: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      HOLD_TIMEOUT_MS: () => oF,
      ReplayViewer: () => GF
    });
    var KF = IF(10967),
      sF = IF(39971),
      AF = IF(39956),
      uF = IF(39983),
      iF = IF(6506),
      bF = IF(53834);
    const oF = 1e4,
      rF = new Set(["xY"]);
    class GF {
      constructor(FF) {
        var cF;
        this.deps = FF, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (cF = FF.now) && void 0 !== cF ? cF : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== iF.ad.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get nu() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? KF.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(FF, cF) {
        var IF, AF, uF, bF;
        const {
          client: oF
        } = this.deps;
        if (!this.playback) {
          if (!oF.setPlayback(!0)) throw new Error(KF.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const rF = this.epoch;
        let GF;
        try {
          GF = await oF.open(FF, (() => (0, sF.e)(FF, cF)))
        } finally {
          this.loadingOpens--
        }
        if (rF !== this.epoch && "reloading" !== GF) throw new Error(KF.b.coreStopped.text);
        if ("opening" !== GF) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const FF = function(FF) {
            switch (FF) {
              case "reloading":
                return null;
              case "stopped":
              case iF.Oc.ModuleTrap:
                return KF.b.coreStopped;
              case iF.Oc.ModuleLoad:
                return KF.b.viewerLoadFailed;
              case iF.Oc.TooLarge:
                return KF.b.cantOpen
            }
          }(GF);
          if (null === FF) return;
          throw new Error(FF.text)
        }
        return this.rejectSave(new Error(KF.b.saveClosed.text)), this.fileName = null !== (IF = null !== (AF = cF.fileName) && void 0 !== AF ? AF : null === (uF = cF.fileHandle) || void 0 === uF ? void 0 : uF.name) && void 0 !== IF ? IF : null, this.fileHandle = null !== (bF = cF.fileHandle) && void 0 !== bF ? bF : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((FF, cF) => {
          this.pendingOpen = {
            resolve: FF,
            reject: cF
          }
        }))
      }
      play() {
        this.holds.has("xY") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("xY")
      }
      seek(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = this.lastView;
        null !== IF && (cF || FF < IF.mG) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(FF, cF)
      }
      setSpeed(FF) {
        this.deps.client.setSpeed(FF)
      }
      setCameraMode(FF) {
        this.deps.client.setCameraMode(FF)
      }
      cycleCameraMode() {
        const FF = this.lastView;
        null !== FF && FF.state !== iF.ad.None && this.setCameraMode(bF.d[(bF.d.indexOf(FF.cameraMode) + 1) % bF.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(FF) {
        this.edited(this.deps.client.setKeyframe(FF))
      }
      moveKeyframe(FF, cF) {
        this.edited(this.deps.client.moveKeyframe(FF, cF))
      }
      deleteKeyframes(FF, cF) {
        this.edited(this.deps.client.deleteKeyframes(FF, cF))
      }
      setMark(FF) {
        this.edited(this.deps.client.setMark(FF))
      }
      crop(FF, cF) {
        return !(cF <= FF) && (null !== this.pendingSave ? (this.deps.notify(KF.b.saveBusy), !1) : !!this.deps.client.crop(FF, cF) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(KF.b.saveBusy.text)) : new Promise(((FF, cF) => {
          const IF = {
            resolve: FF,
            reject: cF
          };
          this.pendingSave = IF, this.editsAtSave = this.edits, this.deps.client.save((0, bF.e)()).then((FF => {
            this.pendingSave === IF && this.saveStarted(FF)
          }), (FF => {
            this.pendingSave === IF && this.rejectSave(FF instanceof Error ? FF : new Error(String(FF)))
          }))
        }))
      }
      saveStarted(FF) {
        switch (FF) {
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
      markSaved(FF, cF) {
        var IF, KF;
        this.fileHandle = FF, this.fileName = null !== (IF = null !== (KF = null === FF || void 0 === FF ? void 0 : FF.name) && void 0 !== KF ? KF : cF) && void 0 !== IF ? IF : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(KF.b.coreStopped.text)), this.rejectSave(new Error(KF.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var FF, cF, IF;
        const KF = this.deps.client.view(),
          sF = KF !== this.lastView;
        this.lastView = KF, this.opening && null !== KF && KF.state !== iF.ad.None && KF.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, uF.i)()), this.cropAsked ? (this.cropAsked = !1, null !== KF && KF.state === iF.ad.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== KF && KF.state !== iF.ad.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const AF = 0 === this.settleFrames && 0 === (null !== (FF = null === (cF = (IF = this.deps).meshPending) || void 0 === cF ? void 0 : cF.call(IF)) && void 0 !== FF ? FF : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && AF && this.release("opening"), this.holds.has("seek") && AF && this.release("seek"), this.holds.has("crop") && !this.cropRunning && AF && this.release("crop");
        const bF = this.now();
        for (const [uF, iF] of this.holds) !rF.has(uF) && bF - iF >= oF && this.release(uF);
        this.saveRefused && !this.cropping && this.saveFailed(!1), sF && this.deps.onChange()
      }
      cropped() {
        (0, uF.i)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(FF) {
        switch (FF.reason) {
          case iF.Oc.TooLarge:
            break;
          case iF.Oc.Open:
          case iF.Oc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const cF = (0, AF.e)(FF.version) ? KF.b.replayTooOld : KF.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(cF), this.settleOpen(new Error(cF.text));
            break
          }
          case iF.Oc.Crop:
            if (FF.code === iF.Kc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(KF.b.cropFailed);
            break;
          case iF.Oc.ModuleTrap:
          case iF.Oc.ModuleLoad:
          case iF.Oc.Port:
            this.moduleEnded(FF.reason === iF.Oc.ModuleTrap ? KF.b.coreStopped : KF.b.cantOpen);
            break;
          case iF.Oc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${FF.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(FF) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(FF), this.settleOpen(new Error(FF.text))
      }
      saveDone(FF) {
        const cF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === cF || void 0 === cF || cF.resolve(FF)
      }
      saveFailed(FF) {
        this.rejectSave(new Error(FF ? KF.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(FF) {
        FF && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(KF.b.cropBusy.text)) : this.deps.notify(KF.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(FF) {
        const cF = this.pendingOpen;
        this.pendingOpen = null, null === FF ? null === cF || void 0 === cF || cF.resolve() : null === cF || void 0 === cF || cF.reject(FF)
      }
      rejectSave(FF) {
        const cF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === cF || void 0 === cF || cF.reject(FF)
      }
      hold(FF) {
        const cF = 0 === this.holds.size;
        this.holds.set(FF, this.now()), cF && this.deps.setHoldDraws(!0)
      }
      release(FF) {
        this.holds.delete(FF) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  67001: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      MESH_TAIL_MS: () => oF,
      PLAY_START_TIMEOUT_MS: () => iF,
      startWasmReplayVideoExport: () => GF
    });
    var KF = IF(42285),
      sF = IF(67005),
      AF = IF(6506),
      uF = IF(3742);
    const iF = sF.HOLD_TIMEOUT_MS + 5e3,
      bF = 50,
      oF = 200;

    function rF(FF) {
      var cF;
      return (null === (cF = FF.view) || void 0 === cF ? void 0 : cF.state) === AF.ad.Cropping || FF.nu.includes("crop")
    }

    function GF(FF) {
      return (0, KF.d)((() => function(FF) {
        var cF, IF, KF, sF, GF, kF;
        const QF = FF.viewer(),
          YF = null !== (cF = null === QF || void 0 === QF ? void 0 : QF.view) && void 0 !== cF ? cF : null,
          zF = FF.canvas();
        if (!QF || !YF || YF.state === AF.ad.None || 0 === YF.totalTicks || !zF || rF(QF)) return null;
        const BF = null !== (IF = FF.now) && void 0 !== IF ? IF : () => performance.now(),
          JF = QF.id,
          SF = () => {
            const cF = FF.viewer();
            return cF === QF && cF.id === JF && cF.isOpen ? cF : null
          },
          VF = Math.min(null !== (KF = null === (sF = YF.mark) || void 0 === sF ? void 0 : sF.outTick) && void 0 !== KF ? KF : 1 / 0, YF.totalTicks - 1);
        let tF = null,
          RF = !1;
        const pF = () => {
          var FF, cF;
          return (null === (FF = SF()) || void 0 === FF || null === (cF = FF.view) || void 0 === cF ? void 0 : cF.state) === AF.ad.Playing
        };
        return {
          KJ: AF.sd,
          playbackMarkInTick: null !== (GF = null === (kF = YF.mark) || void 0 === kF ? void 0 : kF.inTick) && void 0 !== GF ? GF : null,
          startFailure: () => {
            const FF = SF();
            return null === FF ? "Another replay opened. Export it again from there." : rF(FF) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var FF, cF;
            return null !== (FF = null === (cF = SF()) || void 0 === cF ? void 0 : cF.fileName) && void 0 !== FF ? FF : null
          },
          playbackSpeed: () => {
            var FF, cF, IF;
            return null !== (FF = null === (cF = SF()) || void 0 === cF || null === (IF = cF.view) || void 0 === IF ? void 0 : IF.speed) && void 0 !== FF ? FF : 1
          },
          setPlaybackSpeed: FF => {
            var cF;
            null === (cF = SF()) || void 0 === cF || cF.setSpeed(FF)
          },
          play: () => {
            var FF;
            RF = !1, tF = BF(), null === (FF = SF()) || void 0 === FF || FF.play()
          },
          pause: () => {
            var FF;
            null === (FF = SF()) || void 0 === FF || FF.pause()
          },
          seekToTick: FF => {
            var cF;
            null === (cF = SF()) || void 0 === cF || cF.seek(FF, !0)
          },
          seekSettled: () => new Promise((FF => {
            const cF = setInterval((() => {
              const IF = SF();
              null === IF ? (clearInterval(cF), FF()) : IF.nu.includes("seek") || (clearInterval(cF), setTimeout(FF, oF))
            }), bF)
          })),
          isPlaying: () => {
            var FF, cF, IF;
            return null !== tF && null !== SF() && (!!pF() || !RF && (null !== (FF = null === (cF = SF()) || void 0 === cF || null === (IF = cF.view) || void 0 === IF ? void 0 : IF.mG) && void 0 !== FF ? FF : 0) < VF && BF() - tF < iF)
          },
          watchPlayback: cF => {
            const IF = FF.watchViewer((() => {
                RF ||= null !== tF && pF(), cF()
              })),
              KF = setTimeout(cF, iF + 1);
            return () => {
              clearTimeout(KF), IF()
            }
          },
          playbackFailure: () => {
            var FF, cF;
            const IF = SF();
            return null === IF ? "The replay closed before the video finished." : (null !== (FF = null === (cF = IF.view) || void 0 === cF ? void 0 : cF.mG) && void 0 !== FF ? FF : 0) >= VF ? null : RF ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => zF,
          closeViewer: () => {
            FF.requestViewer("close")
          },
          reopenViewer: () => {
            FF.requestViewer("open")
          },
          holdInput: uF.g
        }
      }(FF)))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);