export const id = 132;
export const ids = [132];
export const modules = {
  6274: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF,
      f: () => DF,
      g: () => sF,
      j: () => RF
    });
    var HF = pF(51),
      oF = pF(6277),
      vF = pF(5463),
      WF = pF(1587),
      tF = pF(4474),
      KF = pF(1233),
      zF = pF.n(KF),
      CF = pF(1571),
      qF = pF(2007),
      gF = pF(6299),
      iF = pF(1429);

    function lF(FF) {
      let {
        label: jF,
        onClick: pF,
        checked: HF,
        circleInfoText: oF,
        className: tF,
        disabled: KF,
        note: CF
      } = FF;
      return (0, iF.jsxs)("div", {
        "aria-disabled": KF || void 0,
        "data-pad-focusable": !0,
        className: zF()("SettingBox CheckboxContainer", {
          [tF]: tF,
          SettingBoxDisabled: KF
        }),
        onClick: () => {
          KF || pF(!HF)
        },
        children: [(0, iF.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, iF.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, iF.jsx)(vF.e, {
              className: "SettingsCheckbox",
              checked: HF,
              disabled: KF,
              onChange: () => {}
            })
          }), (0, iF.jsxs)("div", {
            className: "CheckboxText",
            children: [jF, oF && (0, iF.jsx)("span", {
              onClick: FF => FF.stopPropagation(),
              children: (0, iF.jsx)(WF.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: oF
              })
            })]
          })]
        }), CF && (0, iF.jsx)("div", {
          className: "SettingNote",
          children: CF
        })]
      })
    }

    function sF(FF) {
      let {
        name: jF,
        onChange: pF,
        min: oF,
        max: vF,
        step: tF,
        initValue: KF,
        circleInfoText: CF,
        format: qF,
        className: gF,
        padStep: lF,
        disabled: sF = !1,
        selectableMax: ZF,
        cappedNote: yF,
        note: RF,
        onChangeComplete: DF,
        labelAction: hF
      } = FF;
      const [bF, OF] = (0, HF.useState)(KF), YF = (0, HF.useRef)(KF);
      (0, HF.useEffect)((() => {
        YF.current = KF, OF(KF)
      }), [KF]);
      const XF = void 0 !== ZF && ZF < vF,
        QF = XF ? {
          "--slider-selectable": (ZF - oF) / (vF - oF)
        } : void 0,
        mF = XF && yF ? yF : RF,
        IF = (0, iF.jsxs)("div", {
          className: "SliderText",
          children: [`${jF}: ${qF?qF(bF):bF}`, CF && (0, iF.jsx)(WF.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: CF
          })]
        });
      return (0, iF.jsxs)("div", {
        className: zF()("SettingBox SettingsSliderDiv", {
          [gF]: gF,
          SettingBoxDisabled: sF,
          SliderCapped: XF
        }),
        style: QF,
        children: [void 0 === hF && IF, void 0 !== hF && (0, iF.jsxs)("div", {
          className: "SliderHeader",
          children: [IF, hF]
        }), (0, iF.jsx)("div", {
          className: "SliderDiv",
          children: (0, iF.jsx)(JF, {
            value: bF,
            min: oF,
            max: vF,
            step: tF,
            onChange: FF => {
              if (XF && FF >= ZF && bF === ZF) return;
              const jF = XF ? Math.min(FF, ZF) : FF;
              YF.current = jF, OF(jF), pF(jF)
            },
            onChangeComplete: DF && (() => {
              DF(YF.current)
            }),
            format: qF,
            padStep: lF,
            disabled: sF
          })
        }), mF && (0, iF.jsx)("div", {
          className: "SettingNote",
          children: mF
        })]
      })
    }
    const ZF = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function yF(FF) {
      var jF;
      return (null !== (jF = String(FF).split(".")[1]) && void 0 !== jF ? jF : "").length
    }

    function JF(FF) {
      let {
        value: jF,
        min: pF,
        max: vF,
        step: WF,
        onChange: tF,
        orientation: KF,
        reverse: zF,
        setIsChanging: CF,
        tooltip: qF,
        labels: lF,
        handleLabel: sF,
        format: JF,
        onChangeStart: RF,
        onChangeComplete: DF,
        padStep: hF,
        disabled: bF = !1
      } = FF;
      const OF = (0, HF.useRef)(null),
        YF = (0, HF.useRef)(null);
      (0, HF.useLayoutEffect)((() => {
        var FF, jF, pF;
        const HF = null !== (FF = null === (jF = OF.current) || void 0 === jF ? void 0 : jF.querySelector(".rangeslider")) && void 0 !== FF ? FF : null;
        null === HF || void 0 === HF || HF.setAttribute("data-pad-slider", ""), null === HF || void 0 === HF || HF.setAttribute("data-pad-focusable", ""), null === HF || void 0 === HF || null === (pF = HF.querySelector(".rangeslider__handle")) || void 0 === pF || pF.setAttribute("data-pad-slider-handle", ""), YF.current = HF
      }), []), (0, HF.useLayoutEffect)((() => {
        var FF, jF;
        bF ? null === (FF = YF.current) || void 0 === FF || FF.setAttribute("aria-disabled", "true") : null === (jF = YF.current) || void 0 === jF || jF.removeAttribute("aria-disabled")
      }), [bF]);
      const XF = Math.max(yF(WF), yF(pF)),
        QF = FF => {
          if (FF >= vF) return vF;
          if (FF <= pF) return pF;
          const jF = Number((Math.round((FF - pF) / WF) * WF + pF).toFixed(XF));
          return Math.min(vF, Math.max(pF, jF))
        },
        mF = (0, HF.useRef)(DF);
      mF.current = DF, (0, HF.useEffect)((() => {
        const FF = OF.current;
        if (!FF) return;
        const jF = FF => {
          var jF;
          ZF.has(FF.key) && (null === (jF = mF.current) || void 0 === jF || jF.call(mF))
        };
        return FF.addEventListener("keyup", jF), () => {
          FF.removeEventListener("keyup", jF)
        }
      }), []);
      const IF = (0, HF.useRef)(null),
        MF = (0, HF.useRef)((() => {}));
      MF.current = () => {
        null === CF || void 0 === CF || CF(!1), null === DF || void 0 === DF || DF()
      }, (0, HF.useLayoutEffect)((() => {
        const FF = IF.current,
          jF = OF.current;
        let pF = !1;
        const HF = () => {
            FF.state.active && FF.handleEnd()
          },
          oF = FF => {
            pF = Array.from(FF.touches).some((FF => FF.target instanceof Node && jF.contains(FF.target))), "touchcancel" !== FF.type || pF || HF()
          },
          vF = () => {
            pF || document.hasFocus() || HF()
          },
          WF = FF => {
            pF || FF.buttons !== 1 << [0, 2, 1][FF.button] || HF()
          };
        return jF.addEventListener("touchstart", oF, !0), jF.addEventListener("touchend", oF, !0), jF.addEventListener("touchcancel", oF, !0), window.addEventListener("blur", vF), document.addEventListener("mousedown", WF, !0), () => {
          jF.removeEventListener("touchstart", oF, !0), jF.removeEventListener("touchend", oF, !0), jF.removeEventListener("touchcancel", oF, !0), window.removeEventListener("blur", vF), document.removeEventListener("mousedown", WF, !0), document.removeEventListener("mousemove", FF.handleDrag), document.removeEventListener("mouseup", FF.handleEnd), FF.state.active && MF.current()
        }
      }), []);
      const TF = (0, HF.useRef)(!1);
      return (0, gF.i)(YF, {
        adjust: FF => {
          if (bF) return;
          const HF = null !== hF && void 0 !== hF ? hF : Math.max(WF, Math.round((vF - pF) / 20 / WF) * WF),
            oF = QF(jF + FF * HF * (zF ? -1 : 1));
          oF !== jF && (null === RF || void 0 === RF || RF(), tF(oF), null === DF || void 0 === DF || DF())
        },
        setFraction: FF => {
          if (bF) return;
          const HF = QF(pF + (zF ? 1 - FF : FF) * (vF - pF));
          HF !== jF && (TF.current || (TF.current = !0, null === RF || void 0 === RF || RF()), tF(HF))
        },
        endDrag: () => {
          TF.current && (TF.current = !1, null === DF || void 0 === DF || DF())
        }
      }), (0, iF.jsx)("div", {
        ref: OF,
        style: {
          display: "contents"
        },
        children: (0, iF.jsx)(oF.b, {
          ref: IF,
          value: jF,
          min: pF,
          max: vF,
          step: WF,
          onChange: (FF, jF) => {
            if ("keydown" !== jF.type) {
              if ("mousemove" === jF.type && 0 === jF.buttons) return void IF.current.handleEnd();
              if (IF.current.state.limit <= 0) return
            }
            tF(QF(FF))
          },
          orientation: KF,
          reverse: zF,
          tooltip: qF,
          labels: lF,
          handleLabel: sF,
          format: JF,
          onChangeStart: () => {
            null === RF || void 0 === RF || RF(), null === CF || void 0 === CF || CF(!0)
          },
          onChangeComplete: () => {
            MF.current()
          }
        })
      })
    }
    async function RF() {
      const FF = CF.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await FF.getResult() && (0, qF.reloadBloxd)()
    }

    function DF(FF) {
      let {
        label: jF,
        options: pF,
        value: HF,
        onChange: oF,
        circleInfoText: vF
      } = FF;
      return (0, iF.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, iF.jsxs)("div", {
          className: "SliderText",
          children: [jF, vF && (0, iF.jsx)(WF.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vF
          })]
        }), (0, iF.jsx)(tF.c, {
          ariaLabel: jF,
          options: pF,
          value: HF,
          onChange: oF
        })]
      })
    }
  },
  8e3: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => kF
    });
    var HF = pF(51),
      oF = pF(1742),
      vF = pF(7917),
      WF = pF(1348),
      tF = pF(362),
      KF = pF(1764),
      zF = pF(1545),
      CF = pF(1730),
      qF = pF(1665),
      gF = pF(1587),
      iF = pF(1845),
      lF = pF(3850),
      sF = pF(3981),
      ZF = pF(5710),
      yF = pF(1247),
      JF = pF(1712),
      RF = pF(84),
      DF = pF(1314);
    const hF = pF.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var bF = pF(1233),
      OF = pF.n(bF),
      YF = pF(1550),
      XF = pF(1571),
      QF = pF(7911),
      mF = pF(1429);
    const IF = (0, HF.lazy)((() => Promise.all([pF.e(126), pF.e(95), pF.e(158), pF.e(155), pF.e(133)]).then((() => pF(7939))).then((FF => ({
      default: FF.ShaderPackPublishForm
    })))));

    function MF(FF) {
      let {
        details: jF,
        owner: pF,
        onChanged: oF
      } = FF;
      const {
        t: WF
      } = (0, DF.C)(), tF = (0, CF.useNavigatePreserveSearch)(), {
        userContext: KF
      } = (0, yF.c)(), [gF, iF] = (0, HF.useState)(!1), [lF, sF] = (0, HF.useState)(null), [ZF, RF] = (0, HF.useState)(!1), {
        packId: hF,
        name: bF,
        description: MF,
        live: TF
      } = jF;
      async function LF(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF;
        iF(!0), sF(null);
        try {
          await FF(), jF()
        } catch (pF) {
          console.error("Failed to change a shader pack", pF), sF((0, QF.t)(pF, WF, "shaderPackListing:ownerActionFailed"))
        } finally {
          iF(!1)
        }
      }
      const xF = (0, QF.p)(KF);
      return (0, mF.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, mF.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: WF("general:manage")
        }), (0, QF.S)(pF, !(null === TF || void 0 === TF || !TF.renderId), Date.now(), WF).map((FF => (0, mF.jsxs)("div", {
          className: OF()("ShaderPackOwnerNotice", {
            Warning: "warning" === FF.tone
          }),
          children: [(0, mF.jsx)(YF.e, {
            name: "warning" === FF.tone ? "triangle-exclamation" : "circle-info"
          }), (0, mF.jsxs)("div", {
            children: [FF.text, FF.detail && (0, mF.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: FF.detail
            })]
          })]
        }, FF.text))), jF.ban && (0, mF.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, mF.jsx)(YF.e, {
            name: "ban"
          }), (0, mF.jsxs)("div", {
            children: ["Banned by ", jF.ban.byName, " on ", new Date(jF.ban.at).toLocaleString()]
          })]
        }), lF && (0, mF.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: lF
        }), (0, mF.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, mF.jsxs)(qF.O, {
            disabled: gF,
            onClick: () => {
              !async function() {
                const FF = await XF.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: bF,
                  maxLength: vF.B,
                  submitText: "general:save",
                  validate: FF => FF.trim().length < vF.F ? WF("shaderPackListing:nameTooShort", {
                    min: String(vF.F)
                  }) : null
                }).getResult();
                "notificationTornDown" !== FF && "submit" === (null === FF || void 0 === FF ? void 0 : FF.type) && FF.value.trim() !== bF && await LF((() => JF.e.updateShaderPack(KF, {
                  packId: hF,
                  name: FF.value.trim()
                })))
              }()
            },
            children: [(0, mF.jsx)(YF.e, {
              name: "pen"
            }), " ", WF("shaderPackListing:rename")]
          }), (0, mF.jsxs)(qF.O, {
            disabled: gF,
            onClick: () => {
              !async function() {
                const FF = await XF.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: MF,
                  maxLength: vF.s,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== FF && "submit" === (null === FF || void 0 === FF ? void 0 : FF.type) && FF.value.trim() !== MF && await LF((() => JF.e.updateShaderPack(KF, {
                  packId: hF,
                  description: FF.value.trim()
                })))
              }()
            },
            children: [(0, mF.jsx)(YF.e, {
              name: "file-lines"
            }), " ", WF("shaderPackListing:editDescription")]
          }), (0, mF.jsxs)(qF.O, {
            disabled: gF || pF.isBanned && !pF.listed,
            onClick: () => {
              LF((() => JF.e.updateShaderPack(KF, {
                packId: hF,
                listed: !pF.listed
              })))
            },
            children: [(0, mF.jsx)(YF.e, {
              name: pF.listed ? "eye-slash" : "eye"
            }), " ", WF(pF.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !pF.isBanned && (0, mF.jsxs)(qF.f, {
            disabled: gF,
            onClick: () => {
              RF(!ZF)
            },
            children: [(0, mF.jsx)(YF.e, {
              name: "upload"
            }), " ", WF("shaderPackListing:uploadVersion")]
          }), (0, mF.jsxs)(qF.L, {
            disabled: gF || pF.isBanned,
            onClick: () => {
              !async function() {
                !0 === await XF.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await LF((() => JF.e.deleteShaderPack(KF, hF)), (() => {
                  tF(`${QF.P}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, mF.jsx)(YF.e, {
              name: "trash-can"
            }), " ", WF("general:delete")]
          }), xF && (0, mF.jsxs)(qF.L, {
            disabled: gF,
            onClick: () => {
              LF((() => JF.e.setShaderPackBanned(KF, hF, !pF.isBanned)))
            },
            children: [(0, mF.jsx)(YF.e, {
              name: pF.isBanned ? "circle-check" : "ban"
            }), " ", pF.isBanned ? "Unban" : "Ban"]
          })]
        }), ZF && (0, mF.jsx)(HF.Suspense, {
          fallback: (0, mF.jsx)(zF.b, {}),
          children: (0, mF.jsx)(IF, {
            existing: {
              packId: hF,
              name: bF,
              description: MF
            },
            onPublished: () => {
              RF(!1), oF()
            }
          })
        })]
      })
    }
    var TF = pF(68),
      LF = pF(2197),
      xF = pF(1416),
      fF = pF(6299),
      aF = pF(1324),
      VF = pF(7925),
      EF = pF(7919),
      dF = pF(7931);

    function nF(FF) {
      let {
        item: jF
      } = FF;
      const {
        t: pF
      } = (0, DF.C)(), [oF] = (0, VF.l)(), [WF, tF] = (0, HF.useState)(oF), [KF, zF] = (0, HF.useState)(!1), [CF, qF] = (0, HF.useState)(!1), {
        s3Url: gF
      } = aF.clientSideServerUrls, {
        width: iF,
        height: lF
      } = vF.t.large, sF = (0, vF.v)(gF, jF, WF, "large"), {
        renderVersion: ZF
      } = jF;
      return (0, mF.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, mF.jsx)(dF.b, {
          selected: WF,
          onSelect: FF => {
            tF(FF), zF(!1)
          },
          imageUrl: FF => (0, vF.v)(gF, jF, FF, "thumb")
        }), (0, mF.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!KF && (0, mF.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === ZF ? void 0 : pF("shaderPackListing:fullSize"),
            disabled: null === ZF,
            onClick: () => {
              qF(!0)
            },
            children: [(0, mF.jsx)("img", {
              src: sF,
              width: iF,
              height: lF,
              alt: pF(QF.db[WF]),
              draggable: !1
            }), (0, mF.jsx)(EF.c, {
              item: jF
            })]
          }), !KF && null !== ZF && (0, mF.jsxs)(eF, {
            side: "Right",
            onClick: () => {
              zF(!0)
            },
            children: [(0, mF.jsx)(YF.e, {
              name: "arrows-left-right"
            }), " ", pF("shaderPackListing:compare")]
          }), KF && null !== ZF && (0, mF.jsx)(UF, {
            item: jF,
            packUrl: sF,
            baselineUrl: (0, vF.q)(gF, ZF, WF, "large")
          }), KF && (0, mF.jsx)(eF, {
            side: "Left",
            onClick: () => {
              zF(!1)
            },
            children: pF("shaderPackListing:withPack")
          }), KF && (0, mF.jsx)(eF, {
            side: "Right",
            onClick: () => {
              zF(!1)
            },
            children: pF("shaderPackListing:withoutPack")
          })]
        }), CF && (0, mF.jsx)(BF, {
          fullUrl: (0, vF.v)(gF, jF, WF, "full"),
          largeUrl: sF,
          alt: pF(QF.db[WF]),
          onClose: () => {
            qF(!1)
          }
        })]
      })
    }

    function BF(FF) {
      let {
        fullUrl: jF,
        largeUrl: pF,
        alt: oF,
        onClose: vF
      } = FF;
      const WF = (0, HF.useRef)(null);
      return (0, xF.r)("popup", WF, vF), (0, HF.useEffect)((() => {
        function FF(FF) {
          "Escape" === FF.key && (FF.stopPropagation(), vF())
        }
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), [vF]), (0, TF.createPortal)((0, mF.jsxs)("div", {
        ref: WF,
        className: "ShaderPackFullSize",
        onClick: vF,
        children: [(0, mF.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: jF,
          alt: oF,
          draggable: !1,
          style: {
            backgroundImage: `url(${pF})`
          }
        }), (0, mF.jsx)(qF.h, {
          className: "ShaderPackFullSizeClose",
          onClick: vF
        })]
      }), document.body)
    }
    const AF = 5;

    function UF(FF) {
      let {
        item: jF,
        packUrl: pF,
        baselineUrl: oF
      } = FF;
      const {
        t: WF
      } = (0, DF.C)(), [tF, KF] = (0, HF.useState)(50), zF = (0, HF.useRef)(!1), CF = (0, HF.useRef)(null), {
        width: qF,
        height: gF
      } = vF.t.large;

      function iF(FF) {
        KF((jF => (0, LF.g)(jF + FF, 0, 100)))
      }

      function lF(FF) {
        const jF = FF.currentTarget.getBoundingClientRect();
        KF((0, LF.g)((FF.clientX - jF.left) / jF.width * 100, 0, 100))
      }
      return (0, fF.i)(CF, {
        adjust: FF => {
          iF(FF * AF)
        },
        setFraction: FF => {
          KF(100 * FF)
        },
        endDrag: () => {}
      }), (0, mF.jsxs)("div", {
        ref: CF,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": WF("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(tF),
        style: {
          "--split": `${tF}%`
        },
        onKeyDown: function(FF) {
          const jF = "ArrowLeft" === FF.key ? -AF : "ArrowRight" === FF.key ? AF : 0;
          0 !== jF && (FF.preventDefault(), iF(jF))
        },
        onPointerDown: FF => {
          zF.current = !0, FF.currentTarget.setPointerCapture(FF.pointerId), lF(FF)
        },
        onPointerMove: FF => {
          zF.current && lF(FF)
        },
        onPointerUp: () => {
          zF.current = !1
        },
        onPointerCancel: () => {
          zF.current = !1
        },
        children: [(0, mF.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: oF,
          width: qF,
          height: gF,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${pF})`
          }
        }), (0, mF.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, mF.jsx)("img", {
          className: "ShaderPackComparePack",
          src: pF,
          width: qF,
          height: gF,
          alt: "",
          draggable: !1
        }), (0, mF.jsx)(EF.c, {
          item: jF,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function eF(FF) {
      let {
        side: jF,
        onClick: pF,
        children: HF
      } = FF;
      return (0, mF.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${jF}`,
        onClick: pF,
        children: (0, mF.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: HF
        })
      })
    }
    var GF = pF(6274),
      SF = pF(332),
      wF = pF(4123);
    const cF = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function uF(FF) {
      const {
        userContext: jF
      } = (0, yF.c)(), [oF, vF] = (0, HF.useState)(null), [WF, tF] = (0, HF.useState)(!1), [KF, zF] = (0, HF.useState)(!1), [CF, qF] = (0, HF.useState)(null), gF = null === FF || void 0 === FF ? void 0 : FF.packId, iF = null === FF || void 0 === FF ? void 0 : FF.sourceHash;
      return (0, HF.useEffect)((() => {
        if (tF(!1), qF(null), void 0 === gF) return;
        let FF = !1;
        return Promise.all([(0, RF.hasUsableWebGpuAdapter)(), (0, wF.f)()]).then((jF => {
          let [pF, HF] = jF;
          var oF;
          FF || (vF(pF), tF((null === HF || void 0 === HF || null === (oF = HF.listing) || void 0 === oF ? void 0 : oF.packId) === gF && HF.listing.sourceHash === iF))
        })).catch((jF => {
          console.error("Failed to check whether this shader pack can be used", jF), FF || vF(!1)
        })), () => {
          FF = !0
        }
      }), [gF, iF]), {
        webGpuUsable: oF,
        inUse: WF,
        busy: KF,
        errorKey: CF,
        use: () => {
          null !== FF && async function(FF) {
            zF(!0), qF(null);
            try {
              const {
                installListedShaderPack: HF
              } = await Promise.all([pF.e(95), pF.e(158), pF.e(162)]).then((() => pF(43271))), oF = await HF({
                packId: FF.packId,
                sourceHash: FF.sourceHash,
                name: FF.name,
                ownerName: FF.ownerName,
                description: FF.description
              });
              if ("failed" === oF.kind) return void qF(cF[oF.reason]);
              tF(!0), JF.e.recordShaderPackDownload(jF, FF.packId).catch((FF => {
                console.error("Failed to count a shader pack's download", FF)
              })), (0, GF.j)()
            } catch (HF) {
              console.error("Failed to use the shader pack", HF), qF("shaderPack:unexpectedError")
            } finally {
              zF(!1)
            }
          }(FF)
        }
      }
    }

    function rF(FF) {
      let {
        packUse: jF
      } = FF;
      const {
        t: pF
      } = (0, DF.C)(), {
        webGpuUsable: HF,
        inUse: oF,
        busy: vF,
        errorKey: WF,
        use: tF
      } = jF;
      return (0, mF.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, mF.jsxs)(qF.l, {
          disabled: !0 !== HF || oF,
          loading: vF,
          onClick: tF,
          children: [(0, mF.jsx)(YF.e, {
            name: oF ? "check" : "download"
          }), " ", pF(oF ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), !1 === HF && (0, mF.jsx)("div", {
          className: "ShaderPackUseNote",
          children: pF((0, SF.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), WF && (0, mF.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: pF(WF)
        })]
      })
    }

    function kF() {
      var FF;
      const {
        t: jF
      } = (0, DF.C)(), pF = (0, CF.useNavigatePreserveSearch)(), {
        packId: vF
      } = (0, oF.v)(), {
        userContext: WF,
        isUserContextUpdating: tF
      } = (0, yF.c)(), [gF, lF] = (0, HF.useState)(null), [sF, RF] = (0, HF.useState)(null), [hF, bF] = (0, HF.useState)(0), OF = (0, HF.useRef)(0);

      function YF() {
        var FF;
        null !== (FF = (0, CF.getPreviousLocation)()) && void 0 !== FF && FF.startsWith(QF.P) ? pF(-1) : pF(QF.P)
      }(0, ZF.b)(YF), (0, VF.e)(), (0, HF.useEffect)((() => {
        if (tF || void 0 === vF) return;
        const FF = ++OF.current;
        RF(null), JF.e.getShaderPack(WF, vF).then((jF => {
          OF.current === FF && lF(jF)
        })).catch((jF => {
          OF.current === FF && (console.error("Failed to get the shader pack", jF), lF(null), RF({
            error: jF
          }))
        }))
      }), [vF, WF, tF, hF]);
      const XF = () => {
          bF((FF => FF + 1))
        },
        IF = (null === gF || void 0 === gF ? void 0 : gF.packId) === vF ? gF : null,
        TF = (0, VF.p)(),
        LF = uF(null !== (FF = null === IF || void 0 === IF ? void 0 : IF.live) && void 0 !== FF ? FF : null),
        xF = null !== IF && void 0 !== IF && IF.live ? (0, mF.jsx)(PF, {
          item: IF.live,
          favourites: TF,
          packUse: LF
        }) : null;
      return (0, mF.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== IF && (0, mF.jsx)(iF.c, {
          meta: (0, KF.W)(IF.name)
        }), (0, mF.jsx)(qF.c, {
          onClick: YF,
          children: jF("shaderPackListing:backToPacks")
        }), null === IF && null === sF && (0, mF.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, mF.jsx)(zF.b, {})
        }), null !== sF && (0, mF.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, QF.t)(sF.error, jF, "shaderPackListing:loadPackFailed"), (0, mF.jsx)(qF.f, {
            onClick: XF,
            children: jF("general:tryAgain")
          })]
        }), null !== IF && null === sF && (0, mF.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, mF.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, mF.jsx)("h1", {
              className: "FullyFancyText",
              children: IF.name
            }), xF]
          }), IF.live && (0, mF.jsx)(nF, {
            item: IF.live
          }), IF.live && (0, mF.jsx)(NF, {
            item: IF.live,
            ownerPreview: IF.ownerPreview,
            bloxdhubSlug: IF.bloxdhubSlug,
            actions: xF
          }), IF.owner && (0, mF.jsx)(MF, {
            details: IF,
            owner: IF.owner,
            onChanged: XF
          })]
        })]
      })
    }

    function PF(FF) {
      let {
        item: jF,
        favourites: pF,
        packUse: HF
      } = FF;
      const oF = pF.isFavourite(jF.packId);
      return (0, mF.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [RF.featureFlags.settings.canUseShaderPacks && (0, mF.jsx)(rF, {
          packUse: HF
        }), (0, mF.jsx)(qF.r, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            pF.toggle(jF.packId)
          },
          isLiked: !0 === oF,
          isLoading: null === oF
        })]
      })
    }

    function NF(FF) {
      let {
        item: jF,
        ownerPreview: pF,
        bloxdhubSlug: HF,
        actions: oF
      } = FF;
      const {
        t: tF
      } = (0, DF.C)(), KF = (0, sF.q)(), zF = null === HF ? null : (0, vF.f)(HF);
      return (0, mF.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [jF.description && (0, mF.jsx)("p", {
          className: "ShaderPackDescription",
          children: jF.description
        }), (0, mF.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== pF || null !== zF) && (0, mF.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== pF ? (0, mF.jsxs)(mF.Fragment, {
              children: [(0, mF.jsx)(lF.d, {
                playerSocialPreview: pF,
                showLocation: !1,
                linkToProfile: !0
              }), null !== zF && (0, mF.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: zF,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, mF.jsx)("img", {
                  src: hF,
                  alt: vF.c
                })
              })]
            }) : (0, mF.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: zF,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [vF.c, (0, mF.jsx)("img", {
                src: hF,
                alt: ""
              })]
            })
          }), QF.w.filter((FF => jF.features.includes(FF))).map((FF => (0, mF.jsx)(CF.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, QF.F)(FF),
            children: tF(QF.J[FF])
          }, FF)))]
        }), oF, (0, mF.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, mF.jsxs)("div", {
            children: [(0, mF.jsx)("dt", {
              children: tF("shaderPackListing:downloads")
            }), (0, mF.jsx)("dd", {
              children: (0, WF.R)(jF.downloads)
            })]
          }), (0, mF.jsx)(Fj, {
            label: tF("shaderPackListing:updated"),
            time: jF.listedUpdatedAt,
            now: KF
          }), (0, mF.jsx)(Fj, {
            label: tF("shaderPackListing:created"),
            time: jF.publishedAt,
            now: KF
          }), null !== jF.gpuCost && (0, mF.jsxs)("div", {
            children: [(0, mF.jsx)("dt", {
              children: tF("shaderPackListing:lag")
            }), (0, mF.jsx)("dd", {
              children: tF("shaderPackListing:lagPercent", {
                percent: String((0, QF.N)(jF.gpuCost))
              })
            })]
          }), (0, mF.jsxs)("div", {
            children: [(0, mF.jsx)("dt", {
              children: tF("shaderPackListing:size")
            }), (0, mF.jsx)("dd", {
              children: tF("shaderPackListing:sizeValue", {
                kilobytes: String((0, QF.M)(jF.sourceBytes))
              })
            })]
          }), (0, mF.jsxs)("div", {
            children: [(0, mF.jsx)("dt", {
              children: tF("shaderPackListing:files")
            }), (0, mF.jsx)("dd", {
              children: jF.fileCount
            })]
          })]
        })]
      })
    }

    function Fj(FF) {
      let {
        label: jF,
        time: pF,
        now: HF
      } = FF;
      const {
        t: oF,
        selectedLanguage: vF
      } = (0, DF.C)(), WF = new Date(pF);
      let KF = WF.toLocaleDateString();
      if (HF - pF <= 30 * tF.h) {
        const FF = (0, DF.p)(vF.code, "shaderPackListing:timeAgo");
        KF = oF("shaderPackListing:timeAgo", {
          time: (0, tF.jb)(FF, pF, HF)
        })
      }
      return (0, mF.jsx)(gF.f, {
        tooltipInner: WF.toLocaleString(),
        children: (0, mF.jsxs)("div", {
          children: [(0, mF.jsx)("dt", {
            children: jF
          }), (0, mF.jsx)("dd", {
            children: KF
          })]
        })
      })
    }
  },
  6299: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF
    });
    var HF = pF(51);
    const oF = new WeakMap,
      vF = FF => {
        var jF;
        const pF = FF.closest("[data-pad-slider]");
        return pF && null !== (jF = oF.get(pF)) && void 0 !== jF ? jF : null
      },
      WF = (FF, jF) => {
        const pF = (0, HF.useRef)(jF);
        pF.current = jF, (0, HF.useEffect)((() => {
          if (FF.current) return ((FF, jF) => (oF.set(FF, jF), () => {
            oF.get(FF) === jF && oF.delete(FF)
          }))(FF.current, {
            adjust: FF => {
              pF.current.adjust(FF)
            },
            setFraction: FF => {
              pF.current.setFraction(FF)
            },
            endDrag: () => {
              pF.current.endDrag()
            }
          })
        }), [FF])
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);