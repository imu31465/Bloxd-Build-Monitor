export const id = 185;
export const ids = [185];
export const modules = {
  9932: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      i: () => ZI,
      j: () => LI,
      l: () => hI
    });
    var pI = iI(66),
      rI = iI(9934),
      mI = iI(6857),
      EI = iI(1868),
      gI = iI(5158),
      wI = iI(1427),
      MI = iI.n(wI),
      uI = iI(1857),
      xI = iI(2421),
      kI = iI(9924),
      eI = iI(9951),
      PI = iI(1453);

    function DI(II) {
      let {
        label: JI,
        onClick: iI,
        checked: pI,
        circleInfoText: rI,
        className: gI,
        disabled: wI,
        note: uI
      } = II;
      return (0, PI.jsxs)("div", {
        "aria-disabled": wI || void 0,
        "data-pad-focusable": !0,
        className: MI()("SettingBox CheckboxContainer", {
          [gI]: gI,
          SettingBoxDisabled: wI
        }),
        onClick: () => {
          wI || iI(!pI)
        },
        children: [(0, PI.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, PI.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, PI.jsx)(mI.b, {
              className: "SettingsCheckbox",
              checked: pI,
              disabled: wI,
              onChange: () => {}
            })
          }), (0, PI.jsxs)("div", {
            className: "CheckboxText",
            children: [JI, rI && (0, PI.jsx)("span", {
              onClick: II => II.stopPropagation(),
              children: (0, PI.jsx)(EI.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: rI
              })
            })]
          })]
        }), uI && (0, PI.jsx)("div", {
          className: "SettingNote",
          children: uI
        })]
      })
    }

    function LI(II) {
      let {
        name: JI,
        onChange: iI,
        min: rI,
        max: mI,
        step: gI,
        initValue: wI,
        circleInfoText: uI,
        format: xI,
        formatLabel: kI = xI,
        className: eI,
        padStep: DI,
        disabled: LI = !1,
        selectableMax: XI,
        cappedNote: HI,
        cappedNoteOnPush: hI = !1,
        note: ZI,
        onChangeComplete: KI,
        labelAction: yI
      } = II;
      const [cI, nI] = (0, pI.useState)(wI), CI = (0, pI.useRef)(wI), [FI, NI] = (0, pI.useState)(!1);
      (0, pI.useEffect)((() => {
        wI !== CI.current && NI(!1), CI.current = wI, nI(wI)
      }), [wI]), (0, pI.useEffect)((() => {
        NI(!1)
      }), [XI]);
      const AI = void 0 !== XI && XI < mI,
        VI = AI ? {
          "--slider-selectable": (XI - rI) / (mI - rI)
        } : void 0,
        bI = AI && HI && (!hI || FI) ? HI : ZI,
        WI = (0, PI.jsxs)("div", {
          className: "SliderText",
          children: [`${JI}: ${kI?kI(cI):cI}`, uI && (0, PI.jsx)(EI.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: uI
          })]
        });
      return (0, PI.jsxs)("div", {
        className: MI()("SettingBox SettingsSliderDiv", {
          [eI]: eI,
          SettingBoxDisabled: LI,
          SliderCapped: AI
        }),
        style: VI,
        children: [void 0 === yI && WI, void 0 !== yI && (0, PI.jsxs)("div", {
          className: "SliderHeader",
          children: [WI, yI]
        }), (0, PI.jsx)("div", {
          className: "SliderDiv",
          children: (0, PI.jsx)(qI, {
            value: cI,
            min: rI,
            max: mI,
            step: gI,
            onChange: II => {
              if (AI && II > XI && NI(!0), AI && II >= XI && cI === XI) return;
              const JI = AI ? Math.min(II, XI) : II;
              AI && JI < XI && NI(!1), CI.current = JI, nI(JI), iI(JI)
            },
            onChangeComplete: KI && (() => {
              KI(CI.current)
            }),
            format: xI,
            padStep: DI,
            disabled: LI
          })
        }), bI && (0, PI.jsx)("div", {
          className: "SettingNote",
          children: bI
        })]
      })
    }
    const XI = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function HI(II) {
      var JI;
      return (null !== (JI = String(II).split(".")[1]) && void 0 !== JI ? JI : "").length
    }

    function qI(II) {
      let {
        value: JI,
        min: iI,
        max: mI,
        step: EI,
        onChange: gI,
        orientation: wI,
        reverse: MI,
        setIsChanging: uI,
        tooltip: xI,
        labels: DI,
        handleLabel: LI,
        format: qI,
        onChangeStart: hI,
        onChangeComplete: ZI,
        padStep: KI,
        disabled: yI = !1
      } = II;
      const cI = (0, pI.useRef)(null),
        nI = (0, pI.useRef)(null);
      (0, pI.useLayoutEffect)((() => {
        var II, JI, iI;
        const pI = null !== (II = null === (JI = cI.current) || void 0 === JI ? void 0 : JI.querySelector(".rangeslider")) && void 0 !== II ? II : null;
        null === pI || void 0 === pI || pI.setAttribute("data-pad-slider", ""), null === pI || void 0 === pI || pI.setAttribute("data-pad-focusable", ""), null === pI || void 0 === pI || null === (iI = pI.querySelector(".rangeslider__handle")) || void 0 === iI || iI.setAttribute("data-pad-slider-handle", ""), nI.current = pI
      }), []), (0, pI.useLayoutEffect)((() => {
        var II, JI;
        yI ? null === (II = nI.current) || void 0 === II || II.setAttribute("aria-disabled", "true") : null === (JI = nI.current) || void 0 === JI || JI.removeAttribute("aria-disabled")
      }), [yI]);
      const CI = Math.max(HI(EI), HI(iI)),
        FI = II => {
          if (II >= mI) return mI;
          if (II <= iI) return iI;
          const JI = Number((Math.round((II - iI) / EI) * EI + iI).toFixed(CI));
          return Math.min(mI, Math.max(iI, JI))
        },
        NI = (0, pI.useRef)(ZI);
      NI.current = ZI, (0, pI.useEffect)((() => {
        const II = cI.current;
        if (!II) return;
        const JI = II => {
          var JI;
          XI.has(II.key) && (null === (JI = NI.current) || void 0 === JI || JI.call(NI))
        };
        return II.addEventListener("keyup", JI), () => {
          II.removeEventListener("keyup", JI)
        }
      }), []);
      const AI = (0, pI.useRef)(null),
        VI = (0, pI.useRef)((() => {}));
      VI.current = () => {
        null === uI || void 0 === uI || uI(!1), null === ZI || void 0 === ZI || ZI()
      }, (0, pI.useLayoutEffect)((() => {
        const II = AI.current,
          JI = cI.current;
        let iI = !1;
        const pI = () => {
            II.state.active && II.handleEnd()
          },
          rI = II => {
            iI = Array.from(II.touches).some((II => II.target instanceof Node && JI.contains(II.target))), "touchcancel" !== II.type || iI || pI()
          },
          mI = () => {
            iI || document.hasFocus() || pI()
          },
          EI = II => {
            iI || II.buttons !== 1 << [0, 2, 1][II.button] || pI()
          };
        return JI.addEventListener("touchstart", rI, !0), JI.addEventListener("touchend", rI, !0), JI.addEventListener("touchcancel", rI, !0), window.addEventListener("blur", mI), document.addEventListener("mousedown", EI, !0), () => {
          JI.removeEventListener("touchstart", rI, !0), JI.removeEventListener("touchend", rI, !0), JI.removeEventListener("touchcancel", rI, !0), window.removeEventListener("blur", mI), document.removeEventListener("mousedown", EI, !0), document.removeEventListener("mousemove", II.handleDrag), document.removeEventListener("mouseup", II.handleEnd), II.state.active && VI.current()
        }
      }), []);
      const bI = (0, pI.useRef)(!1);
      return (0, kI.d)(nI, {
        adjust: II => {
          if (yI) return;
          const pI = null !== KI && void 0 !== KI ? KI : Math.max(EI, Math.round((mI - iI) / 20 / EI) * EI),
            rI = FI(JI + II * pI * (MI ? -1 : 1));
          rI !== JI && (null === hI || void 0 === hI || hI(), gI(rI), null === ZI || void 0 === ZI || ZI())
        },
        setFraction: II => {
          if (yI) return;
          const pI = FI(iI + (MI ? 1 - II : II) * (mI - iI));
          pI !== JI && (bI.current || (bI.current = !0, null === hI || void 0 === hI || hI()), gI(pI))
        },
        endDrag: () => {
          bI.current && (bI.current = !1, null === ZI || void 0 === ZI || ZI())
        }
      }), (0, PI.jsx)("div", {
        ref: cI,
        style: {
          display: "contents"
        },
        ...eI.c,
        children: (0, PI.jsx)(rI.e, {
          ref: AI,
          value: JI,
          min: iI,
          max: mI,
          step: EI,
          onChange: (II, JI) => {
            if ("keydown" !== JI.type) {
              if ("mousemove" === JI.type && 0 === JI.buttons) return void AI.current.handleEnd();
              if (AI.current.state.limit <= 0) return
            }
            gI(FI(II))
          },
          orientation: wI,
          reverse: MI,
          tooltip: xI,
          labels: DI,
          handleLabel: LI,
          format: qI,
          onChangeStart: () => {
            null === hI || void 0 === hI || hI(), null === uI || void 0 === uI || uI(!0)
          },
          onChangeComplete: () => {
            VI.current()
          }
        })
      })
    }
    async function hI() {
      const II = uI.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await II.getResult() && (0, xI.reloadBloxd)()
    }

    function ZI(II) {
      let {
        label: JI,
        options: iI,
        value: pI,
        onChange: rI,
        circleInfoText: mI
      } = II;
      return (0, PI.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, PI.jsxs)("div", {
          className: "SliderText",
          children: [JI, mI && (0, PI.jsx)(EI.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: mI
          })]
        }), (0, PI.jsx)(gI.c, {
          ariaLabel: JI,
          options: iI,
          value: pI,
          onChange: rI
        })]
      })
    }
  },
  9911: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => IJ
    });
    var pI = iI(66),
      rI = iI(2089),
      mI = iI(7943),
      EI = iI(441),
      gI = iI(468),
      wI = iI(2114),
      MI = iI(2021),
      uI = iI(2083),
      xI = iI(2008),
      kI = iI(6638),
      eI = iI(1868),
      PI = iI(2207),
      DI = iI(5030),
      LI = iI(5649),
      XI = iI(7113),
      HI = iI(1481),
      qI = iI(2066),
      hI = iI(114),
      ZI = iI(1566);
    const KI = iI.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var yI = iI(1427),
      cI = iI.n(yI),
      nI = iI(1908),
      CI = iI(1857),
      FI = iI(7938),
      NI = iI(1453);
    const AI = (0, pI.lazy)((() => Promise.all([iI.e(156), iI.e(110), iI.e(187), iI.e(186), iI.e(163), iI.e(730)]).then((() => iI(9841))).then((II => ({
      default: II.ShaderPackPublishForm
    })))));

    function VI(II) {
      let {
        details: JI,
        owner: iI,
        onChanged: rI
      } = II;
      const {
        t: EI
      } = (0, ZI.D)(), gI = (0, uI.useNavigatePreserveSearch)(), {
        userContext: wI
      } = (0, HI.b)(), [kI, eI] = (0, pI.useState)(!1), [PI, DI] = (0, pI.useState)(null), [LI, XI] = (0, pI.useState)(!1), {
        packId: hI,
        name: KI,
        description: yI,
        live: VI
      } = JI;
      async function bI(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI;
        eI(!0), DI(null);
        try {
          await II(), JI()
        } catch (iI) {
          console.error("Failed to change a shader pack", iI), DI((0, FI.B)(iI, EI, "shaderPackListing:ownerActionFailed"))
        } finally {
          eI(!1)
        }
      }
      const WI = (0, FI.w)(wI);
      return (0, NI.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, NI.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: EI("general:manage")
        }), (0, FI._)(iI, !(null === VI || void 0 === VI || !VI.renderId), Date.now(), EI).map((II => (0, NI.jsxs)("div", {
          className: cI()("ShaderPackOwnerNotice", {
            Warning: "warning" === II.tone
          }),
          children: [(0, NI.jsx)(nI.d, {
            name: "warning" === II.tone ? "triangle-exclamation" : "circle-info"
          }), (0, NI.jsxs)("div", {
            children: [II.text, II.detail && (0, NI.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: II.detail
            })]
          })]
        }, II.text))), JI.ban && (0, NI.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, NI.jsx)(nI.d, {
            name: "ban"
          }), (0, NI.jsxs)("div", {
            children: ["Banned by ", JI.ban.byName, " on ", new Date(JI.ban.at).toLocaleString()]
          })]
        }), PI && (0, NI.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: PI
        }), (0, NI.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, NI.jsxs)(xI.V, {
            disabled: kI,
            onClick: () => {
              !async function() {
                const II = await CI.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: KI,
                  maxLength: mI.C,
                  submitText: "general:save",
                  validate: II => II.trim().length < mI.E ? EI("shaderPackListing:nameTooShort", {
                    min: String(mI.E)
                  }) : null
                }).getResult();
                "notificationTornDown" !== II && "submit" === (null === II || void 0 === II ? void 0 : II.type) && II.value.trim() !== KI && await bI((() => qI.e.updateShaderPack(wI, {
                  packId: hI,
                  name: II.value.trim()
                })))
              }()
            },
            children: [(0, NI.jsx)(nI.d, {
              name: "pen"
            }), " ", EI("shaderPackListing:rename")]
          }), (0, NI.jsxs)(xI.V, {
            disabled: kI,
            onClick: () => {
              !async function() {
                const II = await CI.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: yI,
                  maxLength: mI.q,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== II && "submit" === (null === II || void 0 === II ? void 0 : II.type) && II.value.trim() !== yI && await bI((() => qI.e.updateShaderPack(wI, {
                  packId: hI,
                  description: II.value.trim()
                })))
              }()
            },
            children: [(0, NI.jsx)(nI.d, {
              name: "file-lines"
            }), " ", EI("shaderPackListing:editDescription")]
          }), (0, NI.jsxs)(xI.V, {
            disabled: kI || iI.isBanned && !iI.listed,
            onClick: () => {
              bI((() => qI.e.updateShaderPack(wI, {
                packId: hI,
                listed: !iI.listed
              })))
            },
            children: [(0, NI.jsx)(nI.d, {
              name: iI.listed ? "eye-slash" : "eye"
            }), " ", EI(iI.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !iI.isBanned && (0, NI.jsxs)(xI.g, {
            disabled: kI,
            onClick: () => {
              XI(!LI)
            },
            children: [(0, NI.jsx)(nI.d, {
              name: "upload"
            }), " ", EI("shaderPackListing:uploadVersion")]
          }), (0, NI.jsxs)(xI.S, {
            disabled: kI || iI.isBanned,
            onClick: () => {
              !async function() {
                !0 === await CI.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await bI((() => qI.e.deleteShaderPack(wI, hI)), (() => {
                  gI(`${FI.Y}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, NI.jsx)(nI.d, {
              name: "trash-can"
            }), " ", EI("general:delete")]
          }), WI && (0, NI.jsxs)(xI.S, {
            disabled: kI,
            onClick: () => {
              bI((() => qI.e.setShaderPackBanned(wI, hI, !iI.isBanned)))
            },
            children: [(0, NI.jsx)(nI.d, {
              name: iI.isBanned ? "circle-check" : "ban"
            }), " ", iI.isBanned ? "Unban" : "Ban"]
          })]
        }), LI && (0, NI.jsx)(pI.Suspense, {
          fallback: (0, NI.jsx)(MI.d, {}),
          children: (0, NI.jsx)(AI, {
            existing: {
              packId: hI,
              name: KI,
              description: yI
            },
            onPublished: () => {
              XI(!1), rI()
            }
          })
        })]
      })
    }
    var bI = iI(88),
      WI = iI(2632),
      GI = iI(1653),
      jI = iI(9924),
      oI = iI(1574),
      fI = iI(9824),
      sI = iI(9819),
      tI = iI(9830),
      SI = iI(1639);

    function TI(II) {
      let {
        item: JI
      } = II;
      const {
        t: iI
      } = (0, ZI.D)(), [rI] = (0, fI.l)(), [EI, gI] = (0, pI.useState)(rI), [wI, MI] = (0, pI.useState)(!1), [uI, xI] = (0, pI.useState)(!1), {
        s3Url: kI
      } = oI.clientSideServerUrls, {
        width: eI,
        height: PI
      } = mI.u.large, DI = (0, mI.y)(kI, JI, EI, "large"), {
        renderVersion: LI
      } = JI;
      return (0, NI.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, NI.jsx)(tI.e, {
          selected: EI,
          onSelect: II => {
            gI(II), MI(!1)
          },
          imageUrl: II => (0, mI.y)(kI, JI, II, "thumb")
        }), (0, NI.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!wI && (0, NI.jsxs)(SI.d, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === LI ? void 0 : iI("shaderPackListing:fullSize"),
            disabled: null === LI,
            onClick: () => {
              xI(!0)
            },
            children: [(0, NI.jsx)("img", {
              src: DI,
              width: eI,
              height: PI,
              alt: iI(FI.ib[EI]),
              draggable: !1
            }), (0, NI.jsx)(sI.e, {
              item: JI
            })]
          }), !wI && null !== LI && (0, NI.jsxs)(YI, {
            side: "Right",
            onClick: () => {
              MI(!0)
            },
            children: [(0, NI.jsx)(nI.d, {
              name: "arrows-left-right"
            }), " ", iI("shaderPackListing:compare")]
          }), wI && null !== LI && (0, NI.jsx)(OI, {
            item: JI,
            packUrl: DI,
            baselineUrl: (0, mI.n)(kI, LI, EI, "large")
          }), wI && (0, NI.jsx)(YI, {
            side: "Left",
            onClick: () => {
              MI(!1)
            },
            children: iI("shaderPackListing:withPack")
          }), wI && (0, NI.jsx)(YI, {
            side: "Right",
            onClick: () => {
              MI(!1)
            },
            children: iI("shaderPackListing:withoutPack")
          })]
        }), uI && (0, NI.jsx)(dI, {
          fullUrl: (0, mI.y)(kI, JI, EI, "full"),
          largeUrl: DI,
          alt: iI(FI.ib[EI]),
          onClose: () => {
            xI(!1)
          }
        })]
      })
    }

    function dI(II) {
      let {
        fullUrl: JI,
        largeUrl: iI,
        alt: rI,
        onClose: mI
      } = II;
      const EI = (0, pI.useRef)(null);
      return (0, GI.m)("popup", EI, mI), (0, pI.useEffect)((() => {
        function II(II) {
          "Escape" === II.key && (II.stopPropagation(), mI())
        }
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), [mI]), (0, bI.createPortal)((0, NI.jsxs)("div", {
        ref: EI,
        className: "ShaderPackFullSize",
        onClick: mI,
        children: [(0, NI.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: JI,
          alt: rI,
          draggable: !1,
          style: {
            backgroundImage: `url(${iI})`
          }
        }), (0, NI.jsx)(xI.l, {
          className: "ShaderPackFullSizeClose",
          onClick: mI
        })]
      }), document.body)
    }
    const aI = 5;

    function OI(II) {
      let {
        item: JI,
        packUrl: iI,
        baselineUrl: rI
      } = II;
      const {
        t: EI
      } = (0, ZI.D)(), [gI, wI] = (0, pI.useState)(50), MI = (0, pI.useRef)(!1), uI = (0, pI.useRef)(null), {
        width: xI,
        height: kI
      } = mI.u.large;

      function eI(II) {
        wI((JI => (0, WI.f)(JI + II, 0, 100)))
      }

      function PI(II) {
        const JI = II.currentTarget.getBoundingClientRect();
        wI((0, WI.f)((II.clientX - JI.left) / JI.width * 100, 0, 100))
      }
      return (0, jI.d)(uI, {
        adjust: II => {
          eI(II * aI)
        },
        setFraction: II => {
          wI(100 * II)
        },
        endDrag: () => {}
      }), (0, NI.jsxs)(SI.d, {
        level: 3,
        surface: "raised",
        ref: uI,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": EI("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(gI),
        style: {
          "--split": `${gI}%`
        },
        onKeyDown: function(II) {
          const JI = "ArrowLeft" === II.key ? -aI : "ArrowRight" === II.key ? aI : 0;
          0 !== JI && (II.preventDefault(), eI(JI))
        },
        onPointerDown: II => {
          MI.current = !0, II.currentTarget.setPointerCapture(II.pointerId), PI(II)
        },
        onPointerMove: II => {
          MI.current && PI(II)
        },
        onPointerUp: () => {
          MI.current = !1
        },
        onPointerCancel: () => {
          MI.current = !1
        },
        children: [(0, NI.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: rI,
          width: xI,
          height: kI,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${iI})`
          }
        }), (0, NI.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, NI.jsx)("img", {
          className: "ShaderPackComparePack",
          src: iI,
          width: xI,
          height: kI,
          alt: "",
          draggable: !1
        }), (0, NI.jsx)(sI.e, {
          item: JI,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function YI(II) {
      let {
        side: JI,
        onClick: iI,
        children: pI
      } = II;
      return (0, NI.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${JI}`,
        onClick: iI,
        children: (0, NI.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: pI
        })
      })
    }
    var RI = iI(9932),
      QI = iI(1042),
      UI = iI(1114),
      lI = iI(5850);
    const vI = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function zI(II) {
      const {
        userContext: JI
      } = (0, HI.b)(), [rI, mI] = (0, pI.useState)(null), [EI, gI] = (0, pI.useState)(!1), [wI, MI] = (0, pI.useState)(!1), [uI, xI] = (0, pI.useState)(null), kI = null === II || void 0 === II ? void 0 : II.packId, eI = null === II || void 0 === II ? void 0 : II.sourceHash;
      return (0, pI.useEffect)((() => {
        if (gI(!1), xI(null), void 0 === kI) return;
        let II = !1;
        return Promise.all([(0, hI.hasUsableWebGpuAdapter)(), (0, lI.i)()]).then((JI => {
          let [iI, pI] = JI;
          var rI;
          II || (mI(iI), gI((null === pI || void 0 === pI || null === (rI = pI.listing) || void 0 === rI ? void 0 : rI.packId) === kI && pI.listing.sourceHash === eI))
        })).catch((JI => {
          console.error("Failed to check whether this shader pack can be used", JI), II || mI(!1)
        })), () => {
          II = !0
        }
      }), [kI, eI]), {
        webGpuUsable: rI,
        inUse: EI,
        busy: wI,
        errorKey: uI,
        use: () => {
          null !== II && async function(II) {
            MI(!0), xI(null);
            try {
              const {
                installListedShaderPack: pI
              } = await Promise.all([iI.e(110), iI.e(187), iI.e(186), iI.e(193)]).then((() => iI(44116))), rI = await pI({
                packId: II.packId,
                sourceHash: II.sourceHash,
                name: II.name,
                ownerName: II.ownerName,
                description: II.description
              });
              if ("failed" === rI.kind) return void xI(vI[rI.reason]);
              gI(!0), qI.e.recordShaderPackDownload(JI, II.packId).catch((II => {
                console.error("Failed to count a shader pack's download", II)
              })), (0, RI.l)()
            } catch (pI) {
              console.error("Failed to use the shader pack", pI), xI("shaderPack:unexpectedError")
            } finally {
              MI(!1)
            }
          }(II)
        }
      }
    }

    function BI(II) {
      let {
        packUse: JI
      } = II;
      const {
        t: iI
      } = (0, ZI.D)(), {
        webGpuUsable: pI,
        inUse: rI,
        busy: mI,
        errorKey: EI,
        use: gI
      } = JI, wI = (0, UI.d)(), MI = rI && !wI;
      return (0, NI.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, NI.jsxs)(xI.p, {
          disabled: !0 !== pI || rI || wI,
          loading: mI,
          onClick: gI,
          children: [(0, NI.jsx)(nI.d, {
            name: MI ? "check" : "download"
          }), " ", iI(MI ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), wI && (0, NI.jsx)("div", {
          className: "ShaderPackUseNote",
          children: iI("shaderPack:pausedOnIos")
        }), !wI && !1 === pI && (0, NI.jsx)("div", {
          className: "ShaderPackUseNote",
          children: iI((0, QI.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), EI && (0, NI.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: iI(EI)
        })]
      })
    }

    function IJ() {
      var II;
      const {
        t: JI
      } = (0, ZI.D)(), iI = (0, uI.useNavigatePreserveSearch)(), {
        packId: mI
      } = (0, rI.A)(), {
        userContext: EI,
        isUserContextUpdating: gI
      } = (0, HI.b)(), [eI, DI] = (0, pI.useState)(null), [LI, hI] = (0, pI.useState)(null), [KI, yI] = (0, pI.useState)(0), cI = (0, pI.useRef)(0);

      function nI() {
        var II;
        null !== (II = (0, uI.getPreviousLocation)()) && void 0 !== II && II.startsWith(FI.Y) ? iI(-1) : iI(FI.Y)
      }(0, XI.b)(nI), (0, fI.e)(), (0, pI.useEffect)((() => {
        if (gI || void 0 === mI) return;
        const II = ++cI.current;
        hI(null), qI.e.getShaderPack(EI, mI).then((JI => {
          cI.current === II && DI(JI)
        })).catch((JI => {
          cI.current === II && (console.error("Failed to get the shader pack", JI), DI(null), hI({
            error: JI
          }))
        }))
      }), [mI, EI, gI, KI]);
      const CI = () => {
          yI((II => II + 1))
        },
        AI = (null === eI || void 0 === eI ? void 0 : eI.packId) === mI ? eI : null,
        bI = (0, fI.n)(),
        WI = zI(null !== (II = null === AI || void 0 === AI ? void 0 : AI.live) && void 0 !== II ? II : null),
        GI = null !== AI && void 0 !== AI && AI.live ? (0, NI.jsx)(JJ, {
          item: AI.live,
          favourites: bI,
          packUse: WI
        }) : null;
      return (0, NI.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== AI && (0, NI.jsx)(PI.d, {
          meta: (0, wI.M)(AI.name)
        }), (0, NI.jsx)(kI.d, {
          onClick: nI,
          children: JI("shaderPackListing:backToPacks")
        }), null === AI && null === LI && (0, NI.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, NI.jsx)(MI.d, {})
        }), null !== LI && (0, NI.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, FI.B)(LI.error, JI, "shaderPackListing:loadPackFailed"), (0, NI.jsx)(xI.g, {
            onClick: CI,
            children: JI("general:tryAgain")
          })]
        }), null !== AI && null === LI && (0, NI.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, NI.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, NI.jsx)("h1", {
              className: "FullyFancyText",
              children: AI.name
            }), GI]
          }), AI.live && (0, NI.jsx)(TI, {
            item: AI.live
          }), AI.live && (0, NI.jsx)(iJ, {
            item: AI.live,
            ownerPreview: AI.ownerPreview,
            bloxdhubSlug: AI.bloxdhubSlug,
            actions: GI
          }), AI.owner && (0, NI.jsx)(VI, {
            details: AI,
            owner: AI.owner,
            onChanged: CI
          })]
        })]
      })
    }

    function JJ(II) {
      let {
        item: JI,
        favourites: iI,
        packUse: pI
      } = II;
      const rI = iI.isFavourite(JI.packId);
      return (0, NI.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [hI.featureFlags.settings.canUseShaderPacks && (0, NI.jsx)(BI, {
          packUse: pI
        }), (0, NI.jsx)(xI.B, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            iI.toggle(JI.packId)
          },
          isLiked: !0 === rI,
          isLoading: null === rI
        })]
      })
    }

    function iJ(II) {
      let {
        item: JI,
        ownerPreview: iI,
        bloxdhubSlug: pI,
        actions: rI
      } = II;
      const {
        t: gI
      } = (0, ZI.D)(), wI = (0, LI.n)(), MI = null === pI ? null : (0, mI.e)(pI);
      return (0, NI.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [JI.description && (0, NI.jsx)("p", {
          className: "ShaderPackDescription",
          children: JI.description
        }), (0, NI.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== iI || null !== MI) && (0, NI.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== iI ? (0, NI.jsxs)(NI.Fragment, {
              children: [(0, NI.jsx)(DI.e, {
                playerSocialPreview: iI,
                showLocation: !1,
                linkToProfile: !0
              }), null !== MI && (0, NI.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: MI,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, NI.jsx)("img", {
                  src: KI,
                  alt: mI.c
                })
              })]
            }) : (0, NI.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: MI,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [mI.c, (0, NI.jsx)("img", {
                src: KI,
                alt: ""
              })]
            })
          }), FI.C.filter((II => JI.features.includes(II))).map((II => (0, NI.jsx)(uI.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, FI.O)(II),
            children: gI(FI.S[II])
          }, II)))]
        }), rI, (0, NI.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, NI.jsxs)("div", {
            children: [(0, NI.jsx)("dt", {
              children: gI("shaderPackListing:downloads")
            }), (0, NI.jsx)("dd", {
              children: (0, EI.A)(JI.downloads)
            })]
          }), (0, NI.jsx)(pJ, {
            label: gI("shaderPackListing:updated"),
            time: JI.listedUpdatedAt,
            now: wI
          }), (0, NI.jsx)(pJ, {
            label: gI("shaderPackListing:created"),
            time: JI.publishedAt,
            now: wI
          }), null !== JI.gpuCost && (0, NI.jsxs)("div", {
            children: [(0, NI.jsx)("dt", {
              children: gI("shaderPackListing:lag")
            }), (0, NI.jsx)("dd", {
              children: gI("shaderPackListing:lagPercent", {
                percent: String((0, FI.U)(JI.gpuCost))
              })
            })]
          }), (0, NI.jsxs)("div", {
            children: [(0, NI.jsx)("dt", {
              children: gI("shaderPackListing:size")
            }), (0, NI.jsx)("dd", {
              children: gI("shaderPackListing:sizeValue", {
                kilobytes: String((0, FI.T)(JI.sourceBytes))
              })
            })]
          }), (0, NI.jsxs)("div", {
            children: [(0, NI.jsx)("dt", {
              children: gI("shaderPackListing:files")
            }), (0, NI.jsx)("dd", {
              children: JI.fileCount
            })]
          })]
        })]
      })
    }

    function pJ(II) {
      let {
        label: JI,
        time: iI,
        now: pI
      } = II;
      const {
        t: rI,
        selectedLanguage: mI
      } = (0, ZI.D)(), EI = new Date(iI);
      let wI = EI.toLocaleDateString();
      if (pI - iI <= 30 * gI.i) {
        const II = (0, ZI.m)(mI.code, "shaderPackListing:timeAgo");
        wI = rI("shaderPackListing:timeAgo", {
          time: (0, gI.hb)(II, iI, pI)
        })
      }
      return (0, NI.jsx)(eI.g, {
        tooltipInner: EI.toLocaleString(),
        children: (0, NI.jsxs)("div", {
          children: [(0, NI.jsx)("dt", {
            children: JI
          }), (0, NI.jsx)("dd", {
            children: wI
          })]
        })
      })
    }
  },
  9819: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1566),
      EI = iI(1453);

    function gI(II) {
      let {
        item: JI,
        className: iI
      } = II;
      const {
        t: pI
      } = (0, mI.D)();
      return null === JI.renderId || JI.previewsOutdated ? (0, EI.jsx)("div", {
        className: rI()("ShaderPackPreviewsNotice", iI),
        children: (0, EI.jsx)("span", {
          children: pI(null === JI.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9830: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(7943),
      EI = iI(1566),
      gI = iI(7938),
      wI = iI(1453);

    function MI(II) {
      let {
        selected: JI,
        onSelect: iI,
        imageUrl: pI
      } = II;
      const {
        t: MI
      } = (0, EI.D)();
      return (0, wI.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: mI.G.map((II => {
          const mI = pI(II);
          return (0, wI.jsxs)("button", {
            type: "button",
            "aria-pressed": II === JI,
            className: rI()("ShaderPackViewOption", {
              Selected: II === JI
            }),
            onClick: () => {
              iI(II)
            },
            children: [null !== mI && (0, wI.jsx)("img", {
              src: mI,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, wI.jsx)("span", {
              className: "SmallTextBold",
              children: MI(gI.ib[II])
            })]
          }, II)
        }))
      })
    }
  },
  9951: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      e: () => xI
    });
    var pI = iI(66);
    const rI = "data-tab-swipe-ignore",
      mI = {
        [rI]: ""
      },
      EI = 60,
      gI = 2.5,
      wI = 700,
      MI = 24,
      uI = `input, textarea, select, [contenteditable], [${rI}]`;

    function xI(II, JI, iI) {
      const rI = (0, pI.useRef)(iI);
      rI.current = iI, (0, pI.useEffect)((() => {
        const iI = II.current;
        if (!JI || null === iI) return;
        let pI = null;
        const mI = II => {
            pI = null;
            const JI = II.touches[0];
            1 !== II.touches.length || !(II.target instanceof Element) || JI.clientX < MI || JI.clientX > window.innerWidth - MI || null !== II.target.closest(uI) || (pI = {
              x: JI.clientX,
              y: JI.clientY,
              time: II.timeStamp,
              target: II.target
            })
          },
          xI = II => {
            const JI = pI;
            if (pI = null, null === JI || II.touches.length > 0 || II.timeStamp - JI.time > wI) return;
            const mI = II.changedTouches[0],
              MI = mI.clientX - JI.x,
              uI = mI.clientY - JI.y;
            Math.abs(MI) >= EI && Math.abs(MI) >= gI * Math.abs(uI) && ! function(II, JI) {
              for (let iI = II; null !== iI && iI !== JI; iI = iI.parentElement)
                if (iI.scrollWidth > iI.clientWidth + 1) {
                  const II = getComputedStyle(iI).overflowX;
                  if ("auto" === II || "scroll" === II) return !0
                } return !1
            }(JI.target, iI) && rI.current(MI < 0 ? 1 : -1)
          },
          kI = () => {
            pI = null
          };
        return iI.addEventListener("touchstart", mI, {
          passive: !0
        }), iI.addEventListener("touchend", xI, {
          passive: !0
        }), iI.addEventListener("touchcancel", kI, {
          passive: !0
        }), () => {
          iI.removeEventListener("touchstart", mI), iI.removeEventListener("touchend", xI), iI.removeEventListener("touchcancel", kI)
        }
      }), [II, JI])
    }
  },
  9924: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => EI
    });
    var pI = iI(66);
    const rI = new WeakMap,
      mI = II => {
        var JI;
        const iI = II.closest("[data-pad-slider]");
        return iI && null !== (JI = rI.get(iI)) && void 0 !== JI ? JI : null
      },
      EI = (II, JI) => {
        const iI = (0, pI.useRef)(JI);
        iI.current = JI, (0, pI.useEffect)((() => {
          if (II.current) return ((II, JI) => (rI.set(II, JI), () => {
            rI.get(II) === JI && rI.delete(II)
          }))(II.current, {
            adjust: II => {
              iI.current.adjust(II)
            },
            setFraction: II => {
              iI.current.setFraction(II)
            },
            endDrag: () => {
              iI.current.endDrag()
            }
          })
        }), [II])
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);