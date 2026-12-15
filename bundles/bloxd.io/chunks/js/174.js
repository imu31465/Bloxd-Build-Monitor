export const id = 174;
export const ids = [174];
export const modules = {
  9224: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wO,
      e: () => cO,
      i: () => bO,
      l: () => KO
    });
    var kO = EO(58),
      LO = EO(9227),
      zO = EO(6302),
      nO = EO(1643),
      dO = EO(4740),
      BO = EO(1230),
      HO = EO.n(BO),
      QO = EO(1631),
      hO = EO(2158),
      VO = EO(9217),
      tO = EO(9256),
      gO = EO(1265);

    function wO(OO) {
      let {
        label: yO,
        onClick: EO,
        checked: kO,
        circleInfoText: LO,
        className: dO,
        disabled: BO,
        note: QO
      } = OO;
      return (0, gO.jsxs)("div", {
        "aria-disabled": BO || void 0,
        "data-pad-focusable": !0,
        className: HO()("SettingBox CheckboxContainer", {
          [dO]: dO,
          SettingBoxDisabled: BO
        }),
        onClick: () => {
          BO || EO(!kO)
        },
        children: [(0, gO.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, gO.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, gO.jsx)(zO.d, {
              className: "SettingsCheckbox",
              checked: kO,
              disabled: BO,
              onChange: () => {}
            })
          }), (0, gO.jsxs)("div", {
            className: "CheckboxText",
            children: [yO, LO && (0, gO.jsx)("span", {
              onClick: OO => OO.stopPropagation(),
              children: (0, gO.jsx)(nO.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: LO
              })
            })]
          })]
        }), QO && (0, gO.jsx)("div", {
          className: "SettingNote",
          children: QO
        })]
      })
    }

    function bO(OO) {
      let {
        name: yO,
        onChange: EO,
        min: LO,
        max: zO,
        step: dO,
        initValue: BO,
        circleInfoText: QO,
        format: hO,
        formatLabel: VO = hO,
        className: tO,
        padStep: wO,
        disabled: bO = !1,
        selectableMax: DO,
        cappedNote: UO,
        cappedNoteOnPush: KO = !1,
        note: cO,
        onChangeComplete: FO,
        labelAction: fO
      } = OO;
      const [GO, ZO] = (0, kO.useState)(BO), vO = (0, kO.useRef)(BO), [JO, pO] = (0, kO.useState)(!1);
      (0, kO.useEffect)((() => {
        BO !== vO.current && pO(!1), vO.current = BO, ZO(BO)
      }), [BO]), (0, kO.useEffect)((() => {
        pO(!1)
      }), [DO]);
      const mO = void 0 !== DO && DO < zO,
        jO = mO ? {
          "--slider-selectable": (DO - LO) / (zO - LO)
        } : void 0,
        sO = mO && UO && (!KO || JO) ? UO : cO,
        oO = (0, gO.jsxs)("div", {
          className: "SliderText",
          children: [`${yO}: ${VO?VO(GO):GO}`, QO && (0, gO.jsx)(nO.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: QO
          })]
        });
      return (0, gO.jsxs)("div", {
        className: HO()("SettingBox SettingsSliderDiv", {
          [tO]: tO,
          SettingBoxDisabled: bO,
          SliderCapped: mO
        }),
        style: jO,
        children: [void 0 === fO && oO, void 0 !== fO && (0, gO.jsxs)("div", {
          className: "SliderHeader",
          children: [oO, fO]
        }), (0, gO.jsx)("div", {
          className: "SliderDiv",
          children: (0, gO.jsx)(RO, {
            value: GO,
            min: LO,
            max: zO,
            step: dO,
            onChange: OO => {
              if (mO && OO > DO && pO(!0), mO && OO >= DO && GO === DO) return;
              const yO = mO ? Math.min(OO, DO) : OO;
              mO && yO < DO && pO(!1), vO.current = yO, ZO(yO), EO(yO)
            },
            onChangeComplete: FO && (() => {
              FO(vO.current)
            }),
            format: hO,
            padStep: wO,
            disabled: bO
          })
        }), sO && (0, gO.jsx)("div", {
          className: "SettingNote",
          children: sO
        })]
      })
    }
    const DO = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function UO(OO) {
      var yO;
      return (null !== (yO = String(OO).split(".")[1]) && void 0 !== yO ? yO : "").length
    }

    function RO(OO) {
      let {
        value: yO,
        min: EO,
        max: zO,
        step: nO,
        onChange: dO,
        orientation: BO,
        reverse: HO,
        setIsChanging: QO,
        tooltip: hO,
        labels: wO,
        handleLabel: bO,
        format: RO,
        onChangeStart: KO,
        onChangeComplete: cO,
        padStep: FO,
        disabled: fO = !1
      } = OO;
      const GO = (0, kO.useRef)(null),
        ZO = (0, kO.useRef)(null);
      (0, kO.useLayoutEffect)((() => {
        var OO, yO, EO;
        const kO = null !== (OO = null === (yO = GO.current) || void 0 === yO ? void 0 : yO.querySelector(".rangeslider")) && void 0 !== OO ? OO : null;
        null === kO || void 0 === kO || kO.setAttribute("data-pad-slider", ""), null === kO || void 0 === kO || kO.setAttribute("data-pad-focusable", ""), null === kO || void 0 === kO || null === (EO = kO.querySelector(".rangeslider__handle")) || void 0 === EO || EO.setAttribute("data-pad-slider-handle", ""), ZO.current = kO
      }), []), (0, kO.useLayoutEffect)((() => {
        var OO, yO;
        fO ? null === (OO = ZO.current) || void 0 === OO || OO.setAttribute("aria-disabled", "true") : null === (yO = ZO.current) || void 0 === yO || yO.removeAttribute("aria-disabled")
      }), [fO]);
      const vO = Math.max(UO(nO), UO(EO)),
        JO = OO => {
          if (OO >= zO) return zO;
          if (OO <= EO) return EO;
          const yO = Number((Math.round((OO - EO) / nO) * nO + EO).toFixed(vO));
          return Math.min(zO, Math.max(EO, yO))
        },
        pO = (0, kO.useRef)(cO);
      pO.current = cO, (0, kO.useEffect)((() => {
        const OO = GO.current;
        if (!OO) return;
        const yO = OO => {
          var yO;
          DO.has(OO.key) && (null === (yO = pO.current) || void 0 === yO || yO.call(pO))
        };
        return OO.addEventListener("keyup", yO), () => {
          OO.removeEventListener("keyup", yO)
        }
      }), []);
      const mO = (0, kO.useRef)(null),
        jO = (0, kO.useRef)((() => {}));
      jO.current = () => {
        null === QO || void 0 === QO || QO(!1), null === cO || void 0 === cO || cO()
      }, (0, kO.useLayoutEffect)((() => {
        const OO = mO.current,
          yO = GO.current;
        let EO = !1;
        const kO = () => {
            OO.state.active && OO.handleEnd()
          },
          LO = OO => {
            EO = Array.from(OO.touches).some((OO => OO.target instanceof Node && yO.contains(OO.target))), "touchcancel" !== OO.type || EO || kO()
          },
          zO = () => {
            EO || document.hasFocus() || kO()
          },
          nO = OO => {
            EO || OO.buttons !== 1 << [0, 2, 1][OO.button] || kO()
          };
        return yO.addEventListener("touchstart", LO, !0), yO.addEventListener("touchend", LO, !0), yO.addEventListener("touchcancel", LO, !0), window.addEventListener("blur", zO), document.addEventListener("mousedown", nO, !0), () => {
          yO.removeEventListener("touchstart", LO, !0), yO.removeEventListener("touchend", LO, !0), yO.removeEventListener("touchcancel", LO, !0), window.removeEventListener("blur", zO), document.removeEventListener("mousedown", nO, !0), document.removeEventListener("mousemove", OO.handleDrag), document.removeEventListener("mouseup", OO.handleEnd), OO.state.active && jO.current()
        }
      }), []);
      const sO = (0, kO.useRef)(!1);
      return (0, VO.c)(ZO, {
        adjust: OO => {
          if (fO) return;
          const kO = null !== FO && void 0 !== FO ? FO : Math.max(nO, Math.round((zO - EO) / 20 / nO) * nO),
            LO = JO(yO + OO * kO * (HO ? -1 : 1));
          LO !== yO && (null === KO || void 0 === KO || KO(), dO(LO), null === cO || void 0 === cO || cO())
        },
        setFraction: OO => {
          if (fO) return;
          const kO = JO(EO + (HO ? 1 - OO : OO) * (zO - EO));
          kO !== yO && (sO.current || (sO.current = !0, null === KO || void 0 === KO || KO()), dO(kO))
        },
        endDrag: () => {
          sO.current && (sO.current = !1, null === cO || void 0 === cO || cO())
        }
      }), (0, gO.jsx)("div", {
        ref: GO,
        style: {
          display: "contents"
        },
        ...tO.d,
        children: (0, gO.jsx)(LO.d, {
          ref: mO,
          value: yO,
          min: EO,
          max: zO,
          step: nO,
          onChange: (OO, yO) => {
            if ("keydown" !== yO.type) {
              if ("mousemove" === yO.type && 0 === yO.buttons) return void mO.current.handleEnd();
              if (mO.current.state.limit <= 0) return
            }
            dO(JO(OO))
          },
          orientation: BO,
          reverse: HO,
          tooltip: hO,
          labels: wO,
          handleLabel: bO,
          format: RO,
          onChangeStart: () => {
            null === KO || void 0 === KO || KO(), null === QO || void 0 === QO || QO(!0)
          },
          onChangeComplete: () => {
            jO.current()
          }
        })
      })
    }
    async function KO() {
      const OO = QO.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await OO.getResult() && (0, hO.reloadBloxd)()
    }

    function cO(OO) {
      let {
        label: yO,
        options: EO,
        value: kO,
        onChange: LO,
        circleInfoText: zO
      } = OO;
      return (0, gO.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, gO.jsxs)("div", {
          className: "SliderText",
          children: [yO, zO && (0, gO.jsx)(nO.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: zO
          })]
        }), (0, gO.jsx)(dO.c, {
          ariaLabel: yO,
          options: EO,
          value: kO,
          onChange: LO
        })]
      })
    }
  },
  9213: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => MO
    });
    var kO = EO(58),
      LO = EO(1836),
      zO = EO(9106),
      nO = EO(393),
      dO = EO(404),
      BO = EO(1857),
      HO = EO(1772),
      QO = EO(1829),
      hO = EO(1768),
      VO = EO(1643),
      tO = EO(1940),
      gO = EO(4626),
      wO = EO(5197),
      bO = EO(6534),
      DO = EO(1284),
      UO = EO(1812),
      RO = EO(92),
      KO = EO(1358);
    const cO = EO.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var FO = EO(1230),
      fO = EO.n(FO),
      GO = EO(1674),
      ZO = EO(1631),
      vO = EO(9098),
      JO = EO(1265);
    const pO = (0, kO.lazy)((() => Promise.all([EO.e(145), EO.e(104), EO.e(176), EO.e(175), EO.e(152), EO.e(711)]).then((() => EO(9144))).then((OO => ({
      default: OO.ShaderPackPublishForm
    })))));

    function mO(OO) {
      let {
        details: yO,
        owner: EO,
        onChanged: LO
      } = OO;
      const {
        t: nO
      } = (0, KO.B)(), dO = (0, QO.useNavigatePreserveSearch)(), {
        userContext: BO
      } = (0, DO.d)(), [VO, tO] = (0, kO.useState)(!1), [gO, wO] = (0, kO.useState)(null), [bO, RO] = (0, kO.useState)(!1), {
        packId: cO,
        name: FO,
        description: mO,
        live: jO
      } = yO;
      async function sO(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LO;
        tO(!0), wO(null);
        try {
          await OO(), yO()
        } catch (EO) {
          console.error("Failed to change a shader pack", EO), wO((0, vO.z)(EO, nO, "shaderPackListing:ownerActionFailed"))
        } finally {
          tO(!1)
        }
      }
      const oO = (0, vO.s)(BO);
      return (0, JO.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, JO.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: nO("general:manage")
        }), (0, vO.Y)(EO, !(null === jO || void 0 === jO || !jO.renderId), Date.now(), nO).map((OO => (0, JO.jsxs)("div", {
          className: fO()("ShaderPackOwnerNotice", {
            Warning: "warning" === OO.tone
          }),
          children: [(0, JO.jsx)(GO.c, {
            name: "warning" === OO.tone ? "triangle-exclamation" : "circle-info"
          }), (0, JO.jsxs)("div", {
            children: [OO.text, OO.detail && (0, JO.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: OO.detail
            })]
          })]
        }, OO.text))), yO.ban && (0, JO.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, JO.jsx)(GO.c, {
            name: "ban"
          }), (0, JO.jsxs)("div", {
            children: ["Banned by ", yO.ban.byName, " on ", new Date(yO.ban.at).toLocaleString()]
          })]
        }), gO && (0, JO.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: gO
        }), (0, JO.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, JO.jsxs)(hO.X, {
            disabled: VO,
            onClick: () => {
              !async function() {
                const OO = await ZO.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: FO,
                  maxLength: zO.G,
                  submitText: "general:save",
                  validate: OO => OO.trim().length < zO.I ? nO("shaderPackListing:nameTooShort", {
                    min: String(zO.I)
                  }) : null
                }).getResult();
                "notificationTornDown" !== OO && "submit" === (null === OO || void 0 === OO ? void 0 : OO.type) && OO.value.trim() !== FO && await sO((() => UO.d.updateShaderPack(BO, {
                  packId: cO,
                  name: OO.value.trim()
                })))
              }()
            },
            children: [(0, JO.jsx)(GO.c, {
              name: "pen"
            }), " ", nO("shaderPackListing:rename")]
          }), (0, JO.jsxs)(hO.X, {
            disabled: VO,
            onClick: () => {
              !async function() {
                const OO = await ZO.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: mO,
                  maxLength: zO.w,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== OO && "submit" === (null === OO || void 0 === OO ? void 0 : OO.type) && OO.value.trim() !== mO && await sO((() => UO.d.updateShaderPack(BO, {
                  packId: cO,
                  description: OO.value.trim()
                })))
              }()
            },
            children: [(0, JO.jsx)(GO.c, {
              name: "file-lines"
            }), " ", nO("shaderPackListing:editDescription")]
          }), (0, JO.jsxs)(hO.X, {
            disabled: VO || EO.isBanned && !EO.listed,
            onClick: () => {
              sO((() => UO.d.updateShaderPack(BO, {
                packId: cO,
                listed: !EO.listed
              })))
            },
            children: [(0, JO.jsx)(GO.c, {
              name: EO.listed ? "eye-slash" : "eye"
            }), " ", nO(EO.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !EO.isBanned && (0, JO.jsxs)(hO.d, {
            disabled: VO,
            onClick: () => {
              RO(!bO)
            },
            children: [(0, JO.jsx)(GO.c, {
              name: "upload"
            }), " ", nO("shaderPackListing:uploadVersion")]
          }), (0, JO.jsxs)(hO.R, {
            disabled: VO || EO.isBanned,
            onClick: () => {
              !async function() {
                !0 === await ZO.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await sO((() => UO.d.deleteShaderPack(BO, cO)), (() => {
                  dO(`${vO.V}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, JO.jsx)(GO.c, {
              name: "trash-can"
            }), " ", nO("general:delete")]
          }), oO && (0, JO.jsxs)(hO.R, {
            disabled: VO,
            onClick: () => {
              sO((() => UO.d.setShaderPackBanned(BO, cO, !EO.isBanned)))
            },
            children: [(0, JO.jsx)(GO.c, {
              name: EO.isBanned ? "circle-check" : "ban"
            }), " ", EO.isBanned ? "Unban" : "Ban"]
          })]
        }), bO && (0, JO.jsx)(kO.Suspense, {
          fallback: (0, JO.jsx)(HO.d, {}),
          children: (0, JO.jsx)(pO, {
            existing: {
              packId: cO,
              name: FO,
              description: mO
            },
            onPublished: () => {
              RO(!1), LO()
            }
          })
        })]
      })
    }
    var jO = EO(74),
      sO = EO(2382),
      oO = EO(1443),
      iO = EO(9217),
      lO = EO(1363),
      TO = EO(9123),
      uO = EO(9115),
      qO = EO(9131),
      xO = EO(1431);

    function NO(OO) {
      let {
        item: yO
      } = OO;
      const {
        t: EO
      } = (0, KO.B)(), [LO] = (0, TO.j)(), [nO, dO] = (0, kO.useState)(LO), [BO, HO] = (0, kO.useState)(!1), [QO, hO] = (0, kO.useState)(!1), {
        s3Url: VO
      } = lO.clientSideServerUrls, {
        width: tO,
        height: gO
      } = zO.z.large, wO = (0, zO.D)(VO, yO, nO, "large"), {
        renderVersion: bO
      } = yO;
      return (0, JO.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, JO.jsx)(qO.d, {
          selected: nO,
          onSelect: OO => {
            dO(OO), HO(!1)
          },
          imageUrl: OO => (0, zO.D)(VO, yO, OO, "thumb")
        }), (0, JO.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!BO && (0, JO.jsxs)(xO.b, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === bO ? void 0 : EO("shaderPackListing:fullSize"),
            disabled: null === bO,
            onClick: () => {
              hO(!0)
            },
            children: [(0, JO.jsx)("img", {
              src: wO,
              width: tO,
              height: gO,
              alt: EO(vO.fb[nO]),
              draggable: !1
            }), (0, JO.jsx)(uO.b, {
              item: yO
            })]
          }), !BO && null !== bO && (0, JO.jsxs)(aO, {
            side: "Right",
            onClick: () => {
              HO(!0)
            },
            children: [(0, JO.jsx)(GO.c, {
              name: "arrows-left-right"
            }), " ", EO("shaderPackListing:compare")]
          }), BO && null !== bO && (0, JO.jsx)(XO, {
            item: yO,
            packUrl: wO,
            baselineUrl: (0, zO.v)(VO, bO, nO, "large")
          }), BO && (0, JO.jsx)(aO, {
            side: "Left",
            onClick: () => {
              HO(!1)
            },
            children: EO("shaderPackListing:withPack")
          }), BO && (0, JO.jsx)(aO, {
            side: "Right",
            onClick: () => {
              HO(!1)
            },
            children: EO("shaderPackListing:withoutPack")
          })]
        }), QO && (0, JO.jsx)(IO, {
          fullUrl: (0, zO.D)(VO, yO, nO, "full"),
          largeUrl: wO,
          alt: EO(vO.fb[nO]),
          onClose: () => {
            hO(!1)
          }
        })]
      })
    }

    function IO(OO) {
      let {
        fullUrl: yO,
        largeUrl: EO,
        alt: LO,
        onClose: zO
      } = OO;
      const nO = (0, kO.useRef)(null);
      return (0, oO.s)("popup", nO, zO), (0, kO.useEffect)((() => {
        function OO(OO) {
          "Escape" === OO.key && (OO.stopPropagation(), zO())
        }
        return window.addEventListener("keydown", OO, !0), () => {
          window.removeEventListener("keydown", OO, !0)
        }
      }), [zO]), (0, jO.createPortal)((0, JO.jsxs)("div", {
        ref: nO,
        className: "ShaderPackFullSize",
        onClick: zO,
        children: [(0, JO.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: yO,
          alt: LO,
          draggable: !1,
          style: {
            backgroundImage: `url(${EO})`
          }
        }), (0, JO.jsx)(hO.h, {
          className: "ShaderPackFullSizeClose",
          onClick: zO
        })]
      }), document.body)
    }
    const YO = 5;

    function XO(OO) {
      let {
        item: yO,
        packUrl: EO,
        baselineUrl: LO
      } = OO;
      const {
        t: nO
      } = (0, KO.B)(), [dO, BO] = (0, kO.useState)(50), HO = (0, kO.useRef)(!1), QO = (0, kO.useRef)(null), {
        width: hO,
        height: VO
      } = zO.z.large;

      function tO(OO) {
        BO((yO => (0, sO.c)(yO + OO, 0, 100)))
      }

      function gO(OO) {
        const yO = OO.currentTarget.getBoundingClientRect();
        BO((0, sO.c)((OO.clientX - yO.left) / yO.width * 100, 0, 100))
      }
      return (0, iO.c)(QO, {
        adjust: OO => {
          tO(OO * YO)
        },
        setFraction: OO => {
          BO(100 * OO)
        },
        endDrag: () => {}
      }), (0, JO.jsxs)(xO.b, {
        level: 3,
        surface: "raised",
        ref: QO,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": nO("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(dO),
        style: {
          "--split": `${dO}%`
        },
        onKeyDown: function(OO) {
          const yO = "ArrowLeft" === OO.key ? -YO : "ArrowRight" === OO.key ? YO : 0;
          0 !== yO && (OO.preventDefault(), tO(yO))
        },
        onPointerDown: OO => {
          HO.current = !0, OO.currentTarget.setPointerCapture(OO.pointerId), gO(OO)
        },
        onPointerMove: OO => {
          HO.current && gO(OO)
        },
        onPointerUp: () => {
          HO.current = !1
        },
        onPointerCancel: () => {
          HO.current = !1
        },
        children: [(0, JO.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: LO,
          width: hO,
          height: VO,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${EO})`
          }
        }), (0, JO.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, JO.jsx)("img", {
          className: "ShaderPackComparePack",
          src: EO,
          width: hO,
          height: VO,
          alt: "",
          draggable: !1
        }), (0, JO.jsx)(uO.b, {
          item: yO,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function aO(OO) {
      let {
        side: yO,
        onClick: EO,
        children: kO
      } = OO;
      return (0, JO.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${yO}`,
        onClick: EO,
        children: (0, JO.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: kO
        })
      })
    }
    var CO = EO(9224),
      PO = EO(922),
      rO = EO(999),
      WO = EO(5411);
    const AO = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function eO(OO) {
      const {
        userContext: yO
      } = (0, DO.d)(), [LO, zO] = (0, kO.useState)(null), [nO, dO] = (0, kO.useState)(!1), [BO, HO] = (0, kO.useState)(!1), [QO, hO] = (0, kO.useState)(null), VO = null === OO || void 0 === OO ? void 0 : OO.packId, tO = null === OO || void 0 === OO ? void 0 : OO.sourceHash;
      return (0, kO.useEffect)((() => {
        if (dO(!1), hO(null), void 0 === VO) return;
        let OO = !1;
        return Promise.all([(0, RO.hasUsableWebGpuAdapter)(), (0, WO.h)()]).then((yO => {
          let [EO, kO] = yO;
          var LO;
          OO || (zO(EO), dO((null === kO || void 0 === kO || null === (LO = kO.listing) || void 0 === LO ? void 0 : LO.packId) === VO && kO.listing.sourceHash === tO))
        })).catch((yO => {
          console.error("Failed to check whether this shader pack can be used", yO), OO || zO(!1)
        })), () => {
          OO = !0
        }
      }), [VO, tO]), {
        webGpuUsable: LO,
        inUse: nO,
        busy: BO,
        errorKey: QO,
        use: () => {
          null !== OO && async function(OO) {
            HO(!0), hO(null);
            try {
              const {
                installListedShaderPack: kO
              } = await Promise.all([EO.e(104), EO.e(176), EO.e(175), EO.e(182)]).then((() => EO(42735))), LO = await kO({
                packId: OO.packId,
                sourceHash: OO.sourceHash,
                name: OO.name,
                ownerName: OO.ownerName,
                description: OO.description
              });
              if ("failed" === LO.kind) return void hO(AO[LO.reason]);
              dO(!0), UO.d.recordShaderPackDownload(yO, OO.packId).catch((OO => {
                console.error("Failed to count a shader pack's download", OO)
              })), (0, CO.l)()
            } catch (kO) {
              console.error("Failed to use the shader pack", kO), hO("shaderPack:unexpectedError")
            } finally {
              HO(!1)
            }
          }(OO)
        }
      }
    }

    function SO(OO) {
      let {
        packUse: yO
      } = OO;
      const {
        t: EO
      } = (0, KO.B)(), {
        webGpuUsable: kO,
        inUse: LO,
        busy: zO,
        errorKey: nO,
        use: dO
      } = yO, BO = (0, rO.e)(), HO = LO && !BO;
      return (0, JO.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, JO.jsxs)(hO.j, {
          disabled: !0 !== kO || LO || BO,
          loading: zO,
          onClick: dO,
          children: [(0, JO.jsx)(GO.c, {
            name: HO ? "check" : "download"
          }), " ", EO(HO ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), BO && (0, JO.jsx)("div", {
          className: "ShaderPackUseNote",
          children: EO("shaderPack:pausedOnIos")
        }), !BO && !1 === kO && (0, JO.jsx)("div", {
          className: "ShaderPackUseNote",
          children: EO((0, PO.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), nO && (0, JO.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: EO(nO)
        })]
      })
    }

    function MO() {
      var OO;
      const {
        t: yO
      } = (0, KO.B)(), EO = (0, QO.useNavigatePreserveSearch)(), {
        packId: zO
      } = (0, LO.z)(), {
        userContext: nO,
        isUserContextUpdating: dO
      } = (0, DO.d)(), [VO, gO] = (0, kO.useState)(null), [wO, RO] = (0, kO.useState)(null), [cO, FO] = (0, kO.useState)(0), fO = (0, kO.useRef)(0);

      function GO() {
        var OO;
        null !== (OO = (0, QO.getPreviousLocation)()) && void 0 !== OO && OO.startsWith(vO.V) ? EO(-1) : EO(vO.V)
      }(0, bO.b)(GO), (0, TO.d)(), (0, kO.useEffect)((() => {
        if (dO || void 0 === zO) return;
        const OO = ++fO.current;
        RO(null), UO.d.getShaderPack(nO, zO).then((yO => {
          fO.current === OO && gO(yO)
        })).catch((yO => {
          fO.current === OO && (console.error("Failed to get the shader pack", yO), gO(null), RO({
            error: yO
          }))
        }))
      }), [zO, nO, dO, cO]);
      const ZO = () => {
          FO((OO => OO + 1))
        },
        pO = (null === VO || void 0 === VO ? void 0 : VO.packId) === zO ? VO : null,
        jO = (0, TO.k)(),
        sO = eO(null !== (OO = null === pO || void 0 === pO ? void 0 : pO.live) && void 0 !== OO ? OO : null),
        oO = null !== pO && void 0 !== pO && pO.live ? (0, JO.jsx)(Oy, {
          item: pO.live,
          favourites: jO,
          packUse: sO
        }) : null;
      return (0, JO.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== pO && (0, JO.jsx)(tO.d, {
          meta: (0, BO.Z)(pO.name)
        }), (0, JO.jsx)(hO.c, {
          onClick: GO,
          children: yO("shaderPackListing:backToPacks")
        }), null === pO && null === wO && (0, JO.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, JO.jsx)(HO.d, {})
        }), null !== wO && (0, JO.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, vO.z)(wO.error, yO, "shaderPackListing:loadPackFailed"), (0, JO.jsx)(hO.d, {
            onClick: ZO,
            children: yO("general:tryAgain")
          })]
        }), null !== pO && null === wO && (0, JO.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, JO.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, JO.jsx)("h1", {
              className: "FullyFancyText",
              children: pO.name
            }), oO]
          }), pO.live && (0, JO.jsx)(NO, {
            item: pO.live
          }), pO.live && (0, JO.jsx)(yy, {
            item: pO.live,
            ownerPreview: pO.ownerPreview,
            bloxdhubSlug: pO.bloxdhubSlug,
            actions: oO
          }), pO.owner && (0, JO.jsx)(mO, {
            details: pO,
            owner: pO.owner,
            onChanged: ZO
          })]
        })]
      })
    }

    function Oy(OO) {
      let {
        item: yO,
        favourites: EO,
        packUse: kO
      } = OO;
      const LO = EO.isFavourite(yO.packId);
      return (0, JO.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [RO.featureFlags.settings.canUseShaderPacks && (0, JO.jsx)(SO, {
          packUse: kO
        }), (0, JO.jsx)(hO.u, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            EO.toggle(yO.packId)
          },
          isLiked: !0 === LO,
          isLoading: null === LO
        })]
      })
    }

    function yy(OO) {
      let {
        item: yO,
        ownerPreview: EO,
        bloxdhubSlug: kO,
        actions: LO
      } = OO;
      const {
        t: dO
      } = (0, KO.B)(), BO = (0, wO.o)(), HO = null === kO ? null : (0, zO.f)(kO);
      return (0, JO.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [yO.description && (0, JO.jsx)("p", {
          className: "ShaderPackDescription",
          children: yO.description
        }), (0, JO.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== EO || null !== HO) && (0, JO.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== EO ? (0, JO.jsxs)(JO.Fragment, {
              children: [(0, JO.jsx)(gO.d, {
                playerSocialPreview: EO,
                showLocation: !1,
                linkToProfile: !0
              }), null !== HO && (0, JO.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: HO,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, JO.jsx)("img", {
                  src: cO,
                  alt: zO.c
                })
              })]
            }) : (0, JO.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: HO,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [zO.c, (0, JO.jsx)("img", {
                src: cO,
                alt: ""
              })]
            })
          }), vO.D.filter((OO => yO.features.includes(OO))).map((OO => (0, JO.jsx)(QO.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, vO.J)(OO),
            children: dO(vO.K[OO])
          }, OO)))]
        }), LO, (0, JO.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, JO.jsxs)("div", {
            children: [(0, JO.jsx)("dt", {
              children: dO("shaderPackListing:downloads")
            }), (0, JO.jsx)("dd", {
              children: (0, nO.K)(yO.downloads)
            })]
          }), (0, JO.jsx)(Ey, {
            label: dO("shaderPackListing:updated"),
            time: yO.listedUpdatedAt,
            now: BO
          }), (0, JO.jsx)(Ey, {
            label: dO("shaderPackListing:created"),
            time: yO.publishedAt,
            now: BO
          }), null !== yO.gpuCost && (0, JO.jsxs)("div", {
            children: [(0, JO.jsx)("dt", {
              children: dO("shaderPackListing:lag")
            }), (0, JO.jsx)("dd", {
              children: dO("shaderPackListing:lagPercent", {
                percent: String((0, vO.R)(yO.gpuCost))
              })
            })]
          }), (0, JO.jsxs)("div", {
            children: [(0, JO.jsx)("dt", {
              children: dO("shaderPackListing:size")
            }), (0, JO.jsx)("dd", {
              children: dO("shaderPackListing:sizeValue", {
                kilobytes: String((0, vO.N)(yO.sourceBytes))
              })
            })]
          }), (0, JO.jsxs)("div", {
            children: [(0, JO.jsx)("dt", {
              children: dO("shaderPackListing:files")
            }), (0, JO.jsx)("dd", {
              children: yO.fileCount
            })]
          })]
        })]
      })
    }

    function Ey(OO) {
      let {
        label: yO,
        time: EO,
        now: kO
      } = OO;
      const {
        t: LO,
        selectedLanguage: zO
      } = (0, KO.B)(), nO = new Date(EO);
      let BO = nO.toLocaleDateString();
      if (kO - EO <= 30 * dO.f) {
        const OO = (0, KO.q)(zO.code, "shaderPackListing:timeAgo");
        BO = LO("shaderPackListing:timeAgo", {
          time: (0, dO.W)(OO, EO, kO)
        })
      }
      return (0, JO.jsx)(VO.g, {
        tooltipInner: nO.toLocaleString(),
        children: (0, JO.jsxs)("div", {
          children: [(0, JO.jsx)("dt", {
            children: yO
          }), (0, JO.jsx)("dd", {
            children: BO
          })]
        })
      })
    }
  },
  9115: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1358),
      nO = EO(1265);

    function dO(OO) {
      let {
        item: yO,
        className: EO
      } = OO;
      const {
        t: kO
      } = (0, zO.B)();
      return null === yO.renderId || yO.previewsOutdated ? (0, nO.jsx)("div", {
        className: LO()("ShaderPackPreviewsNotice", EO),
        children: (0, nO.jsx)("span", {
          children: kO(null === yO.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9131: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(9106),
      nO = EO(1358),
      dO = EO(9098),
      BO = EO(1265);

    function HO(OO) {
      let {
        selected: yO,
        onSelect: EO,
        imageUrl: kO
      } = OO;
      const {
        t: HO
      } = (0, nO.B)();
      return (0, BO.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: zO.L.map((OO => {
          const zO = kO(OO);
          return (0, BO.jsxs)("button", {
            type: "button",
            "aria-pressed": OO === yO,
            className: LO()("ShaderPackViewOption", {
              Selected: OO === yO
            }),
            onClick: () => {
              EO(OO)
            },
            children: [null !== zO && (0, BO.jsx)("img", {
              src: zO,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, BO.jsx)("span", {
              className: "SmallTextBold",
              children: HO(dO.fb[OO])
            })]
          }, OO)
        }))
      })
    }
  },
  9256: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      e: () => hO
    });
    var kO = EO(58);
    const LO = "data-tab-swipe-ignore",
      zO = {
        [LO]: ""
      },
      nO = 60,
      dO = 2.5,
      BO = 700,
      HO = 24,
      QO = `input, textarea, select, [contenteditable], [${LO}]`;

    function hO(OO, yO, EO) {
      const LO = (0, kO.useRef)(EO);
      LO.current = EO, (0, kO.useEffect)((() => {
        const EO = OO.current;
        if (!yO || null === EO) return;
        let kO = null;
        const zO = OO => {
            kO = null;
            const yO = OO.touches[0];
            1 !== OO.touches.length || !(OO.target instanceof Element) || yO.clientX < HO || yO.clientX > window.innerWidth - HO || null !== OO.target.closest(QO) || (kO = {
              x: yO.clientX,
              y: yO.clientY,
              time: OO.timeStamp,
              target: OO.target
            })
          },
          hO = OO => {
            const yO = kO;
            if (kO = null, null === yO || OO.touches.length > 0 || OO.timeStamp - yO.time > BO) return;
            const zO = OO.changedTouches[0],
              HO = zO.clientX - yO.x,
              QO = zO.clientY - yO.y;
            Math.abs(HO) >= nO && Math.abs(HO) >= dO * Math.abs(QO) && ! function(OO, yO) {
              for (let EO = OO; null !== EO && EO !== yO; EO = EO.parentElement)
                if (EO.scrollWidth > EO.clientWidth + 1) {
                  const OO = getComputedStyle(EO).overflowX;
                  if ("auto" === OO || "scroll" === OO) return !0
                } return !1
            }(yO.target, EO) && LO.current(HO < 0 ? 1 : -1)
          },
          VO = () => {
            kO = null
          };
        return EO.addEventListener("touchstart", zO, {
          passive: !0
        }), EO.addEventListener("touchend", hO, {
          passive: !0
        }), EO.addEventListener("touchcancel", VO, {
          passive: !0
        }), () => {
          EO.removeEventListener("touchstart", zO), EO.removeEventListener("touchend", hO), EO.removeEventListener("touchcancel", VO)
        }
      }), [OO, yO])
    }
  },
  9217: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      c: () => nO
    });
    var kO = EO(58);
    const LO = new WeakMap,
      zO = OO => {
        var yO;
        const EO = OO.closest("[data-pad-slider]");
        return EO && null !== (yO = LO.get(EO)) && void 0 !== yO ? yO : null
      },
      nO = (OO, yO) => {
        const EO = (0, kO.useRef)(yO);
        EO.current = yO, (0, kO.useEffect)((() => {
          if (OO.current) return ((OO, yO) => (LO.set(OO, yO), () => {
            LO.get(OO) === yO && LO.delete(OO)
          }))(OO.current, {
            adjust: OO => {
              EO.current.adjust(OO)
            },
            setFraction: OO => {
              EO.current.setFraction(OO)
            },
            endDrag: () => {
              EO.current.endDrag()
            }
          })
        }), [OO])
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);