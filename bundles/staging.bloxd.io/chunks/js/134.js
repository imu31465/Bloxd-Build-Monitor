export const id = 134;
export const ids = [134];
export const modules = {
  5869: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => GX,
      i: () => uX,
      k: () => NX,
      l: () => TX
    });
    var fX = CX(58),
      aX = CX(5878),
      nX = CX(5026),
      AX = CX(1517),
      oX = CX(4226),
      iX = CX(1189),
      LX = CX.n(iX),
      cX = CX(1503),
      dX = CX(1926),
      hX = CX(5903),
      PX = CX(1373);

    function GX(XX) {
      let {
        label: RX,
        onClick: CX,
        checked: fX,
        circleInfoText: aX,
        className: oX,
        disabled: iX,
        note: cX
      } = XX;
      return (0, PX.jsxs)("div", {
        "aria-disabled": iX || void 0,
        "data-pad-focusable": !0,
        className: LX()("SettingBox CheckboxContainer", {
          [oX]: oX,
          SettingBoxDisabled: iX
        }),
        onClick: () => {
          iX || CX(!fX)
        },
        children: [(0, PX.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, PX.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, PX.jsx)(nX.c, {
              className: "SettingsCheckbox",
              checked: fX,
              disabled: iX,
              onChange: () => {}
            })
          }), (0, PX.jsxs)("div", {
            className: "CheckboxText",
            children: [RX, aX && (0, PX.jsx)("span", {
              onClick: XX => XX.stopPropagation(),
              children: (0, PX.jsx)(AX.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aX
              })
            })]
          })]
        }), cX && (0, PX.jsx)("div", {
          className: "SettingNote",
          children: cX
        })]
      })
    }

    function NX(XX) {
      let {
        name: RX,
        onChange: CX,
        min: aX,
        max: nX,
        step: oX,
        initValue: iX,
        circleInfoText: cX,
        format: dX,
        className: hX,
        padStep: GX,
        disabled: NX = !1,
        selectableMax: eX,
        cappedNote: bX,
        note: TX,
        onChangeComplete: uX
      } = XX;
      const [jX, SX] = (0, fX.useState)(iX), zX = (0, fX.useRef)(iX);
      (0, fX.useEffect)((() => {
        zX.current = iX, SX(iX)
      }), [iX]);
      const WX = void 0 !== eX && eX < nX,
        ZX = WX ? {
          "--slider-selectable": (eX - aX) / (nX - aX)
        } : void 0,
        JX = WX && bX ? bX : TX;
      return (0, PX.jsxs)("div", {
        className: LX()("SettingBox SettingsSliderDiv", {
          [hX]: hX,
          SettingBoxDisabled: NX,
          SliderCapped: WX
        }),
        style: ZX,
        children: [(0, PX.jsxs)("div", {
          className: "SliderText",
          children: [`${RX}: ${dX?dX(jX):jX}`, cX && (0, PX.jsx)(AX.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: cX
          })]
        }), (0, PX.jsx)("div", {
          className: "SliderDiv",
          children: (0, PX.jsx)(QX, {
            value: jX,
            min: aX,
            max: nX,
            step: oX,
            onChange: XX => {
              if (WX && XX >= eX && jX === eX) return;
              const RX = WX ? Math.min(XX, eX) : XX;
              zX.current = RX, SX(RX), CX(RX)
            },
            onChangeComplete: uX && (() => {
              uX(zX.current)
            }),
            format: dX,
            padStep: GX,
            disabled: NX
          })
        }), JX && (0, PX.jsx)("div", {
          className: "SettingNote",
          children: JX
        })]
      })
    }
    const eX = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function bX(XX) {
      var RX;
      return (null !== (RX = String(XX).split(".")[1]) && void 0 !== RX ? RX : "").length
    }

    function QX(XX) {
      let {
        value: RX,
        min: CX,
        max: nX,
        step: AX,
        onChange: oX,
        orientation: iX,
        reverse: LX,
        setIsChanging: cX,
        tooltip: dX,
        labels: GX,
        handleLabel: NX,
        format: QX,
        onChangeStart: TX,
        onChangeComplete: uX,
        padStep: jX,
        disabled: SX = !1
      } = XX;
      const zX = (0, fX.useRef)(null),
        WX = (0, fX.useRef)(null);
      (0, fX.useLayoutEffect)((() => {
        var XX, RX, CX;
        const fX = null !== (XX = null === (RX = zX.current) || void 0 === RX ? void 0 : RX.querySelector(".rangeslider")) && void 0 !== XX ? XX : null;
        null === fX || void 0 === fX || fX.setAttribute("data-pad-slider", ""), null === fX || void 0 === fX || fX.setAttribute("data-pad-focusable", ""), null === fX || void 0 === fX || null === (CX = fX.querySelector(".rangeslider__handle")) || void 0 === CX || CX.setAttribute("data-pad-slider-handle", ""), WX.current = fX
      }), []), (0, fX.useLayoutEffect)((() => {
        var XX, RX;
        SX ? null === (XX = WX.current) || void 0 === XX || XX.setAttribute("aria-disabled", "true") : null === (RX = WX.current) || void 0 === RX || RX.removeAttribute("aria-disabled")
      }), [SX]);
      const ZX = Math.max(bX(AX), bX(CX)),
        JX = XX => {
          if (XX >= nX) return nX;
          if (XX <= CX) return CX;
          const RX = Number((Math.round((XX - CX) / AX) * AX + CX).toFixed(ZX));
          return Math.min(nX, Math.max(CX, RX))
        },
        pX = (0, fX.useRef)(uX);
      pX.current = uX, (0, fX.useEffect)((() => {
        const XX = zX.current;
        if (!XX) return;
        const RX = XX => {
          var RX;
          eX.has(XX.key) && (null === (RX = pX.current) || void 0 === RX || RX.call(pX))
        };
        return XX.addEventListener("keyup", RX), () => {
          XX.removeEventListener("keyup", RX)
        }
      }), []);
      const BX = (0, fX.useRef)(!1);
      return (0, hX.e)(WX, {
        adjust: XX => {
          if (SX) return;
          const fX = null !== jX && void 0 !== jX ? jX : Math.max(AX, Math.round((nX - CX) / 20 / AX) * AX),
            aX = JX(RX + XX * fX * (LX ? -1 : 1));
          aX !== RX && (null === TX || void 0 === TX || TX(), oX(aX), null === uX || void 0 === uX || uX())
        },
        setFraction: XX => {
          if (SX) return;
          const fX = JX(CX + (LX ? 1 - XX : XX) * (nX - CX));
          fX !== RX && (BX.current || (BX.current = !0, null === TX || void 0 === TX || TX()), oX(fX))
        },
        endDrag: () => {
          BX.current && (BX.current = !1, null === uX || void 0 === uX || uX())
        }
      }), (0, PX.jsx)("div", {
        ref: zX,
        style: {
          display: "contents"
        },
        children: (0, PX.jsx)(aX.c, {
          value: RX,
          min: CX,
          max: nX,
          step: AX,
          onChange: XX => {
            oX(JX(XX))
          },
          orientation: iX,
          reverse: LX,
          tooltip: dX,
          labels: GX,
          handleLabel: NX,
          format: QX,
          onChangeStart: () => {
            null === TX || void 0 === TX || TX(), null === cX || void 0 === cX || cX(!0)
          },
          onChangeComplete: () => {
            null === cX || void 0 === cX || cX(!1), null === uX || void 0 === uX || uX()
          }
        })
      })
    }
    async function TX() {
      const XX = cX.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await XX.getResult() && (0, dX.reloadBloxd)()
    }

    function uX(XX) {
      let {
        label: RX,
        options: CX,
        value: fX,
        onChange: aX,
        circleInfoText: nX
      } = XX;
      return (0, PX.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, PX.jsxs)("div", {
          className: "SliderText",
          children: [RX, nX && (0, PX.jsx)(AX.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nX
          })]
        }), (0, PX.jsx)(oX.c, {
          ariaLabel: RX,
          options: CX,
          value: fX,
          onChange: aX
        })]
      })
    }
  },
  7645: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => EX
    });
    var fX = CX(58),
      aX = CX(1676),
      nX = CX(7536),
      AX = CX(1314),
      oX = CX(395),
      iX = CX(1699),
      LX = CX(1479),
      cX = CX(1665),
      dX = CX(1590),
      hX = CX(1517),
      PX = CX(1781),
      GX = CX(3702),
      NX = CX(3829),
      eX = CX(5248),
      bX = CX(1213),
      QX = CX(1649),
      TX = CX(104),
      uX = CX(1275);
    const jX = CX.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var SX = CX(1189),
      zX = CX.n(SX),
      WX = CX(1482),
      ZX = CX(1503),
      JX = CX(7529),
      pX = CX(1373);
    const BX = (0, fX.lazy)((() => Promise.all([CX.e(128), CX.e(91), CX.e(157), CX.e(156), CX.e(135), CX.e(716)]).then((() => CX(7566))).then((XX => ({
      default: XX.ShaderPackPublishForm
    })))));

    function VX(XX) {
      let {
        details: RX,
        owner: CX,
        onChanged: aX
      } = XX;
      const {
        t: AX
      } = (0, uX.E)(), oX = (0, cX.useNavigatePreserveSearch)(), {
        userContext: iX
      } = (0, bX.e)(), [hX, PX] = (0, fX.useState)(!1), [GX, NX] = (0, fX.useState)(null), [eX, TX] = (0, fX.useState)(!1), {
        packId: jX,
        name: SX,
        description: VX,
        live: MX
      } = RX;
      async function UX(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX;
        PX(!0), NX(null);
        try {
          await XX(), RX()
        } catch (CX) {
          console.error("Failed to change a shader pack", CX), NX((0, JX.q)(CX, AX, "shaderPackListing:ownerActionFailed"))
        } finally {
          PX(!1)
        }
      }
      const FX = (0, JX.l)(iX);
      return (0, pX.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, pX.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: AX("general:manage")
        }), (0, JX.M)(CX, !(null === MX || void 0 === MX || !MX.renderId), Date.now(), AX).map((XX => (0, pX.jsxs)("div", {
          className: zX()("ShaderPackOwnerNotice", {
            Warning: "warning" === XX.tone
          }),
          children: [(0, pX.jsx)(WX.c, {
            name: "warning" === XX.tone ? "triangle-exclamation" : "circle-info"
          }), (0, pX.jsxs)("div", {
            children: [XX.text, XX.detail && (0, pX.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: XX.detail
            })]
          })]
        }, XX.text))), RX.ban && (0, pX.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, pX.jsx)(WX.c, {
            name: "ban"
          }), (0, pX.jsxs)("div", {
            children: ["Banned by ", RX.ban.byName, " on ", new Date(RX.ban.at).toLocaleString()]
          })]
        }), GX && (0, pX.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: GX
        }), (0, pX.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, pX.jsxs)(dX.R, {
            disabled: hX,
            onClick: () => {
              !async function() {
                const XX = await ZX.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: SX,
                  maxLength: nX.D,
                  submitText: "general:save",
                  validate: XX => XX.trim().length < nX.H ? AX("shaderPackListing:nameTooShort", {
                    min: String(nX.H)
                  }) : null
                }).getResult();
                "notificationTornDown" !== XX && "submit" === (null === XX || void 0 === XX ? void 0 : XX.type) && XX.value.trim() !== SX && await UX((() => QX.b.updateShaderPack(iX, {
                  packId: jX,
                  name: XX.value.trim()
                })))
              }()
            },
            children: [(0, pX.jsx)(WX.c, {
              name: "pen"
            }), " ", AX("shaderPackListing:rename")]
          }), (0, pX.jsxs)(dX.R, {
            disabled: hX,
            onClick: () => {
              !async function() {
                const XX = await ZX.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: VX,
                  maxLength: nX.t,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== XX && "submit" === (null === XX || void 0 === XX ? void 0 : XX.type) && XX.value.trim() !== VX && await UX((() => QX.b.updateShaderPack(iX, {
                  packId: jX,
                  description: XX.value.trim()
                })))
              }()
            },
            children: [(0, pX.jsx)(WX.c, {
              name: "file-lines"
            }), " ", AX("shaderPackListing:editDescription")]
          }), (0, pX.jsxs)(dX.R, {
            disabled: hX || CX.isBanned && !CX.listed,
            onClick: () => {
              UX((() => QX.b.updateShaderPack(iX, {
                packId: jX,
                listed: !CX.listed
              })))
            },
            children: [(0, pX.jsx)(WX.c, {
              name: CX.listed ? "eye-slash" : "eye"
            }), " ", AX(CX.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !CX.isBanned && (0, pX.jsxs)(dX.d, {
            disabled: hX,
            onClick: () => {
              TX(!eX)
            },
            children: [(0, pX.jsx)(WX.c, {
              name: "upload"
            }), " ", AX("shaderPackListing:uploadVersion")]
          }), (0, pX.jsxs)(dX.K, {
            disabled: hX || CX.isBanned,
            onClick: () => {
              !async function() {
                !0 === await ZX.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await UX((() => QX.b.deleteShaderPack(iX, jX)), (() => {
                  oX(`${JX.L}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, pX.jsx)(WX.c, {
              name: "trash-can"
            }), " ", AX("general:delete")]
          }), FX && (0, pX.jsxs)(dX.K, {
            disabled: hX,
            onClick: () => {
              UX((() => QX.b.setShaderPackBanned(iX, jX, !CX.isBanned)))
            },
            children: [(0, pX.jsx)(WX.c, {
              name: CX.isBanned ? "circle-check" : "ban"
            }), " ", CX.isBanned ? "Unban" : "Ban"]
          })]
        }), eX && (0, pX.jsx)(fX.Suspense, {
          fallback: (0, pX.jsx)(LX.c, {}),
          children: (0, pX.jsx)(BX, {
            existing: {
              packId: jX,
              name: SX,
              description: VX
            },
            onPublished: () => {
              TX(!1), aX()
            }
          })
        })]
      })
    }
    var MX = CX(82),
      UX = CX(2110),
      FX = CX(1356),
      xX = CX(5903),
      yX = CX(1288),
      kX = CX(7553),
      mX = CX(7544),
      vX = CX(7561);

    function KX(XX) {
      let {
        item: RX
      } = XX;
      const {
        t: CX
      } = (0, uX.E)(), [aX] = (0, kX.h)(), [AX, oX] = (0, fX.useState)(aX), [iX, LX] = (0, fX.useState)(!1), [cX, dX] = (0, fX.useState)(!1), {
        s3Url: hX
      } = yX.clientSideServerUrls, {
        width: PX,
        height: GX
      } = nX.w.large, NX = (0, nX.A)(hX, RX, AX, "large"), {
        renderVersion: eX
      } = RX;
      return (0, pX.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, pX.jsx)(vX.d, {
          selected: AX,
          onSelect: XX => {
            oX(XX), LX(!1)
          },
          imageUrl: XX => (0, nX.A)(hX, RX, XX, "thumb")
        }), (0, pX.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!iX && (0, pX.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === eX ? void 0 : CX("shaderPackListing:fullSize"),
            disabled: null === eX,
            onClick: () => {
              dX(!0)
            },
            children: [(0, pX.jsx)("img", {
              src: NX,
              width: PX,
              height: GX,
              alt: CX(JX.T[AX]),
              draggable: !1
            }), (0, pX.jsx)(mX.b, {
              item: RX
            })]
          }), !iX && null !== eX && (0, pX.jsxs)(DX, {
            side: "Right",
            onClick: () => {
              LX(!0)
            },
            children: [(0, pX.jsx)(WX.c, {
              name: "arrows-left-right"
            }), " ", CX("shaderPackListing:compare")]
          }), iX && null !== eX && (0, pX.jsx)(YX, {
            item: RX,
            packUrl: NX,
            baselineUrl: (0, nX.q)(hX, eX, AX, "large")
          }), iX && (0, pX.jsx)(DX, {
            side: "Left",
            onClick: () => {
              LX(!1)
            },
            children: CX("shaderPackListing:withPack")
          }), iX && (0, pX.jsx)(DX, {
            side: "Right",
            onClick: () => {
              LX(!1)
            },
            children: CX("shaderPackListing:withoutPack")
          })]
        }), cX && (0, pX.jsx)(qX, {
          fullUrl: (0, nX.A)(hX, RX, AX, "full"),
          largeUrl: NX,
          alt: CX(JX.T[AX]),
          onClose: () => {
            dX(!1)
          }
        })]
      })
    }

    function qX(XX) {
      let {
        fullUrl: RX,
        largeUrl: CX,
        alt: aX,
        onClose: nX
      } = XX;
      const AX = (0, fX.useRef)(null);
      return (0, FX.q)("popup", AX, nX), (0, fX.useEffect)((() => {
        function XX(XX) {
          "Escape" === XX.key && (XX.stopPropagation(), nX())
        }
        return window.addEventListener("keydown", XX, !0), () => {
          window.removeEventListener("keydown", XX, !0)
        }
      }), [nX]), (0, MX.createPortal)((0, pX.jsxs)("div", {
        ref: AX,
        className: "ShaderPackFullSize",
        onClick: nX,
        children: [(0, pX.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: RX,
          alt: aX,
          draggable: !1,
          style: {
            backgroundImage: `url(${CX})`
          }
        }), (0, pX.jsx)(dX.j, {
          className: "ShaderPackFullSizeClose",
          onClick: nX
        })]
      }), document.body)
    }
    const lX = 5;

    function YX(XX) {
      let {
        item: RX,
        packUrl: CX,
        baselineUrl: aX
      } = XX;
      const {
        t: AX
      } = (0, uX.E)(), [oX, iX] = (0, fX.useState)(50), LX = (0, fX.useRef)(!1), cX = (0, fX.useRef)(null), {
        width: dX,
        height: hX
      } = nX.w.large;

      function PX(XX) {
        iX((RX => (0, UX.g)(RX + XX, 0, 100)))
      }

      function GX(XX) {
        const RX = XX.currentTarget.getBoundingClientRect();
        iX((0, UX.g)((XX.clientX - RX.left) / RX.width * 100, 0, 100))
      }
      return (0, xX.e)(cX, {
        adjust: XX => {
          PX(XX * lX)
        },
        setFraction: XX => {
          iX(100 * XX)
        },
        endDrag: () => {}
      }), (0, pX.jsxs)("div", {
        ref: cX,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": AX("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(oX),
        style: {
          "--split": `${oX}%`
        },
        onKeyDown: function(XX) {
          const RX = "ArrowLeft" === XX.key ? -lX : "ArrowRight" === XX.key ? lX : 0;
          0 !== RX && (XX.preventDefault(), PX(RX))
        },
        onPointerDown: XX => {
          LX.current = !0, XX.currentTarget.setPointerCapture(XX.pointerId), GX(XX)
        },
        onPointerMove: XX => {
          LX.current && GX(XX)
        },
        onPointerUp: () => {
          LX.current = !1
        },
        onPointerCancel: () => {
          LX.current = !1
        },
        children: [(0, pX.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: aX,
          width: dX,
          height: hX,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${CX})`
          }
        }), (0, pX.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, pX.jsx)("img", {
          className: "ShaderPackComparePack",
          src: CX,
          width: dX,
          height: hX,
          alt: "",
          draggable: !1
        }), (0, pX.jsx)(mX.b, {
          item: RX,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function DX(XX) {
      let {
        side: RX,
        onClick: CX,
        children: fX
      } = XX;
      return (0, pX.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${RX}`,
        onClick: CX,
        children: (0, pX.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: fX
        })
      })
    }
    var IX = CX(5869),
      wX = CX(369),
      HX = CX(7642);
    const sX = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function OX(XX) {
      const {
        userContext: RX
      } = (0, bX.e)(), [aX, nX] = (0, fX.useState)(null), [AX, oX] = (0, fX.useState)(!1), [iX, LX] = (0, fX.useState)(!1), [cX, dX] = (0, fX.useState)(null), hX = null === XX || void 0 === XX ? void 0 : XX.packId, PX = null === XX || void 0 === XX ? void 0 : XX.sourceHash;
      return (0, fX.useEffect)((() => {
        if (oX(!1), dX(null), void 0 === hX) return;
        let XX = !1;
        return Promise.all([(0, TX.hasUsableWebGpuAdapter)(), (0, HX.f)()]).then((RX => {
          let [CX, fX] = RX;
          var aX;
          XX || (nX(CX), oX((null === fX || void 0 === fX || null === (aX = fX.listing) || void 0 === aX ? void 0 : aX.packId) === hX && fX.listing.sourceHash === PX))
        })).catch((RX => {
          console.error("Failed to check whether this shader pack can be used", RX), XX || nX(!1)
        })), () => {
          XX = !0
        }
      }), [hX, PX]), {
        webGpuUsable: aX,
        inUse: AX,
        busy: iX,
        errorKey: cX,
        use: () => {
          null !== XX && async function(XX) {
            LX(!0), dX(null);
            try {
              const {
                installListedShaderPack: fX
              } = await Promise.all([CX.e(91), CX.e(157), CX.e(136)]).then((() => CX(42472))), aX = await fX({
                packId: XX.packId,
                sourceHash: XX.sourceHash,
                name: XX.name,
                ownerName: XX.ownerName,
                description: XX.description
              });
              if ("failed" === aX.kind) return void dX(sX[aX.reason]);
              oX(!0), QX.b.recordShaderPackDownload(RX, XX.packId).catch((XX => {
                console.error("Failed to count a shader pack's download", XX)
              })), (0, IX.l)()
            } catch (fX) {
              console.error("Failed to use the shader pack", fX), dX("shaderPack:unexpectedError")
            } finally {
              LX(!1)
            }
          }(XX)
        }
      }
    }

    function gX(XX) {
      let {
        packUse: RX
      } = XX;
      const {
        t: CX
      } = (0, uX.E)(), {
        webGpuUsable: fX,
        inUse: aX,
        busy: nX,
        errorKey: AX,
        use: oX
      } = RX;
      return (0, pX.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, pX.jsxs)(dX.n, {
          disabled: !0 !== fX || aX,
          loading: nX,
          onClick: oX,
          children: [(0, pX.jsx)(WX.c, {
            name: aX ? "check" : "download"
          }), " ", CX(aX ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), !1 === fX && (0, pX.jsx)("div", {
          className: "ShaderPackUseNote",
          children: CX((0, wX.h)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), AX && (0, pX.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: CX(AX)
        })]
      })
    }

    function EX() {
      var XX;
      const {
        t: RX
      } = (0, uX.E)(), CX = (0, cX.useNavigatePreserveSearch)(), {
        packId: nX
      } = (0, aX.x)(), {
        userContext: AX,
        isUserContextUpdating: oX
      } = (0, bX.e)(), [hX, GX] = (0, fX.useState)(null), [NX, TX] = (0, fX.useState)(null), [jX, SX] = (0, fX.useState)(0), zX = (0, fX.useRef)(0);

      function WX() {
        var XX;
        null !== (XX = (0, cX.getPreviousLocation)()) && void 0 !== XX && XX.startsWith(JX.L) ? CX(-1) : CX(JX.L)
      }(0, eX.b)(WX), (0, kX.b)(), (0, fX.useEffect)((() => {
        if (oX || void 0 === nX) return;
        const XX = ++zX.current;
        TX(null), QX.b.getShaderPack(AX, nX).then((RX => {
          zX.current === XX && GX(RX)
        })).catch((RX => {
          zX.current === XX && (console.error("Failed to get the shader pack", RX), GX(null), TX({
            error: RX
          }))
        }))
      }), [nX, AX, oX, jX]);
      const ZX = () => {
          SX((XX => XX + 1))
        },
        BX = (null === hX || void 0 === hX ? void 0 : hX.packId) === nX ? hX : null,
        MX = (0, kX.l)(),
        UX = OX(null !== (XX = null === BX || void 0 === BX ? void 0 : BX.live) && void 0 !== XX ? XX : null),
        FX = null !== BX && void 0 !== BX && BX.live ? (0, pX.jsx)(tX, {
          item: BX.live,
          favourites: MX,
          packUse: UX
        }) : null;
      return (0, pX.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== BX && (0, pX.jsx)(PX.d, {
          meta: (0, iX.ab)(BX.name)
        }), (0, pX.jsx)(dX.b, {
          onClick: WX,
          children: RX("shaderPackListing:backToPacks")
        }), null === BX && null === NX && (0, pX.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, pX.jsx)(LX.c, {})
        }), null !== NX && (0, pX.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, JX.q)(NX.error, RX, "shaderPackListing:loadPackFailed"), (0, pX.jsx)(dX.d, {
            onClick: ZX,
            children: RX("general:tryAgain")
          })]
        }), null !== BX && null === NX && (0, pX.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, pX.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, pX.jsx)("h1", {
              className: "FullyFancyText",
              children: BX.name
            }), FX]
          }), BX.live && (0, pX.jsx)(KX, {
            item: BX.live
          }), BX.live && (0, pX.jsx)(rX, {
            item: BX.live,
            ownerPreview: BX.ownerPreview,
            bloxdhubSlug: BX.bloxdhubSlug,
            actions: FX
          }), BX.owner && (0, pX.jsx)(VX, {
            details: BX,
            owner: BX.owner,
            onChanged: ZX
          })]
        })]
      })
    }

    function tX(XX) {
      let {
        item: RX,
        favourites: CX,
        packUse: fX
      } = XX;
      const aX = CX.isFavourite(RX.packId);
      return (0, pX.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [TX.featureFlags.settings.canUseShaderPacks && (0, pX.jsx)(gX, {
          packUse: fX
        }), (0, pX.jsx)(dX.u, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            CX.toggle(RX.packId)
          },
          isLiked: !0 === aX,
          isLoading: null === aX
        })]
      })
    }

    function rX(XX) {
      let {
        item: RX,
        ownerPreview: CX,
        bloxdhubSlug: fX,
        actions: aX
      } = XX;
      const {
        t: oX
      } = (0, uX.E)(), iX = (0, NX.t)(), LX = null === fX ? null : (0, nX.h)(fX);
      return (0, pX.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [RX.description && (0, pX.jsx)("p", {
          className: "ShaderPackDescription",
          children: RX.description
        }), (0, pX.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== CX || null !== LX) && (0, pX.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== CX ? (0, pX.jsxs)(pX.Fragment, {
              children: [(0, pX.jsx)(GX.h, {
                playerSocialPreview: CX,
                showLocation: !1,
                linkToProfile: !0
              }), null !== LX && (0, pX.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: LX,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, pX.jsx)("img", {
                  src: jX,
                  alt: nX.d
                })
              })]
            }) : (0, pX.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: LX,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [nX.d, (0, pX.jsx)("img", {
                src: jX,
                alt: ""
              })]
            })
          }), JX.t.filter((XX => RX.features.includes(XX))).map((XX => (0, pX.jsx)(cX.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, JX.D)(XX),
            children: oX(JX.G[XX])
          }, XX)))]
        }), aX, (0, pX.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, pX.jsxs)("div", {
            children: [(0, pX.jsx)("dt", {
              children: oX("shaderPackListing:downloads")
            }), (0, pX.jsx)("dd", {
              children: (0, AX.H)(RX.downloads)
            })]
          }), (0, pX.jsx)(XR, {
            label: oX("shaderPackListing:updated"),
            time: RX.listedUpdatedAt,
            now: iX
          }), (0, pX.jsx)(XR, {
            label: oX("shaderPackListing:created"),
            time: RX.publishedAt,
            now: iX
          }), null !== RX.gpuCost && (0, pX.jsxs)("div", {
            children: [(0, pX.jsx)("dt", {
              children: oX("shaderPackListing:lag")
            }), (0, pX.jsx)("dd", {
              children: oX("shaderPackListing:lagPercent", {
                percent: String((0, JX.J)(RX.gpuCost))
              })
            })]
          }), (0, pX.jsxs)("div", {
            children: [(0, pX.jsx)("dt", {
              children: oX("shaderPackListing:size")
            }), (0, pX.jsx)("dd", {
              children: oX("shaderPackListing:sizeValue", {
                kilobytes: String((0, JX.I)(RX.sourceBytes))
              })
            })]
          }), (0, pX.jsxs)("div", {
            children: [(0, pX.jsx)("dt", {
              children: oX("shaderPackListing:files")
            }), (0, pX.jsx)("dd", {
              children: RX.fileCount
            })]
          })]
        })]
      })
    }

    function XR(XX) {
      let {
        label: RX,
        time: CX,
        now: fX
      } = XX;
      const {
        t: aX,
        selectedLanguage: nX
      } = (0, uX.E)(), AX = new Date(CX);
      let iX = AX.toLocaleDateString();
      if (fX - CX <= 30 * oX.k) {
        const XX = (0, uX.p)(nX.code, "shaderPackListing:timeAgo");
        iX = aX("shaderPackListing:timeAgo", {
          time: (0, oX.qb)(XX, CX, fX)
        })
      }
      return (0, pX.jsx)(hX.e, {
        tooltipInner: AX.toLocaleString(),
        children: (0, pX.jsxs)("div", {
          children: [(0, pX.jsx)("dt", {
            children: RX
          }), (0, pX.jsx)("dd", {
            children: iX
          })]
        })
      })
    }
  },
  5903: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      e: () => AX
    });
    var fX = CX(58);
    const aX = new WeakMap,
      nX = XX => {
        var RX;
        const CX = XX.closest("[data-pad-slider]");
        return CX && null !== (RX = aX.get(CX)) && void 0 !== RX ? RX : null
      },
      AX = (XX, RX) => {
        const CX = (0, fX.useRef)(RX);
        CX.current = RX, (0, fX.useEffect)((() => {
          if (XX.current) return ((XX, RX) => (aX.set(XX, RX), () => {
            aX.get(XX) === RX && aX.delete(XX)
          }))(XX.current, {
            adjust: XX => {
              CX.current.adjust(XX)
            },
            setFraction: XX => {
              CX.current.setFraction(XX)
            },
            endDrag: () => {
              CX.current.endDrag()
            }
          })
        }), [XX])
      }
  },
  7642: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX
    });
    var fX = CX(34);
    const aX = "shaderPack";
    async function nX() {
      var XX;
      let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (XX = await fX.g.getItem(aX, RX)) && void 0 !== XX ? XX : null
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);