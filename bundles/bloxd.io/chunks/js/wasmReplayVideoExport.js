export const id = 79;
export const ids = [73, 79, 110];
export const modules = {
  38475: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ,
      f: () => SJ
    });
    var eJ = cJ(640),
      sJ = cJ(31),
      nJ = cJ(38426);
    const WJ = "replayFileKeptForReload",
      PJ = "replayFileKeptForReloadAt",
      xJ = "replayFileKeptForReloadTab",
      FJ = 3e5,
      iJ = 5e3;
    async function hJ(JJ, ZJ) {
      const cJ = Date.now(),
        nJ = {
          at: cJ,
          bytes: JJ,
          source: ZJ
        },
        FJ = await Promise.race([(async () => await sJ.h.setItem(PJ, cJ) && sJ.h.setItem(WJ, nJ))(), (0, eJ.M)(iJ).then((() => !1))]);
      FJ || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const hJ = {
        at: cJ,
        Ih: FJ
      };
      sJ.m.setItem(xJ, hJ)
    }
    async function SJ() {
      var JJ;
      const ZJ = sJ.m.getItem(xJ);
      null !== ZJ && sJ.m.removeItem(xJ);
      const cJ = Date.now(),
        eJ = await sJ.h.getItem(PJ),
        iJ = null !== ZJ && cJ - ZJ.at <= FJ,
        hJ = null !== ZJ && eJ === ZJ.at;
      let SJ = null;
      if (null !== eJ && (hJ || ("number" !== typeof eJ || cJ - eJ > FJ)) && (SJ = iJ && hJ && ZJ.Ih ? await sJ.h.getItem(WJ) : null, await Promise.all([sJ.h.removeItem(PJ), sJ.h.removeItem(WJ)])), !iJ) return null;
      if ((null === (JJ = SJ) || void 0 === JJ ? void 0 : JJ.at) !== ZJ.at) throw new Error(nJ.b.replayNotKept.text);
      return {
        bytes: SJ.bytes,
        source: SJ.source
      }
    }
  },
  38467: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      g: () => nJ,
      i: () => sJ
    });
    const eJ = [9];

    function sJ(JJ) {
      return eJ.includes(JJ)
    }

    function nJ(JJ) {
      return null !== JJ && JJ >= 3 && JJ < eJ[0]
    }
  },
  38426: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      e: () => FJ,
      f: () => xJ
    });
    var eJ = cJ(18);
    const sJ = 1500,
      nJ = 1e3,
      WJ = {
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
      PJ = new Set(Object.values(WJ).filter((JJ => "Error" === JJ.type)).map((JJ => JJ.text)));

    function xJ(JJ) {
      return JJ instanceof Error && PJ.has(JJ.message) ? JJ.message : void 0
    }

    function FJ(JJ) {
      var ZJ;
      const cJ = null !== (ZJ = JJ.timeoutMs) && void 0 !== ZJ ? ZJ : "Error" === JJ.type ? sJ : nJ;
      eJ.j.ph("showBottomMessage", {
        message: JJ.text,
        timeoutLength: cJ,
        type: JJ.type
      })
    }
  },
  38488: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      f: () => sJ
    });
    const eJ = "data-replay-ui-active",
      sJ = [{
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
  38490: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => FJ,
      f: () => hJ,
      i: () => iJ
    });
    var eJ = cJ(16),
      sJ = cJ(18),
      nJ = cJ(38488);

    function WJ() {
      const JJ = {};
      for (const {
          group: ZJ
        }
        of nJ.f) JJ[ZJ] = !0;
      return JJ
    }
    let PJ = WJ();

    function xJ() {
      sJ.j.ph("replayViewer|uiVisibilityChanged")
    }

    function FJ() {
      return PJ
    }

    function iJ(JJ, ZJ) {
      PJ[JJ] !== ZJ && (PJ = {
        ...PJ,
        [JJ]: ZJ
      }, "nametag" === JJ && eJ.d.set({
        areNametagsHidden: !ZJ
      }), xJ())
    }

    function hJ() {
      PJ = WJ(), eJ.d.set({
        areNametagsHidden: !1
      }), xJ()
    }
  },
  40886: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => zJ
    });
    var eJ = cJ(1892),
      sJ = cJ(1427),
      nJ = cJ(45),
      WJ = cJ(1116),
      PJ = cJ.n(WJ),
      xJ = cJ(1536),
      FJ = cJ(80);
    const iJ = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      hJ = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function SJ(JJ) {
      return "webm" === JJ ? iJ : hJ
    }

    function RJ(JJ) {
      for (const ZJ of JJ)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(ZJ)) return ZJ;
      return null
    }

    function CJ(JJ) {
      return null !== RJ(SJ(JJ))
    }
    var tJ = cJ(1317);
    const gJ = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function pJ() {
      return CJ("webm") ? "webm" : CJ("mp4") ? "mp4" : "webm"
    }

    function qJ(JJ) {
      let {
        cards: ZJ
      } = JJ;
      return (0, tJ.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: ZJ.map((JJ => (0, tJ.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, tJ.jsx)("div", {
            className: PJ()("ReplayVideoExportOptionCard", {
              Selected: JJ.selected,
              Disabled: JJ.disabled
            }),
            onClick: () => {
              JJ.disabled || JJ.onSelect()
            },
            children: (0, tJ.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, tJ.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: JJ.label
              }), (0, tJ.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: JJ.description
              })]
            })
          }), JJ.disabled && JJ.disabledReason && (0, tJ.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: JJ.disabledReason
          })]
        }, JJ.id)))
      })
    }
    const jJ = (0, nJ.memo)((function(JJ) {
      let {
        hasPlaybackMark: ZJ,
        canIncludeUi: cJ,
        includeUiDisabledReason: eJ,
        selectionRef: sJ,
        closePopup: WJ
      } = JJ;
      const PJ = CJ("webm") || CJ("mp4"),
        [iJ, hJ] = (0, nJ.useState)(pJ),
        [SJ, RJ] = (0, nJ.useState)(cJ),
        jJ = PJ && CJ(iJ);
      if (!PJ) {
        const JJ = (0, FJ.isMobile)() ? "screen recording" : "OBS";
        return (0, tJ.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, tJ.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, tJ.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${JJ}.`
          }), (0, tJ.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, tJ.jsx)(xJ.Q, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                sJ.options = null, WJ()
              },
              children: "Close"
            })
          })]
        })
      }
      const IJ = ZJ ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        wJ = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !SJ,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            RJ(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: SJ,
          disabled: !cJ,
          disabledReason: eJ,
          onSelect: () => {
            RJ(!0)
          }
        }],
        LJ = gJ.map((JJ => {
          const ZJ = CJ(JJ.id);
          return {
            id: JJ.id,
            label: JJ.label,
            description: JJ.description,
            selected: iJ === JJ.id,
            disabled: !ZJ,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              hJ(JJ.id)
            }
          }
        }));
      return (0, tJ.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, tJ.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, tJ.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: IJ
        }), (0, tJ.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, tJ.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, tJ.jsx)(qJ, {
            cards: wJ
          })]
        }), (0, tJ.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, tJ.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, tJ.jsx)(qJ, {
            cards: LJ
          })]
        }), (0, tJ.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, tJ.jsx)(xJ.o, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !jJ,
            onClick: () => {
              sJ.options = {
                format: iJ,
                includeUi: cJ && SJ
              }, WJ()
            },
            children: "Export"
          }), (0, tJ.jsx)(xJ.Q, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              sJ.options = null, WJ()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var IJ = cJ(5730),
      wJ = cJ(38488),
      LJ = cJ(38490);
    let AJ = null;

    function bJ() {
      return function() {
        const JJ = (0, LJ.b)();
        for (const {
            group: ZJ,
            dataAttr: cJ
          }
          of wJ.f)
          if (cJ && JJ[ZJ]) return !0;
        return !1
      }() ? function() {
        var JJ;
        return "function" === typeof(null === (JJ = navigator.mediaDevices) || void 0 === JJ ? void 0 : JJ.getDisplayMedia)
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
    async function EJ(JJ, ZJ, cJ) {
      return JJ ? async function() {
        const JJ = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const ZJ of JJ.getAudioTracks()) ZJ.stop(), JJ.removeTrack(ZJ);
        return JJ
      }(): ZJ().captureStream(Math.max(1, Math.round(cJ)))
    }
    var HJ = cJ(40661);
    let aJ = !1;

    function vJ(JJ) {
      JJ.holdInput(!1), (0, HJ.d)(!1)
    }
    async function zJ(JJ) {
      var ZJ, cJ;
      if ((0, HJ.c)() || aJ) return;
      const nJ = JJ();
      if (!nJ) return;
      aJ = !0;
      let WJ = null;
      const PJ = nJ.playbackMarkInTick,
        {
          canIncludeUi: xJ,
          includeUiDisabledReason: FJ
        } = bJ();
      try {
        WJ = await async function(JJ) {
          let {
            hasPlaybackMark: ZJ,
            canIncludeUi: cJ,
            includeUiDisabledReason: eJ
          } = JJ;
          const nJ = {
              options: null
            },
            WJ = sJ.NotificationProvider.showCustomPopup({
              body: JJ => (0, tJ.jsx)(jJ, {
                hasPlaybackMark: ZJ,
                canIncludeUi: cJ,
                includeUiDisabledReason: eJ,
                selectionRef: nJ,
                closePopup: JJ
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await WJ.getResult() ? null : nJ.options
        }({
          hasPlaybackMark: null !== PJ,
          canIncludeUi: xJ,
          includeUiDisabledReason: FJ
        })
      } finally {
        aJ = !1
      }
      if (!WJ) return;
      const iJ = null !== (ZJ = null === (cJ = nJ.startFailure) || void 0 === cJ ? void 0 : cJ.call(nJ)) && void 0 !== ZJ ? ZJ : null;
      if (null !== iJ) return void sJ.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: iJ
      });
      if (! function(JJ) {
          return !(0, HJ.c)() && ((0, HJ.d)(!0), JJ.holdInput(!0), !0)
        }(nJ)) return;
      let hJ = null;
      try {
        hJ = await EJ(WJ.includeUi, (() => nJ.canvas()), nJ.Nk)
      } catch (QJ) {
        return console.error("Failed to create video stream for export", QJ), vJ(nJ), void sJ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: QJ instanceof Error ? QJ.message : "Could not start capture."
        })
      }
      let CJ = null;
      const gJ = [];
      let pJ = null,
        qJ = null;
      try {
        var wJ, LJ, zJ;
        CJ = nJ.playbackSpeed(), nJ.closeViewer(), nJ.setPlaybackSpeed(1), nJ.pause(), nJ.seekToTick(null !== PJ && void 0 !== PJ ? PJ : 0);
        const JJ = await async function() {
          const JJ = IJ.Howler.masterGain;
          if (!IJ.Howler.ctx || !JJ) return null;
          await IJ.Howler.ctx.resume();
          const ZJ = IJ.Howler.ctx.createMediaStreamDestination();
          JJ.connect(ZJ), AJ = ZJ;
          const [cJ] = ZJ.stream.getAudioTracks();
          return null !== cJ && void 0 !== cJ ? cJ : null
        }();
        qJ = new MediaStream;
        for (const eJ of hJ.getVideoTracks()) qJ.addTrack(eJ);
        JJ && qJ.addTrack(JJ);
        const ZJ = function(JJ) {
          const ZJ = RJ(SJ(JJ));
          if (!ZJ) throw new Error(`No MediaRecorder mime type available for ${JJ}`);
          return ZJ
        }(WJ.format);
        pJ = new MediaRecorder(qJ, {
          mimeType: ZJ,
          videoBitsPerSecond: 8e6
        }), pJ.ondataavailable = JJ => {
          JJ.data.size > 0 && gJ.push(JJ.data)
        };
        const cJ = new Promise((JJ => {
          pJ.onstop = () => {
            JJ()
          }
        }));
        await (null === (wJ = nJ.seekSettled) || void 0 === wJ ? void 0 : wJ.call(nJ));
        const [xJ] = hJ.getVideoTracks();
        pJ.start(250), nJ.play();
        const FJ = await
        function(JJ, ZJ, cJ) {
          return new Promise((eJ => {
            let sJ = !1;
            const nJ = JJ => {
                sJ || (sJ = !0, PJ(), ZJ.removeEventListener("ended", WJ), eJ(JJ))
              },
              WJ = () => {
                nJ("captureLost")
              },
              PJ = JJ.watchPlayback((() => {
                JJ.isPlaying() || nJ("completed")
              }));
            ZJ.addEventListener("ended", WJ), cJ.onerror = () => {
              nJ("recorderError")
            }, "ended" !== ZJ.readyState ? JJ.isPlaying() || nJ("completed") : nJ("captureLost")
          }))
        }(nJ, xJ, pJ);
        if (nJ.pause(), "inactive" !== pJ.state && pJ.stop(), await cJ, "captureLost" === FJ) return void sJ.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === FJ) return void sJ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const iJ = null !== (LJ = null === (zJ = nJ.playbackFailure) || void 0 === zJ ? void 0 : zJ.call(nJ)) && void 0 !== LJ ? LJ : null;
        if (null !== iJ) return void sJ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${iJ} Nothing was saved.`
        });
        const tJ = new Blob(gJ, {
          type: ZJ
        });
        tJ.size > 0 ? (0, eJ.b)(tJ, function(JJ, ZJ) {
          const cJ = function(JJ) {
            return "mp4" === JJ ? "mp4" : "webm"
          }(ZJ);
          if (JJ) return `${JJ.replace(/\.bloxdreplay$/i,"")}.${cJ}`;
          return `bloxd-replay-${Date.now()}.${cJ}`
        }(nJ.fileName(), WJ.format)) : sJ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (QJ) {
        console.error("Replay video export failed", QJ), sJ.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: QJ instanceof Error ? QJ.message : "Something went wrong while exporting."
        })
      } finally {
        if (pJ && "inactive" !== pJ.state) try {
          pJ.stop()
        } catch (QJ) {
          console.error("Failed to stop MediaRecorder", QJ)
        }! function() {
          const JJ = IJ.Howler.masterGain;
          if (AJ && JJ) {
            try {
              JJ.disconnect(AJ)
            } catch (QJ) {
              console.error("Failed to disconnect Howler export tee", QJ)
            }
            AJ = null
          } else AJ = null
        }();
        for (const JJ of hJ.getTracks()) JJ.stop();
        if (qJ)
          for (const JJ of qJ.getTracks()) JJ.stop();
        null !== CJ && nJ.setPlaybackSpeed(CJ), nJ.pause(), vJ(nJ), nJ.reopenViewer()
      }
    }
  },
  5730: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      Howl: () => sJ.Howl,
      Howler: () => sJ.Howler,
      musicOutput: () => gJ,
      readyAudioContext: () => pJ
    });
    var eJ, sJ = cJ(5734),
      nJ = cJ(4764),
      WJ = cJ(5477);
    const PJ = sJ.Howler;

    function xJ() {
      var JJ, ZJ;
      if (PJ.ctx || !PJ.usingWebAudio || "undefined" === typeof AudioContext || !(0, WJ.j)()) return;
      const cJ = navigator.audioSession;
      let eJ;
      "auto" === (null === cJ || void 0 === cJ ? void 0 : cJ.type) && (cJ.type = "ambient");
      try {
        eJ = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sJ = eJ.createGain();
      sJ.gain.setValueAtTime(PJ._muted ? 0 : null !== (JJ = PJ._volume) && void 0 !== JJ ? JJ : 1, eJ.currentTime), sJ.connect(eJ.destination), PJ.ctx = eJ, PJ.masterGain = sJ, null === (ZJ = PJ._setup) || void 0 === ZJ || ZJ.call(PJ)
    }
    PJ._mobileUnloaded = !0;
    const FJ = PJ.volume.bind(sJ.Howler);
    PJ.volume = function() {
      return xJ(), FJ(...arguments)
    };
    const iJ = PJ.mute.bind(sJ.Howler);
    PJ.mute = JJ => (xJ(), iJ(JJ));
    const hJ = sJ.Howl.prototype,
      SJ = hJ.init;

    function RJ() {
      for (; PJ._html5AudioPool.length < PJ.html5PoolSize;) {
        const JJ = new Audio;
        JJ._unlocked = !0, PJ._releaseHtml5Audio(JJ)
      }
      for (const ZJ of PJ._howls)
        if (!ZJ._webAudio)
          for (const cJ of ZJ._getSoundIds()) {
            var JJ;
            const eJ = null === (JJ = ZJ._soundById(cJ)) || void 0 === JJ ? void 0 : JJ._node;
            eJ && !eJ._unlocked && (eJ._unlocked = !0, eJ.load())
          }
    }
    hJ.init = function(JJ) {
      return xJ(), SJ.call(this, JJ)
    }, (0, WJ.j)() && (PJ._unlockAudio = () => {
      const JJ = PJ.ctx;
      if (PJ._audioUnlocked || !JJ) return;
      PJ.autoUnlock = !1;
      const ZJ = JJ.createBuffer(1, 1, 22050);
      PJ._scratchBuffer = ZJ;
      const cJ = new AbortController;
      let eJ = "afterPaint";
      const sJ = () => {
          var eJ;
          if (PJ._audioUnlocked) return;
          null === (eJ = PJ._autoResume) || void 0 === eJ || eJ.call(PJ);
          const sJ = JJ.createBufferSource();
          sJ.buffer = ZJ, sJ.connect(JJ.destination), sJ.start(0), JJ.resume().catch((() => {})), sJ.onended = () => {
            sJ.disconnect(0), PJ._audioUnlocked = !0, cJ.abort();
            for (const JJ of PJ._howls) JJ._emit("unlock")
          }
        },
        xJ = () => {
          RJ(), sJ()
        },
        FJ = ZJ => {
          if (RJ(), "inTap" === eJ) {
            if ("running" === JJ.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sJ()
          } else "afterPaint" === eJ && (eJ = "queued", (0, nJ.b)(ZJ.timeStamp, (() => {
            eJ = "inTap", sJ()
          })))
        };
      for (const nJ of ["touchstart", "touchend"]) document.addEventListener(nJ, xJ, {
        capture: !0,
        signal: cJ.signal
      });
      for (const nJ of WJ.d) document.addEventListener(nJ, FJ, {
        capture: !0,
        signal: cJ.signal
      })
    });
    let CJ = 0;
    const tJ = null === (eJ = PJ._autoSuspend) || void 0 === eJ ? void 0 : eJ.bind(sJ.Howler);

    function gJ() {
      pJ();
      const {
        ctx: JJ,
        masterGain: ZJ
      } = PJ;
      return JJ && ZJ ? {
        ctx: JJ,
        destination: ZJ,
        holdAwake: JJ => {
          var ZJ, cJ;
          (CJ += JJ ? 1 : -1, JJ) ? null === (ZJ = PJ._autoResume) || void 0 === ZJ || ZJ.call(PJ): null === (cJ = PJ._autoSuspend) || void 0 === cJ || cJ.call(PJ)
        },
        wake: () => {
          var ZJ;
          "running" !== JJ.state && (null === (ZJ = PJ._autoResume) || void 0 === ZJ || ZJ.call(PJ), JJ.resume().catch((() => {})))
        }
      } : null
    }

    function pJ() {
      var JJ;
      (PJ.volume(), PJ.ctx && PJ.autoUnlock) && (null === (JJ = PJ._unlockAudio) || void 0 === JJ || JJ.call(PJ))
    }
    tJ && (PJ._autoSuspend = () => CJ > 0 ? sJ.Howler : tJ())
  },
  55216: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      f: () => sJ
    });
    const eJ = ["recording", "freecam", "keyframe"];

    function sJ() {
      const JJ = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(JJ[1]) << 32n | BigInt(JJ[0])
    }
  },
  64869: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      HOLD_TIMEOUT_MS: () => FJ,
      ReplayViewer: () => hJ
    });
    var eJ = cJ(38426),
      sJ = cJ(38475),
      nJ = cJ(38467),
      WJ = cJ(38490),
      PJ = cJ(5680),
      xJ = cJ(55216);
    const FJ = 1e4,
      iJ = new Set(["QC"]);
    class hJ {
      constructor(JJ) {
        var ZJ;
        this.deps = JJ, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (ZJ = JJ.now) && void 0 !== ZJ ? ZJ : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== PJ.wd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get xx() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? eJ.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(JJ, ZJ) {
        var cJ, nJ, WJ, xJ;
        const {
          client: FJ
        } = this.deps;
        if (!this.playback) {
          if (!FJ.setPlayback(!0)) throw new Error(eJ.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const iJ = this.epoch;
        let hJ;
        try {
          hJ = await FJ.open(JJ, (() => (0, sJ.b)(JJ, ZJ)))
        } finally {
          this.loadingOpens--
        }
        if (iJ !== this.epoch && "reloading" !== hJ) throw new Error(eJ.b.coreStopped.text);
        if ("opening" !== hJ) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const JJ = function(JJ) {
            switch (JJ) {
              case "reloading":
                return null;
              case "stopped":
              case PJ.gd.ModuleTrap:
                return eJ.b.coreStopped;
              case PJ.gd.ModuleLoad:
                return eJ.b.viewerLoadFailed;
              case PJ.gd.TooLarge:
                return eJ.b.cantOpen
            }
          }(hJ);
          if (null === JJ) return;
          throw new Error(JJ.text)
        }
        return this.rejectSave(new Error(eJ.b.saveClosed.text)), this.fileName = null !== (cJ = null !== (nJ = ZJ.fileName) && void 0 !== nJ ? nJ : null === (WJ = ZJ.fileHandle) || void 0 === WJ ? void 0 : WJ.name) && void 0 !== cJ ? cJ : null, this.fileHandle = null !== (xJ = ZJ.fileHandle) && void 0 !== xJ ? xJ : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((JJ, ZJ) => {
          this.pendingOpen = {
            resolve: JJ,
            reject: ZJ
          }
        }))
      }
      play() {
        this.holds.has("QC") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("QC")
      }
      seek(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = this.lastView;
        null !== cJ && (ZJ || JJ < cJ.rh) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(JJ, ZJ)
      }
      setSpeed(JJ) {
        this.deps.client.setSpeed(JJ)
      }
      setCameraMode(JJ) {
        this.deps.client.setCameraMode(JJ)
      }
      cycleCameraMode() {
        const JJ = this.lastView;
        null !== JJ && JJ.state !== PJ.wd.None && this.setCameraMode(xJ.c[(xJ.c.indexOf(JJ.cameraMode) + 1) % xJ.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(JJ) {
        this.edited(this.deps.client.setKeyframe(JJ))
      }
      moveKeyframe(JJ, ZJ) {
        this.edited(this.deps.client.moveKeyframe(JJ, ZJ))
      }
      deleteKeyframes(JJ, ZJ) {
        this.edited(this.deps.client.deleteKeyframes(JJ, ZJ))
      }
      setMark(JJ) {
        this.edited(this.deps.client.setMark(JJ))
      }
      crop(JJ, ZJ) {
        return !(ZJ <= JJ) && (null !== this.pendingSave ? (this.deps.notify(eJ.b.saveBusy), !1) : !!this.deps.client.crop(JJ, ZJ) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(eJ.b.saveBusy.text)) : new Promise(((JJ, ZJ) => {
          const cJ = {
            resolve: JJ,
            reject: ZJ
          };
          this.pendingSave = cJ, this.editsAtSave = this.edits, this.deps.client.save((0, xJ.f)()).then((JJ => {
            this.pendingSave === cJ && this.saveStarted(JJ)
          }), (JJ => {
            this.pendingSave === cJ && this.rejectSave(JJ instanceof Error ? JJ : new Error(String(JJ)))
          }))
        }))
      }
      saveStarted(JJ) {
        switch (JJ) {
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
      markSaved(JJ, ZJ) {
        var cJ, eJ;
        this.fileHandle = JJ, this.fileName = null !== (cJ = null !== (eJ = null === JJ || void 0 === JJ ? void 0 : JJ.name) && void 0 !== eJ ? eJ : ZJ) && void 0 !== cJ ? cJ : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(eJ.b.coreStopped.text)), this.rejectSave(new Error(eJ.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var JJ, ZJ, cJ;
        const eJ = this.deps.client.view(),
          sJ = eJ !== this.lastView;
        this.lastView = eJ, this.opening && null !== eJ && eJ.state !== PJ.wd.None && eJ.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, WJ.f)()), this.cropAsked ? (this.cropAsked = !1, null !== eJ && eJ.state === PJ.wd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== eJ && eJ.state !== PJ.wd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const nJ = 0 === this.settleFrames && 0 === (null !== (JJ = null === (ZJ = (cJ = this.deps).meshPending) || void 0 === ZJ ? void 0 : ZJ.call(cJ)) && void 0 !== JJ ? JJ : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && nJ && this.release("opening"), this.holds.has("seek") && nJ && this.release("seek"), this.holds.has("crop") && !this.cropRunning && nJ && this.release("crop");
        const xJ = this.now();
        for (const [WJ, PJ] of this.holds) !iJ.has(WJ) && xJ - PJ >= FJ && this.release(WJ);
        this.saveRefused && !this.cropping && this.saveFailed(!1), sJ && this.deps.onChange()
      }
      cropped() {
        (0, WJ.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(JJ) {
        switch (JJ.reason) {
          case PJ.gd.TooLarge:
            break;
          case PJ.gd.Open:
          case PJ.gd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ZJ = (0, nJ.g)(JJ.version) ? eJ.b.replayTooOld : eJ.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(ZJ), this.settleOpen(new Error(ZJ.text));
            break
          }
          case PJ.gd.Crop:
            if (JJ.code === PJ.cd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(eJ.b.cropFailed);
            break;
          case PJ.gd.ModuleTrap:
          case PJ.gd.ModuleLoad:
          case PJ.gd.Port:
            this.moduleEnded(JJ.reason === PJ.gd.ModuleTrap ? eJ.b.coreStopped : eJ.b.cantOpen);
            break;
          case PJ.gd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${JJ.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(JJ) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(JJ), this.settleOpen(new Error(JJ.text))
      }
      saveDone(JJ) {
        const ZJ = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ZJ || void 0 === ZJ || ZJ.resolve(JJ)
      }
      saveFailed(JJ) {
        this.rejectSave(new Error(JJ ? eJ.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(JJ) {
        JJ && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(eJ.b.cropBusy.text)) : this.deps.notify(eJ.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(JJ) {
        const ZJ = this.pendingOpen;
        this.pendingOpen = null, null === JJ ? null === ZJ || void 0 === ZJ || ZJ.resolve() : null === ZJ || void 0 === ZJ || ZJ.reject(JJ)
      }
      rejectSave(JJ) {
        const ZJ = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ZJ || void 0 === ZJ || ZJ.reject(JJ)
      }
      hold(JJ) {
        const ZJ = 0 === this.holds.size;
        this.holds.set(JJ, this.now()), ZJ && this.deps.setHoldDraws(!0)
      }
      release(JJ) {
        this.holds.delete(JJ) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  64866: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      MESH_TAIL_MS: () => FJ,
      PLAY_START_TIMEOUT_MS: () => PJ,
      startWasmReplayVideoExport: () => hJ
    });
    var eJ = cJ(40886),
      sJ = cJ(64869),
      nJ = cJ(5680),
      WJ = cJ(3460);
    const PJ = sJ.HOLD_TIMEOUT_MS + 5e3,
      xJ = 50,
      FJ = 200;

    function iJ(JJ) {
      var ZJ;
      return (null === (ZJ = JJ.view) || void 0 === ZJ ? void 0 : ZJ.state) === nJ.wd.Cropping || JJ.xx.includes("crop")
    }

    function hJ(JJ) {
      return (0, eJ.b)((() => function(JJ) {
        var ZJ, cJ, eJ, sJ, hJ, SJ;
        const RJ = JJ.viewer(),
          CJ = null !== (ZJ = null === RJ || void 0 === RJ ? void 0 : RJ.view) && void 0 !== ZJ ? ZJ : null,
          tJ = JJ.canvas();
        if (!RJ || !CJ || CJ.state === nJ.wd.None || 0 === CJ.totalTicks || !tJ || iJ(RJ)) return null;
        const gJ = null !== (cJ = JJ.now) && void 0 !== cJ ? cJ : () => performance.now(),
          pJ = RJ.id,
          qJ = () => {
            const ZJ = JJ.viewer();
            return ZJ === RJ && ZJ.id === pJ && ZJ.isOpen ? ZJ : null
          },
          jJ = Math.min(null !== (eJ = null === (sJ = CJ.mark) || void 0 === sJ ? void 0 : sJ.outTick) && void 0 !== eJ ? eJ : 1 / 0, CJ.totalTicks - 1);
        let IJ = null,
          wJ = !1;
        const LJ = () => {
          var JJ, ZJ;
          return (null === (JJ = qJ()) || void 0 === JJ || null === (ZJ = JJ.view) || void 0 === ZJ ? void 0 : ZJ.state) === nJ.wd.Playing
        };
        return {
          Nk: nJ.Od,
          playbackMarkInTick: null !== (hJ = null === (SJ = CJ.mark) || void 0 === SJ ? void 0 : SJ.inTick) && void 0 !== hJ ? hJ : null,
          startFailure: () => {
            const JJ = qJ();
            return null === JJ ? "Another replay opened. Export it again from there." : iJ(JJ) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = qJ()) || void 0 === ZJ ? void 0 : ZJ.fileName) && void 0 !== JJ ? JJ : null
          },
          playbackSpeed: () => {
            var JJ, ZJ, cJ;
            return null !== (JJ = null === (ZJ = qJ()) || void 0 === ZJ || null === (cJ = ZJ.view) || void 0 === cJ ? void 0 : cJ.speed) && void 0 !== JJ ? JJ : 1
          },
          setPlaybackSpeed: JJ => {
            var ZJ;
            null === (ZJ = qJ()) || void 0 === ZJ || ZJ.setSpeed(JJ)
          },
          play: () => {
            var JJ;
            wJ = !1, IJ = gJ(), null === (JJ = qJ()) || void 0 === JJ || JJ.play()
          },
          pause: () => {
            var JJ;
            null === (JJ = qJ()) || void 0 === JJ || JJ.pause()
          },
          seekToTick: JJ => {
            var ZJ;
            null === (ZJ = qJ()) || void 0 === ZJ || ZJ.seek(JJ, !0)
          },
          seekSettled: () => new Promise((JJ => {
            const ZJ = setInterval((() => {
              const cJ = qJ();
              null === cJ ? (clearInterval(ZJ), JJ()) : cJ.xx.includes("seek") || (clearInterval(ZJ), setTimeout(JJ, FJ))
            }), xJ)
          })),
          isPlaying: () => {
            var JJ, ZJ, cJ;
            return null !== IJ && null !== qJ() && (!!LJ() || !wJ && (null !== (JJ = null === (ZJ = qJ()) || void 0 === ZJ || null === (cJ = ZJ.view) || void 0 === cJ ? void 0 : cJ.rh) && void 0 !== JJ ? JJ : 0) < jJ && gJ() - IJ < PJ)
          },
          watchPlayback: ZJ => {
            const cJ = JJ.watchViewer((() => {
                wJ ||= null !== IJ && LJ(), ZJ()
              })),
              eJ = setTimeout(ZJ, PJ + 1);
            return () => {
              clearTimeout(eJ), cJ()
            }
          },
          playbackFailure: () => {
            var JJ, ZJ;
            const cJ = qJ();
            return null === cJ ? "The replay closed before the video finished." : (null !== (JJ = null === (ZJ = cJ.view) || void 0 === ZJ ? void 0 : ZJ.rh) && void 0 !== JJ ? JJ : 0) >= jJ ? null : wJ ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => tJ,
          closeViewer: () => {
            JJ.requestViewer("close")
          },
          reopenViewer: () => {
            JJ.requestViewer("open")
          },
          holdInput: WJ.h
        }
      }(JJ)))
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);