export const id = 83;
export const ids = [77, 83, 116];
export const modules = {
  39288: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      f: () => WF,
      j: () => KF,
      k: () => zF,
      m: () => tF
    });
    var HF = pF(84),
      oF = pF(2021);
    const vF = ".bloxdreplay",
      WF = "application/octet-stream";

    function tF() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${vF}`
    }

    function KF() {
      return !(0, HF.isMobileApp)()
    }

    function zF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tF();
      return (0, oF.d)(new Blob([FF], {
        type: WF
      }), jF), jF
    }
  },
  39318: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => qF,
      f: () => gF
    });
    var HF = pF(654),
      oF = pF(29),
      vF = pF(10486);
    const WF = "replayFileKeptForReload",
      tF = "replayFileKeptForReloadAt",
      KF = "replayFileKeptForReloadTab",
      zF = 3e5,
      CF = 5e3;
    async function qF(FF, jF) {
      const pF = Date.now(),
        vF = {
          at: pF,
          bytes: FF,
          source: jF
        },
        zF = await Promise.race([(async () => await oF.f.setItem(tF, pF) && oF.f.setItem(WF, vF))(), (0, HF.Z)(CF).then((() => !1))]);
      zF || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const qF = {
        at: pF,
        Wq: zF
      };
      oF.l.setItem(KF, qF)
    }
    async function gF() {
      var FF;
      const jF = oF.l.getItem(KF);
      null !== jF && oF.l.removeItem(KF);
      const pF = Date.now(),
        HF = await oF.f.getItem(tF),
        CF = null !== jF && pF - jF.at <= zF,
        qF = null !== jF && HF === jF.at;
      let gF = null;
      if (null !== HF && (qF || ("number" !== typeof HF || pF - HF > zF)) && (gF = CF && qF && jF.Wq ? await oF.f.getItem(WF) : null, await Promise.all([oF.f.removeItem(tF), oF.f.removeItem(WF)])), !CF) return null;
      if ((null === (FF = gF) || void 0 === FF ? void 0 : FF.at) !== jF.at) throw new Error(vF.c.replayNotKept.text);
      return {
        bytes: gF.bytes,
        source: gF.source
      }
    }
  },
  39302: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF,
      f: () => vF,
      j: () => oF
    });
    const HF = [9];

    function oF(FF) {
      return HF.includes(FF)
    }

    function vF(FF) {
      return null !== FF && FF >= 3 && FF < HF[0]
    }
  },
  10486: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      g: () => zF,
      k: () => CF,
      o: () => KF
    });
    var HF = pF(23);
    const oF = 1500,
      vF = 1e3,
      WF = {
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
      tF = new Set(Object.values(WF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function KF(FF) {
      return FF instanceof Error && tF.has(FF.message) ? FF.message : void 0
    }

    function zF(FF) {
      HF.l.Hq("hideBottomMessage", FF.text)
    }

    function CF(FF) {
      var jF;
      const pF = null !== (jF = FF.timeoutMs) && void 0 !== jF ? jF : "Error" === FF.type ? oF : vF;
      HF.l.Hq("showBottomMessage", {
        message: FF.text,
        timeoutLength: pF,
        type: FF.type
      })
    }
  },
  39326: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      g: () => oF
    });
    const HF = "data-replay-ui-active",
      oF = [{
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
  39334: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF,
      e: () => qF,
      i: () => CF
    });
    var HF = pF(20),
      oF = pF(23),
      vF = pF(39326);

    function WF() {
      const FF = {};
      for (const {
          group: jF
        }
        of vF.g) FF[jF] = !0;
      return FF
    }
    let tF = WF();

    function KF() {
      oF.l.Hq("replayViewer|uiVisibilityChanged")
    }

    function zF() {
      return tF
    }

    function CF(FF, jF) {
      tF[FF] !== jF && (tF = {
        ...tF,
        [FF]: jF
      }, "nametag" === FF && HF.e.set({
        areNametagsHidden: !jF
      }), KF())
    }

    function qF() {
      tF = WF(), HF.e.set({
        areNametagsHidden: !1
      }), KF()
    }
  },
  41655: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => LF
    });
    var HF = pF(2021),
      oF = pF(1571),
      vF = pF(51),
      WF = pF(1233),
      tF = pF.n(WF),
      KF = pF(1665),
      zF = pF(84);
    const CF = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      qF = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function gF(FF) {
      return "webm" === FF ? CF : qF
    }

    function iF(FF) {
      for (const jF of FF)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(jF)) return jF;
      return null
    }

    function lF(FF) {
      return null !== iF(gF(FF))
    }
    var sF = pF(1429);
    const ZF = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function yF() {
      return lF("webm") ? "webm" : lF("mp4") ? "mp4" : "webm"
    }

    function JF(FF) {
      let {
        cards: jF
      } = FF;
      return (0, sF.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: jF.map((FF => (0, sF.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, sF.jsx)("div", {
            className: tF()("ReplayVideoExportOptionCard", {
              Selected: FF.selected,
              Disabled: FF.disabled
            }),
            onClick: () => {
              FF.disabled || FF.onSelect()
            },
            children: (0, sF.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, sF.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: FF.label
              }), (0, sF.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: FF.description
              })]
            })
          }), FF.disabled && FF.disabledReason && (0, sF.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: FF.disabledReason
          })]
        }, FF.id)))
      })
    }
    const RF = (0, vF.memo)((function(FF) {
      let {
        hasPlaybackMark: jF,
        canIncludeUi: pF,
        includeUiDisabledReason: HF,
        selectionRef: oF,
        closePopup: WF
      } = FF;
      const tF = lF("webm") || lF("mp4"),
        [CF, qF] = (0, vF.useState)(yF),
        [gF, iF] = (0, vF.useState)(pF),
        RF = tF && lF(CF);
      if (!tF) {
        const FF = (0, zF.isMobile)() ? "screen recording" : "OBS";
        return (0, sF.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, sF.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, sF.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${FF}.`
          }), (0, sF.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, sF.jsx)(KF.H, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                oF.options = null, WF()
              },
              children: "Close"
            })
          })]
        })
      }
      const DF = jF ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        hF = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !gF,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            iF(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: gF,
          disabled: !pF,
          disabledReason: HF,
          onSelect: () => {
            iF(!0)
          }
        }],
        bF = ZF.map((FF => {
          const jF = lF(FF.id);
          return {
            id: FF.id,
            label: FF.label,
            description: FF.description,
            selected: CF === FF.id,
            disabled: !jF,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              qF(FF.id)
            }
          }
        }));
      return (0, sF.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, sF.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, sF.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: DF
        }), (0, sF.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, sF.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, sF.jsx)(JF, {
            cards: hF
          })]
        }), (0, sF.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, sF.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, sF.jsx)(JF, {
            cards: bF
          })]
        }), (0, sF.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, sF.jsx)(KF.l, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !RF,
            onClick: () => {
              oF.options = {
                format: CF,
                includeUi: pF && gF
              }, WF()
            },
            children: "Export"
          }), (0, sF.jsx)(KF.H, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              oF.options = null, WF()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var DF = pF(39288),
      hF = pF(10486),
      bF = pF(6131),
      OF = pF(39326),
      YF = pF(39334);
    let XF = null;

    function QF() {
      return function() {
        const FF = (0, YF.b)();
        for (const {
            group: jF,
            dataAttr: pF
          }
          of OF.g)
          if (pF && FF[jF]) return !0;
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
    async function mF(FF, jF, pF) {
      return FF ? async function() {
        const FF = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const jF of FF.getAudioTracks()) jF.stop(), FF.removeTrack(jF);
        return FF
      }(): jF().captureStream(Math.max(1, Math.round(pF)))
    }
    var IF = pF(41483);
    let MF = !1;

    function TF(FF) {
      FF.holdInput(!1), (0, IF.f)(!1)
    }
    async function LF(FF) {
      var jF, pF;
      if ((0, IF.b)() || MF) return;
      const vF = FF();
      if (!vF) return;
      if (!(0, DF.j)()) return void oF.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: hF.c.appCantSave.text
      });
      MF = !0;
      let WF = null;
      const tF = vF.playbackMarkInTick,
        {
          canIncludeUi: KF,
          includeUiDisabledReason: zF
        } = QF();
      try {
        WF = await async function(FF) {
          let {
            hasPlaybackMark: jF,
            canIncludeUi: pF,
            includeUiDisabledReason: HF
          } = FF;
          const vF = {
              options: null
            },
            WF = oF.NotificationProvider.showCustomPopup({
              body: FF => (0, sF.jsx)(RF, {
                hasPlaybackMark: jF,
                canIncludeUi: pF,
                includeUiDisabledReason: HF,
                selectionRef: vF,
                closePopup: FF
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await WF.getResult() ? null : vF.options
        }({
          hasPlaybackMark: null !== tF,
          canIncludeUi: KF,
          includeUiDisabledReason: zF
        })
      } finally {
        MF = !1
      }
      if (!WF) return;
      const CF = null !== (jF = null === (pF = vF.startFailure) || void 0 === pF ? void 0 : pF.call(vF)) && void 0 !== jF ? jF : null;
      if (null !== CF) return void oF.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: CF
      });
      if (! function(FF) {
          return !(0, IF.b)() && ((0, IF.f)(!0), FF.holdInput(!0), !0)
        }(vF)) return;
      let qF = null;
      try {
        qF = await mF(WF.includeUi, (() => vF.canvas()), vF.NZ)
      } catch (xF) {
        return console.error("Failed to create video stream for export", xF), TF(vF), void oF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: xF instanceof Error ? xF.message : "Could not start capture."
        })
      }
      let lF = null;
      const ZF = [];
      let yF = null,
        JF = null;
      try {
        var OF, YF, LF;
        lF = vF.playbackSpeed(), vF.closeViewer(), vF.setPlaybackSpeed(1), vF.pause(), vF.seekToTick(null !== tF && void 0 !== tF ? tF : 0);
        const FF = await async function() {
          const FF = bF.Howler.masterGain;
          if (!bF.Howler.ctx || !FF) return null;
          await bF.Howler.ctx.resume();
          const jF = bF.Howler.ctx.createMediaStreamDestination();
          FF.connect(jF), XF = jF;
          const [pF] = jF.stream.getAudioTracks();
          return null !== pF && void 0 !== pF ? pF : null
        }();
        JF = new MediaStream;
        for (const HF of qF.getVideoTracks()) JF.addTrack(HF);
        FF && JF.addTrack(FF);
        const jF = function(FF) {
          const jF = iF(gF(FF));
          if (!jF) throw new Error(`No MediaRecorder mime type available for ${FF}`);
          return jF
        }(WF.format);
        yF = new MediaRecorder(JF, {
          mimeType: jF,
          videoBitsPerSecond: 8e6
        }), yF.ondataavailable = FF => {
          FF.data.size > 0 && ZF.push(FF.data)
        };
        const pF = new Promise((FF => {
          yF.onstop = () => {
            FF()
          }
        }));
        await (null === (OF = vF.seekSettled) || void 0 === OF ? void 0 : OF.call(vF));
        const [KF] = qF.getVideoTracks();
        yF.start(250), vF.play();
        const zF = await
        function(FF, jF, pF) {
          return new Promise((HF => {
            let oF = !1;
            const vF = FF => {
                oF || (oF = !0, tF(), jF.removeEventListener("ended", WF), HF(FF))
              },
              WF = () => {
                vF("captureLost")
              },
              tF = FF.watchPlayback((() => {
                FF.isPlaying() || vF("completed")
              }));
            jF.addEventListener("ended", WF), pF.onerror = () => {
              vF("recorderError")
            }, "ended" !== jF.readyState ? FF.isPlaying() || vF("completed") : vF("captureLost")
          }))
        }(vF, KF, yF);
        if (vF.pause(), "inactive" !== yF.state && yF.stop(), await pF, "captureLost" === zF) return void oF.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === zF) return void oF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const CF = null !== (YF = null === (LF = vF.playbackFailure) || void 0 === LF ? void 0 : LF.call(vF)) && void 0 !== YF ? YF : null;
        if (null !== CF) return void oF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${CF} Nothing was saved.`
        });
        const sF = new Blob(ZF, {
          type: jF
        });
        sF.size > 0 ? (0, HF.d)(sF, function(FF, jF) {
          const pF = function(FF) {
            return "mp4" === FF ? "mp4" : "webm"
          }(jF);
          if (FF) return `${FF.replace(/\.bloxdreplay$/i,"")}.${pF}`;
          return `bloxd-replay-${Date.now()}.${pF}`
        }(vF.fileName(), WF.format)) : oF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (xF) {
        console.error("Replay video export failed", xF), oF.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: xF instanceof Error ? xF.message : "Something went wrong while exporting."
        })
      } finally {
        if (yF && "inactive" !== yF.state) try {
          yF.stop()
        } catch (xF) {
          console.error("Failed to stop MediaRecorder", xF)
        }! function() {
          const FF = bF.Howler.masterGain;
          if (XF && FF) {
            try {
              FF.disconnect(XF)
            } catch (xF) {
              console.error("Failed to disconnect Howler export tee", xF)
            }
            XF = null
          } else XF = null
        }();
        for (const FF of qF.getTracks()) FF.stop();
        if (JF)
          for (const FF of JF.getTracks()) FF.stop();
        null !== lF && vF.setPlaybackSpeed(lF), vF.pause(), TF(vF), vF.reopenViewer()
      }
    }
  },
  6131: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Howl: () => oF.Howl,
      Howler: () => oF.Howler,
      musicOutput: () => RF,
      readyAudioContext: () => DF,
      whenAudioOutput: () => sF
    });
    var HF, oF = pF(6140),
      vF = pF(5023),
      WF = pF(5835);
    const tF = oF.Howler;

    function KF() {
      var FF, jF;
      if (tF.ctx || !tF.usingWebAudio || "undefined" === typeof AudioContext || !(0, WF.f)()) return;
      const pF = navigator.audioSession;
      let HF;
      "auto" === (null === pF || void 0 === pF ? void 0 : pF.type) && (pF.type = "ambient");
      try {
        HF = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const oF = HF.createGain();
      oF.gain.setValueAtTime(tF._muted ? 0 : null !== (FF = tF._volume) && void 0 !== FF ? FF : 1, HF.currentTime), oF.connect(HF.destination), tF.ctx = HF, tF.masterGain = oF, null === (jF = tF._setup) || void 0 === jF || jF.call(tF)
    }
    tF._mobileUnloaded = !0;
    const zF = tF.volume.bind(oF.Howler);
    tF.volume = function() {
      return KF(), zF(...arguments)
    };
    const CF = tF.mute.bind(oF.Howler);
    tF.mute = FF => (KF(), CF(FF));
    const qF = oF.Howl.prototype,
      gF = qF.init;
    qF.init = function(FF) {
      return KF(), gF.call(this, FF)
    };
    let iF = [];
    const lF = tF._setup;

    function sF(FF) {
      tF.ctx && tF.masterGain ? FF() : iF.push(FF)
    }

    function ZF() {
      for (; tF._html5AudioPool.length < tF.html5PoolSize;) {
        const FF = new Audio;
        FF._unlocked = !0, tF._releaseHtml5Audio(FF)
      }
      for (const jF of tF._howls)
        if (!jF._webAudio)
          for (const pF of jF._getSoundIds()) {
            var FF;
            const HF = null === (FF = jF._soundById(pF)) || void 0 === FF ? void 0 : FF._node;
            HF && !HF._unlocked && (HF._unlocked = !0, HF.load())
          }
    }
    tF._setup = function() {
      if (null === lF || void 0 === lF || lF.call(this), tF.ctx && tF.masterGain && iF.length > 0) {
        const jF = iF;
        iF = [];
        for (const pF of jF) try {
          pF()
        } catch (FF) {
          console.error("Audio output waiter failed", FF)
        }
      }
    }, (0, WF.f)() && (tF._unlockAudio = () => {
      const FF = tF.ctx;
      if (tF._audioUnlocked || !FF) return;
      tF.autoUnlock = !1;
      const jF = FF.createBuffer(1, 1, 22050);
      tF._scratchBuffer = jF;
      const pF = new AbortController;
      let HF = "afterPaint";
      const oF = () => {
          var HF;
          if (tF._audioUnlocked) return;
          null === (HF = tF._autoResume) || void 0 === HF || HF.call(tF);
          const oF = FF.createBufferSource();
          oF.buffer = jF, oF.connect(FF.destination), oF.start(0), FF.resume().catch((() => {})), oF.onended = () => {
            oF.disconnect(0), tF._audioUnlocked = !0, pF.abort();
            for (const FF of tF._howls) FF._emit("unlock")
          }
        },
        KF = () => {
          ZF(), oF()
        },
        zF = jF => {
          if (ZF(), "inTap" === HF) {
            if ("running" === FF.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), oF()
          } else "afterPaint" === HF && (HF = "queued", (0, vF.b)(jF.timeStamp, (() => {
            HF = "inTap", oF()
          })))
        };
      for (const vF of ["touchstart", "touchend"]) document.addEventListener(vF, KF, {
        capture: !0,
        signal: pF.signal
      });
      for (const vF of WF.c) document.addEventListener(vF, zF, {
        capture: !0,
        signal: pF.signal
      })
    });
    let yF = 0;
    const JF = null === (HF = tF._autoSuspend) || void 0 === HF ? void 0 : HF.bind(oF.Howler);

    function RF() {
      DF();
      const {
        ctx: FF,
        masterGain: jF
      } = tF;
      return FF && jF ? {
        ctx: FF,
        destination: jF,
        holdAwake: FF => {
          var jF, pF;
          (yF += FF ? 1 : -1, FF) ? null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF): null === (pF = tF._autoSuspend) || void 0 === pF || pF.call(tF)
        },
        wake: () => {
          var jF;
          "running" !== FF.state && (null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF), FF.resume().catch((() => {})))
        }
      } : null
    }

    function DF() {
      var FF;
      (tF.volume(), tF.ctx && tF.autoUnlock) && (null === (FF = tF._unlockAudio) || void 0 === FF || FF.call(tF))
    }
    JF && (tF._autoSuspend = () => yF > 0 ? oF.Howler : JF())
  },
  53015: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      f: () => oF
    });
    const HF = ["recording", "freecam", "keyframe"];

    function oF() {
      const FF = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(FF[1]) << 32n | BigInt(FF[0])
    }
  },
  65672: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      HOLD_TIMEOUT_MS: () => zF,
      ReplayViewer: () => qF
    });
    var HF = pF(10486),
      oF = pF(39318),
      vF = pF(39302),
      WF = pF(39334),
      tF = pF(6064),
      KF = pF(53015);
    const zF = 1e4,
      CF = new Set(["Yl"]);
    class qF {
      constructor(FF) {
        var jF;
        this.deps = FF, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (jF = FF.now) && void 0 !== jF ? jF : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== tF.qd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get dz() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? HF.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(FF, jF) {
        var pF, vF, WF, KF;
        const {
          client: zF
        } = this.deps;
        if (!this.playback) {
          if (!zF.setPlayback(!0)) throw new Error(HF.c.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const CF = this.epoch;
        let qF;
        try {
          qF = await zF.open(FF, (() => (0, oF.c)(FF, jF)))
        } finally {
          this.loadingOpens--
        }
        if (CF !== this.epoch && "reloading" !== qF) throw new Error(HF.c.coreStopped.text);
        if ("opening" !== qF) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const FF = function(FF) {
            switch (FF) {
              case "reloading":
                return null;
              case "stopped":
              case tF.ed.ModuleTrap:
                return HF.c.coreStopped;
              case tF.ed.ModuleLoad:
                return HF.c.viewerLoadFailed;
              case tF.ed.TooLarge:
                return HF.c.cantOpen
            }
          }(qF);
          if (null === FF) return;
          throw new Error(FF.text)
        }
        return this.rejectSave(new Error(HF.c.saveClosed.text)), this.fileName = null !== (pF = null !== (vF = jF.fileName) && void 0 !== vF ? vF : null === (WF = jF.fileHandle) || void 0 === WF ? void 0 : WF.name) && void 0 !== pF ? pF : null, this.fileHandle = null !== (KF = jF.fileHandle) && void 0 !== KF ? KF : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((FF, jF) => {
          this.pendingOpen = {
            resolve: FF,
            reject: jF
          }
        }))
      }
      play() {
        this.holds.has("Yl") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Yl")
      }
      seek(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = this.lastView;
        null !== pF && (jF || FF < pF.Mq) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(FF, jF)
      }
      setSpeed(FF) {
        this.deps.client.setSpeed(FF)
      }
      setCameraMode(FF) {
        this.deps.client.setCameraMode(FF)
      }
      cycleCameraMode() {
        const FF = this.lastView;
        null !== FF && FF.state !== tF.qd.None && this.setCameraMode(KF.b[(KF.b.indexOf(FF.cameraMode) + 1) % KF.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(FF) {
        this.edited(this.deps.client.setKeyframe(FF))
      }
      moveKeyframe(FF, jF) {
        this.edited(this.deps.client.moveKeyframe(FF, jF))
      }
      deleteKeyframes(FF, jF) {
        this.edited(this.deps.client.deleteKeyframes(FF, jF))
      }
      setMark(FF) {
        this.edited(this.deps.client.setMark(FF))
      }
      crop(FF, jF) {
        return !(jF <= FF) && (null !== this.pendingSave ? (this.deps.notify(HF.c.saveBusy), !1) : !!this.deps.client.crop(FF, jF) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(HF.c.saveBusy.text)) : new Promise(((FF, jF) => {
          const pF = {
            resolve: FF,
            reject: jF
          };
          this.pendingSave = pF, this.editsAtSave = this.edits, this.deps.client.save((0, KF.f)()).then((FF => {
            this.pendingSave === pF && this.saveStarted(FF)
          }), (FF => {
            this.pendingSave === pF && this.rejectSave(FF instanceof Error ? FF : new Error(String(FF)))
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
      markSaved(FF, jF) {
        var pF, HF;
        this.fileHandle = FF, this.fileName = null !== (pF = null !== (HF = null === FF || void 0 === FF ? void 0 : FF.name) && void 0 !== HF ? HF : jF) && void 0 !== pF ? pF : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(HF.c.coreStopped.text)), this.rejectSave(new Error(HF.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var FF, jF, pF;
        const HF = this.deps.client.view(),
          oF = HF !== this.lastView;
        this.lastView = HF, this.opening && null !== HF && HF.state !== tF.qd.None && HF.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, WF.e)()), this.cropAsked ? (this.cropAsked = !1, null !== HF && HF.state === tF.qd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== HF && HF.state !== tF.qd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const vF = 0 === this.settleFrames && 0 === (null !== (FF = null === (jF = (pF = this.deps).meshPending) || void 0 === jF ? void 0 : jF.call(pF)) && void 0 !== FF ? FF : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && vF && this.release("opening"), this.holds.has("seek") && vF && this.release("seek"), this.holds.has("crop") && !this.cropRunning && vF && this.release("crop");
        const KF = this.now();
        for (const [WF, tF] of this.holds) !CF.has(WF) && KF - tF >= zF && this.release(WF);
        this.saveRefused && !this.cropping && this.saveFailed(!1), oF && this.deps.onChange()
      }
      cropped() {
        (0, WF.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(FF) {
        switch (FF.reason) {
          case tF.ed.TooLarge:
            break;
          case tF.ed.Open:
          case tF.ed.NothingStaged: {
            this.opening = !1, this.release("opening");
            const jF = (0, vF.f)(FF.version) ? HF.c.replayTooOld : HF.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(jF), this.settleOpen(new Error(jF.text));
            break
          }
          case tF.ed.Crop:
            if (FF.code === tF.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(HF.c.cropFailed);
            break;
          case tF.ed.ModuleTrap:
          case tF.ed.ModuleLoad:
          case tF.ed.Port:
            this.moduleEnded(FF.reason === tF.ed.ModuleTrap ? HF.c.coreStopped : HF.c.cantOpen);
            break;
          case tF.ed.NotLive:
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
        const jF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jF || void 0 === jF || jF.resolve(FF)
      }
      saveFailed(FF) {
        this.rejectSave(new Error(FF ? HF.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(FF) {
        FF && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(HF.c.cropBusy.text)) : this.deps.notify(HF.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(FF) {
        const jF = this.pendingOpen;
        this.pendingOpen = null, null === FF ? null === jF || void 0 === jF || jF.resolve() : null === jF || void 0 === jF || jF.reject(FF)
      }
      rejectSave(FF) {
        const jF = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === jF || void 0 === jF || jF.reject(FF)
      }
      hold(FF) {
        const jF = 0 === this.holds.size;
        this.holds.set(FF, this.now()), jF && this.deps.setHoldDraws(!0)
      }
      release(FF) {
        this.holds.delete(FF) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65664: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      MESH_TAIL_MS: () => zF,
      PLAY_START_TIMEOUT_MS: () => tF,
      startWasmReplayVideoExport: () => qF
    });
    var HF = pF(41655),
      oF = pF(65672),
      vF = pF(6064),
      WF = pF(3526);
    const tF = oF.HOLD_TIMEOUT_MS + 5e3,
      KF = 50,
      zF = 200;

    function CF(FF) {
      var jF;
      return (null === (jF = FF.view) || void 0 === jF ? void 0 : jF.state) === vF.qd.Cropping || FF.dz.includes("crop")
    }

    function qF(FF) {
      return (0, HF.c)((() => function(FF) {
        var jF, pF, HF, oF, qF, gF;
        const iF = FF.viewer(),
          lF = null !== (jF = null === iF || void 0 === iF ? void 0 : iF.view) && void 0 !== jF ? jF : null,
          sF = FF.canvas();
        if (!iF || !lF || lF.state === vF.qd.None || 0 === lF.totalTicks || !sF || CF(iF)) return null;
        const ZF = null !== (pF = FF.now) && void 0 !== pF ? pF : () => performance.now(),
          yF = iF.id,
          JF = () => {
            const jF = FF.viewer();
            return jF === iF && jF.id === yF && jF.isOpen ? jF : null
          },
          RF = Math.min(null !== (HF = null === (oF = lF.mark) || void 0 === oF ? void 0 : oF.outTick) && void 0 !== HF ? HF : 1 / 0, lF.totalTicks - 1);
        let DF = null,
          hF = !1;
        const bF = () => {
          var FF, jF;
          return (null === (FF = JF()) || void 0 === FF || null === (jF = FF.view) || void 0 === jF ? void 0 : jF.state) === vF.qd.Playing
        };
        return {
          NZ: vF.Hd,
          playbackMarkInTick: null !== (qF = null === (gF = lF.mark) || void 0 === gF ? void 0 : gF.inTick) && void 0 !== qF ? qF : null,
          startFailure: () => {
            const FF = JF();
            return null === FF ? "Another replay opened. Export it again from there." : CF(FF) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var FF, jF;
            return null !== (FF = null === (jF = JF()) || void 0 === jF ? void 0 : jF.fileName) && void 0 !== FF ? FF : null
          },
          playbackSpeed: () => {
            var FF, jF, pF;
            return null !== (FF = null === (jF = JF()) || void 0 === jF || null === (pF = jF.view) || void 0 === pF ? void 0 : pF.speed) && void 0 !== FF ? FF : 1
          },
          setPlaybackSpeed: FF => {
            var jF;
            null === (jF = JF()) || void 0 === jF || jF.setSpeed(FF)
          },
          play: () => {
            var FF;
            hF = !1, DF = ZF(), null === (FF = JF()) || void 0 === FF || FF.play()
          },
          pause: () => {
            var FF;
            null === (FF = JF()) || void 0 === FF || FF.pause()
          },
          seekToTick: FF => {
            var jF;
            null === (jF = JF()) || void 0 === jF || jF.seek(FF, !0)
          },
          seekSettled: () => new Promise((FF => {
            const jF = setInterval((() => {
              const pF = JF();
              null === pF ? (clearInterval(jF), FF()) : pF.dz.includes("seek") || (clearInterval(jF), setTimeout(FF, zF))
            }), KF)
          })),
          isPlaying: () => {
            var FF, jF, pF;
            return null !== DF && null !== JF() && (!!bF() || !hF && (null !== (FF = null === (jF = JF()) || void 0 === jF || null === (pF = jF.view) || void 0 === pF ? void 0 : pF.Mq) && void 0 !== FF ? FF : 0) < RF && ZF() - DF < tF)
          },
          watchPlayback: jF => {
            const pF = FF.watchViewer((() => {
                hF ||= null !== DF && bF(), jF()
              })),
              HF = setTimeout(jF, tF + 1);
            return () => {
              clearTimeout(HF), pF()
            }
          },
          playbackFailure: () => {
            var FF, jF;
            const pF = JF();
            return null === pF ? "The replay closed before the video finished." : (null !== (FF = null === (jF = pF.view) || void 0 === jF ? void 0 : jF.Mq) && void 0 !== FF ? FF : 0) >= RF ? null : hF ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => sF,
          closeViewer: () => {
            FF.requestViewer("close")
          },
          reopenViewer: () => {
            FF.requestViewer("open")
          },
          holdInput: WF.d
        }
      }(FF)))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);