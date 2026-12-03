export const id = 136;
export const ids = [136];
export const modules = {
  6658: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI,
      g: () => bI,
      j: () => qI,
      m: () => kI
    });
    var WI = sI(73),
      QI = sI(6661),
      TI = sI(5778),
      eI = sI(1714),
      gI = sI(4885),
      MI = sI(1368),
      OI = sI.n(MI),
      lI = sI(1703),
      AI = sI(2200),
      cI = sI(6678),
      zI = sI(1575);

    function JI(II) {
      let {
        label: RI,
        onClick: sI,
        checked: WI,
        circleInfoText: QI,
        className: gI,
        disabled: MI,
        note: lI
      } = II;
      return (0, zI.jsxs)("div", {
        "aria-disabled": MI || void 0,
        "data-pad-focusable": !0,
        className: OI()("SettingBox CheckboxContainer", {
          [gI]: gI,
          SettingBoxDisabled: MI
        }),
        onClick: () => {
          MI || sI(!WI)
        },
        children: [(0, zI.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, zI.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, zI.jsx)(TI.b, {
              className: "SettingsCheckbox",
              checked: WI,
              disabled: MI,
              onChange: () => {}
            })
          }), (0, zI.jsxs)("div", {
            className: "CheckboxText",
            children: [RI, QI && (0, zI.jsx)("span", {
              onClick: II => II.stopPropagation(),
              children: (0, zI.jsx)(eI.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: QI
              })
            })]
          })]
        }), lI && (0, zI.jsx)("div", {
          className: "SettingNote",
          children: lI
        })]
      })
    }

    function qI(II) {
      let {
        name: RI,
        onChange: sI,
        min: QI,
        max: TI,
        step: gI,
        initValue: MI,
        circleInfoText: lI,
        format: AI,
        className: cI,
        padStep: JI,
        disabled: qI = !1,
        selectableMax: XI,
        cappedNote: wI,
        note: kI,
        onChangeComplete: bI,
        labelAction: xI
      } = II;
      const [SI, HI] = (0, WI.useState)(MI), pI = (0, WI.useRef)(MI);
      (0, WI.useEffect)((() => {
        pI.current = MI, HI(MI)
      }), [MI]);
      const vI = void 0 !== XI && XI < TI,
        KI = vI ? {
          "--slider-selectable": (XI - QI) / (TI - QI)
        } : void 0,
        rI = vI && wI ? wI : kI,
        dI = (0, zI.jsxs)("div", {
          className: "SliderText",
          children: [`${RI}: ${AI?AI(SI):SI}`, lI && (0, zI.jsx)(eI.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: lI
          })]
        });
      return (0, zI.jsxs)("div", {
        className: OI()("SettingBox SettingsSliderDiv", {
          [cI]: cI,
          SettingBoxDisabled: qI,
          SliderCapped: vI
        }),
        style: KI,
        children: [void 0 === xI && dI, void 0 !== xI && (0, zI.jsxs)("div", {
          className: "SliderHeader",
          children: [dI, xI]
        }), (0, zI.jsx)("div", {
          className: "SliderDiv",
          children: (0, zI.jsx)(EI, {
            value: SI,
            min: QI,
            max: TI,
            step: gI,
            onChange: II => {
              if (vI && II >= XI && SI === XI) return;
              const RI = vI ? Math.min(II, XI) : II;
              pI.current = RI, HI(RI), sI(RI)
            },
            onChangeComplete: bI && (() => {
              bI(pI.current)
            }),
            format: AI,
            padStep: JI,
            disabled: qI
          })
        }), rI && (0, zI.jsx)("div", {
          className: "SettingNote",
          children: rI
        })]
      })
    }
    const XI = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function wI(II) {
      var RI;
      return (null !== (RI = String(II).split(".")[1]) && void 0 !== RI ? RI : "").length
    }

    function EI(II) {
      let {
        value: RI,
        min: sI,
        max: TI,
        step: eI,
        onChange: gI,
        orientation: MI,
        reverse: OI,
        setIsChanging: lI,
        tooltip: AI,
        labels: JI,
        handleLabel: qI,
        format: EI,
        onChangeStart: kI,
        onChangeComplete: bI,
        padStep: xI,
        disabled: SI = !1
      } = II;
      const HI = (0, WI.useRef)(null),
        pI = (0, WI.useRef)(null);
      (0, WI.useLayoutEffect)((() => {
        var II, RI, sI;
        const WI = null !== (II = null === (RI = HI.current) || void 0 === RI ? void 0 : RI.querySelector(".rangeslider")) && void 0 !== II ? II : null;
        null === WI || void 0 === WI || WI.setAttribute("data-pad-slider", ""), null === WI || void 0 === WI || WI.setAttribute("data-pad-focusable", ""), null === WI || void 0 === WI || null === (sI = WI.querySelector(".rangeslider__handle")) || void 0 === sI || sI.setAttribute("data-pad-slider-handle", ""), pI.current = WI
      }), []), (0, WI.useLayoutEffect)((() => {
        var II, RI;
        SI ? null === (II = pI.current) || void 0 === II || II.setAttribute("aria-disabled", "true") : null === (RI = pI.current) || void 0 === RI || RI.removeAttribute("aria-disabled")
      }), [SI]);
      const vI = Math.max(wI(eI), wI(sI)),
        KI = II => {
          if (II >= TI) return TI;
          if (II <= sI) return sI;
          const RI = Number((Math.round((II - sI) / eI) * eI + sI).toFixed(vI));
          return Math.min(TI, Math.max(sI, RI))
        },
        rI = (0, WI.useRef)(bI);
      rI.current = bI, (0, WI.useEffect)((() => {
        const II = HI.current;
        if (!II) return;
        const RI = II => {
          var RI;
          XI.has(II.key) && (null === (RI = rI.current) || void 0 === RI || RI.call(rI))
        };
        return II.addEventListener("keyup", RI), () => {
          II.removeEventListener("keyup", RI)
        }
      }), []);
      const dI = (0, WI.useRef)(null),
        jI = (0, WI.useRef)((() => {}));
      jI.current = () => {
        null === lI || void 0 === lI || lI(!1), null === bI || void 0 === bI || bI()
      }, (0, WI.useLayoutEffect)((() => {
        const II = dI.current,
          RI = HI.current;
        let sI = !1;
        const WI = () => {
            II.state.active && II.handleEnd()
          },
          QI = II => {
            sI = Array.from(II.touches).some((II => II.target instanceof Node && RI.contains(II.target))), "touchcancel" !== II.type || sI || WI()
          },
          TI = () => {
            sI || document.hasFocus() || WI()
          },
          eI = II => {
            sI || II.buttons !== 1 << [0, 2, 1][II.button] || WI()
          };
        return RI.addEventListener("touchstart", QI, !0), RI.addEventListener("touchend", QI, !0), RI.addEventListener("touchcancel", QI, !0), window.addEventListener("blur", TI), document.addEventListener("mousedown", eI, !0), () => {
          RI.removeEventListener("touchstart", QI, !0), RI.removeEventListener("touchend", QI, !0), RI.removeEventListener("touchcancel", QI, !0), window.removeEventListener("blur", TI), document.removeEventListener("mousedown", eI, !0), document.removeEventListener("mousemove", II.handleDrag), document.removeEventListener("mouseup", II.handleEnd), II.state.active && jI.current()
        }
      }), []);
      const nI = (0, WI.useRef)(!1);
      return (0, cI.e)(pI, {
        adjust: II => {
          if (SI) return;
          const WI = null !== xI && void 0 !== xI ? xI : Math.max(eI, Math.round((TI - sI) / 20 / eI) * eI),
            QI = KI(RI + II * WI * (OI ? -1 : 1));
          QI !== RI && (null === kI || void 0 === kI || kI(), gI(QI), null === bI || void 0 === bI || bI())
        },
        setFraction: II => {
          if (SI) return;
          const WI = KI(sI + (OI ? 1 - II : II) * (TI - sI));
          WI !== RI && (nI.current || (nI.current = !0, null === kI || void 0 === kI || kI()), gI(WI))
        },
        endDrag: () => {
          nI.current && (nI.current = !1, null === bI || void 0 === bI || bI())
        }
      }), (0, zI.jsx)("div", {
        ref: HI,
        style: {
          display: "contents"
        },
        children: (0, zI.jsx)(QI.c, {
          ref: dI,
          value: RI,
          min: sI,
          max: TI,
          step: eI,
          onChange: (II, RI) => {
            if ("keydown" !== RI.type) {
              if ("mousemove" === RI.type && 0 === RI.buttons) return void dI.current.handleEnd();
              if (dI.current.state.limit <= 0) return
            }
            gI(KI(II))
          },
          orientation: MI,
          reverse: OI,
          tooltip: AI,
          labels: JI,
          handleLabel: qI,
          format: EI,
          onChangeStart: () => {
            null === kI || void 0 === kI || kI(), null === lI || void 0 === lI || lI(!0)
          },
          onChangeComplete: () => {
            jI.current()
          }
        })
      })
    }
    async function kI() {
      const II = lI.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await II.getResult() && (0, AI.reloadBloxd)()
    }

    function bI(II) {
      let {
        label: RI,
        options: sI,
        value: WI,
        onChange: QI,
        circleInfoText: TI
      } = II;
      return (0, zI.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, zI.jsxs)("div", {
          className: "SliderText",
          children: [RI, TI && (0, zI.jsx)(eI.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: TI
          })]
        }), (0, zI.jsx)(gI.c, {
          ariaLabel: RI,
          options: sI,
          value: WI,
          onChange: QI
        })]
      })
    }
  },
  8433: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => yI
    });
    var WI = sI(73),
      QI = sI(1934),
      TI = sI(8325),
      eI = sI(1498),
      gI = sI(421),
      MI = sI(1956),
      OI = sI(1845),
      lI = sI(1918),
      AI = sI(1829),
      cI = sI(1714),
      zI = sI(2050),
      JI = sI(4161),
      qI = sI(4278),
      XI = sI(6045),
      wI = sI(1388),
      EI = sI(1895),
      kI = sI(117),
      bI = sI(1468);
    const xI = sI.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var SI = sI(1368),
      HI = sI.n(SI),
      pI = sI(1747),
      vI = sI(1703),
      KI = sI(8318),
      rI = sI(1575);
    const dI = (0, WI.lazy)((() => Promise.all([sI.e(130), sI.e(99), sI.e(158), sI.e(156), sI.e(137)]).then((() => sI(8364))).then((II => ({
      default: II.ShaderPackPublishForm
    })))));

    function jI(II) {
      let {
        details: RI,
        owner: sI,
        onChanged: QI
      } = II;
      const {
        t: eI
      } = (0, bI.H)(), gI = (0, lI.useNavigatePreserveSearch)(), {
        userContext: MI
      } = (0, wI.b)(), [cI, zI] = (0, WI.useState)(!1), [JI, qI] = (0, WI.useState)(null), [XI, kI] = (0, WI.useState)(!1), {
        packId: xI,
        name: SI,
        description: jI,
        live: nI
      } = RI;
      async function ZI(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI;
        zI(!0), qI(null);
        try {
          await II(), RI()
        } catch (sI) {
          console.error("Failed to change a shader pack", sI), qI((0, KI.r)(sI, eI, "shaderPackListing:ownerActionFailed"))
        } finally {
          zI(!1)
        }
      }
      const LI = (0, KI.n)(MI);
      return (0, rI.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, rI.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: eI("general:manage")
        }), (0, KI.T)(sI, !(null === nI || void 0 === nI || !nI.renderId), Date.now(), eI).map((II => (0, rI.jsxs)("div", {
          className: HI()("ShaderPackOwnerNotice", {
            Warning: "warning" === II.tone
          }),
          children: [(0, rI.jsx)(pI.b, {
            name: "warning" === II.tone ? "triangle-exclamation" : "circle-info"
          }), (0, rI.jsxs)("div", {
            children: [II.text, II.detail && (0, rI.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: II.detail
            })]
          })]
        }, II.text))), RI.ban && (0, rI.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, rI.jsx)(pI.b, {
            name: "ban"
          }), (0, rI.jsxs)("div", {
            children: ["Banned by ", RI.ban.byName, " on ", new Date(RI.ban.at).toLocaleString()]
          })]
        }), JI && (0, rI.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: JI
        }), (0, rI.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, rI.jsxs)(AI.V, {
            disabled: cI,
            onClick: () => {
              !async function() {
                const II = await vI.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: SI,
                  maxLength: TI.D,
                  submitText: "general:save",
                  validate: II => II.trim().length < TI.G ? eI("shaderPackListing:nameTooShort", {
                    min: String(TI.G)
                  }) : null
                }).getResult();
                "notificationTornDown" !== II && "submit" === (null === II || void 0 === II ? void 0 : II.type) && II.value.trim() !== SI && await ZI((() => EI.c.updateShaderPack(MI, {
                  packId: xI,
                  name: II.value.trim()
                })))
              }()
            },
            children: [(0, rI.jsx)(pI.b, {
              name: "pen"
            }), " ", eI("shaderPackListing:rename")]
          }), (0, rI.jsxs)(AI.V, {
            disabled: cI,
            onClick: () => {
              !async function() {
                const II = await vI.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: jI,
                  maxLength: TI.x,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== II && "submit" === (null === II || void 0 === II ? void 0 : II.type) && II.value.trim() !== jI && await ZI((() => EI.c.updateShaderPack(MI, {
                  packId: xI,
                  description: II.value.trim()
                })))
              }()
            },
            children: [(0, rI.jsx)(pI.b, {
              name: "file-lines"
            }), " ", eI("shaderPackListing:editDescription")]
          }), (0, rI.jsxs)(AI.V, {
            disabled: cI || sI.isBanned && !sI.listed,
            onClick: () => {
              ZI((() => EI.c.updateShaderPack(MI, {
                packId: xI,
                listed: !sI.listed
              })))
            },
            children: [(0, rI.jsx)(pI.b, {
              name: sI.listed ? "eye-slash" : "eye"
            }), " ", eI(sI.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !sI.isBanned && (0, rI.jsxs)(AI.g, {
            disabled: cI,
            onClick: () => {
              kI(!XI)
            },
            children: [(0, rI.jsx)(pI.b, {
              name: "upload"
            }), " ", eI("shaderPackListing:uploadVersion")]
          }), (0, rI.jsxs)(AI.S, {
            disabled: cI || sI.isBanned,
            onClick: () => {
              !async function() {
                !0 === await vI.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await ZI((() => EI.c.deleteShaderPack(MI, xI)), (() => {
                  gI(`${KI.P}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, rI.jsx)(pI.b, {
              name: "trash-can"
            }), " ", eI("general:delete")]
          }), LI && (0, rI.jsxs)(AI.S, {
            disabled: cI,
            onClick: () => {
              ZI((() => EI.c.setShaderPackBanned(MI, xI, !sI.isBanned)))
            },
            children: [(0, rI.jsx)(pI.b, {
              name: sI.isBanned ? "circle-check" : "ban"
            }), " ", sI.isBanned ? "Unban" : "Ban"]
          })]
        }), XI && (0, rI.jsx)(WI.Suspense, {
          fallback: (0, rI.jsx)(OI.b, {}),
          children: (0, rI.jsx)(dI, {
            existing: {
              packId: xI,
              name: SI,
              description: jI
            },
            onPublished: () => {
              kI(!1), QI()
            }
          })
        })]
      })
    }
    var nI = sI(95),
      ZI = sI(2399),
      LI = sI(1557),
      CI = sI(6678),
      FI = sI(1475),
      iI = sI(8340),
      mI = sI(8334),
      VI = sI(8352);

    function DI(II) {
      let {
        item: RI
      } = II;
      const {
        t: sI
      } = (0, bI.H)(), [QI] = (0, iI.g)(), [eI, gI] = (0, WI.useState)(QI), [MI, OI] = (0, WI.useState)(!1), [lI, AI] = (0, WI.useState)(!1), {
        s3Url: cI
      } = FI.clientSideServerUrls, {
        width: zI,
        height: JI
      } = TI.y.large, qI = (0, TI.A)(cI, RI, eI, "large"), {
        renderVersion: XI
      } = RI;
      return (0, rI.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, rI.jsx)(VI.d, {
          selected: eI,
          onSelect: II => {
            gI(II), OI(!1)
          },
          imageUrl: II => (0, TI.A)(cI, RI, II, "thumb")
        }), (0, rI.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!MI && (0, rI.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === XI ? void 0 : sI("shaderPackListing:fullSize"),
            disabled: null === XI,
            onClick: () => {
              AI(!0)
            },
            children: [(0, rI.jsx)("img", {
              src: qI,
              width: zI,
              height: JI,
              alt: sI(KI.cb[eI]),
              draggable: !1
            }), (0, rI.jsx)(mI.e, {
              item: RI
            })]
          }), !MI && null !== XI && (0, rI.jsxs)(YI, {
            side: "Right",
            onClick: () => {
              OI(!0)
            },
            children: [(0, rI.jsx)(pI.b, {
              name: "arrows-left-right"
            }), " ", sI("shaderPackListing:compare")]
          }), MI && null !== XI && (0, rI.jsx)(fI, {
            item: RI,
            packUrl: qI,
            baselineUrl: (0, TI.v)(cI, XI, eI, "large")
          }), MI && (0, rI.jsx)(YI, {
            side: "Left",
            onClick: () => {
              OI(!1)
            },
            children: sI("shaderPackListing:withPack")
          }), MI && (0, rI.jsx)(YI, {
            side: "Right",
            onClick: () => {
              OI(!1)
            },
            children: sI("shaderPackListing:withoutPack")
          })]
        }), lI && (0, rI.jsx)(BI, {
          fullUrl: (0, TI.A)(cI, RI, eI, "full"),
          largeUrl: qI,
          alt: sI(KI.cb[eI]),
          onClose: () => {
            AI(!1)
          }
        })]
      })
    }

    function BI(II) {
      let {
        fullUrl: RI,
        largeUrl: sI,
        alt: QI,
        onClose: TI
      } = II;
      const eI = (0, WI.useRef)(null);
      return (0, LI.s)("popup", eI, TI), (0, WI.useEffect)((() => {
        function II(II) {
          "Escape" === II.key && (II.stopPropagation(), TI())
        }
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), [TI]), (0, nI.createPortal)((0, rI.jsxs)("div", {
        ref: eI,
        className: "ShaderPackFullSize",
        onClick: TI,
        children: [(0, rI.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: RI,
          alt: QI,
          draggable: !1,
          style: {
            backgroundImage: `url(${sI})`
          }
        }), (0, rI.jsx)(AI.o, {
          className: "ShaderPackFullSizeClose",
          onClick: TI
        })]
      }), document.body)
    }
    const tI = 5;

    function fI(II) {
      let {
        item: RI,
        packUrl: sI,
        baselineUrl: QI
      } = II;
      const {
        t: eI
      } = (0, bI.H)(), [gI, MI] = (0, WI.useState)(50), OI = (0, WI.useRef)(!1), lI = (0, WI.useRef)(null), {
        width: AI,
        height: cI
      } = TI.y.large;

      function zI(II) {
        MI((RI => (0, ZI.f)(RI + II, 0, 100)))
      }

      function JI(II) {
        const RI = II.currentTarget.getBoundingClientRect();
        MI((0, ZI.f)((II.clientX - RI.left) / RI.width * 100, 0, 100))
      }
      return (0, CI.e)(lI, {
        adjust: II => {
          zI(II * tI)
        },
        setFraction: II => {
          MI(100 * II)
        },
        endDrag: () => {}
      }), (0, rI.jsxs)("div", {
        ref: lI,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": eI("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(gI),
        style: {
          "--split": `${gI}%`
        },
        onKeyDown: function(II) {
          const RI = "ArrowLeft" === II.key ? -tI : "ArrowRight" === II.key ? tI : 0;
          0 !== RI && (II.preventDefault(), zI(RI))
        },
        onPointerDown: II => {
          OI.current = !0, II.currentTarget.setPointerCapture(II.pointerId), JI(II)
        },
        onPointerMove: II => {
          OI.current && JI(II)
        },
        onPointerUp: () => {
          OI.current = !1
        },
        onPointerCancel: () => {
          OI.current = !1
        },
        children: [(0, rI.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: QI,
          width: AI,
          height: cI,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${sI})`
          }
        }), (0, rI.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, rI.jsx)("img", {
          className: "ShaderPackComparePack",
          src: sI,
          width: AI,
          height: cI,
          alt: "",
          draggable: !1
        }), (0, rI.jsx)(mI.e, {
          item: RI,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function YI(II) {
      let {
        side: RI,
        onClick: sI,
        children: WI
      } = II;
      return (0, rI.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${RI}`,
        onClick: sI,
        children: (0, rI.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: WI
        })
      })
    }
    var UI = sI(6658),
      GI = sI(397),
      uI = sI(882),
      NI = sI(4544);
    const aI = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function oI(II) {
      const {
        userContext: RI
      } = (0, wI.b)(), [QI, TI] = (0, WI.useState)(null), [eI, gI] = (0, WI.useState)(!1), [MI, OI] = (0, WI.useState)(!1), [lI, AI] = (0, WI.useState)(null), cI = null === II || void 0 === II ? void 0 : II.packId, zI = null === II || void 0 === II ? void 0 : II.sourceHash;
      return (0, WI.useEffect)((() => {
        if (gI(!1), AI(null), void 0 === cI) return;
        let II = !1;
        return Promise.all([(0, kI.hasUsableWebGpuAdapter)(), (0, NI.h)()]).then((RI => {
          let [sI, WI] = RI;
          var QI;
          II || (TI(sI), gI((null === WI || void 0 === WI || null === (QI = WI.listing) || void 0 === QI ? void 0 : QI.packId) === cI && WI.listing.sourceHash === zI))
        })).catch((RI => {
          console.error("Failed to check whether this shader pack can be used", RI), II || TI(!1)
        })), () => {
          II = !0
        }
      }), [cI, zI]), {
        webGpuUsable: QI,
        inUse: eI,
        busy: MI,
        errorKey: lI,
        use: () => {
          null !== II && async function(II) {
            OI(!0), AI(null);
            try {
              const {
                installListedShaderPack: WI
              } = await Promise.all([sI.e(99), sI.e(158), sI.e(156), sI.e(329)]).then((() => sI(44143))), QI = await WI({
                packId: II.packId,
                sourceHash: II.sourceHash,
                name: II.name,
                ownerName: II.ownerName,
                description: II.description
              });
              if ("failed" === QI.kind) return void AI(aI[QI.reason]);
              gI(!0), EI.c.recordShaderPackDownload(RI, II.packId).catch((II => {
                console.error("Failed to count a shader pack's download", II)
              })), (0, UI.m)()
            } catch (WI) {
              console.error("Failed to use the shader pack", WI), AI("shaderPack:unexpectedError")
            } finally {
              OI(!1)
            }
          }(II)
        }
      }
    }

    function PI(II) {
      let {
        packUse: RI
      } = II;
      const {
        t: sI
      } = (0, bI.H)(), {
        webGpuUsable: WI,
        inUse: QI,
        busy: TI,
        errorKey: eI,
        use: gI
      } = RI, MI = (0, uI.d)(), OI = QI && !MI;
      return (0, rI.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, rI.jsxs)(AI.s, {
          disabled: !0 !== WI || QI || MI,
          loading: TI,
          onClick: gI,
          children: [(0, rI.jsx)(pI.b, {
            name: OI ? "check" : "download"
          }), " ", sI(OI ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), MI && (0, rI.jsx)("div", {
          className: "ShaderPackUseNote",
          children: sI("shaderPack:pausedOnIos")
        }), !MI && !1 === WI && (0, rI.jsx)("div", {
          className: "ShaderPackUseNote",
          children: sI((0, GI.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), eI && (0, rI.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: sI(eI)
        })]
      })
    }

    function yI() {
      var II;
      const {
        t: RI
      } = (0, bI.H)(), sI = (0, lI.useNavigatePreserveSearch)(), {
        packId: TI
      } = (0, QI.E)(), {
        userContext: eI,
        isUserContextUpdating: gI
      } = (0, wI.b)(), [cI, JI] = (0, WI.useState)(null), [qI, kI] = (0, WI.useState)(null), [xI, SI] = (0, WI.useState)(0), HI = (0, WI.useRef)(0);

      function pI() {
        var II;
        null !== (II = (0, lI.getPreviousLocation)()) && void 0 !== II && II.startsWith(KI.P) ? sI(-1) : sI(KI.P)
      }(0, XI.b)(pI), (0, iI.b)(), (0, WI.useEffect)((() => {
        if (gI || void 0 === TI) return;
        const II = ++HI.current;
        kI(null), EI.c.getShaderPack(eI, TI).then((RI => {
          HI.current === II && JI(RI)
        })).catch((RI => {
          HI.current === II && (console.error("Failed to get the shader pack", RI), JI(null), kI({
            error: RI
          }))
        }))
      }), [TI, eI, gI, xI]);
      const vI = () => {
          SI((II => II + 1))
        },
        dI = (null === cI || void 0 === cI ? void 0 : cI.packId) === TI ? cI : null,
        nI = (0, iI.h)(),
        ZI = oI(null !== (II = null === dI || void 0 === dI ? void 0 : dI.live) && void 0 !== II ? II : null),
        LI = null !== dI && void 0 !== dI && dI.live ? (0, rI.jsx)(hI, {
          item: dI.live,
          favourites: nI,
          packUse: ZI
        }) : null;
      return (0, rI.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== dI && (0, rI.jsx)(zI.b, {
          meta: (0, MI.Z)(dI.name)
        }), (0, rI.jsx)(AI.c, {
          onClick: pI,
          children: RI("shaderPackListing:backToPacks")
        }), null === dI && null === qI && (0, rI.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, rI.jsx)(OI.b, {})
        }), null !== qI && (0, rI.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, KI.r)(qI.error, RI, "shaderPackListing:loadPackFailed"), (0, rI.jsx)(AI.g, {
            onClick: vI,
            children: RI("general:tryAgain")
          })]
        }), null !== dI && null === qI && (0, rI.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, rI.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, rI.jsx)("h1", {
              className: "FullyFancyText",
              children: dI.name
            }), LI]
          }), dI.live && (0, rI.jsx)(DI, {
            item: dI.live
          }), dI.live && (0, rI.jsx)(IR, {
            item: dI.live,
            ownerPreview: dI.ownerPreview,
            bloxdhubSlug: dI.bloxdhubSlug,
            actions: LI
          }), dI.owner && (0, rI.jsx)(jI, {
            details: dI,
            owner: dI.owner,
            onChanged: vI
          })]
        })]
      })
    }

    function hI(II) {
      let {
        item: RI,
        favourites: sI,
        packUse: WI
      } = II;
      const QI = sI.isFavourite(RI.packId);
      return (0, rI.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [kI.featureFlags.settings.canUseShaderPacks && (0, rI.jsx)(PI, {
          packUse: WI
        }), (0, rI.jsx)(AI.C, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            sI.toggle(RI.packId)
          },
          isLiked: !0 === QI,
          isLoading: null === QI
        })]
      })
    }

    function IR(II) {
      let {
        item: RI,
        ownerPreview: sI,
        bloxdhubSlug: WI,
        actions: QI
      } = II;
      const {
        t: gI
      } = (0, bI.H)(), MI = (0, qI.q)(), OI = null === WI ? null : (0, TI.g)(WI);
      return (0, rI.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [RI.description && (0, rI.jsx)("p", {
          className: "ShaderPackDescription",
          children: RI.description
        }), (0, rI.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== sI || null !== OI) && (0, rI.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== sI ? (0, rI.jsxs)(rI.Fragment, {
              children: [(0, rI.jsx)(JI.e, {
                playerSocialPreview: sI,
                showLocation: !1,
                linkToProfile: !0
              }), null !== OI && (0, rI.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: OI,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, rI.jsx)("img", {
                  src: xI,
                  alt: TI.c
                })
              })]
            }) : (0, rI.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: OI,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [TI.c, (0, rI.jsx)("img", {
                src: xI,
                alt: ""
              })]
            })
          }), KI.t.filter((II => RI.features.includes(II))).map((II => (0, rI.jsx)(lI.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, KI.G)(II),
            children: gI(KI.I[II])
          }, II)))]
        }), QI, (0, rI.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, rI.jsxs)("div", {
            children: [(0, rI.jsx)("dt", {
              children: gI("shaderPackListing:downloads")
            }), (0, rI.jsx)("dd", {
              children: (0, eI.Q)(RI.downloads)
            })]
          }), (0, rI.jsx)(RR, {
            label: gI("shaderPackListing:updated"),
            time: RI.listedUpdatedAt,
            now: MI
          }), (0, rI.jsx)(RR, {
            label: gI("shaderPackListing:created"),
            time: RI.publishedAt,
            now: MI
          }), null !== RI.gpuCost && (0, rI.jsxs)("div", {
            children: [(0, rI.jsx)("dt", {
              children: gI("shaderPackListing:lag")
            }), (0, rI.jsx)("dd", {
              children: gI("shaderPackListing:lagPercent", {
                percent: String((0, KI.O)(RI.gpuCost))
              })
            })]
          }), (0, rI.jsxs)("div", {
            children: [(0, rI.jsx)("dt", {
              children: gI("shaderPackListing:size")
            }), (0, rI.jsx)("dd", {
              children: gI("shaderPackListing:sizeValue", {
                kilobytes: String((0, KI.K)(RI.sourceBytes))
              })
            })]
          }), (0, rI.jsxs)("div", {
            children: [(0, rI.jsx)("dt", {
              children: gI("shaderPackListing:files")
            }), (0, rI.jsx)("dd", {
              children: RI.fileCount
            })]
          })]
        })]
      })
    }

    function RR(II) {
      let {
        label: RI,
        time: sI,
        now: WI
      } = II;
      const {
        t: QI,
        selectedLanguage: TI
      } = (0, bI.H)(), eI = new Date(sI);
      let MI = eI.toLocaleDateString();
      if (WI - sI <= 30 * gI.e) {
        const II = (0, bI.q)(TI.code, "shaderPackListing:timeAgo");
        MI = QI("shaderPackListing:timeAgo", {
          time: (0, gI.kb)(II, sI, WI)
        })
      }
      return (0, rI.jsx)(cI.g, {
        tooltipInner: eI.toLocaleString(),
        children: (0, rI.jsxs)("div", {
          children: [(0, rI.jsx)("dt", {
            children: RI
          }), (0, rI.jsx)("dd", {
            children: MI
          })]
        })
      })
    }
  },
  8334: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(1575);

    function gI(II) {
      let {
        item: RI,
        className: sI
      } = II;
      const {
        t: WI
      } = (0, TI.H)();
      return null === RI.renderId || RI.previewsOutdated ? (0, eI.jsx)("div", {
        className: QI()("ShaderPackPreviewsNotice", sI),
        children: (0, eI.jsx)("span", {
          children: WI(null === RI.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8352: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(8325),
      eI = sI(1468),
      gI = sI(8318),
      MI = sI(1575);

    function OI(II) {
      let {
        selected: RI,
        onSelect: sI,
        imageUrl: WI
      } = II;
      const {
        t: OI
      } = (0, eI.H)();
      return (0, MI.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: TI.J.map((II => {
          const TI = WI(II);
          return (0, MI.jsxs)("button", {
            type: "button",
            "aria-pressed": II === RI,
            className: QI()("ShaderPackViewOption", {
              Selected: II === RI
            }),
            onClick: () => {
              sI(II)
            },
            children: [null !== TI && (0, MI.jsx)("img", {
              src: TI,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, MI.jsx)("span", {
              className: "SmallTextBold",
              children: OI(gI.cb[II])
            })]
          }, II)
        }))
      })
    }
  },
  6678: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      e: () => eI
    });
    var WI = sI(73);
    const QI = new WeakMap,
      TI = II => {
        var RI;
        const sI = II.closest("[data-pad-slider]");
        return sI && null !== (RI = QI.get(sI)) && void 0 !== RI ? RI : null
      },
      eI = (II, RI) => {
        const sI = (0, WI.useRef)(RI);
        sI.current = RI, (0, WI.useEffect)((() => {
          if (II.current) return ((II, RI) => (QI.set(II, RI), () => {
            QI.get(II) === RI && QI.delete(II)
          }))(II.current, {
            adjust: II => {
              sI.current.adjust(II)
            },
            setFraction: II => {
              sI.current.setFraction(II)
            },
            endDrag: () => {
              sI.current.endDrag()
            }
          })
        }), [II])
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);