export const id = 83;
export const ids = [77, 83, 116];
export const modules = {
  36414: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      h: () => IV,
      j: () => gV,
      m: () => jV,
      n: () => SV
    });
    var tV = PV(112),
      pV = PV(2082);
    const fV = ".bloxdreplay",
      IV = "application/octet-stream";

    function SV() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${fV}`
    }

    function gV() {
      return !(0, tV.isMobileApp)()
    }

    function jV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SV();
      return (0, pV.d)(new Blob([VV], {
        type: IV
      }), XV), XV
    }
  },
  39865: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV,
      e: () => bV
    });
    var tV = PV(674),
      pV = PV(42),
      fV = PV(10712);
    const IV = "replayFileKeptForReload",
      SV = "replayFileKeptForReloadAt",
      gV = "replayFileKeptForReloadTab",
      jV = 3e5,
      ZV = 5e3;
    async function cV(VV, XV) {
      const PV = Date.now(),
        fV = {
          at: PV,
          bytes: VV,
          source: XV
        },
        jV = await Promise.race([(async () => await pV.i.setItem(SV, PV) && pV.i.setItem(IV, fV))(), (0, tV.U)(ZV).then((() => !1))]);
      jV || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const cV = {
        at: PV,
        Pc: jV
      };
      pV.p.setItem(gV, cV)
    }
    async function bV() {
      var VV;
      const XV = pV.p.getItem(gV);
      null !== XV && pV.p.removeItem(gV);
      const PV = Date.now(),
        tV = await pV.i.getItem(SV),
        ZV = null !== XV && PV - XV.at <= jV,
        cV = null !== XV && tV === XV.at;
      let bV = null;
      if (null !== tV && (cV || ("number" !== typeof tV || PV - tV > jV)) && (bV = ZV && cV && XV.Pc ? await pV.i.getItem(IV) : null, await Promise.all([pV.i.removeItem(SV), pV.i.removeItem(IV)])), !ZV) return null;
      if ((null === (VV = bV) || void 0 === VV ? void 0 : VV.at) !== XV.at) throw new Error(fV.e.replayNotKept.text);
      return {
        bytes: bV.bytes,
        source: bV.source
      }
    }
  },
  39848: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      e: () => fV,
      h: () => pV
    });
    const tV = [9];

    function pV(VV) {
      return tV.includes(VV)
    }

    function fV(VV) {
      return null !== VV && VV >= 3 && VV < tV[0]
    }
  },
  10712: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      i: () => jV,
      m: () => ZV,
      o: () => gV
    });
    var tV = PV(32);
    const pV = 1500,
      fV = 1e3,
      IV = {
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
      SV = new Set(Object.values(IV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));

    function gV(VV) {
      return VV instanceof Error && SV.has(VV.message) ? VV.message : void 0
    }

    function jV(VV) {
      tV.j.mZ("hideBottomMessage", VV.text)
    }

    function ZV(VV) {
      var XV;
      const PV = null !== (XV = VV.timeoutMs) && void 0 !== XV ? XV : "Error" === VV.type ? pV : fV;
      tV.j.mZ("showBottomMessage", {
        message: VV.text,
        timeoutLength: PV,
        type: VV.type
      })
    }
  },
  39877: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV,
      g: () => pV
    });
    const tV = "data-replay-ui-active",
      pV = [{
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
  39886: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      f: () => cV,
      i: () => ZV
    });
    var tV = PV(24),
      pV = PV(32),
      fV = PV(39877);

    function IV() {
      const VV = {};
      for (const {
          group: XV
        }
        of fV.g) VV[XV] = !0;
      return VV
    }
    let SV = IV();

    function gV() {
      pV.j.mZ("replayViewer|uiVisibilityChanged")
    }

    function jV() {
      return SV
    }

    function ZV(VV, XV) {
      SV[VV] !== XV && (SV = {
        ...SV,
        [VV]: XV
      }, "nametag" === VV && tV.b.set({
        areNametagsHidden: !XV
      }), gV())
    }

    function cV() {
      SV = IV(), tV.b.set({
        areNametagsHidden: !1
      }), gV()
    }
  },
  42206: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => aV
    });
    var tV = PV(2082),
      pV = PV(1634),
      fV = PV(70),
      IV = PV(1250),
      SV = PV.n(IV),
      gV = PV(1736),
      jV = PV(112);
    const ZV = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      cV = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function bV(VV) {
      return "webm" === VV ? ZV : cV
    }

    function kV(VV) {
      for (const XV of VV)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(XV)) return XV;
      return null
    }

    function LV(VV) {
      return null !== kV(bV(VV))
    }
    var TV = PV(1452);
    const wV = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function nV() {
      return LV("webm") ? "webm" : LV("mp4") ? "mp4" : "webm"
    }

    function eV(VV) {
      let {
        cards: XV
      } = VV;
      return (0, TV.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: XV.map((VV => (0, TV.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, TV.jsx)("div", {
            className: SV()("ReplayVideoExportOptionCard", {
              Selected: VV.selected,
              Disabled: VV.disabled
            }),
            onClick: () => {
              VV.disabled || VV.onSelect()
            },
            children: (0, TV.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, TV.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: VV.label
              }), (0, TV.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: VV.description
              })]
            })
          }), VV.disabled && VV.disabledReason && (0, TV.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: VV.disabledReason
          })]
        }, VV.id)))
      })
    }
    const sV = (0, fV.memo)((function(VV) {
      let {
        hasPlaybackMark: XV,
        canIncludeUi: PV,
        includeUiDisabledReason: tV,
        selectionRef: pV,
        closePopup: IV
      } = VV;
      const SV = LV("webm") || LV("mp4"),
        [ZV, cV] = (0, fV.useState)(nV),
        [bV, kV] = (0, fV.useState)(PV),
        sV = SV && LV(ZV);
      if (!SV) {
        const VV = (0, jV.isMobile)() ? "screen recording" : "OBS";
        return (0, TV.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, TV.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, TV.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${VV}.`
          }), (0, TV.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, TV.jsx)(gV.I, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                pV.options = null, IV()
              },
              children: "Close"
            })
          })]
        })
      }
      const YV = XV ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        UV = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !bV,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            kV(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: bV,
          disabled: !PV,
          disabledReason: tV,
          onSelect: () => {
            kV(!0)
          }
        }],
        CV = wV.map((VV => {
          const XV = LV(VV.id);
          return {
            id: VV.id,
            label: VV.label,
            description: VV.description,
            selected: ZV === VV.id,
            disabled: !XV,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              cV(VV.id)
            }
          }
        }));
      return (0, TV.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, TV.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, TV.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: YV
        }), (0, TV.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, TV.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, TV.jsx)(eV, {
            cards: UV
          })]
        }), (0, TV.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, TV.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, TV.jsx)(eV, {
            cards: CV
          })]
        }), (0, TV.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, TV.jsx)(gV.k, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !sV,
            onClick: () => {
              pV.options = {
                format: ZV,
                includeUi: PV && bV
              }, IV()
            },
            children: "Export"
          }), (0, TV.jsx)(gV.I, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              pV.options = null, IV()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var YV = PV(36414),
      UV = PV(10712),
      CV = PV(6303),
      lV = PV(39877),
      EV = PV(39886);
    let OV = null;

    function FV() {
      return function() {
        const VV = (0, EV.d)();
        for (const {
            group: XV,
            dataAttr: PV
          }
          of lV.g)
          if (PV && VV[XV]) return !0;
        return !1
      }() ? function() {
        var VV;
        return "function" === typeof(null === (VV = navigator.mediaDevices) || void 0 === VV ? void 0 : VV.getDisplayMedia)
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
    async function KV(VV, XV, PV) {
      return VV ? async function() {
        const VV = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const XV of VV.getAudioTracks()) XV.stop(), VV.removeTrack(XV);
        return VV
      }(): XV().captureStream(Math.max(1, Math.round(PV)))
    }
    var rV = PV(42032);
    let WV = !1;

    function dV(VV) {
      VV.holdInput(!1), (0, rV.f)(!1)
    }
    async function aV(VV) {
      var XV, PV;
      if ((0, rV.d)() || WV) return;
      const fV = VV();
      if (!fV) return;
      if (!(0, YV.j)()) return void pV.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: UV.e.appCantSave.text,
        confirmText: "OK"
      });
      WV = !0;
      let IV = null;
      const SV = fV.playbackMarkInTick,
        {
          canIncludeUi: gV,
          includeUiDisabledReason: jV
        } = FV();
      try {
        IV = await async function(VV) {
          let {
            hasPlaybackMark: XV,
            canIncludeUi: PV,
            includeUiDisabledReason: tV
          } = VV;
          const fV = {
              options: null
            },
            IV = pV.NotificationProvider.showCustomPopup({
              body: VV => (0, TV.jsx)(sV, {
                hasPlaybackMark: XV,
                canIncludeUi: PV,
                includeUiDisabledReason: tV,
                selectionRef: fV,
                closePopup: VV
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await IV.getResult() ? null : fV.options
        }({
          hasPlaybackMark: null !== SV,
          canIncludeUi: gV,
          includeUiDisabledReason: jV
        })
      } finally {
        WV = !1
      }
      if (!IV) return;
      const ZV = null !== (XV = null === (PV = fV.startFailure) || void 0 === PV ? void 0 : PV.call(fV)) && void 0 !== XV ? XV : null;
      if (null !== ZV) return void pV.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: ZV
      });
      if (! function(VV) {
          return !(0, rV.d)() && ((0, rV.f)(!0), VV.holdInput(!0), !0)
        }(fV)) return;
      let cV = null;
      try {
        cV = await KV(IV.includeUi, (() => fV.canvas()), fV.Mw)
      } catch (iV) {
        return console.error("Failed to create video stream for export", iV), dV(fV), void pV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: iV instanceof Error ? iV.message : "Could not start capture."
        })
      }
      let LV = null;
      const wV = [];
      let nV = null,
        eV = null;
      try {
        var lV, EV, aV;
        LV = fV.playbackSpeed(), fV.closeViewer(), fV.setPlaybackSpeed(1), fV.pause(), fV.seekToTick(null !== SV && void 0 !== SV ? SV : 0);
        const VV = await async function() {
          const VV = CV.Howler.masterGain;
          if (!CV.Howler.ctx || !VV) return null;
          await CV.Howler.ctx.resume();
          const XV = CV.Howler.ctx.createMediaStreamDestination();
          VV.connect(XV), OV = XV;
          const [PV] = XV.stream.getAudioTracks();
          return null !== PV && void 0 !== PV ? PV : null
        }();
        eV = new MediaStream;
        for (const tV of cV.getVideoTracks()) eV.addTrack(tV);
        VV && eV.addTrack(VV);
        const XV = function(VV) {
          const XV = kV(bV(VV));
          if (!XV) throw new Error(`No MediaRecorder mime type available for ${VV}`);
          return XV
        }(IV.format);
        nV = new MediaRecorder(eV, {
          mimeType: XV,
          videoBitsPerSecond: 8e6
        }), nV.ondataavailable = VV => {
          VV.data.size > 0 && wV.push(VV.data)
        };
        const PV = new Promise((VV => {
          nV.onstop = () => {
            VV()
          }
        }));
        await (null === (lV = fV.seekSettled) || void 0 === lV ? void 0 : lV.call(fV));
        const [gV] = cV.getVideoTracks();
        nV.start(250), fV.play();
        const jV = await
        function(VV, XV, PV) {
          return new Promise((tV => {
            let pV = !1;
            const fV = VV => {
                pV || (pV = !0, SV(), XV.removeEventListener("ended", IV), tV(VV))
              },
              IV = () => {
                fV("captureLost")
              },
              SV = VV.watchPlayback((() => {
                VV.isPlaying() || fV("completed")
              }));
            XV.addEventListener("ended", IV), PV.onerror = () => {
              fV("recorderError")
            }, "ended" !== XV.readyState ? VV.isPlaying() || fV("completed") : fV("captureLost")
          }))
        }(fV, gV, nV);
        if (fV.pause(), "inactive" !== nV.state && nV.stop(), await PV, "captureLost" === jV) return void pV.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === jV) return void pV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const ZV = null !== (EV = null === (aV = fV.playbackFailure) || void 0 === aV ? void 0 : aV.call(fV)) && void 0 !== EV ? EV : null;
        if (null !== ZV) return void pV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${ZV} Nothing was saved.`
        });
        const TV = new Blob(wV, {
          type: XV
        });
        TV.size > 0 ? (0, tV.d)(TV, function(VV, XV) {
          const PV = function(VV) {
            return "mp4" === VV ? "mp4" : "webm"
          }(XV);
          if (VV) return `${VV.replace(/\.bloxdreplay$/i,"")}.${PV}`;
          return `bloxd-replay-${Date.now()}.${PV}`
        }(fV.fileName(), IV.format)) : pV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (iV) {
        console.error("Replay video export failed", iV), pV.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: iV instanceof Error ? iV.message : "Something went wrong while exporting."
        })
      } finally {
        if (nV && "inactive" !== nV.state) try {
          nV.stop()
        } catch (iV) {
          console.error("Failed to stop MediaRecorder", iV)
        }! function() {
          const VV = CV.Howler.masterGain;
          if (OV && VV) {
            try {
              VV.disconnect(OV)
            } catch (iV) {
              console.error("Failed to disconnect Howler export tee", iV)
            }
            OV = null
          } else OV = null
        }();
        for (const VV of cV.getTracks()) VV.stop();
        if (eV)
          for (const VV of eV.getTracks()) VV.stop();
        null !== LV && fV.setPlaybackSpeed(LV), fV.pause(), dV(fV), fV.reopenViewer()
      }
    }
  },
  6303: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      Howl: () => pV.Howl,
      Howler: () => pV.Howler,
      musicOutput: () => sV,
      readyAudioContext: () => YV,
      whenAudioOutput: () => TV
    });
    var tV, pV = PV(6312),
      fV = PV(5249),
      IV = PV(5990);
    const SV = pV.Howler;

    function gV() {
      var VV, XV;
      if (SV.ctx || !SV.usingWebAudio || "undefined" === typeof AudioContext || !(0, IV.j)()) return;
      const PV = navigator.audioSession;
      let tV;
      "auto" === (null === PV || void 0 === PV ? void 0 : PV.type) && (PV.type = "ambient");
      try {
        tV = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const pV = tV.createGain();
      pV.gain.setValueAtTime(SV._muted ? 0 : null !== (VV = SV._volume) && void 0 !== VV ? VV : 1, tV.currentTime), pV.connect(tV.destination), SV.ctx = tV, SV.masterGain = pV, null === (XV = SV._setup) || void 0 === XV || XV.call(SV)
    }
    SV._mobileUnloaded = !0;
    const jV = SV.volume.bind(pV.Howler);
    SV.volume = function() {
      return gV(), jV(...arguments)
    };
    const ZV = SV.mute.bind(pV.Howler);
    SV.mute = VV => (gV(), ZV(VV));
    const cV = pV.Howl.prototype,
      bV = cV.init;
    cV.init = function(VV) {
      return gV(), bV.call(this, VV)
    };
    let kV = [];
    const LV = SV._setup;

    function TV(VV) {
      SV.ctx && SV.masterGain ? VV() : kV.push(VV)
    }

    function wV() {
      for (; SV._html5AudioPool.length < SV.html5PoolSize;) {
        const VV = new Audio;
        VV._unlocked = !0, SV._releaseHtml5Audio(VV)
      }
      for (const XV of SV._howls)
        if (!XV._webAudio)
          for (const PV of XV._getSoundIds()) {
            var VV;
            const tV = null === (VV = XV._soundById(PV)) || void 0 === VV ? void 0 : VV._node;
            tV && !tV._unlocked && (tV._unlocked = !0, tV.load())
          }
    }
    SV._setup = function() {
      if (null === LV || void 0 === LV || LV.call(this), SV.ctx && SV.masterGain && kV.length > 0) {
        const XV = kV;
        kV = [];
        for (const PV of XV) try {
          PV()
        } catch (VV) {
          console.error("Audio output waiter failed", VV)
        }
      }
    }, (0, IV.j)() && (SV._unlockAudio = () => {
      const VV = SV.ctx;
      if (SV._audioUnlocked || !VV) return;
      SV.autoUnlock = !1;
      const XV = VV.createBuffer(1, 1, 22050);
      SV._scratchBuffer = XV;
      const PV = new AbortController;
      let tV = "afterPaint";
      const pV = () => {
          var tV;
          if (SV._audioUnlocked) return;
          null === (tV = SV._autoResume) || void 0 === tV || tV.call(SV);
          const pV = VV.createBufferSource();
          pV.buffer = XV, pV.connect(VV.destination), pV.start(0), VV.resume().catch((() => {})), pV.onended = () => {
            pV.disconnect(0), SV._audioUnlocked = !0, PV.abort();
            for (const VV of SV._howls) VV._emit("unlock")
          }
        },
        gV = () => {
          wV(), pV()
        },
        jV = XV => {
          if (wV(), "inTap" === tV) {
            if ("running" === VV.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), pV()
          } else "afterPaint" === tV && (tV = "queued", (0, fV.b)(XV.timeStamp, (() => {
            tV = "inTap", pV()
          })))
        };
      for (const fV of ["touchstart", "touchend"]) document.addEventListener(fV, gV, {
        capture: !0,
        signal: PV.signal
      });
      for (const fV of IV.d) document.addEventListener(fV, jV, {
        capture: !0,
        signal: PV.signal
      })
    });
    let nV = 0;
    const eV = null === (tV = SV._autoSuspend) || void 0 === tV ? void 0 : tV.bind(pV.Howler);

    function sV() {
      YV();
      const {
        ctx: VV,
        masterGain: XV
      } = SV;
      return VV && XV ? {
        ctx: VV,
        destination: XV,
        holdAwake: VV => {
          var XV, PV;
          (nV += VV ? 1 : -1, VV) ? null === (XV = SV._autoResume) || void 0 === XV || XV.call(SV): null === (PV = SV._autoSuspend) || void 0 === PV || PV.call(SV)
        },
        wake: () => {
          var XV;
          "running" !== VV.state && (null === (XV = SV._autoResume) || void 0 === XV || XV.call(SV), VV.resume().catch((() => {})))
        }
      } : null
    }

    function YV() {
      var VV;
      (SV.volume(), SV.ctx && SV.autoUnlock) && (null === (VV = SV._unlockAudio) || void 0 === VV || VV.call(SV))
    }
    eV && (SV._autoSuspend = () => nV > 0 ? pV.Howler : eV())
  },
  53326: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      h: () => pV
    });
    const tV = ["recording", "freecam", "keyframe"];

    function pV() {
      const VV = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(VV[1]) << 32n | BigInt(VV[0])
    }
  },
  65835: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      HOLD_TIMEOUT_MS: () => jV,
      ReplayViewer: () => cV
    });
    var tV = PV(10712),
      pV = PV(39865),
      fV = PV(39848),
      IV = PV(39886),
      SV = PV(6229),
      gV = PV(53326);
    const jV = 1e4,
      ZV = new Set(["sL"]);
    class cV {
      constructor(VV) {
        var XV;
        this.deps = VV, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (XV = VV.now) && void 0 !== XV ? XV : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== SV.Bd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get Zg() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? tV.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(VV, XV) {
        var PV, fV, IV, gV;
        const {
          client: jV
        } = this.deps;
        if (!this.playback) {
          if (!jV.setPlayback(!0)) throw new Error(tV.e.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const ZV = this.epoch;
        let cV;
        try {
          cV = await jV.open(VV, (() => (0, pV.d)(VV, XV)))
        } finally {
          this.loadingOpens--
        }
        if (ZV !== this.epoch && "reloading" !== cV) throw new Error(tV.e.coreStopped.text);
        if ("opening" !== cV) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const VV = function(VV) {
            switch (VV) {
              case "reloading":
                return null;
              case "stopped":
              case SV.sd.ModuleTrap:
                return tV.e.coreStopped;
              case SV.sd.ModuleLoad:
                return tV.e.viewerLoadFailed;
              case SV.sd.TooLarge:
                return tV.e.cantOpen
            }
          }(cV);
          if (null === VV) return;
          throw new Error(VV.text)
        }
        return this.rejectSave(new Error(tV.e.saveClosed.text)), this.fileName = null !== (PV = null !== (fV = XV.fileName) && void 0 !== fV ? fV : null === (IV = XV.fileHandle) || void 0 === IV ? void 0 : IV.name) && void 0 !== PV ? PV : null, this.fileHandle = null !== (gV = XV.fileHandle) && void 0 !== gV ? gV : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((VV, XV) => {
          this.pendingOpen = {
            resolve: VV,
            reject: XV
          }
        }))
      }
      play() {
        this.holds.has("sL") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("sL")
      }
      seek(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = this.lastView;
        null !== PV && (XV || VV < PV.rc) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(VV, XV)
      }
      setSpeed(VV) {
        this.deps.client.setSpeed(VV)
      }
      setCameraMode(VV) {
        this.deps.client.setCameraMode(VV)
      }
      cycleCameraMode() {
        const VV = this.lastView;
        null !== VV && VV.state !== SV.Bd.None && this.setCameraMode(gV.d[(gV.d.indexOf(VV.cameraMode) + 1) % gV.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(VV) {
        this.edited(this.deps.client.setKeyframe(VV))
      }
      moveKeyframe(VV, XV) {
        this.edited(this.deps.client.moveKeyframe(VV, XV))
      }
      deleteKeyframes(VV, XV) {
        this.edited(this.deps.client.deleteKeyframes(VV, XV))
      }
      setMark(VV) {
        this.edited(this.deps.client.setMark(VV))
      }
      crop(VV, XV) {
        return !(XV <= VV) && (null !== this.pendingSave ? (this.deps.notify(tV.e.saveBusy), !1) : !!this.deps.client.crop(VV, XV) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(tV.e.saveBusy.text)) : new Promise(((VV, XV) => {
          const PV = {
            resolve: VV,
            reject: XV
          };
          this.pendingSave = PV, this.editsAtSave = this.edits, this.deps.client.save((0, gV.h)()).then((VV => {
            this.pendingSave === PV && this.saveStarted(VV)
          }), (VV => {
            this.pendingSave === PV && this.rejectSave(VV instanceof Error ? VV : new Error(String(VV)))
          }))
        }))
      }
      saveStarted(VV) {
        switch (VV) {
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
      markSaved(VV, XV) {
        var PV, tV;
        this.fileHandle = VV, this.fileName = null !== (PV = null !== (tV = null === VV || void 0 === VV ? void 0 : VV.name) && void 0 !== tV ? tV : XV) && void 0 !== PV ? PV : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(tV.e.coreStopped.text)), this.rejectSave(new Error(tV.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var VV, XV, PV;
        const tV = this.deps.client.view(),
          pV = tV !== this.lastView;
        this.lastView = tV, this.opening && null !== tV && tV.state !== SV.Bd.None && tV.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, IV.f)()), this.cropAsked ? (this.cropAsked = !1, null !== tV && tV.state === SV.Bd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== tV && tV.state !== SV.Bd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const fV = 0 === this.settleFrames && 0 === (null !== (VV = null === (XV = (PV = this.deps).meshPending) || void 0 === XV ? void 0 : XV.call(PV)) && void 0 !== VV ? VV : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && fV && this.release("opening"), this.holds.has("seek") && fV && this.release("seek"), this.holds.has("crop") && !this.cropRunning && fV && this.release("crop");
        const gV = this.now();
        for (const [IV, SV] of this.holds) !ZV.has(IV) && gV - SV >= jV && this.release(IV);
        this.saveRefused && !this.cropping && this.saveFailed(!1), pV && this.deps.onChange()
      }
      cropped() {
        (0, IV.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(VV) {
        switch (VV.reason) {
          case SV.sd.TooLarge:
            break;
          case SV.sd.Open:
          case SV.sd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const XV = (0, fV.e)(VV.version) ? tV.e.replayTooOld : tV.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(XV), this.settleOpen(new Error(XV.text));
            break
          }
          case SV.sd.Crop:
            if (VV.code === SV.pd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(tV.e.cropFailed);
            break;
          case SV.sd.ModuleTrap:
          case SV.sd.ModuleLoad:
          case SV.sd.Port:
            this.moduleEnded(VV.reason === SV.sd.ModuleTrap ? tV.e.coreStopped : tV.e.cantOpen);
            break;
          case SV.sd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${VV.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(VV) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(VV), this.settleOpen(new Error(VV.text))
      }
      saveDone(VV) {
        const XV = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === XV || void 0 === XV || XV.resolve(VV)
      }
      saveFailed(VV) {
        this.rejectSave(new Error(VV ? tV.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(VV) {
        VV && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(tV.e.cropBusy.text)) : this.deps.notify(tV.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(VV) {
        const XV = this.pendingOpen;
        this.pendingOpen = null, null === VV ? null === XV || void 0 === XV || XV.resolve() : null === XV || void 0 === XV || XV.reject(VV)
      }
      rejectSave(VV) {
        const XV = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === XV || void 0 === XV || XV.reject(VV)
      }
      hold(VV) {
        const XV = 0 === this.holds.size;
        this.holds.set(VV, this.now()), XV && this.deps.setHoldDraws(!0)
      }
      release(VV) {
        this.holds.delete(VV) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65829: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      MESH_TAIL_MS: () => jV,
      PLAY_START_TIMEOUT_MS: () => SV,
      startWasmReplayVideoExport: () => cV
    });
    var tV = PV(42206),
      pV = PV(65835),
      fV = PV(6229),
      IV = PV(3712);
    const SV = pV.HOLD_TIMEOUT_MS + 5e3,
      gV = 50,
      jV = 200;

    function ZV(VV) {
      var XV;
      return (null === (XV = VV.view) || void 0 === XV ? void 0 : XV.state) === fV.Bd.Cropping || VV.Zg.includes("crop")
    }

    function cV(VV) {
      return (0, tV.c)((() => function(VV) {
        var XV, PV, tV, pV, cV, bV;
        const kV = VV.viewer(),
          LV = null !== (XV = null === kV || void 0 === kV ? void 0 : kV.view) && void 0 !== XV ? XV : null,
          TV = VV.canvas();
        if (!kV || !LV || LV.state === fV.Bd.None || 0 === LV.totalTicks || !TV || ZV(kV)) return null;
        const wV = null !== (PV = VV.now) && void 0 !== PV ? PV : () => performance.now(),
          nV = kV.id,
          eV = () => {
            const XV = VV.viewer();
            return XV === kV && XV.id === nV && XV.isOpen ? XV : null
          },
          sV = Math.min(null !== (tV = null === (pV = LV.mark) || void 0 === pV ? void 0 : pV.outTick) && void 0 !== tV ? tV : 1 / 0, LV.totalTicks - 1);
        let YV = null,
          UV = !1;
        const CV = () => {
          var VV, XV;
          return (null === (VV = eV()) || void 0 === VV || null === (XV = VV.view) || void 0 === XV ? void 0 : XV.state) === fV.Bd.Playing
        };
        return {
          Mw: fV.Sd,
          playbackMarkInTick: null !== (cV = null === (bV = LV.mark) || void 0 === bV ? void 0 : bV.inTick) && void 0 !== cV ? cV : null,
          startFailure: () => {
            const VV = eV();
            return null === VV ? "Another replay opened. Export it again from there." : ZV(VV) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var VV, XV;
            return null !== (VV = null === (XV = eV()) || void 0 === XV ? void 0 : XV.fileName) && void 0 !== VV ? VV : null
          },
          playbackSpeed: () => {
            var VV, XV, PV;
            return null !== (VV = null === (XV = eV()) || void 0 === XV || null === (PV = XV.view) || void 0 === PV ? void 0 : PV.speed) && void 0 !== VV ? VV : 1
          },
          setPlaybackSpeed: VV => {
            var XV;
            null === (XV = eV()) || void 0 === XV || XV.setSpeed(VV)
          },
          play: () => {
            var VV;
            UV = !1, YV = wV(), null === (VV = eV()) || void 0 === VV || VV.play()
          },
          pause: () => {
            var VV;
            null === (VV = eV()) || void 0 === VV || VV.pause()
          },
          seekToTick: VV => {
            var XV;
            null === (XV = eV()) || void 0 === XV || XV.seek(VV, !0)
          },
          seekSettled: () => new Promise((VV => {
            const XV = setInterval((() => {
              const PV = eV();
              null === PV ? (clearInterval(XV), VV()) : PV.Zg.includes("seek") || (clearInterval(XV), setTimeout(VV, jV))
            }), gV)
          })),
          isPlaying: () => {
            var VV, XV, PV;
            return null !== YV && null !== eV() && (!!CV() || !UV && (null !== (VV = null === (XV = eV()) || void 0 === XV || null === (PV = XV.view) || void 0 === PV ? void 0 : PV.rc) && void 0 !== VV ? VV : 0) < sV && wV() - YV < SV)
          },
          watchPlayback: XV => {
            const PV = VV.watchViewer((() => {
                UV ||= null !== YV && CV(), XV()
              })),
              tV = setTimeout(XV, SV + 1);
            return () => {
              clearTimeout(tV), PV()
            }
          },
          playbackFailure: () => {
            var VV, XV;
            const PV = eV();
            return null === PV ? "The replay closed before the video finished." : (null !== (VV = null === (XV = PV.view) || void 0 === XV ? void 0 : XV.rc) && void 0 !== VV ? VV : 0) >= sV ? null : UV ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => TV,
          closeViewer: () => {
            VV.requestViewer("close")
          },
          reopenViewer: () => {
            VV.requestViewer("open")
          },
          holdInput: IV.e
        }
      }(VV)))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);