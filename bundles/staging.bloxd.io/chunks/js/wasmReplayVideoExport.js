export const id = 87;
export const ids = [81, 87, 122];
export const modules = {
  36909: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      f: () => bx,
      g: () => fx,
      j: () => zx,
      m: () => Fx
    });
    var Zx = gx(110),
      Px = gx(2176);
    const Ux = ".bloxdreplay",
      bx = "application/octet-stream";

    function Fx() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Ux}`
    }

    function fx() {
      return !(0, Zx.isMobileApp)()
    }

    function zx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fx();
      return (0, Px.d)(new Blob([xx], {
        type: bx
      }), px), px
    }
  },
  40542: (xx, px, gx) => {
    gx.d(px, {
      d: () => sx,
      e: () => ax
    });
    var Zx = gx(757),
      Px = gx(47),
      Ux = gx(11341);
    const bx = "replayFileKeptForReload",
      Fx = "replayFileKeptForReloadAt",
      fx = "replayFileKeptForReloadTab",
      zx = 3e5,
      kx = 5e3;
    async function sx(xx, px) {
      const gx = Date.now(),
        Ux = {
          at: gx,
          bytes: xx,
          source: px
        },
        zx = await Promise.race([(async () => await Px.d.setItem(Fx, gx) && Px.d.setItem(bx, Ux))(), (0, Zx.Z)(kx).then((() => !1))]);
      zx || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const sx = {
        at: gx,
        gs: zx
      };
      Px.g.setItem(fx, sx)
    }
    async function ax() {
      var xx;
      const px = Px.g.getItem(fx);
      null !== px && Px.g.removeItem(fx);
      const gx = Date.now(),
        Zx = await Px.d.getItem(Fx),
        kx = null !== px && gx - px.at <= zx,
        sx = null !== px && Zx === px.at;
      let ax = null;
      if (null !== Zx && (sx || ("number" !== typeof Zx || gx - Zx > zx)) && (ax = kx && sx && px.gs ? await Px.d.getItem(bx) : null, await Promise.all([Px.d.removeItem(Fx), Px.d.removeItem(bx)])), !kx) return null;
      if ((null === (xx = ax) || void 0 === xx ? void 0 : xx.at) !== px.at) throw new Error(Ux.c.replayNotKept.text);
      return {
        bytes: ax.bytes,
        source: ax.source
      }
    }
  },
  40524: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      c: () => Ux,
      e: () => Px
    });
    const Zx = [9];

    function Px(xx) {
      return Zx.includes(xx)
    }

    function Ux(xx) {
      return null !== xx && xx >= 3 && xx < Zx[0]
    }
  },
  11341: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      f: () => zx,
      j: () => kx,
      m: () => fx
    });
    var Zx = gx(32);
    const Px = 1500,
      Ux = 1e3,
      bx = {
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
      Fx = new Set(Object.values(bx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));

    function fx(xx) {
      return xx instanceof Error && Fx.has(xx.message) ? xx.message : void 0
    }

    function zx(xx) {
      Zx.m.Ak("hideBottomMessage", xx.text)
    }

    function kx(xx) {
      var px;
      const gx = null !== (px = xx.timeoutMs) && void 0 !== px ? px : "Error" === xx.type ? Px : Ux;
      Zx.m.Ak("showBottomMessage", {
        message: xx.text,
        timeoutLength: gx,
        type: xx.type
      })
    }
  },
  40557: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      e: () => Px
    });
    const Zx = "data-replay-ui-active",
      Px = [{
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
  40566: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      f: () => sx,
      g: () => kx
    });
    var Zx = gx(24),
      Px = gx(32),
      Ux = gx(40557);

    function bx() {
      const xx = {};
      for (const {
          group: px
        }
        of Ux.e) xx[px] = !0;
      return xx
    }
    let Fx = bx();

    function fx() {
      Px.m.Ak("replayViewer|uiVisibilityChanged")
    }

    function zx() {
      return Fx
    }

    function kx(xx, px) {
      Fx[xx] !== px && (Fx = {
        ...Fx,
        [xx]: px
      }, "nametag" === xx && Zx.e.set({
        areNametagsHidden: !px
      }), fx())
    }

    function sx() {
      Fx = bx(), Zx.e.set({
        areNametagsHidden: !1
      }), fx()
    }
  },
  42991: (xx, px, gx) => {
    gx.d(px, {
      b: () => Xx
    });
    var Zx = gx(2176),
      Px = gx(1648),
      Ux = gx(74),
      bx = gx(1352),
      Fx = gx.n(bx),
      fx = gx(1770),
      zx = gx(110);
    const kx = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      sx = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function ax(xx) {
      return "webm" === xx ? kx : sx
    }

    function wx(xx) {
      for (const px of xx)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(px)) return px;
      return null
    }

    function Nx(xx) {
      return null !== wx(ax(xx))
    }
    var lx = gx(1526);
    const Ix = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function cx() {
      return Nx("webm") ? "webm" : Nx("mp4") ? "mp4" : "webm"
    }

    function vx(xx) {
      let {
        cards: px
      } = xx;
      return (0, lx.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: px.map((xx => (0, lx.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, lx.jsx)("div", {
            className: Fx()("ReplayVideoExportOptionCard", {
              Selected: xx.selected,
              Disabled: xx.disabled
            }),
            onClick: () => {
              xx.disabled || xx.onSelect()
            },
            children: (0, lx.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, lx.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: xx.label
              }), (0, lx.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: xx.description
              })]
            })
          }), xx.disabled && xx.disabledReason && (0, lx.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: xx.disabledReason
          })]
        }, xx.id)))
      })
    }
    const dx = (0, Ux.memo)((function(xx) {
      let {
        hasPlaybackMark: px,
        canIncludeUi: gx,
        includeUiDisabledReason: Zx,
        selectionRef: Px,
        closePopup: bx
      } = xx;
      const Fx = Nx("webm") || Nx("mp4"),
        [kx, sx] = (0, Ux.useState)(cx),
        [ax, wx] = (0, Ux.useState)(gx),
        dx = Fx && Nx(kx);
      if (!Fx) {
        const xx = (0, zx.isMobile)() ? "screen recording" : "OBS";
        return (0, lx.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, lx.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, lx.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${xx}.`
          }), (0, lx.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, lx.jsx)(fx.L, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                Px.options = null, bx()
              },
              children: "Close"
            })
          })]
        })
      }
      const Yx = px ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        qx = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !ax,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            wx(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: ax,
          disabled: !gx,
          disabledReason: Zx,
          onSelect: () => {
            wx(!0)
          }
        }],
        hx = Ix.map((xx => {
          const px = Nx(xx.id);
          return {
            id: xx.id,
            label: xx.label,
            description: xx.description,
            selected: kx === xx.id,
            disabled: !px,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              sx(xx.id)
            }
          }
        }));
      return (0, lx.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, lx.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, lx.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: Yx
        }), (0, lx.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, lx.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, lx.jsx)(vx, {
            cards: qx
          })]
        }), (0, lx.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, lx.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, lx.jsx)(vx, {
            cards: hx
          })]
        }), (0, lx.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, lx.jsx)(fx.p, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !dx,
            onClick: () => {
              Px.options = {
                format: kx,
                includeUi: gx && ax
              }, bx()
            },
            children: "Export"
          }), (0, lx.jsx)(fx.L, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              Px.options = null, bx()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Yx = gx(36909),
      qx = gx(11341),
      hx = gx(6900),
      nx = gx(40557),
      ox = gx(40566);
    let Lx = null;

    function Tx() {
      return function() {
        const xx = (0, ox.c)();
        for (const {
            group: px,
            dataAttr: gx
          }
          of nx.e)
          if (gx && xx[px]) return !0;
        return !1
      }() ? function() {
        var xx;
        return "function" === typeof(null === (xx = navigator.mediaDevices) || void 0 === xx ? void 0 : xx.getDisplayMedia)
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
    async function Cx(xx, px, gx) {
      return xx ? async function() {
        const xx = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const px of xx.getAudioTracks()) px.stop(), xx.removeTrack(px);
        return xx
      }(): px().captureStream(Math.max(1, Math.round(gx)))
    }
    var Hx = gx(42813);
    let Bx = !1;

    function ex(xx) {
      xx.holdInput(!1), (0, Hx.f)(!1)
    }
    async function Xx(xx) {
      var px, gx;
      if ((0, Hx.c)() || Bx) return;
      const Ux = xx();
      if (!Ux) return;
      if (!(0, Yx.g)()) return void Px.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: qx.c.appCantSave.text,
        confirmText: "OK"
      });
      Bx = !0;
      let bx = null;
      const Fx = Ux.playbackMarkInTick,
        {
          canIncludeUi: fx,
          includeUiDisabledReason: zx
        } = Tx();
      try {
        bx = await async function(xx) {
          let {
            hasPlaybackMark: px,
            canIncludeUi: gx,
            includeUiDisabledReason: Zx
          } = xx;
          const Ux = {
              options: null
            },
            bx = Px.NotificationProvider.showCustomPopup({
              body: xx => (0, lx.jsx)(dx, {
                hasPlaybackMark: px,
                canIncludeUi: gx,
                includeUiDisabledReason: Zx,
                selectionRef: Ux,
                closePopup: xx
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await bx.getResult() ? null : Ux.options
        }({
          hasPlaybackMark: null !== Fx,
          canIncludeUi: fx,
          includeUiDisabledReason: zx
        })
      } finally {
        Bx = !1
      }
      if (!bx) return;
      const kx = null !== (px = null === (gx = Ux.startFailure) || void 0 === gx ? void 0 : gx.call(Ux)) && void 0 !== px ? px : null;
      if (null !== kx) return void Px.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: kx
      });
      if (! function(xx) {
          return !(0, Hx.c)() && ((0, Hx.f)(!0), xx.holdInput(!0), !0)
        }(Ux)) return;
      let sx = null;
      try {
        sx = await Cx(bx.includeUi, (() => Ux.canvas()), Ux.Pc)
      } catch (yx) {
        return console.error("Failed to create video stream for export", yx), ex(Ux), void Px.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: yx instanceof Error ? yx.message : "Could not start capture."
        })
      }
      let Nx = null;
      const Ix = [];
      let cx = null,
        vx = null;
      try {
        var nx, ox, Xx;
        Nx = Ux.playbackSpeed(), Ux.closeViewer(), Ux.setPlaybackSpeed(1), Ux.pause(), Ux.seekToTick(null !== Fx && void 0 !== Fx ? Fx : 0);
        const xx = await async function() {
          const xx = hx.Howler.masterGain;
          if (!hx.Howler.ctx || !xx) return null;
          await hx.Howler.ctx.resume();
          const px = hx.Howler.ctx.createMediaStreamDestination();
          xx.connect(px), Lx = px;
          const [gx] = px.stream.getAudioTracks();
          return null !== gx && void 0 !== gx ? gx : null
        }();
        vx = new MediaStream;
        for (const Zx of sx.getVideoTracks()) vx.addTrack(Zx);
        xx && vx.addTrack(xx);
        const px = function(xx) {
          const px = wx(ax(xx));
          if (!px) throw new Error(`No MediaRecorder mime type available for ${xx}`);
          return px
        }(bx.format);
        cx = new MediaRecorder(vx, {
          mimeType: px,
          videoBitsPerSecond: 8e6
        }), cx.ondataavailable = xx => {
          xx.data.size > 0 && Ix.push(xx.data)
        };
        const gx = new Promise((xx => {
          cx.onstop = () => {
            xx()
          }
        }));
        await (null === (nx = Ux.seekSettled) || void 0 === nx ? void 0 : nx.call(Ux));
        const [fx] = sx.getVideoTracks();
        cx.start(250), Ux.play();
        const zx = await
        function(xx, px, gx) {
          return new Promise((Zx => {
            let Px = !1;
            const Ux = xx => {
                Px || (Px = !0, Fx(), px.removeEventListener("ended", bx), Zx(xx))
              },
              bx = () => {
                Ux("captureLost")
              },
              Fx = xx.watchPlayback((() => {
                xx.isPlaying() || Ux("completed")
              }));
            px.addEventListener("ended", bx), gx.onerror = () => {
              Ux("recorderError")
            }, "ended" !== px.readyState ? xx.isPlaying() || Ux("completed") : Ux("captureLost")
          }))
        }(Ux, fx, cx);
        if (Ux.pause(), "inactive" !== cx.state && cx.stop(), await gx, "captureLost" === zx) return void Px.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === zx) return void Px.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const kx = null !== (ox = null === (Xx = Ux.playbackFailure) || void 0 === Xx ? void 0 : Xx.call(Ux)) && void 0 !== ox ? ox : null;
        if (null !== kx) return void Px.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${kx} Nothing was saved.`
        });
        const lx = new Blob(Ix, {
          type: px
        });
        lx.size > 0 ? (0, Zx.d)(lx, function(xx, px) {
          const gx = function(xx) {
            return "mp4" === xx ? "mp4" : "webm"
          }(px);
          if (xx) return `${xx.replace(/\.bloxdreplay$/i,"")}.${gx}`;
          return `bloxd-replay-${Date.now()}.${gx}`
        }(Ux.fileName(), bx.format)) : Px.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (yx) {
        console.error("Replay video export failed", yx), Px.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: yx instanceof Error ? yx.message : "Something went wrong while exporting."
        })
      } finally {
        if (cx && "inactive" !== cx.state) try {
          cx.stop()
        } catch (yx) {
          console.error("Failed to stop MediaRecorder", yx)
        }! function() {
          const xx = hx.Howler.masterGain;
          if (Lx && xx) {
            try {
              xx.disconnect(Lx)
            } catch (yx) {
              console.error("Failed to disconnect Howler export tee", yx)
            }
            Lx = null
          } else Lx = null
        }();
        for (const xx of sx.getTracks()) xx.stop();
        if (vx)
          for (const xx of vx.getTracks()) xx.stop();
        null !== Nx && Ux.setPlaybackSpeed(Nx), Ux.pause(), ex(Ux), Ux.reopenViewer()
      }
    }
  },
  6900: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      Howl: () => Px.Howl,
      Howler: () => Px.Howler,
      howlerOutput: () => fx,
      howlerResumed: () => nx,
      musicOutput: () => Yx,
      readyAudioContext: () => Lx,
      resumeHowler: () => hx,
      whenAudioOutput: () => Ix
    });
    var Zx, Px = gx(6906),
      Ux = gx(5493),
      bx = gx(6272);
    const Fx = Px.Howler,
      fx = Fx;

    function zx() {
      var xx, px;
      if (Fx.ctx || !Fx.usingWebAudio || "undefined" === typeof AudioContext || !(0, bx.f)()) return;
      const gx = navigator.audioSession;
      let Zx;
      "auto" === (null === gx || void 0 === gx ? void 0 : gx.type) && (gx.type = "ambient");
      try {
        Zx = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Px = Zx.createGain();
      Px.gain.setValueAtTime(Fx._muted ? 0 : null !== (xx = Fx._volume) && void 0 !== xx ? xx : 1, Zx.currentTime), Px.connect(Zx.destination), Fx.ctx = Zx, Fx.masterGain = Px, null === (px = Fx._setup) || void 0 === px || px.call(Fx)
    }
    Fx._mobileUnloaded = !0;
    const kx = Fx.volume.bind(Px.Howler);
    Fx.volume = function() {
      return zx(), kx(...arguments)
    };
    const sx = Fx.mute.bind(Px.Howler);
    Fx.mute = xx => (zx(), sx(xx));
    const ax = Px.Howl.prototype,
      wx = ax.init;
    ax.init = function(xx) {
      return zx(), wx.call(this, xx)
    };
    let Nx = [];
    const lx = Fx._setup;

    function Ix(xx) {
      Fx.ctx && Fx.masterGain ? xx() : Nx.push(xx)
    }

    function cx() {
      for (; Fx._html5AudioPool.length < Fx.html5PoolSize;) {
        const xx = new Audio;
        xx._unlocked = !0, Fx._releaseHtml5Audio(xx)
      }
      for (const px of Fx._howls)
        if (!px._webAudio)
          for (const gx of px._getSoundIds()) {
            var xx;
            const Zx = null === (xx = px._soundById(gx)) || void 0 === xx ? void 0 : xx._node;
            Zx && !Zx._unlocked && (Zx._unlocked = !0, Zx.load())
          }
    }
    Fx._setup = function() {
      if (null === lx || void 0 === lx || lx.call(this), Fx.ctx && Fx.masterGain && Nx.length > 0) {
        const px = Nx;
        Nx = [];
        for (const gx of px) try {
          gx()
        } catch (xx) {
          console.error("Audio output waiter failed", xx)
        }
      }
    }, (0, bx.f)() && (Fx._unlockAudio = () => {
      const xx = Fx.ctx;
      if (Fx._audioUnlocked || !xx) return;
      Fx.autoUnlock = !1;
      const px = xx.createBuffer(1, 1, 22050);
      Fx._scratchBuffer = px;
      const gx = new AbortController;
      let Zx = "afterPaint";
      const Px = () => {
          var Zx;
          if (Fx._audioUnlocked) return;
          null === (Zx = Fx._autoResume) || void 0 === Zx || Zx.call(Fx);
          const Px = xx.createBufferSource();
          Px.buffer = px, Px.connect(xx.destination), Px.start(0), xx.resume().catch((() => {})), Px.onended = () => {
            Px.disconnect(0), Fx._audioUnlocked = !0, gx.abort();
            for (const xx of Fx._howls) xx._emit("unlock")
          }
        },
        fx = () => {
          cx(), Px()
        },
        zx = px => {
          if (cx(), "inTap" === Zx) {
            if ("running" === xx.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Px()
          } else "afterPaint" === Zx && (Zx = "queued", (0, Ux.c)(px.timeStamp, (() => {
            Zx = "inTap", Px()
          })))
        };
      for (const Ux of ["touchstart", "touchend"]) document.addEventListener(Ux, fx, {
        capture: !0,
        signal: gx.signal
      });
      for (const Ux of bx.b) document.addEventListener(Ux, zx, {
        capture: !0,
        signal: gx.signal
      })
    });
    let vx = 0;
    const dx = null === (Zx = Fx._autoSuspend) || void 0 === Zx ? void 0 : Zx.bind(Px.Howler);

    function Yx() {
      Lx();
      const {
        ctx: xx,
        masterGain: px
      } = Fx;
      return xx && px ? {
        ctx: xx,
        destination: px,
        holdAwake: xx => {
          var px, gx;
          (vx += xx ? 1 : -1, xx) ? null === (px = Fx._autoResume) || void 0 === px || px.call(Fx): null === (gx = Fx._autoSuspend) || void 0 === gx || gx.call(Fx)
        },
        sleep: () => {
          var px;
          if (vx > 0 || "suspending" === Fx.state || "running" !== xx.state) return;
          qx(), null === (px = Fx._autoSuspend) || void 0 === px || px.call(Fx);
          const gx = Fx._suspendTimer;
          if (null === gx || void 0 === gx) return;
          clearTimeout(gx), Fx._suspendTimer = null, Fx.state = "suspending";
          const Zx = () => {
            var xx, px;
            (Fx.state = "suspended", Fx._resumeAfterSuspend) && (delete Fx._resumeAfterSuspend, null === (xx = Fx._autoResume) || void 0 === xx || xx.call(Fx), null === (px = Fx._autoSuspend) || void 0 === px || px.call(Fx))
          };
          xx.suspend().then(Zx, Zx)
        },
        wake: hx
      } : null
    }

    function qx() {
      Fx._suspendTimer && (clearTimeout(Fx._suspendTimer), Fx._suspendTimer = null)
    }

    function hx() {
      const xx = Fx.ctx;
      if (xx && "running" !== xx.state) {
        if ("suspending" === Fx.state) return Fx._resumeAfterSuspend = !0, void xx.resume().catch((() => {}));
        qx(), xx.resume().then(ox, (() => {}))
      }
    }

    function nx() {
      "suspending" !== Fx.state ? ox() : Fx._resumeAfterSuspend = !0
    }

    function ox() {
      var xx;
      Fx.state = "running";
      for (const px of Fx._howls) px._emit("resume");
      null === (xx = Fx._autoSuspend) || void 0 === xx || xx.call(Fx)
    }

    function Lx() {
      var xx;
      (Fx.volume(), Fx.ctx && Fx.autoUnlock) && (null === (xx = Fx._unlockAudio) || void 0 === xx || xx.call(Fx))
    }
    dx && (Fx._autoSuspend = () => vx > 0 ? Px.Howler : dx())
  },
  54508: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      d: () => Px
    });
    const Zx = ["recording", "freecam", "keyframe"];

    function Px() {
      const xx = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(xx[1]) << 32n | BigInt(xx[0])
    }
  },
  67593: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      HOLD_TIMEOUT_MS: () => zx,
      ReplayViewer: () => sx
    });
    var Zx = gx(11341),
      Px = gx(40542),
      Ux = gx(40524),
      bx = gx(40566),
      Fx = gx(6824),
      fx = gx(54508);
    const zx = 1e4,
      kx = new Set(["LN"]);
    class sx {
      constructor(xx) {
        var px;
        this.deps = xx, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (px = xx.now) && void 0 !== px ? px : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Fx.nd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get vk() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Zx.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(xx, px) {
        var gx, Ux, bx, fx;
        const {
          client: zx
        } = this.deps;
        if (!this.playback) {
          if (!zx.setPlayback(!0)) throw new Error(Zx.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const kx = this.epoch;
        let sx;
        try {
          sx = await zx.open(xx, (() => (0, Px.d)(xx, px)))
        } finally {
          this.loadingOpens--
        }
        if (kx !== this.epoch && "reloading" !== sx) throw new Error(Zx.c.coreStopped.text);
        if ("opening" !== sx) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const xx = function(xx) {
            switch (xx) {
              case "reloading":
                return null;
              case "stopped":
              case Fx.ed.ModuleTrap:
                return Zx.c.coreStopped;
              case Fx.ed.ModuleLoad:
                return Zx.c.viewerLoadFailed;
              case Fx.ed.TooLarge:
                return Zx.c.cantOpen
            }
          }(sx);
          if (null === xx) return;
          throw new Error(xx.text)
        }
        return this.rejectSave(new Error(Zx.c.saveClosed.text)), this.fileName = null !== (gx = null !== (Ux = px.fileName) && void 0 !== Ux ? Ux : null === (bx = px.fileHandle) || void 0 === bx ? void 0 : bx.name) && void 0 !== gx ? gx : null, this.fileHandle = null !== (fx = px.fileHandle) && void 0 !== fx ? fx : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((xx, px) => {
          this.pendingOpen = {
            resolve: xx,
            reject: px
          }
        }))
      }
      play() {
        this.holds.has("LN") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("LN")
      }
      seek(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = this.lastView;
        null !== gx && (px || xx < gx.Hs) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(xx, px)
      }
      setSpeed(xx) {
        this.deps.client.setSpeed(xx)
      }
      setCameraMode(xx) {
        this.deps.client.setCameraMode(xx)
      }
      cycleCameraMode() {
        const xx = this.lastView;
        null !== xx && xx.state !== Fx.nd.None && this.setCameraMode(fx.c[(fx.c.indexOf(xx.cameraMode) + 1) % fx.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(xx) {
        this.edited(this.deps.client.setKeyframe(xx))
      }
      moveKeyframe(xx, px) {
        this.edited(this.deps.client.moveKeyframe(xx, px))
      }
      deleteKeyframes(xx, px) {
        this.edited(this.deps.client.deleteKeyframes(xx, px))
      }
      setMark(xx) {
        this.edited(this.deps.client.setMark(xx))
      }
      crop(xx, px) {
        return !(px <= xx) && (null !== this.pendingSave ? (this.deps.notify(Zx.c.saveBusy), !1) : !!this.deps.client.crop(xx, px) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Zx.c.saveBusy.text)) : new Promise(((xx, px) => {
          const gx = {
            resolve: xx,
            reject: px
          };
          this.pendingSave = gx, this.editsAtSave = this.edits, this.deps.client.save((0, fx.d)()).then((xx => {
            this.pendingSave === gx && this.saveStarted(xx)
          }), (xx => {
            this.pendingSave === gx && this.rejectSave(xx instanceof Error ? xx : new Error(String(xx)))
          }))
        }))
      }
      saveStarted(xx) {
        switch (xx) {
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
      markSaved(xx, px) {
        var gx, Zx;
        this.fileHandle = xx, this.fileName = null !== (gx = null !== (Zx = null === xx || void 0 === xx ? void 0 : xx.name) && void 0 !== Zx ? Zx : px) && void 0 !== gx ? gx : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Zx.c.coreStopped.text)), this.rejectSave(new Error(Zx.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var xx, px, gx;
        const Zx = this.deps.client.view(),
          Px = Zx !== this.lastView;
        this.lastView = Zx, this.opening && null !== Zx && Zx.state !== Fx.nd.None && Zx.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, bx.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Zx && Zx.state === Fx.nd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Zx && Zx.state !== Fx.nd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Ux = 0 === this.settleFrames && 0 === (null !== (xx = null === (px = (gx = this.deps).meshPending) || void 0 === px ? void 0 : px.call(gx)) && void 0 !== xx ? xx : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Ux && this.release("opening"), this.holds.has("seek") && Ux && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Ux && this.release("crop");
        const fx = this.now();
        for (const [bx, Fx] of this.holds) !kx.has(bx) && fx - Fx >= zx && this.release(bx);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Px && this.deps.onChange()
      }
      cropped() {
        (0, bx.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(xx) {
        switch (xx.reason) {
          case Fx.ed.TooLarge:
            break;
          case Fx.ed.Open:
          case Fx.ed.NothingStaged: {
            this.opening = !1, this.release("opening");
            const px = (0, Ux.c)(xx.version) ? Zx.c.replayTooOld : Zx.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(px), this.settleOpen(new Error(px.text));
            break
          }
          case Fx.ed.Crop:
            if (xx.code === Fx.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Zx.c.cropFailed);
            break;
          case Fx.ed.ModuleTrap:
          case Fx.ed.ModuleLoad:
          case Fx.ed.Port:
            this.moduleEnded(xx.reason === Fx.ed.ModuleTrap ? Zx.c.coreStopped : Zx.c.cantOpen);
            break;
          case Fx.ed.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${xx.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(xx) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(xx), this.settleOpen(new Error(xx.text))
      }
      saveDone(xx) {
        const px = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === px || void 0 === px || px.resolve(xx)
      }
      saveFailed(xx) {
        this.rejectSave(new Error(xx ? Zx.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(xx) {
        xx && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Zx.c.cropBusy.text)) : this.deps.notify(Zx.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(xx) {
        const px = this.pendingOpen;
        this.pendingOpen = null, null === xx ? null === px || void 0 === px || px.resolve() : null === px || void 0 === px || px.reject(xx)
      }
      rejectSave(xx) {
        const px = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === px || void 0 === px || px.reject(xx)
      }
      hold(xx) {
        const px = 0 === this.holds.size;
        this.holds.set(xx, this.now()), px && this.deps.setHoldDraws(!0)
      }
      release(xx) {
        this.holds.delete(xx) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  67586: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      MESH_TAIL_MS: () => zx,
      PLAY_START_TIMEOUT_MS: () => Fx,
      startWasmReplayVideoExport: () => sx
    });
    var Zx = gx(42991),
      Px = gx(67593),
      Ux = gx(6824),
      bx = gx(3859);
    const Fx = Px.HOLD_TIMEOUT_MS + 5e3,
      fx = 50,
      zx = 200;

    function kx(xx) {
      var px;
      return (null === (px = xx.view) || void 0 === px ? void 0 : px.state) === Ux.nd.Cropping || xx.vk.includes("crop")
    }

    function sx(xx) {
      return (0, Zx.b)((() => function(xx) {
        var px, gx, Zx, Px, sx, ax;
        const wx = xx.viewer(),
          Nx = null !== (px = null === wx || void 0 === wx ? void 0 : wx.view) && void 0 !== px ? px : null,
          lx = xx.canvas();
        if (!wx || !Nx || Nx.state === Ux.nd.None || 0 === Nx.totalTicks || !lx || kx(wx)) return null;
        const Ix = null !== (gx = xx.now) && void 0 !== gx ? gx : () => performance.now(),
          cx = wx.id,
          vx = () => {
            const px = xx.viewer();
            return px === wx && px.id === cx && px.isOpen ? px : null
          },
          dx = Math.min(null !== (Zx = null === (Px = Nx.mark) || void 0 === Px ? void 0 : Px.outTick) && void 0 !== Zx ? Zx : 1 / 0, Nx.totalTicks - 1);
        let Yx = null,
          qx = !1;
        const hx = () => {
          var xx, px;
          return (null === (xx = vx()) || void 0 === xx || null === (px = xx.view) || void 0 === px ? void 0 : px.state) === Ux.nd.Playing
        };
        return {
          Pc: Ux.Fd,
          playbackMarkInTick: null !== (sx = null === (ax = Nx.mark) || void 0 === ax ? void 0 : ax.inTick) && void 0 !== sx ? sx : null,
          startFailure: () => {
            const xx = vx();
            return null === xx ? "Another replay opened. Export it again from there." : kx(xx) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var xx, px;
            return null !== (xx = null === (px = vx()) || void 0 === px ? void 0 : px.fileName) && void 0 !== xx ? xx : null
          },
          playbackSpeed: () => {
            var xx, px, gx;
            return null !== (xx = null === (px = vx()) || void 0 === px || null === (gx = px.view) || void 0 === gx ? void 0 : gx.speed) && void 0 !== xx ? xx : 1
          },
          setPlaybackSpeed: xx => {
            var px;
            null === (px = vx()) || void 0 === px || px.setSpeed(xx)
          },
          play: () => {
            var xx;
            qx = !1, Yx = Ix(), null === (xx = vx()) || void 0 === xx || xx.play()
          },
          pause: () => {
            var xx;
            null === (xx = vx()) || void 0 === xx || xx.pause()
          },
          seekToTick: xx => {
            var px;
            null === (px = vx()) || void 0 === px || px.seek(xx, !0)
          },
          seekSettled: () => new Promise((xx => {
            const px = setInterval((() => {
              const gx = vx();
              null === gx ? (clearInterval(px), xx()) : gx.vk.includes("seek") || (clearInterval(px), setTimeout(xx, zx))
            }), fx)
          })),
          isPlaying: () => {
            var xx, px, gx;
            return null !== Yx && null !== vx() && (!!hx() || !qx && (null !== (xx = null === (px = vx()) || void 0 === px || null === (gx = px.view) || void 0 === gx ? void 0 : gx.Hs) && void 0 !== xx ? xx : 0) < dx && Ix() - Yx < Fx)
          },
          watchPlayback: px => {
            const gx = xx.watchViewer((() => {
                qx ||= null !== Yx && hx(), px()
              })),
              Zx = setTimeout(px, Fx + 1);
            return () => {
              clearTimeout(Zx), gx()
            }
          },
          playbackFailure: () => {
            var xx, px;
            const gx = vx();
            return null === gx ? "The replay closed before the video finished." : (null !== (xx = null === (px = gx.view) || void 0 === px ? void 0 : px.Hs) && void 0 !== xx ? xx : 0) >= dx ? null : qx ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => lx,
          closeViewer: () => {
            xx.requestViewer("close")
          },
          reopenViewer: () => {
            xx.requestViewer("open")
          },
          holdInput: bx.d
        }
      }(xx)))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);