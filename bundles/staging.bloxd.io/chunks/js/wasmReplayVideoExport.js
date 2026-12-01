export const id = 83;
export const ids = [77, 83, 116];
export const modules = {
  39416: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      f: () => Ne,
      h: () => Fe,
      l: () => ge,
      n: () => Qe
    });
    var Be = Pe(105),
      fe = Pe(2047);
    const Ee = ".bloxdreplay",
      Ne = "application/octet-stream";

    function Qe() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Ee}`
    }

    function Fe() {
      return !(0, Be.isMobileApp)()
    }

    function ge(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe();
      return (0, fe.d)(new Blob([ee], {
        type: Ne
      }), Me), Me
    }
  },
  39442: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ke,
      e: () => ke
    });
    var Be = Pe(666),
      fe = Pe(36),
      Ee = Pe(10410);
    const Ne = "replayFileKeptForReload",
      Qe = "replayFileKeptForReloadAt",
      Fe = "replayFileKeptForReloadTab",
      ge = 3e5,
      Ue = 5e3;
    async function Ke(ee, Me) {
      const Pe = Date.now(),
        Ee = {
          at: Pe,
          bytes: ee,
          source: Me
        },
        ge = await Promise.race([(async () => await fe.g.setItem(Qe, Pe) && fe.g.setItem(Ne, Ee))(), (0, Be.T)(Ue).then((() => !1))]);
      ge || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Ke = {
        at: Pe,
        hU: ge
      };
      fe.l.setItem(Fe, Ke)
    }
    async function ke() {
      var ee;
      const Me = fe.l.getItem(Fe);
      null !== Me && fe.l.removeItem(Fe);
      const Pe = Date.now(),
        Be = await fe.g.getItem(Qe),
        Ue = null !== Me && Pe - Me.at <= ge,
        Ke = null !== Me && Be === Me.at;
      let ke = null;
      if (null !== Be && (Ke || ("number" !== typeof Be || Pe - Be > ge)) && (ke = Ue && Ke && Me.hU ? await fe.g.getItem(Ne) : null, await Promise.all([fe.g.removeItem(Qe), fe.g.removeItem(Ne)])), !Ue) return null;
      if ((null === (ee = ke) || void 0 === ee ? void 0 : ee.at) !== Me.at) throw new Error(Ee.b.replayNotKept.text);
      return {
        bytes: ke.bytes,
        source: ke.source
      }
    }
  },
  39425: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      h: () => Ee,
      i: () => fe
    });
    const Be = [9];

    function fe(ee) {
      return Be.includes(ee)
    }

    function Ee(ee) {
      return null !== ee && ee >= 3 && ee < Be[0]
    }
  },
  10410: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      c: () => ge,
      g: () => Ue,
      j: () => Fe
    });
    var Be = Pe(26);
    const fe = 1500,
      Ee = 1e3,
      Ne = {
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
      Qe = new Set(Object.values(Ne).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function Fe(ee) {
      return ee instanceof Error && Qe.has(ee.message) ? ee.message : void 0
    }

    function ge(ee) {
      Be.i.cU("hideBottomMessage", ee.text)
    }

    function Ue(ee) {
      var Me;
      const Pe = null !== (Me = ee.timeoutMs) && void 0 !== Me ? Me : "Error" === ee.type ? fe : Ee;
      Be.i.cU("showBottomMessage", {
        message: ee.text,
        timeoutLength: Pe,
        type: ee.type
      })
    }
  },
  39457: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => fe
    });
    const Be = "data-replay-ui-active",
      fe = [{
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
  39466: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge,
      f: () => Ke,
      j: () => Ue
    });
    var Be = Pe(24),
      fe = Pe(26),
      Ee = Pe(39457);

    function Ne() {
      const ee = {};
      for (const {
          group: Me
        }
        of Ee.i) ee[Me] = !0;
      return ee
    }
    let Qe = Ne();

    function Fe() {
      fe.i.cU("replayViewer|uiVisibilityChanged")
    }

    function ge() {
      return Qe
    }

    function Ue(ee, Me) {
      Qe[ee] !== Me && (Qe = {
        ...Qe,
        [ee]: Me
      }, "nametag" === ee && Be.d.set({
        areNametagsHidden: !Me
      }), Fe())
    }

    function Ke() {
      Qe = Ne(), Be.d.set({
        areNametagsHidden: !1
      }), Fe()
    }
  },
  41838: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Je
    });
    var Be = Pe(2047),
      fe = Pe(1605),
      Ee = Pe(59),
      Ne = Pe(1251),
      Qe = Pe.n(Ne),
      Fe = Pe(1702),
      ge = Pe(105);
    const Ue = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Ke = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function ke(ee) {
      return "webm" === ee ? Ue : Ke
    }

    function ie(ee) {
      for (const Me of ee)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Me)) return Me;
      return null
    }

    function de(ee) {
      return null !== ie(ke(ee))
    }
    var me = Pe(1456);
    const Oe = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Re() {
      return de("webm") ? "webm" : de("mp4") ? "mp4" : "webm"
    }

    function ue(ee) {
      let {
        cards: Me
      } = ee;
      return (0, me.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Me.map((ee => (0, me.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, me.jsx)("div", {
            className: Qe()("ReplayVideoExportOptionCard", {
              Selected: ee.selected,
              Disabled: ee.disabled
            }),
            onClick: () => {
              ee.disabled || ee.onSelect()
            },
            children: (0, me.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, me.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ee.label
              }), (0, me.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ee.description
              })]
            })
          }), ee.disabled && ee.disabledReason && (0, me.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ee.disabledReason
          })]
        }, ee.id)))
      })
    }
    const Ze = (0, Ee.memo)((function(ee) {
      let {
        hasPlaybackMark: Me,
        canIncludeUi: Pe,
        includeUiDisabledReason: Be,
        selectionRef: fe,
        closePopup: Ne
      } = ee;
      const Qe = de("webm") || de("mp4"),
        [Ue, Ke] = (0, Ee.useState)(Re),
        [ke, ie] = (0, Ee.useState)(Pe),
        Ze = Qe && de(Ue);
      if (!Qe) {
        const ee = (0, ge.isMobile)() ? "screen recording" : "OBS";
        return (0, me.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, me.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, me.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ee}.`
          }), (0, me.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, me.jsx)(Fe.K, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                fe.options = null, Ne()
              },
              children: "Close"
            })
          })]
        })
      }
      const Se = Me ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        re = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !ke,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            ie(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: ke,
          disabled: !Pe,
          disabledReason: Be,
          onSelect: () => {
            ie(!0)
          }
        }],
        Ie = Oe.map((ee => {
          const Me = de(ee.id);
          return {
            id: ee.id,
            label: ee.label,
            description: ee.description,
            selected: Ue === ee.id,
            disabled: !Me,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Ke(ee.id)
            }
          }
        }));
      return (0, me.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, me.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, me.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: Se
        }), (0, me.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, me.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, me.jsx)(ue, {
            cards: re
          })]
        }), (0, me.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, me.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, me.jsx)(ue, {
            cards: Ie
          })]
        }), (0, me.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, me.jsx)(Fe.o, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !Ze,
            onClick: () => {
              fe.options = {
                format: Ue,
                includeUi: Pe && ke
              }, Ne()
            },
            children: "Export"
          }), (0, me.jsx)(Fe.K, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              fe.options = null, Ne()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Se = Pe(39416),
      re = Pe(10410),
      Ie = Pe(6016),
      De = Pe(39457),
      be = Pe(39466);
    let ve = null;

    function ne() {
      return function() {
        const ee = (0, be.b)();
        for (const {
            group: Me,
            dataAttr: Pe
          }
          of De.i)
          if (Pe && ee[Me]) return !0;
        return !1
      }() ? function() {
        var ee;
        return "function" === typeof(null === (ee = navigator.mediaDevices) || void 0 === ee ? void 0 : ee.getDisplayMedia)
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
    async function Ae(ee, Me, Pe) {
      return ee ? async function() {
        const ee = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Me of ee.getAudioTracks()) Me.stop(), ee.removeTrack(Me);
        return ee
      }(): Me().captureStream(Math.max(1, Math.round(Pe)))
    }
    var ae = Pe(41652);
    let oe = !1;

    function we(ee) {
      ee.holdInput(!1), (0, ae.h)(!1)
    }
    async function Je(ee) {
      var Me, Pe;
      if ((0, ae.e)() || oe) return;
      const Ee = ee();
      if (!Ee) return;
      if (!(0, Se.h)()) return void fe.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: re.b.appCantSave.text
      });
      oe = !0;
      let Ne = null;
      const Qe = Ee.playbackMarkInTick,
        {
          canIncludeUi: Fe,
          includeUiDisabledReason: ge
        } = ne();
      try {
        Ne = await async function(ee) {
          let {
            hasPlaybackMark: Me,
            canIncludeUi: Pe,
            includeUiDisabledReason: Be
          } = ee;
          const Ee = {
              options: null
            },
            Ne = fe.NotificationProvider.showCustomPopup({
              body: ee => (0, me.jsx)(Ze, {
                hasPlaybackMark: Me,
                canIncludeUi: Pe,
                includeUiDisabledReason: Be,
                selectionRef: Ee,
                closePopup: ee
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Ne.getResult() ? null : Ee.options
        }({
          hasPlaybackMark: null !== Qe,
          canIncludeUi: Fe,
          includeUiDisabledReason: ge
        })
      } finally {
        oe = !1
      }
      if (!Ne) return;
      const Ue = null !== (Me = null === (Pe = Ee.startFailure) || void 0 === Pe ? void 0 : Pe.call(Ee)) && void 0 !== Me ? Me : null;
      if (null !== Ue) return void fe.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Ue
      });
      if (! function(ee) {
          return !(0, ae.e)() && ((0, ae.h)(!0), ee.holdInput(!0), !0)
        }(Ee)) return;
      let Ke = null;
      try {
        Ke = await Ae(Ne.includeUi, (() => Ee.canvas()), Ee.qO)
      } catch (Xe) {
        return console.error("Failed to create video stream for export", Xe), we(Ee), void fe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Xe instanceof Error ? Xe.message : "Could not start capture."
        })
      }
      let de = null;
      const Oe = [];
      let Re = null,
        ue = null;
      try {
        var De, be, Je;
        de = Ee.playbackSpeed(), Ee.closeViewer(), Ee.setPlaybackSpeed(1), Ee.pause(), Ee.seekToTick(null !== Qe && void 0 !== Qe ? Qe : 0);
        const ee = await async function() {
          const ee = Ie.Howler.masterGain;
          if (!Ie.Howler.ctx || !ee) return null;
          await Ie.Howler.ctx.resume();
          const Me = Ie.Howler.ctx.createMediaStreamDestination();
          ee.connect(Me), ve = Me;
          const [Pe] = Me.stream.getAudioTracks();
          return null !== Pe && void 0 !== Pe ? Pe : null
        }();
        ue = new MediaStream;
        for (const Be of Ke.getVideoTracks()) ue.addTrack(Be);
        ee && ue.addTrack(ee);
        const Me = function(ee) {
          const Me = ie(ke(ee));
          if (!Me) throw new Error(`No MediaRecorder mime type available for ${ee}`);
          return Me
        }(Ne.format);
        Re = new MediaRecorder(ue, {
          mimeType: Me,
          videoBitsPerSecond: 8e6
        }), Re.ondataavailable = ee => {
          ee.data.size > 0 && Oe.push(ee.data)
        };
        const Pe = new Promise((ee => {
          Re.onstop = () => {
            ee()
          }
        }));
        await (null === (De = Ee.seekSettled) || void 0 === De ? void 0 : De.call(Ee));
        const [Fe] = Ke.getVideoTracks();
        Re.start(250), Ee.play();
        const ge = await
        function(ee, Me, Pe) {
          return new Promise((Be => {
            let fe = !1;
            const Ee = ee => {
                fe || (fe = !0, Qe(), Me.removeEventListener("ended", Ne), Be(ee))
              },
              Ne = () => {
                Ee("captureLost")
              },
              Qe = ee.watchPlayback((() => {
                ee.isPlaying() || Ee("completed")
              }));
            Me.addEventListener("ended", Ne), Pe.onerror = () => {
              Ee("recorderError")
            }, "ended" !== Me.readyState ? ee.isPlaying() || Ee("completed") : Ee("captureLost")
          }))
        }(Ee, Fe, Re);
        if (Ee.pause(), "inactive" !== Re.state && Re.stop(), await Pe, "captureLost" === ge) return void fe.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === ge) return void fe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Ue = null !== (be = null === (Je = Ee.playbackFailure) || void 0 === Je ? void 0 : Je.call(Ee)) && void 0 !== be ? be : null;
        if (null !== Ue) return void fe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Ue} Nothing was saved.`
        });
        const me = new Blob(Oe, {
          type: Me
        });
        me.size > 0 ? (0, Be.d)(me, function(ee, Me) {
          const Pe = function(ee) {
            return "mp4" === ee ? "mp4" : "webm"
          }(Me);
          if (ee) return `${ee.replace(/\.bloxdreplay$/i,"")}.${Pe}`;
          return `bloxd-replay-${Date.now()}.${Pe}`
        }(Ee.fileName(), Ne.format)) : fe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Xe) {
        console.error("Replay video export failed", Xe), fe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Xe instanceof Error ? Xe.message : "Something went wrong while exporting."
        })
      } finally {
        if (Re && "inactive" !== Re.state) try {
          Re.stop()
        } catch (Xe) {
          console.error("Failed to stop MediaRecorder", Xe)
        }! function() {
          const ee = Ie.Howler.masterGain;
          if (ve && ee) {
            try {
              ee.disconnect(ve)
            } catch (Xe) {
              console.error("Failed to disconnect Howler export tee", Xe)
            }
            ve = null
          } else ve = null
        }();
        for (const ee of Ke.getTracks()) ee.stop();
        if (ue)
          for (const ee of ue.getTracks()) ee.stop();
        null !== de && Ee.setPlaybackSpeed(de), Ee.pause(), we(Ee), Ee.reopenViewer()
      }
    }
  },
  6016: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Howl: () => fe.Howl,
      Howler: () => fe.Howler,
      musicOutput: () => Ze,
      readyAudioContext: () => Se,
      whenAudioOutput: () => me
    });
    var Be, fe = Pe(6021),
      Ee = Pe(4887),
      Ne = Pe(5662);
    const Qe = fe.Howler;

    function Fe() {
      var ee, Me;
      if (Qe.ctx || !Qe.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ne.f)()) return;
      const Pe = navigator.audioSession;
      let Be;
      "auto" === (null === Pe || void 0 === Pe ? void 0 : Pe.type) && (Pe.type = "ambient");
      try {
        Be = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const fe = Be.createGain();
      fe.gain.setValueAtTime(Qe._muted ? 0 : null !== (ee = Qe._volume) && void 0 !== ee ? ee : 1, Be.currentTime), fe.connect(Be.destination), Qe.ctx = Be, Qe.masterGain = fe, null === (Me = Qe._setup) || void 0 === Me || Me.call(Qe)
    }
    Qe._mobileUnloaded = !0;
    const ge = Qe.volume.bind(fe.Howler);
    Qe.volume = function() {
      return Fe(), ge(...arguments)
    };
    const Ue = Qe.mute.bind(fe.Howler);
    Qe.mute = ee => (Fe(), Ue(ee));
    const Ke = fe.Howl.prototype,
      ke = Ke.init;
    Ke.init = function(ee) {
      return Fe(), ke.call(this, ee)
    };
    let ie = [];
    const de = Qe._setup;

    function me(ee) {
      Qe.ctx && Qe.masterGain ? ee() : ie.push(ee)
    }

    function Oe() {
      for (; Qe._html5AudioPool.length < Qe.html5PoolSize;) {
        const ee = new Audio;
        ee._unlocked = !0, Qe._releaseHtml5Audio(ee)
      }
      for (const Me of Qe._howls)
        if (!Me._webAudio)
          for (const Pe of Me._getSoundIds()) {
            var ee;
            const Be = null === (ee = Me._soundById(Pe)) || void 0 === ee ? void 0 : ee._node;
            Be && !Be._unlocked && (Be._unlocked = !0, Be.load())
          }
    }
    Qe._setup = function() {
      if (null === de || void 0 === de || de.call(this), Qe.ctx && Qe.masterGain && ie.length > 0) {
        const Me = ie;
        ie = [];
        for (const Pe of Me) try {
          Pe()
        } catch (ee) {
          console.error("Audio output waiter failed", ee)
        }
      }
    }, (0, Ne.f)() && (Qe._unlockAudio = () => {
      const ee = Qe.ctx;
      if (Qe._audioUnlocked || !ee) return;
      Qe.autoUnlock = !1;
      const Me = ee.createBuffer(1, 1, 22050);
      Qe._scratchBuffer = Me;
      const Pe = new AbortController;
      let Be = "afterPaint";
      const fe = () => {
          var Be;
          if (Qe._audioUnlocked) return;
          null === (Be = Qe._autoResume) || void 0 === Be || Be.call(Qe);
          const fe = ee.createBufferSource();
          fe.buffer = Me, fe.connect(ee.destination), fe.start(0), ee.resume().catch((() => {})), fe.onended = () => {
            fe.disconnect(0), Qe._audioUnlocked = !0, Pe.abort();
            for (const ee of Qe._howls) ee._emit("unlock")
          }
        },
        Fe = () => {
          Oe(), fe()
        },
        ge = Me => {
          if (Oe(), "inTap" === Be) {
            if ("running" === ee.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), fe()
          } else "afterPaint" === Be && (Be = "queued", (0, Ee.d)(Me.timeStamp, (() => {
            Be = "inTap", fe()
          })))
        };
      for (const Ee of ["touchstart", "touchend"]) document.addEventListener(Ee, Fe, {
        capture: !0,
        signal: Pe.signal
      });
      for (const Ee of Ne.b) document.addEventListener(Ee, ge, {
        capture: !0,
        signal: Pe.signal
      })
    });
    let Re = 0;
    const ue = null === (Be = Qe._autoSuspend) || void 0 === Be ? void 0 : Be.bind(fe.Howler);

    function Ze() {
      Se();
      const {
        ctx: ee,
        masterGain: Me
      } = Qe;
      return ee && Me ? {
        ctx: ee,
        destination: Me,
        holdAwake: ee => {
          var Me, Pe;
          (Re += ee ? 1 : -1, ee) ? null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe): null === (Pe = Qe._autoSuspend) || void 0 === Pe || Pe.call(Qe)
        },
        wake: () => {
          var Me;
          "running" !== ee.state && (null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe), ee.resume().catch((() => {})))
        }
      } : null
    }

    function Se() {
      var ee;
      (Qe.volume(), Qe.ctx && Qe.autoUnlock) && (null === (ee = Qe._unlockAudio) || void 0 === ee || ee.call(Qe))
    }
    ue && (Qe._autoSuspend = () => Re > 0 ? fe.Howler : ue())
  },
  53261: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      g: () => fe
    });
    const Be = ["recording", "freecam", "keyframe"];

    function fe() {
      const ee = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ee[1]) << 32n | BigInt(ee[0])
    }
  },
  65965: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      HOLD_TIMEOUT_MS: () => ge,
      ReplayViewer: () => Ke
    });
    var Be = Pe(10410),
      fe = Pe(39442),
      Ee = Pe(39425),
      Ne = Pe(39466),
      Qe = Pe(5944),
      Fe = Pe(53261);
    const ge = 1e4,
      Ue = new Set(["rd"]);
    class Ke {
      constructor(ee) {
        var Me;
        this.deps = ee, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Me = ee.now) && void 0 !== Me ? Me : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Qe.ad.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get Gg() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Be.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ee, Me) {
        var Pe, Ee, Ne, Fe;
        const {
          client: ge
        } = this.deps;
        if (!this.playback) {
          if (!ge.setPlayback(!0)) throw new Error(Be.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Ue = this.epoch;
        let Ke;
        try {
          Ke = await ge.open(ee, (() => (0, fe.b)(ee, Me)))
        } finally {
          this.loadingOpens--
        }
        if (Ue !== this.epoch && "reloading" !== Ke) throw new Error(Be.b.coreStopped.text);
        if ("opening" !== Ke) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ee = function(ee) {
            switch (ee) {
              case "reloading":
                return null;
              case "stopped":
              case Qe.Rc.ModuleTrap:
                return Be.b.coreStopped;
              case Qe.Rc.ModuleLoad:
                return Be.b.viewerLoadFailed;
              case Qe.Rc.TooLarge:
                return Be.b.cantOpen
            }
          }(Ke);
          if (null === ee) return;
          throw new Error(ee.text)
        }
        return this.rejectSave(new Error(Be.b.saveClosed.text)), this.fileName = null !== (Pe = null !== (Ee = Me.fileName) && void 0 !== Ee ? Ee : null === (Ne = Me.fileHandle) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : null, this.fileHandle = null !== (Fe = Me.fileHandle) && void 0 !== Fe ? Fe : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ee, Me) => {
          this.pendingOpen = {
            resolve: ee,
            reject: Me
          }
        }))
      }
      play() {
        this.holds.has("rd") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("rd")
      }
      seek(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = this.lastView;
        null !== Pe && (Me || ee < Pe.IK) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ee, Me)
      }
      setSpeed(ee) {
        this.deps.client.setSpeed(ee)
      }
      setCameraMode(ee) {
        this.deps.client.setCameraMode(ee)
      }
      cycleCameraMode() {
        const ee = this.lastView;
        null !== ee && ee.state !== Qe.ad.None && this.setCameraMode(Fe.d[(Fe.d.indexOf(ee.cameraMode) + 1) % Fe.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ee) {
        this.edited(this.deps.client.setKeyframe(ee))
      }
      moveKeyframe(ee, Me) {
        this.edited(this.deps.client.moveKeyframe(ee, Me))
      }
      deleteKeyframes(ee, Me) {
        this.edited(this.deps.client.deleteKeyframes(ee, Me))
      }
      setMark(ee) {
        this.edited(this.deps.client.setMark(ee))
      }
      crop(ee, Me) {
        return !(Me <= ee) && (null !== this.pendingSave ? (this.deps.notify(Be.b.saveBusy), !1) : !!this.deps.client.crop(ee, Me) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Be.b.saveBusy.text)) : new Promise(((ee, Me) => {
          const Pe = {
            resolve: ee,
            reject: Me
          };
          this.pendingSave = Pe, this.editsAtSave = this.edits, this.deps.client.save((0, Fe.g)()).then((ee => {
            this.pendingSave === Pe && this.saveStarted(ee)
          }), (ee => {
            this.pendingSave === Pe && this.rejectSave(ee instanceof Error ? ee : new Error(String(ee)))
          }))
        }))
      }
      saveStarted(ee) {
        switch (ee) {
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
      markSaved(ee, Me) {
        var Pe, Be;
        this.fileHandle = ee, this.fileName = null !== (Pe = null !== (Be = null === ee || void 0 === ee ? void 0 : ee.name) && void 0 !== Be ? Be : Me) && void 0 !== Pe ? Pe : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Be.b.coreStopped.text)), this.rejectSave(new Error(Be.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ee, Me, Pe;
        const Be = this.deps.client.view(),
          fe = Be !== this.lastView;
        this.lastView = Be, this.opening && null !== Be && Be.state !== Qe.ad.None && Be.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ne.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Be && Be.state === Qe.ad.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Be && Be.state !== Qe.ad.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Ee = 0 === this.settleFrames && 0 === (null !== (ee = null === (Me = (Pe = this.deps).meshPending) || void 0 === Me ? void 0 : Me.call(Pe)) && void 0 !== ee ? ee : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Ee && this.release("opening"), this.holds.has("seek") && Ee && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Ee && this.release("crop");
        const Fe = this.now();
        for (const [Ne, Qe] of this.holds) !Ue.has(Ne) && Fe - Qe >= ge && this.release(Ne);
        this.saveRefused && !this.cropping && this.saveFailed(!1), fe && this.deps.onChange()
      }
      cropped() {
        (0, Ne.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ee) {
        switch (ee.reason) {
          case Qe.Rc.TooLarge:
            break;
          case Qe.Rc.Open:
          case Qe.Rc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Me = (0, Ee.h)(ee.version) ? Be.b.replayTooOld : Be.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Me), this.settleOpen(new Error(Me.text));
            break
          }
          case Qe.Rc.Crop:
            if (ee.code === Qe.Oc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Be.b.cropFailed);
            break;
          case Qe.Rc.ModuleTrap:
          case Qe.Rc.ModuleLoad:
          case Qe.Rc.Port:
            this.moduleEnded(ee.reason === Qe.Rc.ModuleTrap ? Be.b.coreStopped : Be.b.cantOpen);
            break;
          case Qe.Rc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ee.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ee) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ee), this.settleOpen(new Error(ee.text))
      }
      saveDone(ee) {
        const Me = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Me || void 0 === Me || Me.resolve(ee)
      }
      saveFailed(ee) {
        this.rejectSave(new Error(ee ? Be.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ee) {
        ee && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Be.b.cropBusy.text)) : this.deps.notify(Be.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ee) {
        const Me = this.pendingOpen;
        this.pendingOpen = null, null === ee ? null === Me || void 0 === Me || Me.resolve() : null === Me || void 0 === Me || Me.reject(ee)
      }
      rejectSave(ee) {
        const Me = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Me || void 0 === Me || Me.reject(ee)
      }
      hold(ee) {
        const Me = 0 === this.holds.size;
        this.holds.set(ee, this.now()), Me && this.deps.setHoldDraws(!0)
      }
      release(ee) {
        this.holds.delete(ee) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65959: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      MESH_TAIL_MS: () => ge,
      PLAY_START_TIMEOUT_MS: () => Qe,
      startWasmReplayVideoExport: () => Ke
    });
    var Be = Pe(41838),
      fe = Pe(65965),
      Ee = Pe(5944),
      Ne = Pe(3511);
    const Qe = fe.HOLD_TIMEOUT_MS + 5e3,
      Fe = 50,
      ge = 200;

    function Ue(ee) {
      var Me;
      return (null === (Me = ee.view) || void 0 === Me ? void 0 : Me.state) === Ee.ad.Cropping || ee.Gg.includes("crop")
    }

    function Ke(ee) {
      return (0, Be.e)((() => function(ee) {
        var Me, Pe, Be, fe, Ke, ke;
        const ie = ee.viewer(),
          de = null !== (Me = null === ie || void 0 === ie ? void 0 : ie.view) && void 0 !== Me ? Me : null,
          me = ee.canvas();
        if (!ie || !de || de.state === Ee.ad.None || 0 === de.totalTicks || !me || Ue(ie)) return null;
        const Oe = null !== (Pe = ee.now) && void 0 !== Pe ? Pe : () => performance.now(),
          Re = ie.id,
          ue = () => {
            const Me = ee.viewer();
            return Me === ie && Me.id === Re && Me.isOpen ? Me : null
          },
          Ze = Math.min(null !== (Be = null === (fe = de.mark) || void 0 === fe ? void 0 : fe.outTick) && void 0 !== Be ? Be : 1 / 0, de.totalTicks - 1);
        let Se = null,
          re = !1;
        const Ie = () => {
          var ee, Me;
          return (null === (ee = ue()) || void 0 === ee || null === (Me = ee.view) || void 0 === Me ? void 0 : Me.state) === Ee.ad.Playing
        };
        return {
          qO: Ee.qd,
          playbackMarkInTick: null !== (Ke = null === (ke = de.mark) || void 0 === ke ? void 0 : ke.inTick) && void 0 !== Ke ? Ke : null,
          startFailure: () => {
            const ee = ue();
            return null === ee ? "Another replay opened. Export it again from there." : Ue(ee) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ee, Me;
            return null !== (ee = null === (Me = ue()) || void 0 === Me ? void 0 : Me.fileName) && void 0 !== ee ? ee : null
          },
          playbackSpeed: () => {
            var ee, Me, Pe;
            return null !== (ee = null === (Me = ue()) || void 0 === Me || null === (Pe = Me.view) || void 0 === Pe ? void 0 : Pe.speed) && void 0 !== ee ? ee : 1
          },
          setPlaybackSpeed: ee => {
            var Me;
            null === (Me = ue()) || void 0 === Me || Me.setSpeed(ee)
          },
          play: () => {
            var ee;
            re = !1, Se = Oe(), null === (ee = ue()) || void 0 === ee || ee.play()
          },
          pause: () => {
            var ee;
            null === (ee = ue()) || void 0 === ee || ee.pause()
          },
          seekToTick: ee => {
            var Me;
            null === (Me = ue()) || void 0 === Me || Me.seek(ee, !0)
          },
          seekSettled: () => new Promise((ee => {
            const Me = setInterval((() => {
              const Pe = ue();
              null === Pe ? (clearInterval(Me), ee()) : Pe.Gg.includes("seek") || (clearInterval(Me), setTimeout(ee, ge))
            }), Fe)
          })),
          isPlaying: () => {
            var ee, Me, Pe;
            return null !== Se && null !== ue() && (!!Ie() || !re && (null !== (ee = null === (Me = ue()) || void 0 === Me || null === (Pe = Me.view) || void 0 === Pe ? void 0 : Pe.IK) && void 0 !== ee ? ee : 0) < Ze && Oe() - Se < Qe)
          },
          watchPlayback: Me => {
            const Pe = ee.watchViewer((() => {
                re ||= null !== Se && Ie(), Me()
              })),
              Be = setTimeout(Me, Qe + 1);
            return () => {
              clearTimeout(Be), Pe()
            }
          },
          playbackFailure: () => {
            var ee, Me;
            const Pe = ue();
            return null === Pe ? "The replay closed before the video finished." : (null !== (ee = null === (Me = Pe.view) || void 0 === Me ? void 0 : Me.IK) && void 0 !== ee ? ee : 0) >= Ze ? null : re ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => me,
          closeViewer: () => {
            ee.requestViewer("close")
          },
          reopenViewer: () => {
            ee.requestViewer("open")
          },
          holdInput: Ne.g
        }
      }(ee)))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);