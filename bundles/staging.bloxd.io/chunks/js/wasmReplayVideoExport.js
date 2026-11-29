export const id = 79;
export const ids = [73, 79, 110];
export const modules = {
  38447: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX,
      g: () => hX
    });
    var fX = CX(685),
      aX = CX(34),
      nX = CX(38409);
    const AX = "replayFileKeptForReload",
      oX = "replayFileKeptForReloadAt",
      iX = "replayFileKeptForReloadTab",
      LX = 3e5,
      cX = 5e3;
    async function dX(XX, RX) {
      const CX = Date.now(),
        nX = {
          at: CX,
          bytes: XX,
          source: RX
        },
        LX = await Promise.race([(async () => await aX.g.setItem(oX, CX) && aX.g.setItem(AX, nX))(), (0, fX.L)(cX).then((() => !1))]);
      LX || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const dX = {
        at: CX,
        Td: LX
      };
      aX.m.setItem(iX, dX)
    }
    async function hX() {
      var XX;
      const RX = aX.m.getItem(iX);
      null !== RX && aX.m.removeItem(iX);
      const CX = Date.now(),
        fX = await aX.g.getItem(oX),
        cX = null !== RX && CX - RX.at <= LX,
        dX = null !== RX && fX === RX.at;
      let hX = null;
      if (null !== fX && (dX || ("number" !== typeof fX || CX - fX > LX)) && (hX = cX && dX && RX.Td ? await aX.g.getItem(AX) : null, await Promise.all([aX.g.removeItem(oX), aX.g.removeItem(AX)])), !cX) return null;
      if ((null === (XX = hX) || void 0 === XX ? void 0 : XX.at) !== RX.at) throw new Error(nX.b.replayNotKept.text);
      return {
        bytes: hX.bytes,
        source: hX.source
      }
    }
  },
  38441: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      e: () => nX,
      i: () => aX
    });
    const fX = [9];

    function aX(XX) {
      return fX.includes(XX)
    }

    function nX(XX) {
      return null !== XX && XX >= 3 && XX < fX[0]
    }
  },
  38409: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      e: () => LX,
      g: () => iX
    });
    var fX = CX(27);
    const aX = 1500,
      nX = 1e3,
      AX = {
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
      oX = new Set(Object.values(AX).filter((XX => "Error" === XX.type)).map((XX => XX.text)));

    function iX(XX) {
      return XX instanceof Error && oX.has(XX.message) ? XX.message : void 0
    }

    function LX(XX) {
      var RX;
      const CX = null !== (RX = XX.timeoutMs) && void 0 !== RX ? RX : "Error" === XX.type ? aX : nX;
      fX.j.ed("showBottomMessage", {
        message: XX.text,
        timeoutLength: CX,
        type: XX.type
      })
    }
  },
  38462: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      d: () => aX
    });
    const fX = "data-replay-ui-active",
      aX = [{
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
  38466: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX,
      f: () => dX,
      h: () => cX
    });
    var fX = CX(23),
      aX = CX(27),
      nX = CX(38462);

    function AX() {
      const XX = {};
      for (const {
          group: RX
        }
        of nX.d) XX[RX] = !0;
      return XX
    }
    let oX = AX();

    function iX() {
      aX.j.ed("replayViewer|uiVisibilityChanged")
    }

    function LX() {
      return oX
    }

    function cX(XX, RX) {
      oX[XX] !== RX && (oX = {
        ...oX,
        [XX]: RX
      }, "nametag" === XX && fX.d.set({
        areNametagsHidden: !RX
      }), iX())
    }

    function dX() {
      oX = AX(), fX.d.set({
        areNametagsHidden: !1
      }), iX()
    }
  },
  40905: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => VX
    });
    var fX = CX(1939),
      aX = CX(1503),
      nX = CX(58),
      AX = CX(1189),
      oX = CX.n(AX),
      iX = CX(1590),
      LX = CX(104);
    const cX = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      dX = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function hX(XX) {
      return "webm" === XX ? cX : dX
    }

    function PX(XX) {
      for (const RX of XX)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(RX)) return RX;
      return null
    }

    function GX(XX) {
      return null !== PX(hX(XX))
    }
    var NX = CX(1373);
    const eX = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function bX() {
      return GX("webm") ? "webm" : GX("mp4") ? "mp4" : "webm"
    }

    function QX(XX) {
      let {
        cards: RX
      } = XX;
      return (0, NX.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: RX.map((XX => (0, NX.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, NX.jsx)("div", {
            className: oX()("ReplayVideoExportOptionCard", {
              Selected: XX.selected,
              Disabled: XX.disabled
            }),
            onClick: () => {
              XX.disabled || XX.onSelect()
            },
            children: (0, NX.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, NX.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: XX.label
              }), (0, NX.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: XX.description
              })]
            })
          }), XX.disabled && XX.disabledReason && (0, NX.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: XX.disabledReason
          })]
        }, XX.id)))
      })
    }
    const TX = (0, nX.memo)((function(XX) {
      let {
        hasPlaybackMark: RX,
        canIncludeUi: CX,
        includeUiDisabledReason: fX,
        selectionRef: aX,
        closePopup: AX
      } = XX;
      const oX = GX("webm") || GX("mp4"),
        [cX, dX] = (0, nX.useState)(bX),
        [hX, PX] = (0, nX.useState)(CX),
        TX = oX && GX(cX);
      if (!oX) {
        const XX = (0, LX.isMobile)() ? "screen recording" : "OBS";
        return (0, NX.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, NX.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, NX.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${XX}.`
          }), (0, NX.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, NX.jsx)(iX.I, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                aX.options = null, AX()
              },
              children: "Close"
            })
          })]
        })
      }
      const uX = RX ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        jX = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !hX,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            PX(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: hX,
          disabled: !CX,
          disabledReason: fX,
          onSelect: () => {
            PX(!0)
          }
        }],
        SX = eX.map((XX => {
          const RX = GX(XX.id);
          return {
            id: XX.id,
            label: XX.label,
            description: XX.description,
            selected: cX === XX.id,
            disabled: !RX,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              dX(XX.id)
            }
          }
        }));
      return (0, NX.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, NX.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, NX.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: uX
        }), (0, NX.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, NX.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, NX.jsx)(QX, {
            cards: jX
          })]
        }), (0, NX.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, NX.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, NX.jsx)(QX, {
            cards: SX
          })]
        }), (0, NX.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, NX.jsx)(iX.n, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !TX,
            onClick: () => {
              aX.options = {
                format: cX,
                includeUi: CX && hX
              }, AX()
            },
            children: "Export"
          }), (0, NX.jsx)(iX.I, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              aX.options = null, AX()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var uX = CX(5599),
      jX = CX(38462),
      SX = CX(38466);
    let zX = null;

    function WX() {
      return function() {
        const XX = (0, SX.e)();
        for (const {
            group: RX,
            dataAttr: CX
          }
          of jX.d)
          if (CX && XX[RX]) return !0;
        return !1
      }() ? function() {
        var XX;
        return "function" === typeof(null === (XX = navigator.mediaDevices) || void 0 === XX ? void 0 : XX.getDisplayMedia)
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
    async function ZX(XX, RX, CX) {
      return XX ? async function() {
        const XX = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const RX of XX.getAudioTracks()) RX.stop(), XX.removeTrack(RX);
        return XX
      }(): RX().captureStream(Math.max(1, Math.round(CX)))
    }
    var JX = CX(40694);
    let pX = !1;

    function BX(XX) {
      XX.holdInput(!1), (0, JX.e)(!1)
    }
    async function VX(XX) {
      var RX, CX;
      if ((0, JX.d)() || pX) return;
      const nX = XX();
      if (!nX) return;
      pX = !0;
      let AX = null;
      const oX = nX.playbackMarkInTick,
        {
          canIncludeUi: iX,
          includeUiDisabledReason: LX
        } = WX();
      try {
        AX = await async function(XX) {
          let {
            hasPlaybackMark: RX,
            canIncludeUi: CX,
            includeUiDisabledReason: fX
          } = XX;
          const nX = {
              options: null
            },
            AX = aX.NotificationProvider.showCustomPopup({
              body: XX => (0, NX.jsx)(TX, {
                hasPlaybackMark: RX,
                canIncludeUi: CX,
                includeUiDisabledReason: fX,
                selectionRef: nX,
                closePopup: XX
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await AX.getResult() ? null : nX.options
        }({
          hasPlaybackMark: null !== oX,
          canIncludeUi: iX,
          includeUiDisabledReason: LX
        })
      } finally {
        pX = !1
      }
      if (!AX) return;
      const cX = null !== (RX = null === (CX = nX.startFailure) || void 0 === CX ? void 0 : CX.call(nX)) && void 0 !== RX ? RX : null;
      if (null !== cX) return void aX.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: cX
      });
      if (! function(XX) {
          return !(0, JX.d)() && ((0, JX.e)(!0), XX.holdInput(!0), !0)
        }(nX)) return;
      let dX = null;
      try {
        dX = await ZX(AX.includeUi, (() => nX.canvas()), nX.mF)
      } catch (MX) {
        return console.error("Failed to create video stream for export", MX), BX(nX), void aX.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: MX instanceof Error ? MX.message : "Could not start capture."
        })
      }
      let GX = null;
      const eX = [];
      let bX = null,
        QX = null;
      try {
        var jX, SX, VX;
        GX = nX.playbackSpeed(), nX.closeViewer(), nX.setPlaybackSpeed(1), nX.pause(), nX.seekToTick(null !== oX && void 0 !== oX ? oX : 0);
        const XX = await async function() {
          const XX = uX.Howler.masterGain;
          if (!uX.Howler.ctx || !XX) return null;
          await uX.Howler.ctx.resume();
          const RX = uX.Howler.ctx.createMediaStreamDestination();
          XX.connect(RX), zX = RX;
          const [CX] = RX.stream.getAudioTracks();
          return null !== CX && void 0 !== CX ? CX : null
        }();
        QX = new MediaStream;
        for (const fX of dX.getVideoTracks()) QX.addTrack(fX);
        XX && QX.addTrack(XX);
        const RX = function(XX) {
          const RX = PX(hX(XX));
          if (!RX) throw new Error(`No MediaRecorder mime type available for ${XX}`);
          return RX
        }(AX.format);
        bX = new MediaRecorder(QX, {
          mimeType: RX,
          videoBitsPerSecond: 8e6
        }), bX.ondataavailable = XX => {
          XX.data.size > 0 && eX.push(XX.data)
        };
        const CX = new Promise((XX => {
          bX.onstop = () => {
            XX()
          }
        }));
        await (null === (jX = nX.seekSettled) || void 0 === jX ? void 0 : jX.call(nX));
        const [iX] = dX.getVideoTracks();
        bX.start(250), nX.play();
        const LX = await
        function(XX, RX, CX) {
          return new Promise((fX => {
            let aX = !1;
            const nX = XX => {
                aX || (aX = !0, oX(), RX.removeEventListener("ended", AX), fX(XX))
              },
              AX = () => {
                nX("captureLost")
              },
              oX = XX.watchPlayback((() => {
                XX.isPlaying() || nX("completed")
              }));
            RX.addEventListener("ended", AX), CX.onerror = () => {
              nX("recorderError")
            }, "ended" !== RX.readyState ? XX.isPlaying() || nX("completed") : nX("captureLost")
          }))
        }(nX, iX, bX);
        if (nX.pause(), "inactive" !== bX.state && bX.stop(), await CX, "captureLost" === LX) return void aX.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === LX) return void aX.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const cX = null !== (SX = null === (VX = nX.playbackFailure) || void 0 === VX ? void 0 : VX.call(nX)) && void 0 !== SX ? SX : null;
        if (null !== cX) return void aX.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${cX} Nothing was saved.`
        });
        const NX = new Blob(eX, {
          type: RX
        });
        NX.size > 0 ? (0, fX.c)(NX, function(XX, RX) {
          const CX = function(XX) {
            return "mp4" === XX ? "mp4" : "webm"
          }(RX);
          if (XX) return `${XX.replace(/\.bloxdreplay$/i,"")}.${CX}`;
          return `bloxd-replay-${Date.now()}.${CX}`
        }(nX.fileName(), AX.format)) : aX.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (MX) {
        console.error("Replay video export failed", MX), aX.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: MX instanceof Error ? MX.message : "Something went wrong while exporting."
        })
      } finally {
        if (bX && "inactive" !== bX.state) try {
          bX.stop()
        } catch (MX) {
          console.error("Failed to stop MediaRecorder", MX)
        }! function() {
          const XX = uX.Howler.masterGain;
          if (zX && XX) {
            try {
              XX.disconnect(zX)
            } catch (MX) {
              console.error("Failed to disconnect Howler export tee", MX)
            }
            zX = null
          } else zX = null
        }();
        for (const XX of dX.getTracks()) XX.stop();
        if (QX)
          for (const XX of QX.getTracks()) XX.stop();
        null !== GX && nX.setPlaybackSpeed(GX), nX.pause(), BX(nX), nX.reopenViewer()
      }
    }
  },
  5599: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      Howl: () => aX.Howl,
      Howler: () => aX.Howler,
      musicOutput: () => eX,
      readyAudioContext: () => bX
    });
    var fX, aX = CX(5602),
      nX = CX(4674),
      AX = CX(5350);
    const oX = aX.Howler;

    function iX() {
      var XX, RX;
      if (oX.ctx || !oX.usingWebAudio || "undefined" === typeof AudioContext || !(0, AX.i)()) return;
      const CX = navigator.audioSession;
      let fX;
      "auto" === (null === CX || void 0 === CX ? void 0 : CX.type) && (CX.type = "ambient");
      try {
        fX = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aX = fX.createGain();
      aX.gain.setValueAtTime(oX._muted ? 0 : null !== (XX = oX._volume) && void 0 !== XX ? XX : 1, fX.currentTime), aX.connect(fX.destination), oX.ctx = fX, oX.masterGain = aX, null === (RX = oX._setup) || void 0 === RX || RX.call(oX)
    }
    oX._mobileUnloaded = !0;
    const LX = oX.volume.bind(aX.Howler);
    oX.volume = function() {
      return iX(), LX(...arguments)
    };
    const cX = oX.mute.bind(aX.Howler);
    oX.mute = XX => (iX(), cX(XX));
    const dX = aX.Howl.prototype,
      hX = dX.init;

    function PX() {
      for (; oX._html5AudioPool.length < oX.html5PoolSize;) {
        const XX = new Audio;
        XX._unlocked = !0, oX._releaseHtml5Audio(XX)
      }
      for (const RX of oX._howls)
        if (!RX._webAudio)
          for (const CX of RX._getSoundIds()) {
            var XX;
            const fX = null === (XX = RX._soundById(CX)) || void 0 === XX ? void 0 : XX._node;
            fX && !fX._unlocked && (fX._unlocked = !0, fX.load())
          }
    }
    dX.init = function(XX) {
      return iX(), hX.call(this, XX)
    }, (0, AX.i)() && (oX._unlockAudio = () => {
      const XX = oX.ctx;
      if (oX._audioUnlocked || !XX) return;
      oX.autoUnlock = !1;
      const RX = XX.createBuffer(1, 1, 22050);
      oX._scratchBuffer = RX;
      const CX = new AbortController;
      let fX = "afterPaint";
      const aX = () => {
          var fX;
          if (oX._audioUnlocked) return;
          null === (fX = oX._autoResume) || void 0 === fX || fX.call(oX);
          const aX = XX.createBufferSource();
          aX.buffer = RX, aX.connect(XX.destination), aX.start(0), XX.resume().catch((() => {})), aX.onended = () => {
            aX.disconnect(0), oX._audioUnlocked = !0, CX.abort();
            for (const XX of oX._howls) XX._emit("unlock")
          }
        },
        iX = () => {
          PX(), aX()
        },
        LX = RX => {
          if (PX(), "inTap" === fX) {
            if ("running" === XX.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aX()
          } else "afterPaint" === fX && (fX = "queued", (0, nX.b)(RX.timeStamp, (() => {
            fX = "inTap", aX()
          })))
        };
      for (const nX of ["touchstart", "touchend"]) document.addEventListener(nX, iX, {
        capture: !0,
        signal: CX.signal
      });
      for (const nX of AX.d) document.addEventListener(nX, LX, {
        capture: !0,
        signal: CX.signal
      })
    });
    let GX = 0;
    const NX = null === (fX = oX._autoSuspend) || void 0 === fX ? void 0 : fX.bind(aX.Howler);

    function eX() {
      bX();
      const {
        ctx: XX,
        masterGain: RX
      } = oX;
      return XX && RX ? {
        ctx: XX,
        destination: RX,
        holdAwake: XX => {
          var RX, CX;
          (GX += XX ? 1 : -1, XX) ? null === (RX = oX._autoResume) || void 0 === RX || RX.call(oX): null === (CX = oX._autoSuspend) || void 0 === CX || CX.call(oX)
        },
        wake: () => {
          var RX;
          "running" !== XX.state && (null === (RX = oX._autoResume) || void 0 === RX || RX.call(oX), XX.resume().catch((() => {})))
        }
      } : null
    }

    function bX() {
      var XX;
      (oX.volume(), oX.ctx && oX.autoUnlock) && (null === (XX = oX._unlockAudio) || void 0 === XX || XX.call(oX))
    }
    NX && (oX._autoSuspend = () => GX > 0 ? aX.Howler : NX())
  },
  54978: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      f: () => aX
    });
    const fX = ["recording", "freecam", "keyframe"];

    function aX() {
      const XX = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(XX[1]) << 32n | BigInt(XX[0])
    }
  },
  64754: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      HOLD_TIMEOUT_MS: () => LX,
      ReplayViewer: () => dX
    });
    var fX = CX(38409),
      aX = CX(38447),
      nX = CX(38441),
      AX = CX(38466),
      oX = CX(5536),
      iX = CX(54978);
    const LX = 1e4,
      cX = new Set(["VG"]);
    class dX {
      constructor(XX) {
        var RX;
        this.deps = XX, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (RX = XX.now) && void 0 !== RX ? RX : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== oX.od.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get ii() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? fX.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(XX, RX) {
        var CX, nX, AX, iX;
        const {
          client: LX
        } = this.deps;
        if (!this.playback) {
          if (!LX.setPlayback(!0)) throw new Error(fX.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const cX = this.epoch;
        let dX;
        try {
          dX = await LX.open(XX, (() => (0, aX.d)(XX, RX)))
        } finally {
          this.loadingOpens--
        }
        if (cX !== this.epoch && "reloading" !== dX) throw new Error(fX.b.coreStopped.text);
        if ("opening" !== dX) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const XX = function(XX) {
            switch (XX) {
              case "reloading":
                return null;
              case "stopped":
              case oX.cd.ModuleTrap:
                return fX.b.coreStopped;
              case oX.cd.ModuleLoad:
                return fX.b.viewerLoadFailed;
              case oX.cd.TooLarge:
                return fX.b.cantOpen
            }
          }(dX);
          if (null === XX) return;
          throw new Error(XX.text)
        }
        return this.rejectSave(new Error(fX.b.saveClosed.text)), this.fileName = null !== (CX = null !== (nX = RX.fileName) && void 0 !== nX ? nX : null === (AX = RX.fileHandle) || void 0 === AX ? void 0 : AX.name) && void 0 !== CX ? CX : null, this.fileHandle = null !== (iX = RX.fileHandle) && void 0 !== iX ? iX : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((XX, RX) => {
          this.pendingOpen = {
            resolve: XX,
            reject: RX
          }
        }))
      }
      play() {
        this.holds.has("VG") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("VG")
      }
      seek(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = this.lastView;
        null !== CX && (RX || XX < CX.Id) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(XX, RX)
      }
      setSpeed(XX) {
        this.deps.client.setSpeed(XX)
      }
      setCameraMode(XX) {
        this.deps.client.setCameraMode(XX)
      }
      cycleCameraMode() {
        const XX = this.lastView;
        null !== XX && XX.state !== oX.od.None && this.setCameraMode(iX.c[(iX.c.indexOf(XX.cameraMode) + 1) % iX.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(XX) {
        this.edited(this.deps.client.setKeyframe(XX))
      }
      moveKeyframe(XX, RX) {
        this.edited(this.deps.client.moveKeyframe(XX, RX))
      }
      deleteKeyframes(XX, RX) {
        this.edited(this.deps.client.deleteKeyframes(XX, RX))
      }
      setMark(XX) {
        this.edited(this.deps.client.setMark(XX))
      }
      crop(XX, RX) {
        return !(RX <= XX) && (null !== this.pendingSave ? (this.deps.notify(fX.b.saveBusy), !1) : !!this.deps.client.crop(XX, RX) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(fX.b.saveBusy.text)) : new Promise(((XX, RX) => {
          const CX = {
            resolve: XX,
            reject: RX
          };
          this.pendingSave = CX, this.editsAtSave = this.edits, this.deps.client.save((0, iX.f)()).then((XX => {
            this.pendingSave === CX && this.saveStarted(XX)
          }), (XX => {
            this.pendingSave === CX && this.rejectSave(XX instanceof Error ? XX : new Error(String(XX)))
          }))
        }))
      }
      saveStarted(XX) {
        switch (XX) {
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
      markSaved(XX, RX) {
        var CX, fX;
        this.fileHandle = XX, this.fileName = null !== (CX = null !== (fX = null === XX || void 0 === XX ? void 0 : XX.name) && void 0 !== fX ? fX : RX) && void 0 !== CX ? CX : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(fX.b.coreStopped.text)), this.rejectSave(new Error(fX.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var XX, RX, CX;
        const fX = this.deps.client.view(),
          aX = fX !== this.lastView;
        this.lastView = fX, this.opening && null !== fX && fX.state !== oX.od.None && fX.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, AX.f)()), this.cropAsked ? (this.cropAsked = !1, null !== fX && fX.state === oX.od.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== fX && fX.state !== oX.od.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const nX = 0 === this.settleFrames && 0 === (null !== (XX = null === (RX = (CX = this.deps).meshPending) || void 0 === RX ? void 0 : RX.call(CX)) && void 0 !== XX ? XX : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && nX && this.release("opening"), this.holds.has("seek") && nX && this.release("seek"), this.holds.has("crop") && !this.cropRunning && nX && this.release("crop");
        const iX = this.now();
        for (const [AX, oX] of this.holds) !cX.has(AX) && iX - oX >= LX && this.release(AX);
        this.saveRefused && !this.cropping && this.saveFailed(!1), aX && this.deps.onChange()
      }
      cropped() {
        (0, AX.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(XX) {
        switch (XX.reason) {
          case oX.cd.TooLarge:
            break;
          case oX.cd.Open:
          case oX.cd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const RX = (0, nX.e)(XX.version) ? fX.b.replayTooOld : fX.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(RX), this.settleOpen(new Error(RX.text));
            break
          }
          case oX.cd.Crop:
            if (XX.code === oX.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(fX.b.cropFailed);
            break;
          case oX.cd.ModuleTrap:
          case oX.cd.ModuleLoad:
          case oX.cd.Port:
            this.moduleEnded(XX.reason === oX.cd.ModuleTrap ? fX.b.coreStopped : fX.b.cantOpen);
            break;
          case oX.cd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${XX.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(XX) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(XX), this.settleOpen(new Error(XX.text))
      }
      saveDone(XX) {
        const RX = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === RX || void 0 === RX || RX.resolve(XX)
      }
      saveFailed(XX) {
        this.rejectSave(new Error(XX ? fX.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(XX) {
        XX && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(fX.b.cropBusy.text)) : this.deps.notify(fX.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(XX) {
        const RX = this.pendingOpen;
        this.pendingOpen = null, null === XX ? null === RX || void 0 === RX || RX.resolve() : null === RX || void 0 === RX || RX.reject(XX)
      }
      rejectSave(XX) {
        const RX = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === RX || void 0 === RX || RX.reject(XX)
      }
      hold(XX) {
        const RX = 0 === this.holds.size;
        this.holds.set(XX, this.now()), RX && this.deps.setHoldDraws(!0)
      }
      release(XX) {
        this.holds.delete(XX) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  64748: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      MESH_TAIL_MS: () => LX,
      PLAY_START_TIMEOUT_MS: () => oX,
      startWasmReplayVideoExport: () => dX
    });
    var fX = CX(40905),
      aX = CX(64754),
      nX = CX(5536),
      AX = CX(3445);
    const oX = aX.HOLD_TIMEOUT_MS + 5e3,
      iX = 50,
      LX = 200;

    function cX(XX) {
      var RX;
      return (null === (RX = XX.view) || void 0 === RX ? void 0 : RX.state) === nX.od.Cropping || XX.ii.includes("crop")
    }

    function dX(XX) {
      return (0, fX.b)((() => function(XX) {
        var RX, CX, fX, aX, dX, hX;
        const PX = XX.viewer(),
          GX = null !== (RX = null === PX || void 0 === PX ? void 0 : PX.view) && void 0 !== RX ? RX : null,
          NX = XX.canvas();
        if (!PX || !GX || GX.state === nX.od.None || 0 === GX.totalTicks || !NX || cX(PX)) return null;
        const eX = null !== (CX = XX.now) && void 0 !== CX ? CX : () => performance.now(),
          bX = PX.id,
          QX = () => {
            const RX = XX.viewer();
            return RX === PX && RX.id === bX && RX.isOpen ? RX : null
          },
          TX = Math.min(null !== (fX = null === (aX = GX.mark) || void 0 === aX ? void 0 : aX.outTick) && void 0 !== fX ? fX : 1 / 0, GX.totalTicks - 1);
        let uX = null,
          jX = !1;
        const SX = () => {
          var XX, RX;
          return (null === (XX = QX()) || void 0 === XX || null === (RX = XX.view) || void 0 === RX ? void 0 : RX.state) === nX.od.Playing
        };
        return {
          mF: nX.Bd,
          playbackMarkInTick: null !== (dX = null === (hX = GX.mark) || void 0 === hX ? void 0 : hX.inTick) && void 0 !== dX ? dX : null,
          startFailure: () => {
            const XX = QX();
            return null === XX ? "Another replay opened. Export it again from there." : cX(XX) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var XX, RX;
            return null !== (XX = null === (RX = QX()) || void 0 === RX ? void 0 : RX.fileName) && void 0 !== XX ? XX : null
          },
          playbackSpeed: () => {
            var XX, RX, CX;
            return null !== (XX = null === (RX = QX()) || void 0 === RX || null === (CX = RX.view) || void 0 === CX ? void 0 : CX.speed) && void 0 !== XX ? XX : 1
          },
          setPlaybackSpeed: XX => {
            var RX;
            null === (RX = QX()) || void 0 === RX || RX.setSpeed(XX)
          },
          play: () => {
            var XX;
            jX = !1, uX = eX(), null === (XX = QX()) || void 0 === XX || XX.play()
          },
          pause: () => {
            var XX;
            null === (XX = QX()) || void 0 === XX || XX.pause()
          },
          seekToTick: XX => {
            var RX;
            null === (RX = QX()) || void 0 === RX || RX.seek(XX, !0)
          },
          seekSettled: () => new Promise((XX => {
            const RX = setInterval((() => {
              const CX = QX();
              null === CX ? (clearInterval(RX), XX()) : CX.ii.includes("seek") || (clearInterval(RX), setTimeout(XX, LX))
            }), iX)
          })),
          isPlaying: () => {
            var XX, RX, CX;
            return null !== uX && null !== QX() && (!!SX() || !jX && (null !== (XX = null === (RX = QX()) || void 0 === RX || null === (CX = RX.view) || void 0 === CX ? void 0 : CX.Id) && void 0 !== XX ? XX : 0) < TX && eX() - uX < oX)
          },
          watchPlayback: RX => {
            const CX = XX.watchViewer((() => {
                jX ||= null !== uX && SX(), RX()
              })),
              fX = setTimeout(RX, oX + 1);
            return () => {
              clearTimeout(fX), CX()
            }
          },
          playbackFailure: () => {
            var XX, RX;
            const CX = QX();
            return null === CX ? "The replay closed before the video finished." : (null !== (XX = null === (RX = CX.view) || void 0 === RX ? void 0 : RX.Id) && void 0 !== XX ? XX : 0) >= TX ? null : jX ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => NX,
          closeViewer: () => {
            XX.requestViewer("close")
          },
          reopenViewer: () => {
            XX.requestViewer("open")
          },
          holdInput: AX.e
        }
      }(XX)))
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);