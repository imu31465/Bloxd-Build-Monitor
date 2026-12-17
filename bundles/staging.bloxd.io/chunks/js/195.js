export const id = 195;
export const ids = [195];
export const modules = {
  10450: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => zU,
      g: () => LU,
      i: () => fU,
      l: () => RU
    });
    var nU = eU(70),
      FU = eU(10456),
      OU = eU(6948),
      pU = eU(1863),
      KU = eU(5158),
      TU = eU(1406),
      wU = eU.n(TU),
      qU = eU(15),
      uU = eU(2228),
      AU = eU(1853),
      lU = eU(2427),
      JU = eU(10441),
      WU = eU(10477),
      aU = eU(1435);

    function zU(UU) {
      let {
        label: jU,
        onClick: eU,
        checked: nU,
        circleInfoText: FU,
        className: KU,
        disabled: TU,
        note: qU
      } = UU;
      return (0, aU.jsxs)("div", {
        "aria-disabled": TU || void 0,
        "data-pad-focusable": !0,
        className: wU()("SettingBox CheckboxContainer", {
          [KU]: KU,
          SettingBoxDisabled: TU
        }),
        onClick: () => {
          TU || eU(!nU)
        },
        children: [(0, aU.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, aU.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, aU.jsx)(OU.d, {
              className: "SettingsCheckbox",
              checked: nU,
              disabled: TU,
              onChange: () => {}
            })
          }), (0, aU.jsxs)("div", {
            className: "CheckboxText",
            children: [jU, FU && (0, aU.jsx)("span", {
              onClick: UU => UU.stopPropagation(),
              children: (0, aU.jsx)(pU.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: FU
              })
            })]
          })]
        }), qU && (0, aU.jsx)("div", {
          className: "SettingNote",
          children: qU
        })]
      })
    }

    function fU(UU) {
      let {
        name: jU,
        onChange: eU,
        min: FU,
        max: OU,
        step: KU,
        initValue: TU,
        circleInfoText: qU,
        format: uU,
        formatLabel: AU = uU,
        className: lU,
        padStep: JU,
        disabled: WU = !1,
        selectableMax: zU,
        cappedNote: fU,
        cappedNoteOnPush: tU = !1,
        note: HU,
        onChangeComplete: RU,
        labelAction: LU
      } = UU;
      const [SU, cU] = (0, nU.useState)(TU), NU = (0, nU.useRef)(TU), [XU, oU] = (0, nU.useState)(!1);
      (0, nU.useEffect)((() => {
        TU !== NU.current && oU(!1), NU.current = TU, cU(TU)
      }), [TU]), (0, nU.useEffect)((() => {
        oU(!1)
      }), [zU]);
      const EU = void 0 !== zU && zU < OU,
        BU = EU ? {
          "--slider-selectable": (zU - FU) / (OU - FU)
        } : void 0,
        ZU = EU && fU && (!tU || XU) ? fU : HU,
        rU = (0, aU.jsxs)("div", {
          className: "SliderText",
          children: [`${jU}: ${AU?AU(SU):SU}`, qU && (0, aU.jsx)(pU.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: qU
          })]
        });
      return (0, aU.jsxs)("div", {
        className: wU()("SettingBox SettingsSliderDiv", {
          [lU]: lU,
          SettingBoxDisabled: WU,
          SliderCapped: EU
        }),
        style: BU,
        children: [void 0 === LU && rU, void 0 !== LU && (0, aU.jsxs)("div", {
          className: "SliderHeader",
          children: [rU, LU]
        }), (0, aU.jsx)("div", {
          className: "SliderDiv",
          children: (0, aU.jsx)(DU, {
            value: SU,
            min: FU,
            max: OU,
            step: KU,
            onChange: UU => {
              if (EU && UU > zU && oU(!0), EU && UU >= zU && SU === zU) return;
              const jU = EU ? Math.min(UU, zU) : UU;
              EU && jU < zU && oU(!1), NU.current = jU, cU(jU), eU(jU)
            },
            onChangeComplete: RU && (() => {
              RU(NU.current)
            }),
            format: uU,
            padStep: JU,
            disabled: WU
          })
        }), ZU && (0, aU.jsx)("div", {
          className: "SettingNote",
          children: ZU
        })]
      })
    }
    const tU = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function HU(UU) {
      var jU;
      return (null !== (jU = String(UU).split(".")[1]) && void 0 !== jU ? jU : "").length
    }

    function DU(UU) {
      let {
        value: jU,
        min: eU,
        max: OU,
        step: pU,
        onChange: KU,
        orientation: TU,
        reverse: wU,
        setIsChanging: qU,
        tooltip: uU,
        labels: AU,
        handleLabel: lU,
        format: zU,
        onChangeStart: fU,
        onChangeComplete: DU,
        padStep: RU,
        disabled: LU = !1
      } = UU;
      const SU = (0, nU.useRef)(null),
        cU = (0, nU.useRef)(null);
      (0, nU.useLayoutEffect)((() => {
        var UU, jU, eU;
        const nU = null !== (UU = null === (jU = SU.current) || void 0 === jU ? void 0 : jU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
        null === nU || void 0 === nU || nU.setAttribute("data-pad-slider", ""), null === nU || void 0 === nU || nU.setAttribute("data-pad-focusable", ""), null === nU || void 0 === nU || null === (eU = nU.querySelector(".rangeslider__handle")) || void 0 === eU || eU.setAttribute("data-pad-slider-handle", ""), cU.current = nU
      }), []), (0, nU.useLayoutEffect)((() => {
        var UU, jU;
        LU ? null === (UU = cU.current) || void 0 === UU || UU.setAttribute("aria-disabled", "true") : null === (jU = cU.current) || void 0 === jU || jU.removeAttribute("aria-disabled")
      }), [LU]);
      const NU = Math.max(HU(pU), HU(eU)),
        XU = UU => {
          if (UU >= OU) return OU;
          if (UU <= eU) return eU;
          const jU = Number((Math.round((UU - eU) / pU) * pU + eU).toFixed(NU));
          return Math.min(OU, Math.max(eU, jU))
        },
        oU = (0, nU.useRef)(DU);
      oU.current = DU, (0, nU.useEffect)((() => {
        const UU = SU.current;
        if (!UU) return;
        const jU = UU => {
          var jU;
          tU.has(UU.key) && (null === (jU = oU.current) || void 0 === jU || jU.call(oU))
        };
        return UU.addEventListener("keyup", jU), () => {
          UU.removeEventListener("keyup", jU)
        }
      }), []);
      const EU = (0, nU.useRef)(null),
        BU = (0, nU.useRef)((() => {}));
      BU.current = () => {
        null === qU || void 0 === qU || qU(!1), null === DU || void 0 === DU || DU()
      }, (0, nU.useLayoutEffect)((() => {
        const UU = EU.current,
          jU = SU.current;
        let eU = !1;
        const nU = () => {
            UU.state.active && UU.handleEnd()
          },
          FU = UU => {
            eU = Array.from(UU.touches).some((UU => UU.target instanceof Node && jU.contains(UU.target))), "touchcancel" !== UU.type || eU || nU()
          },
          OU = () => {
            eU || document.hasFocus() || nU()
          },
          pU = UU => {
            eU || UU.buttons !== 1 << [0, 2, 1][UU.button] || nU()
          };
        return jU.addEventListener("touchstart", FU, !0), jU.addEventListener("touchend", FU, !0), jU.addEventListener("touchcancel", FU, !0), window.addEventListener("blur", OU), document.addEventListener("mousedown", pU, !0), () => {
          jU.removeEventListener("touchstart", FU, !0), jU.removeEventListener("touchend", FU, !0), jU.removeEventListener("touchcancel", FU, !0), window.removeEventListener("blur", OU), document.removeEventListener("mousedown", pU, !0), document.removeEventListener("mousemove", UU.handleDrag), document.removeEventListener("mouseup", UU.handleEnd), UU.state.active && BU.current()
        }
      }), []);
      const ZU = (0, nU.useRef)(!1);
      return (0, JU.h)(cU, {
        adjust: UU => {
          if (LU) return;
          const nU = null !== RU && void 0 !== RU ? RU : Math.max(pU, Math.round((OU - eU) / 20 / pU) * pU),
            FU = XU(jU + UU * nU * (wU ? -1 : 1));
          FU !== jU && (null === fU || void 0 === fU || fU(), KU(FU), null === DU || void 0 === DU || DU())
        },
        setFraction: UU => {
          if (LU) return;
          const nU = XU(eU + (wU ? 1 - UU : UU) * (OU - eU));
          nU !== jU && (ZU.current || (ZU.current = !0, null === fU || void 0 === fU || fU()), KU(nU))
        },
        endDrag: () => {
          ZU.current && (ZU.current = !1, null === DU || void 0 === DU || DU())
        }
      }), (0, aU.jsx)("div", {
        ref: SU,
        style: {
          display: "contents"
        },
        ...WU.b,
        children: (0, aU.jsx)(FU.d, {
          ref: EU,
          value: jU,
          min: eU,
          max: OU,
          step: pU,
          onChange: (UU, jU) => {
            if ("keydown" !== jU.type) {
              if ("mousemove" === jU.type && 0 === jU.buttons) return void EU.current.handleEnd();
              if (EU.current.state.limit <= 0) return
            }
            KU(XU(UU))
          },
          orientation: TU,
          reverse: wU,
          tooltip: uU,
          labels: AU,
          handleLabel: lU,
          format: zU,
          onChangeStart: () => {
            null === fU || void 0 === fU || fU(), null === qU || void 0 === qU || qU(!0)
          },
          onChangeComplete: () => {
            BU.current()
          }
        })
      })
    }
    async function RU() {
      const UU = AU.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== qU.e.get("gameState") || (0, uU.s)() ? "confirm" : "cancel"
      });
      !0 === await UU.getResult() && (0, lU.reloadBloxd)()
    }

    function LU(UU) {
      let {
        label: jU,
        options: eU,
        value: nU,
        onChange: FU,
        circleInfoText: OU
      } = UU;
      return (0, aU.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, aU.jsxs)("div", {
          className: "SliderText",
          children: [jU, OU && (0, aU.jsx)(pU.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: OU
          })]
        }), (0, aU.jsx)(KU.b, {
          ariaLabel: jU,
          options: eU,
          value: nU,
          onChange: FU
        })]
      })
    }
  },
  10435: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => Uj
    });
    var nU = eU(70),
      FU = eU(2051),
      OU = eU(8079),
      pU = eU(448),
      KU = eU(474),
      TU = eU(2076),
      wU = eU(1985),
      qU = eU(2037),
      uU = eU(1979),
      AU = eU(6735),
      lU = eU(1863),
      JU = eU(2183),
      WU = eU(5005),
      aU = eU(5658),
      zU = eU(7170),
      fU = eU(1468),
      tU = eU(2020),
      HU = eU(113),
      DU = eU(1527);
    const RU = eU.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var LU = eU(1406),
      SU = eU.n(LU),
      cU = eU(1899),
      NU = eU(1853),
      XU = eU(8070),
      oU = eU(1435);
    const EU = (0, nU.lazy)((() => Promise.all([eU.e(158), eU.e(110), eU.e(196), eU.e(197), eU.e(165), eU.e(727)]).then((() => eU(10361))).then((UU => ({
      default: UU.ShaderPackPublishForm
    })))));

    function BU(UU) {
      let {
        details: jU,
        owner: eU,
        onChanged: FU
      } = UU;
      const {
        t: pU
      } = (0, DU.P)(), KU = (0, qU.useNavigatePreserveSearch)(), {
        userContext: TU
      } = (0, fU.b)(), [AU, lU] = (0, nU.useState)(!1), [JU, WU] = (0, nU.useState)(null), [aU, zU] = (0, nU.useState)(!1), {
        packId: HU,
        name: RU,
        description: LU,
        live: BU
      } = jU;
      async function ZU(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU;
        lU(!0), WU(null);
        try {
          await UU(), jU()
        } catch (eU) {
          console.error("Failed to change a shader pack", eU), WU((0, XU.z)(eU, pU, "shaderPackListing:ownerActionFailed"))
        } finally {
          lU(!1)
        }
      }
      const rU = (0, XU.r)(TU);
      return (0, oU.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, oU.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: pU("general:manage")
        }), (0, XU.U)(eU, !(null === BU || void 0 === BU || !BU.renderId), Date.now(), pU).map((UU => (0, oU.jsxs)("div", {
          className: SU()("ShaderPackOwnerNotice", {
            Warning: "warning" === UU.tone
          }),
          children: [(0, oU.jsx)(cU.c, {
            name: "warning" === UU.tone ? "triangle-exclamation" : "circle-info"
          }), (0, oU.jsxs)("div", {
            children: [UU.text, UU.detail && (0, oU.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: UU.detail
            })]
          })]
        }, UU.text))), jU.ban && (0, oU.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, oU.jsx)(cU.c, {
            name: "ban"
          }), (0, oU.jsxs)("div", {
            children: ["Banned by ", jU.ban.byName, " on ", new Date(jU.ban.at).toLocaleString()]
          })]
        }), JU && (0, oU.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: JU
        }), (0, oU.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, oU.jsxs)(uU.Z, {
            disabled: AU,
            onClick: () => {
              !async function() {
                const UU = await NU.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: RU,
                  maxLength: OU.x,
                  submitText: "general:save",
                  validate: UU => UU.trim().length < OU.A ? pU("shaderPackListing:nameTooShort", {
                    min: String(OU.A)
                  }) : null
                }).getResult();
                "notificationTornDown" !== UU && "submit" === (null === UU || void 0 === UU ? void 0 : UU.type) && UU.value.trim() !== RU && await ZU((() => tU.e.updateShaderPack(TU, {
                  packId: HU,
                  name: UU.value.trim()
                })))
              }()
            },
            children: [(0, oU.jsx)(cU.c, {
              name: "pen"
            }), " ", pU("shaderPackListing:rename")]
          }), (0, oU.jsxs)(uU.Z, {
            disabled: AU,
            onClick: () => {
              !async function() {
                const UU = await NU.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: LU,
                  maxLength: OU.p,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== UU && "submit" === (null === UU || void 0 === UU ? void 0 : UU.type) && UU.value.trim() !== LU && await ZU((() => tU.e.updateShaderPack(TU, {
                  packId: HU,
                  description: UU.value.trim()
                })))
              }()
            },
            children: [(0, oU.jsx)(cU.c, {
              name: "file-lines"
            }), " ", pU("shaderPackListing:editDescription")]
          }), (0, oU.jsxs)(uU.Z, {
            disabled: AU || eU.isBanned && !eU.listed,
            onClick: () => {
              ZU((() => tU.e.updateShaderPack(TU, {
                packId: HU,
                listed: !eU.listed
              })))
            },
            children: [(0, oU.jsx)(cU.c, {
              name: eU.listed ? "eye-slash" : "eye"
            }), " ", pU(eU.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !eU.isBanned && (0, oU.jsxs)(uU.f, {
            disabled: AU,
            onClick: () => {
              zU(!aU)
            },
            children: [(0, oU.jsx)(cU.c, {
              name: "upload"
            }), " ", pU("shaderPackListing:uploadVersion")]
          }), (0, oU.jsxs)(uU.V, {
            disabled: AU || eU.isBanned,
            onClick: () => {
              !async function() {
                !0 === await NU.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await ZU((() => tU.e.deleteShaderPack(TU, HU)), (() => {
                  KU(`${XU.T}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, oU.jsx)(cU.c, {
              name: "trash-can"
            }), " ", pU("general:delete")]
          }), rU && (0, oU.jsxs)(uU.V, {
            disabled: AU,
            onClick: () => {
              ZU((() => tU.e.setShaderPackBanned(TU, HU, !eU.isBanned)))
            },
            children: [(0, oU.jsx)(cU.c, {
              name: eU.isBanned ? "circle-check" : "ban"
            }), " ", eU.isBanned ? "Unban" : "Ban"]
          })]
        }), aU && (0, oU.jsx)(nU.Suspense, {
          fallback: (0, oU.jsx)(wU.e, {}),
          children: (0, oU.jsx)(EU, {
            existing: {
              packId: HU,
              name: RU,
              description: LU
            },
            onPublished: () => {
              zU(!1), FU()
            }
          })
        })]
      })
    }
    var ZU = eU(91),
      rU = eU(2641),
      YU = eU(1637),
      IU = eU(10441),
      GU = eU(1538),
      hU = eU(10348),
      VU = eU(10343),
      yU = eU(10357),
      iU = eU(1621);

    function gU(UU) {
      let {
        item: jU
      } = UU;
      const {
        t: eU
      } = (0, DU.P)(), [FU] = (0, hU.e)(), [pU, KU] = (0, nU.useState)(FU), [TU, wU] = (0, nU.useState)(!1), [qU, uU] = (0, nU.useState)(!1), {
        s3Url: AU
      } = GU.clientSideServerUrls, {
        width: lU,
        height: JU
      } = OU.s.large, WU = (0, OU.u)(AU, jU, pU, "large"), {
        renderVersion: aU
      } = jU;
      return (0, oU.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, oU.jsx)(yU.d, {
          selected: pU,
          onSelect: UU => {
            KU(UU), wU(!1)
          },
          imageUrl: UU => (0, OU.u)(AU, jU, UU, "thumb")
        }), (0, oU.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!TU && (0, oU.jsxs)(iU.c, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === aU ? void 0 : eU("shaderPackListing:fullSize"),
            disabled: null === aU,
            onClick: () => {
              uU(!0)
            },
            children: [(0, oU.jsx)("img", {
              src: WU,
              width: lU,
              height: JU,
              alt: eU(XU.cb[pU]),
              draggable: !1
            }), (0, oU.jsx)(VU.b, {
              item: jU
            })]
          }), !TU && null !== aU && (0, oU.jsxs)(kU, {
            side: "Right",
            onClick: () => {
              wU(!0)
            },
            children: [(0, oU.jsx)(cU.c, {
              name: "arrows-left-right"
            }), " ", eU("shaderPackListing:compare")]
          }), TU && null !== aU && (0, oU.jsx)(mU, {
            item: jU,
            packUrl: WU,
            baselineUrl: (0, OU.n)(AU, aU, pU, "large")
          }), TU && (0, oU.jsx)(kU, {
            side: "Left",
            onClick: () => {
              wU(!1)
            },
            children: eU("shaderPackListing:withPack")
          }), TU && (0, oU.jsx)(kU, {
            side: "Right",
            onClick: () => {
              wU(!1)
            },
            children: eU("shaderPackListing:withoutPack")
          })]
        }), qU && (0, oU.jsx)(QU, {
          fullUrl: (0, OU.u)(AU, jU, pU, "full"),
          largeUrl: WU,
          alt: eU(XU.cb[pU]),
          onClose: () => {
            uU(!1)
          }
        })]
      })
    }

    function QU(UU) {
      let {
        fullUrl: jU,
        largeUrl: eU,
        alt: FU,
        onClose: OU
      } = UU;
      const pU = (0, nU.useRef)(null);
      return (0, YU.r)("popup", pU, OU), (0, nU.useEffect)((() => {
        function UU(UU) {
          "Escape" === UU.key && (UU.stopPropagation(), OU())
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), [OU]), (0, ZU.createPortal)((0, oU.jsxs)("div", {
        ref: pU,
        className: "ShaderPackFullSize",
        onClick: OU,
        children: [(0, oU.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: jU,
          alt: FU,
          draggable: !1,
          style: {
            backgroundImage: `url(${eU})`
          }
        }), (0, oU.jsx)(uU.l, {
          className: "ShaderPackFullSizeClose",
          onClick: OU
        })]
      }), document.body)
    }
    const CU = 5;

    function mU(UU) {
      let {
        item: jU,
        packUrl: eU,
        baselineUrl: FU
      } = UU;
      const {
        t: pU
      } = (0, DU.P)(), [KU, TU] = (0, nU.useState)(50), wU = (0, nU.useRef)(!1), qU = (0, nU.useRef)(null), {
        width: uU,
        height: AU
      } = OU.s.large;

      function lU(UU) {
        TU((jU => (0, rU.d)(jU + UU, 0, 100)))
      }

      function JU(UU) {
        const jU = UU.currentTarget.getBoundingClientRect();
        TU((0, rU.d)((UU.clientX - jU.left) / jU.width * 100, 0, 100))
      }
      return (0, IU.h)(qU, {
        adjust: UU => {
          lU(UU * CU)
        },
        setFraction: UU => {
          TU(100 * UU)
        },
        endDrag: () => {}
      }), (0, oU.jsxs)(iU.c, {
        level: 3,
        surface: "raised",
        ref: qU,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": pU("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(KU),
        style: {
          "--split": `${KU}%`
        },
        onKeyDown: function(UU) {
          const jU = "ArrowLeft" === UU.key ? -CU : "ArrowRight" === UU.key ? CU : 0;
          0 !== jU && (UU.preventDefault(), lU(jU))
        },
        onPointerDown: UU => {
          wU.current = !0, UU.currentTarget.setPointerCapture(UU.pointerId), JU(UU)
        },
        onPointerMove: UU => {
          wU.current && JU(UU)
        },
        onPointerUp: () => {
          wU.current = !1
        },
        onPointerCancel: () => {
          wU.current = !1
        },
        children: [(0, oU.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: FU,
          width: uU,
          height: AU,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${eU})`
          }
        }), (0, oU.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, oU.jsx)("img", {
          className: "ShaderPackComparePack",
          src: eU,
          width: uU,
          height: AU,
          alt: "",
          draggable: !1
        }), (0, oU.jsx)(VU.b, {
          item: jU,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function kU(UU) {
      let {
        side: jU,
        onClick: eU,
        children: nU
      } = UU;
      return (0, oU.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${jU}`,
        onClick: eU,
        children: (0, oU.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: nU
        })
      })
    }
    var sU = eU(10450),
      bU = eU(1032),
      MU = eU(1109),
      xU = eU(5877);
    const vU = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function PU(UU) {
      const {
        userContext: jU
      } = (0, fU.b)(), [FU, OU] = (0, nU.useState)(null), [pU, KU] = (0, nU.useState)(!1), [TU, wU] = (0, nU.useState)(!1), [qU, uU] = (0, nU.useState)(null), AU = null === UU || void 0 === UU ? void 0 : UU.packId, lU = null === UU || void 0 === UU ? void 0 : UU.sourceHash;
      return (0, nU.useEffect)((() => {
        if (KU(!1), uU(null), void 0 === AU) return;
        let UU = !1;
        return Promise.all([(0, HU.hasUsableWebGpuAdapter)(), (0, xU.e)()]).then((jU => {
          let [eU, nU] = jU;
          var FU;
          UU || (OU(eU), KU((null === nU || void 0 === nU || null === (FU = nU.listing) || void 0 === FU ? void 0 : FU.packId) === AU && nU.listing.sourceHash === lU))
        })).catch((jU => {
          console.error("Failed to check whether this shader pack can be used", jU), UU || OU(!1)
        })), () => {
          UU = !0
        }
      }), [AU, lU]), {
        webGpuUsable: FU,
        inUse: pU,
        busy: TU,
        errorKey: qU,
        use: () => {
          null !== UU && async function(UU) {
            wU(!0), uU(null);
            try {
              const {
                installListedShaderPack: nU
              } = await Promise.all([eU.e(110), eU.e(196), eU.e(197), eU.e(203)]).then((() => eU(44079))), FU = await nU({
                packId: UU.packId,
                sourceHash: UU.sourceHash,
                name: UU.name,
                ownerName: UU.ownerName,
                description: UU.description
              });
              if ("failed" === FU.kind) return void uU(vU[FU.reason]);
              KU(!0), tU.e.recordShaderPackDownload(jU, UU.packId).catch((UU => {
                console.error("Failed to count a shader pack's download", UU)
              })), (0, sU.l)()
            } catch (nU) {
              console.error("Failed to use the shader pack", nU), uU("shaderPack:unexpectedError")
            } finally {
              wU(!1)
            }
          }(UU)
        }
      }
    }

    function dU(UU) {
      let {
        packUse: jU
      } = UU;
      const {
        t: eU
      } = (0, DU.P)(), {
        webGpuUsable: nU,
        inUse: FU,
        busy: OU,
        errorKey: pU,
        use: KU
      } = jU, TU = (0, MU.c)(), wU = FU && !TU;
      return (0, oU.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, oU.jsxs)(uU.o, {
          disabled: !0 !== nU || FU || TU,
          loading: OU,
          onClick: KU,
          children: [(0, oU.jsx)(cU.c, {
            name: wU ? "check" : "download"
          }), " ", eU(wU ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), TU && (0, oU.jsx)("div", {
          className: "ShaderPackUseNote",
          children: eU("shaderPack:pausedOnIos")
        }), !TU && !1 === nU && (0, oU.jsx)("div", {
          className: "ShaderPackUseNote",
          children: eU((0, bU.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), pU && (0, oU.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: eU(pU)
        })]
      })
    }

    function Uj() {
      var UU;
      const {
        t: jU
      } = (0, DU.P)(), eU = (0, qU.useNavigatePreserveSearch)(), {
        packId: OU
      } = (0, FU.A)(), {
        userContext: pU,
        isUserContextUpdating: KU
      } = (0, fU.b)(), [lU, WU] = (0, nU.useState)(null), [aU, HU] = (0, nU.useState)(null), [RU, LU] = (0, nU.useState)(0), SU = (0, nU.useRef)(0);

      function cU() {
        var UU;
        null !== (UU = (0, qU.getPreviousLocation)()) && void 0 !== UU && UU.startsWith(XU.T) ? eU(-1) : eU(XU.T)
      }(0, zU.c)(cU), (0, hU.b)(), (0, nU.useEffect)((() => {
        if (KU || void 0 === OU) return;
        const UU = ++SU.current;
        HU(null), tU.e.getShaderPack(pU, OU).then((jU => {
          SU.current === UU && WU(jU)
        })).catch((jU => {
          SU.current === UU && (console.error("Failed to get the shader pack", jU), WU(null), HU({
            error: jU
          }))
        }))
      }), [OU, pU, KU, RU]);
      const NU = () => {
          LU((UU => UU + 1))
        },
        EU = (null === lU || void 0 === lU ? void 0 : lU.packId) === OU ? lU : null,
        ZU = (0, hU.i)(),
        rU = PU(null !== (UU = null === EU || void 0 === EU ? void 0 : EU.live) && void 0 !== UU ? UU : null),
        YU = null !== EU && void 0 !== EU && EU.live ? (0, oU.jsx)(jj, {
          item: EU.live,
          favourites: ZU,
          packUse: rU
        }) : null;
      return (0, oU.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== EU && (0, oU.jsx)(JU.d, {
          meta: (0, TU._)(EU.name)
        }), (0, oU.jsx)(AU.d, {
          onClick: cU,
          children: jU("shaderPackListing:backToPacks")
        }), null === EU && null === aU && (0, oU.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, oU.jsx)(wU.e, {})
        }), null !== aU && (0, oU.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, XU.z)(aU.error, jU, "shaderPackListing:loadPackFailed"), (0, oU.jsx)(uU.f, {
            onClick: NU,
            children: jU("general:tryAgain")
          })]
        }), null !== EU && null === aU && (0, oU.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, oU.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, oU.jsx)("h1", {
              className: "FullyFancyText",
              children: EU.name
            }), YU]
          }), EU.live && (0, oU.jsx)(gU, {
            item: EU.live
          }), EU.live && (0, oU.jsx)(ej, {
            item: EU.live,
            ownerPreview: EU.ownerPreview,
            bloxdhubSlug: EU.bloxdhubSlug,
            actions: YU
          }), EU.owner && (0, oU.jsx)(BU, {
            details: EU,
            owner: EU.owner,
            onChanged: NU
          })]
        })]
      })
    }

    function jj(UU) {
      let {
        item: jU,
        favourites: eU,
        packUse: nU
      } = UU;
      const FU = eU.isFavourite(jU.packId);
      return (0, oU.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [HU.featureFlags.settings.canUseShaderPacks && (0, oU.jsx)(dU, {
          packUse: nU
        }), (0, oU.jsx)(uU.A, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            eU.toggle(jU.packId)
          },
          isLiked: !0 === FU,
          isLoading: null === FU
        })]
      })
    }

    function ej(UU) {
      let {
        item: jU,
        ownerPreview: eU,
        bloxdhubSlug: nU,
        actions: FU
      } = UU;
      const {
        t: KU
      } = (0, DU.P)(), TU = (0, aU.q)(), wU = null === nU ? null : (0, OU.d)(nU);
      return (0, oU.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [jU.description && (0, oU.jsx)("p", {
          className: "ShaderPackDescription",
          children: jU.description
        }), (0, oU.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== eU || null !== wU) && (0, oU.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== eU ? (0, oU.jsxs)(oU.Fragment, {
              children: [(0, oU.jsx)(WU.f, {
                playerSocialPreview: eU,
                showLocation: !1,
                linkToProfile: !0
              }), null !== wU && (0, oU.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: wU,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, oU.jsx)("img", {
                  src: RU,
                  alt: OU.b
                })
              })]
            }) : (0, oU.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: wU,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [OU.b, (0, oU.jsx)("img", {
                src: RU,
                alt: ""
              })]
            })
          }), XU.A.filter((UU => jU.features.includes(UU))).map((UU => (0, oU.jsx)(qU.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, XU.J)(UU),
            children: KU(XU.N[UU])
          }, UU)))]
        }), FU, (0, oU.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, oU.jsxs)("div", {
            children: [(0, oU.jsx)("dt", {
              children: KU("shaderPackListing:downloads")
            }), (0, oU.jsx)("dd", {
              children: (0, pU.H)(jU.downloads)
            })]
          }), (0, oU.jsx)(nj, {
            label: KU("shaderPackListing:updated"),
            time: jU.listedUpdatedAt,
            now: TU
          }), (0, oU.jsx)(nj, {
            label: KU("shaderPackListing:created"),
            time: jU.publishedAt,
            now: TU
          }), null !== jU.gpuCost && (0, oU.jsxs)("div", {
            children: [(0, oU.jsx)("dt", {
              children: KU("shaderPackListing:lag")
            }), (0, oU.jsx)("dd", {
              children: KU("shaderPackListing:lagPercent", {
                percent: String((0, XU.S)(jU.gpuCost))
              })
            })]
          }), (0, oU.jsxs)("div", {
            children: [(0, oU.jsx)("dt", {
              children: KU("shaderPackListing:size")
            }), (0, oU.jsx)("dd", {
              children: KU("shaderPackListing:sizeValue", {
                kilobytes: String((0, XU.Q)(jU.sourceBytes))
              })
            })]
          }), (0, oU.jsxs)("div", {
            children: [(0, oU.jsx)("dt", {
              children: KU("shaderPackListing:files")
            }), (0, oU.jsx)("dd", {
              children: jU.fileCount
            })]
          })]
        })]
      })
    }

    function nj(UU) {
      let {
        label: jU,
        time: eU,
        now: nU
      } = UU;
      const {
        t: FU,
        selectedLanguage: OU
      } = (0, DU.P)(), pU = new Date(eU);
      let TU = pU.toLocaleDateString();
      if (nU - eU <= 30 * KU.i) {
        const UU = (0, DU.t)(OU.code, "shaderPackListing:timeAgo");
        TU = FU("shaderPackListing:timeAgo", {
          time: (0, KU.$)(UU, eU, nU)
        })
      }
      return (0, oU.jsx)(lU.f, {
        tooltipInner: pU.toLocaleString(),
        children: (0, oU.jsxs)("div", {
          children: [(0, oU.jsx)("dt", {
            children: jU
          }), (0, oU.jsx)("dd", {
            children: TU
          })]
        })
      })
    }
  },
  10343: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1527),
      pU = eU(1435);

    function KU(UU) {
      let {
        item: jU,
        className: eU
      } = UU;
      const {
        t: nU
      } = (0, OU.P)();
      return null === jU.renderId || jU.previewsOutdated ? (0, pU.jsx)("div", {
        className: FU()("ShaderPackPreviewsNotice", eU),
        children: (0, pU.jsx)("span", {
          children: nU(null === jU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10357: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(8079),
      pU = eU(1527),
      KU = eU(8070),
      TU = eU(1435);

    function wU(UU) {
      let {
        selected: jU,
        onSelect: eU,
        imageUrl: nU
      } = UU;
      const {
        t: wU
      } = (0, pU.P)();
      return (0, TU.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: OU.D.map((UU => {
          const OU = nU(UU);
          return (0, TU.jsxs)("button", {
            type: "button",
            "aria-pressed": UU === jU,
            className: FU()("ShaderPackViewOption", {
              Selected: UU === jU
            }),
            onClick: () => {
              eU(UU)
            },
            children: [null !== OU && (0, TU.jsx)("img", {
              src: OU,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, TU.jsx)("span", {
              className: "SmallTextBold",
              children: wU(KU.cb[UU])
            })]
          }, UU)
        }))
      })
    }
  },
  10477: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      d: () => uU
    });
    var nU = eU(70);
    const FU = "data-tab-swipe-ignore",
      OU = {
        [FU]: ""
      },
      pU = 60,
      KU = 2.5,
      TU = 700,
      wU = 24,
      qU = `input, textarea, select, [contenteditable], [${FU}]`;

    function uU(UU, jU, eU) {
      const FU = (0, nU.useRef)(eU);
      FU.current = eU, (0, nU.useEffect)((() => {
        const eU = UU.current;
        if (!jU || null === eU) return;
        let nU = null;
        const OU = UU => {
            nU = null;
            const jU = UU.touches[0];
            1 !== UU.touches.length || !(UU.target instanceof Element) || jU.clientX < wU || jU.clientX > window.innerWidth - wU || null !== UU.target.closest(qU) || (nU = {
              x: jU.clientX,
              y: jU.clientY,
              time: UU.timeStamp,
              target: UU.target
            })
          },
          uU = UU => {
            const jU = nU;
            if (nU = null, null === jU || UU.touches.length > 0 || UU.timeStamp - jU.time > TU) return;
            const OU = UU.changedTouches[0],
              wU = OU.clientX - jU.x,
              qU = OU.clientY - jU.y;
            Math.abs(wU) >= pU && Math.abs(wU) >= KU * Math.abs(qU) && ! function(UU, jU) {
              for (let eU = UU; null !== eU && eU !== jU; eU = eU.parentElement)
                if (eU.scrollWidth > eU.clientWidth + 1) {
                  const UU = getComputedStyle(eU).overflowX;
                  if ("auto" === UU || "scroll" === UU) return !0
                } return !1
            }(jU.target, eU) && FU.current(wU < 0 ? 1 : -1)
          },
          AU = () => {
            nU = null
          };
        return eU.addEventListener("touchstart", OU, {
          passive: !0
        }), eU.addEventListener("touchend", uU, {
          passive: !0
        }), eU.addEventListener("touchcancel", AU, {
          passive: !0
        }), () => {
          eU.removeEventListener("touchstart", OU), eU.removeEventListener("touchend", uU), eU.removeEventListener("touchcancel", AU)
        }
      }), [UU, jU])
    }
  },
  10441: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      h: () => pU
    });
    var nU = eU(70);
    const FU = new WeakMap,
      OU = UU => {
        var jU;
        const eU = UU.closest("[data-pad-slider]");
        return eU && null !== (jU = FU.get(eU)) && void 0 !== jU ? jU : null
      },
      pU = (UU, jU) => {
        const eU = (0, nU.useRef)(jU);
        eU.current = jU, (0, nU.useEffect)((() => {
          if (UU.current) return ((UU, jU) => (FU.set(UU, jU), () => {
            FU.get(UU) === jU && FU.delete(UU)
          }))(UU.current, {
            adjust: UU => {
              eU.current.adjust(UU)
            },
            setFraction: UU => {
              eU.current.setFraction(UU)
            },
            endDrag: () => {
              eU.current.endDrag()
            }
          })
        }), [UU])
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);