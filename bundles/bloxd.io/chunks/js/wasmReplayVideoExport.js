export const id = 88;
export const ids = [82, 88, 123];
export const modules = {
  37075: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      e: () => SP,
      i: () => lP,
      l: () => wP,
      o: () => GP
    });
    var AP = RP(115),
      fP = RP(2179);
    const sP = ".bloxdreplay",
      SP = "application/octet-stream";

    function GP() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${sP}`
    }

    function lP() {
      return !(0, AP.isMobileApp)()
    }

    function wP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GP();
      return (0, fP.e)(new Blob([PP], {
        type: SP
      }), JP), JP
    }
  },
  40852: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => gP,
      c: () => jP
    });
    var AP = RP(766),
      fP = RP(36),
      sP = RP(11319);
    const SP = "replayFileKeptForReload",
      GP = "replayFileKeptForReloadAt",
      lP = "replayFileKeptForReloadTab",
      wP = 3e5,
      IP = 5e3;
    async function gP(PP, JP) {
      const RP = Date.now(),
        sP = {
          at: RP,
          bytes: PP,
          source: JP
        },
        wP = await Promise.race([(async () => await fP.g.setItem(GP, RP) && fP.g.setItem(SP, sP))(), (0, AP.P)(IP).then((() => !1))]);
      wP || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const gP = {
        at: RP,
        jg: wP
      };
      fP.j.setItem(lP, gP)
    }
    async function jP() {
      var PP;
      const JP = fP.j.getItem(lP);
      null !== JP && fP.j.removeItem(lP);
      const RP = Date.now(),
        AP = await fP.g.getItem(GP),
        IP = null !== JP && RP - JP.at <= wP,
        gP = null !== JP && AP === JP.at;
      let jP = null;
      if (null !== AP && (gP || ("number" !== typeof AP || RP - AP > wP)) && (jP = IP && gP && JP.jg ? await fP.g.getItem(SP) : null, await Promise.all([fP.g.removeItem(GP), fP.g.removeItem(SP)])), !IP) return null;
      if ((null === (PP = jP) || void 0 === PP ? void 0 : PP.at) !== JP.at) throw new Error(sP.d.replayNotKept.text);
      return {
        bytes: jP.bytes,
        source: jP.source
      }
    }
  },
  40834: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      h: () => sP,
      j: () => fP
    });
    const AP = [9];

    function fP(PP) {
      return AP.includes(PP)
    }

    function sP(PP) {
      return null !== PP && PP >= 3 && PP < AP[0]
    }
  },
  11319: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      g: () => wP,
      k: () => IP,
      l: () => lP
    });
    var AP = RP(23);
    const fP = 1500,
      sP = 1e3,
      SP = {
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
      GP = new Set(Object.values(SP).filter((PP => "Error" === PP.type)).map((PP => PP.text)));

    function lP(PP) {
      return PP instanceof Error && GP.has(PP.message) ? PP.message : void 0
    }

    function wP(PP) {
      AP.m.lg("hideBottomMessage", PP.text)
    }

    function IP(PP) {
      var JP;
      const RP = null !== (JP = PP.timeoutMs) && void 0 !== JP ? JP : "Error" === PP.type ? fP : sP;
      AP.m.lg("showBottomMessage", {
        message: PP.text,
        timeoutLength: RP,
        type: PP.type
      })
    }
  },
  40862: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      g: () => fP
    });
    const AP = "data-replay-ui-active",
      fP = [{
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
  40867: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => wP,
      e: () => gP,
      i: () => IP
    });
    var AP = RP(16),
      fP = RP(23),
      sP = RP(40862);

    function SP() {
      const PP = {};
      for (const {
          group: JP
        }
        of sP.g) PP[JP] = !0;
      return PP
    }
    let GP = SP();

    function lP() {
      fP.m.lg("replayViewer|uiVisibilityChanged")
    }

    function wP() {
      return GP
    }

    function IP(PP, JP) {
      GP[PP] !== JP && (GP = {
        ...GP,
        [PP]: JP
      }, "nametag" === PP && AP.e.set({
        areNametagsHidden: !JP
      }), lP())
    }

    function gP() {
      GP = SP(), AP.e.set({
        areNametagsHidden: !1
      }), lP()
    }
  },
  43321: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => rP
    });
    var AP = RP(2179),
      fP = RP(1658),
      sP = RP(71),
      SP = RP(1337),
      GP = RP.n(SP),
      lP = RP(1784),
      wP = RP(115);
    const IP = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      gP = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function jP(PP) {
      return "webm" === PP ? IP : gP
    }

    function vP(PP) {
      for (const JP of PP)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(JP)) return JP;
      return null
    }

    function yP(PP) {
      return null !== vP(jP(PP))
    }
    var zP = RP(1536);
    const pP = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function xP() {
      return yP("webm") ? "webm" : yP("mp4") ? "mp4" : "webm"
    }

    function LP(PP) {
      let {
        cards: JP
      } = PP;
      return (0, zP.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: JP.map((PP => (0, zP.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, zP.jsx)("div", {
            className: GP()("ReplayVideoExportOptionCard", {
              Selected: PP.selected,
              Disabled: PP.disabled
            }),
            onClick: () => {
              PP.disabled || PP.onSelect()
            },
            children: (0, zP.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, zP.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: PP.label
              }), (0, zP.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: PP.description
              })]
            })
          }), PP.disabled && PP.disabledReason && (0, zP.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: PP.disabledReason
          })]
        }, PP.id)))
      })
    }
    const HP = (0, sP.memo)((function(PP) {
      let {
        hasPlaybackMark: JP,
        canIncludeUi: RP,
        includeUiDisabledReason: AP,
        selectionRef: fP,
        closePopup: SP
      } = PP;
      const GP = yP("webm") || yP("mp4"),
        [IP, gP] = (0, sP.useState)(xP),
        [jP, vP] = (0, sP.useState)(RP),
        HP = GP && yP(IP);
      if (!GP) {
        const PP = (0, wP.isMobile)() ? "screen recording" : "OBS";
        return (0, zP.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, zP.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, zP.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${PP}.`
          }), (0, zP.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, zP.jsx)(lP.J, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                fP.options = null, SP()
              },
              children: "Close"
            })
          })]
        })
      }
      const ZP = JP ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        nP = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !jP,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            vP(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: jP,
          disabled: !RP,
          disabledReason: AP,
          onSelect: () => {
            vP(!0)
          }
        }],
        DP = pP.map((PP => {
          const JP = yP(PP.id);
          return {
            id: PP.id,
            label: PP.label,
            description: PP.description,
            selected: IP === PP.id,
            disabled: !JP,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              gP(PP.id)
            }
          }
        }));
      return (0, zP.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, zP.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, zP.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: ZP
        }), (0, zP.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zP.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, zP.jsx)(LP, {
            cards: nP
          })]
        }), (0, zP.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, zP.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, zP.jsx)(LP, {
            cards: DP
          })]
        }), (0, zP.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, zP.jsx)(lP.j, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !HP,
            onClick: () => {
              fP.options = {
                format: IP,
                includeUi: RP && jP
              }, SP()
            },
            children: "Export"
          }), (0, zP.jsx)(lP.J, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              fP.options = null, SP()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var ZP = RP(37075),
      nP = RP(11319),
      DP = RP(6921),
      TP = RP(40862),
      hP = RP(40867);
    let aP = null;

    function YP() {
      return function() {
        const PP = (0, hP.b)();
        for (const {
            group: JP,
            dataAttr: RP
          }
          of TP.g)
          if (RP && PP[JP]) return !0;
        return !1
      }() ? function() {
        var PP;
        return "function" === typeof(null === (PP = navigator.mediaDevices) || void 0 === PP ? void 0 : PP.getDisplayMedia)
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
    async function iP(PP, JP, RP) {
      return PP ? async function() {
        const PP = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const JP of PP.getAudioTracks()) JP.stop(), PP.removeTrack(JP);
        return PP
      }(): JP().captureStream(Math.max(1, Math.round(RP)))
    }
    var WP = RP(43148);
    let mP = !1;

    function OP(PP) {
      PP.holdInput(!1), (0, WP.e)(!1)
    }
    async function rP(PP) {
      var JP, RP;
      if ((0, WP.b)() || mP) return;
      const sP = PP();
      if (!sP) return;
      if (!(0, ZP.i)()) return void fP.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: nP.d.appCantSave.text,
        confirmText: "OK"
      });
      mP = !0;
      let SP = null;
      const GP = sP.playbackMarkInTick,
        {
          canIncludeUi: lP,
          includeUiDisabledReason: wP
        } = YP();
      try {
        SP = await async function(PP) {
          let {
            hasPlaybackMark: JP,
            canIncludeUi: RP,
            includeUiDisabledReason: AP
          } = PP;
          const sP = {
              options: null
            },
            SP = fP.NotificationProvider.showCustomPopup({
              body: PP => (0, zP.jsx)(HP, {
                hasPlaybackMark: JP,
                canIncludeUi: RP,
                includeUiDisabledReason: AP,
                selectionRef: sP,
                closePopup: PP
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await SP.getResult() ? null : sP.options
        }({
          hasPlaybackMark: null !== GP,
          canIncludeUi: lP,
          includeUiDisabledReason: wP
        })
      } finally {
        mP = !1
      }
      if (!SP) return;
      const IP = null !== (JP = null === (RP = sP.startFailure) || void 0 === RP ? void 0 : RP.call(sP)) && void 0 !== JP ? JP : null;
      if (null !== IP) return void fP.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: IP
      });
      if (! function(PP) {
          return !(0, WP.b)() && ((0, WP.e)(!0), PP.holdInput(!0), !0)
        }(sP)) return;
      let gP = null;
      try {
        gP = await iP(SP.includeUi, (() => sP.canvas()), sP.Ep)
      } catch (XP) {
        return console.error("Failed to create video stream for export", XP), OP(sP), void fP.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: XP instanceof Error ? XP.message : "Could not start capture."
        })
      }
      let yP = null;
      const pP = [];
      let xP = null,
        LP = null;
      try {
        var TP, hP, rP;
        yP = sP.playbackSpeed(), sP.closeViewer(), sP.setPlaybackSpeed(1), sP.pause(), sP.seekToTick(null !== GP && void 0 !== GP ? GP : 0);
        const PP = await async function() {
          const PP = DP.Howler.masterGain;
          if (!DP.Howler.ctx || !PP) return null;
          await DP.Howler.ctx.resume();
          const JP = DP.Howler.ctx.createMediaStreamDestination();
          PP.connect(JP), aP = JP;
          const [RP] = JP.stream.getAudioTracks();
          return null !== RP && void 0 !== RP ? RP : null
        }();
        LP = new MediaStream;
        for (const AP of gP.getVideoTracks()) LP.addTrack(AP);
        PP && LP.addTrack(PP);
        const JP = function(PP) {
          const JP = vP(jP(PP));
          if (!JP) throw new Error(`No MediaRecorder mime type available for ${PP}`);
          return JP
        }(SP.format);
        xP = new MediaRecorder(LP, {
          mimeType: JP,
          videoBitsPerSecond: 8e6
        }), xP.ondataavailable = PP => {
          PP.data.size > 0 && pP.push(PP.data)
        };
        const RP = new Promise((PP => {
          xP.onstop = () => {
            PP()
          }
        }));
        await (null === (TP = sP.seekSettled) || void 0 === TP ? void 0 : TP.call(sP));
        const [lP] = gP.getVideoTracks();
        xP.start(250), sP.play();
        const wP = await
        function(PP, JP, RP) {
          return new Promise((AP => {
            let fP = !1;
            const sP = PP => {
                fP || (fP = !0, GP(), JP.removeEventListener("ended", SP), AP(PP))
              },
              SP = () => {
                sP("captureLost")
              },
              GP = PP.watchPlayback((() => {
                PP.isPlaying() || sP("completed")
              }));
            JP.addEventListener("ended", SP), RP.onerror = () => {
              sP("recorderError")
            }, "ended" !== JP.readyState ? PP.isPlaying() || sP("completed") : sP("captureLost")
          }))
        }(sP, lP, xP);
        if (sP.pause(), "inactive" !== xP.state && xP.stop(), await RP, "captureLost" === wP) return void fP.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === wP) return void fP.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const IP = null !== (hP = null === (rP = sP.playbackFailure) || void 0 === rP ? void 0 : rP.call(sP)) && void 0 !== hP ? hP : null;
        if (null !== IP) return void fP.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${IP} Nothing was saved.`
        });
        const zP = new Blob(pP, {
          type: JP
        });
        zP.size > 0 ? (0, AP.e)(zP, function(PP, JP) {
          const RP = function(PP) {
            return "mp4" === PP ? "mp4" : "webm"
          }(JP);
          if (PP) return `${PP.replace(/\.bloxdreplay$/i,"")}.${RP}`;
          return `bloxd-replay-${Date.now()}.${RP}`
        }(sP.fileName(), SP.format)) : fP.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (XP) {
        console.error("Replay video export failed", XP), fP.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: XP instanceof Error ? XP.message : "Something went wrong while exporting."
        })
      } finally {
        if (xP && "inactive" !== xP.state) try {
          xP.stop()
        } catch (XP) {
          console.error("Failed to stop MediaRecorder", XP)
        }! function() {
          const PP = DP.Howler.masterGain;
          if (aP && PP) {
            try {
              PP.disconnect(aP)
            } catch (XP) {
              console.error("Failed to disconnect Howler export tee", XP)
            }
            aP = null
          } else aP = null
        }();
        for (const PP of gP.getTracks()) PP.stop();
        if (LP)
          for (const PP of LP.getTracks()) PP.stop();
        null !== yP && sP.setPlaybackSpeed(yP), sP.pause(), OP(sP), sP.reopenViewer()
      }
    }
  },
  6921: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Howl: () => fP.Howl,
      Howler: () => fP.Howler,
      howlerOutput: () => lP,
      howlerResumed: () => TP,
      musicOutput: () => ZP,
      readyAudioContext: () => aP,
      resumeHowler: () => DP,
      whenAudioOutput: () => pP
    });
    var AP, fP = RP(6930),
      sP = RP(5610),
      SP = RP(6333);
    const GP = fP.Howler,
      lP = GP;

    function wP() {
      var PP, JP;
      if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
      const RP = navigator.audioSession;
      let AP;
      "auto" === (null === RP || void 0 === RP ? void 0 : RP.type) && (RP.type = "ambient");
      try {
        AP = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const fP = AP.createGain();
      fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
    }
    GP._mobileUnloaded = !0;
    const IP = GP.volume.bind(fP.Howler);
    GP.volume = function() {
      return wP(), IP(...arguments)
    };
    const gP = GP.mute.bind(fP.Howler);
    GP.mute = PP => (wP(), gP(PP));
    const jP = fP.Howl.prototype,
      vP = jP.init;
    jP.init = function(PP) {
      return wP(), vP.call(this, PP)
    };
    let yP = [];
    const zP = GP._setup;

    function pP(PP) {
      GP.ctx && GP.masterGain ? PP() : yP.push(PP)
    }

    function xP() {
      for (; GP._html5AudioPool.length < GP.html5PoolSize;) {
        const PP = new Audio;
        PP._unlocked = !0, GP._releaseHtml5Audio(PP)
      }
      for (const JP of GP._howls)
        if (!JP._webAudio)
          for (const RP of JP._getSoundIds()) {
            var PP;
            const AP = null === (PP = JP._soundById(RP)) || void 0 === PP ? void 0 : PP._node;
            AP && !AP._unlocked && (AP._unlocked = !0, AP.load())
          }
    }
    GP._setup = function() {
      if (null === zP || void 0 === zP || zP.call(this), GP.ctx && GP.masterGain && yP.length > 0) {
        const JP = yP;
        yP = [];
        for (const RP of JP) try {
          RP()
        } catch (PP) {
          console.error("Audio output waiter failed", PP)
        }
      }
    }, (0, SP.k)() && (GP._unlockAudio = () => {
      const PP = GP.ctx;
      if (GP._audioUnlocked || !PP) return;
      GP.autoUnlock = !1;
      const JP = PP.createBuffer(1, 1, 22050);
      GP._scratchBuffer = JP;
      const RP = new AbortController;
      let AP = "afterPaint";
      const fP = () => {
          var AP;
          if (GP._audioUnlocked) return;
          null === (AP = GP._autoResume) || void 0 === AP || AP.call(GP);
          const fP = PP.createBufferSource();
          fP.buffer = JP, fP.connect(PP.destination), fP.start(0), PP.resume().catch((() => {})), fP.onended = () => {
            fP.disconnect(0), GP._audioUnlocked = !0, RP.abort();
            for (const PP of GP._howls) PP._emit("unlock")
          }
        },
        lP = () => {
          xP(), fP()
        },
        wP = JP => {
          if (xP(), "inTap" === AP) {
            if ("running" === PP.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), fP()
          } else "afterPaint" === AP && (AP = "queued", (0, sP.e)(JP.timeStamp, (() => {
            AP = "inTap", fP()
          })))
        };
      for (const sP of ["touchstart", "touchend"]) document.addEventListener(sP, lP, {
        capture: !0,
        signal: RP.signal
      });
      for (const sP of SP.c) document.addEventListener(sP, wP, {
        capture: !0,
        signal: RP.signal
      })
    });
    let LP = 0;
    const HP = null === (AP = GP._autoSuspend) || void 0 === AP ? void 0 : AP.bind(fP.Howler);

    function ZP() {
      aP();
      const {
        ctx: PP,
        masterGain: JP
      } = GP;
      return PP && JP ? {
        ctx: PP,
        destination: JP,
        holdAwake: PP => {
          var JP, RP;
          (LP += PP ? 1 : -1, PP) ? null === (JP = GP._autoResume) || void 0 === JP || JP.call(GP): null === (RP = GP._autoSuspend) || void 0 === RP || RP.call(GP)
        },
        sleep: () => {
          var JP;
          if (LP > 0 || "suspending" === GP.state || "running" !== PP.state) return;
          nP(), null === (JP = GP._autoSuspend) || void 0 === JP || JP.call(GP);
          const RP = GP._suspendTimer;
          if (null === RP || void 0 === RP) return;
          clearTimeout(RP), GP._suspendTimer = null, GP.state = "suspending";
          const AP = () => {
            var PP, JP;
            (GP.state = "suspended", GP._resumeAfterSuspend) && (delete GP._resumeAfterSuspend, null === (PP = GP._autoResume) || void 0 === PP || PP.call(GP), null === (JP = GP._autoSuspend) || void 0 === JP || JP.call(GP))
          };
          PP.suspend().then(AP, AP)
        },
        wake: DP
      } : null
    }

    function nP() {
      GP._suspendTimer && (clearTimeout(GP._suspendTimer), GP._suspendTimer = null)
    }

    function DP() {
      const PP = GP.ctx;
      if (PP && "running" !== PP.state) {
        if ("suspending" === GP.state) return GP._resumeAfterSuspend = !0, void PP.resume().catch((() => {}));
        nP(), PP.resume().then(hP, (() => {}))
      }
    }

    function TP() {
      "suspending" !== GP.state ? hP() : GP._resumeAfterSuspend = !0
    }

    function hP() {
      var PP;
      GP.state = "running";
      for (const JP of GP._howls) JP._emit("resume");
      null === (PP = GP._autoSuspend) || void 0 === PP || PP.call(GP)
    }

    function aP() {
      var PP;
      (GP.volume(), GP.ctx && GP.autoUnlock) && (null === (PP = GP._unlockAudio) || void 0 === PP || PP.call(GP))
    }
    HP && (GP._autoSuspend = () => LP > 0 ? fP.Howler : HP())
  },
  55233: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      e: () => fP
    });
    const AP = ["recording", "freecam", "keyframe"];

    function fP() {
      const PP = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(PP[1]) << 32n | BigInt(PP[0])
    }
  },
  68213: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      HOLD_TIMEOUT_MS: () => wP,
      ReplayViewer: () => gP
    });
    var AP = RP(11319),
      fP = RP(40852),
      sP = RP(40834),
      SP = RP(40867),
      GP = RP(6846),
      lP = RP(55233);
    const wP = 1e4,
      IP = new Set(["xy"]);
    class gP {
      constructor(PP) {
        var JP;
        this.deps = PP, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (JP = PP.now) && void 0 !== JP ? JP : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== GP.id.None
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
        return this.cropping ? AP.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(PP, JP) {
        var RP, sP, SP, lP;
        const {
          client: wP
        } = this.deps;
        if (!this.playback) {
          if (!wP.setPlayback(!0)) throw new Error(AP.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const IP = this.epoch;
        let gP;
        try {
          gP = await wP.open(PP, (() => (0, fP.b)(PP, JP)))
        } finally {
          this.loadingOpens--
        }
        if (IP !== this.epoch && "reloading" !== gP) throw new Error(AP.d.coreStopped.text);
        if ("opening" !== gP) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const PP = function(PP) {
            switch (PP) {
              case "reloading":
                return null;
              case "stopped":
              case GP.ad.ModuleTrap:
                return AP.d.coreStopped;
              case GP.ad.ModuleLoad:
                return AP.d.viewerLoadFailed;
              case GP.ad.TooLarge:
                return AP.d.cantOpen
            }
          }(gP);
          if (null === PP) return;
          throw new Error(PP.text)
        }
        return this.rejectSave(new Error(AP.d.saveClosed.text)), this.fileName = null !== (RP = null !== (sP = JP.fileName) && void 0 !== sP ? sP : null === (SP = JP.fileHandle) || void 0 === SP ? void 0 : SP.name) && void 0 !== RP ? RP : null, this.fileHandle = null !== (lP = JP.fileHandle) && void 0 !== lP ? lP : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((PP, JP) => {
          this.pendingOpen = {
            resolve: PP,
            reject: JP
          }
        }))
      }
      play() {
        this.holds.has("xy") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("xy")
      }
      seek(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = this.lastView;
        null !== RP && (JP || PP < RP.cg) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(PP, JP)
      }
      setSpeed(PP) {
        this.deps.client.setSpeed(PP)
      }
      setCameraMode(PP) {
        this.deps.client.setCameraMode(PP)
      }
      cycleCameraMode() {
        const PP = this.lastView;
        null !== PP && PP.state !== GP.id.None && this.setCameraMode(lP.b[(lP.b.indexOf(PP.cameraMode) + 1) % lP.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(PP) {
        this.edited(this.deps.client.setKeyframe(PP))
      }
      moveKeyframe(PP, JP) {
        this.edited(this.deps.client.moveKeyframe(PP, JP))
      }
      deleteKeyframes(PP, JP) {
        this.edited(this.deps.client.deleteKeyframes(PP, JP))
      }
      setMark(PP) {
        this.edited(this.deps.client.setMark(PP))
      }
      crop(PP, JP) {
        return !(JP <= PP) && (null !== this.pendingSave ? (this.deps.notify(AP.d.saveBusy), !1) : !!this.deps.client.crop(PP, JP) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(AP.d.saveBusy.text)) : new Promise(((PP, JP) => {
          const RP = {
            resolve: PP,
            reject: JP
          };
          this.pendingSave = RP, this.editsAtSave = this.edits, this.deps.client.save((0, lP.e)()).then((PP => {
            this.pendingSave === RP && this.saveStarted(PP)
          }), (PP => {
            this.pendingSave === RP && this.rejectSave(PP instanceof Error ? PP : new Error(String(PP)))
          }))
        }))
      }
      saveStarted(PP) {
        switch (PP) {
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
      markSaved(PP, JP) {
        var RP, AP;
        this.fileHandle = PP, this.fileName = null !== (RP = null !== (AP = null === PP || void 0 === PP ? void 0 : PP.name) && void 0 !== AP ? AP : JP) && void 0 !== RP ? RP : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(AP.d.coreStopped.text)), this.rejectSave(new Error(AP.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var PP, JP, RP;
        const AP = this.deps.client.view(),
          fP = AP !== this.lastView;
        this.lastView = AP, this.opening && null !== AP && AP.state !== GP.id.None && AP.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, SP.e)()), this.cropAsked ? (this.cropAsked = !1, null !== AP && AP.state === GP.id.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== AP && AP.state !== GP.id.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const sP = 0 === this.settleFrames && 0 === (null !== (PP = null === (JP = (RP = this.deps).meshPending) || void 0 === JP ? void 0 : JP.call(RP)) && void 0 !== PP ? PP : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && sP && this.release("opening"), this.holds.has("seek") && sP && this.release("seek"), this.holds.has("crop") && !this.cropRunning && sP && this.release("crop");
        const lP = this.now();
        for (const [SP, GP] of this.holds) !IP.has(SP) && lP - GP >= wP && this.release(SP);
        this.saveRefused && !this.cropping && this.saveFailed(!1), fP && this.deps.onChange()
      }
      cropped() {
        (0, SP.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(PP) {
        switch (PP.reason) {
          case GP.ad.TooLarge:
            break;
          case GP.ad.Open:
          case GP.ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const JP = (0, sP.h)(PP.version) ? AP.d.replayTooOld : AP.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(JP), this.settleOpen(new Error(JP.text));
            break
          }
          case GP.ad.Crop:
            if (PP.code === GP.Zc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(AP.d.cropFailed);
            break;
          case GP.ad.ModuleTrap:
          case GP.ad.ModuleLoad:
          case GP.ad.Port:
            this.moduleEnded(PP.reason === GP.ad.ModuleTrap ? AP.d.coreStopped : AP.d.cantOpen);
            break;
          case GP.ad.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${PP.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(PP) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(PP), this.settleOpen(new Error(PP.text))
      }
      saveDone(PP) {
        const JP = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JP || void 0 === JP || JP.resolve(PP)
      }
      saveFailed(PP) {
        this.rejectSave(new Error(PP ? AP.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(PP) {
        PP && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(AP.d.cropBusy.text)) : this.deps.notify(AP.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(PP) {
        const JP = this.pendingOpen;
        this.pendingOpen = null, null === PP ? null === JP || void 0 === JP || JP.resolve() : null === JP || void 0 === JP || JP.reject(PP)
      }
      rejectSave(PP) {
        const JP = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === JP || void 0 === JP || JP.reject(PP)
      }
      hold(PP) {
        const JP = 0 === this.holds.size;
        this.holds.set(PP, this.now()), JP && this.deps.setHoldDraws(!0)
      }
      release(PP) {
        this.holds.delete(PP) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  68211: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      MESH_TAIL_MS: () => wP,
      PLAY_START_TIMEOUT_MS: () => GP,
      startWasmReplayVideoExport: () => gP
    });
    var AP = RP(43321),
      fP = RP(68213),
      sP = RP(6846),
      SP = RP(3838);
    const GP = fP.HOLD_TIMEOUT_MS + 5e3,
      lP = 50,
      wP = 200;

    function IP(PP) {
      var JP;
      return (null === (JP = PP.view) || void 0 === JP ? void 0 : JP.state) === sP.id.Cropping || PP.held.includes("crop")
    }

    function gP(PP) {
      return (0, AP.b)((() => function(PP) {
        var JP, RP, AP, fP, gP, jP;
        const vP = PP.viewer(),
          yP = null !== (JP = null === vP || void 0 === vP ? void 0 : vP.view) && void 0 !== JP ? JP : null,
          zP = PP.canvas();
        if (!vP || !yP || yP.state === sP.id.None || 0 === yP.totalTicks || !zP || IP(vP)) return null;
        const pP = null !== (RP = PP.now) && void 0 !== RP ? RP : () => performance.now(),
          xP = vP.id,
          LP = () => {
            const JP = PP.viewer();
            return JP === vP && JP.id === xP && JP.isOpen ? JP : null
          },
          HP = Math.min(null !== (AP = null === (fP = yP.mark) || void 0 === fP ? void 0 : fP.outTick) && void 0 !== AP ? AP : 1 / 0, yP.totalTicks - 1);
        let ZP = null,
          nP = !1;
        const DP = () => {
          var PP, JP;
          return (null === (PP = LP()) || void 0 === PP || null === (JP = PP.view) || void 0 === JP ? void 0 : JP.state) === sP.id.Playing
        };
        return {
          Ep: sP.wd,
          playbackMarkInTick: null !== (gP = null === (jP = yP.mark) || void 0 === jP ? void 0 : jP.inTick) && void 0 !== gP ? gP : null,
          startFailure: () => {
            const PP = LP();
            return null === PP ? "Another replay opened. Export it again from there." : IP(PP) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var PP, JP;
            return null !== (PP = null === (JP = LP()) || void 0 === JP ? void 0 : JP.fileName) && void 0 !== PP ? PP : null
          },
          playbackSpeed: () => {
            var PP, JP, RP;
            return null !== (PP = null === (JP = LP()) || void 0 === JP || null === (RP = JP.view) || void 0 === RP ? void 0 : RP.speed) && void 0 !== PP ? PP : 1
          },
          setPlaybackSpeed: PP => {
            var JP;
            null === (JP = LP()) || void 0 === JP || JP.setSpeed(PP)
          },
          play: () => {
            var PP;
            nP = !1, ZP = pP(), null === (PP = LP()) || void 0 === PP || PP.play()
          },
          pause: () => {
            var PP;
            null === (PP = LP()) || void 0 === PP || PP.pause()
          },
          seekToTick: PP => {
            var JP;
            null === (JP = LP()) || void 0 === JP || JP.seek(PP, !0)
          },
          seekSettled: () => new Promise((PP => {
            const JP = setInterval((() => {
              const RP = LP();
              null === RP ? (clearInterval(JP), PP()) : RP.held.includes("seek") || (clearInterval(JP), setTimeout(PP, wP))
            }), lP)
          })),
          isPlaying: () => {
            var PP, JP, RP;
            return null !== ZP && null !== LP() && (!!DP() || !nP && (null !== (PP = null === (JP = LP()) || void 0 === JP || null === (RP = JP.view) || void 0 === RP ? void 0 : RP.cg) && void 0 !== PP ? PP : 0) < HP && pP() - ZP < GP)
          },
          watchPlayback: JP => {
            const RP = PP.watchViewer((() => {
                nP ||= null !== ZP && DP(), JP()
              })),
              AP = setTimeout(JP, GP + 1);
            return () => {
              clearTimeout(AP), RP()
            }
          },
          playbackFailure: () => {
            var PP, JP;
            const RP = LP();
            return null === RP ? "The replay closed before the video finished." : (null !== (PP = null === (JP = RP.view) || void 0 === JP ? void 0 : JP.cg) && void 0 !== PP ? PP : 0) >= HP ? null : nP ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => zP,
          closeViewer: () => {
            PP.requestViewer("close")
          },
          reopenViewer: () => {
            PP.requestViewer("open")
          },
          holdInput: SP.f
        }
      }(PP)))
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);