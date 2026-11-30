export const id = 80;
export const ids = [74, 80, 111];
export const modules = {
  39039: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => cC,
      f: () => hC
    });
    var oC = lC(702),
      aC = lC(46),
      PC = lC(10340);
    const AC = "replayFileKeptForReload",
      KC = "replayFileKeptForReloadAt",
      LC = "replayFileKeptForReloadTab",
      vC = 3e5,
      bC = 5e3;
    async function cC(CC, DC) {
      const lC = Date.now(),
        PC = {
          at: lC,
          bytes: CC,
          source: DC
        },
        vC = await Promise.race([(async () => await aC.h.setItem(KC, lC) && aC.h.setItem(AC, PC))(), (0, oC.Y)(bC).then((() => !1))]);
      vC || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const cC = {
        at: lC,
        pb: vC
      };
      aC.m.setItem(LC, cC)
    }
    async function hC() {
      var CC;
      const DC = aC.m.getItem(LC);
      null !== DC && aC.m.removeItem(LC);
      const lC = Date.now(),
        oC = await aC.h.getItem(KC),
        bC = null !== DC && lC - DC.at <= vC,
        cC = null !== DC && oC === DC.at;
      let hC = null;
      if (null !== oC && (cC || ("number" !== typeof oC || lC - oC > vC)) && (hC = bC && cC && DC.pb ? await aC.h.getItem(AC) : null, await Promise.all([aC.h.removeItem(KC), aC.h.removeItem(AC)])), !bC) return null;
      if ((null === (CC = hC) || void 0 === CC ? void 0 : CC.at) !== DC.at) throw new Error(PC.d.replayNotKept.text);
      return {
        bytes: hC.bytes,
        source: hC.source
      }
    }
  },
  39024: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      f: () => PC,
      i: () => aC
    });
    const oC = [9];

    function aC(CC) {
      return oC.includes(CC)
    }

    function PC(CC) {
      return null !== CC && CC >= 3 && CC < oC[0]
    }
  },
  10340: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      h: () => vC,
      k: () => bC,
      n: () => LC
    });
    var oC = lC(29);
    const aC = 1500,
      PC = 1e3,
      AC = {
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
      KC = new Set(Object.values(AC).filter((CC => "Error" === CC.type)).map((CC => CC.text)));

    function LC(CC) {
      return CC instanceof Error && KC.has(CC.message) ? CC.message : void 0
    }

    function vC(CC) {
      oC.h.zb("hideBottomMessage", CC.text)
    }

    function bC(CC) {
      var DC;
      const lC = null !== (DC = CC.timeoutMs) && void 0 !== DC ? DC : "Error" === CC.type ? aC : PC;
      oC.h.zb("showBottomMessage", {
        message: CC.text,
        timeoutLength: lC,
        type: CC.type
      })
    }
  },
  39052: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      f: () => aC
    });
    const oC = "data-replay-ui-active",
      aC = [{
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
  39061: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC,
      g: () => cC,
      i: () => bC
    });
    var oC = lC(22),
      aC = lC(29),
      PC = lC(39052);

    function AC() {
      const CC = {};
      for (const {
          group: DC
        }
        of PC.f) CC[DC] = !0;
      return CC
    }
    let KC = AC();

    function LC() {
      aC.h.zb("replayViewer|uiVisibilityChanged")
    }

    function vC() {
      return KC
    }

    function bC(CC, DC) {
      KC[CC] !== DC && (KC = {
        ...KC,
        [CC]: DC
      }, "nametag" === CC && oC.e.set({
        areNametagsHidden: !DC
      }), LC())
    }

    function cC() {
      KC = AC(), oC.e.set({
        areNametagsHidden: !1
      }), LC()
    }
  },
  41373: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => ZC
    });
    var oC = lC(2022),
      aC = lC(1607),
      PC = lC(81),
      AC = lC(1214),
      KC = lC.n(AC),
      LC = lC(1700),
      vC = lC(125);
    const bC = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      cC = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function hC(CC) {
      return "webm" === CC ? bC : cC
    }

    function kC(CC) {
      for (const DC of CC)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(DC)) return DC;
      return null
    }

    function QC(CC) {
      return null !== kC(hC(CC))
    }
    var rC = lC(1431);
    const yC = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function iC() {
      return QC("webm") ? "webm" : QC("mp4") ? "mp4" : "webm"
    }

    function XC(CC) {
      let {
        cards: DC
      } = CC;
      return (0, rC.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: DC.map((CC => (0, rC.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, rC.jsx)("div", {
            className: KC()("ReplayVideoExportOptionCard", {
              Selected: CC.selected,
              Disabled: CC.disabled
            }),
            onClick: () => {
              CC.disabled || CC.onSelect()
            },
            children: (0, rC.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, rC.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: CC.label
              }), (0, rC.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: CC.description
              })]
            })
          }), CC.disabled && CC.disabledReason && (0, rC.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: CC.disabledReason
          })]
        }, CC.id)))
      })
    }
    const RC = (0, PC.memo)((function(CC) {
      let {
        hasPlaybackMark: DC,
        canIncludeUi: lC,
        includeUiDisabledReason: oC,
        selectionRef: aC,
        closePopup: AC
      } = CC;
      const KC = QC("webm") || QC("mp4"),
        [bC, cC] = (0, PC.useState)(iC),
        [hC, kC] = (0, PC.useState)(lC),
        RC = KC && QC(bC);
      if (!KC) {
        const CC = (0, vC.isMobile)() ? "screen recording" : "OBS";
        return (0, rC.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, rC.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, rC.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${CC}.`
          }), (0, rC.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, rC.jsx)(LC.J, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                aC.options = null, AC()
              },
              children: "Close"
            })
          })]
        })
      }
      const EC = DC ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        xC = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !hC,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            kC(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: hC,
          disabled: !lC,
          disabledReason: oC,
          onSelect: () => {
            kC(!0)
          }
        }],
        nC = yC.map((CC => {
          const DC = QC(CC.id);
          return {
            id: CC.id,
            label: CC.label,
            description: CC.description,
            selected: bC === CC.id,
            disabled: !DC,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              cC(CC.id)
            }
          }
        }));
      return (0, rC.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, rC.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, rC.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: EC
        }), (0, rC.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, rC.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, rC.jsx)(XC, {
            cards: xC
          })]
        }), (0, rC.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, rC.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, rC.jsx)(XC, {
            cards: nC
          })]
        }), (0, rC.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, rC.jsx)(LC.k, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !RC,
            onClick: () => {
              aC.options = {
                format: bC,
                includeUi: lC && hC
              }, AC()
            },
            children: "Export"
          }), (0, rC.jsx)(LC.J, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              aC.options = null, AC()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var EC = lC(5990),
      xC = lC(39052),
      nC = lC(39061);
    let wC = null;

    function uC() {
      return function() {
        const CC = (0, nC.d)();
        for (const {
            group: DC,
            dataAttr: lC
          }
          of xC.f)
          if (lC && CC[DC]) return !0;
        return !1
      }() ? function() {
        var CC;
        return "function" === typeof(null === (CC = navigator.mediaDevices) || void 0 === CC ? void 0 : CC.getDisplayMedia)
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
    async function jC(CC, DC, lC) {
      return CC ? async function() {
        const CC = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const DC of CC.getAudioTracks()) DC.stop(), CC.removeTrack(DC);
        return CC
      }(): DC().captureStream(Math.max(1, Math.round(lC)))
    }
    var SC = lC(41185);
    let BC = !1;

    function sC(CC) {
      CC.holdInput(!1), (0, SC.d)(!1)
    }
    async function ZC(CC) {
      var DC, lC;
      if ((0, SC.b)() || BC) return;
      const PC = CC();
      if (!PC) return;
      BC = !0;
      let AC = null;
      const KC = PC.playbackMarkInTick,
        {
          canIncludeUi: LC,
          includeUiDisabledReason: vC
        } = uC();
      try {
        AC = await async function(CC) {
          let {
            hasPlaybackMark: DC,
            canIncludeUi: lC,
            includeUiDisabledReason: oC
          } = CC;
          const PC = {
              options: null
            },
            AC = aC.NotificationProvider.showCustomPopup({
              body: CC => (0, rC.jsx)(RC, {
                hasPlaybackMark: DC,
                canIncludeUi: lC,
                includeUiDisabledReason: oC,
                selectionRef: PC,
                closePopup: CC
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await AC.getResult() ? null : PC.options
        }({
          hasPlaybackMark: null !== KC,
          canIncludeUi: LC,
          includeUiDisabledReason: vC
        })
      } finally {
        BC = !1
      }
      if (!AC) return;
      const bC = null !== (DC = null === (lC = PC.startFailure) || void 0 === lC ? void 0 : lC.call(PC)) && void 0 !== DC ? DC : null;
      if (null !== bC) return void aC.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: bC
      });
      if (! function(CC) {
          return !(0, SC.b)() && ((0, SC.d)(!0), CC.holdInput(!0), !0)
        }(PC)) return;
      let cC = null;
      try {
        cC = await jC(AC.includeUi, (() => PC.canvas()), PC.Yy)
      } catch (UC) {
        return console.error("Failed to create video stream for export", UC), sC(PC), void aC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: UC instanceof Error ? UC.message : "Could not start capture."
        })
      }
      let QC = null;
      const yC = [];
      let iC = null,
        XC = null;
      try {
        var xC, nC, ZC;
        QC = PC.playbackSpeed(), PC.closeViewer(), PC.setPlaybackSpeed(1), PC.pause(), PC.seekToTick(null !== KC && void 0 !== KC ? KC : 0);
        const CC = await async function() {
          const CC = EC.Howler.masterGain;
          if (!EC.Howler.ctx || !CC) return null;
          await EC.Howler.ctx.resume();
          const DC = EC.Howler.ctx.createMediaStreamDestination();
          CC.connect(DC), wC = DC;
          const [lC] = DC.stream.getAudioTracks();
          return null !== lC && void 0 !== lC ? lC : null
        }();
        XC = new MediaStream;
        for (const oC of cC.getVideoTracks()) XC.addTrack(oC);
        CC && XC.addTrack(CC);
        const DC = function(CC) {
          const DC = kC(hC(CC));
          if (!DC) throw new Error(`No MediaRecorder mime type available for ${CC}`);
          return DC
        }(AC.format);
        iC = new MediaRecorder(XC, {
          mimeType: DC,
          videoBitsPerSecond: 8e6
        }), iC.ondataavailable = CC => {
          CC.data.size > 0 && yC.push(CC.data)
        };
        const lC = new Promise((CC => {
          iC.onstop = () => {
            CC()
          }
        }));
        await (null === (xC = PC.seekSettled) || void 0 === xC ? void 0 : xC.call(PC));
        const [LC] = cC.getVideoTracks();
        iC.start(250), PC.play();
        const vC = await
        function(CC, DC, lC) {
          return new Promise((oC => {
            let aC = !1;
            const PC = CC => {
                aC || (aC = !0, KC(), DC.removeEventListener("ended", AC), oC(CC))
              },
              AC = () => {
                PC("captureLost")
              },
              KC = CC.watchPlayback((() => {
                CC.isPlaying() || PC("completed")
              }));
            DC.addEventListener("ended", AC), lC.onerror = () => {
              PC("recorderError")
            }, "ended" !== DC.readyState ? CC.isPlaying() || PC("completed") : PC("captureLost")
          }))
        }(PC, LC, iC);
        if (PC.pause(), "inactive" !== iC.state && iC.stop(), await lC, "captureLost" === vC) return void aC.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === vC) return void aC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const bC = null !== (nC = null === (ZC = PC.playbackFailure) || void 0 === ZC ? void 0 : ZC.call(PC)) && void 0 !== nC ? nC : null;
        if (null !== bC) return void aC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${bC} Nothing was saved.`
        });
        const rC = new Blob(yC, {
          type: DC
        });
        rC.size > 0 ? (0, oC.d)(rC, function(CC, DC) {
          const lC = function(CC) {
            return "mp4" === CC ? "mp4" : "webm"
          }(DC);
          if (CC) return `${CC.replace(/\.bloxdreplay$/i,"")}.${lC}`;
          return `bloxd-replay-${Date.now()}.${lC}`
        }(PC.fileName(), AC.format)) : aC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (UC) {
        console.error("Replay video export failed", UC), aC.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: UC instanceof Error ? UC.message : "Something went wrong while exporting."
        })
      } finally {
        if (iC && "inactive" !== iC.state) try {
          iC.stop()
        } catch (UC) {
          console.error("Failed to stop MediaRecorder", UC)
        }! function() {
          const CC = EC.Howler.masterGain;
          if (wC && CC) {
            try {
              CC.disconnect(wC)
            } catch (UC) {
              console.error("Failed to disconnect Howler export tee", UC)
            }
            wC = null
          } else wC = null
        }();
        for (const CC of cC.getTracks()) CC.stop();
        if (XC)
          for (const CC of XC.getTracks()) CC.stop();
        null !== QC && PC.setPlaybackSpeed(QC), PC.pause(), sC(PC), PC.reopenViewer()
      }
    }
  },
  5990: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Howl: () => aC.Howl,
      Howler: () => aC.Howler,
      musicOutput: () => yC,
      readyAudioContext: () => iC
    });
    var oC, aC = lC(5998),
      PC = lC(4928),
      AC = lC(5717);
    const KC = aC.Howler;

    function LC() {
      var CC, DC;
      if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
      const lC = navigator.audioSession;
      let oC;
      "auto" === (null === lC || void 0 === lC ? void 0 : lC.type) && (lC.type = "ambient");
      try {
        oC = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aC = oC.createGain();
      aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
    }
    KC._mobileUnloaded = !0;
    const vC = KC.volume.bind(aC.Howler);
    KC.volume = function() {
      return LC(), vC(...arguments)
    };
    const bC = KC.mute.bind(aC.Howler);
    KC.mute = CC => (LC(), bC(CC));
    const cC = aC.Howl.prototype,
      hC = cC.init;

    function kC() {
      for (; KC._html5AudioPool.length < KC.html5PoolSize;) {
        const CC = new Audio;
        CC._unlocked = !0, KC._releaseHtml5Audio(CC)
      }
      for (const DC of KC._howls)
        if (!DC._webAudio)
          for (const lC of DC._getSoundIds()) {
            var CC;
            const oC = null === (CC = DC._soundById(lC)) || void 0 === CC ? void 0 : CC._node;
            oC && !oC._unlocked && (oC._unlocked = !0, oC.load())
          }
    }
    cC.init = function(CC) {
      return LC(), hC.call(this, CC)
    }, (0, AC.f)() && (KC._unlockAudio = () => {
      const CC = KC.ctx;
      if (KC._audioUnlocked || !CC) return;
      KC.autoUnlock = !1;
      const DC = CC.createBuffer(1, 1, 22050);
      KC._scratchBuffer = DC;
      const lC = new AbortController;
      let oC = "afterPaint";
      const aC = () => {
          var oC;
          if (KC._audioUnlocked) return;
          null === (oC = KC._autoResume) || void 0 === oC || oC.call(KC);
          const aC = CC.createBufferSource();
          aC.buffer = DC, aC.connect(CC.destination), aC.start(0), CC.resume().catch((() => {})), aC.onended = () => {
            aC.disconnect(0), KC._audioUnlocked = !0, lC.abort();
            for (const CC of KC._howls) CC._emit("unlock")
          }
        },
        LC = () => {
          kC(), aC()
        },
        vC = DC => {
          if (kC(), "inTap" === oC) {
            if ("running" === CC.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aC()
          } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
            oC = "inTap", aC()
          })))
        };
      for (const PC of ["touchstart", "touchend"]) document.addEventListener(PC, LC, {
        capture: !0,
        signal: lC.signal
      });
      for (const PC of AC.b) document.addEventListener(PC, vC, {
        capture: !0,
        signal: lC.signal
      })
    });
    let QC = 0;
    const rC = null === (oC = KC._autoSuspend) || void 0 === oC ? void 0 : oC.bind(aC.Howler);

    function yC() {
      iC();
      const {
        ctx: CC,
        masterGain: DC
      } = KC;
      return CC && DC ? {
        ctx: CC,
        destination: DC,
        holdAwake: CC => {
          var DC, lC;
          (QC += CC ? 1 : -1, CC) ? null === (DC = KC._autoResume) || void 0 === DC || DC.call(KC): null === (lC = KC._autoSuspend) || void 0 === lC || lC.call(KC)
        },
        wake: () => {
          var DC;
          "running" !== CC.state && (null === (DC = KC._autoResume) || void 0 === DC || DC.call(KC), CC.resume().catch((() => {})))
        }
      } : null
    }

    function iC() {
      var CC;
      (KC.volume(), KC.ctx && KC.autoUnlock) && (null === (CC = KC._unlockAudio) || void 0 === CC || CC.call(KC))
    }
    rC && (KC._autoSuspend = () => QC > 0 ? aC.Howler : rC())
  },
  52453: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      e: () => aC
    });
    const oC = ["recording", "freecam", "keyframe"];

    function aC() {
      const CC = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(CC[1]) << 32n | BigInt(CC[0])
    }
  },
  65012: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      HOLD_TIMEOUT_MS: () => vC,
      ReplayViewer: () => cC
    });
    var oC = lC(10340),
      aC = lC(39039),
      PC = lC(39024),
      AC = lC(39061),
      KC = lC(5928),
      LC = lC(52453);
    const vC = 1e4,
      bC = new Set(["yQ"]);
    class cC {
      constructor(CC) {
        var DC;
        this.deps = CC, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (DC = CC.now) && void 0 !== DC ? DC : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== KC.od.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get eK() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? oC.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(CC, DC) {
        var lC, PC, AC, LC;
        const {
          client: vC
        } = this.deps;
        if (!this.playback) {
          if (!vC.setPlayback(!0)) throw new Error(oC.d.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const bC = this.epoch;
        let cC;
        try {
          cC = await vC.open(CC, (() => (0, aC.b)(CC, DC)))
        } finally {
          this.loadingOpens--
        }
        if (bC !== this.epoch && "reloading" !== cC) throw new Error(oC.d.coreStopped.text);
        if ("opening" !== cC) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const CC = function(CC) {
            switch (CC) {
              case "reloading":
                return null;
              case "stopped":
              case KC.cd.ModuleTrap:
                return oC.d.coreStopped;
              case KC.cd.ModuleLoad:
                return oC.d.viewerLoadFailed;
              case KC.cd.TooLarge:
                return oC.d.cantOpen
            }
          }(cC);
          if (null === CC) return;
          throw new Error(CC.text)
        }
        return this.rejectSave(new Error(oC.d.saveClosed.text)), this.fileName = null !== (lC = null !== (PC = DC.fileName) && void 0 !== PC ? PC : null === (AC = DC.fileHandle) || void 0 === AC ? void 0 : AC.name) && void 0 !== lC ? lC : null, this.fileHandle = null !== (LC = DC.fileHandle) && void 0 !== LC ? LC : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((CC, DC) => {
          this.pendingOpen = {
            resolve: CC,
            reject: DC
          }
        }))
      }
      play() {
        this.holds.has("yQ") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("yQ")
      }
      seek(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = this.lastView;
        null !== lC && (DC || CC < lC.jc) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(CC, DC)
      }
      setSpeed(CC) {
        this.deps.client.setSpeed(CC)
      }
      setCameraMode(CC) {
        this.deps.client.setCameraMode(CC)
      }
      cycleCameraMode() {
        const CC = this.lastView;
        null !== CC && CC.state !== KC.od.None && this.setCameraMode(LC.b[(LC.b.indexOf(CC.cameraMode) + 1) % LC.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(CC) {
        this.edited(this.deps.client.setKeyframe(CC))
      }
      moveKeyframe(CC, DC) {
        this.edited(this.deps.client.moveKeyframe(CC, DC))
      }
      deleteKeyframes(CC, DC) {
        this.edited(this.deps.client.deleteKeyframes(CC, DC))
      }
      setMark(CC) {
        this.edited(this.deps.client.setMark(CC))
      }
      crop(CC, DC) {
        return !(DC <= CC) && (null !== this.pendingSave ? (this.deps.notify(oC.d.saveBusy), !1) : !!this.deps.client.crop(CC, DC) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(oC.d.saveBusy.text)) : new Promise(((CC, DC) => {
          const lC = {
            resolve: CC,
            reject: DC
          };
          this.pendingSave = lC, this.editsAtSave = this.edits, this.deps.client.save((0, LC.e)()).then((CC => {
            this.pendingSave === lC && this.saveStarted(CC)
          }), (CC => {
            this.pendingSave === lC && this.rejectSave(CC instanceof Error ? CC : new Error(String(CC)))
          }))
        }))
      }
      saveStarted(CC) {
        switch (CC) {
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
      markSaved(CC, DC) {
        var lC, oC;
        this.fileHandle = CC, this.fileName = null !== (lC = null !== (oC = null === CC || void 0 === CC ? void 0 : CC.name) && void 0 !== oC ? oC : DC) && void 0 !== lC ? lC : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(oC.d.coreStopped.text)), this.rejectSave(new Error(oC.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var CC, DC, lC;
        const oC = this.deps.client.view(),
          aC = oC !== this.lastView;
        this.lastView = oC, this.opening && null !== oC && oC.state !== KC.od.None && oC.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, AC.g)()), this.cropAsked ? (this.cropAsked = !1, null !== oC && oC.state === KC.od.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== oC && oC.state !== KC.od.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const PC = 0 === this.settleFrames && 0 === (null !== (CC = null === (DC = (lC = this.deps).meshPending) || void 0 === DC ? void 0 : DC.call(lC)) && void 0 !== CC ? CC : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && PC && this.release("opening"), this.holds.has("seek") && PC && this.release("seek"), this.holds.has("crop") && !this.cropRunning && PC && this.release("crop");
        const LC = this.now();
        for (const [AC, KC] of this.holds) !bC.has(AC) && LC - KC >= vC && this.release(AC);
        this.saveRefused && !this.cropping && this.saveFailed(!1), aC && this.deps.onChange()
      }
      cropped() {
        (0, AC.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(CC) {
        switch (CC.reason) {
          case KC.cd.TooLarge:
            break;
          case KC.cd.Open:
          case KC.cd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const DC = (0, PC.f)(CC.version) ? oC.d.replayTooOld : oC.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(DC), this.settleOpen(new Error(DC.text));
            break
          }
          case KC.cd.Crop:
            if (CC.code === KC.$c.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(oC.d.cropFailed);
            break;
          case KC.cd.ModuleTrap:
          case KC.cd.ModuleLoad:
          case KC.cd.Port:
            this.moduleEnded(CC.reason === KC.cd.ModuleTrap ? oC.d.coreStopped : oC.d.cantOpen);
            break;
          case KC.cd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${CC.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(CC) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(CC), this.settleOpen(new Error(CC.text))
      }
      saveDone(CC) {
        const DC = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === DC || void 0 === DC || DC.resolve(CC)
      }
      saveFailed(CC) {
        this.rejectSave(new Error(CC ? oC.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(CC) {
        CC && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(oC.d.cropBusy.text)) : this.deps.notify(oC.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(CC) {
        const DC = this.pendingOpen;
        this.pendingOpen = null, null === CC ? null === DC || void 0 === DC || DC.resolve() : null === DC || void 0 === DC || DC.reject(CC)
      }
      rejectSave(CC) {
        const DC = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === DC || void 0 === DC || DC.reject(CC)
      }
      hold(CC) {
        const DC = 0 === this.holds.size;
        this.holds.set(CC, this.now()), DC && this.deps.setHoldDraws(!0)
      }
      release(CC) {
        this.holds.delete(CC) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65008: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      MESH_TAIL_MS: () => vC,
      PLAY_START_TIMEOUT_MS: () => KC,
      startWasmReplayVideoExport: () => cC
    });
    var oC = lC(41373),
      aC = lC(65012),
      PC = lC(5928),
      AC = lC(3545);
    const KC = aC.HOLD_TIMEOUT_MS + 5e3,
      LC = 50,
      vC = 200;

    function bC(CC) {
      var DC;
      return (null === (DC = CC.view) || void 0 === DC ? void 0 : DC.state) === PC.od.Cropping || CC.eK.includes("crop")
    }

    function cC(CC) {
      return (0, oC.e)((() => function(CC) {
        var DC, lC, oC, aC, cC, hC;
        const kC = CC.viewer(),
          QC = null !== (DC = null === kC || void 0 === kC ? void 0 : kC.view) && void 0 !== DC ? DC : null,
          rC = CC.canvas();
        if (!kC || !QC || QC.state === PC.od.None || 0 === QC.totalTicks || !rC || bC(kC)) return null;
        const yC = null !== (lC = CC.now) && void 0 !== lC ? lC : () => performance.now(),
          iC = kC.id,
          XC = () => {
            const DC = CC.viewer();
            return DC === kC && DC.id === iC && DC.isOpen ? DC : null
          },
          RC = Math.min(null !== (oC = null === (aC = QC.mark) || void 0 === aC ? void 0 : aC.outTick) && void 0 !== oC ? oC : 1 / 0, QC.totalTicks - 1);
        let EC = null,
          xC = !1;
        const nC = () => {
          var CC, DC;
          return (null === (CC = XC()) || void 0 === CC || null === (DC = CC.view) || void 0 === DC ? void 0 : DC.state) === PC.od.Playing
        };
        return {
          Yy: PC.Gd,
          playbackMarkInTick: null !== (cC = null === (hC = QC.mark) || void 0 === hC ? void 0 : hC.inTick) && void 0 !== cC ? cC : null,
          startFailure: () => {
            const CC = XC();
            return null === CC ? "Another replay opened. Export it again from there." : bC(CC) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var CC, DC;
            return null !== (CC = null === (DC = XC()) || void 0 === DC ? void 0 : DC.fileName) && void 0 !== CC ? CC : null
          },
          playbackSpeed: () => {
            var CC, DC, lC;
            return null !== (CC = null === (DC = XC()) || void 0 === DC || null === (lC = DC.view) || void 0 === lC ? void 0 : lC.speed) && void 0 !== CC ? CC : 1
          },
          setPlaybackSpeed: CC => {
            var DC;
            null === (DC = XC()) || void 0 === DC || DC.setSpeed(CC)
          },
          play: () => {
            var CC;
            xC = !1, EC = yC(), null === (CC = XC()) || void 0 === CC || CC.play()
          },
          pause: () => {
            var CC;
            null === (CC = XC()) || void 0 === CC || CC.pause()
          },
          seekToTick: CC => {
            var DC;
            null === (DC = XC()) || void 0 === DC || DC.seek(CC, !0)
          },
          seekSettled: () => new Promise((CC => {
            const DC = setInterval((() => {
              const lC = XC();
              null === lC ? (clearInterval(DC), CC()) : lC.eK.includes("seek") || (clearInterval(DC), setTimeout(CC, vC))
            }), LC)
          })),
          isPlaying: () => {
            var CC, DC, lC;
            return null !== EC && null !== XC() && (!!nC() || !xC && (null !== (CC = null === (DC = XC()) || void 0 === DC || null === (lC = DC.view) || void 0 === lC ? void 0 : lC.jc) && void 0 !== CC ? CC : 0) < RC && yC() - EC < KC)
          },
          watchPlayback: DC => {
            const lC = CC.watchViewer((() => {
                xC ||= null !== EC && nC(), DC()
              })),
              oC = setTimeout(DC, KC + 1);
            return () => {
              clearTimeout(oC), lC()
            }
          },
          playbackFailure: () => {
            var CC, DC;
            const lC = XC();
            return null === lC ? "The replay closed before the video finished." : (null !== (CC = null === (DC = lC.view) || void 0 === DC ? void 0 : DC.jc) && void 0 !== CC ? CC : 0) >= RC ? null : xC ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => rC,
          closeViewer: () => {
            CC.requestViewer("close")
          },
          reopenViewer: () => {
            CC.requestViewer("open")
          },
          holdInput: AC.e
        }
      }(CC)))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);