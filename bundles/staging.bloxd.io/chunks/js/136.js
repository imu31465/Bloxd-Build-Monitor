export const id = 136;
export const ids = [136];
export const modules = {
  6714: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => YF,
      g: () => tF,
      h: () => zF,
      i: () => VF
    });
    var KF = IF(83),
      sF = IF(6722),
      AF = IF(5628),
      uF = IF(1600),
      iF = IF(4794),
      bF = IF(1294),
      oF = IF.n(bF),
      rF = IF(1590),
      GF = IF(2029),
      kF = IF(6745),
      QF = IF(1490);

    function YF(FF) {
      let {
        label: cF,
        onClick: IF,
        checked: KF,
        circleInfoText: sF,
        className: iF,
        disabled: bF,
        note: rF
      } = FF;
      return (0, QF.jsxs)("div", {
        "aria-disabled": bF || void 0,
        "data-pad-focusable": !0,
        className: oF()("SettingBox CheckboxContainer", {
          [iF]: iF,
          SettingBoxDisabled: bF
        }),
        onClick: () => {
          bF || IF(!KF)
        },
        children: [(0, QF.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, QF.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, QF.jsx)(AF.c, {
              className: "SettingsCheckbox",
              checked: KF,
              disabled: bF,
              onChange: () => {}
            })
          }), (0, QF.jsxs)("div", {
            className: "CheckboxText",
            children: [cF, sF && (0, QF.jsx)("span", {
              onClick: FF => FF.stopPropagation(),
              children: (0, QF.jsx)(uF.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sF
              })
            })]
          })]
        }), rF && (0, QF.jsx)("div", {
          className: "SettingNote",
          children: rF
        })]
      })
    }

    function zF(FF) {
      let {
        name: cF,
        onChange: IF,
        min: sF,
        max: AF,
        step: iF,
        initValue: bF,
        circleInfoText: rF,
        format: GF,
        className: kF,
        padStep: YF,
        disabled: zF = !1,
        selectableMax: BF,
        cappedNote: JF,
        note: VF,
        onChangeComplete: tF,
        labelAction: RF
      } = FF;
      const [pF, fF] = (0, KF.useState)(bF), MF = (0, KF.useRef)(bF);
      (0, KF.useEffect)((() => {
        MF.current = bF, fF(bF)
      }), [bF]);
      const eF = void 0 !== BF && BF < AF,
        DF = eF ? {
          "--slider-selectable": (BF - sF) / (AF - sF)
        } : void 0,
        LF = eF && JF ? JF : VF,
        CF = (0, QF.jsxs)("div", {
          className: "SliderText",
          children: [`${cF}: ${GF?GF(pF):pF}`, rF && (0, QF.jsx)(uF.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: rF
          })]
        });
      return (0, QF.jsxs)("div", {
        className: oF()("SettingBox SettingsSliderDiv", {
          [kF]: kF,
          SettingBoxDisabled: zF,
          SliderCapped: eF
        }),
        style: DF,
        children: [void 0 === RF && CF, void 0 !== RF && (0, QF.jsxs)("div", {
          className: "SliderHeader",
          children: [CF, RF]
        }), (0, QF.jsx)("div", {
          className: "SliderDiv",
          children: (0, QF.jsx)(SF, {
            value: pF,
            min: sF,
            max: AF,
            step: iF,
            onChange: FF => {
              if (eF && FF >= BF && pF === BF) return;
              const cF = eF ? Math.min(FF, BF) : FF;
              MF.current = cF, fF(cF), IF(cF)
            },
            onChangeComplete: tF && (() => {
              tF(MF.current)
            }),
            format: GF,
            padStep: YF,
            disabled: zF
          })
        }), LF && (0, QF.jsx)("div", {
          className: "SettingNote",
          children: LF
        })]
      })
    }
    const BF = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function JF(FF) {
      var cF;
      return (null !== (cF = String(FF).split(".")[1]) && void 0 !== cF ? cF : "").length
    }

    function SF(FF) {
      let {
        value: cF,
        min: IF,
        max: AF,
        step: uF,
        onChange: iF,
        orientation: bF,
        reverse: oF,
        setIsChanging: rF,
        tooltip: GF,
        labels: YF,
        handleLabel: zF,
        format: SF,
        onChangeStart: VF,
        onChangeComplete: tF,
        padStep: RF,
        disabled: pF = !1
      } = FF;
      const fF = (0, KF.useRef)(null),
        MF = (0, KF.useRef)(null);
      (0, KF.useLayoutEffect)((() => {
        var FF, cF, IF;
        const KF = null !== (FF = null === (cF = fF.current) || void 0 === cF ? void 0 : cF.querySelector(".rangeslider")) && void 0 !== FF ? FF : null;
        null === KF || void 0 === KF || KF.setAttribute("data-pad-slider", ""), null === KF || void 0 === KF || KF.setAttribute("data-pad-focusable", ""), null === KF || void 0 === KF || null === (IF = KF.querySelector(".rangeslider__handle")) || void 0 === IF || IF.setAttribute("data-pad-slider-handle", ""), MF.current = KF
      }), []), (0, KF.useLayoutEffect)((() => {
        var FF, cF;
        pF ? null === (FF = MF.current) || void 0 === FF || FF.setAttribute("aria-disabled", "true") : null === (cF = MF.current) || void 0 === cF || cF.removeAttribute("aria-disabled")
      }), [pF]);
      const eF = Math.max(JF(uF), JF(IF)),
        DF = FF => {
          if (FF >= AF) return AF;
          if (FF <= IF) return IF;
          const cF = Number((Math.round((FF - IF) / uF) * uF + IF).toFixed(eF));
          return Math.min(AF, Math.max(IF, cF))
        },
        LF = (0, KF.useRef)(tF);
      LF.current = tF, (0, KF.useEffect)((() => {
        const FF = fF.current;
        if (!FF) return;
        const cF = FF => {
          var cF;
          BF.has(FF.key) && (null === (cF = LF.current) || void 0 === cF || cF.call(LF))
        };
        return FF.addEventListener("keyup", cF), () => {
          FF.removeEventListener("keyup", cF)
        }
      }), []);
      const CF = (0, KF.useRef)(null),
        xF = (0, KF.useRef)((() => {}));
      xF.current = () => {
        null === rF || void 0 === rF || rF(!1), null === tF || void 0 === tF || tF()
      }, (0, KF.useLayoutEffect)((() => {
        const FF = CF.current,
          cF = fF.current;
        let IF = !1;
        const KF = () => {
            FF.state.active && FF.handleEnd()
          },
          sF = FF => {
            IF = Array.from(FF.touches).some((FF => FF.target instanceof Node && cF.contains(FF.target))), "touchcancel" !== FF.type || IF || KF()
          },
          AF = () => {
            IF || document.hasFocus() || KF()
          },
          uF = FF => {
            IF || FF.buttons !== 1 << [0, 2, 1][FF.button] || KF()
          };
        return cF.addEventListener("touchstart", sF, !0), cF.addEventListener("touchend", sF, !0), cF.addEventListener("touchcancel", sF, !0), window.addEventListener("blur", AF), document.addEventListener("mousedown", uF, !0), () => {
          cF.removeEventListener("touchstart", sF, !0), cF.removeEventListener("touchend", sF, !0), cF.removeEventListener("touchcancel", sF, !0), window.removeEventListener("blur", AF), document.removeEventListener("mousedown", uF, !0), document.removeEventListener("mousemove", FF.handleDrag), document.removeEventListener("mouseup", FF.handleEnd), FF.state.active && xF.current()
        }
      }), []);
      const aF = (0, KF.useRef)(!1);
      return (0, kF.g)(MF, {
        adjust: FF => {
          if (pF) return;
          const KF = null !== RF && void 0 !== RF ? RF : Math.max(uF, Math.round((AF - IF) / 20 / uF) * uF),
            sF = DF(cF + FF * KF * (oF ? -1 : 1));
          sF !== cF && (null === VF || void 0 === VF || VF(), iF(sF), null === tF || void 0 === tF || tF())
        },
        setFraction: FF => {
          if (pF) return;
          const KF = DF(IF + (oF ? 1 - FF : FF) * (AF - IF));
          KF !== cF && (aF.current || (aF.current = !0, null === VF || void 0 === VF || VF()), iF(KF))
        },
        endDrag: () => {
          aF.current && (aF.current = !1, null === tF || void 0 === tF || tF())
        }
      }), (0, QF.jsx)("div", {
        ref: fF,
        style: {
          display: "contents"
        },
        children: (0, QF.jsx)(sF.e, {
          ref: CF,
          value: cF,
          min: IF,
          max: AF,
          step: uF,
          onChange: (FF, cF) => {
            if ("keydown" !== cF.type) {
              if ("mousemove" === cF.type && 0 === cF.buttons) return void CF.current.handleEnd();
              if (CF.current.state.limit <= 0) return
            }
            iF(DF(FF))
          },
          orientation: bF,
          reverse: oF,
          tooltip: GF,
          labels: YF,
          handleLabel: zF,
          format: SF,
          onChangeStart: () => {
            null === VF || void 0 === VF || VF(), null === rF || void 0 === rF || rF(!0)
          },
          onChangeComplete: () => {
            xF.current()
          }
        })
      })
    }
    async function VF() {
      const FF = rF.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await FF.getResult() && (0, GF.reloadBloxd)()
    }

    function tF(FF) {
      let {
        label: cF,
        options: IF,
        value: KF,
        onChange: sF,
        circleInfoText: AF
      } = FF;
      return (0, QF.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, QF.jsxs)("div", {
          className: "SliderText",
          children: [cF, AF && (0, QF.jsx)(uF.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: AF
          })]
        }), (0, QF.jsx)(iF.e, {
          ariaLabel: cF,
          options: IF,
          value: KF,
          onChange: sF
        })]
      })
    }
  },
  8467: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => WF
    });
    var KF = IF(83),
      sF = IF(1786),
      AF = IF(8377),
      uF = IF(432),
      iF = IF(450),
      bF = IF(1807),
      oF = IF(1722),
      rF = IF(1775),
      GF = IF(1714),
      kF = IF(1600),
      QF = IF(1878),
      YF = IF(4070),
      zF = IF(4198),
      BF = IF(5881),
      JF = IF(1316),
      SF = IF(1756),
      VF = IF(120),
      tF = IF(1393);
    const RF = IF.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var pF = IF(1294),
      fF = IF.n(pF),
      MF = IF(1625),
      eF = IF(1590),
      DF = IF(8373),
      LF = IF(1490);
    const CF = (0, KF.lazy)((() => Promise.all([IF.e(130), IF.e(99), IF.e(158), IF.e(156), IF.e(137)]).then((() => IF(8402))).then((FF => ({
      default: FF.ShaderPackPublishForm
    })))));

    function xF(FF) {
      let {
        details: cF,
        owner: IF,
        onChanged: sF
      } = FF;
      const {
        t: uF
      } = (0, tF.F)(), iF = (0, rF.useNavigatePreserveSearch)(), {
        userContext: bF
      } = (0, JF.e)(), [kF, QF] = (0, KF.useState)(!1), [YF, zF] = (0, KF.useState)(null), [BF, VF] = (0, KF.useState)(!1), {
        packId: RF,
        name: pF,
        description: xF,
        live: aF
      } = cF;
      async function qF(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
        QF(!0), zF(null);
        try {
          await FF(), cF()
        } catch (IF) {
          console.error("Failed to change a shader pack", IF), zF((0, DF.v)(IF, uF, "shaderPackListing:ownerActionFailed"))
        } finally {
          QF(!1)
        }
      }
      const PF = (0, DF.r)(bF);
      return (0, LF.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, LF.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: uF("general:manage")
        }), (0, DF.R)(IF, !(null === aF || void 0 === aF || !aF.renderId), Date.now(), uF).map((FF => (0, LF.jsxs)("div", {
          className: fF()("ShaderPackOwnerNotice", {
            Warning: "warning" === FF.tone
          }),
          children: [(0, LF.jsx)(MF.b, {
            name: "warning" === FF.tone ? "triangle-exclamation" : "circle-info"
          }), (0, LF.jsxs)("div", {
            children: [FF.text, FF.detail && (0, LF.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: FF.detail
            })]
          })]
        }, FF.text))), cF.ban && (0, LF.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, LF.jsx)(MF.b, {
            name: "ban"
          }), (0, LF.jsxs)("div", {
            children: ["Banned by ", cF.ban.byName, " on ", new Date(cF.ban.at).toLocaleString()]
          })]
        }), YF && (0, LF.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: YF
        }), (0, LF.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, LF.jsxs)(GF.T, {
            disabled: kF,
            onClick: () => {
              !async function() {
                const FF = await eF.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: pF,
                  maxLength: AF.F,
                  submitText: "general:save",
                  validate: FF => FF.trim().length < AF.I ? uF("shaderPackListing:nameTooShort", {
                    min: String(AF.I)
                  }) : null
                }).getResult();
                "notificationTornDown" !== FF && "submit" === (null === FF || void 0 === FF ? void 0 : FF.type) && FF.value.trim() !== pF && await qF((() => SF.d.updateShaderPack(bF, {
                  packId: RF,
                  name: FF.value.trim()
                })))
              }()
            },
            children: [(0, LF.jsx)(MF.b, {
              name: "pen"
            }), " ", uF("shaderPackListing:rename")]
          }), (0, LF.jsxs)(GF.T, {
            disabled: kF,
            onClick: () => {
              !async function() {
                const FF = await eF.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: xF,
                  maxLength: AF.t,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== FF && "submit" === (null === FF || void 0 === FF ? void 0 : FF.type) && FF.value.trim() !== xF && await qF((() => SF.d.updateShaderPack(bF, {
                  packId: RF,
                  description: FF.value.trim()
                })))
              }()
            },
            children: [(0, LF.jsx)(MF.b, {
              name: "file-lines"
            }), " ", uF("shaderPackListing:editDescription")]
          }), (0, LF.jsxs)(GF.T, {
            disabled: kF || IF.isBanned && !IF.listed,
            onClick: () => {
              qF((() => SF.d.updateShaderPack(bF, {
                packId: RF,
                listed: !IF.listed
              })))
            },
            children: [(0, LF.jsx)(MF.b, {
              name: IF.listed ? "eye-slash" : "eye"
            }), " ", uF(IF.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !IF.isBanned && (0, LF.jsxs)(GF.e, {
            disabled: kF,
            onClick: () => {
              VF(!BF)
            },
            children: [(0, LF.jsx)(MF.b, {
              name: "upload"
            }), " ", uF("shaderPackListing:uploadVersion")]
          }), (0, LF.jsxs)(GF.M, {
            disabled: kF || IF.isBanned,
            onClick: () => {
              !async function() {
                !0 === await eF.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await qF((() => SF.d.deleteShaderPack(bF, RF)), (() => {
                  iF(`${DF.P}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, LF.jsx)(MF.b, {
              name: "trash-can"
            }), " ", uF("general:delete")]
          }), PF && (0, LF.jsxs)(GF.M, {
            disabled: kF,
            onClick: () => {
              qF((() => SF.d.setShaderPackBanned(bF, RF, !IF.isBanned)))
            },
            children: [(0, LF.jsx)(MF.b, {
              name: IF.isBanned ? "circle-check" : "ban"
            }), " ", IF.isBanned ? "Unban" : "Ban"]
          })]
        }), BF && (0, LF.jsx)(KF.Suspense, {
          fallback: (0, LF.jsx)(oF.b, {}),
          children: (0, LF.jsx)(CF, {
            existing: {
              packId: RF,
              name: pF,
              description: xF
            },
            onPublished: () => {
              VF(!1), sF()
            }
          })
        })]
      })
    }
    var aF = IF(103),
      qF = IF(2240),
      PF = IF(1473),
      TF = IF(6745),
      dF = IF(1400),
      XF = IF(8384),
      yF = IF(8382),
      lF = IF(8396);

    function HF(FF) {
      let {
        item: cF
      } = FF;
      const {
        t: IF
      } = (0, tF.F)(), [sF] = (0, XF.k)(), [uF, iF] = (0, KF.useState)(sF), [bF, oF] = (0, KF.useState)(!1), [rF, GF] = (0, KF.useState)(!1), {
        s3Url: kF
      } = dF.clientSideServerUrls, {
        width: QF,
        height: YF
      } = AF.w.large, zF = (0, AF.z)(kF, cF, uF, "large"), {
        renderVersion: BF
      } = cF;
      return (0, LF.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, LF.jsx)(lF.e, {
          selected: uF,
          onSelect: FF => {
            iF(FF), oF(!1)
          },
          imageUrl: FF => (0, AF.z)(kF, cF, FF, "thumb")
        }), (0, LF.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!bF && (0, LF.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === BF ? void 0 : IF("shaderPackListing:fullSize"),
            disabled: null === BF,
            onClick: () => {
              GF(!0)
            },
            children: [(0, LF.jsx)("img", {
              src: zF,
              width: QF,
              height: YF,
              alt: IF(DF.Y[uF]),
              draggable: !1
            }), (0, LF.jsx)(yF.d, {
              item: cF
            })]
          }), !bF && null !== BF && (0, LF.jsxs)(mF, {
            side: "Right",
            onClick: () => {
              oF(!0)
            },
            children: [(0, LF.jsx)(MF.b, {
              name: "arrows-left-right"
            }), " ", IF("shaderPackListing:compare")]
          }), bF && null !== BF && (0, LF.jsx)(hF, {
            item: cF,
            packUrl: zF,
            baselineUrl: (0, AF.q)(kF, BF, uF, "large")
          }), bF && (0, LF.jsx)(mF, {
            side: "Left",
            onClick: () => {
              oF(!1)
            },
            children: IF("shaderPackListing:withPack")
          }), bF && (0, LF.jsx)(mF, {
            side: "Right",
            onClick: () => {
              oF(!1)
            },
            children: IF("shaderPackListing:withoutPack")
          })]
        }), rF && (0, LF.jsx)(OF, {
          fullUrl: (0, AF.z)(kF, cF, uF, "full"),
          largeUrl: zF,
          alt: IF(DF.Y[uF]),
          onClose: () => {
            GF(!1)
          }
        })]
      })
    }

    function OF(FF) {
      let {
        fullUrl: cF,
        largeUrl: IF,
        alt: sF,
        onClose: AF
      } = FF;
      const uF = (0, KF.useRef)(null);
      return (0, PF.u)("popup", uF, AF), (0, KF.useEffect)((() => {
        function FF(FF) {
          "Escape" === FF.key && (FF.stopPropagation(), AF())
        }
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), [AF]), (0, aF.createPortal)((0, LF.jsxs)("div", {
        ref: uF,
        className: "ShaderPackFullSize",
        onClick: AF,
        children: [(0, LF.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: cF,
          alt: sF,
          draggable: !1,
          style: {
            backgroundImage: `url(${IF})`
          }
        }), (0, LF.jsx)(GF.j, {
          className: "ShaderPackFullSizeClose",
          onClick: AF
        })]
      }), document.body)
    }
    const UF = 5;

    function hF(FF) {
      let {
        item: cF,
        packUrl: IF,
        baselineUrl: sF
      } = FF;
      const {
        t: uF
      } = (0, tF.F)(), [iF, bF] = (0, KF.useState)(50), oF = (0, KF.useRef)(!1), rF = (0, KF.useRef)(null), {
        width: GF,
        height: kF
      } = AF.w.large;

      function QF(FF) {
        bF((cF => (0, qF.e)(cF + FF, 0, 100)))
      }

      function YF(FF) {
        const cF = FF.currentTarget.getBoundingClientRect();
        bF((0, qF.e)((FF.clientX - cF.left) / cF.width * 100, 0, 100))
      }
      return (0, TF.g)(rF, {
        adjust: FF => {
          QF(FF * UF)
        },
        setFraction: FF => {
          bF(100 * FF)
        },
        endDrag: () => {}
      }), (0, LF.jsxs)("div", {
        ref: rF,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": uF("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(iF),
        style: {
          "--split": `${iF}%`
        },
        onKeyDown: function(FF) {
          const cF = "ArrowLeft" === FF.key ? -UF : "ArrowRight" === FF.key ? UF : 0;
          0 !== cF && (FF.preventDefault(), QF(cF))
        },
        onPointerDown: FF => {
          oF.current = !0, FF.currentTarget.setPointerCapture(FF.pointerId), YF(FF)
        },
        onPointerMove: FF => {
          oF.current && YF(FF)
        },
        onPointerUp: () => {
          oF.current = !1
        },
        onPointerCancel: () => {
          oF.current = !1
        },
        children: [(0, LF.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: sF,
          width: GF,
          height: kF,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${IF})`
          }
        }), (0, LF.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, LF.jsx)("img", {
          className: "ShaderPackComparePack",
          src: IF,
          width: GF,
          height: kF,
          alt: "",
          draggable: !1
        }), (0, LF.jsx)(yF.d, {
          item: cF,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function mF(FF) {
      let {
        side: cF,
        onClick: IF,
        children: KF
      } = FF;
      return (0, LF.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${cF}`,
        onClick: IF,
        children: (0, LF.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: KF
        })
      })
    }
    var nF = IF(6714),
      ZF = IF(988),
      jF = IF(1133),
      NF = IF(4461);
    const wF = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function EF(FF) {
      const {
        userContext: cF
      } = (0, JF.e)(), [sF, AF] = (0, KF.useState)(null), [uF, iF] = (0, KF.useState)(!1), [bF, oF] = (0, KF.useState)(!1), [rF, GF] = (0, KF.useState)(null), kF = null === FF || void 0 === FF ? void 0 : FF.packId, QF = null === FF || void 0 === FF ? void 0 : FF.sourceHash;
      return (0, KF.useEffect)((() => {
        if (iF(!1), GF(null), void 0 === kF) return;
        let FF = !1;
        return Promise.all([(0, VF.hasUsableWebGpuAdapter)(), (0, NF.i)()]).then((cF => {
          let [IF, KF] = cF;
          var sF;
          FF || (AF(IF), iF((null === KF || void 0 === KF || null === (sF = KF.listing) || void 0 === sF ? void 0 : sF.packId) === kF && KF.listing.sourceHash === QF))
        })).catch((cF => {
          console.error("Failed to check whether this shader pack can be used", cF), FF || AF(!1)
        })), () => {
          FF = !0
        }
      }), [kF, QF]), {
        webGpuUsable: sF,
        inUse: uF,
        busy: bF,
        errorKey: rF,
        use: () => {
          null !== FF && async function(FF) {
            oF(!0), GF(null);
            try {
              const {
                installListedShaderPack: KF
              } = await Promise.all([IF.e(99), IF.e(158), IF.e(156), IF.e(328)]).then((() => IF(43954))), sF = await KF({
                packId: FF.packId,
                sourceHash: FF.sourceHash,
                name: FF.name,
                ownerName: FF.ownerName,
                description: FF.description
              });
              if ("failed" === sF.kind) return void GF(wF[sF.reason]);
              iF(!0), SF.d.recordShaderPackDownload(cF, FF.packId).catch((FF => {
                console.error("Failed to count a shader pack's download", FF)
              })), (0, nF.i)()
            } catch (KF) {
              console.error("Failed to use the shader pack", KF), GF("shaderPack:unexpectedError")
            } finally {
              oF(!1)
            }
          }(FF)
        }
      }
    }

    function gF(FF) {
      let {
        packUse: cF
      } = FF;
      const {
        t: IF
      } = (0, tF.F)(), {
        webGpuUsable: KF,
        inUse: sF,
        busy: AF,
        errorKey: uF,
        use: iF
      } = cF, bF = (0, jF.c)(), oF = sF && !bF;
      return (0, LF.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, LF.jsxs)(GF.m, {
          disabled: !0 !== KF || sF || bF,
          loading: AF,
          onClick: iF,
          children: [(0, LF.jsx)(MF.b, {
            name: oF ? "check" : "download"
          }), " ", IF(oF ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), bF && (0, LF.jsx)("div", {
          className: "ShaderPackUseNote",
          children: IF("shaderPack:pausedOnIos")
        }), !bF && !1 === KF && (0, LF.jsx)("div", {
          className: "ShaderPackUseNote",
          children: IF((0, ZF.j)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), uF && (0, LF.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: IF(uF)
        })]
      })
    }

    function WF() {
      var FF;
      const {
        t: cF
      } = (0, tF.F)(), IF = (0, rF.useNavigatePreserveSearch)(), {
        packId: AF
      } = (0, sF.E)(), {
        userContext: uF,
        isUserContextUpdating: iF
      } = (0, JF.e)(), [kF, YF] = (0, KF.useState)(null), [zF, VF] = (0, KF.useState)(null), [RF, pF] = (0, KF.useState)(0), fF = (0, KF.useRef)(0);

      function MF() {
        var FF;
        null !== (FF = (0, rF.getPreviousLocation)()) && void 0 !== FF && FF.startsWith(DF.P) ? IF(-1) : IF(DF.P)
      }(0, BF.b)(MF), (0, XF.e)(), (0, KF.useEffect)((() => {
        if (iF || void 0 === AF) return;
        const FF = ++fF.current;
        VF(null), SF.d.getShaderPack(uF, AF).then((cF => {
          fF.current === FF && YF(cF)
        })).catch((cF => {
          fF.current === FF && (console.error("Failed to get the shader pack", cF), YF(null), VF({
            error: cF
          }))
        }))
      }), [AF, uF, iF, RF]);
      const eF = () => {
          pF((FF => FF + 1))
        },
        CF = (null === kF || void 0 === kF ? void 0 : kF.packId) === AF ? kF : null,
        aF = (0, XF.l)(),
        qF = EF(null !== (FF = null === CF || void 0 === CF ? void 0 : CF.live) && void 0 !== FF ? FF : null),
        PF = null !== CF && void 0 !== CF && CF.live ? (0, LF.jsx)(vF, {
          item: CF.live,
          favourites: aF,
          packUse: qF
        }) : null;
      return (0, LF.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== CF && (0, LF.jsx)(QF.b, {
          meta: (0, bF.X)(CF.name)
        }), (0, LF.jsx)(GF.d, {
          onClick: MF,
          children: cF("shaderPackListing:backToPacks")
        }), null === CF && null === zF && (0, LF.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, LF.jsx)(oF.b, {})
        }), null !== zF && (0, LF.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, DF.v)(zF.error, cF, "shaderPackListing:loadPackFailed"), (0, LF.jsx)(GF.e, {
            onClick: eF,
            children: cF("general:tryAgain")
          })]
        }), null !== CF && null === zF && (0, LF.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, LF.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, LF.jsx)("h1", {
              className: "FullyFancyText",
              children: CF.name
            }), PF]
          }), CF.live && (0, LF.jsx)(HF, {
            item: CF.live
          }), CF.live && (0, LF.jsx)(Fc, {
            item: CF.live,
            ownerPreview: CF.ownerPreview,
            bloxdhubSlug: CF.bloxdhubSlug,
            actions: PF
          }), CF.owner && (0, LF.jsx)(xF, {
            details: CF,
            owner: CF.owner,
            onChanged: eF
          })]
        })]
      })
    }

    function vF(FF) {
      let {
        item: cF,
        favourites: IF,
        packUse: KF
      } = FF;
      const sF = IF.isFavourite(cF.packId);
      return (0, LF.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [VF.featureFlags.settings.canUseShaderPacks && (0, LF.jsx)(gF, {
          packUse: KF
        }), (0, LF.jsx)(GF.v, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            IF.toggle(cF.packId)
          },
          isLiked: !0 === sF,
          isLoading: null === sF
        })]
      })
    }

    function Fc(FF) {
      let {
        item: cF,
        ownerPreview: IF,
        bloxdhubSlug: KF,
        actions: sF
      } = FF;
      const {
        t: iF
      } = (0, tF.F)(), bF = (0, zF.o)(), oF = null === KF ? null : (0, AF.h)(KF);
      return (0, LF.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [cF.description && (0, LF.jsx)("p", {
          className: "ShaderPackDescription",
          children: cF.description
        }), (0, LF.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== IF || null !== oF) && (0, LF.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== IF ? (0, LF.jsxs)(LF.Fragment, {
              children: [(0, LF.jsx)(YF.f, {
                playerSocialPreview: IF,
                showLocation: !1,
                linkToProfile: !0
              }), null !== oF && (0, LF.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: oF,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, LF.jsx)("img", {
                  src: RF,
                  alt: AF.d
                })
              })]
            }) : (0, LF.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: oF,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [AF.d, (0, LF.jsx)("img", {
                src: RF,
                alt: ""
              })]
            })
          }), DF.y.filter((FF => cF.features.includes(FF))).map((FF => (0, LF.jsx)(rF.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, DF.G)(FF),
            children: iF(DF.H[FF])
          }, FF)))]
        }), sF, (0, LF.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, LF.jsxs)("div", {
            children: [(0, LF.jsx)("dt", {
              children: iF("shaderPackListing:downloads")
            }), (0, LF.jsx)("dd", {
              children: (0, uF.N)(cF.downloads)
            })]
          }), (0, LF.jsx)(cc, {
            label: iF("shaderPackListing:updated"),
            time: cF.listedUpdatedAt,
            now: bF
          }), (0, LF.jsx)(cc, {
            label: iF("shaderPackListing:created"),
            time: cF.publishedAt,
            now: bF
          }), null !== cF.gpuCost && (0, LF.jsxs)("div", {
            children: [(0, LF.jsx)("dt", {
              children: iF("shaderPackListing:lag")
            }), (0, LF.jsx)("dd", {
              children: iF("shaderPackListing:lagPercent", {
                percent: String((0, DF.M)(cF.gpuCost))
              })
            })]
          }), (0, LF.jsxs)("div", {
            children: [(0, LF.jsx)("dt", {
              children: iF("shaderPackListing:size")
            }), (0, LF.jsx)("dd", {
              children: iF("shaderPackListing:sizeValue", {
                kilobytes: String((0, DF.K)(cF.sourceBytes))
              })
            })]
          }), (0, LF.jsxs)("div", {
            children: [(0, LF.jsx)("dt", {
              children: iF("shaderPackListing:files")
            }), (0, LF.jsx)("dd", {
              children: cF.fileCount
            })]
          })]
        })]
      })
    }

    function cc(FF) {
      let {
        label: cF,
        time: IF,
        now: KF
      } = FF;
      const {
        t: sF,
        selectedLanguage: AF
      } = (0, tF.F)(), uF = new Date(IF);
      let bF = uF.toLocaleDateString();
      if (KF - IF <= 30 * iF.f) {
        const FF = (0, tF.n)(AF.code, "shaderPackListing:timeAgo");
        bF = sF("shaderPackListing:timeAgo", {
          time: (0, iF.pb)(FF, IF, KF)
        })
      }
      return (0, LF.jsx)(kF.h, {
        tooltipInner: uF.toLocaleString(),
        children: (0, LF.jsxs)("div", {
          children: [(0, LF.jsx)("dt", {
            children: cF
          }), (0, LF.jsx)("dd", {
            children: bF
          })]
        })
      })
    }
  },
  8382: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(1490);

    function iF(FF) {
      let {
        item: cF,
        className: IF
      } = FF;
      const {
        t: KF
      } = (0, AF.F)();
      return null === cF.renderId || cF.previewsOutdated ? (0, uF.jsx)("div", {
        className: sF()("ShaderPackPreviewsNotice", IF),
        children: (0, uF.jsx)("span", {
          children: KF(null === cF.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8396: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(8377),
      uF = IF(1393),
      iF = IF(8373),
      bF = IF(1490);

    function oF(FF) {
      let {
        selected: cF,
        onSelect: IF,
        imageUrl: KF
      } = FF;
      const {
        t: oF
      } = (0, uF.F)();
      return (0, bF.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: AF.L.map((FF => {
          const AF = KF(FF);
          return (0, bF.jsxs)("button", {
            type: "button",
            "aria-pressed": FF === cF,
            className: sF()("ShaderPackViewOption", {
              Selected: FF === cF
            }),
            onClick: () => {
              IF(FF)
            },
            children: [null !== AF && (0, bF.jsx)("img", {
              src: AF,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, bF.jsx)("span", {
              className: "SmallTextBold",
              children: oF(iF.Y[FF])
            })]
          }, FF)
        }))
      })
    }
  },
  6745: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      g: () => uF
    });
    var KF = IF(83);
    const sF = new WeakMap,
      AF = FF => {
        var cF;
        const IF = FF.closest("[data-pad-slider]");
        return IF && null !== (cF = sF.get(IF)) && void 0 !== cF ? cF : null
      },
      uF = (FF, cF) => {
        const IF = (0, KF.useRef)(cF);
        IF.current = cF, (0, KF.useEffect)((() => {
          if (FF.current) return ((FF, cF) => (sF.set(FF, cF), () => {
            sF.get(FF) === cF && sF.delete(FF)
          }))(FF.current, {
            adjust: FF => {
              IF.current.adjust(FF)
            },
            setFraction: FF => {
              IF.current.setFraction(FF)
            },
            endDrag: () => {
              IF.current.endDrag()
            }
          })
        }), [FF])
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);