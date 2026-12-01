export const id = 80;
export const ids = [74, 80, 111];
export const modules = {
  39331: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ox,
      e: () => ix
    });
    var rx = Ox(730),
      Kx = Ox(29),
      hx = Ox(10452);
    const cx = "replayFileKeptForReload",
      Jx = "replayFileKeptForReloadAt",
      tx = "replayFileKeptForReloadTab",
      Sx = 3e5,
      Dx = 5e3;
    async function ox(xx, Hx) {
      const Ox = Date.now(),
        hx = {
          at: Ox,
          bytes: xx,
          source: Hx
        },
        Sx = await Promise.race([(async () => await Kx.e.setItem(Jx, Ox) && Kx.e.setItem(cx, hx))(), (0, rx.X)(Dx).then((() => !1))]);
      Sx || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const ox = {
        at: Ox,
        Wo: Sx
      };
      Kx.j.setItem(tx, ox)
    }
    async function ix() {
      var xx;
      const Hx = Kx.j.getItem(tx);
      null !== Hx && Kx.j.removeItem(tx);
      const Ox = Date.now(),
        rx = await Kx.e.getItem(Jx),
        Dx = null !== Hx && Ox - Hx.at <= Sx,
        ox = null !== Hx && rx === Hx.at;
      let ix = null;
      if (null !== rx && (ox || ("number" !== typeof rx || Ox - rx > Sx)) && (ix = Dx && ox && Hx.Wo ? await Kx.e.getItem(cx) : null, await Promise.all([Kx.e.removeItem(Jx), Kx.e.removeItem(cx)])), !Dx) return null;
      if ((null === (xx = ix) || void 0 === xx ? void 0 : xx.at) !== Hx.at) throw new Error(hx.d.replayNotKept.text);
      return {
        bytes: ix.bytes,
        source: ix.source
      }
    }
  },
  39312: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      i: () => hx,
      m: () => Kx
    });
    const rx = [9];

    function Kx(xx) {
      return rx.includes(xx)
    }

    function hx(xx) {
      return null !== xx && xx >= 3 && xx < rx[0]
    }
  },
  10452: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      f: () => Sx,
      h: () => Dx,
      i: () => tx
    });
    var rx = Ox(21);
    const Kx = 1500,
      hx = 1e3,
      cx = {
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
      Jx = new Set(Object.values(cx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));

    function tx(xx) {
      return xx instanceof Error && Jx.has(xx.message) ? xx.message : void 0
    }

    function Sx(xx) {
      rx.j.ao("hideBottomMessage", xx.text)
    }

    function Dx(xx) {
      var Hx;
      const Ox = null !== (Hx = xx.timeoutMs) && void 0 !== Hx ? Hx : "Error" === xx.type ? Kx : hx;
      rx.j.ao("showBottomMessage", {
        message: xx.text,
        timeoutLength: Ox,
        type: xx.type
      })
    }
  },
  39347: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx,
      e: () => Kx
    });
    const rx = "data-replay-ui-active",
      Kx = [{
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
  39349: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx,
      d: () => ox,
      h: () => Dx
    });
    var rx = Ox(17),
      Kx = Ox(21),
      hx = Ox(39347);

    function cx() {
      const xx = {};
      for (const {
          group: Hx
        }
        of hx.e) xx[Hx] = !0;
      return xx
    }
    let Jx = cx();

    function tx() {
      Kx.j.ao("replayViewer|uiVisibilityChanged")
    }

    function Sx() {
      return Jx
    }

    function Dx(xx, Hx) {
      Jx[xx] !== Hx && (Jx = {
        ...Jx,
        [xx]: Hx
      }, "nametag" === xx && rx.b.set({
        areNametagsHidden: !Hx
      }), tx())
    }

    function ox() {
      Jx = cx(), rx.b.set({
        areNametagsHidden: !1
      }), tx()
    }
  },
  41634: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => bx
    });
    var rx = Ox(2098),
      Kx = Ox(1662),
      hx = Ox(64),
      cx = Ox(1271),
      Jx = Ox.n(cx),
      tx = Ox(1778),
      Sx = Ox(99);
    const Dx = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      ox = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function ix(xx) {
      return "webm" === xx ? Dx : ox
    }

    function Xx(xx) {
      for (const Hx of xx)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Hx)) return Hx;
      return null
    }

    function Ix(xx) {
      return null !== Xx(ix(xx))
    }
    var jx = Ox(1484);
    const Nx = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Ax() {
      return Ix("webm") ? "webm" : Ix("mp4") ? "mp4" : "webm"
    }

    function fx(xx) {
      let {
        cards: Hx
      } = xx;
      return (0, jx.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Hx.map((xx => (0, jx.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, jx.jsx)("div", {
            className: Jx()("ReplayVideoExportOptionCard", {
              Selected: xx.selected,
              Disabled: xx.disabled
            }),
            onClick: () => {
              xx.disabled || xx.onSelect()
            },
            children: (0, jx.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, jx.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: xx.label
              }), (0, jx.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: xx.description
              })]
            })
          }), xx.disabled && xx.disabledReason && (0, jx.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: xx.disabledReason
          })]
        }, xx.id)))
      })
    }
    const Tx = (0, hx.memo)((function(xx) {
      let {
        hasPlaybackMark: Hx,
        canIncludeUi: Ox,
        includeUiDisabledReason: rx,
        selectionRef: Kx,
        closePopup: cx
      } = xx;
      const Jx = Ix("webm") || Ix("mp4"),
        [Dx, ox] = (0, hx.useState)(Ax),
        [ix, Xx] = (0, hx.useState)(Ox),
        Tx = Jx && Ix(Dx);
      if (!Jx) {
        const xx = (0, Sx.isMobile)() ? "screen recording" : "OBS";
        return (0, jx.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, jx.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, jx.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${xx}.`
          }), (0, jx.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, jx.jsx)(tx.M, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                Kx.options = null, cx()
              },
              children: "Close"
            })
          })]
        })
      }
      const ax = Hx ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Px = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !ix,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Xx(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: ix,
          disabled: !Ox,
          disabledReason: rx,
          onSelect: () => {
            Xx(!0)
          }
        }],
        zx = Nx.map((xx => {
          const Hx = Ix(xx.id);
          return {
            id: xx.id,
            label: xx.label,
            description: xx.description,
            selected: Dx === xx.id,
            disabled: !Hx,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              ox(xx.id)
            }
          }
        }));
      return (0, jx.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, jx.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, jx.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: ax
        }), (0, jx.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, jx.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, jx.jsx)(fx, {
            cards: Px
          })]
        }), (0, jx.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, jx.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, jx.jsx)(fx, {
            cards: zx
          })]
        }), (0, jx.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, jx.jsx)(tx.l, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !Tx,
            onClick: () => {
              Kx.options = {
                format: Dx,
                includeUi: Ox && ix
              }, cx()
            },
            children: "Export"
          }), (0, jx.jsx)(tx.M, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              Kx.options = null, cx()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var ax = Ox(6030),
      Px = Ox(39347),
      zx = Ox(39349);
    let Wx = null;

    function Yx() {
      return function() {
        const xx = (0, zx.b)();
        for (const {
            group: Hx,
            dataAttr: Ox
          }
          of Px.e)
          if (Ox && xx[Hx]) return !0;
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
    async function Fx(xx, Hx, Ox) {
      return xx ? async function() {
        const xx = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Hx of xx.getAudioTracks()) Hx.stop(), xx.removeTrack(Hx);
        return xx
      }(): Hx().captureStream(Math.max(1, Math.round(Ox)))
    }
    var ux = Ox(41449);
    let dx = !1;

    function Gx(xx) {
      xx.holdInput(!1), (0, ux.c)(!1)
    }
    async function bx(xx) {
      var Hx, Ox;
      if ((0, ux.b)() || dx) return;
      const hx = xx();
      if (!hx) return;
      dx = !0;
      let cx = null;
      const Jx = hx.playbackMarkInTick,
        {
          canIncludeUi: tx,
          includeUiDisabledReason: Sx
        } = Yx();
      try {
        cx = await async function(xx) {
          let {
            hasPlaybackMark: Hx,
            canIncludeUi: Ox,
            includeUiDisabledReason: rx
          } = xx;
          const hx = {
              options: null
            },
            cx = Kx.NotificationProvider.showCustomPopup({
              body: xx => (0, jx.jsx)(Tx, {
                hasPlaybackMark: Hx,
                canIncludeUi: Ox,
                includeUiDisabledReason: rx,
                selectionRef: hx,
                closePopup: xx
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await cx.getResult() ? null : hx.options
        }({
          hasPlaybackMark: null !== Jx,
          canIncludeUi: tx,
          includeUiDisabledReason: Sx
        })
      } finally {
        dx = !1
      }
      if (!cx) return;
      const Dx = null !== (Hx = null === (Ox = hx.startFailure) || void 0 === Ox ? void 0 : Ox.call(hx)) && void 0 !== Hx ? Hx : null;
      if (null !== Dx) return void Kx.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Dx
      });
      if (! function(xx) {
          return !(0, ux.b)() && ((0, ux.c)(!0), xx.holdInput(!0), !0)
        }(hx)) return;
      let ox = null;
      try {
        ox = await Fx(cx.includeUi, (() => hx.canvas()), hx.KA)
      } catch (Mx) {
        return console.error("Failed to create video stream for export", Mx), Gx(hx), void Kx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Mx instanceof Error ? Mx.message : "Could not start capture."
        })
      }
      let Ix = null;
      const Nx = [];
      let Ax = null,
        fx = null;
      try {
        var Px, zx, bx;
        Ix = hx.playbackSpeed(), hx.closeViewer(), hx.setPlaybackSpeed(1), hx.pause(), hx.seekToTick(null !== Jx && void 0 !== Jx ? Jx : 0);
        const xx = await async function() {
          const xx = ax.Howler.masterGain;
          if (!ax.Howler.ctx || !xx) return null;
          await ax.Howler.ctx.resume();
          const Hx = ax.Howler.ctx.createMediaStreamDestination();
          xx.connect(Hx), Wx = Hx;
          const [Ox] = Hx.stream.getAudioTracks();
          return null !== Ox && void 0 !== Ox ? Ox : null
        }();
        fx = new MediaStream;
        for (const rx of ox.getVideoTracks()) fx.addTrack(rx);
        xx && fx.addTrack(xx);
        const Hx = function(xx) {
          const Hx = Xx(ix(xx));
          if (!Hx) throw new Error(`No MediaRecorder mime type available for ${xx}`);
          return Hx
        }(cx.format);
        Ax = new MediaRecorder(fx, {
          mimeType: Hx,
          videoBitsPerSecond: 8e6
        }), Ax.ondataavailable = xx => {
          xx.data.size > 0 && Nx.push(xx.data)
        };
        const Ox = new Promise((xx => {
          Ax.onstop = () => {
            xx()
          }
        }));
        await (null === (Px = hx.seekSettled) || void 0 === Px ? void 0 : Px.call(hx));
        const [tx] = ox.getVideoTracks();
        Ax.start(250), hx.play();
        const Sx = await
        function(xx, Hx, Ox) {
          return new Promise((rx => {
            let Kx = !1;
            const hx = xx => {
                Kx || (Kx = !0, Jx(), Hx.removeEventListener("ended", cx), rx(xx))
              },
              cx = () => {
                hx("captureLost")
              },
              Jx = xx.watchPlayback((() => {
                xx.isPlaying() || hx("completed")
              }));
            Hx.addEventListener("ended", cx), Ox.onerror = () => {
              hx("recorderError")
            }, "ended" !== Hx.readyState ? xx.isPlaying() || hx("completed") : hx("captureLost")
          }))
        }(hx, tx, Ax);
        if (hx.pause(), "inactive" !== Ax.state && Ax.stop(), await Ox, "captureLost" === Sx) return void Kx.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Sx) return void Kx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Dx = null !== (zx = null === (bx = hx.playbackFailure) || void 0 === bx ? void 0 : bx.call(hx)) && void 0 !== zx ? zx : null;
        if (null !== Dx) return void Kx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Dx} Nothing was saved.`
        });
        const jx = new Blob(Nx, {
          type: Hx
        });
        jx.size > 0 ? (0, rx.e)(jx, function(xx, Hx) {
          const Ox = function(xx) {
            return "mp4" === xx ? "mp4" : "webm"
          }(Hx);
          if (xx) return `${xx.replace(/\.bloxdreplay$/i,"")}.${Ox}`;
          return `bloxd-replay-${Date.now()}.${Ox}`
        }(hx.fileName(), cx.format)) : Kx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Mx) {
        console.error("Replay video export failed", Mx), Kx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Mx instanceof Error ? Mx.message : "Something went wrong while exporting."
        })
      } finally {
        if (Ax && "inactive" !== Ax.state) try {
          Ax.stop()
        } catch (Mx) {
          console.error("Failed to stop MediaRecorder", Mx)
        }! function() {
          const xx = ax.Howler.masterGain;
          if (Wx && xx) {
            try {
              xx.disconnect(Wx)
            } catch (Mx) {
              console.error("Failed to disconnect Howler export tee", Mx)
            }
            Wx = null
          } else Wx = null
        }();
        for (const xx of ox.getTracks()) xx.stop();
        if (fx)
          for (const xx of fx.getTracks()) xx.stop();
        null !== Ix && hx.setPlaybackSpeed(Ix), hx.pause(), Gx(hx), hx.reopenViewer()
      }
    }
  },
  6030: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      Howl: () => Kx.Howl,
      Howler: () => Kx.Howler,
      musicOutput: () => Nx,
      readyAudioContext: () => Ax
    });
    var rx, Kx = Ox(6034),
      hx = Ox(4972),
      cx = Ox(5755);
    const Jx = Kx.Howler;

    function tx() {
      var xx, Hx;
      if (Jx.ctx || !Jx.usingWebAudio || "undefined" === typeof AudioContext || !(0, cx.i)()) return;
      const Ox = navigator.audioSession;
      let rx;
      "auto" === (null === Ox || void 0 === Ox ? void 0 : Ox.type) && (Ox.type = "ambient");
      try {
        rx = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Kx = rx.createGain();
      Kx.gain.setValueAtTime(Jx._muted ? 0 : null !== (xx = Jx._volume) && void 0 !== xx ? xx : 1, rx.currentTime), Kx.connect(rx.destination), Jx.ctx = rx, Jx.masterGain = Kx, null === (Hx = Jx._setup) || void 0 === Hx || Hx.call(Jx)
    }
    Jx._mobileUnloaded = !0;
    const Sx = Jx.volume.bind(Kx.Howler);
    Jx.volume = function() {
      return tx(), Sx(...arguments)
    };
    const Dx = Jx.mute.bind(Kx.Howler);
    Jx.mute = xx => (tx(), Dx(xx));
    const ox = Kx.Howl.prototype,
      ix = ox.init;

    function Xx() {
      for (; Jx._html5AudioPool.length < Jx.html5PoolSize;) {
        const xx = new Audio;
        xx._unlocked = !0, Jx._releaseHtml5Audio(xx)
      }
      for (const Hx of Jx._howls)
        if (!Hx._webAudio)
          for (const Ox of Hx._getSoundIds()) {
            var xx;
            const rx = null === (xx = Hx._soundById(Ox)) || void 0 === xx ? void 0 : xx._node;
            rx && !rx._unlocked && (rx._unlocked = !0, rx.load())
          }
    }
    ox.init = function(xx) {
      return tx(), ix.call(this, xx)
    }, (0, cx.i)() && (Jx._unlockAudio = () => {
      const xx = Jx.ctx;
      if (Jx._audioUnlocked || !xx) return;
      Jx.autoUnlock = !1;
      const Hx = xx.createBuffer(1, 1, 22050);
      Jx._scratchBuffer = Hx;
      const Ox = new AbortController;
      let rx = "afterPaint";
      const Kx = () => {
          var rx;
          if (Jx._audioUnlocked) return;
          null === (rx = Jx._autoResume) || void 0 === rx || rx.call(Jx);
          const Kx = xx.createBufferSource();
          Kx.buffer = Hx, Kx.connect(xx.destination), Kx.start(0), xx.resume().catch((() => {})), Kx.onended = () => {
            Kx.disconnect(0), Jx._audioUnlocked = !0, Ox.abort();
            for (const xx of Jx._howls) xx._emit("unlock")
          }
        },
        tx = () => {
          Xx(), Kx()
        },
        Sx = Hx => {
          if (Xx(), "inTap" === rx) {
            if ("running" === xx.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Kx()
          } else "afterPaint" === rx && (rx = "queued", (0, hx.b)(Hx.timeStamp, (() => {
            rx = "inTap", Kx()
          })))
        };
      for (const hx of ["touchstart", "touchend"]) document.addEventListener(hx, tx, {
        capture: !0,
        signal: Ox.signal
      });
      for (const hx of cx.c) document.addEventListener(hx, Sx, {
        capture: !0,
        signal: Ox.signal
      })
    });
    let Ix = 0;
    const jx = null === (rx = Jx._autoSuspend) || void 0 === rx ? void 0 : rx.bind(Kx.Howler);

    function Nx() {
      Ax();
      const {
        ctx: xx,
        masterGain: Hx
      } = Jx;
      return xx && Hx ? {
        ctx: xx,
        destination: Hx,
        holdAwake: xx => {
          var Hx, Ox;
          (Ix += xx ? 1 : -1, xx) ? null === (Hx = Jx._autoResume) || void 0 === Hx || Hx.call(Jx): null === (Ox = Jx._autoSuspend) || void 0 === Ox || Ox.call(Jx)
        },
        wake: () => {
          var Hx;
          "running" !== xx.state && (null === (Hx = Jx._autoResume) || void 0 === Hx || Hx.call(Jx), xx.resume().catch((() => {})))
        }
      } : null
    }

    function Ax() {
      var xx;
      (Jx.volume(), Jx.ctx && Jx.autoUnlock) && (null === (xx = Jx._unlockAudio) || void 0 === xx || xx.call(Jx))
    }
    jx && (Jx._autoSuspend = () => Ix > 0 ? Kx.Howler : jx())
  },
  52966: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      d: () => Kx
    });
    const rx = ["recording", "freecam", "keyframe"];

    function Kx() {
      const xx = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(xx[1]) << 32n | BigInt(xx[0])
    }
  },
  65455: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      HOLD_TIMEOUT_MS: () => Sx,
      ReplayViewer: () => ox
    });
    var rx = Ox(10452),
      Kx = Ox(39331),
      hx = Ox(39312),
      cx = Ox(39349),
      Jx = Ox(5956),
      tx = Ox(52966);
    const Sx = 1e4,
      Dx = new Set(["eI"]);
    class ox {
      constructor(xx) {
        var Hx;
        this.deps = xx, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Hx = xx.now) && void 0 !== Hx ? Hx : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Jx.Tc.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get UJ() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? rx.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(xx, Hx) {
        var Ox, hx, cx, tx;
        const {
          client: Sx
        } = this.deps;
        if (!this.playback) {
          if (!Sx.setPlayback(!0)) throw new Error(rx.d.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Dx = this.epoch;
        let ox;
        try {
          ox = await Sx.open(xx, (() => (0, Kx.c)(xx, Hx)))
        } finally {
          this.loadingOpens--
        }
        if (Dx !== this.epoch && "reloading" !== ox) throw new Error(rx.d.coreStopped.text);
        if ("opening" !== ox) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const xx = function(xx) {
            switch (xx) {
              case "reloading":
                return null;
              case "stopped":
              case Jx.Lc.ModuleTrap:
                return rx.d.coreStopped;
              case Jx.Lc.ModuleLoad:
                return rx.d.viewerLoadFailed;
              case Jx.Lc.TooLarge:
                return rx.d.cantOpen
            }
          }(ox);
          if (null === xx) return;
          throw new Error(xx.text)
        }
        return this.rejectSave(new Error(rx.d.saveClosed.text)), this.fileName = null !== (Ox = null !== (hx = Hx.fileName) && void 0 !== hx ? hx : null === (cx = Hx.fileHandle) || void 0 === cx ? void 0 : cx.name) && void 0 !== Ox ? Ox : null, this.fileHandle = null !== (tx = Hx.fileHandle) && void 0 !== tx ? tx : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((xx, Hx) => {
          this.pendingOpen = {
            resolve: xx,
            reject: Hx
          }
        }))
      }
      play() {
        this.holds.has("eI") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("eI")
      }
      seek(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = this.lastView;
        null !== Ox && (Hx || xx < Ox.xi) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(xx, Hx)
      }
      setSpeed(xx) {
        this.deps.client.setSpeed(xx)
      }
      setCameraMode(xx) {
        this.deps.client.setCameraMode(xx)
      }
      cycleCameraMode() {
        const xx = this.lastView;
        null !== xx && xx.state !== Jx.Tc.None && this.setCameraMode(tx.c[(tx.c.indexOf(xx.cameraMode) + 1) % tx.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(xx) {
        this.edited(this.deps.client.setKeyframe(xx))
      }
      moveKeyframe(xx, Hx) {
        this.edited(this.deps.client.moveKeyframe(xx, Hx))
      }
      deleteKeyframes(xx, Hx) {
        this.edited(this.deps.client.deleteKeyframes(xx, Hx))
      }
      setMark(xx) {
        this.edited(this.deps.client.setMark(xx))
      }
      crop(xx, Hx) {
        return !(Hx <= xx) && (null !== this.pendingSave ? (this.deps.notify(rx.d.saveBusy), !1) : !!this.deps.client.crop(xx, Hx) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(rx.d.saveBusy.text)) : new Promise(((xx, Hx) => {
          const Ox = {
            resolve: xx,
            reject: Hx
          };
          this.pendingSave = Ox, this.editsAtSave = this.edits, this.deps.client.save((0, tx.d)()).then((xx => {
            this.pendingSave === Ox && this.saveStarted(xx)
          }), (xx => {
            this.pendingSave === Ox && this.rejectSave(xx instanceof Error ? xx : new Error(String(xx)))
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
      markSaved(xx, Hx) {
        var Ox, rx;
        this.fileHandle = xx, this.fileName = null !== (Ox = null !== (rx = null === xx || void 0 === xx ? void 0 : xx.name) && void 0 !== rx ? rx : Hx) && void 0 !== Ox ? Ox : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(rx.d.coreStopped.text)), this.rejectSave(new Error(rx.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var xx, Hx, Ox;
        const rx = this.deps.client.view(),
          Kx = rx !== this.lastView;
        this.lastView = rx, this.opening && null !== rx && rx.state !== Jx.Tc.None && rx.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, cx.d)()), this.cropAsked ? (this.cropAsked = !1, null !== rx && rx.state === Jx.Tc.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== rx && rx.state !== Jx.Tc.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const hx = 0 === this.settleFrames && 0 === (null !== (xx = null === (Hx = (Ox = this.deps).meshPending) || void 0 === Hx ? void 0 : Hx.call(Ox)) && void 0 !== xx ? xx : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && hx && this.release("opening"), this.holds.has("seek") && hx && this.release("seek"), this.holds.has("crop") && !this.cropRunning && hx && this.release("crop");
        const tx = this.now();
        for (const [cx, Jx] of this.holds) !Dx.has(cx) && tx - Jx >= Sx && this.release(cx);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Kx && this.deps.onChange()
      }
      cropped() {
        (0, cx.d)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(xx) {
        switch (xx.reason) {
          case Jx.Lc.TooLarge:
            break;
          case Jx.Lc.Open:
          case Jx.Lc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Hx = (0, hx.i)(xx.version) ? rx.d.replayTooOld : rx.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(Hx), this.settleOpen(new Error(Hx.text));
            break
          }
          case Jx.Lc.Crop:
            if (xx.code === Jx.Kc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(rx.d.cropFailed);
            break;
          case Jx.Lc.ModuleTrap:
          case Jx.Lc.ModuleLoad:
          case Jx.Lc.Port:
            this.moduleEnded(xx.reason === Jx.Lc.ModuleTrap ? rx.d.coreStopped : rx.d.cantOpen);
            break;
          case Jx.Lc.NotLive:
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
        const Hx = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Hx || void 0 === Hx || Hx.resolve(xx)
      }
      saveFailed(xx) {
        this.rejectSave(new Error(xx ? rx.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(xx) {
        xx && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(rx.d.cropBusy.text)) : this.deps.notify(rx.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(xx) {
        const Hx = this.pendingOpen;
        this.pendingOpen = null, null === xx ? null === Hx || void 0 === Hx || Hx.resolve() : null === Hx || void 0 === Hx || Hx.reject(xx)
      }
      rejectSave(xx) {
        const Hx = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Hx || void 0 === Hx || Hx.reject(xx)
      }
      hold(xx) {
        const Hx = 0 === this.holds.size;
        this.holds.set(xx, this.now()), Hx && this.deps.setHoldDraws(!0)
      }
      release(xx) {
        this.holds.delete(xx) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65446: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      MESH_TAIL_MS: () => Sx,
      PLAY_START_TIMEOUT_MS: () => Jx,
      startWasmReplayVideoExport: () => ox
    });
    var rx = Ox(41634),
      Kx = Ox(65455),
      hx = Ox(5956),
      cx = Ox(3611);
    const Jx = Kx.HOLD_TIMEOUT_MS + 5e3,
      tx = 50,
      Sx = 200;

    function Dx(xx) {
      var Hx;
      return (null === (Hx = xx.view) || void 0 === Hx ? void 0 : Hx.state) === hx.Tc.Cropping || xx.UJ.includes("crop")
    }

    function ox(xx) {
      return (0, rx.c)((() => function(xx) {
        var Hx, Ox, rx, Kx, ox, ix;
        const Xx = xx.viewer(),
          Ix = null !== (Hx = null === Xx || void 0 === Xx ? void 0 : Xx.view) && void 0 !== Hx ? Hx : null,
          jx = xx.canvas();
        if (!Xx || !Ix || Ix.state === hx.Tc.None || 0 === Ix.totalTicks || !jx || Dx(Xx)) return null;
        const Nx = null !== (Ox = xx.now) && void 0 !== Ox ? Ox : () => performance.now(),
          Ax = Xx.id,
          fx = () => {
            const Hx = xx.viewer();
            return Hx === Xx && Hx.id === Ax && Hx.isOpen ? Hx : null
          },
          Tx = Math.min(null !== (rx = null === (Kx = Ix.mark) || void 0 === Kx ? void 0 : Kx.outTick) && void 0 !== rx ? rx : 1 / 0, Ix.totalTicks - 1);
        let ax = null,
          Px = !1;
        const zx = () => {
          var xx, Hx;
          return (null === (xx = fx()) || void 0 === xx || null === (Hx = xx.view) || void 0 === Hx ? void 0 : Hx.state) === hx.Tc.Playing
        };
        return {
          KA: hx.hd,
          playbackMarkInTick: null !== (ox = null === (ix = Ix.mark) || void 0 === ix ? void 0 : ix.inTick) && void 0 !== ox ? ox : null,
          startFailure: () => {
            const xx = fx();
            return null === xx ? "Another replay opened. Export it again from there." : Dx(xx) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = fx()) || void 0 === Hx ? void 0 : Hx.fileName) && void 0 !== xx ? xx : null
          },
          playbackSpeed: () => {
            var xx, Hx, Ox;
            return null !== (xx = null === (Hx = fx()) || void 0 === Hx || null === (Ox = Hx.view) || void 0 === Ox ? void 0 : Ox.speed) && void 0 !== xx ? xx : 1
          },
          setPlaybackSpeed: xx => {
            var Hx;
            null === (Hx = fx()) || void 0 === Hx || Hx.setSpeed(xx)
          },
          play: () => {
            var xx;
            Px = !1, ax = Nx(), null === (xx = fx()) || void 0 === xx || xx.play()
          },
          pause: () => {
            var xx;
            null === (xx = fx()) || void 0 === xx || xx.pause()
          },
          seekToTick: xx => {
            var Hx;
            null === (Hx = fx()) || void 0 === Hx || Hx.seek(xx, !0)
          },
          seekSettled: () => new Promise((xx => {
            const Hx = setInterval((() => {
              const Ox = fx();
              null === Ox ? (clearInterval(Hx), xx()) : Ox.UJ.includes("seek") || (clearInterval(Hx), setTimeout(xx, Sx))
            }), tx)
          })),
          isPlaying: () => {
            var xx, Hx, Ox;
            return null !== ax && null !== fx() && (!!zx() || !Px && (null !== (xx = null === (Hx = fx()) || void 0 === Hx || null === (Ox = Hx.view) || void 0 === Ox ? void 0 : Ox.xi) && void 0 !== xx ? xx : 0) < Tx && Nx() - ax < Jx)
          },
          watchPlayback: Hx => {
            const Ox = xx.watchViewer((() => {
                Px ||= null !== ax && zx(), Hx()
              })),
              rx = setTimeout(Hx, Jx + 1);
            return () => {
              clearTimeout(rx), Ox()
            }
          },
          playbackFailure: () => {
            var xx, Hx;
            const Ox = fx();
            return null === Ox ? "The replay closed before the video finished." : (null !== (xx = null === (Hx = Ox.view) || void 0 === Hx ? void 0 : Hx.xi) && void 0 !== xx ? xx : 0) >= Tx ? null : Px ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => jx,
          closeViewer: () => {
            xx.requestViewer("close")
          },
          reopenViewer: () => {
            xx.requestViewer("open")
          },
          holdInput: cx.g
        }
      }(xx)))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);