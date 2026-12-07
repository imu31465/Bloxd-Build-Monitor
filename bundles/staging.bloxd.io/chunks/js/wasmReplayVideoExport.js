export const id = 87;
export const ids = [81, 87, 122];
export const modules = {
  36786: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Sb,
      i: () => fb,
      j: () => mb,
      l: () => rb
    });
    var Yb = Qb(111),
      Vb = Qb(2184);
    const Hb = ".bloxdreplay",
      Sb = "application/octet-stream";

    function rb() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Hb}`
    }

    function fb() {
      return !(0, Yb.isMobileApp)()
    }

    function mb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rb();
      return (0, Vb.b)(new Blob([bb], {
        type: Sb
      }), Lb), Lb
    }
  },
  40500: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb,
      c: () => wb
    });
    var Yb = Qb(745),
      Vb = Qb(40),
      Hb = Qb(11163);
    const Sb = "replayFileKeptForReload",
      rb = "replayFileKeptForReloadAt",
      fb = "replayFileKeptForReloadTab",
      mb = 3e5,
      Ab = 5e3;
    async function Fb(bb, Lb) {
      const Qb = Date.now(),
        Hb = {
          at: Qb,
          bytes: bb,
          source: Lb
        },
        mb = await Promise.race([(async () => await Vb.f.setItem(rb, Qb) && Vb.f.setItem(Sb, Hb))(), (0, Yb.S)(Ab).then((() => !1))]);
      mb || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Fb = {
        at: Qb,
        SF: mb
      };
      Vb.m.setItem(fb, Fb)
    }
    async function wb() {
      var bb;
      const Lb = Vb.m.getItem(fb);
      null !== Lb && Vb.m.removeItem(fb);
      const Qb = Date.now(),
        Yb = await Vb.f.getItem(rb),
        Ab = null !== Lb && Qb - Lb.at <= mb,
        Fb = null !== Lb && Yb === Lb.at;
      let wb = null;
      if (null !== Yb && (Fb || ("number" !== typeof Yb || Qb - Yb > mb)) && (wb = Ab && Fb && Lb.SF ? await Vb.f.getItem(Sb) : null, await Promise.all([Vb.f.removeItem(rb), Vb.f.removeItem(Sb)])), !Ab) return null;
      if ((null === (bb = wb) || void 0 === bb ? void 0 : bb.at) !== Lb.at) throw new Error(Hb.e.replayNotKept.text);
      return {
        bytes: wb.bytes,
        source: wb.source
      }
    }
  },
  40485: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      g: () => Hb,
      h: () => Vb
    });
    const Yb = [9];

    function Vb(bb) {
      return Yb.includes(bb)
    }

    function Hb(bb) {
      return null !== bb && bb >= 3 && bb < Yb[0]
    }
  },
  11163: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      g: () => mb,
      h: () => Ab,
      j: () => fb
    });
    var Yb = Qb(30);
    const Vb = 1500,
      Hb = 1e3,
      Sb = {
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
      rb = new Set(Object.values(Sb).filter((bb => "Error" === bb.type)).map((bb => bb.text)));

    function fb(bb) {
      return bb instanceof Error && rb.has(bb.message) ? bb.message : void 0
    }

    function mb(bb) {
      Yb.i.YF("hideBottomMessage", bb.text)
    }

    function Ab(bb) {
      var Lb;
      const Qb = null !== (Lb = bb.timeoutMs) && void 0 !== Lb ? Lb : "Error" === bb.type ? Vb : Hb;
      Yb.i.YF("showBottomMessage", {
        message: bb.text,
        timeoutLength: Qb,
        type: bb.type
      })
    }
  },
  40508: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      d: () => Vb
    });
    const Yb = "data-replay-ui-active",
      Vb = [{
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
  40516: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb,
      f: () => Fb,
      g: () => Ab
    });
    var Yb = Qb(23),
      Vb = Qb(30),
      Hb = Qb(40508);

    function Sb() {
      const bb = {};
      for (const {
          group: Lb
        }
        of Hb.d) bb[Lb] = !0;
      return bb
    }
    let rb = Sb();

    function fb() {
      Vb.i.YF("replayViewer|uiVisibilityChanged")
    }

    function mb() {
      return rb
    }

    function Ab(bb, Lb) {
      rb[bb] !== Lb && (rb = {
        ...rb,
        [bb]: Lb
      }, "nametag" === bb && Yb.c.set({
        areNametagsHidden: !Lb
      }), fb())
    }

    function Fb() {
      rb = Sb(), Yb.c.set({
        areNametagsHidden: !1
      }), fb()
    }
  },
  42935: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => ob
    });
    var Yb = Qb(2184),
      Vb = Qb(1694),
      Hb = Qb(73),
      Sb = Qb(1385),
      rb = Qb.n(Sb),
      fb = Qb(1811),
      mb = Qb(111);
    const Ab = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Fb = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function wb(bb) {
      return "webm" === bb ? Ab : Fb
    }

    function Xb(bb) {
      for (const Lb of bb)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Lb)) return Lb;
      return null
    }

    function Gb(bb) {
      return null !== Xb(wb(bb))
    }
    var Tb = Qb(1569);
    const kb = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function ib() {
      return Gb("webm") ? "webm" : Gb("mp4") ? "mp4" : "webm"
    }

    function ab(bb) {
      let {
        cards: Lb
      } = bb;
      return (0, Tb.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Lb.map((bb => (0, Tb.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Tb.jsx)("div", {
            className: rb()("ReplayVideoExportOptionCard", {
              Selected: bb.selected,
              Disabled: bb.disabled
            }),
            onClick: () => {
              bb.disabled || bb.onSelect()
            },
            children: (0, Tb.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Tb.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: bb.label
              }), (0, Tb.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: bb.description
              })]
            })
          }), bb.disabled && bb.disabledReason && (0, Tb.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: bb.disabledReason
          })]
        }, bb.id)))
      })
    }
    const lb = (0, Hb.memo)((function(bb) {
      let {
        hasPlaybackMark: Lb,
        canIncludeUi: Qb,
        includeUiDisabledReason: Yb,
        selectionRef: Vb,
        closePopup: Sb
      } = bb;
      const rb = Gb("webm") || Gb("mp4"),
        [Ab, Fb] = (0, Hb.useState)(ib),
        [wb, Xb] = (0, Hb.useState)(Qb),
        lb = rb && Gb(Ab);
      if (!rb) {
        const bb = (0, mb.isMobile)() ? "screen recording" : "OBS";
        return (0, Tb.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, Tb.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, Tb.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${bb}.`
          }), (0, Tb.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, Tb.jsx)(fb.S, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                Vb.options = null, Sb()
              },
              children: "Close"
            })
          })]
        })
      }
      const Nb = Lb ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        sb = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !wb,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Xb(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: wb,
          disabled: !Qb,
          disabledReason: Yb,
          onSelect: () => {
            Xb(!0)
          }
        }],
        xb = kb.map((bb => {
          const Lb = Gb(bb.id);
          return {
            id: bb.id,
            label: bb.label,
            description: bb.description,
            selected: Ab === bb.id,
            disabled: !Lb,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Fb(bb.id)
            }
          }
        }));
      return (0, Tb.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, Tb.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, Tb.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: Nb
        }), (0, Tb.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Tb.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Tb.jsx)(ab, {
            cards: sb
          })]
        }), (0, Tb.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Tb.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Tb.jsx)(ab, {
            cards: xb
          })]
        }), (0, Tb.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, Tb.jsx)(fb.m, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !lb,
            onClick: () => {
              Vb.options = {
                format: Ab,
                includeUi: Qb && wb
              }, Sb()
            },
            children: "Export"
          }), (0, Tb.jsx)(fb.S, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              Vb.options = null, Sb()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Nb = Qb(36786),
      sb = Qb(11163),
      xb = Qb(6887),
      zb = Qb(40508),
      Pb = Qb(40516);
    let gb = null;

    function Jb() {
      return function() {
        const bb = (0, Pb.c)();
        for (const {
            group: Lb,
            dataAttr: Qb
          }
          of zb.d)
          if (Qb && bb[Lb]) return !0;
        return !1
      }() ? function() {
        var bb;
        return "function" === typeof(null === (bb = navigator.mediaDevices) || void 0 === bb ? void 0 : bb.getDisplayMedia)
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
    async function eb(bb, Lb, Qb) {
      return bb ? async function() {
        const bb = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Lb of bb.getAudioTracks()) Lb.stop(), bb.removeTrack(Lb);
        return bb
      }(): Lb().captureStream(Math.max(1, Math.round(Qb)))
    }
    var Kb = Qb(42765);
    let pb = !1;

    function Mb(bb) {
      bb.holdInput(!1), (0, Kb.i)(!1)
    }
    async function ob(bb) {
      var Lb, Qb;
      if ((0, Kb.e)() || pb) return;
      const Hb = bb();
      if (!Hb) return;
      if (!(0, Nb.i)()) return void Vb.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: sb.e.appCantSave.text,
        confirmText: "OK"
      });
      pb = !0;
      let Sb = null;
      const rb = Hb.playbackMarkInTick,
        {
          canIncludeUi: fb,
          includeUiDisabledReason: mb
        } = Jb();
      try {
        Sb = await async function(bb) {
          let {
            hasPlaybackMark: Lb,
            canIncludeUi: Qb,
            includeUiDisabledReason: Yb
          } = bb;
          const Hb = {
              options: null
            },
            Sb = Vb.NotificationProvider.showCustomPopup({
              body: bb => (0, Tb.jsx)(lb, {
                hasPlaybackMark: Lb,
                canIncludeUi: Qb,
                includeUiDisabledReason: Yb,
                selectionRef: Hb,
                closePopup: bb
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Sb.getResult() ? null : Hb.options
        }({
          hasPlaybackMark: null !== rb,
          canIncludeUi: fb,
          includeUiDisabledReason: mb
        })
      } finally {
        pb = !1
      }
      if (!Sb) return;
      const Ab = null !== (Lb = null === (Qb = Hb.startFailure) || void 0 === Qb ? void 0 : Qb.call(Hb)) && void 0 !== Lb ? Lb : null;
      if (null !== Ab) return void Vb.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Ab
      });
      if (! function(bb) {
          return !(0, Kb.e)() && ((0, Kb.i)(!0), bb.holdInput(!0), !0)
        }(Hb)) return;
      let Fb = null;
      try {
        Fb = await eb(Sb.includeUi, (() => Hb.canvas()), Hb.Uk)
      } catch (jb) {
        return console.error("Failed to create video stream for export", jb), Mb(Hb), void Vb.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: jb instanceof Error ? jb.message : "Could not start capture."
        })
      }
      let Gb = null;
      const kb = [];
      let ib = null,
        ab = null;
      try {
        var zb, Pb, ob;
        Gb = Hb.playbackSpeed(), Hb.closeViewer(), Hb.setPlaybackSpeed(1), Hb.pause(), Hb.seekToTick(null !== rb && void 0 !== rb ? rb : 0);
        const bb = await async function() {
          const bb = xb.Howler.masterGain;
          if (!xb.Howler.ctx || !bb) return null;
          await xb.Howler.ctx.resume();
          const Lb = xb.Howler.ctx.createMediaStreamDestination();
          bb.connect(Lb), gb = Lb;
          const [Qb] = Lb.stream.getAudioTracks();
          return null !== Qb && void 0 !== Qb ? Qb : null
        }();
        ab = new MediaStream;
        for (const Yb of Fb.getVideoTracks()) ab.addTrack(Yb);
        bb && ab.addTrack(bb);
        const Lb = function(bb) {
          const Lb = Xb(wb(bb));
          if (!Lb) throw new Error(`No MediaRecorder mime type available for ${bb}`);
          return Lb
        }(Sb.format);
        ib = new MediaRecorder(ab, {
          mimeType: Lb,
          videoBitsPerSecond: 8e6
        }), ib.ondataavailable = bb => {
          bb.data.size > 0 && kb.push(bb.data)
        };
        const Qb = new Promise((bb => {
          ib.onstop = () => {
            bb()
          }
        }));
        await (null === (zb = Hb.seekSettled) || void 0 === zb ? void 0 : zb.call(Hb));
        const [fb] = Fb.getVideoTracks();
        ib.start(250), Hb.play();
        const mb = await
        function(bb, Lb, Qb) {
          return new Promise((Yb => {
            let Vb = !1;
            const Hb = bb => {
                Vb || (Vb = !0, rb(), Lb.removeEventListener("ended", Sb), Yb(bb))
              },
              Sb = () => {
                Hb("captureLost")
              },
              rb = bb.watchPlayback((() => {
                bb.isPlaying() || Hb("completed")
              }));
            Lb.addEventListener("ended", Sb), Qb.onerror = () => {
              Hb("recorderError")
            }, "ended" !== Lb.readyState ? bb.isPlaying() || Hb("completed") : Hb("captureLost")
          }))
        }(Hb, fb, ib);
        if (Hb.pause(), "inactive" !== ib.state && ib.stop(), await Qb, "captureLost" === mb) return void Vb.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === mb) return void Vb.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Ab = null !== (Pb = null === (ob = Hb.playbackFailure) || void 0 === ob ? void 0 : ob.call(Hb)) && void 0 !== Pb ? Pb : null;
        if (null !== Ab) return void Vb.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Ab} Nothing was saved.`
        });
        const Tb = new Blob(kb, {
          type: Lb
        });
        Tb.size > 0 ? (0, Yb.b)(Tb, function(bb, Lb) {
          const Qb = function(bb) {
            return "mp4" === bb ? "mp4" : "webm"
          }(Lb);
          if (bb) return `${bb.replace(/\.bloxdreplay$/i,"")}.${Qb}`;
          return `bloxd-replay-${Date.now()}.${Qb}`
        }(Hb.fileName(), Sb.format)) : Vb.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (jb) {
        console.error("Replay video export failed", jb), Vb.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: jb instanceof Error ? jb.message : "Something went wrong while exporting."
        })
      } finally {
        if (ib && "inactive" !== ib.state) try {
          ib.stop()
        } catch (jb) {
          console.error("Failed to stop MediaRecorder", jb)
        }! function() {
          const bb = xb.Howler.masterGain;
          if (gb && bb) {
            try {
              bb.disconnect(gb)
            } catch (jb) {
              console.error("Failed to disconnect Howler export tee", jb)
            }
            gb = null
          } else gb = null
        }();
        for (const bb of Fb.getTracks()) bb.stop();
        if (ab)
          for (const bb of ab.getTracks()) bb.stop();
        null !== Gb && Hb.setPlaybackSpeed(Gb), Hb.pause(), Mb(Hb), Hb.reopenViewer()
      }
    }
  },
  6887: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      Howl: () => Vb.Howl,
      Howler: () => Vb.Howler,
      howlerOutput: () => fb,
      howlerResumed: () => zb,
      musicOutput: () => Nb,
      readyAudioContext: () => gb,
      resumeHowler: () => xb,
      whenAudioOutput: () => kb
    });
    var Yb, Vb = Qb(6896),
      Hb = Qb(5503),
      Sb = Qb(6276);
    const rb = Vb.Howler,
      fb = rb;

    function mb() {
      var bb, Lb;
      if (rb.ctx || !rb.usingWebAudio || "undefined" === typeof AudioContext || !(0, Sb.g)()) return;
      const Qb = navigator.audioSession;
      let Yb;
      "auto" === (null === Qb || void 0 === Qb ? void 0 : Qb.type) && (Qb.type = "ambient");
      try {
        Yb = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Vb = Yb.createGain();
      Vb.gain.setValueAtTime(rb._muted ? 0 : null !== (bb = rb._volume) && void 0 !== bb ? bb : 1, Yb.currentTime), Vb.connect(Yb.destination), rb.ctx = Yb, rb.masterGain = Vb, null === (Lb = rb._setup) || void 0 === Lb || Lb.call(rb)
    }
    rb._mobileUnloaded = !0;
    const Ab = rb.volume.bind(Vb.Howler);
    rb.volume = function() {
      return mb(), Ab(...arguments)
    };
    const Fb = rb.mute.bind(Vb.Howler);
    rb.mute = bb => (mb(), Fb(bb));
    const wb = Vb.Howl.prototype,
      Xb = wb.init;
    wb.init = function(bb) {
      return mb(), Xb.call(this, bb)
    };
    let Gb = [];
    const Tb = rb._setup;

    function kb(bb) {
      rb.ctx && rb.masterGain ? bb() : Gb.push(bb)
    }

    function ib() {
      for (; rb._html5AudioPool.length < rb.html5PoolSize;) {
        const bb = new Audio;
        bb._unlocked = !0, rb._releaseHtml5Audio(bb)
      }
      for (const Lb of rb._howls)
        if (!Lb._webAudio)
          for (const Qb of Lb._getSoundIds()) {
            var bb;
            const Yb = null === (bb = Lb._soundById(Qb)) || void 0 === bb ? void 0 : bb._node;
            Yb && !Yb._unlocked && (Yb._unlocked = !0, Yb.load())
          }
    }
    rb._setup = function() {
      if (null === Tb || void 0 === Tb || Tb.call(this), rb.ctx && rb.masterGain && Gb.length > 0) {
        const Lb = Gb;
        Gb = [];
        for (const Qb of Lb) try {
          Qb()
        } catch (bb) {
          console.error("Audio output waiter failed", bb)
        }
      }
    }, (0, Sb.g)() && (rb._unlockAudio = () => {
      const bb = rb.ctx;
      if (rb._audioUnlocked || !bb) return;
      rb.autoUnlock = !1;
      const Lb = bb.createBuffer(1, 1, 22050);
      rb._scratchBuffer = Lb;
      const Qb = new AbortController;
      let Yb = "afterPaint";
      const Vb = () => {
          var Yb;
          if (rb._audioUnlocked) return;
          null === (Yb = rb._autoResume) || void 0 === Yb || Yb.call(rb);
          const Vb = bb.createBufferSource();
          Vb.buffer = Lb, Vb.connect(bb.destination), Vb.start(0), bb.resume().catch((() => {})), Vb.onended = () => {
            Vb.disconnect(0), rb._audioUnlocked = !0, Qb.abort();
            for (const bb of rb._howls) bb._emit("unlock")
          }
        },
        fb = () => {
          ib(), Vb()
        },
        mb = Lb => {
          if (ib(), "inTap" === Yb) {
            if ("running" === bb.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Vb()
          } else "afterPaint" === Yb && (Yb = "queued", (0, Hb.e)(Lb.timeStamp, (() => {
            Yb = "inTap", Vb()
          })))
        };
      for (const Hb of ["touchstart", "touchend"]) document.addEventListener(Hb, fb, {
        capture: !0,
        signal: Qb.signal
      });
      for (const Hb of Sb.b) document.addEventListener(Hb, mb, {
        capture: !0,
        signal: Qb.signal
      })
    });
    let ab = 0;
    const lb = null === (Yb = rb._autoSuspend) || void 0 === Yb ? void 0 : Yb.bind(Vb.Howler);

    function Nb() {
      gb();
      const {
        ctx: bb,
        masterGain: Lb
      } = rb;
      return bb && Lb ? {
        ctx: bb,
        destination: Lb,
        holdAwake: bb => {
          var Lb, Qb;
          (ab += bb ? 1 : -1, bb) ? null === (Lb = rb._autoResume) || void 0 === Lb || Lb.call(rb): null === (Qb = rb._autoSuspend) || void 0 === Qb || Qb.call(rb)
        },
        sleep: () => {
          var Lb;
          if (ab > 0 || "suspending" === rb.state || "running" !== bb.state) return;
          sb(), null === (Lb = rb._autoSuspend) || void 0 === Lb || Lb.call(rb);
          const Qb = rb._suspendTimer;
          if (null === Qb || void 0 === Qb) return;
          clearTimeout(Qb), rb._suspendTimer = null, rb.state = "suspending";
          const Yb = () => {
            var bb, Lb;
            (rb.state = "suspended", rb._resumeAfterSuspend) && (delete rb._resumeAfterSuspend, null === (bb = rb._autoResume) || void 0 === bb || bb.call(rb), null === (Lb = rb._autoSuspend) || void 0 === Lb || Lb.call(rb))
          };
          bb.suspend().then(Yb, Yb)
        },
        wake: xb
      } : null
    }

    function sb() {
      rb._suspendTimer && (clearTimeout(rb._suspendTimer), rb._suspendTimer = null)
    }

    function xb() {
      const bb = rb.ctx;
      if (bb && "running" !== bb.state) {
        if ("suspending" === rb.state) return rb._resumeAfterSuspend = !0, void bb.resume().catch((() => {}));
        sb(), bb.resume().then(Pb, (() => {}))
      }
    }

    function zb() {
      "suspending" !== rb.state ? Pb() : rb._resumeAfterSuspend = !0
    }

    function Pb() {
      var bb;
      rb.state = "running";
      for (const Lb of rb._howls) Lb._emit("resume");
      null === (bb = rb._autoSuspend) || void 0 === bb || bb.call(rb)
    }

    function gb() {
      var bb;
      (rb.volume(), rb.ctx && rb.autoUnlock) && (null === (bb = rb._unlockAudio) || void 0 === bb || bb.call(rb))
    }
    lb && (rb._autoSuspend = () => ab > 0 ? Vb.Howler : lb())
  },
  54638: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      e: () => Vb
    });
    const Yb = ["recording", "freecam", "keyframe"];

    function Vb() {
      const bb = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(bb[1]) << 32n | BigInt(bb[0])
    }
  },
  68010: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      HOLD_TIMEOUT_MS: () => mb,
      ReplayViewer: () => Fb
    });
    var Yb = Qb(11163),
      Vb = Qb(40500),
      Hb = Qb(40485),
      Sb = Qb(40516),
      rb = Qb(6814),
      fb = Qb(54638);
    const mb = 1e4,
      Ab = new Set(["FG"]);
    class Fb {
      constructor(bb) {
        var Lb;
        this.deps = bb, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Lb = bb.now) && void 0 !== Lb ? Lb : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== rb.rd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get zA() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Yb.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(bb, Lb) {
        var Qb, Hb, Sb, fb;
        const {
          client: mb
        } = this.deps;
        if (!this.playback) {
          if (!mb.setPlayback(!0)) throw new Error(Yb.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Ab = this.epoch;
        let Fb;
        try {
          Fb = await mb.open(bb, (() => (0, Vb.b)(bb, Lb)))
        } finally {
          this.loadingOpens--
        }
        if (Ab !== this.epoch && "reloading" !== Fb) throw new Error(Yb.e.coreStopped.text);
        if ("opening" !== Fb) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const bb = function(bb) {
            switch (bb) {
              case "reloading":
                return null;
              case "stopped":
              case rb.ld.ModuleTrap:
                return Yb.e.coreStopped;
              case rb.ld.ModuleLoad:
                return Yb.e.viewerLoadFailed;
              case rb.ld.TooLarge:
                return Yb.e.cantOpen
            }
          }(Fb);
          if (null === bb) return;
          throw new Error(bb.text)
        }
        return this.rejectSave(new Error(Yb.e.saveClosed.text)), this.fileName = null !== (Qb = null !== (Hb = Lb.fileName) && void 0 !== Hb ? Hb : null === (Sb = Lb.fileHandle) || void 0 === Sb ? void 0 : Sb.name) && void 0 !== Qb ? Qb : null, this.fileHandle = null !== (fb = Lb.fileHandle) && void 0 !== fb ? fb : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((bb, Lb) => {
          this.pendingOpen = {
            resolve: bb,
            reject: Lb
          }
        }))
      }
      play() {
        this.holds.has("FG") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("FG")
      }
      seek(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = this.lastView;
        null !== Qb && (Lb || bb < Qb.pF) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(bb, Lb)
      }
      setSpeed(bb) {
        this.deps.client.setSpeed(bb)
      }
      setCameraMode(bb) {
        this.deps.client.setCameraMode(bb)
      }
      cycleCameraMode() {
        const bb = this.lastView;
        null !== bb && bb.state !== rb.rd.None && this.setCameraMode(fb.c[(fb.c.indexOf(bb.cameraMode) + 1) % fb.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(bb) {
        this.edited(this.deps.client.setKeyframe(bb))
      }
      moveKeyframe(bb, Lb) {
        this.edited(this.deps.client.moveKeyframe(bb, Lb))
      }
      deleteKeyframes(bb, Lb) {
        this.edited(this.deps.client.deleteKeyframes(bb, Lb))
      }
      setMark(bb) {
        this.edited(this.deps.client.setMark(bb))
      }
      crop(bb, Lb) {
        return !(Lb <= bb) && (null !== this.pendingSave ? (this.deps.notify(Yb.e.saveBusy), !1) : !!this.deps.client.crop(bb, Lb) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Yb.e.saveBusy.text)) : new Promise(((bb, Lb) => {
          const Qb = {
            resolve: bb,
            reject: Lb
          };
          this.pendingSave = Qb, this.editsAtSave = this.edits, this.deps.client.save((0, fb.e)()).then((bb => {
            this.pendingSave === Qb && this.saveStarted(bb)
          }), (bb => {
            this.pendingSave === Qb && this.rejectSave(bb instanceof Error ? bb : new Error(String(bb)))
          }))
        }))
      }
      saveStarted(bb) {
        switch (bb) {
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
      markSaved(bb, Lb) {
        var Qb, Yb;
        this.fileHandle = bb, this.fileName = null !== (Qb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.name) && void 0 !== Yb ? Yb : Lb) && void 0 !== Qb ? Qb : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Yb.e.coreStopped.text)), this.rejectSave(new Error(Yb.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var bb, Lb, Qb;
        const Yb = this.deps.client.view(),
          Vb = Yb !== this.lastView;
        this.lastView = Yb, this.opening && null !== Yb && Yb.state !== rb.rd.None && Yb.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Sb.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Yb && Yb.state === rb.rd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Yb && Yb.state !== rb.rd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Hb = 0 === this.settleFrames && 0 === (null !== (bb = null === (Lb = (Qb = this.deps).meshPending) || void 0 === Lb ? void 0 : Lb.call(Qb)) && void 0 !== bb ? bb : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Hb && this.release("opening"), this.holds.has("seek") && Hb && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Hb && this.release("crop");
        const fb = this.now();
        for (const [Sb, rb] of this.holds) !Ab.has(Sb) && fb - rb >= mb && this.release(Sb);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Vb && this.deps.onChange()
      }
      cropped() {
        (0, Sb.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(bb) {
        switch (bb.reason) {
          case rb.ld.TooLarge:
            break;
          case rb.ld.Open:
          case rb.ld.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Lb = (0, Hb.g)(bb.version) ? Yb.e.replayTooOld : Yb.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(Lb), this.settleOpen(new Error(Lb.text));
            break
          }
          case rb.ld.Crop:
            if (bb.code === rb.hd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Yb.e.cropFailed);
            break;
          case rb.ld.ModuleTrap:
          case rb.ld.ModuleLoad:
          case rb.ld.Port:
            this.moduleEnded(bb.reason === rb.ld.ModuleTrap ? Yb.e.coreStopped : Yb.e.cantOpen);
            break;
          case rb.ld.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${bb.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(bb) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(bb), this.settleOpen(new Error(bb.text))
      }
      saveDone(bb) {
        const Lb = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Lb || void 0 === Lb || Lb.resolve(bb)
      }
      saveFailed(bb) {
        this.rejectSave(new Error(bb ? Yb.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(bb) {
        bb && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Yb.e.cropBusy.text)) : this.deps.notify(Yb.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(bb) {
        const Lb = this.pendingOpen;
        this.pendingOpen = null, null === bb ? null === Lb || void 0 === Lb || Lb.resolve() : null === Lb || void 0 === Lb || Lb.reject(bb)
      }
      rejectSave(bb) {
        const Lb = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Lb || void 0 === Lb || Lb.reject(bb)
      }
      hold(bb) {
        const Lb = 0 === this.holds.size;
        this.holds.set(bb, this.now()), Lb && this.deps.setHoldDraws(!0)
      }
      release(bb) {
        this.holds.delete(bb) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  68004: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      MESH_TAIL_MS: () => mb,
      PLAY_START_TIMEOUT_MS: () => rb,
      startWasmReplayVideoExport: () => Fb
    });
    var Yb = Qb(42935),
      Vb = Qb(68010),
      Hb = Qb(6814),
      Sb = Qb(3798);
    const rb = Vb.HOLD_TIMEOUT_MS + 5e3,
      fb = 50,
      mb = 200;

    function Ab(bb) {
      var Lb;
      return (null === (Lb = bb.view) || void 0 === Lb ? void 0 : Lb.state) === Hb.rd.Cropping || bb.zA.includes("crop")
    }

    function Fb(bb) {
      return (0, Yb.b)((() => function(bb) {
        var Lb, Qb, Yb, Vb, Fb, wb;
        const Xb = bb.viewer(),
          Gb = null !== (Lb = null === Xb || void 0 === Xb ? void 0 : Xb.view) && void 0 !== Lb ? Lb : null,
          Tb = bb.canvas();
        if (!Xb || !Gb || Gb.state === Hb.rd.None || 0 === Gb.totalTicks || !Tb || Ab(Xb)) return null;
        const kb = null !== (Qb = bb.now) && void 0 !== Qb ? Qb : () => performance.now(),
          ib = Xb.id,
          ab = () => {
            const Lb = bb.viewer();
            return Lb === Xb && Lb.id === ib && Lb.isOpen ? Lb : null
          },
          lb = Math.min(null !== (Yb = null === (Vb = Gb.mark) || void 0 === Vb ? void 0 : Vb.outTick) && void 0 !== Yb ? Yb : 1 / 0, Gb.totalTicks - 1);
        let Nb = null,
          sb = !1;
        const xb = () => {
          var bb, Lb;
          return (null === (bb = ab()) || void 0 === bb || null === (Lb = bb.view) || void 0 === Lb ? void 0 : Lb.state) === Hb.rd.Playing
        };
        return {
          Uk: Hb.Gd,
          playbackMarkInTick: null !== (Fb = null === (wb = Gb.mark) || void 0 === wb ? void 0 : wb.inTick) && void 0 !== Fb ? Fb : null,
          startFailure: () => {
            const bb = ab();
            return null === bb ? "Another replay opened. Export it again from there." : Ab(bb) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = ab()) || void 0 === Lb ? void 0 : Lb.fileName) && void 0 !== bb ? bb : null
          },
          playbackSpeed: () => {
            var bb, Lb, Qb;
            return null !== (bb = null === (Lb = ab()) || void 0 === Lb || null === (Qb = Lb.view) || void 0 === Qb ? void 0 : Qb.speed) && void 0 !== bb ? bb : 1
          },
          setPlaybackSpeed: bb => {
            var Lb;
            null === (Lb = ab()) || void 0 === Lb || Lb.setSpeed(bb)
          },
          play: () => {
            var bb;
            sb = !1, Nb = kb(), null === (bb = ab()) || void 0 === bb || bb.play()
          },
          pause: () => {
            var bb;
            null === (bb = ab()) || void 0 === bb || bb.pause()
          },
          seekToTick: bb => {
            var Lb;
            null === (Lb = ab()) || void 0 === Lb || Lb.seek(bb, !0)
          },
          seekSettled: () => new Promise((bb => {
            const Lb = setInterval((() => {
              const Qb = ab();
              null === Qb ? (clearInterval(Lb), bb()) : Qb.zA.includes("seek") || (clearInterval(Lb), setTimeout(bb, mb))
            }), fb)
          })),
          isPlaying: () => {
            var bb, Lb, Qb;
            return null !== Nb && null !== ab() && (!!xb() || !sb && (null !== (bb = null === (Lb = ab()) || void 0 === Lb || null === (Qb = Lb.view) || void 0 === Qb ? void 0 : Qb.pF) && void 0 !== bb ? bb : 0) < lb && kb() - Nb < rb)
          },
          watchPlayback: Lb => {
            const Qb = bb.watchViewer((() => {
                sb ||= null !== Nb && xb(), Lb()
              })),
              Yb = setTimeout(Lb, rb + 1);
            return () => {
              clearTimeout(Yb), Qb()
            }
          },
          playbackFailure: () => {
            var bb, Lb;
            const Qb = ab();
            return null === Qb ? "The replay closed before the video finished." : (null !== (bb = null === (Lb = Qb.view) || void 0 === Lb ? void 0 : Lb.pF) && void 0 !== bb ? bb : 0) >= lb ? null : sb ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Tb,
          closeViewer: () => {
            bb.requestViewer("close")
          },
          reopenViewer: () => {
            bb.requestViewer("open")
          },
          holdInput: Sb.h
        }
      }(bb)))
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);