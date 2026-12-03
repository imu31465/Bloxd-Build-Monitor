export const id = 136;
export const ids = [136];
export const modules = {
  6617: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => xU,
      d: () => vU,
      g: () => LU,
      k: () => CU
    });
    var tU = FU(55),
      aU = FU(6621),
      gU = FU(5834),
      pU = FU(1679),
      nU = FU(4961),
      NU = FU(1331),
      dU = FU.n(NU),
      AU = FU(1667),
      oU = FU(2155),
      WU = FU(6641),
      KU = FU(1548);

    function xU(UU) {
      let {
        label: uU,
        onClick: FU,
        checked: tU,
        circleInfoText: aU,
        className: nU,
        disabled: NU,
        note: AU
      } = UU;
      return (0, KU.jsxs)("div", {
        "aria-disabled": NU || void 0,
        "data-pad-focusable": !0,
        className: dU()("SettingBox CheckboxContainer", {
          [nU]: nU,
          SettingBoxDisabled: NU
        }),
        onClick: () => {
          NU || FU(!tU)
        },
        children: [(0, KU.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, KU.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, KU.jsx)(gU.d, {
              className: "SettingsCheckbox",
              checked: tU,
              disabled: NU,
              onChange: () => {}
            })
          }), (0, KU.jsxs)("div", {
            className: "CheckboxText",
            children: [uU, aU && (0, KU.jsx)("span", {
              onClick: UU => UU.stopPropagation(),
              children: (0, KU.jsx)(pU.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aU
              })
            })]
          })]
        }), AU && (0, KU.jsx)("div", {
          className: "SettingNote",
          children: AU
        })]
      })
    }

    function LU(UU) {
      let {
        name: uU,
        onChange: FU,
        min: aU,
        max: gU,
        step: nU,
        initValue: NU,
        circleInfoText: AU,
        format: oU,
        className: WU,
        padStep: xU,
        disabled: LU = !1,
        selectableMax: eU,
        cappedNote: bU,
        note: CU,
        onChangeComplete: vU,
        labelAction: iU
      } = UU;
      const [sU, GU] = (0, tU.useState)(NU), PU = (0, tU.useRef)(NU);
      (0, tU.useEffect)((() => {
        PU.current = NU, GU(NU)
      }), [NU]);
      const hU = void 0 !== eU && eU < gU,
        EU = hU ? {
          "--slider-selectable": (eU - aU) / (gU - aU)
        } : void 0,
        yU = hU && bU ? bU : CU,
        cU = (0, KU.jsxs)("div", {
          className: "SliderText",
          children: [`${uU}: ${oU?oU(sU):sU}`, AU && (0, KU.jsx)(pU.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: AU
          })]
        });
      return (0, KU.jsxs)("div", {
        className: dU()("SettingBox SettingsSliderDiv", {
          [WU]: WU,
          SettingBoxDisabled: LU,
          SliderCapped: hU
        }),
        style: EU,
        children: [void 0 === iU && cU, void 0 !== iU && (0, KU.jsxs)("div", {
          className: "SliderHeader",
          children: [cU, iU]
        }), (0, KU.jsx)("div", {
          className: "SliderDiv",
          children: (0, KU.jsx)(qU, {
            value: sU,
            min: aU,
            max: gU,
            step: nU,
            onChange: UU => {
              if (hU && UU >= eU && sU === eU) return;
              const uU = hU ? Math.min(UU, eU) : UU;
              PU.current = uU, GU(uU), FU(uU)
            },
            onChangeComplete: vU && (() => {
              vU(PU.current)
            }),
            format: oU,
            padStep: xU,
            disabled: LU
          })
        }), yU && (0, KU.jsx)("div", {
          className: "SettingNote",
          children: yU
        })]
      })
    }
    const eU = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function bU(UU) {
      var uU;
      return (null !== (uU = String(UU).split(".")[1]) && void 0 !== uU ? uU : "").length
    }

    function qU(UU) {
      let {
        value: uU,
        min: FU,
        max: gU,
        step: pU,
        onChange: nU,
        orientation: NU,
        reverse: dU,
        setIsChanging: AU,
        tooltip: oU,
        labels: xU,
        handleLabel: LU,
        format: qU,
        onChangeStart: CU,
        onChangeComplete: vU,
        padStep: iU,
        disabled: sU = !1
      } = UU;
      const GU = (0, tU.useRef)(null),
        PU = (0, tU.useRef)(null);
      (0, tU.useLayoutEffect)((() => {
        var UU, uU, FU;
        const tU = null !== (UU = null === (uU = GU.current) || void 0 === uU ? void 0 : uU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
        null === tU || void 0 === tU || tU.setAttribute("data-pad-slider", ""), null === tU || void 0 === tU || tU.setAttribute("data-pad-focusable", ""), null === tU || void 0 === tU || null === (FU = tU.querySelector(".rangeslider__handle")) || void 0 === FU || FU.setAttribute("data-pad-slider-handle", ""), PU.current = tU
      }), []), (0, tU.useLayoutEffect)((() => {
        var UU, uU;
        sU ? null === (UU = PU.current) || void 0 === UU || UU.setAttribute("aria-disabled", "true") : null === (uU = PU.current) || void 0 === uU || uU.removeAttribute("aria-disabled")
      }), [sU]);
      const hU = Math.max(bU(pU), bU(FU)),
        EU = UU => {
          if (UU >= gU) return gU;
          if (UU <= FU) return FU;
          const uU = Number((Math.round((UU - FU) / pU) * pU + FU).toFixed(hU));
          return Math.min(gU, Math.max(FU, uU))
        },
        yU = (0, tU.useRef)(vU);
      yU.current = vU, (0, tU.useEffect)((() => {
        const UU = GU.current;
        if (!UU) return;
        const uU = UU => {
          var uU;
          eU.has(UU.key) && (null === (uU = yU.current) || void 0 === uU || uU.call(yU))
        };
        return UU.addEventListener("keyup", uU), () => {
          UU.removeEventListener("keyup", uU)
        }
      }), []);
      const cU = (0, tU.useRef)(null),
        zU = (0, tU.useRef)((() => {}));
      zU.current = () => {
        null === AU || void 0 === AU || AU(!1), null === vU || void 0 === vU || vU()
      }, (0, tU.useLayoutEffect)((() => {
        const UU = cU.current,
          uU = GU.current;
        let FU = !1;
        const tU = () => {
            UU.state.active && UU.handleEnd()
          },
          aU = UU => {
            FU = Array.from(UU.touches).some((UU => UU.target instanceof Node && uU.contains(UU.target))), "touchcancel" !== UU.type || FU || tU()
          },
          gU = () => {
            FU || document.hasFocus() || tU()
          },
          pU = UU => {
            FU || UU.buttons !== 1 << [0, 2, 1][UU.button] || tU()
          };
        return uU.addEventListener("touchstart", aU, !0), uU.addEventListener("touchend", aU, !0), uU.addEventListener("touchcancel", aU, !0), window.addEventListener("blur", gU), document.addEventListener("mousedown", pU, !0), () => {
          uU.removeEventListener("touchstart", aU, !0), uU.removeEventListener("touchend", aU, !0), uU.removeEventListener("touchcancel", aU, !0), window.removeEventListener("blur", gU), document.removeEventListener("mousedown", pU, !0), document.removeEventListener("mousemove", UU.handleDrag), document.removeEventListener("mouseup", UU.handleEnd), UU.state.active && zU.current()
        }
      }), []);
      const JU = (0, tU.useRef)(!1);
      return (0, WU.f)(PU, {
        adjust: UU => {
          if (sU) return;
          const tU = null !== iU && void 0 !== iU ? iU : Math.max(pU, Math.round((gU - FU) / 20 / pU) * pU),
            aU = EU(uU + UU * tU * (dU ? -1 : 1));
          aU !== uU && (null === CU || void 0 === CU || CU(), nU(aU), null === vU || void 0 === vU || vU())
        },
        setFraction: UU => {
          if (sU) return;
          const tU = EU(FU + (dU ? 1 - UU : UU) * (gU - FU));
          tU !== uU && (JU.current || (JU.current = !0, null === CU || void 0 === CU || CU()), nU(tU))
        },
        endDrag: () => {
          JU.current && (JU.current = !1, null === vU || void 0 === vU || vU())
        }
      }), (0, KU.jsx)("div", {
        ref: GU,
        style: {
          display: "contents"
        },
        children: (0, KU.jsx)(aU.e, {
          ref: cU,
          value: uU,
          min: FU,
          max: gU,
          step: pU,
          onChange: (UU, uU) => {
            if ("keydown" !== uU.type) {
              if ("mousemove" === uU.type && 0 === uU.buttons) return void cU.current.handleEnd();
              if (cU.current.state.limit <= 0) return
            }
            nU(EU(UU))
          },
          orientation: NU,
          reverse: dU,
          tooltip: oU,
          labels: xU,
          handleLabel: LU,
          format: qU,
          onChangeStart: () => {
            null === CU || void 0 === CU || CU(), null === AU || void 0 === AU || AU(!0)
          },
          onChangeComplete: () => {
            zU.current()
          }
        })
      })
    }
    async function CU() {
      const UU = AU.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await UU.getResult() && (0, oU.reloadBloxd)()
    }

    function vU(UU) {
      let {
        label: uU,
        options: FU,
        value: tU,
        onChange: aU,
        circleInfoText: gU
      } = UU;
      return (0, KU.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, KU.jsxs)("div", {
          className: "SliderText",
          children: [uU, gU && (0, KU.jsx)(pU.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: gU
          })]
        }), (0, KU.jsx)(nU.b, {
          ariaLabel: uU,
          options: FU,
          value: tU,
          onChange: aU
        })]
      })
    }
  },
  8325: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => VU
    });
    var tU = FU(55),
      aU = FU(1872),
      gU = FU(8242),
      pU = FU(1471),
      nU = FU(384),
      NU = FU(1889),
      dU = FU(1811),
      AU = FU(1862),
      oU = FU(1796),
      WU = FU(1679),
      KU = FU(1972),
      xU = FU(4206),
      LU = FU(4333),
      eU = FU(6064),
      bU = FU(1342),
      qU = FU(1849),
      CU = FU(101),
      vU = FU(1424);
    const iU = FU.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var sU = FU(1331),
      GU = FU.n(sU),
      PU = FU(1712),
      hU = FU(1667),
      EU = FU(8237),
      yU = FU(1548);
    const cU = (0, tU.lazy)((() => Promise.all([FU.e(130), FU.e(99), FU.e(158), FU.e(156), FU.e(137)]).then((() => FU(8270))).then((UU => ({
      default: UU.ShaderPackPublishForm
    })))));

    function zU(UU) {
      let {
        details: uU,
        owner: FU,
        onChanged: aU
      } = UU;
      const {
        t: pU
      } = (0, vU.C)(), nU = (0, AU.useNavigatePreserveSearch)(), {
        userContext: NU
      } = (0, bU.b)(), [WU, KU] = (0, tU.useState)(!1), [xU, LU] = (0, tU.useState)(null), [eU, CU] = (0, tU.useState)(!1), {
        packId: iU,
        name: sU,
        description: zU,
        live: JU
      } = uU;
      async function SU(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU;
        KU(!0), LU(null);
        try {
          await UU(), uU()
        } catch (FU) {
          console.error("Failed to change a shader pack", FU), LU((0, EU.D)(FU, pU, "shaderPackListing:ownerActionFailed"))
        } finally {
          KU(!1)
        }
      }
      const ZU = (0, EU.w)(NU);
      return (0, yU.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, yU.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: pU("general:manage")
        }), (0, EU.fb)(FU, !(null === JU || void 0 === JU || !JU.renderId), Date.now(), pU).map((UU => (0, yU.jsxs)("div", {
          className: GU()("ShaderPackOwnerNotice", {
            Warning: "warning" === UU.tone
          }),
          children: [(0, yU.jsx)(PU.c, {
            name: "warning" === UU.tone ? "triangle-exclamation" : "circle-info"
          }), (0, yU.jsxs)("div", {
            children: [UU.text, UU.detail && (0, yU.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: UU.detail
            })]
          })]
        }, UU.text))), uU.ban && (0, yU.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, yU.jsx)(PU.c, {
            name: "ban"
          }), (0, yU.jsxs)("div", {
            children: ["Banned by ", uU.ban.byName, " on ", new Date(uU.ban.at).toLocaleString()]
          })]
        }), xU && (0, yU.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: xU
        }), (0, yU.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, yU.jsxs)(oU.bb, {
            disabled: WU,
            onClick: () => {
              !async function() {
                const UU = await hU.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: sU,
                  maxLength: gU.D,
                  submitText: "general:save",
                  validate: UU => UU.trim().length < gU.E ? pU("shaderPackListing:nameTooShort", {
                    min: String(gU.E)
                  }) : null
                }).getResult();
                "notificationTornDown" !== UU && "submit" === (null === UU || void 0 === UU ? void 0 : UU.type) && UU.value.trim() !== sU && await SU((() => qU.e.updateShaderPack(NU, {
                  packId: iU,
                  name: UU.value.trim()
                })))
              }()
            },
            children: [(0, yU.jsx)(PU.c, {
              name: "pen"
            }), " ", pU("shaderPackListing:rename")]
          }), (0, yU.jsxs)(oU.bb, {
            disabled: WU,
            onClick: () => {
              !async function() {
                const UU = await hU.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: zU,
                  maxLength: gU.v,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== UU && "submit" === (null === UU || void 0 === UU ? void 0 : UU.type) && UU.value.trim() !== zU && await SU((() => qU.e.updateShaderPack(NU, {
                  packId: iU,
                  description: UU.value.trim()
                })))
              }()
            },
            children: [(0, yU.jsx)(PU.c, {
              name: "file-lines"
            }), " ", pU("shaderPackListing:editDescription")]
          }), (0, yU.jsxs)(oU.bb, {
            disabled: WU || FU.isBanned && !FU.listed,
            onClick: () => {
              SU((() => qU.e.updateShaderPack(NU, {
                packId: iU,
                listed: !FU.listed
              })))
            },
            children: [(0, yU.jsx)(PU.c, {
              name: FU.listed ? "eye-slash" : "eye"
            }), " ", pU(FU.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !FU.isBanned && (0, yU.jsxs)(oU.f, {
            disabled: WU,
            onClick: () => {
              CU(!eU)
            },
            children: [(0, yU.jsx)(PU.c, {
              name: "upload"
            }), " ", pU("shaderPackListing:uploadVersion")]
          }), (0, yU.jsxs)(oU.Y, {
            disabled: WU || FU.isBanned,
            onClick: () => {
              !async function() {
                !0 === await hU.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await SU((() => qU.e.deleteShaderPack(NU, iU)), (() => {
                  nU(`${EU.eb}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, yU.jsx)(PU.c, {
              name: "trash-can"
            }), " ", pU("general:delete")]
          }), ZU && (0, yU.jsxs)(oU.Y, {
            disabled: WU,
            onClick: () => {
              SU((() => qU.e.setShaderPackBanned(NU, iU, !FU.isBanned)))
            },
            children: [(0, yU.jsx)(PU.c, {
              name: FU.isBanned ? "circle-check" : "ban"
            }), " ", FU.isBanned ? "Unban" : "Ban"]
          })]
        }), eU && (0, yU.jsx)(tU.Suspense, {
          fallback: (0, yU.jsx)(dU.d, {}),
          children: (0, yU.jsx)(cU, {
            existing: {
              packId: iU,
              name: sU,
              description: zU
            },
            onPublished: () => {
              CU(!1), aU()
            }
          })
        })]
      })
    }
    var JU = FU(76),
      SU = FU(2358),
      ZU = FU(1530),
      jU = FU(6641),
      QU = FU(1437),
      rU = FU(8253),
      IU = FU(8245),
      kU = FU(8265);

    function BU(UU) {
      let {
        item: uU
      } = UU;
      const {
        t: FU
      } = (0, vU.C)(), [aU] = (0, rU.h)(), [pU, nU] = (0, tU.useState)(aU), [NU, dU] = (0, tU.useState)(!1), [AU, oU] = (0, tU.useState)(!1), {
        s3Url: WU
      } = QU.clientSideServerUrls, {
        width: KU,
        height: xU
      } = gU.y.large, LU = (0, gU.z)(WU, uU, pU, "large"), {
        renderVersion: eU
      } = uU;
      return (0, yU.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, yU.jsx)(kU.c, {
          selected: pU,
          onSelect: UU => {
            nU(UU), dU(!1)
          },
          imageUrl: UU => (0, gU.z)(WU, uU, UU, "thumb")
        }), (0, yU.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!NU && (0, yU.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === eU ? void 0 : FU("shaderPackListing:fullSize"),
            disabled: null === eU,
            onClick: () => {
              oU(!0)
            },
            children: [(0, yU.jsx)("img", {
              src: LU,
              width: KU,
              height: xU,
              alt: FU(EU.qb[pU]),
              draggable: !1
            }), (0, yU.jsx)(IU.d, {
              item: uU
            })]
          }), !NU && null !== eU && (0, yU.jsxs)(fU, {
            side: "Right",
            onClick: () => {
              dU(!0)
            },
            children: [(0, yU.jsx)(PU.c, {
              name: "arrows-left-right"
            }), " ", FU("shaderPackListing:compare")]
          }), NU && null !== eU && (0, yU.jsx)(RU, {
            item: uU,
            packUrl: LU,
            baselineUrl: (0, gU.s)(WU, eU, pU, "large")
          }), NU && (0, yU.jsx)(fU, {
            side: "Left",
            onClick: () => {
              dU(!1)
            },
            children: FU("shaderPackListing:withPack")
          }), NU && (0, yU.jsx)(fU, {
            side: "Right",
            onClick: () => {
              dU(!1)
            },
            children: FU("shaderPackListing:withoutPack")
          })]
        }), AU && (0, yU.jsx)(MU, {
          fullUrl: (0, gU.z)(WU, uU, pU, "full"),
          largeUrl: LU,
          alt: FU(EU.qb[pU]),
          onClose: () => {
            oU(!1)
          }
        })]
      })
    }

    function MU(UU) {
      let {
        fullUrl: uU,
        largeUrl: FU,
        alt: aU,
        onClose: gU
      } = UU;
      const pU = (0, tU.useRef)(null);
      return (0, ZU.v)("popup", pU, gU), (0, tU.useEffect)((() => {
        function UU(UU) {
          "Escape" === UU.key && (UU.stopPropagation(), gU())
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), [gU]), (0, JU.createPortal)((0, yU.jsxs)("div", {
        ref: pU,
        className: "ShaderPackFullSize",
        onClick: gU,
        children: [(0, yU.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: uU,
          alt: aU,
          draggable: !1,
          style: {
            backgroundImage: `url(${FU})`
          }
        }), (0, yU.jsx)(oU.n, {
          className: "ShaderPackFullSizeClose",
          onClick: gU
        })]
      }), document.body)
    }
    const XU = 5;

    function RU(UU) {
      let {
        item: uU,
        packUrl: FU,
        baselineUrl: aU
      } = UU;
      const {
        t: pU
      } = (0, vU.C)(), [nU, NU] = (0, tU.useState)(50), dU = (0, tU.useRef)(!1), AU = (0, tU.useRef)(null), {
        width: oU,
        height: WU
      } = gU.y.large;

      function KU(UU) {
        NU((uU => (0, SU.i)(uU + UU, 0, 100)))
      }

      function xU(UU) {
        const uU = UU.currentTarget.getBoundingClientRect();
        NU((0, SU.i)((UU.clientX - uU.left) / uU.width * 100, 0, 100))
      }
      return (0, jU.f)(AU, {
        adjust: UU => {
          KU(UU * XU)
        },
        setFraction: UU => {
          NU(100 * UU)
        },
        endDrag: () => {}
      }), (0, yU.jsxs)("div", {
        ref: AU,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": pU("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(nU),
        style: {
          "--split": `${nU}%`
        },
        onKeyDown: function(UU) {
          const uU = "ArrowLeft" === UU.key ? -XU : "ArrowRight" === UU.key ? XU : 0;
          0 !== uU && (UU.preventDefault(), KU(uU))
        },
        onPointerDown: UU => {
          dU.current = !0, UU.currentTarget.setPointerCapture(UU.pointerId), xU(UU)
        },
        onPointerMove: UU => {
          dU.current && xU(UU)
        },
        onPointerUp: () => {
          dU.current = !1
        },
        onPointerCancel: () => {
          dU.current = !1
        },
        children: [(0, yU.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: aU,
          width: oU,
          height: WU,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${FU})`
          }
        }), (0, yU.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, yU.jsx)("img", {
          className: "ShaderPackComparePack",
          src: FU,
          width: oU,
          height: WU,
          alt: "",
          draggable: !1
        }), (0, yU.jsx)(IU.d, {
          item: uU,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function fU(UU) {
      let {
        side: uU,
        onClick: FU,
        children: tU
      } = UU;
      return (0, yU.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${uU}`,
        onClick: FU,
        children: (0, yU.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: tU
        })
      })
    }
    var lU = FU(6617),
      OU = FU(359),
      TU = FU(853),
      HU = FU(4616);
    const mU = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function wU(UU) {
      const {
        userContext: uU
      } = (0, bU.b)(), [aU, gU] = (0, tU.useState)(null), [pU, nU] = (0, tU.useState)(!1), [NU, dU] = (0, tU.useState)(!1), [AU, oU] = (0, tU.useState)(null), WU = null === UU || void 0 === UU ? void 0 : UU.packId, KU = null === UU || void 0 === UU ? void 0 : UU.sourceHash;
      return (0, tU.useEffect)((() => {
        if (nU(!1), oU(null), void 0 === WU) return;
        let UU = !1;
        return Promise.all([(0, CU.hasUsableWebGpuAdapter)(), (0, HU.g)()]).then((uU => {
          let [FU, tU] = uU;
          var aU;
          UU || (gU(FU), nU((null === tU || void 0 === tU || null === (aU = tU.listing) || void 0 === aU ? void 0 : aU.packId) === WU && tU.listing.sourceHash === KU))
        })).catch((uU => {
          console.error("Failed to check whether this shader pack can be used", uU), UU || gU(!1)
        })), () => {
          UU = !0
        }
      }), [WU, KU]), {
        webGpuUsable: aU,
        inUse: pU,
        busy: NU,
        errorKey: AU,
        use: () => {
          null !== UU && async function(UU) {
            dU(!0), oU(null);
            try {
              const {
                installListedShaderPack: tU
              } = await Promise.all([FU.e(99), FU.e(158), FU.e(156), FU.e(329)]).then((() => FU(44282))), aU = await tU({
                packId: UU.packId,
                sourceHash: UU.sourceHash,
                name: UU.name,
                ownerName: UU.ownerName,
                description: UU.description
              });
              if ("failed" === aU.kind) return void oU(mU[aU.reason]);
              nU(!0), qU.e.recordShaderPackDownload(uU, UU.packId).catch((UU => {
                console.error("Failed to count a shader pack's download", UU)
              })), (0, lU.k)()
            } catch (tU) {
              console.error("Failed to use the shader pack", tU), oU("shaderPack:unexpectedError")
            } finally {
              dU(!1)
            }
          }(UU)
        }
      }
    }

    function YU(UU) {
      let {
        packUse: uU
      } = UU;
      const {
        t: FU
      } = (0, vU.C)(), {
        webGpuUsable: tU,
        inUse: aU,
        busy: gU,
        errorKey: pU,
        use: nU
      } = uU, NU = (0, TU.d)(), dU = aU && !NU;
      return (0, yU.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, yU.jsxs)(oU.r, {
          disabled: !0 !== tU || aU || NU,
          loading: gU,
          onClick: nU,
          children: [(0, yU.jsx)(PU.c, {
            name: dU ? "check" : "download"
          }), " ", FU(dU ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), NU && (0, yU.jsx)("div", {
          className: "ShaderPackUseNote",
          children: FU("shaderPack:pausedOnIos")
        }), !NU && !1 === tU && (0, yU.jsx)("div", {
          className: "ShaderPackUseNote",
          children: FU((0, OU.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), pU && (0, yU.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: FU(pU)
        })]
      })
    }

    function VU() {
      var UU;
      const {
        t: uU
      } = (0, vU.C)(), FU = (0, AU.useNavigatePreserveSearch)(), {
        packId: gU
      } = (0, aU.D)(), {
        userContext: pU,
        isUserContextUpdating: nU
      } = (0, bU.b)(), [WU, xU] = (0, tU.useState)(null), [LU, CU] = (0, tU.useState)(null), [iU, sU] = (0, tU.useState)(0), GU = (0, tU.useRef)(0);

      function PU() {
        var UU;
        null !== (UU = (0, AU.getPreviousLocation)()) && void 0 !== UU && UU.startsWith(EU.eb) ? FU(-1) : FU(EU.eb)
      }(0, eU.e)(PU), (0, rU.d)(), (0, tU.useEffect)((() => {
        if (nU || void 0 === gU) return;
        const UU = ++GU.current;
        CU(null), qU.e.getShaderPack(pU, gU).then((uU => {
          GU.current === UU && xU(uU)
        })).catch((uU => {
          GU.current === UU && (console.error("Failed to get the shader pack", uU), xU(null), CU({
            error: uU
          }))
        }))
      }), [gU, pU, nU, iU]);
      const hU = () => {
          sU((UU => UU + 1))
        },
        cU = (null === WU || void 0 === WU ? void 0 : WU.packId) === gU ? WU : null,
        JU = (0, rU.l)(),
        SU = wU(null !== (UU = null === cU || void 0 === cU ? void 0 : cU.live) && void 0 !== UU ? UU : null),
        ZU = null !== cU && void 0 !== cU && cU.live ? (0, yU.jsx)(DU, {
          item: cU.live,
          favourites: JU,
          packUse: SU
        }) : null;
      return (0, yU.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== cU && (0, yU.jsx)(KU.c, {
          meta: (0, NU._)(cU.name)
        }), (0, yU.jsx)(oU.c, {
          onClick: PU,
          children: uU("shaderPackListing:backToPacks")
        }), null === cU && null === LU && (0, yU.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, yU.jsx)(dU.d, {})
        }), null !== LU && (0, yU.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, EU.D)(LU.error, uU, "shaderPackListing:loadPackFailed"), (0, yU.jsx)(oU.f, {
            onClick: hU,
            children: uU("general:tryAgain")
          })]
        }), null !== cU && null === LU && (0, yU.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, yU.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, yU.jsx)("h1", {
              className: "FullyFancyText",
              children: cU.name
            }), ZU]
          }), cU.live && (0, yU.jsx)(BU, {
            item: cU.live
          }), cU.live && (0, yU.jsx)(Uu, {
            item: cU.live,
            ownerPreview: cU.ownerPreview,
            bloxdhubSlug: cU.bloxdhubSlug,
            actions: ZU
          }), cU.owner && (0, yU.jsx)(zU, {
            details: cU,
            owner: cU.owner,
            onChanged: hU
          })]
        })]
      })
    }

    function DU(UU) {
      let {
        item: uU,
        favourites: FU,
        packUse: tU
      } = UU;
      const aU = FU.isFavourite(uU.packId);
      return (0, yU.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [CU.featureFlags.settings.canUseShaderPacks && (0, yU.jsx)(YU, {
          packUse: tU
        }), (0, yU.jsx)(oU.F, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            FU.toggle(uU.packId)
          },
          isLiked: !0 === aU,
          isLoading: null === aU
        })]
      })
    }

    function Uu(UU) {
      let {
        item: uU,
        ownerPreview: FU,
        bloxdhubSlug: tU,
        actions: aU
      } = UU;
      const {
        t: nU
      } = (0, vU.C)(), NU = (0, LU.r)(), dU = null === tU ? null : (0, gU.h)(tU);
      return (0, yU.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [uU.description && (0, yU.jsx)("p", {
          className: "ShaderPackDescription",
          children: uU.description
        }), (0, yU.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== FU || null !== dU) && (0, yU.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== FU ? (0, yU.jsxs)(yU.Fragment, {
              children: [(0, yU.jsx)(xU.d, {
                playerSocialPreview: FU,
                showLocation: !1,
                linkToProfile: !0
              }), null !== dU && (0, yU.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: dU,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, yU.jsx)("img", {
                  src: iU,
                  alt: gU.e
                })
              })]
            }) : (0, yU.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: dU,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [gU.e, (0, yU.jsx)("img", {
                src: iU,
                alt: ""
              })]
            })
          }), EU.H.filter((UU => uU.features.includes(UU))).map((UU => (0, yU.jsx)(AU.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, EU.V)(UU),
            children: nU(EU.Z[UU])
          }, UU)))]
        }), aU, (0, yU.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, yU.jsxs)("div", {
            children: [(0, yU.jsx)("dt", {
              children: nU("shaderPackListing:downloads")
            }), (0, yU.jsx)("dd", {
              children: (0, pU.P)(uU.downloads)
            })]
          }), (0, yU.jsx)(uu, {
            label: nU("shaderPackListing:updated"),
            time: uU.listedUpdatedAt,
            now: NU
          }), (0, yU.jsx)(uu, {
            label: nU("shaderPackListing:created"),
            time: uU.publishedAt,
            now: NU
          }), null !== uU.gpuCost && (0, yU.jsxs)("div", {
            children: [(0, yU.jsx)("dt", {
              children: nU("shaderPackListing:lag")
            }), (0, yU.jsx)("dd", {
              children: nU("shaderPackListing:lagPercent", {
                percent: String((0, EU.cb)(uU.gpuCost))
              })
            })]
          }), (0, yU.jsxs)("div", {
            children: [(0, yU.jsx)("dt", {
              children: nU("shaderPackListing:size")
            }), (0, yU.jsx)("dd", {
              children: nU("shaderPackListing:sizeValue", {
                kilobytes: String((0, EU.bb)(uU.sourceBytes))
              })
            })]
          }), (0, yU.jsxs)("div", {
            children: [(0, yU.jsx)("dt", {
              children: nU("shaderPackListing:files")
            }), (0, yU.jsx)("dd", {
              children: uU.fileCount
            })]
          })]
        })]
      })
    }

    function uu(UU) {
      let {
        label: uU,
        time: FU,
        now: tU
      } = UU;
      const {
        t: aU,
        selectedLanguage: gU
      } = (0, vU.C)(), pU = new Date(FU);
      let NU = pU.toLocaleDateString();
      if (tU - FU <= 30 * nU.g) {
        const UU = (0, vU.o)(gU.code, "shaderPackListing:timeAgo");
        NU = aU("shaderPackListing:timeAgo", {
          time: (0, nU.cb)(UU, FU, tU)
        })
      }
      return (0, yU.jsx)(WU.e, {
        tooltipInner: pU.toLocaleString(),
        children: (0, yU.jsxs)("div", {
          children: [(0, yU.jsx)("dt", {
            children: uU
          }), (0, yU.jsx)("dd", {
            children: NU
          })]
        })
      })
    }
  },
  8245: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(1548);

    function nU(UU) {
      let {
        item: uU,
        className: FU
      } = UU;
      const {
        t: tU
      } = (0, gU.C)();
      return null === uU.renderId || uU.previewsOutdated ? (0, pU.jsx)("div", {
        className: aU()("ShaderPackPreviewsNotice", FU),
        children: (0, pU.jsx)("span", {
          children: tU(null === uU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8265: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => dU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(8242),
      pU = FU(1424),
      nU = FU(8237),
      NU = FU(1548);

    function dU(UU) {
      let {
        selected: uU,
        onSelect: FU,
        imageUrl: tU
      } = UU;
      const {
        t: dU
      } = (0, pU.C)();
      return (0, NU.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: gU.F.map((UU => {
          const gU = tU(UU);
          return (0, NU.jsxs)("button", {
            type: "button",
            "aria-pressed": UU === uU,
            className: aU()("ShaderPackViewOption", {
              Selected: UU === uU
            }),
            onClick: () => {
              FU(UU)
            },
            children: [null !== gU && (0, NU.jsx)("img", {
              src: gU,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, NU.jsx)("span", {
              className: "SmallTextBold",
              children: dU(nU.qb[UU])
            })]
          }, UU)
        }))
      })
    }
  },
  6641: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      f: () => pU
    });
    var tU = FU(55);
    const aU = new WeakMap,
      gU = UU => {
        var uU;
        const FU = UU.closest("[data-pad-slider]");
        return FU && null !== (uU = aU.get(FU)) && void 0 !== uU ? uU : null
      },
      pU = (UU, uU) => {
        const FU = (0, tU.useRef)(uU);
        FU.current = uU, (0, tU.useEffect)((() => {
          if (UU.current) return ((UU, uU) => (aU.set(UU, uU), () => {
            aU.get(UU) === uU && aU.delete(UU)
          }))(UU.current, {
            adjust: UU => {
              FU.current.adjust(UU)
            },
            setFraction: UU => {
              FU.current.setFraction(UU)
            },
            endDrag: () => {
              FU.current.endDrag()
            }
          })
        }), [UU])
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);