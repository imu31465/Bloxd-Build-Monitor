export const id = 134;
export const ids = [134];
export const modules = {
  6009: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => CJ,
      c: () => IJ,
      f: () => tJ,
      h: () => jJ
    });
    var eJ = cJ(45),
      sJ = cJ(6012),
      nJ = cJ(5128),
      WJ = cJ(1440),
      PJ = cJ(4317),
      xJ = cJ(1116),
      FJ = cJ.n(xJ),
      iJ = cJ(1427),
      hJ = cJ(1880),
      SJ = cJ(6030),
      RJ = cJ(1317);

    function CJ(JJ) {
      let {
        label: ZJ,
        onClick: cJ,
        checked: eJ,
        circleInfoText: sJ,
        className: PJ,
        disabled: xJ,
        note: iJ
      } = JJ;
      return (0, RJ.jsxs)("div", {
        "aria-disabled": xJ || void 0,
        "data-pad-focusable": !0,
        className: FJ()("SettingBox CheckboxContainer", {
          [PJ]: PJ,
          SettingBoxDisabled: xJ
        }),
        onClick: () => {
          xJ || cJ(!eJ)
        },
        children: [(0, RJ.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, RJ.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, RJ.jsx)(nJ.b, {
              className: "SettingsCheckbox",
              checked: eJ,
              disabled: xJ,
              onChange: () => {}
            })
          }), (0, RJ.jsxs)("div", {
            className: "CheckboxText",
            children: [ZJ, sJ && (0, RJ.jsx)("span", {
              onClick: JJ => JJ.stopPropagation(),
              children: (0, RJ.jsx)(WJ.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sJ
              })
            })]
          })]
        }), iJ && (0, RJ.jsx)("div", {
          className: "SettingNote",
          children: iJ
        })]
      })
    }

    function tJ(JJ) {
      let {
        name: ZJ,
        onChange: cJ,
        min: sJ,
        max: nJ,
        step: PJ,
        initValue: xJ,
        circleInfoText: iJ,
        format: hJ,
        className: SJ,
        padStep: CJ,
        disabled: tJ = !1,
        selectableMax: gJ,
        cappedNote: pJ,
        note: jJ,
        onChangeComplete: IJ
      } = JJ;
      const [wJ, LJ] = (0, eJ.useState)(xJ), AJ = (0, eJ.useRef)(xJ);
      (0, eJ.useEffect)((() => {
        AJ.current = xJ, LJ(xJ)
      }), [xJ]);
      const bJ = void 0 !== gJ && gJ < nJ,
        EJ = bJ ? {
          "--slider-selectable": (gJ - sJ) / (nJ - sJ)
        } : void 0,
        HJ = bJ && pJ ? pJ : jJ;
      return (0, RJ.jsxs)("div", {
        className: FJ()("SettingBox SettingsSliderDiv", {
          [SJ]: SJ,
          SettingBoxDisabled: tJ,
          SliderCapped: bJ
        }),
        style: EJ,
        children: [(0, RJ.jsxs)("div", {
          className: "SliderText",
          children: [`${ZJ}: ${hJ?hJ(wJ):wJ}`, iJ && (0, RJ.jsx)(WJ.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: iJ
          })]
        }), (0, RJ.jsx)("div", {
          className: "SliderDiv",
          children: (0, RJ.jsx)(qJ, {
            value: wJ,
            min: sJ,
            max: nJ,
            step: PJ,
            onChange: JJ => {
              if (bJ && JJ >= gJ && wJ === gJ) return;
              const ZJ = bJ ? Math.min(JJ, gJ) : JJ;
              AJ.current = ZJ, LJ(ZJ), cJ(ZJ)
            },
            onChangeComplete: IJ && (() => {
              IJ(AJ.current)
            }),
            format: hJ,
            padStep: CJ,
            disabled: tJ
          })
        }), HJ && (0, RJ.jsx)("div", {
          className: "SettingNote",
          children: HJ
        })]
      })
    }
    const gJ = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function pJ(JJ) {
      var ZJ;
      return (null !== (ZJ = String(JJ).split(".")[1]) && void 0 !== ZJ ? ZJ : "").length
    }

    function qJ(JJ) {
      let {
        value: ZJ,
        min: cJ,
        max: nJ,
        step: WJ,
        onChange: PJ,
        orientation: xJ,
        reverse: FJ,
        setIsChanging: iJ,
        tooltip: hJ,
        labels: CJ,
        handleLabel: tJ,
        format: qJ,
        onChangeStart: jJ,
        onChangeComplete: IJ,
        padStep: wJ,
        disabled: LJ = !1
      } = JJ;
      const AJ = (0, eJ.useRef)(null),
        bJ = (0, eJ.useRef)(null);
      (0, eJ.useLayoutEffect)((() => {
        var JJ, ZJ, cJ;
        const eJ = null !== (JJ = null === (ZJ = AJ.current) || void 0 === ZJ ? void 0 : ZJ.querySelector(".rangeslider")) && void 0 !== JJ ? JJ : null;
        null === eJ || void 0 === eJ || eJ.setAttribute("data-pad-slider", ""), null === eJ || void 0 === eJ || eJ.setAttribute("data-pad-focusable", ""), null === eJ || void 0 === eJ || null === (cJ = eJ.querySelector(".rangeslider__handle")) || void 0 === cJ || cJ.setAttribute("data-pad-slider-handle", ""), bJ.current = eJ
      }), []), (0, eJ.useLayoutEffect)((() => {
        var JJ, ZJ;
        LJ ? null === (JJ = bJ.current) || void 0 === JJ || JJ.setAttribute("aria-disabled", "true") : null === (ZJ = bJ.current) || void 0 === ZJ || ZJ.removeAttribute("aria-disabled")
      }), [LJ]);
      const EJ = Math.max(pJ(WJ), pJ(cJ)),
        HJ = JJ => {
          if (JJ >= nJ) return nJ;
          if (JJ <= cJ) return cJ;
          const ZJ = Number((Math.round((JJ - cJ) / WJ) * WJ + cJ).toFixed(EJ));
          return Math.min(nJ, Math.max(cJ, ZJ))
        },
        aJ = (0, eJ.useRef)(IJ);
      aJ.current = IJ, (0, eJ.useEffect)((() => {
        const JJ = AJ.current;
        if (!JJ) return;
        const ZJ = JJ => {
          var ZJ;
          gJ.has(JJ.key) && (null === (ZJ = aJ.current) || void 0 === ZJ || ZJ.call(aJ))
        };
        return JJ.addEventListener("keyup", ZJ), () => {
          JJ.removeEventListener("keyup", ZJ)
        }
      }), []);
      const vJ = (0, eJ.useRef)(!1);
      return (0, SJ.i)(bJ, {
        adjust: JJ => {
          if (LJ) return;
          const eJ = null !== wJ && void 0 !== wJ ? wJ : Math.max(WJ, Math.round((nJ - cJ) / 20 / WJ) * WJ),
            sJ = HJ(ZJ + JJ * eJ * (FJ ? -1 : 1));
          sJ !== ZJ && (null === jJ || void 0 === jJ || jJ(), PJ(sJ), null === IJ || void 0 === IJ || IJ())
        },
        setFraction: JJ => {
          if (LJ) return;
          const eJ = HJ(cJ + (FJ ? 1 - JJ : JJ) * (nJ - cJ));
          eJ !== ZJ && (vJ.current || (vJ.current = !0, null === jJ || void 0 === jJ || jJ()), PJ(eJ))
        },
        endDrag: () => {
          vJ.current && (vJ.current = !1, null === IJ || void 0 === IJ || IJ())
        }
      }), (0, RJ.jsx)("div", {
        ref: AJ,
        style: {
          display: "contents"
        },
        children: (0, RJ.jsx)(sJ.b, {
          value: ZJ,
          min: cJ,
          max: nJ,
          step: WJ,
          onChange: JJ => {
            PJ(HJ(JJ))
          },
          orientation: xJ,
          reverse: FJ,
          tooltip: hJ,
          labels: CJ,
          handleLabel: tJ,
          format: qJ,
          onChangeStart: () => {
            null === jJ || void 0 === jJ || jJ(), null === iJ || void 0 === iJ || iJ(!0)
          },
          onChangeComplete: () => {
            null === iJ || void 0 === iJ || iJ(!1), null === IJ || void 0 === IJ || IJ()
          }
        })
      })
    }
    async function jJ() {
      const JJ = iJ.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await JJ.getResult() && (0, hJ.reloadBloxd)()
    }

    function IJ(JJ) {
      let {
        label: ZJ,
        options: cJ,
        value: eJ,
        onChange: sJ,
        circleInfoText: nJ
      } = JJ;
      return (0, RJ.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, RJ.jsxs)("div", {
          className: "SliderText",
          children: [ZJ, nJ && (0, RJ.jsx)(WJ.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nJ
          })]
        }), (0, RJ.jsx)(PJ.c, {
          ariaLabel: ZJ,
          options: cJ,
          value: eJ,
          onChange: sJ
        })]
      })
    }
  },
  7737: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => UJ
    });
    var eJ = cJ(45),
      sJ = cJ(1623),
      nJ = cJ(7638),
      WJ = cJ(1247),
      PJ = cJ(378),
      xJ = cJ(1646),
      FJ = cJ(1400),
      iJ = cJ(1610),
      hJ = cJ(1536),
      SJ = cJ(1440),
      RJ = cJ(1725),
      CJ = cJ(3768),
      tJ = cJ(3904),
      gJ = cJ(5369),
      pJ = cJ(1138),
      qJ = cJ(1591),
      jJ = cJ(80),
      IJ = cJ(1201);
    const wJ = cJ.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var LJ = cJ(1116),
      AJ = cJ.n(LJ),
      bJ = cJ(1409),
      EJ = cJ(1427),
      HJ = cJ(7630),
      aJ = cJ(1317);
    const vJ = (0, eJ.lazy)((() => Promise.all([cJ.e(128), cJ.e(91), cJ.e(157), cJ.e(156), cJ.e(135), cJ.e(716)]).then((() => cJ(7668))).then((JJ => ({
      default: JJ.ShaderPackPublishForm
    })))));

    function zJ(JJ) {
      let {
        details: ZJ,
        owner: cJ,
        onChanged: sJ
      } = JJ;
      const {
        t: WJ
      } = (0, IJ.y)(), PJ = (0, iJ.useNavigatePreserveSearch)(), {
        userContext: xJ
      } = (0, pJ.b)(), [SJ, RJ] = (0, eJ.useState)(!1), [CJ, tJ] = (0, eJ.useState)(null), [gJ, jJ] = (0, eJ.useState)(!1), {
        packId: wJ,
        name: LJ,
        description: zJ,
        live: QJ
      } = ZJ;
      async function VJ(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sJ;
        RJ(!0), tJ(null);
        try {
          await JJ(), ZJ()
        } catch (cJ) {
          console.error("Failed to change a shader pack", cJ), tJ((0, HJ.A)(cJ, WJ, "shaderPackListing:ownerActionFailed"))
        } finally {
          RJ(!1)
        }
      }
      const GJ = (0, HJ.v)(xJ);
      return (0, aJ.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, aJ.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: WJ("general:manage")
        }), (0, HJ._)(cJ, !(null === QJ || void 0 === QJ || !QJ.renderId), Date.now(), WJ).map((JJ => (0, aJ.jsxs)("div", {
          className: AJ()("ShaderPackOwnerNotice", {
            Warning: "warning" === JJ.tone
          }),
          children: [(0, aJ.jsx)(bJ.e, {
            name: "warning" === JJ.tone ? "triangle-exclamation" : "circle-info"
          }), (0, aJ.jsxs)("div", {
            children: [JJ.text, JJ.detail && (0, aJ.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: JJ.detail
            })]
          })]
        }, JJ.text))), ZJ.ban && (0, aJ.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, aJ.jsx)(bJ.e, {
            name: "ban"
          }), (0, aJ.jsxs)("div", {
            children: ["Banned by ", ZJ.ban.byName, " on ", new Date(ZJ.ban.at).toLocaleString()]
          })]
        }), CJ && (0, aJ.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: CJ
        }), (0, aJ.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, aJ.jsxs)(hJ.X, {
            disabled: SJ,
            onClick: () => {
              !async function() {
                const JJ = await EJ.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: LJ,
                  maxLength: nJ.z,
                  submitText: "general:save",
                  validate: JJ => JJ.trim().length < nJ.C ? WJ("shaderPackListing:nameTooShort", {
                    min: String(nJ.C)
                  }) : null
                }).getResult();
                "notificationTornDown" !== JJ && "submit" === (null === JJ || void 0 === JJ ? void 0 : JJ.type) && JJ.value.trim() !== LJ && await VJ((() => qJ.b.updateShaderPack(xJ, {
                  packId: wJ,
                  name: JJ.value.trim()
                })))
              }()
            },
            children: [(0, aJ.jsx)(bJ.e, {
              name: "pen"
            }), " ", WJ("shaderPackListing:rename")]
          }), (0, aJ.jsxs)(hJ.X, {
            disabled: SJ,
            onClick: () => {
              !async function() {
                const JJ = await EJ.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: zJ,
                  maxLength: nJ.p,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== JJ && "submit" === (null === JJ || void 0 === JJ ? void 0 : JJ.type) && JJ.value.trim() !== zJ && await VJ((() => qJ.b.updateShaderPack(xJ, {
                  packId: wJ,
                  description: JJ.value.trim()
                })))
              }()
            },
            children: [(0, aJ.jsx)(bJ.e, {
              name: "file-lines"
            }), " ", WJ("shaderPackListing:editDescription")]
          }), (0, aJ.jsxs)(hJ.X, {
            disabled: SJ || cJ.isBanned && !cJ.listed,
            onClick: () => {
              VJ((() => qJ.b.updateShaderPack(xJ, {
                packId: wJ,
                listed: !cJ.listed
              })))
            },
            children: [(0, aJ.jsx)(bJ.e, {
              name: cJ.listed ? "eye-slash" : "eye"
            }), " ", WJ(cJ.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !cJ.isBanned && (0, aJ.jsxs)(hJ.e, {
            disabled: SJ,
            onClick: () => {
              jJ(!gJ)
            },
            children: [(0, aJ.jsx)(bJ.e, {
              name: "upload"
            }), " ", WJ("shaderPackListing:uploadVersion")]
          }), (0, aJ.jsxs)(hJ.S, {
            disabled: SJ || cJ.isBanned,
            onClick: () => {
              !async function() {
                !0 === await EJ.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await VJ((() => qJ.b.deleteShaderPack(xJ, wJ)), (() => {
                  PJ(`${HJ.W}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, aJ.jsx)(bJ.e, {
              name: "trash-can"
            }), " ", WJ("general:delete")]
          }), GJ && (0, aJ.jsxs)(hJ.S, {
            disabled: SJ,
            onClick: () => {
              VJ((() => qJ.b.setShaderPackBanned(xJ, wJ, !cJ.isBanned)))
            },
            children: [(0, aJ.jsx)(bJ.e, {
              name: cJ.isBanned ? "circle-check" : "ban"
            }), " ", cJ.isBanned ? "Unban" : "Ban"]
          })]
        }), gJ && (0, aJ.jsx)(eJ.Suspense, {
          fallback: (0, aJ.jsx)(FJ.d, {}),
          children: (0, aJ.jsx)(vJ, {
            existing: {
              packId: wJ,
              name: LJ,
              description: zJ
            },
            onPublished: () => {
              jJ(!1), sJ()
            }
          })
        })]
      })
    }
    var QJ = cJ(56),
      VJ = cJ(2040),
      GJ = cJ(1308),
      kJ = cJ(6030),
      dJ = cJ(1215),
      MJ = cJ(7650),
      YJ = cJ(7646),
      uJ = cJ(7656);

    function OJ(JJ) {
      let {
        item: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, IJ.y)(), [sJ] = (0, MJ.e)(), [WJ, PJ] = (0, eJ.useState)(sJ), [xJ, FJ] = (0, eJ.useState)(!1), [iJ, hJ] = (0, eJ.useState)(!1), {
        s3Url: SJ
      } = dJ.clientSideServerUrls, {
        width: RJ,
        height: CJ
      } = nJ.s.large, tJ = (0, nJ.w)(SJ, ZJ, WJ, "large"), {
        renderVersion: gJ
      } = ZJ;
      return (0, aJ.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, aJ.jsx)(uJ.c, {
          selected: WJ,
          onSelect: JJ => {
            PJ(JJ), FJ(!1)
          },
          imageUrl: JJ => (0, nJ.w)(SJ, ZJ, JJ, "thumb")
        }), (0, aJ.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!xJ && (0, aJ.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === gJ ? void 0 : cJ("shaderPackListing:fullSize"),
            disabled: null === gJ,
            onClick: () => {
              hJ(!0)
            },
            children: [(0, aJ.jsx)("img", {
              src: tJ,
              width: RJ,
              height: CJ,
              alt: cJ(HJ.gb[WJ]),
              draggable: !1
            }), (0, aJ.jsx)(YJ.e, {
              item: ZJ
            })]
          }), !xJ && null !== gJ && (0, aJ.jsxs)(yJ, {
            side: "Right",
            onClick: () => {
              FJ(!0)
            },
            children: [(0, aJ.jsx)(bJ.e, {
              name: "arrows-left-right"
            }), " ", cJ("shaderPackListing:compare")]
          }), xJ && null !== gJ && (0, aJ.jsx)(NJ, {
            item: ZJ,
            packUrl: tJ,
            baselineUrl: (0, nJ.l)(SJ, gJ, WJ, "large")
          }), xJ && (0, aJ.jsx)(yJ, {
            side: "Left",
            onClick: () => {
              FJ(!1)
            },
            children: cJ("shaderPackListing:withPack")
          }), xJ && (0, aJ.jsx)(yJ, {
            side: "Right",
            onClick: () => {
              FJ(!1)
            },
            children: cJ("shaderPackListing:withoutPack")
          })]
        }), iJ && (0, aJ.jsx)(KJ, {
          fullUrl: (0, nJ.w)(SJ, ZJ, WJ, "full"),
          largeUrl: tJ,
          alt: cJ(HJ.gb[WJ]),
          onClose: () => {
            hJ(!1)
          }
        })]
      })
    }

    function KJ(JJ) {
      let {
        fullUrl: ZJ,
        largeUrl: cJ,
        alt: sJ,
        onClose: nJ
      } = JJ;
      const WJ = (0, eJ.useRef)(null);
      return (0, GJ.r)("popup", WJ, nJ), (0, eJ.useEffect)((() => {
        function JJ(JJ) {
          "Escape" === JJ.key && (JJ.stopPropagation(), nJ())
        }
        return window.addEventListener("keydown", JJ, !0), () => {
          window.removeEventListener("keydown", JJ, !0)
        }
      }), [nJ]), (0, QJ.createPortal)((0, aJ.jsxs)("div", {
        ref: WJ,
        className: "ShaderPackFullSize",
        onClick: nJ,
        children: [(0, aJ.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: ZJ,
          alt: sJ,
          draggable: !1,
          style: {
            backgroundImage: `url(${cJ})`
          }
        }), (0, aJ.jsx)(hJ.m, {
          className: "ShaderPackFullSizeClose",
          onClick: nJ
        })]
      }), document.body)
    }
    const lJ = 5;

    function NJ(JJ) {
      let {
        item: ZJ,
        packUrl: cJ,
        baselineUrl: sJ
      } = JJ;
      const {
        t: WJ
      } = (0, IJ.y)(), [PJ, xJ] = (0, eJ.useState)(50), FJ = (0, eJ.useRef)(!1), iJ = (0, eJ.useRef)(null), {
        width: hJ,
        height: SJ
      } = nJ.s.large;

      function RJ(JJ) {
        xJ((ZJ => (0, VJ.d)(ZJ + JJ, 0, 100)))
      }

      function CJ(JJ) {
        const ZJ = JJ.currentTarget.getBoundingClientRect();
        xJ((0, VJ.d)((JJ.clientX - ZJ.left) / ZJ.width * 100, 0, 100))
      }
      return (0, kJ.i)(iJ, {
        adjust: JJ => {
          RJ(JJ * lJ)
        },
        setFraction: JJ => {
          xJ(100 * JJ)
        },
        endDrag: () => {}
      }), (0, aJ.jsxs)("div", {
        ref: iJ,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": WJ("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(PJ),
        style: {
          "--split": `${PJ}%`
        },
        onKeyDown: function(JJ) {
          const ZJ = "ArrowLeft" === JJ.key ? -lJ : "ArrowRight" === JJ.key ? lJ : 0;
          0 !== ZJ && (JJ.preventDefault(), RJ(ZJ))
        },
        onPointerDown: JJ => {
          FJ.current = !0, JJ.currentTarget.setPointerCapture(JJ.pointerId), CJ(JJ)
        },
        onPointerMove: JJ => {
          FJ.current && CJ(JJ)
        },
        onPointerUp: () => {
          FJ.current = !1
        },
        onPointerCancel: () => {
          FJ.current = !1
        },
        children: [(0, aJ.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: sJ,
          width: hJ,
          height: SJ,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${cJ})`
          }
        }), (0, aJ.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, aJ.jsx)("img", {
          className: "ShaderPackComparePack",
          src: cJ,
          width: hJ,
          height: SJ,
          alt: "",
          draggable: !1
        }), (0, aJ.jsx)(YJ.e, {
          item: ZJ,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function yJ(JJ) {
      let {
        side: ZJ,
        onClick: cJ,
        children: eJ
      } = JJ;
      return (0, aJ.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${ZJ}`,
        onClick: cJ,
        children: (0, aJ.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: eJ
        })
      })
    }
    var DJ = cJ(6009),
      BJ = cJ(351),
      rJ = cJ(7729);
    const mJ = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function fJ(JJ) {
      const {
        userContext: ZJ
      } = (0, pJ.b)(), [sJ, nJ] = (0, eJ.useState)(null), [WJ, PJ] = (0, eJ.useState)(!1), [xJ, FJ] = (0, eJ.useState)(!1), [iJ, hJ] = (0, eJ.useState)(null), SJ = null === JJ || void 0 === JJ ? void 0 : JJ.packId, RJ = null === JJ || void 0 === JJ ? void 0 : JJ.sourceHash;
      return (0, eJ.useEffect)((() => {
        if (PJ(!1), hJ(null), void 0 === SJ) return;
        let JJ = !1;
        return Promise.all([(0, jJ.hasUsableWebGpuAdapter)(), (0, rJ.f)()]).then((ZJ => {
          let [cJ, eJ] = ZJ;
          var sJ;
          JJ || (nJ(cJ), PJ((null === eJ || void 0 === eJ || null === (sJ = eJ.listing) || void 0 === sJ ? void 0 : sJ.packId) === SJ && eJ.listing.sourceHash === RJ))
        })).catch((ZJ => {
          console.error("Failed to check whether this shader pack can be used", ZJ), JJ || nJ(!1)
        })), () => {
          JJ = !0
        }
      }), [SJ, RJ]), {
        webGpuUsable: sJ,
        inUse: WJ,
        busy: xJ,
        errorKey: iJ,
        use: () => {
          null !== JJ && async function(JJ) {
            FJ(!0), hJ(null);
            try {
              const {
                installListedShaderPack: eJ
              } = await Promise.all([cJ.e(91), cJ.e(157), cJ.e(136)]).then((() => cJ(42476))), sJ = await eJ({
                packId: JJ.packId,
                sourceHash: JJ.sourceHash,
                name: JJ.name,
                ownerName: JJ.ownerName,
                description: JJ.description
              });
              if ("failed" === sJ.kind) return void hJ(mJ[sJ.reason]);
              PJ(!0), qJ.b.recordShaderPackDownload(ZJ, JJ.packId).catch((JJ => {
                console.error("Failed to count a shader pack's download", JJ)
              })), (0, DJ.h)()
            } catch (eJ) {
              console.error("Failed to use the shader pack", eJ), hJ("shaderPack:unexpectedError")
            } finally {
              FJ(!1)
            }
          }(JJ)
        }
      }
    }

    function XJ(JJ) {
      let {
        packUse: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, IJ.y)(), {
        webGpuUsable: eJ,
        inUse: sJ,
        busy: nJ,
        errorKey: WJ,
        use: PJ
      } = ZJ;
      return (0, aJ.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, aJ.jsxs)(hJ.o, {
          disabled: !0 !== eJ || sJ,
          loading: nJ,
          onClick: PJ,
          children: [(0, aJ.jsx)(bJ.e, {
            name: sJ ? "check" : "download"
          }), " ", cJ(sJ ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), !1 === eJ && (0, aJ.jsx)("div", {
          className: "ShaderPackUseNote",
          children: cJ((0, BJ.o)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), WJ && (0, aJ.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: cJ(WJ)
        })]
      })
    }

    function UJ() {
      var JJ;
      const {
        t: ZJ
      } = (0, IJ.y)(), cJ = (0, iJ.useNavigatePreserveSearch)(), {
        packId: nJ
      } = (0, sJ.y)(), {
        userContext: WJ,
        isUserContextUpdating: PJ
      } = (0, pJ.b)(), [SJ, CJ] = (0, eJ.useState)(null), [tJ, jJ] = (0, eJ.useState)(null), [wJ, LJ] = (0, eJ.useState)(0), AJ = (0, eJ.useRef)(0);

      function bJ() {
        var JJ;
        null !== (JJ = (0, iJ.getPreviousLocation)()) && void 0 !== JJ && JJ.startsWith(HJ.W) ? cJ(-1) : cJ(HJ.W)
      }(0, gJ.c)(bJ), (0, MJ.b)(), (0, eJ.useEffect)((() => {
        if (PJ || void 0 === nJ) return;
        const JJ = ++AJ.current;
        jJ(null), qJ.b.getShaderPack(WJ, nJ).then((ZJ => {
          AJ.current === JJ && CJ(ZJ)
        })).catch((ZJ => {
          AJ.current === JJ && (console.error("Failed to get the shader pack", ZJ), CJ(null), jJ({
            error: ZJ
          }))
        }))
      }), [nJ, WJ, PJ, wJ]);
      const EJ = () => {
          LJ((JJ => JJ + 1))
        },
        vJ = (null === SJ || void 0 === SJ ? void 0 : SJ.packId) === nJ ? SJ : null,
        QJ = (0, MJ.h)(),
        VJ = fJ(null !== (JJ = null === vJ || void 0 === vJ ? void 0 : vJ.live) && void 0 !== JJ ? JJ : null),
        GJ = null !== vJ && void 0 !== vJ && vJ.live ? (0, aJ.jsx)(TJ, {
          item: vJ.live,
          favourites: QJ,
          packUse: VJ
        }) : null;
      return (0, aJ.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== vJ && (0, aJ.jsx)(RJ.d, {
          meta: (0, xJ.V)(vJ.name)
        }), (0, aJ.jsx)(hJ.c, {
          onClick: bJ,
          children: ZJ("shaderPackListing:backToPacks")
        }), null === vJ && null === tJ && (0, aJ.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, aJ.jsx)(FJ.d, {})
        }), null !== tJ && (0, aJ.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, HJ.A)(tJ.error, ZJ, "shaderPackListing:loadPackFailed"), (0, aJ.jsx)(hJ.e, {
            onClick: EJ,
            children: ZJ("general:tryAgain")
          })]
        }), null !== vJ && null === tJ && (0, aJ.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, aJ.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, aJ.jsx)("h1", {
              className: "FullyFancyText",
              children: vJ.name
            }), GJ]
          }), vJ.live && (0, aJ.jsx)(OJ, {
            item: vJ.live
          }), vJ.live && (0, aJ.jsx)(oJ, {
            item: vJ.live,
            ownerPreview: vJ.ownerPreview,
            bloxdhubSlug: vJ.bloxdhubSlug,
            actions: GJ
          }), vJ.owner && (0, aJ.jsx)(zJ, {
            details: vJ,
            owner: vJ.owner,
            onChanged: EJ
          })]
        })]
      })
    }

    function TJ(JJ) {
      let {
        item: ZJ,
        favourites: cJ,
        packUse: eJ
      } = JJ;
      const sJ = cJ.isFavourite(ZJ.packId);
      return (0, aJ.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [jJ.featureFlags.settings.canUseShaderPacks && (0, aJ.jsx)(XJ, {
          packUse: eJ
        }), (0, aJ.jsx)(hJ.z, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            cJ.toggle(ZJ.packId)
          },
          isLiked: !0 === sJ,
          isLoading: null === sJ
        })]
      })
    }

    function oJ(JJ) {
      let {
        item: ZJ,
        ownerPreview: cJ,
        bloxdhubSlug: eJ,
        actions: sJ
      } = JJ;
      const {
        t: PJ
      } = (0, IJ.y)(), xJ = (0, tJ.t)(), FJ = null === eJ ? null : (0, nJ.g)(eJ);
      return (0, aJ.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [ZJ.description && (0, aJ.jsx)("p", {
          className: "ShaderPackDescription",
          children: ZJ.description
        }), (0, aJ.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== cJ || null !== FJ) && (0, aJ.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== cJ ? (0, aJ.jsxs)(aJ.Fragment, {
              children: [(0, aJ.jsx)(CJ.f, {
                playerSocialPreview: cJ,
                showLocation: !1,
                linkToProfile: !0
              }), null !== FJ && (0, aJ.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: FJ,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, aJ.jsx)("img", {
                  src: wJ,
                  alt: nJ.c
                })
              })]
            }) : (0, aJ.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: FJ,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [nJ.c, (0, aJ.jsx)("img", {
                src: wJ,
                alt: ""
              })]
            })
          }), HJ.D.filter((JJ => ZJ.features.includes(JJ))).map((JJ => (0, aJ.jsx)(iJ.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, HJ.O)(JJ),
            children: PJ(HJ.P[JJ])
          }, JJ)))]
        }), sJ, (0, aJ.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, aJ.jsxs)("div", {
            children: [(0, aJ.jsx)("dt", {
              children: PJ("shaderPackListing:downloads")
            }), (0, aJ.jsx)("dd", {
              children: (0, WJ.N)(ZJ.downloads)
            })]
          }), (0, aJ.jsx)(JZ, {
            label: PJ("shaderPackListing:updated"),
            time: ZJ.listedUpdatedAt,
            now: xJ
          }), (0, aJ.jsx)(JZ, {
            label: PJ("shaderPackListing:created"),
            time: ZJ.publishedAt,
            now: xJ
          }), null !== ZJ.gpuCost && (0, aJ.jsxs)("div", {
            children: [(0, aJ.jsx)("dt", {
              children: PJ("shaderPackListing:lag")
            }), (0, aJ.jsx)("dd", {
              children: PJ("shaderPackListing:lagPercent", {
                percent: String((0, HJ.U)(ZJ.gpuCost))
              })
            })]
          }), (0, aJ.jsxs)("div", {
            children: [(0, aJ.jsx)("dt", {
              children: PJ("shaderPackListing:size")
            }), (0, aJ.jsx)("dd", {
              children: PJ("shaderPackListing:sizeValue", {
                kilobytes: String((0, HJ.S)(ZJ.sourceBytes))
              })
            })]
          }), (0, aJ.jsxs)("div", {
            children: [(0, aJ.jsx)("dt", {
              children: PJ("shaderPackListing:files")
            }), (0, aJ.jsx)("dd", {
              children: ZJ.fileCount
            })]
          })]
        })]
      })
    }

    function JZ(JJ) {
      let {
        label: ZJ,
        time: cJ,
        now: eJ
      } = JJ;
      const {
        t: sJ,
        selectedLanguage: nJ
      } = (0, IJ.y)(), WJ = new Date(cJ);
      let xJ = WJ.toLocaleDateString();
      if (eJ - cJ <= 30 * PJ.j) {
        const JJ = (0, IJ.l)(nJ.code, "shaderPackListing:timeAgo");
        xJ = sJ("shaderPackListing:timeAgo", {
          time: (0, PJ.fb)(JJ, cJ, eJ)
        })
      }
      return (0, aJ.jsx)(SJ.e, {
        tooltipInner: WJ.toLocaleString(),
        children: (0, aJ.jsxs)("div", {
          children: [(0, aJ.jsx)("dt", {
            children: ZJ
          }), (0, aJ.jsx)("dd", {
            children: xJ
          })]
        })
      })
    }
  },
  6030: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      i: () => WJ
    });
    var eJ = cJ(45);
    const sJ = new WeakMap,
      nJ = JJ => {
        var ZJ;
        const cJ = JJ.closest("[data-pad-slider]");
        return cJ && null !== (ZJ = sJ.get(cJ)) && void 0 !== ZJ ? ZJ : null
      },
      WJ = (JJ, ZJ) => {
        const cJ = (0, eJ.useRef)(ZJ);
        cJ.current = ZJ, (0, eJ.useEffect)((() => {
          if (JJ.current) return ((JJ, ZJ) => (sJ.set(JJ, ZJ), () => {
            sJ.get(JJ) === ZJ && sJ.delete(JJ)
          }))(JJ.current, {
            adjust: JJ => {
              cJ.current.adjust(JJ)
            },
            setFraction: JJ => {
              cJ.current.setFraction(JJ)
            },
            endDrag: () => {
              cJ.current.endDrag()
            }
          })
        }), [JJ])
      }
  },
  7729: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    var eJ = cJ(31);
    const sJ = "shaderPack";
    async function nJ() {
      var JJ;
      let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (JJ = await eJ.h.getItem(sJ, ZJ)) && void 0 !== JJ ? JJ : null
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);