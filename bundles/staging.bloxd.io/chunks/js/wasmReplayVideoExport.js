export const id = 88;
export const ids = [82, 88, 123];
export const modules = {
  37071: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      g: () => Re,
      i: () => Ye,
      m: () => re,
      q: () => ne
    });
    var le = je(117),
      Me = je(2132);
    const ae = ".bloxdreplay",
      Re = "application/octet-stream";

    function ne() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ae}`
    }

    function Ye() {
      return !(0, le.isMobileApp)()
    }

    function re(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ne();
      return (0, Me.c)(new Blob([ee], {
        type: Re
      }), Qe), Qe
    }
  },
  40781: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ke,
      e: () => ie
    });
    var le = je(735),
      Me = je(42),
      ae = je(11323);
    const Re = "replayFileKeptForReload",
      ne = "replayFileKeptForReloadAt",
      Ye = "replayFileKeptForReloadTab",
      re = 3e5,
      oe = 5e3;
    async function Ke(ee, Qe) {
      const je = Date.now(),
        ae = {
          at: je,
          bytes: ee,
          source: Qe
        },
        re = await Promise.race([(async () => await Me.f.setItem(ne, je) && Me.f.setItem(Re, ae))(), (0, le.P)(oe).then((() => !1))]);
      re || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Ke = {
        at: je,
        fK: re
      };
      Me.k.setItem(Ye, Ke)
    }
    async function ie() {
      var ee;
      const Qe = Me.k.getItem(Ye);
      null !== Qe && Me.k.removeItem(Ye);
      const je = Date.now(),
        le = await Me.f.getItem(ne),
        oe = null !== Qe && je - Qe.at <= re,
        Ke = null !== Qe && le === Qe.at;
      let ie = null;
      if (null !== le && (Ke || ("number" !== typeof le || je - le > re)) && (ie = oe && Ke && Qe.fK ? await Me.f.getItem(Re) : null, await Promise.all([Me.f.removeItem(ne), Me.f.removeItem(Re)])), !oe) return null;
      if ((null === (ee = ie) || void 0 === ee ? void 0 : ee.at) !== Qe.at) throw new Error(ae.e.replayNotKept.text);
      return {
        bytes: ie.bytes,
        source: ie.source
      }
    }
  },
  40758: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      f: () => ae,
      h: () => Me
    });
    const le = [9];

    function Me(ee) {
      return le.includes(ee)
    }

    function ae(ee) {
      return null !== ee && ee >= 3 && ee < le[0]
    }
  },
  11323: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      f: () => re,
      h: () => oe,
      i: () => Ye
    });
    var le = je(28);
    const Me = 1500,
      ae = 1e3,
      Re = {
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
      ne = new Set(Object.values(Re).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function Ye(ee) {
      return ee instanceof Error && ne.has(ee.message) ? ee.message : void 0
    }

    function re(ee) {
      le.i.iK("hideBottomMessage", ee.text)
    }

    function oe(ee) {
      var Qe;
      const je = null !== (Qe = ee.timeoutMs) && void 0 !== Qe ? Qe : "Error" === ee.type ? Me : ae;
      le.i.iK("showBottomMessage", {
        message: ee.text,
        timeoutLength: je,
        type: ee.type
      })
    }
  },
  40792: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      g: () => Me
    });
    const le = "data-replay-ui-active",
      Me = [{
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
  40797: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re,
      h: () => Ke,
      j: () => oe
    });
    var le = je(20),
      Me = je(28),
      ae = je(40792);

    function Re() {
      const ee = {};
      for (const {
          group: Qe
        }
        of ae.g) ee[Qe] = !0;
      return ee
    }
    let ne = Re();

    function Ye() {
      Me.i.iK("replayViewer|uiVisibilityChanged")
    }

    function re() {
      return ne
    }

    function oe(ee, Qe) {
      ne[ee] !== Qe && (ne = {
        ...ne,
        [ee]: Qe
      }, "nametag" === ee && le.d.set({
        areNametagsHidden: !Qe
      }), Ye())
    }

    function Ke() {
      ne = Re(), le.d.set({
        areNametagsHidden: !1
      }), Ye()
    }
  },
  43270: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Te
    });
    var le = je(2132),
      Me = je(1638),
      ae = je(69),
      Re = je(1315),
      ne = je.n(Re),
      Ye = je(1768),
      re = je(117);
    const oe = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Ke = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function ie(ee) {
      return "webm" === ee ? oe : Ke
    }

    function Ae(ee) {
      for (const Qe of ee)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Qe)) return Qe;
      return null
    }

    function we(ee) {
      return null !== Ae(ie(ee))
    }
    var fe = je(1515);
    const Ne = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Pe() {
      return we("webm") ? "webm" : we("mp4") ? "mp4" : "webm"
    }

    function me(ee) {
      let {
        cards: Qe
      } = ee;
      return (0, fe.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Qe.map((ee => (0, fe.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, fe.jsx)("div", {
            className: ne()("ReplayVideoExportOptionCard", {
              Selected: ee.selected,
              Disabled: ee.disabled
            }),
            onClick: () => {
              ee.disabled || ee.onSelect()
            },
            children: (0, fe.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, fe.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ee.label
              }), (0, fe.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ee.description
              })]
            })
          }), ee.disabled && ee.disabledReason && (0, fe.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ee.disabledReason
          })]
        }, ee.id)))
      })
    }
    const pe = (0, ae.memo)((function(ee) {
      let {
        hasPlaybackMark: Qe,
        canIncludeUi: je,
        includeUiDisabledReason: le,
        selectionRef: Me,
        closePopup: Re
      } = ee;
      const ne = we("webm") || we("mp4"),
        [oe, Ke] = (0, ae.useState)(Pe),
        [ie, Ae] = (0, ae.useState)(je),
        pe = ne && we(oe);
      if (!ne) {
        const ee = (0, re.isMobile)() ? "screen recording" : "OBS";
        return (0, fe.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, fe.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, fe.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ee}.`
          }), (0, fe.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, fe.jsx)(Ye.T, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                Me.options = null, Re()
              },
              children: "Close"
            })
          })]
        })
      }
      const ce = Qe ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        ve = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !ie,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Ae(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: ie,
          disabled: !je,
          disabledReason: le,
          onSelect: () => {
            Ae(!0)
          }
        }],
        Se = Ne.map((ee => {
          const Qe = we(ee.id);
          return {
            id: ee.id,
            label: ee.label,
            description: ee.description,
            selected: oe === ee.id,
            disabled: !Qe,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Ke(ee.id)
            }
          }
        }));
      return (0, fe.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, fe.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, fe.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: ce
        }), (0, fe.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, fe.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, fe.jsx)(me, {
            cards: ve
          })]
        }), (0, fe.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, fe.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, fe.jsx)(me, {
            cards: Se
          })]
        }), (0, fe.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, fe.jsx)(Ye.t, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !pe,
            onClick: () => {
              Me.options = {
                format: oe,
                includeUi: je && ie
              }, Re()
            },
            children: "Export"
          }), (0, fe.jsx)(Ye.T, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              Me.options = null, Re()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var ce = je(37071),
      ve = je(11323),
      Se = je(6908),
      he = je(40792),
      Ge = je(40797);
    let Fe = null;

    function ge() {
      return function() {
        const ee = (0, Ge.e)();
        for (const {
            group: Qe,
            dataAttr: je
          }
          of he.g)
          if (je && ee[Qe]) return !0;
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
    async function te(ee, Qe, je) {
      return ee ? async function() {
        const ee = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Qe of ee.getAudioTracks()) Qe.stop(), ee.removeTrack(Qe);
        return ee
      }(): Qe().captureStream(Math.max(1, Math.round(je)))
    }
    var Be = je(43091);
    let ze = !1;

    function Le(ee) {
      ee.holdInput(!1), (0, Be.e)(!1)
    }
    async function Te(ee) {
      var Qe, je;
      if ((0, Be.d)() || ze) return;
      const ae = ee();
      if (!ae) return;
      if (!(0, ce.i)()) return void Me.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: ve.e.appCantSave.text,
        confirmText: "OK"
      });
      ze = !0;
      let Re = null;
      const ne = ae.playbackMarkInTick,
        {
          canIncludeUi: Ye,
          includeUiDisabledReason: re
        } = ge();
      try {
        Re = await async function(ee) {
          let {
            hasPlaybackMark: Qe,
            canIncludeUi: je,
            includeUiDisabledReason: le
          } = ee;
          const ae = {
              options: null
            },
            Re = Me.NotificationProvider.showCustomPopup({
              body: ee => (0, fe.jsx)(pe, {
                hasPlaybackMark: Qe,
                canIncludeUi: je,
                includeUiDisabledReason: le,
                selectionRef: ae,
                closePopup: ee
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Re.getResult() ? null : ae.options
        }({
          hasPlaybackMark: null !== ne,
          canIncludeUi: Ye,
          includeUiDisabledReason: re
        })
      } finally {
        ze = !1
      }
      if (!Re) return;
      const oe = null !== (Qe = null === (je = ae.startFailure) || void 0 === je ? void 0 : je.call(ae)) && void 0 !== Qe ? Qe : null;
      if (null !== oe) return void Me.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: oe
      });
      if (! function(ee) {
          return !(0, Be.d)() && ((0, Be.e)(!0), ee.holdInput(!0), !0)
        }(ae)) return;
      let Ke = null;
      try {
        Ke = await te(Re.includeUi, (() => ae.canvas()), ae.QP)
      } catch (Ue) {
        return console.error("Failed to create video stream for export", Ue), Le(ae), void Me.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Ue instanceof Error ? Ue.message : "Could not start capture."
        })
      }
      let we = null;
      const Ne = [];
      let Pe = null,
        me = null;
      try {
        var he, Ge, Te;
        we = ae.playbackSpeed(), ae.closeViewer(), ae.setPlaybackSpeed(1), ae.pause(), ae.seekToTick(null !== ne && void 0 !== ne ? ne : 0);
        const ee = await async function() {
          const ee = Se.Howler.masterGain;
          if (!Se.Howler.ctx || !ee) return null;
          await Se.Howler.ctx.resume();
          const Qe = Se.Howler.ctx.createMediaStreamDestination();
          ee.connect(Qe), Fe = Qe;
          const [je] = Qe.stream.getAudioTracks();
          return null !== je && void 0 !== je ? je : null
        }();
        me = new MediaStream;
        for (const le of Ke.getVideoTracks()) me.addTrack(le);
        ee && me.addTrack(ee);
        const Qe = function(ee) {
          const Qe = Ae(ie(ee));
          if (!Qe) throw new Error(`No MediaRecorder mime type available for ${ee}`);
          return Qe
        }(Re.format);
        Pe = new MediaRecorder(me, {
          mimeType: Qe,
          videoBitsPerSecond: 8e6
        }), Pe.ondataavailable = ee => {
          ee.data.size > 0 && Ne.push(ee.data)
        };
        const je = new Promise((ee => {
          Pe.onstop = () => {
            ee()
          }
        }));
        await (null === (he = ae.seekSettled) || void 0 === he ? void 0 : he.call(ae));
        const [Ye] = Ke.getVideoTracks();
        Pe.start(250), ae.play();
        const re = await
        function(ee, Qe, je) {
          return new Promise((le => {
            let Me = !1;
            const ae = ee => {
                Me || (Me = !0, ne(), Qe.removeEventListener("ended", Re), le(ee))
              },
              Re = () => {
                ae("captureLost")
              },
              ne = ee.watchPlayback((() => {
                ee.isPlaying() || ae("completed")
              }));
            Qe.addEventListener("ended", Re), je.onerror = () => {
              ae("recorderError")
            }, "ended" !== Qe.readyState ? ee.isPlaying() || ae("completed") : ae("captureLost")
          }))
        }(ae, Ye, Pe);
        if (ae.pause(), "inactive" !== Pe.state && Pe.stop(), await je, "captureLost" === re) return void Me.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === re) return void Me.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const oe = null !== (Ge = null === (Te = ae.playbackFailure) || void 0 === Te ? void 0 : Te.call(ae)) && void 0 !== Ge ? Ge : null;
        if (null !== oe) return void Me.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${oe} Nothing was saved.`
        });
        const fe = new Blob(Ne, {
          type: Qe
        });
        fe.size > 0 ? (0, le.c)(fe, function(ee, Qe) {
          const je = function(ee) {
            return "mp4" === ee ? "mp4" : "webm"
          }(Qe);
          if (ee) return `${ee.replace(/\.bloxdreplay$/i,"")}.${je}`;
          return `bloxd-replay-${Date.now()}.${je}`
        }(ae.fileName(), Re.format)) : Me.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Ue) {
        console.error("Replay video export failed", Ue), Me.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Ue instanceof Error ? Ue.message : "Something went wrong while exporting."
        })
      } finally {
        if (Pe && "inactive" !== Pe.state) try {
          Pe.stop()
        } catch (Ue) {
          console.error("Failed to stop MediaRecorder", Ue)
        }! function() {
          const ee = Se.Howler.masterGain;
          if (Fe && ee) {
            try {
              ee.disconnect(Fe)
            } catch (Ue) {
              console.error("Failed to disconnect Howler export tee", Ue)
            }
            Fe = null
          } else Fe = null
        }();
        for (const ee of Ke.getTracks()) ee.stop();
        if (me)
          for (const ee of me.getTracks()) ee.stop();
        null !== we && ae.setPlaybackSpeed(we), ae.pause(), Le(ae), ae.reopenViewer()
      }
    }
  },
  6908: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Howl: () => Me.Howl,
      Howler: () => Me.Howler,
      howlerOutput: () => Ye,
      howlerResumed: () => he,
      musicOutput: () => ce,
      readyAudioContext: () => Fe,
      resumeHowler: () => Se,
      whenAudioOutput: () => Ne
    });
    var le, Me = je(6913),
      ae = je(5582),
      Re = je(6332);
    const ne = Me.Howler,
      Ye = ne;

    function re() {
      var ee, Qe;
      if (ne.ctx || !ne.usingWebAudio || "undefined" === typeof AudioContext || !(0, Re.l)()) return;
      const je = navigator.audioSession;
      let le;
      "auto" === (null === je || void 0 === je ? void 0 : je.type) && (je.type = "ambient");
      try {
        le = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Me = le.createGain();
      Me.gain.setValueAtTime(ne._muted ? 0 : null !== (ee = ne._volume) && void 0 !== ee ? ee : 1, le.currentTime), Me.connect(le.destination), ne.ctx = le, ne.masterGain = Me, null === (Qe = ne._setup) || void 0 === Qe || Qe.call(ne)
    }
    ne._mobileUnloaded = !0;
    const oe = ne.volume.bind(Me.Howler);
    ne.volume = function() {
      return re(), oe(...arguments)
    };
    const Ke = ne.mute.bind(Me.Howler);
    ne.mute = ee => (re(), Ke(ee));
    const ie = Me.Howl.prototype,
      Ae = ie.init;
    ie.init = function(ee) {
      return re(), Ae.call(this, ee)
    };
    let we = [];
    const fe = ne._setup;

    function Ne(ee) {
      ne.ctx && ne.masterGain ? ee() : we.push(ee)
    }

    function Pe() {
      for (; ne._html5AudioPool.length < ne.html5PoolSize;) {
        const ee = new Audio;
        ee._unlocked = !0, ne._releaseHtml5Audio(ee)
      }
      for (const Qe of ne._howls)
        if (!Qe._webAudio)
          for (const je of Qe._getSoundIds()) {
            var ee;
            const le = null === (ee = Qe._soundById(je)) || void 0 === ee ? void 0 : ee._node;
            le && !le._unlocked && (le._unlocked = !0, le.load())
          }
    }
    ne._setup = function() {
      if (null === fe || void 0 === fe || fe.call(this), ne.ctx && ne.masterGain && we.length > 0) {
        const Qe = we;
        we = [];
        for (const je of Qe) try {
          je()
        } catch (ee) {
          console.error("Audio output waiter failed", ee)
        }
      }
    }, (0, Re.l)() && (ne._unlockAudio = () => {
      const ee = ne.ctx;
      if (ne._audioUnlocked || !ee) return;
      ne.autoUnlock = !1;
      const Qe = ee.createBuffer(1, 1, 22050);
      ne._scratchBuffer = Qe;
      const je = new AbortController;
      let le = "afterPaint";
      const Me = () => {
          var le;
          if (ne._audioUnlocked) return;
          null === (le = ne._autoResume) || void 0 === le || le.call(ne);
          const Me = ee.createBufferSource();
          Me.buffer = Qe, Me.connect(ee.destination), Me.start(0), ee.resume().catch((() => {})), Me.onended = () => {
            Me.disconnect(0), ne._audioUnlocked = !0, je.abort();
            for (const ee of ne._howls) ee._emit("unlock")
          }
        },
        Ye = () => {
          Pe(), Me()
        },
        re = Qe => {
          if (Pe(), "inTap" === le) {
            if ("running" === ee.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Me()
          } else "afterPaint" === le && (le = "queued", (0, ae.b)(Qe.timeStamp, (() => {
            le = "inTap", Me()
          })))
        };
      for (const ae of ["touchstart", "touchend"]) document.addEventListener(ae, Ye, {
        capture: !0,
        signal: je.signal
      });
      for (const ae of Re.e) document.addEventListener(ae, re, {
        capture: !0,
        signal: je.signal
      })
    });
    let me = 0;
    const pe = null === (le = ne._autoSuspend) || void 0 === le ? void 0 : le.bind(Me.Howler);

    function ce() {
      Fe();
      const {
        ctx: ee,
        masterGain: Qe
      } = ne;
      return ee && Qe ? {
        ctx: ee,
        destination: Qe,
        holdAwake: ee => {
          var Qe, je;
          (me += ee ? 1 : -1, ee) ? null === (Qe = ne._autoResume) || void 0 === Qe || Qe.call(ne): null === (je = ne._autoSuspend) || void 0 === je || je.call(ne)
        },
        sleep: () => {
          var Qe;
          if (me > 0 || "suspending" === ne.state || "running" !== ee.state) return;
          ve(), null === (Qe = ne._autoSuspend) || void 0 === Qe || Qe.call(ne);
          const je = ne._suspendTimer;
          if (null === je || void 0 === je) return;
          clearTimeout(je), ne._suspendTimer = null, ne.state = "suspending";
          const le = () => {
            var ee, Qe;
            (ne.state = "suspended", ne._resumeAfterSuspend) && (delete ne._resumeAfterSuspend, null === (ee = ne._autoResume) || void 0 === ee || ee.call(ne), null === (Qe = ne._autoSuspend) || void 0 === Qe || Qe.call(ne))
          };
          ee.suspend().then(le, le)
        },
        wake: Se
      } : null
    }

    function ve() {
      ne._suspendTimer && (clearTimeout(ne._suspendTimer), ne._suspendTimer = null)
    }

    function Se() {
      const ee = ne.ctx;
      if (ee && "running" !== ee.state) {
        if ("suspending" === ne.state) return ne._resumeAfterSuspend = !0, void ee.resume().catch((() => {}));
        ve(), ee.resume().then(Ge, (() => {}))
      }
    }

    function he() {
      "suspending" !== ne.state ? Ge() : ne._resumeAfterSuspend = !0
    }

    function Ge() {
      var ee;
      ne.state = "running";
      for (const Qe of ne._howls) Qe._emit("resume");
      null === (ee = ne._autoSuspend) || void 0 === ee || ee.call(ne)
    }

    function Fe() {
      var ee;
      (ne.volume(), ne.ctx && ne.autoUnlock) && (null === (ee = ne._unlockAudio) || void 0 === ee || ee.call(ne))
    }
    pe && (ne._autoSuspend = () => me > 0 ? Me.Howler : pe())
  },
  54893: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      f: () => Me
    });
    const le = ["recording", "freecam", "keyframe"];

    function Me() {
      const ee = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ee[1]) << 32n | BigInt(ee[0])
    }
  },
  68126: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      HOLD_TIMEOUT_MS: () => re,
      ReplayViewer: () => Ke
    });
    var le = je(11323),
      Me = je(40781),
      ae = je(40758),
      Re = je(40797),
      ne = je(6834),
      Ye = je(54893);
    const re = 1e4,
      oe = new Set(["Uw"]);
    class Ke {
      constructor(ee) {
        var Qe;
        this.deps = ee, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Qe = ee.now) && void 0 !== Qe ? Qe : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== ne.nd.None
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
        return this.cropping ? le.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ee, Qe) {
        var je, ae, Re, Ye;
        const {
          client: re
        } = this.deps;
        if (!this.playback) {
          if (!re.setPlayback(!0)) throw new Error(le.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const oe = this.epoch;
        let Ke;
        try {
          Ke = await re.open(ee, (() => (0, Me.d)(ee, Qe)))
        } finally {
          this.loadingOpens--
        }
        if (oe !== this.epoch && "reloading" !== Ke) throw new Error(le.e.coreStopped.text);
        if ("opening" !== Ke) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ee = function(ee) {
            switch (ee) {
              case "reloading":
                return null;
              case "stopped":
              case ne.bd.ModuleTrap:
                return le.e.coreStopped;
              case ne.bd.ModuleLoad:
                return le.e.viewerLoadFailed;
              case ne.bd.TooLarge:
                return le.e.cantOpen
            }
          }(Ke);
          if (null === ee) return;
          throw new Error(ee.text)
        }
        return this.rejectSave(new Error(le.e.saveClosed.text)), this.fileName = null !== (je = null !== (ae = Qe.fileName) && void 0 !== ae ? ae : null === (Re = Qe.fileHandle) || void 0 === Re ? void 0 : Re.name) && void 0 !== je ? je : null, this.fileHandle = null !== (Ye = Qe.fileHandle) && void 0 !== Ye ? Ye : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ee, Qe) => {
          this.pendingOpen = {
            resolve: ee,
            reject: Qe
          }
        }))
      }
      play() {
        this.holds.has("Uw") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Uw")
      }
      seek(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = this.lastView;
        null !== je && (Qe || ee < je.IK) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ee, Qe)
      }
      setSpeed(ee) {
        this.deps.client.setSpeed(ee)
      }
      setCameraMode(ee) {
        this.deps.client.setCameraMode(ee)
      }
      cycleCameraMode() {
        const ee = this.lastView;
        null !== ee && ee.state !== ne.nd.None && this.setCameraMode(Ye.e[(Ye.e.indexOf(ee.cameraMode) + 1) % Ye.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ee) {
        this.edited(this.deps.client.setKeyframe(ee))
      }
      moveKeyframe(ee, Qe) {
        this.edited(this.deps.client.moveKeyframe(ee, Qe))
      }
      deleteKeyframes(ee, Qe) {
        this.edited(this.deps.client.deleteKeyframes(ee, Qe))
      }
      setMark(ee) {
        this.edited(this.deps.client.setMark(ee))
      }
      crop(ee, Qe) {
        return !(Qe <= ee) && (null !== this.pendingSave ? (this.deps.notify(le.e.saveBusy), !1) : !!this.deps.client.crop(ee, Qe) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(le.e.saveBusy.text)) : new Promise(((ee, Qe) => {
          const je = {
            resolve: ee,
            reject: Qe
          };
          this.pendingSave = je, this.editsAtSave = this.edits, this.deps.client.save((0, Ye.f)()).then((ee => {
            this.pendingSave === je && this.saveStarted(ee)
          }), (ee => {
            this.pendingSave === je && this.rejectSave(ee instanceof Error ? ee : new Error(String(ee)))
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
      markSaved(ee, Qe) {
        var je, le;
        this.fileHandle = ee, this.fileName = null !== (je = null !== (le = null === ee || void 0 === ee ? void 0 : ee.name) && void 0 !== le ? le : Qe) && void 0 !== je ? je : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(le.e.coreStopped.text)), this.rejectSave(new Error(le.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ee, Qe, je;
        const le = this.deps.client.view(),
          Me = le !== this.lastView;
        this.lastView = le, this.opening && null !== le && le.state !== ne.nd.None && le.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Re.h)()), this.cropAsked ? (this.cropAsked = !1, null !== le && le.state === ne.nd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== le && le.state !== ne.nd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const ae = 0 === this.settleFrames && 0 === (null !== (ee = null === (Qe = (je = this.deps).meshPending) || void 0 === Qe ? void 0 : Qe.call(je)) && void 0 !== ee ? ee : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && ae && this.release("opening"), this.holds.has("seek") && ae && this.release("seek"), this.holds.has("crop") && !this.cropRunning && ae && this.release("crop");
        const Ye = this.now();
        for (const [Re, ne] of this.holds) !oe.has(Re) && Ye - ne >= re && this.release(Re);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Me && this.deps.onChange()
      }
      cropped() {
        (0, Re.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ee) {
        switch (ee.reason) {
          case ne.bd.TooLarge:
            break;
          case ne.bd.Open:
          case ne.bd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Qe = (0, ae.f)(ee.version) ? le.e.replayTooOld : le.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(Qe), this.settleOpen(new Error(Qe.text));
            break
          }
          case ne.bd.Crop:
            if (ee.code === ne.$c.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(le.e.cropFailed);
            break;
          case ne.bd.ModuleTrap:
          case ne.bd.ModuleLoad:
          case ne.bd.Port:
            this.moduleEnded(ee.reason === ne.bd.ModuleTrap ? le.e.coreStopped : le.e.cantOpen);
            break;
          case ne.bd.NotLive:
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
        const Qe = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Qe || void 0 === Qe || Qe.resolve(ee)
      }
      saveFailed(ee) {
        this.rejectSave(new Error(ee ? le.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ee) {
        ee && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(le.e.cropBusy.text)) : this.deps.notify(le.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ee) {
        const Qe = this.pendingOpen;
        this.pendingOpen = null, null === ee ? null === Qe || void 0 === Qe || Qe.resolve() : null === Qe || void 0 === Qe || Qe.reject(ee)
      }
      rejectSave(ee) {
        const Qe = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Qe || void 0 === Qe || Qe.reject(ee)
      }
      hold(ee) {
        const Qe = 0 === this.holds.size;
        this.holds.set(ee, this.now()), Qe && this.deps.setHoldDraws(!0)
      }
      release(ee) {
        this.holds.delete(ee) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  68119: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      MESH_TAIL_MS: () => re,
      PLAY_START_TIMEOUT_MS: () => ne,
      startWasmReplayVideoExport: () => Ke
    });
    var le = je(43270),
      Me = je(68126),
      ae = je(6834),
      Re = je(3861);
    const ne = Me.HOLD_TIMEOUT_MS + 5e3,
      Ye = 50,
      re = 200;

    function oe(ee) {
      var Qe;
      return (null === (Qe = ee.view) || void 0 === Qe ? void 0 : Qe.state) === ae.nd.Cropping || ee.held.includes("crop")
    }

    function Ke(ee) {
      return (0, le.b)((() => function(ee) {
        var Qe, je, le, Me, Ke, ie;
        const Ae = ee.viewer(),
          we = null !== (Qe = null === Ae || void 0 === Ae ? void 0 : Ae.view) && void 0 !== Qe ? Qe : null,
          fe = ee.canvas();
        if (!Ae || !we || we.state === ae.nd.None || 0 === we.totalTicks || !fe || oe(Ae)) return null;
        const Ne = null !== (je = ee.now) && void 0 !== je ? je : () => performance.now(),
          Pe = Ae.id,
          me = () => {
            const Qe = ee.viewer();
            return Qe === Ae && Qe.id === Pe && Qe.isOpen ? Qe : null
          },
          pe = Math.min(null !== (le = null === (Me = we.mark) || void 0 === Me ? void 0 : Me.outTick) && void 0 !== le ? le : 1 / 0, we.totalTicks - 1);
        let ce = null,
          ve = !1;
        const Se = () => {
          var ee, Qe;
          return (null === (ee = me()) || void 0 === ee || null === (Qe = ee.view) || void 0 === Qe ? void 0 : Qe.state) === ae.nd.Playing
        };
        return {
          QP: ae.Cd,
          playbackMarkInTick: null !== (Ke = null === (ie = we.mark) || void 0 === ie ? void 0 : ie.inTick) && void 0 !== Ke ? Ke : null,
          startFailure: () => {
            const ee = me();
            return null === ee ? "Another replay opened. Export it again from there." : oe(ee) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = me()) || void 0 === Qe ? void 0 : Qe.fileName) && void 0 !== ee ? ee : null
          },
          playbackSpeed: () => {
            var ee, Qe, je;
            return null !== (ee = null === (Qe = me()) || void 0 === Qe || null === (je = Qe.view) || void 0 === je ? void 0 : je.speed) && void 0 !== ee ? ee : 1
          },
          setPlaybackSpeed: ee => {
            var Qe;
            null === (Qe = me()) || void 0 === Qe || Qe.setSpeed(ee)
          },
          play: () => {
            var ee;
            ve = !1, ce = Ne(), null === (ee = me()) || void 0 === ee || ee.play()
          },
          pause: () => {
            var ee;
            null === (ee = me()) || void 0 === ee || ee.pause()
          },
          seekToTick: ee => {
            var Qe;
            null === (Qe = me()) || void 0 === Qe || Qe.seek(ee, !0)
          },
          seekSettled: () => new Promise((ee => {
            const Qe = setInterval((() => {
              const je = me();
              null === je ? (clearInterval(Qe), ee()) : je.held.includes("seek") || (clearInterval(Qe), setTimeout(ee, re))
            }), Ye)
          })),
          isPlaying: () => {
            var ee, Qe, je;
            return null !== ce && null !== me() && (!!Se() || !ve && (null !== (ee = null === (Qe = me()) || void 0 === Qe || null === (je = Qe.view) || void 0 === je ? void 0 : je.IK) && void 0 !== ee ? ee : 0) < pe && Ne() - ce < ne)
          },
          watchPlayback: Qe => {
            const je = ee.watchViewer((() => {
                ve ||= null !== ce && Se(), Qe()
              })),
              le = setTimeout(Qe, ne + 1);
            return () => {
              clearTimeout(le), je()
            }
          },
          playbackFailure: () => {
            var ee, Qe;
            const je = me();
            return null === je ? "The replay closed before the video finished." : (null !== (ee = null === (Qe = je.view) || void 0 === Qe ? void 0 : Qe.IK) && void 0 !== ee ? ee : 0) >= pe ? null : ve ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => fe,
          closeViewer: () => {
            ee.requestViewer("close")
          },
          reopenViewer: () => {
            ee.requestViewer("open")
          },
          holdInput: Re.f
        }
      }(ee)))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);