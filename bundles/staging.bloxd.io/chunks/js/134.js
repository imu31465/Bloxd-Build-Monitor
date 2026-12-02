export const id = 134;
export const ids = [134];
export const modules = {
  6486: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => pU,
      e: () => eU,
      g: () => mU,
      k: () => FU
    });
    var qU = yU(68),
      RU = yU(6488),
      DU = yU(5675),
      VU = yU(1695),
      kU = yU(4802),
      MU = yU(1350),
      ZU = yU.n(MU),
      nU = yU(1687),
      TU = yU(2105),
      hU = yU(6512),
      PU = yU(1548);

    function pU(UU) {
      let {
        label: oU,
        onClick: yU,
        checked: qU,
        circleInfoText: RU,
        className: kU,
        disabled: MU,
        note: nU
      } = UU;
      return (0, PU.jsxs)("div", {
        "aria-disabled": MU || void 0,
        "data-pad-focusable": !0,
        className: ZU()("SettingBox CheckboxContainer", {
          [kU]: kU,
          SettingBoxDisabled: MU
        }),
        onClick: () => {
          MU || yU(!qU)
        },
        children: [(0, PU.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, PU.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, PU.jsx)(DU.c, {
              className: "SettingsCheckbox",
              checked: qU,
              disabled: MU,
              onChange: () => {}
            })
          }), (0, PU.jsxs)("div", {
            className: "CheckboxText",
            children: [oU, RU && (0, PU.jsx)("span", {
              onClick: UU => UU.stopPropagation(),
              children: (0, PU.jsx)(VU.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: RU
              })
            })]
          })]
        }), nU && (0, PU.jsx)("div", {
          className: "SettingNote",
          children: nU
        })]
      })
    }

    function mU(UU) {
      let {
        name: oU,
        onChange: yU,
        min: RU,
        max: DU,
        step: kU,
        initValue: MU,
        circleInfoText: nU,
        format: TU,
        className: hU,
        padStep: pU,
        disabled: mU = !1,
        selectableMax: CU,
        cappedNote: wU,
        note: FU,
        onChangeComplete: eU,
        labelAction: lU
      } = UU;
      const [sU, rU] = (0, qU.useState)(MU), aU = (0, qU.useRef)(MU);
      (0, qU.useEffect)((() => {
        aU.current = MU, rU(MU)
      }), [MU]);
      const OU = void 0 !== CU && CU < DU,
        JU = OU ? {
          "--slider-selectable": (CU - RU) / (DU - RU)
        } : void 0,
        GU = OU && wU ? wU : FU,
        YU = (0, PU.jsxs)("div", {
          className: "SliderText",
          children: [`${oU}: ${TU?TU(sU):sU}`, nU && (0, PU.jsx)(VU.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nU
          })]
        });
      return (0, PU.jsxs)("div", {
        className: ZU()("SettingBox SettingsSliderDiv", {
          [hU]: hU,
          SettingBoxDisabled: mU,
          SliderCapped: OU
        }),
        style: JU,
        children: [void 0 === lU && YU, void 0 !== lU && (0, PU.jsxs)("div", {
          className: "SliderHeader",
          children: [YU, lU]
        }), (0, PU.jsx)("div", {
          className: "SliderDiv",
          children: (0, PU.jsx)(KU, {
            value: sU,
            min: RU,
            max: DU,
            step: kU,
            onChange: UU => {
              if (OU && UU >= CU && sU === CU) return;
              const oU = OU ? Math.min(UU, CU) : UU;
              aU.current = oU, rU(oU), yU(oU)
            },
            onChangeComplete: eU && (() => {
              eU(aU.current)
            }),
            format: TU,
            padStep: pU,
            disabled: mU
          })
        }), GU && (0, PU.jsx)("div", {
          className: "SettingNote",
          children: GU
        })]
      })
    }
    const CU = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function wU(UU) {
      var oU;
      return (null !== (oU = String(UU).split(".")[1]) && void 0 !== oU ? oU : "").length
    }

    function KU(UU) {
      let {
        value: oU,
        min: yU,
        max: DU,
        step: VU,
        onChange: kU,
        orientation: MU,
        reverse: ZU,
        setIsChanging: nU,
        tooltip: TU,
        labels: pU,
        handleLabel: mU,
        format: KU,
        onChangeStart: FU,
        onChangeComplete: eU,
        padStep: lU,
        disabled: sU = !1
      } = UU;
      const rU = (0, qU.useRef)(null),
        aU = (0, qU.useRef)(null);
      (0, qU.useLayoutEffect)((() => {
        var UU, oU, yU;
        const qU = null !== (UU = null === (oU = rU.current) || void 0 === oU ? void 0 : oU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
        null === qU || void 0 === qU || qU.setAttribute("data-pad-slider", ""), null === qU || void 0 === qU || qU.setAttribute("data-pad-focusable", ""), null === qU || void 0 === qU || null === (yU = qU.querySelector(".rangeslider__handle")) || void 0 === yU || yU.setAttribute("data-pad-slider-handle", ""), aU.current = qU
      }), []), (0, qU.useLayoutEffect)((() => {
        var UU, oU;
        sU ? null === (UU = aU.current) || void 0 === UU || UU.setAttribute("aria-disabled", "true") : null === (oU = aU.current) || void 0 === oU || oU.removeAttribute("aria-disabled")
      }), [sU]);
      const OU = Math.max(wU(VU), wU(yU)),
        JU = UU => {
          if (UU >= DU) return DU;
          if (UU <= yU) return yU;
          const oU = Number((Math.round((UU - yU) / VU) * VU + yU).toFixed(OU));
          return Math.min(DU, Math.max(yU, oU))
        },
        GU = (0, qU.useRef)(eU);
      GU.current = eU, (0, qU.useEffect)((() => {
        const UU = rU.current;
        if (!UU) return;
        const oU = UU => {
          var oU;
          CU.has(UU.key) && (null === (oU = GU.current) || void 0 === oU || oU.call(GU))
        };
        return UU.addEventListener("keyup", oU), () => {
          UU.removeEventListener("keyup", oU)
        }
      }), []);
      const YU = (0, qU.useRef)(null),
        QU = (0, qU.useRef)((() => {}));
      QU.current = () => {
        null === nU || void 0 === nU || nU(!1), null === eU || void 0 === eU || eU()
      }, (0, qU.useLayoutEffect)((() => {
        const UU = YU.current,
          oU = rU.current;
        let yU = !1;
        const qU = () => {
            UU.state.active && UU.handleEnd()
          },
          RU = UU => {
            yU = Array.from(UU.touches).some((UU => UU.target instanceof Node && oU.contains(UU.target))), "touchcancel" !== UU.type || yU || qU()
          },
          DU = () => {
            yU || document.hasFocus() || qU()
          },
          VU = UU => {
            yU || UU.buttons !== 1 << [0, 2, 1][UU.button] || qU()
          };
        return oU.addEventListener("touchstart", RU, !0), oU.addEventListener("touchend", RU, !0), oU.addEventListener("touchcancel", RU, !0), window.addEventListener("blur", DU), document.addEventListener("mousedown", VU, !0), () => {
          oU.removeEventListener("touchstart", RU, !0), oU.removeEventListener("touchend", RU, !0), oU.removeEventListener("touchcancel", RU, !0), window.removeEventListener("blur", DU), document.removeEventListener("mousedown", VU, !0), document.removeEventListener("mousemove", UU.handleDrag), document.removeEventListener("mouseup", UU.handleEnd), UU.state.active && QU.current()
        }
      }), []);
      const AU = (0, qU.useRef)(!1);
      return (0, hU.g)(aU, {
        adjust: UU => {
          if (sU) return;
          const qU = null !== lU && void 0 !== lU ? lU : Math.max(VU, Math.round((DU - yU) / 20 / VU) * VU),
            RU = JU(oU + UU * qU * (ZU ? -1 : 1));
          RU !== oU && (null === FU || void 0 === FU || FU(), kU(RU), null === eU || void 0 === eU || eU())
        },
        setFraction: UU => {
          if (sU) return;
          const qU = JU(yU + (ZU ? 1 - UU : UU) * (DU - yU));
          qU !== oU && (AU.current || (AU.current = !0, null === FU || void 0 === FU || FU()), kU(qU))
        },
        endDrag: () => {
          AU.current && (AU.current = !1, null === eU || void 0 === eU || eU())
        }
      }), (0, PU.jsx)("div", {
        ref: rU,
        style: {
          display: "contents"
        },
        children: (0, PU.jsx)(RU.d, {
          ref: YU,
          value: oU,
          min: yU,
          max: DU,
          step: VU,
          onChange: (UU, oU) => {
            if ("keydown" !== oU.type) {
              if ("mousemove" === oU.type && 0 === oU.buttons) return void YU.current.handleEnd();
              if (YU.current.state.limit <= 0) return
            }
            kU(JU(UU))
          },
          orientation: MU,
          reverse: ZU,
          tooltip: TU,
          labels: pU,
          handleLabel: mU,
          format: KU,
          onChangeStart: () => {
            null === FU || void 0 === FU || FU(), null === nU || void 0 === nU || nU(!0)
          },
          onChangeComplete: () => {
            QU.current()
          }
        })
      })
    }
    async function FU() {
      const UU = nU.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await UU.getResult() && (0, TU.reloadBloxd)()
    }

    function eU(UU) {
      let {
        label: oU,
        options: yU,
        value: qU,
        onChange: RU,
        circleInfoText: DU
      } = UU;
      return (0, PU.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, PU.jsxs)("div", {
          className: "SliderText",
          children: [oU, DU && (0, PU.jsx)(VU.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: DU
          })]
        }), (0, PU.jsx)(kU.d, {
          ariaLabel: oU,
          options: yU,
          value: qU,
          onChange: RU
        })]
      })
    }
  },
  8157: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => iU
    });
    var qU = yU(68),
      RU = yU(1877),
      DU = yU(8060),
      VU = yU(1477),
      kU = yU(411),
      MU = yU(1891),
      ZU = yU(1812),
      nU = yU(1870),
      TU = yU(1799),
      hU = yU(1695),
      PU = yU(1968),
      pU = yU(4087),
      mU = yU(4214),
      CU = yU(5922),
      wU = yU(1369),
      KU = yU(1860),
      FU = yU(99),
      eU = yU(1440);
    const lU = yU.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var sU = yU(1350),
      rU = yU.n(sU),
      aU = yU(1721),
      OU = yU(1687),
      JU = yU(8055),
      GU = yU(1548);
    const YU = (0, qU.lazy)((() => Promise.all([yU.e(128), yU.e(97), yU.e(157), yU.e(154), yU.e(135)]).then((() => yU(8089))).then((UU => ({
      default: UU.ShaderPackPublishForm
    })))));

    function QU(UU) {
      let {
        details: oU,
        owner: yU,
        onChanged: RU
      } = UU;
      const {
        t: VU
      } = (0, eU.J)(), kU = (0, nU.useNavigatePreserveSearch)(), {
        userContext: MU
      } = (0, wU.c)(), [hU, PU] = (0, qU.useState)(!1), [pU, mU] = (0, qU.useState)(null), [CU, FU] = (0, qU.useState)(!1), {
        packId: lU,
        name: sU,
        description: QU,
        live: AU
      } = oU;
      async function HU(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RU;
        PU(!0), mU(null);
        try {
          await UU(), oU()
        } catch (yU) {
          console.error("Failed to change a shader pack", yU), mU((0, JU.y)(yU, VU, "shaderPackListing:ownerActionFailed"))
        } finally {
          PU(!1)
        }
      }
      const bU = (0, JU.s)(MU);
      return (0, GU.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, GU.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: VU("general:manage")
        }), (0, JU.S)(yU, !(null === AU || void 0 === AU || !AU.renderId), Date.now(), VU).map((UU => (0, GU.jsxs)("div", {
          className: rU()("ShaderPackOwnerNotice", {
            Warning: "warning" === UU.tone
          }),
          children: [(0, GU.jsx)(aU.c, {
            name: "warning" === UU.tone ? "triangle-exclamation" : "circle-info"
          }), (0, GU.jsxs)("div", {
            children: [UU.text, UU.detail && (0, GU.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: UU.detail
            })]
          })]
        }, UU.text))), oU.ban && (0, GU.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, GU.jsx)(aU.c, {
            name: "ban"
          }), (0, GU.jsxs)("div", {
            children: ["Banned by ", oU.ban.byName, " on ", new Date(oU.ban.at).toLocaleString()]
          })]
        }), pU && (0, GU.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: pU
        }), (0, GU.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, GU.jsxs)(TU.S, {
            disabled: hU,
            onClick: () => {
              !async function() {
                const UU = await OU.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: sU,
                  maxLength: DU.B,
                  submitText: "general:save",
                  validate: UU => UU.trim().length < DU.E ? VU("shaderPackListing:nameTooShort", {
                    min: String(DU.E)
                  }) : null
                }).getResult();
                "notificationTornDown" !== UU && "submit" === (null === UU || void 0 === UU ? void 0 : UU.type) && UU.value.trim() !== sU && await HU((() => KU.b.updateShaderPack(MU, {
                  packId: lU,
                  name: UU.value.trim()
                })))
              }()
            },
            children: [(0, GU.jsx)(aU.c, {
              name: "pen"
            }), " ", VU("shaderPackListing:rename")]
          }), (0, GU.jsxs)(TU.S, {
            disabled: hU,
            onClick: () => {
              !async function() {
                const UU = await OU.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: QU,
                  maxLength: DU.q,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== UU && "submit" === (null === UU || void 0 === UU ? void 0 : UU.type) && UU.value.trim() !== QU && await HU((() => KU.b.updateShaderPack(MU, {
                  packId: lU,
                  description: UU.value.trim()
                })))
              }()
            },
            children: [(0, GU.jsx)(aU.c, {
              name: "file-lines"
            }), " ", VU("shaderPackListing:editDescription")]
          }), (0, GU.jsxs)(TU.S, {
            disabled: hU || yU.isBanned && !yU.listed,
            onClick: () => {
              HU((() => KU.b.updateShaderPack(MU, {
                packId: lU,
                listed: !yU.listed
              })))
            },
            children: [(0, GU.jsx)(aU.c, {
              name: yU.listed ? "eye-slash" : "eye"
            }), " ", VU(yU.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !yU.isBanned && (0, GU.jsxs)(TU.e, {
            disabled: hU,
            onClick: () => {
              FU(!CU)
            },
            children: [(0, GU.jsx)(aU.c, {
              name: "upload"
            }), " ", VU("shaderPackListing:uploadVersion")]
          }), (0, GU.jsxs)(TU.N, {
            disabled: hU || yU.isBanned,
            onClick: () => {
              !async function() {
                !0 === await OU.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await HU((() => KU.b.deleteShaderPack(MU, lU)), (() => {
                  kU(`${JU.Q}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, GU.jsx)(aU.c, {
              name: "trash-can"
            }), " ", VU("general:delete")]
          }), bU && (0, GU.jsxs)(TU.N, {
            disabled: hU,
            onClick: () => {
              HU((() => KU.b.setShaderPackBanned(MU, lU, !yU.isBanned)))
            },
            children: [(0, GU.jsx)(aU.c, {
              name: yU.isBanned ? "circle-check" : "ban"
            }), " ", yU.isBanned ? "Unban" : "Ban"]
          })]
        }), CU && (0, GU.jsx)(qU.Suspense, {
          fallback: (0, GU.jsx)(ZU.b, {}),
          children: (0, GU.jsx)(YU, {
            existing: {
              packId: lU,
              name: sU,
              description: QU
            },
            onPublished: () => {
              FU(!1), RU()
            }
          })
        })]
      })
    }
    var AU = yU(76),
      HU = yU(2298),
      bU = yU(1532),
      xU = yU(6512),
      NU = yU(1449),
      zU = yU(8066),
      vU = yU(8062),
      tU = yU(8077);

    function gU(UU) {
      let {
        item: oU
      } = UU;
      const {
        t: yU
      } = (0, eU.J)(), [RU] = (0, zU.h)(), [VU, kU] = (0, qU.useState)(RU), [MU, ZU] = (0, qU.useState)(!1), [nU, TU] = (0, qU.useState)(!1), {
        s3Url: hU
      } = NU.clientSideServerUrls, {
        width: PU,
        height: pU
      } = DU.u.large, mU = (0, DU.y)(hU, oU, VU, "large"), {
        renderVersion: CU
      } = oU;
      return (0, GU.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, GU.jsx)(tU.c, {
          selected: VU,
          onSelect: UU => {
            kU(UU), ZU(!1)
          },
          imageUrl: UU => (0, DU.y)(hU, oU, UU, "thumb")
        }), (0, GU.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!MU && (0, GU.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === CU ? void 0 : yU("shaderPackListing:fullSize"),
            disabled: null === CU,
            onClick: () => {
              TU(!0)
            },
            children: [(0, GU.jsx)("img", {
              src: mU,
              width: PU,
              height: pU,
              alt: yU(JU.db[VU]),
              draggable: !1
            }), (0, GU.jsx)(vU.e, {
              item: oU
            })]
          }), !MU && null !== CU && (0, GU.jsxs)(jU, {
            side: "Right",
            onClick: () => {
              ZU(!0)
            },
            children: [(0, GU.jsx)(aU.c, {
              name: "arrows-left-right"
            }), " ", yU("shaderPackListing:compare")]
          }), MU && null !== CU && (0, GU.jsx)(BU, {
            item: oU,
            packUrl: mU,
            baselineUrl: (0, DU.o)(hU, CU, VU, "large")
          }), MU && (0, GU.jsx)(jU, {
            side: "Left",
            onClick: () => {
              ZU(!1)
            },
            children: yU("shaderPackListing:withPack")
          }), MU && (0, GU.jsx)(jU, {
            side: "Right",
            onClick: () => {
              ZU(!1)
            },
            children: yU("shaderPackListing:withoutPack")
          })]
        }), nU && (0, GU.jsx)(LU, {
          fullUrl: (0, DU.y)(hU, oU, VU, "full"),
          largeUrl: mU,
          alt: yU(JU.db[VU]),
          onClose: () => {
            TU(!1)
          }
        })]
      })
    }

    function LU(UU) {
      let {
        fullUrl: oU,
        largeUrl: yU,
        alt: RU,
        onClose: DU
      } = UU;
      const VU = (0, qU.useRef)(null);
      return (0, bU.u)("popup", VU, DU), (0, qU.useEffect)((() => {
        function UU(UU) {
          "Escape" === UU.key && (UU.stopPropagation(), DU())
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), [DU]), (0, AU.createPortal)((0, GU.jsxs)("div", {
        ref: VU,
        className: "ShaderPackFullSize",
        onClick: DU,
        children: [(0, GU.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: oU,
          alt: RU,
          draggable: !1,
          style: {
            backgroundImage: `url(${yU})`
          }
        }), (0, GU.jsx)(TU.i, {
          className: "ShaderPackFullSizeClose",
          onClick: DU
        })]
      }), document.body)
    }
    const IU = 5;

    function BU(UU) {
      let {
        item: oU,
        packUrl: yU,
        baselineUrl: RU
      } = UU;
      const {
        t: VU
      } = (0, eU.J)(), [kU, MU] = (0, qU.useState)(50), ZU = (0, qU.useRef)(!1), nU = (0, qU.useRef)(null), {
        width: TU,
        height: hU
      } = DU.u.large;

      function PU(UU) {
        MU((oU => (0, HU.g)(oU + UU, 0, 100)))
      }

      function pU(UU) {
        const oU = UU.currentTarget.getBoundingClientRect();
        MU((0, HU.g)((UU.clientX - oU.left) / oU.width * 100, 0, 100))
      }
      return (0, xU.g)(nU, {
        adjust: UU => {
          PU(UU * IU)
        },
        setFraction: UU => {
          MU(100 * UU)
        },
        endDrag: () => {}
      }), (0, GU.jsxs)("div", {
        ref: nU,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": VU("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(kU),
        style: {
          "--split": `${kU}%`
        },
        onKeyDown: function(UU) {
          const oU = "ArrowLeft" === UU.key ? -IU : "ArrowRight" === UU.key ? IU : 0;
          0 !== oU && (UU.preventDefault(), PU(oU))
        },
        onPointerDown: UU => {
          ZU.current = !0, UU.currentTarget.setPointerCapture(UU.pointerId), pU(UU)
        },
        onPointerMove: UU => {
          ZU.current && pU(UU)
        },
        onPointerUp: () => {
          ZU.current = !1
        },
        onPointerCancel: () => {
          ZU.current = !1
        },
        children: [(0, GU.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: RU,
          width: TU,
          height: hU,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${yU})`
          }
        }), (0, GU.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, GU.jsx)("img", {
          className: "ShaderPackComparePack",
          src: yU,
          width: TU,
          height: hU,
          alt: "",
          draggable: !1
        }), (0, GU.jsx)(vU.e, {
          item: oU,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function jU(UU) {
      let {
        side: oU,
        onClick: yU,
        children: qU
      } = UU;
      return (0, GU.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${oU}`,
        onClick: yU,
        children: (0, GU.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: qU
        })
      })
    }
    var SU = yU(6486),
      dU = yU(376),
      uU = yU(876),
      XU = yU(4477);
    const EU = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function WU(UU) {
      const {
        userContext: oU
      } = (0, wU.c)(), [RU, DU] = (0, qU.useState)(null), [VU, kU] = (0, qU.useState)(!1), [MU, ZU] = (0, qU.useState)(!1), [nU, TU] = (0, qU.useState)(null), hU = null === UU || void 0 === UU ? void 0 : UU.packId, PU = null === UU || void 0 === UU ? void 0 : UU.sourceHash;
      return (0, qU.useEffect)((() => {
        if (kU(!1), TU(null), void 0 === hU) return;
        let UU = !1;
        return Promise.all([(0, FU.hasUsableWebGpuAdapter)(), (0, XU.c)()]).then((oU => {
          let [yU, qU] = oU;
          var RU;
          UU || (DU(yU), kU((null === qU || void 0 === qU || null === (RU = qU.listing) || void 0 === RU ? void 0 : RU.packId) === hU && qU.listing.sourceHash === PU))
        })).catch((oU => {
          console.error("Failed to check whether this shader pack can be used", oU), UU || DU(!1)
        })), () => {
          UU = !0
        }
      }), [hU, PU]), {
        webGpuUsable: RU,
        inUse: VU,
        busy: MU,
        errorKey: nU,
        use: () => {
          null !== UU && async function(UU) {
            ZU(!0), TU(null);
            try {
              const {
                installListedShaderPack: qU
              } = await Promise.all([yU.e(97), yU.e(157), yU.e(161)]).then((() => yU(43874))), RU = await qU({
                packId: UU.packId,
                sourceHash: UU.sourceHash,
                name: UU.name,
                ownerName: UU.ownerName,
                description: UU.description
              });
              if ("failed" === RU.kind) return void TU(EU[RU.reason]);
              kU(!0), KU.b.recordShaderPackDownload(oU, UU.packId).catch((UU => {
                console.error("Failed to count a shader pack's download", UU)
              })), (0, SU.k)()
            } catch (qU) {
              console.error("Failed to use the shader pack", qU), TU("shaderPack:unexpectedError")
            } finally {
              ZU(!1)
            }
          }(UU)
        }
      }
    }

    function cU(UU) {
      let {
        packUse: oU
      } = UU;
      const {
        t: yU
      } = (0, eU.J)(), {
        webGpuUsable: qU,
        inUse: RU,
        busy: DU,
        errorKey: VU,
        use: kU
      } = oU, MU = (0, uU.b)(), ZU = RU && !MU;
      return (0, GU.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, GU.jsxs)(TU.l, {
          disabled: !0 !== qU || RU || MU,
          loading: DU,
          onClick: kU,
          children: [(0, GU.jsx)(aU.c, {
            name: ZU ? "check" : "download"
          }), " ", yU(ZU ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), MU && (0, GU.jsx)("div", {
          className: "ShaderPackUseNote",
          children: yU("shaderPack:pausedOnIos")
        }), !MU && !1 === qU && (0, GU.jsx)("div", {
          className: "ShaderPackUseNote",
          children: yU((0, dU.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), VU && (0, GU.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: yU(VU)
        })]
      })
    }

    function iU() {
      var UU;
      const {
        t: oU
      } = (0, eU.J)(), yU = (0, nU.useNavigatePreserveSearch)(), {
        packId: DU
      } = (0, RU.x)(), {
        userContext: VU,
        isUserContextUpdating: kU
      } = (0, wU.c)(), [hU, pU] = (0, qU.useState)(null), [mU, FU] = (0, qU.useState)(null), [lU, sU] = (0, qU.useState)(0), rU = (0, qU.useRef)(0);

      function aU() {
        var UU;
        null !== (UU = (0, nU.getPreviousLocation)()) && void 0 !== UU && UU.startsWith(JU.Q) ? yU(-1) : yU(JU.Q)
      }(0, CU.d)(aU), (0, zU.e)(), (0, qU.useEffect)((() => {
        if (kU || void 0 === DU) return;
        const UU = ++rU.current;
        FU(null), KU.b.getShaderPack(VU, DU).then((oU => {
          rU.current === UU && pU(oU)
        })).catch((oU => {
          rU.current === UU && (console.error("Failed to get the shader pack", oU), pU(null), FU({
            error: oU
          }))
        }))
      }), [DU, VU, kU, lU]);
      const OU = () => {
          sU((UU => UU + 1))
        },
        YU = (null === hU || void 0 === hU ? void 0 : hU.packId) === DU ? hU : null,
        AU = (0, zU.l)(),
        HU = WU(null !== (UU = null === YU || void 0 === YU ? void 0 : YU.live) && void 0 !== UU ? UU : null),
        bU = null !== YU && void 0 !== YU && YU.live ? (0, GU.jsx)(fU, {
          item: YU.live,
          favourites: AU,
          packUse: HU
        }) : null;
      return (0, GU.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== YU && (0, GU.jsx)(PU.e, {
          meta: (0, MU._)(YU.name)
        }), (0, GU.jsx)(TU.c, {
          onClick: aU,
          children: oU("shaderPackListing:backToPacks")
        }), null === YU && null === mU && (0, GU.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, GU.jsx)(ZU.b, {})
        }), null !== mU && (0, GU.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, JU.y)(mU.error, oU, "shaderPackListing:loadPackFailed"), (0, GU.jsx)(TU.e, {
            onClick: OU,
            children: oU("general:tryAgain")
          })]
        }), null !== YU && null === mU && (0, GU.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, GU.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, GU.jsx)("h1", {
              className: "FullyFancyText",
              children: YU.name
            }), bU]
          }), YU.live && (0, GU.jsx)(gU, {
            item: YU.live
          }), YU.live && (0, GU.jsx)(Uo, {
            item: YU.live,
            ownerPreview: YU.ownerPreview,
            bloxdhubSlug: YU.bloxdhubSlug,
            actions: bU
          }), YU.owner && (0, GU.jsx)(QU, {
            details: YU,
            owner: YU.owner,
            onChanged: OU
          })]
        })]
      })
    }

    function fU(UU) {
      let {
        item: oU,
        favourites: yU,
        packUse: qU
      } = UU;
      const RU = yU.isFavourite(oU.packId);
      return (0, GU.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [FU.featureFlags.settings.canUseShaderPacks && (0, GU.jsx)(cU, {
          packUse: qU
        }), (0, GU.jsx)(TU.v, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            yU.toggle(oU.packId)
          },
          isLiked: !0 === RU,
          isLoading: null === RU
        })]
      })
    }

    function Uo(UU) {
      let {
        item: oU,
        ownerPreview: yU,
        bloxdhubSlug: qU,
        actions: RU
      } = UU;
      const {
        t: kU
      } = (0, eU.J)(), MU = (0, mU.s)(), ZU = null === qU ? null : (0, DU.d)(qU);
      return (0, GU.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [oU.description && (0, GU.jsx)("p", {
          className: "ShaderPackDescription",
          children: oU.description
        }), (0, GU.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== yU || null !== ZU) && (0, GU.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== yU ? (0, GU.jsxs)(GU.Fragment, {
              children: [(0, GU.jsx)(pU.d, {
                playerSocialPreview: yU,
                showLocation: !1,
                linkToProfile: !0
              }), null !== ZU && (0, GU.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: ZU,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, GU.jsx)("img", {
                  src: lU,
                  alt: DU.c
                })
              })]
            }) : (0, GU.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: ZU,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [DU.c, (0, GU.jsx)("img", {
                src: lU,
                alt: ""
              })]
            })
          }), JU.B.filter((UU => oU.features.includes(UU))).map((UU => (0, GU.jsx)(nU.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, JU.H)(UU),
            children: kU(JU.L[UU])
          }, UU)))]
        }), RU, (0, GU.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, GU.jsxs)("div", {
            children: [(0, GU.jsx)("dt", {
              children: kU("shaderPackListing:downloads")
            }), (0, GU.jsx)("dd", {
              children: (0, VU.J)(oU.downloads)
            })]
          }), (0, GU.jsx)(oo, {
            label: kU("shaderPackListing:updated"),
            time: oU.listedUpdatedAt,
            now: MU
          }), (0, GU.jsx)(oo, {
            label: kU("shaderPackListing:created"),
            time: oU.publishedAt,
            now: MU
          }), null !== oU.gpuCost && (0, GU.jsxs)("div", {
            children: [(0, GU.jsx)("dt", {
              children: kU("shaderPackListing:lag")
            }), (0, GU.jsx)("dd", {
              children: kU("shaderPackListing:lagPercent", {
                percent: String((0, JU.P)(oU.gpuCost))
              })
            })]
          }), (0, GU.jsxs)("div", {
            children: [(0, GU.jsx)("dt", {
              children: kU("shaderPackListing:size")
            }), (0, GU.jsx)("dd", {
              children: kU("shaderPackListing:sizeValue", {
                kilobytes: String((0, JU.M)(oU.sourceBytes))
              })
            })]
          }), (0, GU.jsxs)("div", {
            children: [(0, GU.jsx)("dt", {
              children: kU("shaderPackListing:files")
            }), (0, GU.jsx)("dd", {
              children: oU.fileCount
            })]
          })]
        })]
      })
    }

    function oo(UU) {
      let {
        label: oU,
        time: yU,
        now: qU
      } = UU;
      const {
        t: RU,
        selectedLanguage: DU
      } = (0, eU.J)(), VU = new Date(yU);
      let MU = VU.toLocaleDateString();
      if (qU - yU <= 30 * kU.l) {
        const UU = (0, eU.p)(DU.code, "shaderPackListing:timeAgo");
        MU = RU("shaderPackListing:timeAgo", {
          time: (0, kU.wb)(UU, yU, qU)
        })
      }
      return (0, GU.jsx)(hU.h, {
        tooltipInner: VU.toLocaleString(),
        children: (0, GU.jsxs)("div", {
          children: [(0, GU.jsx)("dt", {
            children: oU
          }), (0, GU.jsx)("dd", {
            children: MU
          })]
        })
      })
    }
  },
  8062: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1440),
      VU = yU(1548);

    function kU(UU) {
      let {
        item: oU,
        className: yU
      } = UU;
      const {
        t: qU
      } = (0, DU.J)();
      return null === oU.renderId || oU.previewsOutdated ? (0, VU.jsx)("div", {
        className: RU()("ShaderPackPreviewsNotice", yU),
        children: (0, VU.jsx)("span", {
          children: qU(null === oU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8077: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => ZU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(8060),
      VU = yU(1440),
      kU = yU(8055),
      MU = yU(1548);

    function ZU(UU) {
      let {
        selected: oU,
        onSelect: yU,
        imageUrl: qU
      } = UU;
      const {
        t: ZU
      } = (0, VU.J)();
      return (0, MU.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: DU.F.map((UU => {
          const DU = qU(UU);
          return (0, MU.jsxs)("button", {
            type: "button",
            "aria-pressed": UU === oU,
            className: RU()("ShaderPackViewOption", {
              Selected: UU === oU
            }),
            onClick: () => {
              yU(UU)
            },
            children: [null !== DU && (0, MU.jsx)("img", {
              src: DU,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, MU.jsx)("span", {
              className: "SmallTextBold",
              children: ZU(kU.db[UU])
            })]
          }, UU)
        }))
      })
    }
  },
  6512: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      g: () => VU
    });
    var qU = yU(68);
    const RU = new WeakMap,
      DU = UU => {
        var oU;
        const yU = UU.closest("[data-pad-slider]");
        return yU && null !== (oU = RU.get(yU)) && void 0 !== oU ? oU : null
      },
      VU = (UU, oU) => {
        const yU = (0, qU.useRef)(oU);
        yU.current = oU, (0, qU.useEffect)((() => {
          if (UU.current) return ((UU, oU) => (RU.set(UU, oU), () => {
            RU.get(UU) === oU && RU.delete(UU)
          }))(UU.current, {
            adjust: UU => {
              yU.current.adjust(UU)
            },
            setFraction: UU => {
              yU.current.setFraction(UU)
            },
            endDrag: () => {
              yU.current.endDrag()
            }
          })
        }), [UU])
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);