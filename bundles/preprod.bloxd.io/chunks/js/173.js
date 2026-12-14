export const id = 173;
export const ids = [173];
export const modules = {
  9088: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => BT,
      d: () => MT,
      g: () => FT,
      j: () => DT
    });
    var dT = NT(78),
      yT = NT(9095),
      rT = NT(6327),
      xT = NT(1734),
      YT = NT(4767),
      GT = NT(1318),
      oT = NT.n(GT),
      VT = NT(1720),
      hT = NT(2230),
      mT = NT(9081),
      WT = NT(1513);

    function BT(TT) {
      let {
        label: wT,
        onClick: NT,
        checked: dT,
        circleInfoText: yT,
        className: YT,
        disabled: GT,
        note: VT
      } = TT;
      return (0, WT.jsxs)("div", {
        "aria-disabled": GT || void 0,
        "data-pad-focusable": !0,
        className: oT()("SettingBox CheckboxContainer", {
          [YT]: YT,
          SettingBoxDisabled: GT
        }),
        onClick: () => {
          GT || NT(!dT)
        },
        children: [(0, WT.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, WT.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, WT.jsx)(rT.e, {
              className: "SettingsCheckbox",
              checked: dT,
              disabled: GT,
              onChange: () => {}
            })
          }), (0, WT.jsxs)("div", {
            className: "CheckboxText",
            children: [wT, yT && (0, WT.jsx)("span", {
              onClick: TT => TT.stopPropagation(),
              children: (0, WT.jsx)(xT.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: yT
              })
            })]
          })]
        }), VT && (0, WT.jsx)("div", {
          className: "SettingNote",
          children: VT
        })]
      })
    }

    function FT(TT) {
      let {
        name: wT,
        onChange: NT,
        min: yT,
        max: rT,
        step: YT,
        initValue: GT,
        circleInfoText: VT,
        format: hT,
        formatLabel: mT = hT,
        className: BT,
        padStep: FT,
        disabled: RT = !1,
        selectableMax: ST,
        cappedNote: DT,
        cappedNoteOnPush: MT = !1,
        note: uT,
        onChangeComplete: fT,
        labelAction: kT
      } = TT;
      const [XT, UT] = (0, dT.useState)(GT), lT = (0, dT.useRef)(GT), [bT, gT] = (0, dT.useState)(!1);
      (0, dT.useEffect)((() => {
        GT !== lT.current && gT(!1), lT.current = GT, UT(GT)
      }), [GT]), (0, dT.useEffect)((() => {
        gT(!1)
      }), [ST]);
      const eT = void 0 !== ST && ST < rT,
        LT = eT ? {
          "--slider-selectable": (ST - yT) / (rT - yT)
        } : void 0,
        ET = eT && DT && (!MT || bT) ? DT : uT,
        iT = (0, WT.jsxs)("div", {
          className: "SliderText",
          children: [`${wT}: ${mT?mT(XT):XT}`, VT && (0, WT.jsx)(xT.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: VT
          })]
        });
      return (0, WT.jsxs)("div", {
        className: oT()("SettingBox SettingsSliderDiv", {
          [BT]: BT,
          SettingBoxDisabled: RT,
          SliderCapped: eT
        }),
        style: LT,
        children: [void 0 === kT && iT, void 0 !== kT && (0, WT.jsxs)("div", {
          className: "SliderHeader",
          children: [iT, kT]
        }), (0, WT.jsx)("div", {
          className: "SliderDiv",
          children: (0, WT.jsx)(AT, {
            value: XT,
            min: yT,
            max: rT,
            step: YT,
            onChange: TT => {
              if (eT && TT > ST && gT(!0), eT && TT >= ST && XT === ST) return;
              const wT = eT ? Math.min(TT, ST) : TT;
              eT && wT < ST && gT(!1), lT.current = wT, UT(wT), NT(wT)
            },
            onChangeComplete: fT && (() => {
              fT(lT.current)
            }),
            format: hT,
            padStep: FT,
            disabled: RT
          })
        }), ET && (0, WT.jsx)("div", {
          className: "SettingNote",
          children: ET
        })]
      })
    }
    const RT = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function ST(TT) {
      var wT;
      return (null !== (wT = String(TT).split(".")[1]) && void 0 !== wT ? wT : "").length
    }

    function AT(TT) {
      let {
        value: wT,
        min: NT,
        max: rT,
        step: xT,
        onChange: YT,
        orientation: GT,
        reverse: oT,
        setIsChanging: VT,
        tooltip: hT,
        labels: BT,
        handleLabel: FT,
        format: AT,
        onChangeStart: DT,
        onChangeComplete: MT,
        padStep: uT,
        disabled: fT = !1
      } = TT;
      const kT = (0, dT.useRef)(null),
        XT = (0, dT.useRef)(null);
      (0, dT.useLayoutEffect)((() => {
        var TT, wT, NT;
        const dT = null !== (TT = null === (wT = kT.current) || void 0 === wT ? void 0 : wT.querySelector(".rangeslider")) && void 0 !== TT ? TT : null;
        null === dT || void 0 === dT || dT.setAttribute("data-pad-slider", ""), null === dT || void 0 === dT || dT.setAttribute("data-pad-focusable", ""), null === dT || void 0 === dT || null === (NT = dT.querySelector(".rangeslider__handle")) || void 0 === NT || NT.setAttribute("data-pad-slider-handle", ""), XT.current = dT
      }), []), (0, dT.useLayoutEffect)((() => {
        var TT, wT;
        fT ? null === (TT = XT.current) || void 0 === TT || TT.setAttribute("aria-disabled", "true") : null === (wT = XT.current) || void 0 === wT || wT.removeAttribute("aria-disabled")
      }), [fT]);
      const UT = Math.max(ST(xT), ST(NT)),
        lT = TT => {
          if (TT >= rT) return rT;
          if (TT <= NT) return NT;
          const wT = Number((Math.round((TT - NT) / xT) * xT + NT).toFixed(UT));
          return Math.min(rT, Math.max(NT, wT))
        },
        bT = (0, dT.useRef)(MT);
      bT.current = MT, (0, dT.useEffect)((() => {
        const TT = kT.current;
        if (!TT) return;
        const wT = TT => {
          var wT;
          RT.has(TT.key) && (null === (wT = bT.current) || void 0 === wT || wT.call(bT))
        };
        return TT.addEventListener("keyup", wT), () => {
          TT.removeEventListener("keyup", wT)
        }
      }), []);
      const gT = (0, dT.useRef)(null),
        eT = (0, dT.useRef)((() => {}));
      eT.current = () => {
        null === VT || void 0 === VT || VT(!1), null === MT || void 0 === MT || MT()
      }, (0, dT.useLayoutEffect)((() => {
        const TT = gT.current,
          wT = kT.current;
        let NT = !1;
        const dT = () => {
            TT.state.active && TT.handleEnd()
          },
          yT = TT => {
            NT = Array.from(TT.touches).some((TT => TT.target instanceof Node && wT.contains(TT.target))), "touchcancel" !== TT.type || NT || dT()
          },
          rT = () => {
            NT || document.hasFocus() || dT()
          },
          xT = TT => {
            NT || TT.buttons !== 1 << [0, 2, 1][TT.button] || dT()
          };
        return wT.addEventListener("touchstart", yT, !0), wT.addEventListener("touchend", yT, !0), wT.addEventListener("touchcancel", yT, !0), window.addEventListener("blur", rT), document.addEventListener("mousedown", xT, !0), () => {
          wT.removeEventListener("touchstart", yT, !0), wT.removeEventListener("touchend", yT, !0), wT.removeEventListener("touchcancel", yT, !0), window.removeEventListener("blur", rT), document.removeEventListener("mousedown", xT, !0), document.removeEventListener("mousemove", TT.handleDrag), document.removeEventListener("mouseup", TT.handleEnd), TT.state.active && eT.current()
        }
      }), []);
      const LT = (0, dT.useRef)(!1);
      return (0, mT.g)(XT, {
        adjust: TT => {
          if (fT) return;
          const dT = null !== uT && void 0 !== uT ? uT : Math.max(xT, Math.round((rT - NT) / 20 / xT) * xT),
            yT = lT(wT + TT * dT * (oT ? -1 : 1));
          yT !== wT && (null === DT || void 0 === DT || DT(), YT(yT), null === MT || void 0 === MT || MT())
        },
        setFraction: TT => {
          if (fT) return;
          const dT = lT(NT + (oT ? 1 - TT : TT) * (rT - NT));
          dT !== wT && (LT.current || (LT.current = !0, null === DT || void 0 === DT || DT()), YT(dT))
        },
        endDrag: () => {
          LT.current && (LT.current = !1, null === MT || void 0 === MT || MT())
        }
      }), (0, WT.jsx)("div", {
        ref: kT,
        style: {
          display: "contents"
        },
        children: (0, WT.jsx)(yT.d, {
          ref: gT,
          value: wT,
          min: NT,
          max: rT,
          step: xT,
          onChange: (TT, wT) => {
            if ("keydown" !== wT.type) {
              if ("mousemove" === wT.type && 0 === wT.buttons) return void gT.current.handleEnd();
              if (gT.current.state.limit <= 0) return
            }
            YT(lT(TT))
          },
          orientation: GT,
          reverse: oT,
          tooltip: hT,
          labels: BT,
          handleLabel: FT,
          format: AT,
          onChangeStart: () => {
            null === DT || void 0 === DT || DT(), null === VT || void 0 === VT || VT(!0)
          },
          onChangeComplete: () => {
            eT.current()
          }
        })
      })
    }
    async function DT() {
      const TT = VT.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await TT.getResult() && (0, hT.reloadBloxd)()
    }

    function MT(TT) {
      let {
        label: wT,
        options: NT,
        value: dT,
        onChange: yT,
        circleInfoText: rT
      } = TT;
      return (0, WT.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, WT.jsxs)("div", {
          className: "SliderText",
          children: [wT, rT && (0, WT.jsx)(xT.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: rT
          })]
        }), (0, WT.jsx)(YT.e, {
          ariaLabel: wT,
          options: NT,
          value: dT,
          onChange: yT
        })]
      })
    }
  },
  9075: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => HT
    });
    var dT = NT(78),
      yT = NT(1901),
      rT = NT(8980),
      xT = NT(414),
      YT = NT(433),
      GT = NT(1926),
      oT = NT(1842),
      VT = NT(1891),
      hT = NT(1828),
      mT = NT(1734),
      WT = NT(2003),
      BT = NT(4643),
      FT = NT(5211),
      RT = NT(6524),
      ST = NT(1337),
      AT = NT(1876),
      DT = NT(120),
      MT = NT(1414);
    const uT = NT.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var fT = NT(1318),
      kT = NT.n(fT),
      XT = NT(1763),
      UT = NT(1720),
      lT = NT(8975),
      bT = NT(1513);
    const gT = (0, dT.lazy)((() => Promise.all([NT.e(142), NT.e(104), NT.e(174), NT.e(175), NT.e(151), NT.e(697)]).then((() => NT(9013))).then((TT => ({
      default: TT.ShaderPackPublishForm
    })))));

    function eT(TT) {
      let {
        details: wT,
        owner: NT,
        onChanged: yT
      } = TT;
      const {
        t: xT
      } = (0, MT.G)(), YT = (0, VT.useNavigatePreserveSearch)(), {
        userContext: GT
      } = (0, ST.b)(), [mT, WT] = (0, dT.useState)(!1), [BT, FT] = (0, dT.useState)(null), [RT, DT] = (0, dT.useState)(!1), {
        packId: uT,
        name: fT,
        description: eT,
        live: LT
      } = wT;
      async function ET(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT;
        WT(!0), FT(null);
        try {
          await TT(), wT()
        } catch (NT) {
          console.error("Failed to change a shader pack", NT), FT((0, lT.u)(NT, xT, "shaderPackListing:ownerActionFailed"))
        } finally {
          WT(!1)
        }
      }
      const iT = (0, lT.r)(GT);
      return (0, bT.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, bT.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: xT("general:manage")
        }), (0, lT.V)(NT, !(null === LT || void 0 === LT || !LT.renderId), Date.now(), xT).map((TT => (0, bT.jsxs)("div", {
          className: kT()("ShaderPackOwnerNotice", {
            Warning: "warning" === TT.tone
          }),
          children: [(0, bT.jsx)(XT.d, {
            name: "warning" === TT.tone ? "triangle-exclamation" : "circle-info"
          }), (0, bT.jsxs)("div", {
            children: [TT.text, TT.detail && (0, bT.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: TT.detail
            })]
          })]
        }, TT.text))), wT.ban && (0, bT.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, bT.jsx)(XT.d, {
            name: "ban"
          }), (0, bT.jsxs)("div", {
            children: ["Banned by ", wT.ban.byName, " on ", new Date(wT.ban.at).toLocaleString()]
          })]
        }), BT && (0, bT.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: BT
        }), (0, bT.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, bT.jsxs)(hT.W, {
            disabled: mT,
            onClick: () => {
              !async function() {
                const TT = await UT.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: fT,
                  maxLength: rT.C,
                  submitText: "general:save",
                  validate: TT => TT.trim().length < rT.D ? xT("shaderPackListing:nameTooShort", {
                    min: String(rT.D)
                  }) : null
                }).getResult();
                "notificationTornDown" !== TT && "submit" === (null === TT || void 0 === TT ? void 0 : TT.type) && TT.value.trim() !== fT && await ET((() => AT.e.updateShaderPack(GT, {
                  packId: uT,
                  name: TT.value.trim()
                })))
              }()
            },
            children: [(0, bT.jsx)(XT.d, {
              name: "pen"
            }), " ", xT("shaderPackListing:rename")]
          }), (0, bT.jsxs)(hT.W, {
            disabled: mT,
            onClick: () => {
              !async function() {
                const TT = await UT.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: eT,
                  maxLength: rT.u,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== TT && "submit" === (null === TT || void 0 === TT ? void 0 : TT.type) && TT.value.trim() !== eT && await ET((() => AT.e.updateShaderPack(GT, {
                  packId: uT,
                  description: TT.value.trim()
                })))
              }()
            },
            children: [(0, bT.jsx)(XT.d, {
              name: "file-lines"
            }), " ", xT("shaderPackListing:editDescription")]
          }), (0, bT.jsxs)(hT.W, {
            disabled: mT || NT.isBanned && !NT.listed,
            onClick: () => {
              ET((() => AT.e.updateShaderPack(GT, {
                packId: uT,
                listed: !NT.listed
              })))
            },
            children: [(0, bT.jsx)(XT.d, {
              name: NT.listed ? "eye-slash" : "eye"
            }), " ", xT(NT.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !NT.isBanned && (0, bT.jsxs)(hT.f, {
            disabled: mT,
            onClick: () => {
              DT(!RT)
            },
            children: [(0, bT.jsx)(XT.d, {
              name: "upload"
            }), " ", xT("shaderPackListing:uploadVersion")]
          }), (0, bT.jsxs)(hT.R, {
            disabled: mT || NT.isBanned,
            onClick: () => {
              !async function() {
                !0 === await UT.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await ET((() => AT.e.deleteShaderPack(GT, uT)), (() => {
                  YT(`${lT.R}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, bT.jsx)(XT.d, {
              name: "trash-can"
            }), " ", xT("general:delete")]
          }), iT && (0, bT.jsxs)(hT.R, {
            disabled: mT,
            onClick: () => {
              ET((() => AT.e.setShaderPackBanned(GT, uT, !NT.isBanned)))
            },
            children: [(0, bT.jsx)(XT.d, {
              name: NT.isBanned ? "circle-check" : "ban"
            }), " ", NT.isBanned ? "Unban" : "Ban"]
          })]
        }), RT && (0, bT.jsx)(dT.Suspense, {
          fallback: (0, bT.jsx)(oT.b, {}),
          children: (0, bT.jsx)(gT, {
            existing: {
              packId: uT,
              name: fT,
              description: eT
            },
            onPublished: () => {
              DT(!1), yT()
            }
          })
        })]
      })
    }
    var LT = NT(93),
      ET = NT(2443),
      iT = NT(1520),
      cT = NT(9081),
      KT = NT(1424),
      jT = NT(8988),
      PT = NT(8983),
      qT = NT(9005),
      zT = NT(1501);

    function sT(TT) {
      let {
        item: wT
      } = TT;
      const {
        t: NT
      } = (0, MT.G)(), [yT] = (0, jT.h)(), [xT, YT] = (0, dT.useState)(yT), [GT, oT] = (0, dT.useState)(!1), [VT, hT] = (0, dT.useState)(!1), {
        s3Url: mT
      } = KT.clientSideServerUrls, {
        width: WT,
        height: BT
      } = rT.w.large, FT = (0, rT.A)(mT, wT, xT, "large"), {
        renderVersion: RT
      } = wT;
      return (0, bT.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, bT.jsx)(qT.c, {
          selected: xT,
          onSelect: TT => {
            YT(TT), oT(!1)
          },
          imageUrl: TT => (0, rT.A)(mT, wT, TT, "thumb")
        }), (0, bT.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!GT && (0, bT.jsxs)(zT.d, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === RT ? void 0 : NT("shaderPackListing:fullSize"),
            disabled: null === RT,
            onClick: () => {
              hT(!0)
            },
            children: [(0, bT.jsx)("img", {
              src: FT,
              width: WT,
              height: BT,
              alt: NT(lT.fb[xT]),
              draggable: !1
            }), (0, bT.jsx)(PT.e, {
              item: wT
            })]
          }), !GT && null !== RT && (0, bT.jsxs)(vT, {
            side: "Right",
            onClick: () => {
              oT(!0)
            },
            children: [(0, bT.jsx)(XT.d, {
              name: "arrows-left-right"
            }), " ", NT("shaderPackListing:compare")]
          }), GT && null !== RT && (0, bT.jsx)(nT, {
            item: wT,
            packUrl: FT,
            baselineUrl: (0, rT.q)(mT, RT, xT, "large")
          }), GT && (0, bT.jsx)(vT, {
            side: "Left",
            onClick: () => {
              oT(!1)
            },
            children: NT("shaderPackListing:withPack")
          }), GT && (0, bT.jsx)(vT, {
            side: "Right",
            onClick: () => {
              oT(!1)
            },
            children: NT("shaderPackListing:withoutPack")
          })]
        }), VT && (0, bT.jsx)(aT, {
          fullUrl: (0, rT.A)(mT, wT, xT, "full"),
          largeUrl: FT,
          alt: NT(lT.fb[xT]),
          onClose: () => {
            hT(!1)
          }
        })]
      })
    }

    function aT(TT) {
      let {
        fullUrl: wT,
        largeUrl: NT,
        alt: yT,
        onClose: rT
      } = TT;
      const xT = (0, dT.useRef)(null);
      return (0, iT.m)("popup", xT, rT), (0, dT.useEffect)((() => {
        function TT(TT) {
          "Escape" === TT.key && (TT.stopPropagation(), rT())
        }
        return window.addEventListener("keydown", TT, !0), () => {
          window.removeEventListener("keydown", TT, !0)
        }
      }), [rT]), (0, LT.createPortal)((0, bT.jsxs)("div", {
        ref: xT,
        className: "ShaderPackFullSize",
        onClick: rT,
        children: [(0, bT.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: wT,
          alt: yT,
          draggable: !1,
          style: {
            backgroundImage: `url(${NT})`
          }
        }), (0, bT.jsx)(hT.k, {
          className: "ShaderPackFullSizeClose",
          onClick: rT
        })]
      }), document.body)
    }
    const pT = 5;

    function nT(TT) {
      let {
        item: wT,
        packUrl: NT,
        baselineUrl: yT
      } = TT;
      const {
        t: xT
      } = (0, MT.G)(), [YT, GT] = (0, dT.useState)(50), oT = (0, dT.useRef)(!1), VT = (0, dT.useRef)(null), {
        width: hT,
        height: mT
      } = rT.w.large;

      function WT(TT) {
        GT((wT => (0, ET.g)(wT + TT, 0, 100)))
      }

      function BT(TT) {
        const wT = TT.currentTarget.getBoundingClientRect();
        GT((0, ET.g)((TT.clientX - wT.left) / wT.width * 100, 0, 100))
      }
      return (0, cT.g)(VT, {
        adjust: TT => {
          WT(TT * pT)
        },
        setFraction: TT => {
          GT(100 * TT)
        },
        endDrag: () => {}
      }), (0, bT.jsxs)(zT.d, {
        level: 3,
        surface: "raised",
        ref: VT,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": xT("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(YT),
        style: {
          "--split": `${YT}%`
        },
        onKeyDown: function(TT) {
          const wT = "ArrowLeft" === TT.key ? -pT : "ArrowRight" === TT.key ? pT : 0;
          0 !== wT && (TT.preventDefault(), WT(wT))
        },
        onPointerDown: TT => {
          oT.current = !0, TT.currentTarget.setPointerCapture(TT.pointerId), BT(TT)
        },
        onPointerMove: TT => {
          oT.current && BT(TT)
        },
        onPointerUp: () => {
          oT.current = !1
        },
        onPointerCancel: () => {
          oT.current = !1
        },
        children: [(0, bT.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: yT,
          width: hT,
          height: mT,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${NT})`
          }
        }), (0, bT.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, bT.jsx)("img", {
          className: "ShaderPackComparePack",
          src: NT,
          width: hT,
          height: mT,
          alt: "",
          draggable: !1
        }), (0, bT.jsx)(PT.e, {
          item: wT,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function vT(TT) {
      let {
        side: wT,
        onClick: NT,
        children: dT
      } = TT;
      return (0, bT.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${wT}`,
        onClick: NT,
        children: (0, bT.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: dT
        })
      })
    }
    var JT = NT(9088),
      OT = NT(997),
      CT = NT(1065),
      ZT = NT(5418);
    const IT = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function tT(TT) {
      const {
        userContext: wT
      } = (0, ST.b)(), [yT, rT] = (0, dT.useState)(null), [xT, YT] = (0, dT.useState)(!1), [GT, oT] = (0, dT.useState)(!1), [VT, hT] = (0, dT.useState)(null), mT = null === TT || void 0 === TT ? void 0 : TT.packId, WT = null === TT || void 0 === TT ? void 0 : TT.sourceHash;
      return (0, dT.useEffect)((() => {
        if (YT(!1), hT(null), void 0 === mT) return;
        let TT = !1;
        return Promise.all([(0, DT.hasUsableWebGpuAdapter)(), (0, ZT.g)()]).then((wT => {
          let [NT, dT] = wT;
          var yT;
          TT || (rT(NT), YT((null === dT || void 0 === dT || null === (yT = dT.listing) || void 0 === yT ? void 0 : yT.packId) === mT && dT.listing.sourceHash === WT))
        })).catch((wT => {
          console.error("Failed to check whether this shader pack can be used", wT), TT || rT(!1)
        })), () => {
          TT = !0
        }
      }), [mT, WT]), {
        webGpuUsable: yT,
        inUse: xT,
        busy: GT,
        errorKey: VT,
        use: () => {
          null !== TT && async function(TT) {
            oT(!0), hT(null);
            try {
              const {
                installListedShaderPack: dT
              } = await Promise.all([NT.e(104), NT.e(174), NT.e(175), NT.e(181)]).then((() => NT(41768))), yT = await dT({
                packId: TT.packId,
                sourceHash: TT.sourceHash,
                name: TT.name,
                ownerName: TT.ownerName,
                description: TT.description
              });
              if ("failed" === yT.kind) return void hT(IT[yT.reason]);
              YT(!0), AT.e.recordShaderPackDownload(wT, TT.packId).catch((TT => {
                console.error("Failed to count a shader pack's download", TT)
              })), (0, JT.j)()
            } catch (dT) {
              console.error("Failed to use the shader pack", dT), hT("shaderPack:unexpectedError")
            } finally {
              oT(!1)
            }
          }(TT)
        }
      }
    }

    function QT(TT) {
      let {
        packUse: wT
      } = TT;
      const {
        t: NT
      } = (0, MT.G)(), {
        webGpuUsable: dT,
        inUse: yT,
        busy: rT,
        errorKey: xT,
        use: YT
      } = wT, GT = (0, CT.b)(), oT = yT && !GT;
      return (0, bT.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, bT.jsxs)(hT.m, {
          disabled: !0 !== dT || yT || GT,
          loading: rT,
          onClick: YT,
          children: [(0, bT.jsx)(XT.d, {
            name: oT ? "check" : "download"
          }), " ", NT(oT ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), GT && (0, bT.jsx)("div", {
          className: "ShaderPackUseNote",
          children: NT("shaderPack:pausedOnIos")
        }), !GT && !1 === dT && (0, bT.jsx)("div", {
          className: "ShaderPackUseNote",
          children: NT((0, OT.n)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), xT && (0, bT.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: NT(xT)
        })]
      })
    }

    function HT() {
      var TT;
      const {
        t: wT
      } = (0, MT.G)(), NT = (0, VT.useNavigatePreserveSearch)(), {
        packId: rT
      } = (0, yT.F)(), {
        userContext: xT,
        isUserContextUpdating: YT
      } = (0, ST.b)(), [mT, BT] = (0, dT.useState)(null), [FT, DT] = (0, dT.useState)(null), [uT, fT] = (0, dT.useState)(0), kT = (0, dT.useRef)(0);

      function XT() {
        var TT;
        null !== (TT = (0, VT.getPreviousLocation)()) && void 0 !== TT && TT.startsWith(lT.R) ? NT(-1) : NT(lT.R)
      }(0, RT.e)(XT), (0, jT.c)(), (0, dT.useEffect)((() => {
        if (YT || void 0 === rT) return;
        const TT = ++kT.current;
        DT(null), AT.e.getShaderPack(xT, rT).then((wT => {
          kT.current === TT && BT(wT)
        })).catch((wT => {
          kT.current === TT && (console.error("Failed to get the shader pack", wT), BT(null), DT({
            error: wT
          }))
        }))
      }), [rT, xT, YT, uT]);
      const UT = () => {
          fT((TT => TT + 1))
        },
        gT = (null === mT || void 0 === mT ? void 0 : mT.packId) === rT ? mT : null,
        LT = (0, jT.l)(),
        ET = tT(null !== (TT = null === gT || void 0 === gT ? void 0 : gT.live) && void 0 !== TT ? TT : null),
        iT = null !== gT && void 0 !== gT && gT.live ? (0, bT.jsx)(Tw, {
          item: gT.live,
          favourites: LT,
          packUse: ET
        }) : null;
      return (0, bT.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== gT && (0, bT.jsx)(WT.d, {
          meta: (0, GT.T)(gT.name)
        }), (0, bT.jsx)(hT.e, {
          onClick: XT,
          children: wT("shaderPackListing:backToPacks")
        }), null === gT && null === FT && (0, bT.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, bT.jsx)(oT.b, {})
        }), null !== FT && (0, bT.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, lT.u)(FT.error, wT, "shaderPackListing:loadPackFailed"), (0, bT.jsx)(hT.f, {
            onClick: UT,
            children: wT("general:tryAgain")
          })]
        }), null !== gT && null === FT && (0, bT.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, bT.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, bT.jsx)("h1", {
              className: "FullyFancyText",
              children: gT.name
            }), iT]
          }), gT.live && (0, bT.jsx)(sT, {
            item: gT.live
          }), gT.live && (0, bT.jsx)(ww, {
            item: gT.live,
            ownerPreview: gT.ownerPreview,
            bloxdhubSlug: gT.bloxdhubSlug,
            actions: iT
          }), gT.owner && (0, bT.jsx)(eT, {
            details: gT,
            owner: gT.owner,
            onChanged: UT
          })]
        })]
      })
    }

    function Tw(TT) {
      let {
        item: wT,
        favourites: NT,
        packUse: dT
      } = TT;
      const yT = NT.isFavourite(wT.packId);
      return (0, bT.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [DT.featureFlags.settings.canUseShaderPacks && (0, bT.jsx)(QT, {
          packUse: dT
        }), (0, bT.jsx)(hT.w, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            NT.toggle(wT.packId)
          },
          isLiked: !0 === yT,
          isLoading: null === yT
        })]
      })
    }

    function ww(TT) {
      let {
        item: wT,
        ownerPreview: NT,
        bloxdhubSlug: dT,
        actions: yT
      } = TT;
      const {
        t: YT
      } = (0, MT.G)(), GT = (0, FT.o)(), oT = null === dT ? null : (0, rT.e)(dT);
      return (0, bT.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [wT.description && (0, bT.jsx)("p", {
          className: "ShaderPackDescription",
          children: wT.description
        }), (0, bT.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== NT || null !== oT) && (0, bT.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== NT ? (0, bT.jsxs)(bT.Fragment, {
              children: [(0, bT.jsx)(BT.i, {
                playerSocialPreview: NT,
                showLocation: !1,
                linkToProfile: !0
              }), null !== oT && (0, bT.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: oT,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, bT.jsx)("img", {
                  src: uT,
                  alt: rT.d
                })
              })]
            }) : (0, bT.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: oT,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [rT.d, (0, bT.jsx)("img", {
                src: uT,
                alt: ""
              })]
            })
          }), lT.y.filter((TT => wT.features.includes(TT))).map((TT => (0, bT.jsx)(VT.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, lT.J)(TT),
            children: YT(lT.L[TT])
          }, TT)))]
        }), yT, (0, bT.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, bT.jsxs)("div", {
            children: [(0, bT.jsx)("dt", {
              children: YT("shaderPackListing:downloads")
            }), (0, bT.jsx)("dd", {
              children: (0, xT.G)(wT.downloads)
            })]
          }), (0, bT.jsx)(Nw, {
            label: YT("shaderPackListing:updated"),
            time: wT.listedUpdatedAt,
            now: GT
          }), (0, bT.jsx)(Nw, {
            label: YT("shaderPackListing:created"),
            time: wT.publishedAt,
            now: GT
          }), null !== wT.gpuCost && (0, bT.jsxs)("div", {
            children: [(0, bT.jsx)("dt", {
              children: YT("shaderPackListing:lag")
            }), (0, bT.jsx)("dd", {
              children: YT("shaderPackListing:lagPercent", {
                percent: String((0, lT.O)(wT.gpuCost))
              })
            })]
          }), (0, bT.jsxs)("div", {
            children: [(0, bT.jsx)("dt", {
              children: YT("shaderPackListing:size")
            }), (0, bT.jsx)("dd", {
              children: YT("shaderPackListing:sizeValue", {
                kilobytes: String((0, lT.N)(wT.sourceBytes))
              })
            })]
          }), (0, bT.jsxs)("div", {
            children: [(0, bT.jsx)("dt", {
              children: YT("shaderPackListing:files")
            }), (0, bT.jsx)("dd", {
              children: wT.fileCount
            })]
          })]
        })]
      })
    }

    function Nw(TT) {
      let {
        label: wT,
        time: NT,
        now: dT
      } = TT;
      const {
        t: yT,
        selectedLanguage: rT
      } = (0, MT.G)(), xT = new Date(NT);
      let GT = xT.toLocaleDateString();
      if (dT - NT <= 30 * YT.h) {
        const TT = (0, MT.o)(rT.code, "shaderPackListing:timeAgo");
        GT = yT("shaderPackListing:timeAgo", {
          time: (0, YT.hb)(TT, NT, dT)
        })
      }
      return (0, bT.jsx)(mT.e, {
        tooltipInner: xT.toLocaleString(),
        children: (0, bT.jsxs)("div", {
          children: [(0, bT.jsx)("dt", {
            children: wT
          }), (0, bT.jsx)("dd", {
            children: GT
          })]
        })
      })
    }
  },
  8983: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1414),
      xT = NT(1513);

    function YT(TT) {
      let {
        item: wT,
        className: NT
      } = TT;
      const {
        t: dT
      } = (0, rT.G)();
      return null === wT.renderId || wT.previewsOutdated ? (0, xT.jsx)("div", {
        className: yT()("ShaderPackPreviewsNotice", NT),
        children: (0, xT.jsx)("span", {
          children: dT(null === wT.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9005: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(8980),
      xT = NT(1414),
      YT = NT(8975),
      GT = NT(1513);

    function oT(TT) {
      let {
        selected: wT,
        onSelect: NT,
        imageUrl: dT
      } = TT;
      const {
        t: oT
      } = (0, xT.G)();
      return (0, GT.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: rT.E.map((TT => {
          const rT = dT(TT);
          return (0, GT.jsxs)("button", {
            type: "button",
            "aria-pressed": TT === wT,
            className: yT()("ShaderPackViewOption", {
              Selected: TT === wT
            }),
            onClick: () => {
              NT(TT)
            },
            children: [null !== rT && (0, GT.jsx)("img", {
              src: rT,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, GT.jsx)("span", {
              className: "SmallTextBold",
              children: oT(YT.fb[TT])
            })]
          }, TT)
        }))
      })
    }
  },
  9081: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      g: () => xT
    });
    var dT = NT(78);
    const yT = new WeakMap,
      rT = TT => {
        var wT;
        const NT = TT.closest("[data-pad-slider]");
        return NT && null !== (wT = yT.get(NT)) && void 0 !== wT ? wT : null
      },
      xT = (TT, wT) => {
        const NT = (0, dT.useRef)(wT);
        NT.current = wT, (0, dT.useEffect)((() => {
          if (TT.current) return ((TT, wT) => (yT.set(TT, wT), () => {
            yT.get(TT) === wT && yT.delete(TT)
          }))(TT.current, {
            adjust: TT => {
              NT.current.adjust(TT)
            },
            setFraction: TT => {
              NT.current.setFraction(TT)
            },
            endDrag: () => {
              NT.current.endDrag()
            }
          })
        }), [TT])
      }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);