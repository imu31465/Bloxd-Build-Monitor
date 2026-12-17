export const id = 195;
export const ids = [195];
export const modules = {
  10125: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => XO,
      e: () => UO,
      g: () => pO,
      k: () => KO
    });
    var TO = MO(63),
      SO = MO(10128),
      HO = MO(6797),
      IO = MO(1812),
      uO = MO(4987),
      kO = MO(1348),
      aO = MO.n(kO),
      QO = MO(13),
      LO = MO(2146),
      gO = MO(1804),
      zO = MO(2341),
      EO = MO(10116),
      PO = MO(10151),
      xO = MO(1386);

    function XO(OO) {
      let {
        label: DO,
        onClick: MO,
        checked: TO,
        circleInfoText: SO,
        className: uO,
        disabled: kO,
        note: QO
      } = OO;
      return (0, xO.jsxs)("div", {
        "aria-disabled": kO || void 0,
        "data-pad-focusable": !0,
        className: aO()("SettingBox CheckboxContainer", {
          [uO]: uO,
          SettingBoxDisabled: kO
        }),
        onClick: () => {
          kO || MO(!TO)
        },
        children: [(0, xO.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, xO.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, xO.jsx)(HO.c, {
              className: "SettingsCheckbox",
              checked: TO,
              disabled: kO,
              onChange: () => {}
            })
          }), (0, xO.jsxs)("div", {
            className: "CheckboxText",
            children: [DO, SO && (0, xO.jsx)("span", {
              onClick: OO => OO.stopPropagation(),
              children: (0, xO.jsx)(IO.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: SO
              })
            })]
          })]
        }), QO && (0, xO.jsx)("div", {
          className: "SettingNote",
          children: QO
        })]
      })
    }

    function pO(OO) {
      let {
        name: DO,
        onChange: MO,
        min: SO,
        max: HO,
        step: uO,
        initValue: kO,
        circleInfoText: QO,
        format: LO,
        formatLabel: gO = LO,
        className: zO,
        padStep: EO,
        disabled: PO = !1,
        selectableMax: XO,
        cappedNote: pO,
        cappedNoteOnPush: wO = !1,
        note: CO,
        onChangeComplete: KO,
        labelAction: UO
      } = OO;
      const [sO, AO] = (0, TO.useState)(kO), RO = (0, TO.useRef)(kO), [jO, eO] = (0, TO.useState)(!1);
      (0, TO.useEffect)((() => {
        kO !== RO.current && eO(!1), RO.current = kO, AO(kO)
      }), [kO]), (0, TO.useEffect)((() => {
        eO(!1)
      }), [XO]);
      const yO = void 0 !== XO && XO < HO,
        iO = yO ? {
          "--slider-selectable": (XO - SO) / (HO - SO)
        } : void 0,
        YO = yO && pO && (!wO || jO) ? pO : CO,
        WO = (0, xO.jsxs)("div", {
          className: "SliderText",
          children: [`${DO}: ${gO?gO(sO):sO}`, QO && (0, xO.jsx)(IO.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: QO
          })]
        });
      return (0, xO.jsxs)("div", {
        className: aO()("SettingBox SettingsSliderDiv", {
          [zO]: zO,
          SettingBoxDisabled: PO,
          SliderCapped: yO
        }),
        style: iO,
        children: [void 0 === UO && WO, void 0 !== UO && (0, xO.jsxs)("div", {
          className: "SliderHeader",
          children: [WO, UO]
        }), (0, xO.jsx)("div", {
          className: "SliderDiv",
          children: (0, xO.jsx)(ZO, {
            value: sO,
            min: SO,
            max: HO,
            step: uO,
            onChange: OO => {
              if (yO && OO > XO && eO(!0), yO && OO >= XO && sO === XO) return;
              const DO = yO ? Math.min(OO, XO) : OO;
              yO && DO < XO && eO(!1), RO.current = DO, AO(DO), MO(DO)
            },
            onChangeComplete: KO && (() => {
              KO(RO.current)
            }),
            format: LO,
            padStep: EO,
            disabled: PO
          })
        }), YO && (0, xO.jsx)("div", {
          className: "SettingNote",
          children: YO
        })]
      })
    }
    const wO = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function CO(OO) {
      var DO;
      return (null !== (DO = String(OO).split(".")[1]) && void 0 !== DO ? DO : "").length
    }

    function ZO(OO) {
      let {
        value: DO,
        min: MO,
        max: HO,
        step: IO,
        onChange: uO,
        orientation: kO,
        reverse: aO,
        setIsChanging: QO,
        tooltip: LO,
        labels: gO,
        handleLabel: zO,
        format: XO,
        onChangeStart: pO,
        onChangeComplete: ZO,
        padStep: KO,
        disabled: UO = !1
      } = OO;
      const sO = (0, TO.useRef)(null),
        AO = (0, TO.useRef)(null);
      (0, TO.useLayoutEffect)((() => {
        var OO, DO, MO;
        const TO = null !== (OO = null === (DO = sO.current) || void 0 === DO ? void 0 : DO.querySelector(".rangeslider")) && void 0 !== OO ? OO : null;
        null === TO || void 0 === TO || TO.setAttribute("data-pad-slider", ""), null === TO || void 0 === TO || TO.setAttribute("data-pad-focusable", ""), null === TO || void 0 === TO || null === (MO = TO.querySelector(".rangeslider__handle")) || void 0 === MO || MO.setAttribute("data-pad-slider-handle", ""), AO.current = TO
      }), []), (0, TO.useLayoutEffect)((() => {
        var OO, DO;
        UO ? null === (OO = AO.current) || void 0 === OO || OO.setAttribute("aria-disabled", "true") : null === (DO = AO.current) || void 0 === DO || DO.removeAttribute("aria-disabled")
      }), [UO]);
      const RO = Math.max(CO(IO), CO(MO)),
        jO = OO => {
          if (OO >= HO) return HO;
          if (OO <= MO) return MO;
          const DO = Number((Math.round((OO - MO) / IO) * IO + MO).toFixed(RO));
          return Math.min(HO, Math.max(MO, DO))
        },
        eO = (0, TO.useRef)(ZO);
      eO.current = ZO, (0, TO.useEffect)((() => {
        const OO = sO.current;
        if (!OO) return;
        const DO = OO => {
          var DO;
          wO.has(OO.key) && (null === (DO = eO.current) || void 0 === DO || DO.call(eO))
        };
        return OO.addEventListener("keyup", DO), () => {
          OO.removeEventListener("keyup", DO)
        }
      }), []);
      const yO = (0, TO.useRef)(null),
        iO = (0, TO.useRef)((() => {}));
      iO.current = () => {
        null === QO || void 0 === QO || QO(!1), null === ZO || void 0 === ZO || ZO()
      }, (0, TO.useLayoutEffect)((() => {
        const OO = yO.current,
          DO = sO.current;
        let MO = !1;
        const TO = () => {
            OO.state.active && OO.handleEnd()
          },
          SO = OO => {
            MO = Array.from(OO.touches).some((OO => OO.target instanceof Node && DO.contains(OO.target))), "touchcancel" !== OO.type || MO || TO()
          },
          HO = () => {
            MO || document.hasFocus() || TO()
          },
          IO = OO => {
            MO || OO.buttons !== 1 << [0, 2, 1][OO.button] || TO()
          };
        return DO.addEventListener("touchstart", SO, !0), DO.addEventListener("touchend", SO, !0), DO.addEventListener("touchcancel", SO, !0), window.addEventListener("blur", HO), document.addEventListener("mousedown", IO, !0), () => {
          DO.removeEventListener("touchstart", SO, !0), DO.removeEventListener("touchend", SO, !0), DO.removeEventListener("touchcancel", SO, !0), window.removeEventListener("blur", HO), document.removeEventListener("mousedown", IO, !0), document.removeEventListener("mousemove", OO.handleDrag), document.removeEventListener("mouseup", OO.handleEnd), OO.state.active && iO.current()
        }
      }), []);
      const YO = (0, TO.useRef)(!1);
      return (0, EO.h)(AO, {
        adjust: OO => {
          if (UO) return;
          const TO = null !== KO && void 0 !== KO ? KO : Math.max(IO, Math.round((HO - MO) / 20 / IO) * IO),
            SO = jO(DO + OO * TO * (aO ? -1 : 1));
          SO !== DO && (null === pO || void 0 === pO || pO(), uO(SO), null === ZO || void 0 === ZO || ZO())
        },
        setFraction: OO => {
          if (UO) return;
          const TO = jO(MO + (aO ? 1 - OO : OO) * (HO - MO));
          TO !== DO && (YO.current || (YO.current = !0, null === pO || void 0 === pO || pO()), uO(TO))
        },
        endDrag: () => {
          YO.current && (YO.current = !1, null === ZO || void 0 === ZO || ZO())
        }
      }), (0, xO.jsx)("div", {
        ref: sO,
        style: {
          display: "contents"
        },
        ...PO.d,
        children: (0, xO.jsx)(SO.e, {
          ref: yO,
          value: DO,
          min: MO,
          max: HO,
          step: IO,
          onChange: (OO, DO) => {
            if ("keydown" !== DO.type) {
              if ("mousemove" === DO.type && 0 === DO.buttons) return void yO.current.handleEnd();
              if (yO.current.state.limit <= 0) return
            }
            uO(jO(OO))
          },
          orientation: kO,
          reverse: aO,
          tooltip: LO,
          labels: gO,
          handleLabel: zO,
          format: XO,
          onChangeStart: () => {
            null === pO || void 0 === pO || pO(), null === QO || void 0 === QO || QO(!0)
          },
          onChangeComplete: () => {
            iO.current()
          }
        })
      })
    }
    async function KO() {
      const OO = gO.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== QO.e.get("gameState") || (0, LO.v)() ? "confirm" : "cancel"
      });
      !0 === await OO.getResult() && (0, zO.reloadBloxd)()
    }

    function UO(OO) {
      let {
        label: DO,
        options: MO,
        value: TO,
        onChange: SO,
        circleInfoText: HO
      } = OO;
      return (0, xO.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, xO.jsxs)("div", {
          className: "SliderText",
          children: [DO, HO && (0, xO.jsx)(IO.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: HO
          })]
        }), (0, xO.jsx)(uO.c, {
          ariaLabel: DO,
          options: MO,
          value: TO,
          onChange: SO
        })]
      })
    }
  },
  10106: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => OD
    });
    var TO = MO(63),
      SO = MO(2014),
      HO = MO(7822),
      IO = MO(372),
      uO = MO(390),
      kO = MO(2034),
      aO = MO(1951),
      QO = MO(2005),
      LO = MO(1940),
      gO = MO(6557),
      zO = MO(1812),
      EO = MO(2116),
      PO = MO(4848),
      xO = MO(5462),
      XO = MO(7008),
      pO = MO(1410),
      wO = MO(1989),
      CO = MO(96),
      ZO = MO(1489);
    const KO = MO.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var UO = MO(1348),
      sO = MO.n(UO),
      AO = MO(1844),
      RO = MO(1804),
      jO = MO(7815),
      eO = MO(1386);
    const yO = (0, TO.lazy)((() => Promise.all([MO.e(158), MO.e(110), MO.e(196), MO.e(197), MO.e(165), MO.e(727)]).then((() => MO(10039))).then((OO => ({
      default: OO.ShaderPackPublishForm
    })))));

    function iO(OO) {
      let {
        details: DO,
        owner: MO,
        onChanged: SO
      } = OO;
      const {
        t: IO
      } = (0, ZO.E)(), uO = (0, QO.useNavigatePreserveSearch)(), {
        userContext: kO
      } = (0, pO.d)(), [gO, zO] = (0, TO.useState)(!1), [EO, PO] = (0, TO.useState)(null), [xO, XO] = (0, TO.useState)(!1), {
        packId: CO,
        name: KO,
        description: UO,
        live: iO
      } = DO;
      async function YO(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO;
        zO(!0), PO(null);
        try {
          await OO(), DO()
        } catch (MO) {
          console.error("Failed to change a shader pack", MO), PO((0, jO.y)(MO, IO, "shaderPackListing:ownerActionFailed"))
        } finally {
          zO(!1)
        }
      }
      const WO = (0, jO.t)(kO);
      return (0, eO.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, eO.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: IO("general:manage")
        }), (0, jO.Y)(MO, !(null === iO || void 0 === iO || !iO.renderId), Date.now(), IO).map((OO => (0, eO.jsxs)("div", {
          className: sO()("ShaderPackOwnerNotice", {
            Warning: "warning" === OO.tone
          }),
          children: [(0, eO.jsx)(AO.b, {
            name: "warning" === OO.tone ? "triangle-exclamation" : "circle-info"
          }), (0, eO.jsxs)("div", {
            children: [OO.text, OO.detail && (0, eO.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: OO.detail
            })]
          })]
        }, OO.text))), DO.ban && (0, eO.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, eO.jsx)(AO.b, {
            name: "ban"
          }), (0, eO.jsxs)("div", {
            children: ["Banned by ", DO.ban.byName, " on ", new Date(DO.ban.at).toLocaleString()]
          })]
        }), EO && (0, eO.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: EO
        }), (0, eO.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, eO.jsxs)(LO.X, {
            disabled: gO,
            onClick: () => {
              !async function() {
                const OO = await RO.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: KO,
                  maxLength: HO.D,
                  submitText: "general:save",
                  validate: OO => OO.trim().length < HO.F ? IO("shaderPackListing:nameTooShort", {
                    min: String(HO.F)
                  }) : null
                }).getResult();
                "notificationTornDown" !== OO && "submit" === (null === OO || void 0 === OO ? void 0 : OO.type) && OO.value.trim() !== KO && await YO((() => wO.d.updateShaderPack(kO, {
                  packId: CO,
                  name: OO.value.trim()
                })))
              }()
            },
            children: [(0, eO.jsx)(AO.b, {
              name: "pen"
            }), " ", IO("shaderPackListing:rename")]
          }), (0, eO.jsxs)(LO.X, {
            disabled: gO,
            onClick: () => {
              !async function() {
                const OO = await RO.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: UO,
                  maxLength: HO.w,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== OO && "submit" === (null === OO || void 0 === OO ? void 0 : OO.type) && OO.value.trim() !== UO && await YO((() => wO.d.updateShaderPack(kO, {
                  packId: CO,
                  description: OO.value.trim()
                })))
              }()
            },
            children: [(0, eO.jsx)(AO.b, {
              name: "file-lines"
            }), " ", IO("shaderPackListing:editDescription")]
          }), (0, eO.jsxs)(LO.X, {
            disabled: gO || MO.isBanned && !MO.listed,
            onClick: () => {
              YO((() => wO.d.updateShaderPack(kO, {
                packId: CO,
                listed: !MO.listed
              })))
            },
            children: [(0, eO.jsx)(AO.b, {
              name: MO.listed ? "eye-slash" : "eye"
            }), " ", IO(MO.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !MO.isBanned && (0, eO.jsxs)(LO.f, {
            disabled: gO,
            onClick: () => {
              XO(!xO)
            },
            children: [(0, eO.jsx)(AO.b, {
              name: "upload"
            }), " ", IO("shaderPackListing:uploadVersion")]
          }), (0, eO.jsxs)(LO.U, {
            disabled: gO || MO.isBanned,
            onClick: () => {
              !async function() {
                !0 === await RO.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await YO((() => wO.d.deleteShaderPack(kO, CO)), (() => {
                  uO(`${jO.V}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, eO.jsx)(AO.b, {
              name: "trash-can"
            }), " ", IO("general:delete")]
          }), WO && (0, eO.jsxs)(LO.U, {
            disabled: gO,
            onClick: () => {
              YO((() => wO.d.setShaderPackBanned(kO, CO, !MO.isBanned)))
            },
            children: [(0, eO.jsx)(AO.b, {
              name: MO.isBanned ? "circle-check" : "ban"
            }), " ", MO.isBanned ? "Unban" : "Ban"]
          })]
        }), xO && (0, eO.jsx)(TO.Suspense, {
          fallback: (0, eO.jsx)(aO.c, {}),
          children: (0, eO.jsx)(yO, {
            existing: {
              packId: CO,
              name: KO,
              description: UO
            },
            onPublished: () => {
              XO(!1), SO()
            }
          })
        })]
      })
    }
    var YO = MO(80),
      WO = MO(2555),
      fO = MO(1579),
      NO = MO(10116),
      lO = MO(1501),
      dO = MO(10015),
      qO = MO(10007),
      hO = MO(10029),
      rO = MO(1564);

    function cO(OO) {
      let {
        item: DO
      } = OO;
      const {
        t: MO
      } = (0, ZO.E)(), [SO] = (0, dO.h)(), [IO, uO] = (0, TO.useState)(SO), [kO, aO] = (0, TO.useState)(!1), [QO, LO] = (0, TO.useState)(!1), {
        s3Url: gO
      } = lO.clientSideServerUrls, {
        width: zO,
        height: EO
      } = HO.y.large, PO = (0, HO.A)(gO, DO, IO, "large"), {
        renderVersion: xO
      } = DO;
      return (0, eO.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, eO.jsx)(hO.c, {
          selected: IO,
          onSelect: OO => {
            uO(OO), aO(!1)
          },
          imageUrl: OO => (0, HO.A)(gO, DO, OO, "thumb")
        }), (0, eO.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!kO && (0, eO.jsxs)(rO.b, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === xO ? void 0 : MO("shaderPackListing:fullSize"),
            disabled: null === xO,
            onClick: () => {
              LO(!0)
            },
            children: [(0, eO.jsx)("img", {
              src: PO,
              width: zO,
              height: EO,
              alt: MO(jO.gb[IO]),
              draggable: !1
            }), (0, eO.jsx)(qO.d, {
              item: DO
            })]
          }), !kO && null !== xO && (0, eO.jsxs)(FO, {
            side: "Right",
            onClick: () => {
              aO(!0)
            },
            children: [(0, eO.jsx)(AO.b, {
              name: "arrows-left-right"
            }), " ", MO("shaderPackListing:compare")]
          }), kO && null !== xO && (0, eO.jsx)(mO, {
            item: DO,
            packUrl: PO,
            baselineUrl: (0, HO.s)(gO, xO, IO, "large")
          }), kO && (0, eO.jsx)(FO, {
            side: "Left",
            onClick: () => {
              aO(!1)
            },
            children: MO("shaderPackListing:withPack")
          }), kO && (0, eO.jsx)(FO, {
            side: "Right",
            onClick: () => {
              aO(!1)
            },
            children: MO("shaderPackListing:withoutPack")
          })]
        }), QO && (0, eO.jsx)(JO, {
          fullUrl: (0, HO.A)(gO, DO, IO, "full"),
          largeUrl: PO,
          alt: MO(jO.gb[IO]),
          onClose: () => {
            LO(!1)
          }
        })]
      })
    }

    function JO(OO) {
      let {
        fullUrl: DO,
        largeUrl: MO,
        alt: SO,
        onClose: HO
      } = OO;
      const IO = (0, TO.useRef)(null);
      return (0, fO.r)("popup", IO, HO), (0, TO.useEffect)((() => {
        function OO(OO) {
          "Escape" === OO.key && (OO.stopPropagation(), HO())
        }
        return window.addEventListener("keydown", OO, !0), () => {
          window.removeEventListener("keydown", OO, !0)
        }
      }), [HO]), (0, YO.createPortal)((0, eO.jsxs)("div", {
        ref: IO,
        className: "ShaderPackFullSize",
        onClick: HO,
        children: [(0, eO.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: DO,
          alt: SO,
          draggable: !1,
          style: {
            backgroundImage: `url(${MO})`
          }
        }), (0, eO.jsx)(LO.k, {
          className: "ShaderPackFullSizeClose",
          onClick: HO
        })]
      }), document.body)
    }
    const BO = 5;

    function mO(OO) {
      let {
        item: DO,
        packUrl: MO,
        baselineUrl: SO
      } = OO;
      const {
        t: IO
      } = (0, ZO.E)(), [uO, kO] = (0, TO.useState)(50), aO = (0, TO.useRef)(!1), QO = (0, TO.useRef)(null), {
        width: LO,
        height: gO
      } = HO.y.large;

      function zO(OO) {
        kO((DO => (0, WO.e)(DO + OO, 0, 100)))
      }

      function EO(OO) {
        const DO = OO.currentTarget.getBoundingClientRect();
        kO((0, WO.e)((OO.clientX - DO.left) / DO.width * 100, 0, 100))
      }
      return (0, NO.h)(QO, {
        adjust: OO => {
          zO(OO * BO)
        },
        setFraction: OO => {
          kO(100 * OO)
        },
        endDrag: () => {}
      }), (0, eO.jsxs)(rO.b, {
        level: 3,
        surface: "raised",
        ref: QO,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": IO("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(uO),
        style: {
          "--split": `${uO}%`
        },
        onKeyDown: function(OO) {
          const DO = "ArrowLeft" === OO.key ? -BO : "ArrowRight" === OO.key ? BO : 0;
          0 !== DO && (OO.preventDefault(), zO(DO))
        },
        onPointerDown: OO => {
          aO.current = !0, OO.currentTarget.setPointerCapture(OO.pointerId), EO(OO)
        },
        onPointerMove: OO => {
          aO.current && EO(OO)
        },
        onPointerUp: () => {
          aO.current = !1
        },
        onPointerCancel: () => {
          aO.current = !1
        },
        children: [(0, eO.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: SO,
          width: LO,
          height: gO,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${MO})`
          }
        }), (0, eO.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, eO.jsx)("img", {
          className: "ShaderPackComparePack",
          src: MO,
          width: LO,
          height: gO,
          alt: "",
          draggable: !1
        }), (0, eO.jsx)(qO.d, {
          item: DO,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function FO(OO) {
      let {
        side: DO,
        onClick: MO,
        children: TO
      } = OO;
      return (0, eO.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${DO}`,
        onClick: MO,
        children: (0, eO.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: TO
        })
      })
    }
    var tO = MO(10125),
      oO = MO(964),
      vO = MO(1035),
      VO = MO(5689);
    const bO = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function GO(OO) {
      const {
        userContext: DO
      } = (0, pO.d)(), [SO, HO] = (0, TO.useState)(null), [IO, uO] = (0, TO.useState)(!1), [kO, aO] = (0, TO.useState)(!1), [QO, LO] = (0, TO.useState)(null), gO = null === OO || void 0 === OO ? void 0 : OO.packId, zO = null === OO || void 0 === OO ? void 0 : OO.sourceHash;
      return (0, TO.useEffect)((() => {
        if (uO(!1), LO(null), void 0 === gO) return;
        let OO = !1;
        return Promise.all([(0, CO.hasUsableWebGpuAdapter)(), (0, VO.f)()]).then((DO => {
          let [MO, TO] = DO;
          var SO;
          OO || (HO(MO), uO((null === TO || void 0 === TO || null === (SO = TO.listing) || void 0 === SO ? void 0 : SO.packId) === gO && TO.listing.sourceHash === zO))
        })).catch((DO => {
          console.error("Failed to check whether this shader pack can be used", DO), OO || HO(!1)
        })), () => {
          OO = !0
        }
      }), [gO, zO]), {
        webGpuUsable: SO,
        inUse: IO,
        busy: kO,
        errorKey: QO,
        use: () => {
          null !== OO && async function(OO) {
            aO(!0), LO(null);
            try {
              const {
                installListedShaderPack: TO
              } = await Promise.all([MO.e(110), MO.e(196), MO.e(197), MO.e(203)]).then((() => MO(43720))), SO = await TO({
                packId: OO.packId,
                sourceHash: OO.sourceHash,
                name: OO.name,
                ownerName: OO.ownerName,
                description: OO.description
              });
              if ("failed" === SO.kind) return void LO(bO[SO.reason]);
              uO(!0), wO.d.recordShaderPackDownload(DO, OO.packId).catch((OO => {
                console.error("Failed to count a shader pack's download", OO)
              })), (0, tO.k)()
            } catch (TO) {
              console.error("Failed to use the shader pack", TO), LO("shaderPack:unexpectedError")
            } finally {
              aO(!1)
            }
          }(OO)
        }
      }
    }

    function nO(OO) {
      let {
        packUse: DO
      } = OO;
      const {
        t: MO
      } = (0, ZO.E)(), {
        webGpuUsable: TO,
        inUse: SO,
        busy: HO,
        errorKey: IO,
        use: uO
      } = DO, kO = (0, vO.e)(), aO = SO && !kO;
      return (0, eO.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, eO.jsxs)(LO.m, {
          disabled: !0 !== TO || SO || kO,
          loading: HO,
          onClick: uO,
          children: [(0, eO.jsx)(AO.b, {
            name: aO ? "check" : "download"
          }), " ", MO(aO ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), kO && (0, eO.jsx)("div", {
          className: "ShaderPackUseNote",
          children: MO("shaderPack:pausedOnIos")
        }), !kO && !1 === TO && (0, eO.jsx)("div", {
          className: "ShaderPackUseNote",
          children: MO((0, oO.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), IO && (0, eO.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: MO(IO)
        })]
      })
    }

    function OD() {
      var OO;
      const {
        t: DO
      } = (0, ZO.E)(), MO = (0, QO.useNavigatePreserveSearch)(), {
        packId: HO
      } = (0, SO.z)(), {
        userContext: IO,
        isUserContextUpdating: uO
      } = (0, pO.d)(), [zO, PO] = (0, TO.useState)(null), [xO, CO] = (0, TO.useState)(null), [KO, UO] = (0, TO.useState)(0), sO = (0, TO.useRef)(0);

      function AO() {
        var OO;
        null !== (OO = (0, QO.getPreviousLocation)()) && void 0 !== OO && OO.startsWith(jO.V) ? MO(-1) : MO(jO.V)
      }(0, XO.e)(AO), (0, dO.b)(), (0, TO.useEffect)((() => {
        if (uO || void 0 === HO) return;
        const OO = ++sO.current;
        CO(null), wO.d.getShaderPack(IO, HO).then((DO => {
          sO.current === OO && PO(DO)
        })).catch((DO => {
          sO.current === OO && (console.error("Failed to get the shader pack", DO), PO(null), CO({
            error: DO
          }))
        }))
      }), [HO, IO, uO, KO]);
      const RO = () => {
          UO((OO => OO + 1))
        },
        yO = (null === zO || void 0 === zO ? void 0 : zO.packId) === HO ? zO : null,
        YO = (0, dO.j)(),
        WO = GO(null !== (OO = null === yO || void 0 === yO ? void 0 : yO.live) && void 0 !== OO ? OO : null),
        fO = null !== yO && void 0 !== yO && yO.live ? (0, eO.jsx)(DD, {
          item: yO.live,
          favourites: YO,
          packUse: WO
        }) : null;
      return (0, eO.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== yO && (0, eO.jsx)(EO.c, {
          meta: (0, kO.R)(yO.name)
        }), (0, eO.jsx)(gO.d, {
          onClick: AO,
          children: DO("shaderPackListing:backToPacks")
        }), null === yO && null === xO && (0, eO.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, eO.jsx)(aO.c, {})
        }), null !== xO && (0, eO.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, jO.y)(xO.error, DO, "shaderPackListing:loadPackFailed"), (0, eO.jsx)(LO.f, {
            onClick: RO,
            children: DO("general:tryAgain")
          })]
        }), null !== yO && null === xO && (0, eO.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, eO.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, eO.jsx)("h1", {
              className: "FullyFancyText",
              children: yO.name
            }), fO]
          }), yO.live && (0, eO.jsx)(cO, {
            item: yO.live
          }), yO.live && (0, eO.jsx)(MD, {
            item: yO.live,
            ownerPreview: yO.ownerPreview,
            bloxdhubSlug: yO.bloxdhubSlug,
            actions: fO
          }), yO.owner && (0, eO.jsx)(iO, {
            details: yO,
            owner: yO.owner,
            onChanged: RO
          })]
        })]
      })
    }

    function DD(OO) {
      let {
        item: DO,
        favourites: MO,
        packUse: TO
      } = OO;
      const SO = MO.isFavourite(DO.packId);
      return (0, eO.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [CO.featureFlags.settings.canUseShaderPacks && (0, eO.jsx)(nO, {
          packUse: TO
        }), (0, eO.jsx)(LO.y, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            MO.toggle(DO.packId)
          },
          isLiked: !0 === SO,
          isLoading: null === SO
        })]
      })
    }

    function MD(OO) {
      let {
        item: DO,
        ownerPreview: MO,
        bloxdhubSlug: TO,
        actions: SO
      } = OO;
      const {
        t: uO
      } = (0, ZO.E)(), kO = (0, xO.p)(), aO = null === TO ? null : (0, HO.i)(TO);
      return (0, eO.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [DO.description && (0, eO.jsx)("p", {
          className: "ShaderPackDescription",
          children: DO.description
        }), (0, eO.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== MO || null !== aO) && (0, eO.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== MO ? (0, eO.jsxs)(eO.Fragment, {
              children: [(0, eO.jsx)(PO.h, {
                playerSocialPreview: MO,
                showLocation: !1,
                linkToProfile: !0
              }), null !== aO && (0, eO.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: aO,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, eO.jsx)("img", {
                  src: KO,
                  alt: HO.e
                })
              })]
            }) : (0, eO.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: aO,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [HO.e, (0, eO.jsx)("img", {
                src: KO,
                alt: ""
              })]
            })
          }), jO.C.filter((OO => DO.features.includes(OO))).map((OO => (0, eO.jsx)(QO.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, jO.O)(OO),
            children: uO(jO.P[OO])
          }, OO)))]
        }), SO, (0, eO.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, eO.jsxs)("div", {
            children: [(0, eO.jsx)("dt", {
              children: uO("shaderPackListing:downloads")
            }), (0, eO.jsx)("dd", {
              children: (0, IO.M)(DO.downloads)
            })]
          }), (0, eO.jsx)(TD, {
            label: uO("shaderPackListing:updated"),
            time: DO.listedUpdatedAt,
            now: kO
          }), (0, eO.jsx)(TD, {
            label: uO("shaderPackListing:created"),
            time: DO.publishedAt,
            now: kO
          }), null !== DO.gpuCost && (0, eO.jsxs)("div", {
            children: [(0, eO.jsx)("dt", {
              children: uO("shaderPackListing:lag")
            }), (0, eO.jsx)("dd", {
              children: uO("shaderPackListing:lagPercent", {
                percent: String((0, jO.U)(DO.gpuCost))
              })
            })]
          }), (0, eO.jsxs)("div", {
            children: [(0, eO.jsx)("dt", {
              children: uO("shaderPackListing:size")
            }), (0, eO.jsx)("dd", {
              children: uO("shaderPackListing:sizeValue", {
                kilobytes: String((0, jO.R)(DO.sourceBytes))
              })
            })]
          }), (0, eO.jsxs)("div", {
            children: [(0, eO.jsx)("dt", {
              children: uO("shaderPackListing:files")
            }), (0, eO.jsx)("dd", {
              children: DO.fileCount
            })]
          })]
        })]
      })
    }

    function TD(OO) {
      let {
        label: DO,
        time: MO,
        now: TO
      } = OO;
      const {
        t: SO,
        selectedLanguage: HO
      } = (0, ZO.E)(), IO = new Date(MO);
      let kO = IO.toLocaleDateString();
      if (TO - MO <= 30 * uO.l) {
        const OO = (0, ZO.q)(HO.code, "shaderPackListing:timeAgo");
        kO = SO("shaderPackListing:timeAgo", {
          time: (0, uO.ib)(OO, MO, TO)
        })
      }
      return (0, eO.jsx)(zO.d, {
        tooltipInner: IO.toLocaleString(),
        children: (0, eO.jsxs)("div", {
          children: [(0, eO.jsx)("dt", {
            children: DO
          }), (0, eO.jsx)("dd", {
            children: kO
          })]
        })
      })
    }
  },
  10007: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1489),
      IO = MO(1386);

    function uO(OO) {
      let {
        item: DO,
        className: MO
      } = OO;
      const {
        t: TO
      } = (0, HO.E)();
      return null === DO.renderId || DO.previewsOutdated ? (0, IO.jsx)("div", {
        className: SO()("ShaderPackPreviewsNotice", MO),
        children: (0, IO.jsx)("span", {
          children: TO(null === DO.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10029: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(7822),
      IO = MO(1489),
      uO = MO(7815),
      kO = MO(1386);

    function aO(OO) {
      let {
        selected: DO,
        onSelect: MO,
        imageUrl: TO
      } = OO;
      const {
        t: aO
      } = (0, IO.E)();
      return (0, kO.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: HO.G.map((OO => {
          const HO = TO(OO);
          return (0, kO.jsxs)("button", {
            type: "button",
            "aria-pressed": OO === DO,
            className: SO()("ShaderPackViewOption", {
              Selected: OO === DO
            }),
            onClick: () => {
              MO(OO)
            },
            children: [null !== HO && (0, kO.jsx)("img", {
              src: HO,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, kO.jsx)("span", {
              className: "SmallTextBold",
              children: aO(uO.gb[OO])
            })]
          }, OO)
        }))
      })
    }
  },
  10151: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      f: () => LO
    });
    var TO = MO(63);
    const SO = "data-tab-swipe-ignore",
      HO = {
        [SO]: ""
      },
      IO = 60,
      uO = 2.5,
      kO = 700,
      aO = 24,
      QO = `input, textarea, select, [contenteditable], [${SO}]`;

    function LO(OO, DO, MO) {
      const SO = (0, TO.useRef)(MO);
      SO.current = MO, (0, TO.useEffect)((() => {
        const MO = OO.current;
        if (!DO || null === MO) return;
        let TO = null;
        const HO = OO => {
            TO = null;
            const DO = OO.touches[0];
            1 !== OO.touches.length || !(OO.target instanceof Element) || DO.clientX < aO || DO.clientX > window.innerWidth - aO || null !== OO.target.closest(QO) || (TO = {
              x: DO.clientX,
              y: DO.clientY,
              time: OO.timeStamp,
              target: OO.target
            })
          },
          LO = OO => {
            const DO = TO;
            if (TO = null, null === DO || OO.touches.length > 0 || OO.timeStamp - DO.time > kO) return;
            const HO = OO.changedTouches[0],
              aO = HO.clientX - DO.x,
              QO = HO.clientY - DO.y;
            Math.abs(aO) >= IO && Math.abs(aO) >= uO * Math.abs(QO) && ! function(OO, DO) {
              for (let MO = OO; null !== MO && MO !== DO; MO = MO.parentElement)
                if (MO.scrollWidth > MO.clientWidth + 1) {
                  const OO = getComputedStyle(MO).overflowX;
                  if ("auto" === OO || "scroll" === OO) return !0
                } return !1
            }(DO.target, MO) && SO.current(aO < 0 ? 1 : -1)
          },
          gO = () => {
            TO = null
          };
        return MO.addEventListener("touchstart", HO, {
          passive: !0
        }), MO.addEventListener("touchend", LO, {
          passive: !0
        }), MO.addEventListener("touchcancel", gO, {
          passive: !0
        }), () => {
          MO.removeEventListener("touchstart", HO), MO.removeEventListener("touchend", LO), MO.removeEventListener("touchcancel", gO)
        }
      }), [OO, DO])
    }
  },
  10116: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      h: () => IO
    });
    var TO = MO(63);
    const SO = new WeakMap,
      HO = OO => {
        var DO;
        const MO = OO.closest("[data-pad-slider]");
        return MO && null !== (DO = SO.get(MO)) && void 0 !== DO ? DO : null
      },
      IO = (OO, DO) => {
        const MO = (0, TO.useRef)(DO);
        MO.current = DO, (0, TO.useEffect)((() => {
          if (OO.current) return ((OO, DO) => (SO.set(OO, DO), () => {
            SO.get(OO) === DO && SO.delete(OO)
          }))(OO.current, {
            adjust: OO => {
              MO.current.adjust(OO)
            },
            setFraction: OO => {
              MO.current.setFraction(OO)
            },
            endDrag: () => {
              MO.current.endDrag()
            }
          })
        }), [OO])
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);