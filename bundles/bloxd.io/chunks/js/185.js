export const id = 185;
export const ids = [185];
export const modules = {
  9697: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew,
      f: () => aw,
      j: () => Zw,
      n: () => sw
    });
    var Fw = Uw(76),
      Dw = Uw(9699),
      uw = Uw(6783),
      jw = Uw(1825),
      pw = Uw(5074),
      ow = Uw(1390),
      Lw = Uw.n(ow),
      Kw = Uw(1813),
      tw = Uw(2360),
      ew = Uw(9694),
      Qw = Uw(9719),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        label: Pw,
        onClick: Uw,
        checked: Fw,
        circleInfoText: Dw,
        className: pw,
        disabled: ow,
        note: Kw
      } = ww;
      return (0, hw.jsxs)("div", {
        "aria-disabled": ow || void 0,
        "data-pad-focusable": !0,
        className: Lw()("SettingBox CheckboxContainer", {
          [pw]: pw,
          SettingBoxDisabled: ow
        }),
        onClick: () => {
          ow || Uw(!Fw)
        },
        children: [(0, hw.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, hw.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, hw.jsx)(uw.b, {
              className: "SettingsCheckbox",
              checked: Fw,
              disabled: ow,
              onChange: () => {}
            })
          }), (0, hw.jsxs)("div", {
            className: "CheckboxText",
            children: [Pw, Dw && (0, hw.jsx)("span", {
              onClick: ww => ww.stopPropagation(),
              children: (0, hw.jsx)(jw.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Dw
              })
            })]
          })]
        }), Kw && (0, hw.jsx)("div", {
          className: "SettingNote",
          children: Kw
        })]
      })
    }

    function Zw(ww) {
      let {
        name: Pw,
        onChange: Uw,
        min: Dw,
        max: uw,
        step: pw,
        initValue: ow,
        circleInfoText: Kw,
        format: tw,
        formatLabel: ew = tw,
        className: Qw,
        padStep: Ew,
        disabled: Zw = !1,
        selectableMax: gw,
        cappedNote: Ww,
        cappedNoteOnPush: sw = !1,
        note: aw,
        onChangeComplete: Aw,
        labelAction: lw
      } = ww;
      const [dw, Hw] = (0, Fw.useState)(ow), qw = (0, Fw.useRef)(ow), [Mw, mw] = (0, Fw.useState)(!1);
      (0, Fw.useEffect)((() => {
        ow !== qw.current && mw(!1), qw.current = ow, Hw(ow)
      }), [ow]), (0, Fw.useEffect)((() => {
        mw(!1)
      }), [gw]);
      const fw = void 0 !== gw && gw < uw,
        Bw = fw ? {
          "--slider-selectable": (gw - Dw) / (uw - Dw)
        } : void 0,
        zw = fw && Ww && (!sw || Mw) ? Ww : aw,
        Yw = (0, hw.jsxs)("div", {
          className: "SliderText",
          children: [`${Pw}: ${ew?ew(dw):dw}`, Kw && (0, hw.jsx)(jw.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Kw
          })]
        });
      return (0, hw.jsxs)("div", {
        className: Lw()("SettingBox SettingsSliderDiv", {
          [Qw]: Qw,
          SettingBoxDisabled: Zw,
          SliderCapped: fw
        }),
        style: Bw,
        children: [void 0 === lw && Yw, void 0 !== lw && (0, hw.jsxs)("div", {
          className: "SliderHeader",
          children: [Yw, lw]
        }), (0, hw.jsx)("div", {
          className: "SliderDiv",
          children: (0, hw.jsx)(nw, {
            value: dw,
            min: Dw,
            max: uw,
            step: pw,
            onChange: ww => {
              if (fw && ww > gw && mw(!0), fw && ww >= gw && dw === gw) return;
              const Pw = fw ? Math.min(ww, gw) : ww;
              fw && Pw < gw && mw(!1), qw.current = Pw, Hw(Pw), Uw(Pw)
            },
            onChangeComplete: Aw && (() => {
              Aw(qw.current)
            }),
            format: tw,
            padStep: Ew,
            disabled: Zw
          })
        }), zw && (0, hw.jsx)("div", {
          className: "SettingNote",
          children: zw
        })]
      })
    }
    const gw = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ww(ww) {
      var Pw;
      return (null !== (Pw = String(ww).split(".")[1]) && void 0 !== Pw ? Pw : "").length
    }

    function nw(ww) {
      let {
        value: Pw,
        min: Uw,
        max: uw,
        step: jw,
        onChange: pw,
        orientation: ow,
        reverse: Lw,
        setIsChanging: Kw,
        tooltip: tw,
        labels: Ew,
        handleLabel: Zw,
        format: nw,
        onChangeStart: sw,
        onChangeComplete: aw,
        padStep: Aw,
        disabled: lw = !1
      } = ww;
      const dw = (0, Fw.useRef)(null),
        Hw = (0, Fw.useRef)(null);
      (0, Fw.useLayoutEffect)((() => {
        var ww, Pw, Uw;
        const Fw = null !== (ww = null === (Pw = dw.current) || void 0 === Pw ? void 0 : Pw.querySelector(".rangeslider")) && void 0 !== ww ? ww : null;
        null === Fw || void 0 === Fw || Fw.setAttribute("data-pad-slider", ""), null === Fw || void 0 === Fw || Fw.setAttribute("data-pad-focusable", ""), null === Fw || void 0 === Fw || null === (Uw = Fw.querySelector(".rangeslider__handle")) || void 0 === Uw || Uw.setAttribute("data-pad-slider-handle", ""), Hw.current = Fw
      }), []), (0, Fw.useLayoutEffect)((() => {
        var ww, Pw;
        lw ? null === (ww = Hw.current) || void 0 === ww || ww.setAttribute("aria-disabled", "true") : null === (Pw = Hw.current) || void 0 === Pw || Pw.removeAttribute("aria-disabled")
      }), [lw]);
      const qw = Math.max(Ww(jw), Ww(Uw)),
        Mw = ww => {
          if (ww >= uw) return uw;
          if (ww <= Uw) return Uw;
          const Pw = Number((Math.round((ww - Uw) / jw) * jw + Uw).toFixed(qw));
          return Math.min(uw, Math.max(Uw, Pw))
        },
        mw = (0, Fw.useRef)(aw);
      mw.current = aw, (0, Fw.useEffect)((() => {
        const ww = dw.current;
        if (!ww) return;
        const Pw = ww => {
          var Pw;
          gw.has(ww.key) && (null === (Pw = mw.current) || void 0 === Pw || Pw.call(mw))
        };
        return ww.addEventListener("keyup", Pw), () => {
          ww.removeEventListener("keyup", Pw)
        }
      }), []);
      const fw = (0, Fw.useRef)(null),
        Bw = (0, Fw.useRef)((() => {}));
      Bw.current = () => {
        null === Kw || void 0 === Kw || Kw(!1), null === aw || void 0 === aw || aw()
      }, (0, Fw.useLayoutEffect)((() => {
        const ww = fw.current,
          Pw = dw.current;
        let Uw = !1;
        const Fw = () => {
            ww.state.active && ww.handleEnd()
          },
          Dw = ww => {
            Uw = Array.from(ww.touches).some((ww => ww.target instanceof Node && Pw.contains(ww.target))), "touchcancel" !== ww.type || Uw || Fw()
          },
          uw = () => {
            Uw || document.hasFocus() || Fw()
          },
          jw = ww => {
            Uw || ww.buttons !== 1 << [0, 2, 1][ww.button] || Fw()
          };
        return Pw.addEventListener("touchstart", Dw, !0), Pw.addEventListener("touchend", Dw, !0), Pw.addEventListener("touchcancel", Dw, !0), window.addEventListener("blur", uw), document.addEventListener("mousedown", jw, !0), () => {
          Pw.removeEventListener("touchstart", Dw, !0), Pw.removeEventListener("touchend", Dw, !0), Pw.removeEventListener("touchcancel", Dw, !0), window.removeEventListener("blur", uw), document.removeEventListener("mousedown", jw, !0), document.removeEventListener("mousemove", ww.handleDrag), document.removeEventListener("mouseup", ww.handleEnd), ww.state.active && Bw.current()
        }
      }), []);
      const zw = (0, Fw.useRef)(!1);
      return (0, ew.h)(Hw, {
        adjust: ww => {
          if (lw) return;
          const Fw = null !== Aw && void 0 !== Aw ? Aw : Math.max(jw, Math.round((uw - Uw) / 20 / jw) * jw),
            Dw = Mw(Pw + ww * Fw * (Lw ? -1 : 1));
          Dw !== Pw && (null === sw || void 0 === sw || sw(), pw(Dw), null === aw || void 0 === aw || aw())
        },
        setFraction: ww => {
          if (lw) return;
          const Fw = Mw(Uw + (Lw ? 1 - ww : ww) * (uw - Uw));
          Fw !== Pw && (zw.current || (zw.current = !0, null === sw || void 0 === sw || sw()), pw(Fw))
        },
        endDrag: () => {
          zw.current && (zw.current = !1, null === aw || void 0 === aw || aw())
        }
      }), (0, hw.jsx)("div", {
        ref: dw,
        style: {
          display: "contents"
        },
        ...Qw.d,
        children: (0, hw.jsx)(Dw.c, {
          ref: fw,
          value: Pw,
          min: Uw,
          max: uw,
          step: jw,
          onChange: (ww, Pw) => {
            if ("keydown" !== Pw.type) {
              if ("mousemove" === Pw.type && 0 === Pw.buttons) return void fw.current.handleEnd();
              if (fw.current.state.limit <= 0) return
            }
            pw(Mw(ww))
          },
          orientation: ow,
          reverse: Lw,
          tooltip: tw,
          labels: Ew,
          handleLabel: Zw,
          format: nw,
          onChangeStart: () => {
            null === sw || void 0 === sw || sw(), null === Kw || void 0 === Kw || Kw(!0)
          },
          onChangeComplete: () => {
            Bw.current()
          }
        })
      })
    }
    async function sw() {
      const ww = Kw.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ww.getResult() && (0, tw.reloadBloxd)()
    }

    function aw(ww) {
      let {
        label: Pw,
        options: Uw,
        value: Fw,
        onChange: Dw,
        circleInfoText: uw
      } = ww;
      return (0, hw.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, hw.jsxs)("div", {
          className: "SliderText",
          children: [Pw, uw && (0, hw.jsx)(jw.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: uw
          })]
        }), (0, hw.jsx)(pw.c, {
          ariaLabel: Pw,
          options: Uw,
          value: Fw,
          onChange: Dw
        })]
      })
    }
  },
  9679: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => PP
    });
    var Fw = Uw(76),
      Dw = Uw(2030),
      uw = Uw(7877),
      jw = Uw(448),
      pw = Uw(472),
      ow = Uw(2050),
      Lw = Uw(1951),
      Kw = Uw(2014),
      tw = Uw(1943),
      ew = Uw(6524),
      Qw = Uw(1825),
      hw = Uw(2140),
      Ew = Uw(4950),
      Zw = Uw(5527),
      gw = Uw(7016),
      Ww = Uw(1455),
      nw = Uw(1998),
      sw = Uw(127),
      aw = Uw(1527);
    const Aw = Uw.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var lw = Uw(1390),
      dw = Uw.n(lw),
      Hw = Uw(1853),
      qw = Uw(1813),
      Mw = Uw(7875),
      mw = Uw(1428);
    const fw = (0, Fw.lazy)((() => Promise.all([Uw.e(156), Uw.e(110), Uw.e(187), Uw.e(186), Uw.e(163), Uw.e(730)]).then((() => Uw(9609))).then((ww => ({
      default: ww.ShaderPackPublishForm
    })))));

    function Bw(ww) {
      let {
        details: Pw,
        owner: Uw,
        onChanged: Dw
      } = ww;
      const {
        t: jw
      } = (0, aw.F)(), pw = (0, Kw.useNavigatePreserveSearch)(), {
        userContext: ow
      } = (0, Ww.b)(), [ew, Qw] = (0, Fw.useState)(!1), [hw, Ew] = (0, Fw.useState)(null), [Zw, gw] = (0, Fw.useState)(!1), {
        packId: sw,
        name: Aw,
        description: lw,
        live: Bw
      } = Pw;
      async function zw(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw;
        Qw(!0), Ew(null);
        try {
          await ww(), Pw()
        } catch (Uw) {
          console.error("Failed to change a shader pack", Uw), Ew((0, Mw.C)(Uw, jw, "shaderPackListing:ownerActionFailed"))
        } finally {
          Qw(!1)
        }
      }
      const Yw = (0, Mw.v)(ow);
      return (0, mw.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, mw.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: jw("general:manage")
        }), (0, Mw.ab)(Uw, !(null === Bw || void 0 === Bw || !Bw.renderId), Date.now(), jw).map((ww => (0, mw.jsxs)("div", {
          className: dw()("ShaderPackOwnerNotice", {
            Warning: "warning" === ww.tone
          }),
          children: [(0, mw.jsx)(Hw.b, {
            name: "warning" === ww.tone ? "triangle-exclamation" : "circle-info"
          }), (0, mw.jsxs)("div", {
            children: [ww.text, ww.detail && (0, mw.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ww.detail
            })]
          })]
        }, ww.text))), Pw.ban && (0, mw.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, mw.jsx)(Hw.b, {
            name: "ban"
          }), (0, mw.jsxs)("div", {
            children: ["Banned by ", Pw.ban.byName, " on ", new Date(Pw.ban.at).toLocaleString()]
          })]
        }), hw && (0, mw.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: hw
        }), (0, mw.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, mw.jsxs)(tw.W, {
            disabled: ew,
            onClick: () => {
              !async function() {
                const ww = await qw.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Aw,
                  maxLength: uw.E,
                  submitText: "general:save",
                  validate: ww => ww.trim().length < uw.F ? jw("shaderPackListing:nameTooShort", {
                    min: String(uw.F)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ww && "submit" === (null === ww || void 0 === ww ? void 0 : ww.type) && ww.value.trim() !== Aw && await zw((() => nw.e.updateShaderPack(ow, {
                  packId: sw,
                  name: ww.value.trim()
                })))
              }()
            },
            children: [(0, mw.jsx)(Hw.b, {
              name: "pen"
            }), " ", jw("shaderPackListing:rename")]
          }), (0, mw.jsxs)(tw.W, {
            disabled: ew,
            onClick: () => {
              !async function() {
                const ww = await qw.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: lw,
                  maxLength: uw.u,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ww && "submit" === (null === ww || void 0 === ww ? void 0 : ww.type) && ww.value.trim() !== lw && await zw((() => nw.e.updateShaderPack(ow, {
                  packId: sw,
                  description: ww.value.trim()
                })))
              }()
            },
            children: [(0, mw.jsx)(Hw.b, {
              name: "file-lines"
            }), " ", jw("shaderPackListing:editDescription")]
          }), (0, mw.jsxs)(tw.W, {
            disabled: ew || Uw.isBanned && !Uw.listed,
            onClick: () => {
              zw((() => nw.e.updateShaderPack(ow, {
                packId: sw,
                listed: !Uw.listed
              })))
            },
            children: [(0, mw.jsx)(Hw.b, {
              name: Uw.listed ? "eye-slash" : "eye"
            }), " ", jw(Uw.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Uw.isBanned && (0, mw.jsxs)(tw.g, {
            disabled: ew,
            onClick: () => {
              gw(!Zw)
            },
            children: [(0, mw.jsx)(Hw.b, {
              name: "upload"
            }), " ", jw("shaderPackListing:uploadVersion")]
          }), (0, mw.jsxs)(tw.T, {
            disabled: ew || Uw.isBanned,
            onClick: () => {
              !async function() {
                !0 === await qw.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await zw((() => nw.e.deleteShaderPack(ow, sw)), (() => {
                  pw(`${Mw.Z}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, mw.jsx)(Hw.b, {
              name: "trash-can"
            }), " ", jw("general:delete")]
          }), Yw && (0, mw.jsxs)(tw.T, {
            disabled: ew,
            onClick: () => {
              zw((() => nw.e.setShaderPackBanned(ow, sw, !Uw.isBanned)))
            },
            children: [(0, mw.jsx)(Hw.b, {
              name: Uw.isBanned ? "circle-check" : "ban"
            }), " ", Uw.isBanned ? "Unban" : "Ban"]
          })]
        }), Zw && (0, mw.jsx)(Fw.Suspense, {
          fallback: (0, mw.jsx)(Lw.d, {}),
          children: (0, mw.jsx)(fw, {
            existing: {
              packId: sw,
              name: Aw,
              description: lw
            },
            onPublished: () => {
              gw(!1), Dw()
            }
          })
        })]
      })
    }
    var zw = Uw(97),
      Yw = Uw(2577),
      Sw = Uw(1612),
      iw = Uw(9694),
      kw = Uw(1538),
      xw = Uw(9587),
      Gw = Uw(9579),
      vw = Uw(9599),
      Cw = Uw(1597);

    function yw(ww) {
      let {
        item: Pw
      } = ww;
      const {
        t: Uw
      } = (0, aw.F)(), [Dw] = (0, xw.g)(), [jw, pw] = (0, Fw.useState)(Dw), [ow, Lw] = (0, Fw.useState)(!1), [Kw, tw] = (0, Fw.useState)(!1), {
        s3Url: ew
      } = kw.clientSideServerUrls, {
        width: Qw,
        height: hw
      } = uw.y.large, Ew = (0, uw.z)(ew, Pw, jw, "large"), {
        renderVersion: Zw
      } = Pw;
      return (0, mw.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, mw.jsx)(vw.d, {
          selected: jw,
          onSelect: ww => {
            pw(ww), Lw(!1)
          },
          imageUrl: ww => (0, uw.z)(ew, Pw, ww, "thumb")
        }), (0, mw.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!ow && (0, mw.jsxs)(Cw.d, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Zw ? void 0 : Uw("shaderPackListing:fullSize"),
            disabled: null === Zw,
            onClick: () => {
              tw(!0)
            },
            children: [(0, mw.jsx)("img", {
              src: Ew,
              width: Qw,
              height: hw,
              alt: Uw(Mw.kb[jw]),
              draggable: !1
            }), (0, mw.jsx)(Gw.b, {
              item: Pw
            })]
          }), !ow && null !== Zw && (0, mw.jsxs)(Jw, {
            side: "Right",
            onClick: () => {
              Lw(!0)
            },
            children: [(0, mw.jsx)(Hw.b, {
              name: "arrows-left-right"
            }), " ", Uw("shaderPackListing:compare")]
          }), ow && null !== Zw && (0, mw.jsx)(Tw, {
            item: Pw,
            packUrl: Ew,
            baselineUrl: (0, uw.t)(ew, Zw, jw, "large")
          }), ow && (0, mw.jsx)(Jw, {
            side: "Left",
            onClick: () => {
              Lw(!1)
            },
            children: Uw("shaderPackListing:withPack")
          }), ow && (0, mw.jsx)(Jw, {
            side: "Right",
            onClick: () => {
              Lw(!1)
            },
            children: Uw("shaderPackListing:withoutPack")
          })]
        }), Kw && (0, mw.jsx)(Rw, {
          fullUrl: (0, uw.z)(ew, Pw, jw, "full"),
          largeUrl: Ew,
          alt: Uw(Mw.kb[jw]),
          onClose: () => {
            tw(!1)
          }
        })]
      })
    }

    function Rw(ww) {
      let {
        fullUrl: Pw,
        largeUrl: Uw,
        alt: Dw,
        onClose: uw
      } = ww;
      const jw = (0, Fw.useRef)(null);
      return (0, Sw.r)("popup", jw, uw), (0, Fw.useEffect)((() => {
        function ww(ww) {
          "Escape" === ww.key && (ww.stopPropagation(), uw())
        }
        return window.addEventListener("keydown", ww, !0), () => {
          window.removeEventListener("keydown", ww, !0)
        }
      }), [uw]), (0, zw.createPortal)((0, mw.jsxs)("div", {
        ref: jw,
        className: "ShaderPackFullSize",
        onClick: uw,
        children: [(0, mw.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Pw,
          alt: Dw,
          draggable: !1,
          style: {
            backgroundImage: `url(${Uw})`
          }
        }), (0, mw.jsx)(tw.l, {
          className: "ShaderPackFullSizeClose",
          onClick: uw
        })]
      }), document.body)
    }
    const Ow = 5;

    function Tw(ww) {
      let {
        item: Pw,
        packUrl: Uw,
        baselineUrl: Dw
      } = ww;
      const {
        t: jw
      } = (0, aw.F)(), [pw, ow] = (0, Fw.useState)(50), Lw = (0, Fw.useRef)(!1), Kw = (0, Fw.useRef)(null), {
        width: tw,
        height: ew
      } = uw.y.large;

      function Qw(ww) {
        ow((Pw => (0, Yw.d)(Pw + ww, 0, 100)))
      }

      function hw(ww) {
        const Pw = ww.currentTarget.getBoundingClientRect();
        ow((0, Yw.d)((ww.clientX - Pw.left) / Pw.width * 100, 0, 100))
      }
      return (0, iw.h)(Kw, {
        adjust: ww => {
          Qw(ww * Ow)
        },
        setFraction: ww => {
          ow(100 * ww)
        },
        endDrag: () => {}
      }), (0, mw.jsxs)(Cw.d, {
        level: 3,
        surface: "raised",
        ref: Kw,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": jw("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(pw),
        style: {
          "--split": `${pw}%`
        },
        onKeyDown: function(ww) {
          const Pw = "ArrowLeft" === ww.key ? -Ow : "ArrowRight" === ww.key ? Ow : 0;
          0 !== Pw && (ww.preventDefault(), Qw(Pw))
        },
        onPointerDown: ww => {
          Lw.current = !0, ww.currentTarget.setPointerCapture(ww.pointerId), hw(ww)
        },
        onPointerMove: ww => {
          Lw.current && hw(ww)
        },
        onPointerUp: () => {
          Lw.current = !1
        },
        onPointerCancel: () => {
          Lw.current = !1
        },
        children: [(0, mw.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Dw,
          width: tw,
          height: ew,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Uw})`
          }
        }), (0, mw.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, mw.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Uw,
          width: tw,
          height: ew,
          alt: "",
          draggable: !1
        }), (0, mw.jsx)(Gw.b, {
          item: Pw,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Jw(ww) {
      let {
        side: Pw,
        onClick: Uw,
        children: Fw
      } = ww;
      return (0, mw.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Pw}`,
        onClick: Uw,
        children: (0, mw.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Fw
        })
      })
    }
    var Vw = Uw(9697),
      rw = Uw(1045),
      Iw = Uw(1110),
      Xw = Uw(5749);
    const Nw = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function bw(ww) {
      const {
        userContext: Pw
      } = (0, Ww.b)(), [Dw, uw] = (0, Fw.useState)(null), [jw, pw] = (0, Fw.useState)(!1), [ow, Lw] = (0, Fw.useState)(!1), [Kw, tw] = (0, Fw.useState)(null), ew = null === ww || void 0 === ww ? void 0 : ww.packId, Qw = null === ww || void 0 === ww ? void 0 : ww.sourceHash;
      return (0, Fw.useEffect)((() => {
        if (pw(!1), tw(null), void 0 === ew) return;
        let ww = !1;
        return Promise.all([(0, sw.hasUsableWebGpuAdapter)(), (0, Xw.g)()]).then((Pw => {
          let [Uw, Fw] = Pw;
          var Dw;
          ww || (uw(Uw), pw((null === Fw || void 0 === Fw || null === (Dw = Fw.listing) || void 0 === Dw ? void 0 : Dw.packId) === ew && Fw.listing.sourceHash === Qw))
        })).catch((Pw => {
          console.error("Failed to check whether this shader pack can be used", Pw), ww || uw(!1)
        })), () => {
          ww = !0
        }
      }), [ew, Qw]), {
        webGpuUsable: Dw,
        inUse: jw,
        busy: ow,
        errorKey: Kw,
        use: () => {
          null !== ww && async function(ww) {
            Lw(!0), tw(null);
            try {
              const {
                installListedShaderPack: Fw
              } = await Promise.all([Uw.e(110), Uw.e(187), Uw.e(186), Uw.e(193)]).then((() => Uw(43609))), Dw = await Fw({
                packId: ww.packId,
                sourceHash: ww.sourceHash,
                name: ww.name,
                ownerName: ww.ownerName,
                description: ww.description
              });
              if ("failed" === Dw.kind) return void tw(Nw[Dw.reason]);
              pw(!0), nw.e.recordShaderPackDownload(Pw, ww.packId).catch((ww => {
                console.error("Failed to count a shader pack's download", ww)
              })), (0, Vw.n)()
            } catch (Fw) {
              console.error("Failed to use the shader pack", Fw), tw("shaderPack:unexpectedError")
            } finally {
              Lw(!1)
            }
          }(ww)
        }
      }
    }

    function wP(ww) {
      let {
        packUse: Pw
      } = ww;
      const {
        t: Uw
      } = (0, aw.F)(), {
        webGpuUsable: Fw,
        inUse: Dw,
        busy: uw,
        errorKey: jw,
        use: pw
      } = Pw, ow = (0, Iw.e)(), Lw = Dw && !ow;
      return (0, mw.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, mw.jsxs)(tw.n, {
          disabled: !0 !== Fw || Dw || ow,
          loading: uw,
          onClick: pw,
          children: [(0, mw.jsx)(Hw.b, {
            name: Lw ? "check" : "download"
          }), " ", Uw(Lw ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), ow && (0, mw.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Uw("shaderPack:pausedOnIos")
        }), !ow && !1 === Fw && (0, mw.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Uw((0, rw.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), jw && (0, mw.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Uw(jw)
        })]
      })
    }

    function PP() {
      var ww;
      const {
        t: Pw
      } = (0, aw.F)(), Uw = (0, Kw.useNavigatePreserveSearch)(), {
        packId: uw
      } = (0, Dw.A)(), {
        userContext: jw,
        isUserContextUpdating: pw
      } = (0, Ww.b)(), [Qw, Ew] = (0, Fw.useState)(null), [Zw, sw] = (0, Fw.useState)(null), [Aw, lw] = (0, Fw.useState)(0), dw = (0, Fw.useRef)(0);

      function Hw() {
        var ww;
        null !== (ww = (0, Kw.getPreviousLocation)()) && void 0 !== ww && ww.startsWith(Mw.Z) ? Uw(-1) : Uw(Mw.Z)
      }(0, gw.e)(Hw), (0, xw.c)(), (0, Fw.useEffect)((() => {
        if (pw || void 0 === uw) return;
        const ww = ++dw.current;
        sw(null), nw.e.getShaderPack(jw, uw).then((Pw => {
          dw.current === ww && Ew(Pw)
        })).catch((Pw => {
          dw.current === ww && (console.error("Failed to get the shader pack", Pw), Ew(null), sw({
            error: Pw
          }))
        }))
      }), [uw, jw, pw, Aw]);
      const qw = () => {
          lw((ww => ww + 1))
        },
        fw = (null === Qw || void 0 === Qw ? void 0 : Qw.packId) === uw ? Qw : null,
        zw = (0, xw.k)(),
        Yw = bw(null !== (ww = null === fw || void 0 === fw ? void 0 : fw.live) && void 0 !== ww ? ww : null),
        Sw = null !== fw && void 0 !== fw && fw.live ? (0, mw.jsx)(UP, {
          item: fw.live,
          favourites: zw,
          packUse: Yw
        }) : null;
      return (0, mw.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== fw && (0, mw.jsx)(hw.b, {
          meta: (0, ow.T)(fw.name)
        }), (0, mw.jsx)(ew.b, {
          onClick: Hw,
          children: Pw("shaderPackListing:backToPacks")
        }), null === fw && null === Zw && (0, mw.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, mw.jsx)(Lw.d, {})
        }), null !== Zw && (0, mw.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Mw.C)(Zw.error, Pw, "shaderPackListing:loadPackFailed"), (0, mw.jsx)(tw.g, {
            onClick: qw,
            children: Pw("general:tryAgain")
          })]
        }), null !== fw && null === Zw && (0, mw.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, mw.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, mw.jsx)("h1", {
              className: "FullyFancyText",
              children: fw.name
            }), Sw]
          }), fw.live && (0, mw.jsx)(yw, {
            item: fw.live
          }), fw.live && (0, mw.jsx)(FP, {
            item: fw.live,
            ownerPreview: fw.ownerPreview,
            bloxdhubSlug: fw.bloxdhubSlug,
            actions: Sw
          }), fw.owner && (0, mw.jsx)(Bw, {
            details: fw,
            owner: fw.owner,
            onChanged: qw
          })]
        })]
      })
    }

    function UP(ww) {
      let {
        item: Pw,
        favourites: Uw,
        packUse: Fw
      } = ww;
      const Dw = Uw.isFavourite(Pw.packId);
      return (0, mw.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [sw.featureFlags.settings.canUseShaderPacks && (0, mw.jsx)(wP, {
          packUse: Fw
        }), (0, mw.jsx)(tw.A, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Uw.toggle(Pw.packId)
          },
          isLiked: !0 === Dw,
          isLoading: null === Dw
        })]
      })
    }

    function FP(ww) {
      let {
        item: Pw,
        ownerPreview: Uw,
        bloxdhubSlug: Fw,
        actions: Dw
      } = ww;
      const {
        t: pw
      } = (0, aw.F)(), ow = (0, Zw.q)(), Lw = null === Fw ? null : (0, uw.i)(Fw);
      return (0, mw.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Pw.description && (0, mw.jsx)("p", {
          className: "ShaderPackDescription",
          children: Pw.description
        }), (0, mw.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Uw || null !== Lw) && (0, mw.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Uw ? (0, mw.jsxs)(mw.Fragment, {
              children: [(0, mw.jsx)(Ew.c, {
                playerSocialPreview: Uw,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Lw && (0, mw.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Lw,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, mw.jsx)("img", {
                  src: Aw,
                  alt: uw.e
                })
              })]
            }) : (0, mw.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Lw,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [uw.e, (0, mw.jsx)("img", {
                src: Aw,
                alt: ""
              })]
            })
          }), Mw.E.filter((ww => Pw.features.includes(ww))).map((ww => (0, mw.jsx)(Kw.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Mw.P)(ww),
            children: pw(Mw.Q[ww])
          }, ww)))]
        }), Dw, (0, mw.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, mw.jsxs)("div", {
            children: [(0, mw.jsx)("dt", {
              children: pw("shaderPackListing:downloads")
            }), (0, mw.jsx)("dd", {
              children: (0, jw.O)(Pw.downloads)
            })]
          }), (0, mw.jsx)(DP, {
            label: pw("shaderPackListing:updated"),
            time: Pw.listedUpdatedAt,
            now: ow
          }), (0, mw.jsx)(DP, {
            label: pw("shaderPackListing:created"),
            time: Pw.publishedAt,
            now: ow
          }), null !== Pw.gpuCost && (0, mw.jsxs)("div", {
            children: [(0, mw.jsx)("dt", {
              children: pw("shaderPackListing:lag")
            }), (0, mw.jsx)("dd", {
              children: pw("shaderPackListing:lagPercent", {
                percent: String((0, Mw.W)(Pw.gpuCost))
              })
            })]
          }), (0, mw.jsxs)("div", {
            children: [(0, mw.jsx)("dt", {
              children: pw("shaderPackListing:size")
            }), (0, mw.jsx)("dd", {
              children: pw("shaderPackListing:sizeValue", {
                kilobytes: String((0, Mw.T)(Pw.sourceBytes))
              })
            })]
          }), (0, mw.jsxs)("div", {
            children: [(0, mw.jsx)("dt", {
              children: pw("shaderPackListing:files")
            }), (0, mw.jsx)("dd", {
              children: Pw.fileCount
            })]
          })]
        })]
      })
    }

    function DP(ww) {
      let {
        label: Pw,
        time: Uw,
        now: Fw
      } = ww;
      const {
        t: Dw,
        selectedLanguage: uw
      } = (0, aw.F)(), jw = new Date(Uw);
      let ow = jw.toLocaleDateString();
      if (Fw - Uw <= 30 * pw.f) {
        const ww = (0, aw.r)(uw.code, "shaderPackListing:timeAgo");
        ow = Dw("shaderPackListing:timeAgo", {
          time: (0, pw.fb)(ww, Uw, Fw)
        })
      }
      return (0, mw.jsx)(Qw.f, {
        tooltipInner: jw.toLocaleString(),
        children: (0, mw.jsxs)("div", {
          children: [(0, mw.jsx)("dt", {
            children: Pw
          }), (0, mw.jsx)("dd", {
            children: ow
          })]
        })
      })
    }
  },
  9579: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1527),
      jw = Uw(1428);

    function pw(ww) {
      let {
        item: Pw,
        className: Uw
      } = ww;
      const {
        t: Fw
      } = (0, uw.F)();
      return null === Pw.renderId || Pw.previewsOutdated ? (0, jw.jsx)("div", {
        className: Dw()("ShaderPackPreviewsNotice", Uw),
        children: (0, jw.jsx)("span", {
          children: Fw(null === Pw.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9599: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(7877),
      jw = Uw(1527),
      pw = Uw(7875),
      ow = Uw(1428);

    function Lw(ww) {
      let {
        selected: Pw,
        onSelect: Uw,
        imageUrl: Fw
      } = ww;
      const {
        t: Lw
      } = (0, jw.F)();
      return (0, ow.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: uw.G.map((ww => {
          const uw = Fw(ww);
          return (0, ow.jsxs)("button", {
            type: "button",
            "aria-pressed": ww === Pw,
            className: Dw()("ShaderPackViewOption", {
              Selected: ww === Pw
            }),
            onClick: () => {
              Uw(ww)
            },
            children: [null !== uw && (0, ow.jsx)("img", {
              src: uw,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, ow.jsx)("span", {
              className: "SmallTextBold",
              children: Lw(pw.kb[ww])
            })]
          }, ww)
        }))
      })
    }
  },
  9719: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => tw
    });
    var Fw = Uw(76);
    const Dw = "data-tab-swipe-ignore",
      uw = {
        [Dw]: ""
      },
      jw = 60,
      pw = 2.5,
      ow = 700,
      Lw = 24,
      Kw = `input, textarea, select, [contenteditable], [${Dw}]`;

    function tw(ww, Pw, Uw) {
      const Dw = (0, Fw.useRef)(Uw);
      Dw.current = Uw, (0, Fw.useEffect)((() => {
        const Uw = ww.current;
        if (!Pw || null === Uw) return;
        let Fw = null;
        const uw = ww => {
            Fw = null;
            const Pw = ww.touches[0];
            1 !== ww.touches.length || !(ww.target instanceof Element) || Pw.clientX < Lw || Pw.clientX > window.innerWidth - Lw || null !== ww.target.closest(Kw) || (Fw = {
              x: Pw.clientX,
              y: Pw.clientY,
              time: ww.timeStamp,
              target: ww.target
            })
          },
          tw = ww => {
            const Pw = Fw;
            if (Fw = null, null === Pw || ww.touches.length > 0 || ww.timeStamp - Pw.time > ow) return;
            const uw = ww.changedTouches[0],
              Lw = uw.clientX - Pw.x,
              Kw = uw.clientY - Pw.y;
            Math.abs(Lw) >= jw && Math.abs(Lw) >= pw * Math.abs(Kw) && ! function(ww, Pw) {
              for (let Uw = ww; null !== Uw && Uw !== Pw; Uw = Uw.parentElement)
                if (Uw.scrollWidth > Uw.clientWidth + 1) {
                  const ww = getComputedStyle(Uw).overflowX;
                  if ("auto" === ww || "scroll" === ww) return !0
                } return !1
            }(Pw.target, Uw) && Dw.current(Lw < 0 ? 1 : -1)
          },
          ew = () => {
            Fw = null
          };
        return Uw.addEventListener("touchstart", uw, {
          passive: !0
        }), Uw.addEventListener("touchend", tw, {
          passive: !0
        }), Uw.addEventListener("touchcancel", ew, {
          passive: !0
        }), () => {
          Uw.removeEventListener("touchstart", uw), Uw.removeEventListener("touchend", tw), Uw.removeEventListener("touchcancel", ew)
        }
      }), [ww, Pw])
    }
  },
  9694: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => jw
    });
    var Fw = Uw(76);
    const Dw = new WeakMap,
      uw = ww => {
        var Pw;
        const Uw = ww.closest("[data-pad-slider]");
        return Uw && null !== (Pw = Dw.get(Uw)) && void 0 !== Pw ? Pw : null
      },
      jw = (ww, Pw) => {
        const Uw = (0, Fw.useRef)(Pw);
        Uw.current = Pw, (0, Fw.useEffect)((() => {
          if (ww.current) return ((ww, Pw) => (Dw.set(ww, Pw), () => {
            Dw.get(ww) === Pw && Dw.delete(ww)
          }))(ww.current, {
            adjust: ww => {
              Uw.current.adjust(ww)
            },
            setFraction: ww => {
              Uw.current.setFraction(ww)
            },
            endDrag: () => {
              Uw.current.endDrag()
            }
          })
        }), [ww])
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);