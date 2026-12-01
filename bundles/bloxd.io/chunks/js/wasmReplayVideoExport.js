export const id = 83;
export const ids = [77, 83, 116];
export const modules = {
  39120: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      g: () => Cr,
      k: () => kr,
      o: () => Sr,
      p: () => br
    });
    var pr = tr(107),
      sr = tr(2017);
    const Kr = ".bloxdreplay",
      Cr = "application/octet-stream";

    function br() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Kr}`
    }

    function kr() {
      return !(0, pr.isMobileApp)()
    }

    function Sr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : br();
      return (0, sr.b)(new Blob([rr], {
        type: Cr
      }), Lr), Lr
    }
  },
  39160: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Nr,
      f: () => yr
    });
    var pr = tr(674),
      sr = tr(50),
      Kr = tr(10371);
    const Cr = "replayFileKeptForReload",
      br = "replayFileKeptForReloadAt",
      kr = "replayFileKeptForReloadTab",
      Sr = 3e5,
      Rr = 5e3;
    async function Nr(rr, Lr) {
      const tr = Date.now(),
        Kr = {
          at: tr,
          bytes: rr,
          source: Lr
        },
        Sr = await Promise.race([(async () => await sr.e.setItem(br, tr) && sr.e.setItem(Cr, Kr))(), (0, pr.ab)(Rr).then((() => !1))]);
      Sr || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Nr = {
        at: tr,
        eN: Sr
      };
      sr.l.setItem(kr, Nr)
    }
    async function yr() {
      var rr;
      const Lr = sr.l.getItem(kr);
      null !== Lr && sr.l.removeItem(kr);
      const tr = Date.now(),
        pr = await sr.e.getItem(br),
        Rr = null !== Lr && tr - Lr.at <= Sr,
        Nr = null !== Lr && pr === Lr.at;
      let yr = null;
      if (null !== pr && (Nr || ("number" !== typeof pr || tr - pr > Sr)) && (yr = Rr && Nr && Lr.eN ? await sr.e.getItem(Cr) : null, await Promise.all([sr.e.removeItem(br), sr.e.removeItem(Cr)])), !Rr) return null;
      if ((null === (rr = yr) || void 0 === rr ? void 0 : rr.at) !== Lr.at) throw new Error(Kr.d.replayNotKept.text);
      return {
        bytes: yr.bytes,
        source: yr.source
      }
    }
  },
  39145: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      g: () => Kr,
      h: () => sr
    });
    const pr = [9];

    function sr(rr) {
      return pr.includes(rr)
    }

    function Kr(rr) {
      return null !== rr && rr >= 3 && rr < pr[0]
    }
  },
  10371: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      g: () => Sr,
      h: () => Rr,
      k: () => kr
    });
    var pr = tr(33);
    const sr = 1500,
      Kr = 1e3,
      Cr = {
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
      br = new Set(Object.values(Cr).filter((rr => "Error" === rr.type)).map((rr => rr.text)));

    function kr(rr) {
      return rr instanceof Error && br.has(rr.message) ? rr.message : void 0
    }

    function Sr(rr) {
      pr.l.qN("hideBottomMessage", rr.text)
    }

    function Rr(rr) {
      var Lr;
      const tr = null !== (Lr = rr.timeoutMs) && void 0 !== Lr ? Lr : "Error" === rr.type ? sr : Kr;
      pr.l.qN("showBottomMessage", {
        message: rr.text,
        timeoutLength: tr,
        type: rr.type
      })
    }
  },
  39172: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      h: () => sr
    });
    const pr = "data-replay-ui-active",
      sr = [{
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
  39181: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr,
      g: () => Nr,
      h: () => Rr
    });
    var pr = tr(26),
      sr = tr(33),
      Kr = tr(39172);

    function Cr() {
      const rr = {};
      for (const {
          group: Lr
        }
        of Kr.h) rr[Lr] = !0;
      return rr
    }
    let br = Cr();

    function kr() {
      sr.l.qN("replayViewer|uiVisibilityChanged")
    }

    function Sr() {
      return br
    }

    function Rr(rr, Lr) {
      br[rr] !== Lr && (br = {
        ...br,
        [rr]: Lr
      }, "nametag" === rr && pr.d.set({
        areNametagsHidden: !Lr
      }), kr())
    }

    function Nr() {
      br = Cr(), pr.d.set({
        areNametagsHidden: !1
      }), kr()
    }
  },
  41622: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => ir
    });
    var pr = tr(2017),
      sr = tr(1583),
      Kr = tr(72),
      Cr = tr(1218),
      br = tr.n(Cr),
      kr = tr(1678),
      Sr = tr(107);
    const Rr = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Nr = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function yr(rr) {
      return "webm" === rr ? Rr : Nr
    }

    function qr(rr) {
      for (const Lr of rr)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Lr)) return Lr;
      return null
    }

    function Br(rr) {
      return null !== qr(yr(rr))
    }
    var ar = tr(1423);
    const er = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Zr() {
      return Br("webm") ? "webm" : Br("mp4") ? "mp4" : "webm"
    }

    function vr(rr) {
      let {
        cards: Lr
      } = rr;
      return (0, ar.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Lr.map((rr => (0, ar.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, ar.jsx)("div", {
            className: br()("ReplayVideoExportOptionCard", {
              Selected: rr.selected,
              Disabled: rr.disabled
            }),
            onClick: () => {
              rr.disabled || rr.onSelect()
            },
            children: (0, ar.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, ar.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: rr.label
              }), (0, ar.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: rr.description
              })]
            })
          }), rr.disabled && rr.disabledReason && (0, ar.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: rr.disabledReason
          })]
        }, rr.id)))
      })
    }
    const wr = (0, Kr.memo)((function(rr) {
      let {
        hasPlaybackMark: Lr,
        canIncludeUi: tr,
        includeUiDisabledReason: pr,
        selectionRef: sr,
        closePopup: Cr
      } = rr;
      const br = Br("webm") || Br("mp4"),
        [Rr, Nr] = (0, Kr.useState)(Zr),
        [yr, qr] = (0, Kr.useState)(tr),
        wr = br && Br(Rr);
      if (!br) {
        const rr = (0, Sr.isMobile)() ? "screen recording" : "OBS";
        return (0, ar.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, ar.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, ar.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${rr}.`
          }), (0, ar.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, ar.jsx)(kr.F, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                sr.options = null, Cr()
              },
              children: "Close"
            })
          })]
        })
      }
      const xr = Lr ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        jr = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !yr,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            qr(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: yr,
          disabled: !tr,
          disabledReason: pr,
          onSelect: () => {
            qr(!0)
          }
        }],
        gr = er.map((rr => {
          const Lr = Br(rr.id);
          return {
            id: rr.id,
            label: rr.label,
            description: rr.description,
            selected: Rr === rr.id,
            disabled: !Lr,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Nr(rr.id)
            }
          }
        }));
      return (0, ar.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, ar.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, ar.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: xr
        }), (0, ar.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ar.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, ar.jsx)(vr, {
            cards: jr
          })]
        }), (0, ar.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, ar.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, ar.jsx)(vr, {
            cards: gr
          })]
        }), (0, ar.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, ar.jsx)(kr.j, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !wr,
            onClick: () => {
              sr.options = {
                format: Rr,
                includeUi: tr && yr
              }, Cr()
            },
            children: "Export"
          }), (0, ar.jsx)(kr.F, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              sr.options = null, Cr()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var xr = tr(39120),
      jr = tr(10371),
      gr = tr(6136),
      cr = tr(39172),
      lr = tr(39181);
    let fr = null;

    function ur() {
      return function() {
        const rr = (0, lr.d)();
        for (const {
            group: Lr,
            dataAttr: tr
          }
          of cr.h)
          if (tr && rr[Lr]) return !0;
        return !1
      }() ? function() {
        var rr;
        return "function" === typeof(null === (rr = navigator.mediaDevices) || void 0 === rr ? void 0 : rr.getDisplayMedia)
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
    async function Hr(rr, Lr, tr) {
      return rr ? async function() {
        const rr = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Lr of rr.getAudioTracks()) Lr.stop(), rr.removeTrack(Lr);
        return rr
      }(): Lr().captureStream(Math.max(1, Math.round(tr)))
    }
    var Er = tr(41420);
    let Yr = !1;

    function Fr(rr) {
      rr.holdInput(!1), (0, Er.e)(!1)
    }
    async function ir(rr) {
      var Lr, tr;
      if ((0, Er.d)() || Yr) return;
      const Kr = rr();
      if (!Kr) return;
      if (!(0, xr.k)()) return void sr.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: jr.d.appCantSave.text
      });
      Yr = !0;
      let Cr = null;
      const br = Kr.playbackMarkInTick,
        {
          canIncludeUi: kr,
          includeUiDisabledReason: Sr
        } = ur();
      try {
        Cr = await async function(rr) {
          let {
            hasPlaybackMark: Lr,
            canIncludeUi: tr,
            includeUiDisabledReason: pr
          } = rr;
          const Kr = {
              options: null
            },
            Cr = sr.NotificationProvider.showCustomPopup({
              body: rr => (0, ar.jsx)(wr, {
                hasPlaybackMark: Lr,
                canIncludeUi: tr,
                includeUiDisabledReason: pr,
                selectionRef: Kr,
                closePopup: rr
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Cr.getResult() ? null : Kr.options
        }({
          hasPlaybackMark: null !== br,
          canIncludeUi: kr,
          includeUiDisabledReason: Sr
        })
      } finally {
        Yr = !1
      }
      if (!Cr) return;
      const Rr = null !== (Lr = null === (tr = Kr.startFailure) || void 0 === tr ? void 0 : tr.call(Kr)) && void 0 !== Lr ? Lr : null;
      if (null !== Rr) return void sr.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Rr
      });
      if (! function(rr) {
          return !(0, Er.d)() && ((0, Er.e)(!0), rr.holdInput(!0), !0)
        }(Kr)) return;
      let Nr = null;
      try {
        Nr = await Hr(Cr.includeUi, (() => Kr.canvas()), Kr.LZ)
      } catch (nr) {
        return console.error("Failed to create video stream for export", nr), Fr(Kr), void sr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: nr instanceof Error ? nr.message : "Could not start capture."
        })
      }
      let Br = null;
      const er = [];
      let Zr = null,
        vr = null;
      try {
        var cr, lr, ir;
        Br = Kr.playbackSpeed(), Kr.closeViewer(), Kr.setPlaybackSpeed(1), Kr.pause(), Kr.seekToTick(null !== br && void 0 !== br ? br : 0);
        const rr = await async function() {
          const rr = gr.Howler.masterGain;
          if (!gr.Howler.ctx || !rr) return null;
          await gr.Howler.ctx.resume();
          const Lr = gr.Howler.ctx.createMediaStreamDestination();
          rr.connect(Lr), fr = Lr;
          const [tr] = Lr.stream.getAudioTracks();
          return null !== tr && void 0 !== tr ? tr : null
        }();
        vr = new MediaStream;
        for (const pr of Nr.getVideoTracks()) vr.addTrack(pr);
        rr && vr.addTrack(rr);
        const Lr = function(rr) {
          const Lr = qr(yr(rr));
          if (!Lr) throw new Error(`No MediaRecorder mime type available for ${rr}`);
          return Lr
        }(Cr.format);
        Zr = new MediaRecorder(vr, {
          mimeType: Lr,
          videoBitsPerSecond: 8e6
        }), Zr.ondataavailable = rr => {
          rr.data.size > 0 && er.push(rr.data)
        };
        const tr = new Promise((rr => {
          Zr.onstop = () => {
            rr()
          }
        }));
        await (null === (cr = Kr.seekSettled) || void 0 === cr ? void 0 : cr.call(Kr));
        const [kr] = Nr.getVideoTracks();
        Zr.start(250), Kr.play();
        const Sr = await
        function(rr, Lr, tr) {
          return new Promise((pr => {
            let sr = !1;
            const Kr = rr => {
                sr || (sr = !0, br(), Lr.removeEventListener("ended", Cr), pr(rr))
              },
              Cr = () => {
                Kr("captureLost")
              },
              br = rr.watchPlayback((() => {
                rr.isPlaying() || Kr("completed")
              }));
            Lr.addEventListener("ended", Cr), tr.onerror = () => {
              Kr("recorderError")
            }, "ended" !== Lr.readyState ? rr.isPlaying() || Kr("completed") : Kr("captureLost")
          }))
        }(Kr, kr, Zr);
        if (Kr.pause(), "inactive" !== Zr.state && Zr.stop(), await tr, "captureLost" === Sr) return void sr.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Sr) return void sr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Rr = null !== (lr = null === (ir = Kr.playbackFailure) || void 0 === ir ? void 0 : ir.call(Kr)) && void 0 !== lr ? lr : null;
        if (null !== Rr) return void sr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Rr} Nothing was saved.`
        });
        const ar = new Blob(er, {
          type: Lr
        });
        ar.size > 0 ? (0, pr.b)(ar, function(rr, Lr) {
          const tr = function(rr) {
            return "mp4" === rr ? "mp4" : "webm"
          }(Lr);
          if (rr) return `${rr.replace(/\.bloxdreplay$/i,"")}.${tr}`;
          return `bloxd-replay-${Date.now()}.${tr}`
        }(Kr.fileName(), Cr.format)) : sr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (nr) {
        console.error("Replay video export failed", nr), sr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: nr instanceof Error ? nr.message : "Something went wrong while exporting."
        })
      } finally {
        if (Zr && "inactive" !== Zr.state) try {
          Zr.stop()
        } catch (nr) {
          console.error("Failed to stop MediaRecorder", nr)
        }! function() {
          const rr = gr.Howler.masterGain;
          if (fr && rr) {
            try {
              rr.disconnect(fr)
            } catch (nr) {
              console.error("Failed to disconnect Howler export tee", nr)
            }
            fr = null
          } else fr = null
        }();
        for (const rr of Nr.getTracks()) rr.stop();
        if (vr)
          for (const rr of vr.getTracks()) rr.stop();
        null !== Br && Kr.setPlaybackSpeed(Br), Kr.pause(), Fr(Kr), Kr.reopenViewer()
      }
    }
  },
  6136: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Howl: () => sr.Howl,
      Howler: () => sr.Howler,
      musicOutput: () => wr,
      readyAudioContext: () => xr,
      whenAudioOutput: () => ar
    });
    var pr, sr = tr(6143),
      Kr = tr(5004),
      Cr = tr(5838);
    const br = sr.Howler;

    function kr() {
      var rr, Lr;
      if (br.ctx || !br.usingWebAudio || "undefined" === typeof AudioContext || !(0, Cr.g)()) return;
      const tr = navigator.audioSession;
      let pr;
      "auto" === (null === tr || void 0 === tr ? void 0 : tr.type) && (tr.type = "ambient");
      try {
        pr = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sr = pr.createGain();
      sr.gain.setValueAtTime(br._muted ? 0 : null !== (rr = br._volume) && void 0 !== rr ? rr : 1, pr.currentTime), sr.connect(pr.destination), br.ctx = pr, br.masterGain = sr, null === (Lr = br._setup) || void 0 === Lr || Lr.call(br)
    }
    br._mobileUnloaded = !0;
    const Sr = br.volume.bind(sr.Howler);
    br.volume = function() {
      return kr(), Sr(...arguments)
    };
    const Rr = br.mute.bind(sr.Howler);
    br.mute = rr => (kr(), Rr(rr));
    const Nr = sr.Howl.prototype,
      yr = Nr.init;
    Nr.init = function(rr) {
      return kr(), yr.call(this, rr)
    };
    let qr = [];
    const Br = br._setup;

    function ar(rr) {
      br.ctx && br.masterGain ? rr() : qr.push(rr)
    }

    function er() {
      for (; br._html5AudioPool.length < br.html5PoolSize;) {
        const rr = new Audio;
        rr._unlocked = !0, br._releaseHtml5Audio(rr)
      }
      for (const Lr of br._howls)
        if (!Lr._webAudio)
          for (const tr of Lr._getSoundIds()) {
            var rr;
            const pr = null === (rr = Lr._soundById(tr)) || void 0 === rr ? void 0 : rr._node;
            pr && !pr._unlocked && (pr._unlocked = !0, pr.load())
          }
    }
    br._setup = function() {
      if (null === Br || void 0 === Br || Br.call(this), br.ctx && br.masterGain && qr.length > 0) {
        const Lr = qr;
        qr = [];
        for (const tr of Lr) try {
          tr()
        } catch (rr) {
          console.error("Audio output waiter failed", rr)
        }
      }
    }, (0, Cr.g)() && (br._unlockAudio = () => {
      const rr = br.ctx;
      if (br._audioUnlocked || !rr) return;
      br.autoUnlock = !1;
      const Lr = rr.createBuffer(1, 1, 22050);
      br._scratchBuffer = Lr;
      const tr = new AbortController;
      let pr = "afterPaint";
      const sr = () => {
          var pr;
          if (br._audioUnlocked) return;
          null === (pr = br._autoResume) || void 0 === pr || pr.call(br);
          const sr = rr.createBufferSource();
          sr.buffer = Lr, sr.connect(rr.destination), sr.start(0), rr.resume().catch((() => {})), sr.onended = () => {
            sr.disconnect(0), br._audioUnlocked = !0, tr.abort();
            for (const rr of br._howls) rr._emit("unlock")
          }
        },
        kr = () => {
          er(), sr()
        },
        Sr = Lr => {
          if (er(), "inTap" === pr) {
            if ("running" === rr.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sr()
          } else "afterPaint" === pr && (pr = "queued", (0, Kr.b)(Lr.timeStamp, (() => {
            pr = "inTap", sr()
          })))
        };
      for (const Kr of ["touchstart", "touchend"]) document.addEventListener(Kr, kr, {
        capture: !0,
        signal: tr.signal
      });
      for (const Kr of Cr.b) document.addEventListener(Kr, Sr, {
        capture: !0,
        signal: tr.signal
      })
    });
    let Zr = 0;
    const vr = null === (pr = br._autoSuspend) || void 0 === pr ? void 0 : pr.bind(sr.Howler);

    function wr() {
      xr();
      const {
        ctx: rr,
        masterGain: Lr
      } = br;
      return rr && Lr ? {
        ctx: rr,
        destination: Lr,
        holdAwake: rr => {
          var Lr, tr;
          (Zr += rr ? 1 : -1, rr) ? null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br): null === (tr = br._autoSuspend) || void 0 === tr || tr.call(br)
        },
        wake: () => {
          var Lr;
          "running" !== rr.state && (null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br), rr.resume().catch((() => {})))
        }
      } : null
    }

    function xr() {
      var rr;
      (br.volume(), br.ctx && br.autoUnlock) && (null === (rr = br._unlockAudio) || void 0 === rr || rr.call(br))
    }
    vr && (br._autoSuspend = () => Zr > 0 ? sr.Howler : vr())
  },
  52894: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      e: () => sr
    });
    const pr = ["recording", "freecam", "keyframe"];

    function sr() {
      const rr = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(rr[1]) << 32n | BigInt(rr[0])
    }
  },
  65477: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      HOLD_TIMEOUT_MS: () => Sr,
      ReplayViewer: () => Nr
    });
    var pr = tr(10371),
      sr = tr(39160),
      Kr = tr(39145),
      Cr = tr(39181),
      br = tr(6077),
      kr = tr(52894);
    const Sr = 1e4,
      Rr = new Set(["FB"]);
    class Nr {
      constructor(rr) {
        var Lr;
        this.deps = rr, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Lr = rr.now) && void 0 !== Lr ? Lr : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== br.wd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get QS() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? pr.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(rr, Lr) {
        var tr, Kr, Cr, kr;
        const {
          client: Sr
        } = this.deps;
        if (!this.playback) {
          if (!Sr.setPlayback(!0)) throw new Error(pr.d.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Rr = this.epoch;
        let Nr;
        try {
          Nr = await Sr.open(rr, (() => (0, sr.b)(rr, Lr)))
        } finally {
          this.loadingOpens--
        }
        if (Rr !== this.epoch && "reloading" !== Nr) throw new Error(pr.d.coreStopped.text);
        if ("opening" !== Nr) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const rr = function(rr) {
            switch (rr) {
              case "reloading":
                return null;
              case "stopped":
              case br.nd.ModuleTrap:
                return pr.d.coreStopped;
              case br.nd.ModuleLoad:
                return pr.d.viewerLoadFailed;
              case br.nd.TooLarge:
                return pr.d.cantOpen
            }
          }(Nr);
          if (null === rr) return;
          throw new Error(rr.text)
        }
        return this.rejectSave(new Error(pr.d.saveClosed.text)), this.fileName = null !== (tr = null !== (Kr = Lr.fileName) && void 0 !== Kr ? Kr : null === (Cr = Lr.fileHandle) || void 0 === Cr ? void 0 : Cr.name) && void 0 !== tr ? tr : null, this.fileHandle = null !== (kr = Lr.fileHandle) && void 0 !== kr ? kr : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((rr, Lr) => {
          this.pendingOpen = {
            resolve: rr,
            reject: Lr
          }
        }))
      }
      play() {
        this.holds.has("FB") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("FB")
      }
      seek(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = this.lastView;
        null !== tr && (Lr || rr < tr.ON) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(rr, Lr)
      }
      setSpeed(rr) {
        this.deps.client.setSpeed(rr)
      }
      setCameraMode(rr) {
        this.deps.client.setCameraMode(rr)
      }
      cycleCameraMode() {
        const rr = this.lastView;
        null !== rr && rr.state !== br.wd.None && this.setCameraMode(kr.d[(kr.d.indexOf(rr.cameraMode) + 1) % kr.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(rr) {
        this.edited(this.deps.client.setKeyframe(rr))
      }
      moveKeyframe(rr, Lr) {
        this.edited(this.deps.client.moveKeyframe(rr, Lr))
      }
      deleteKeyframes(rr, Lr) {
        this.edited(this.deps.client.deleteKeyframes(rr, Lr))
      }
      setMark(rr) {
        this.edited(this.deps.client.setMark(rr))
      }
      crop(rr, Lr) {
        return !(Lr <= rr) && (null !== this.pendingSave ? (this.deps.notify(pr.d.saveBusy), !1) : !!this.deps.client.crop(rr, Lr) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(pr.d.saveBusy.text)) : new Promise(((rr, Lr) => {
          const tr = {
            resolve: rr,
            reject: Lr
          };
          this.pendingSave = tr, this.editsAtSave = this.edits, this.deps.client.save((0, kr.e)()).then((rr => {
            this.pendingSave === tr && this.saveStarted(rr)
          }), (rr => {
            this.pendingSave === tr && this.rejectSave(rr instanceof Error ? rr : new Error(String(rr)))
          }))
        }))
      }
      saveStarted(rr) {
        switch (rr) {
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
      markSaved(rr, Lr) {
        var tr, pr;
        this.fileHandle = rr, this.fileName = null !== (tr = null !== (pr = null === rr || void 0 === rr ? void 0 : rr.name) && void 0 !== pr ? pr : Lr) && void 0 !== tr ? tr : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(pr.d.coreStopped.text)), this.rejectSave(new Error(pr.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var rr, Lr, tr;
        const pr = this.deps.client.view(),
          sr = pr !== this.lastView;
        this.lastView = pr, this.opening && null !== pr && pr.state !== br.wd.None && pr.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Cr.g)()), this.cropAsked ? (this.cropAsked = !1, null !== pr && pr.state === br.wd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== pr && pr.state !== br.wd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Kr = 0 === this.settleFrames && 0 === (null !== (rr = null === (Lr = (tr = this.deps).meshPending) || void 0 === Lr ? void 0 : Lr.call(tr)) && void 0 !== rr ? rr : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Kr && this.release("opening"), this.holds.has("seek") && Kr && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Kr && this.release("crop");
        const kr = this.now();
        for (const [Cr, br] of this.holds) !Rr.has(Cr) && kr - br >= Sr && this.release(Cr);
        this.saveRefused && !this.cropping && this.saveFailed(!1), sr && this.deps.onChange()
      }
      cropped() {
        (0, Cr.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(rr) {
        switch (rr.reason) {
          case br.nd.TooLarge:
            break;
          case br.nd.Open:
          case br.nd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Lr = (0, Kr.g)(rr.version) ? pr.d.replayTooOld : pr.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(Lr), this.settleOpen(new Error(Lr.text));
            break
          }
          case br.nd.Crop:
            if (rr.code === br.kd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(pr.d.cropFailed);
            break;
          case br.nd.ModuleTrap:
          case br.nd.ModuleLoad:
          case br.nd.Port:
            this.moduleEnded(rr.reason === br.nd.ModuleTrap ? pr.d.coreStopped : pr.d.cantOpen);
            break;
          case br.nd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${rr.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(rr) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(rr), this.settleOpen(new Error(rr.text))
      }
      saveDone(rr) {
        const Lr = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Lr || void 0 === Lr || Lr.resolve(rr)
      }
      saveFailed(rr) {
        this.rejectSave(new Error(rr ? pr.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(rr) {
        rr && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(pr.d.cropBusy.text)) : this.deps.notify(pr.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(rr) {
        const Lr = this.pendingOpen;
        this.pendingOpen = null, null === rr ? null === Lr || void 0 === Lr || Lr.resolve() : null === Lr || void 0 === Lr || Lr.reject(rr)
      }
      rejectSave(rr) {
        const Lr = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Lr || void 0 === Lr || Lr.reject(rr)
      }
      hold(rr) {
        const Lr = 0 === this.holds.size;
        this.holds.set(rr, this.now()), Lr && this.deps.setHoldDraws(!0)
      }
      release(rr) {
        this.holds.delete(rr) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65471: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      MESH_TAIL_MS: () => Sr,
      PLAY_START_TIMEOUT_MS: () => br,
      startWasmReplayVideoExport: () => Nr
    });
    var pr = tr(41622),
      sr = tr(65477),
      Kr = tr(6077),
      Cr = tr(3625);
    const br = sr.HOLD_TIMEOUT_MS + 5e3,
      kr = 50,
      Sr = 200;

    function Rr(rr) {
      var Lr;
      return (null === (Lr = rr.view) || void 0 === Lr ? void 0 : Lr.state) === Kr.wd.Cropping || rr.QS.includes("crop")
    }

    function Nr(rr) {
      return (0, pr.d)((() => function(rr) {
        var Lr, tr, pr, sr, Nr, yr;
        const qr = rr.viewer(),
          Br = null !== (Lr = null === qr || void 0 === qr ? void 0 : qr.view) && void 0 !== Lr ? Lr : null,
          ar = rr.canvas();
        if (!qr || !Br || Br.state === Kr.wd.None || 0 === Br.totalTicks || !ar || Rr(qr)) return null;
        const er = null !== (tr = rr.now) && void 0 !== tr ? tr : () => performance.now(),
          Zr = qr.id,
          vr = () => {
            const Lr = rr.viewer();
            return Lr === qr && Lr.id === Zr && Lr.isOpen ? Lr : null
          },
          wr = Math.min(null !== (pr = null === (sr = Br.mark) || void 0 === sr ? void 0 : sr.outTick) && void 0 !== pr ? pr : 1 / 0, Br.totalTicks - 1);
        let xr = null,
          jr = !1;
        const gr = () => {
          var rr, Lr;
          return (null === (rr = vr()) || void 0 === rr || null === (Lr = rr.view) || void 0 === Lr ? void 0 : Lr.state) === Kr.wd.Playing
        };
        return {
          LZ: Kr.Jd,
          playbackMarkInTick: null !== (Nr = null === (yr = Br.mark) || void 0 === yr ? void 0 : yr.inTick) && void 0 !== Nr ? Nr : null,
          startFailure: () => {
            const rr = vr();
            return null === rr ? "Another replay opened. Export it again from there." : Rr(rr) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var rr, Lr;
            return null !== (rr = null === (Lr = vr()) || void 0 === Lr ? void 0 : Lr.fileName) && void 0 !== rr ? rr : null
          },
          playbackSpeed: () => {
            var rr, Lr, tr;
            return null !== (rr = null === (Lr = vr()) || void 0 === Lr || null === (tr = Lr.view) || void 0 === tr ? void 0 : tr.speed) && void 0 !== rr ? rr : 1
          },
          setPlaybackSpeed: rr => {
            var Lr;
            null === (Lr = vr()) || void 0 === Lr || Lr.setSpeed(rr)
          },
          play: () => {
            var rr;
            jr = !1, xr = er(), null === (rr = vr()) || void 0 === rr || rr.play()
          },
          pause: () => {
            var rr;
            null === (rr = vr()) || void 0 === rr || rr.pause()
          },
          seekToTick: rr => {
            var Lr;
            null === (Lr = vr()) || void 0 === Lr || Lr.seek(rr, !0)
          },
          seekSettled: () => new Promise((rr => {
            const Lr = setInterval((() => {
              const tr = vr();
              null === tr ? (clearInterval(Lr), rr()) : tr.QS.includes("seek") || (clearInterval(Lr), setTimeout(rr, Sr))
            }), kr)
          })),
          isPlaying: () => {
            var rr, Lr, tr;
            return null !== xr && null !== vr() && (!!gr() || !jr && (null !== (rr = null === (Lr = vr()) || void 0 === Lr || null === (tr = Lr.view) || void 0 === tr ? void 0 : tr.ON) && void 0 !== rr ? rr : 0) < wr && er() - xr < br)
          },
          watchPlayback: Lr => {
            const tr = rr.watchViewer((() => {
                jr ||= null !== xr && gr(), Lr()
              })),
              pr = setTimeout(Lr, br + 1);
            return () => {
              clearTimeout(pr), tr()
            }
          },
          playbackFailure: () => {
            var rr, Lr;
            const tr = vr();
            return null === tr ? "The replay closed before the video finished." : (null !== (rr = null === (Lr = tr.view) || void 0 === Lr ? void 0 : Lr.ON) && void 0 !== rr ? rr : 0) >= wr ? null : jr ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => ar,
          closeViewer: () => {
            rr.requestViewer("close")
          },
          reopenViewer: () => {
            rr.requestViewer("open")
          },
          holdInput: Cr.f
        }
      }(rr)))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);