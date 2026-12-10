export const id = 141;
export const ids = [141];
export const modules = {
  7421: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => BN,
      h: () => YN,
      i: () => jN,
      m: () => XN
    });
    var tN = eN(77),
      ON = eN(7425),
      VN = eN(6267),
      uN = eN(1676),
      KN = eN(4695),
      HN = eN(1354),
      FN = eN.n(HN),
      fN = eN(1666),
      rN = eN(2152),
      dN = eN(7447),
      LN = eN(1521);

    function BN(NN) {
      let {
        label: nN,
        onClick: eN,
        checked: tN,
        circleInfoText: ON,
        className: KN,
        disabled: HN,
        note: fN
      } = NN;
      return (0, LN.jsxs)("div", {
        "aria-disabled": HN || void 0,
        "data-pad-focusable": !0,
        className: FN()("SettingBox CheckboxContainer", {
          [KN]: KN,
          SettingBoxDisabled: HN
        }),
        onClick: () => {
          HN || eN(!tN)
        },
        children: [(0, LN.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, LN.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, LN.jsx)(VN.e, {
              className: "SettingsCheckbox",
              checked: tN,
              disabled: HN,
              onChange: () => {}
            })
          }), (0, LN.jsxs)("div", {
            className: "CheckboxText",
            children: [nN, ON && (0, LN.jsx)("span", {
              onClick: NN => NN.stopPropagation(),
              children: (0, LN.jsx)(uN.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: ON
              })
            })]
          })]
        }), fN && (0, LN.jsx)("div", {
          className: "SettingNote",
          children: fN
        })]
      })
    }

    function jN(NN) {
      let {
        name: nN,
        onChange: eN,
        min: ON,
        max: VN,
        step: KN,
        initValue: HN,
        circleInfoText: fN,
        format: rN,
        formatLabel: dN = rN,
        className: BN,
        padStep: jN,
        disabled: TN = !1,
        selectableMax: hN,
        cappedNote: XN,
        cappedNoteOnPush: YN = !1,
        note: gN,
        onChangeComplete: JN,
        labelAction: iN
      } = NN;
      const [wN, ZN] = (0, tN.useState)(HN), bN = (0, tN.useRef)(HN), [GN, sN] = (0, tN.useState)(!1);
      (0, tN.useEffect)((() => {
        HN !== bN.current && sN(!1), bN.current = HN, ZN(HN)
      }), [HN]), (0, tN.useEffect)((() => {
        sN(!1)
      }), [hN]);
      const cN = void 0 !== hN && hN < VN,
        oN = cN ? {
          "--slider-selectable": (hN - ON) / (VN - ON)
        } : void 0,
        yN = cN && XN && (!YN || GN) ? XN : gN,
        CN = (0, LN.jsxs)("div", {
          className: "SliderText",
          children: [`${nN}: ${dN?dN(wN):wN}`, fN && (0, LN.jsx)(uN.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: fN
          })]
        });
      return (0, LN.jsxs)("div", {
        className: FN()("SettingBox SettingsSliderDiv", {
          [BN]: BN,
          SettingBoxDisabled: TN,
          SliderCapped: cN
        }),
        style: oN,
        children: [void 0 === iN && CN, void 0 !== iN && (0, LN.jsxs)("div", {
          className: "SliderHeader",
          children: [CN, iN]
        }), (0, LN.jsx)("div", {
          className: "SliderDiv",
          children: (0, LN.jsx)(RN, {
            value: wN,
            min: ON,
            max: VN,
            step: KN,
            onChange: NN => {
              if (cN && NN > hN && sN(!0), cN && NN >= hN && wN === hN) return;
              const nN = cN ? Math.min(NN, hN) : NN;
              cN && nN < hN && sN(!1), bN.current = nN, ZN(nN), eN(nN)
            },
            onChangeComplete: JN && (() => {
              JN(bN.current)
            }),
            format: rN,
            padStep: jN,
            disabled: TN
          })
        }), yN && (0, LN.jsx)("div", {
          className: "SettingNote",
          children: yN
        })]
      })
    }
    const TN = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function hN(NN) {
      var nN;
      return (null !== (nN = String(NN).split(".")[1]) && void 0 !== nN ? nN : "").length
    }

    function RN(NN) {
      let {
        value: nN,
        min: eN,
        max: VN,
        step: uN,
        onChange: KN,
        orientation: HN,
        reverse: FN,
        setIsChanging: fN,
        tooltip: rN,
        labels: BN,
        handleLabel: jN,
        format: RN,
        onChangeStart: XN,
        onChangeComplete: YN,
        padStep: gN,
        disabled: JN = !1
      } = NN;
      const iN = (0, tN.useRef)(null),
        wN = (0, tN.useRef)(null);
      (0, tN.useLayoutEffect)((() => {
        var NN, nN, eN;
        const tN = null !== (NN = null === (nN = iN.current) || void 0 === nN ? void 0 : nN.querySelector(".rangeslider")) && void 0 !== NN ? NN : null;
        null === tN || void 0 === tN || tN.setAttribute("data-pad-slider", ""), null === tN || void 0 === tN || tN.setAttribute("data-pad-focusable", ""), null === tN || void 0 === tN || null === (eN = tN.querySelector(".rangeslider__handle")) || void 0 === eN || eN.setAttribute("data-pad-slider-handle", ""), wN.current = tN
      }), []), (0, tN.useLayoutEffect)((() => {
        var NN, nN;
        JN ? null === (NN = wN.current) || void 0 === NN || NN.setAttribute("aria-disabled", "true") : null === (nN = wN.current) || void 0 === nN || nN.removeAttribute("aria-disabled")
      }), [JN]);
      const ZN = Math.max(hN(uN), hN(eN)),
        bN = NN => {
          if (NN >= VN) return VN;
          if (NN <= eN) return eN;
          const nN = Number((Math.round((NN - eN) / uN) * uN + eN).toFixed(ZN));
          return Math.min(VN, Math.max(eN, nN))
        },
        GN = (0, tN.useRef)(YN);
      GN.current = YN, (0, tN.useEffect)((() => {
        const NN = iN.current;
        if (!NN) return;
        const nN = NN => {
          var nN;
          TN.has(NN.key) && (null === (nN = GN.current) || void 0 === nN || nN.call(GN))
        };
        return NN.addEventListener("keyup", nN), () => {
          NN.removeEventListener("keyup", nN)
        }
      }), []);
      const sN = (0, tN.useRef)(null),
        cN = (0, tN.useRef)((() => {}));
      cN.current = () => {
        null === fN || void 0 === fN || fN(!1), null === YN || void 0 === YN || YN()
      }, (0, tN.useLayoutEffect)((() => {
        const NN = sN.current,
          nN = iN.current;
        let eN = !1;
        const tN = () => {
            NN.state.active && NN.handleEnd()
          },
          ON = NN => {
            eN = Array.from(NN.touches).some((NN => NN.target instanceof Node && nN.contains(NN.target))), "touchcancel" !== NN.type || eN || tN()
          },
          VN = () => {
            eN || document.hasFocus() || tN()
          },
          uN = NN => {
            eN || NN.buttons !== 1 << [0, 2, 1][NN.button] || tN()
          };
        return nN.addEventListener("touchstart", ON, !0), nN.addEventListener("touchend", ON, !0), nN.addEventListener("touchcancel", ON, !0), window.addEventListener("blur", VN), document.addEventListener("mousedown", uN, !0), () => {
          nN.removeEventListener("touchstart", ON, !0), nN.removeEventListener("touchend", ON, !0), nN.removeEventListener("touchcancel", ON, !0), window.removeEventListener("blur", VN), document.removeEventListener("mousedown", uN, !0), document.removeEventListener("mousemove", NN.handleDrag), document.removeEventListener("mouseup", NN.handleEnd), NN.state.active && cN.current()
        }
      }), []);
      const oN = (0, tN.useRef)(!1);
      return (0, dN.f)(wN, {
        adjust: NN => {
          if (JN) return;
          const tN = null !== gN && void 0 !== gN ? gN : Math.max(uN, Math.round((VN - eN) / 20 / uN) * uN),
            ON = bN(nN + NN * tN * (FN ? -1 : 1));
          ON !== nN && (null === XN || void 0 === XN || XN(), KN(ON), null === YN || void 0 === YN || YN())
        },
        setFraction: NN => {
          if (JN) return;
          const tN = bN(eN + (FN ? 1 - NN : NN) * (VN - eN));
          tN !== nN && (oN.current || (oN.current = !0, null === XN || void 0 === XN || XN()), KN(tN))
        },
        endDrag: () => {
          oN.current && (oN.current = !1, null === YN || void 0 === YN || YN())
        }
      }), (0, LN.jsx)("div", {
        ref: iN,
        style: {
          display: "contents"
        },
        children: (0, LN.jsx)(ON.e, {
          ref: sN,
          value: nN,
          min: eN,
          max: VN,
          step: uN,
          onChange: (NN, nN) => {
            if ("keydown" !== nN.type) {
              if ("mousemove" === nN.type && 0 === nN.buttons) return void sN.current.handleEnd();
              if (sN.current.state.limit <= 0) return
            }
            KN(bN(NN))
          },
          orientation: HN,
          reverse: FN,
          tooltip: rN,
          labels: BN,
          handleLabel: jN,
          format: RN,
          onChangeStart: () => {
            null === XN || void 0 === XN || XN(), null === fN || void 0 === fN || fN(!0)
          },
          onChangeComplete: () => {
            cN.current()
          }
        })
      })
    }
    async function XN() {
      const NN = fN.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await NN.getResult() && (0, rN.reloadBloxd)()
    }

    function YN(NN) {
      let {
        label: nN,
        options: eN,
        value: tN,
        onChange: ON,
        circleInfoText: VN
      } = NN;
      return (0, LN.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, LN.jsxs)("div", {
          className: "SliderText",
          children: [nN, VN && (0, LN.jsx)(uN.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: VN
          })]
        }), (0, LN.jsx)(KN.b, {
          ariaLabel: nN,
          options: eN,
          value: tN,
          onChange: ON
        })]
      })
    }
  },
  9142: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => qN
    });
    var tN = eN(77),
      ON = eN(1886),
      VN = eN(9051),
      uN = eN(423),
      KN = eN(448),
      HN = eN(1906),
      FN = eN(1811),
      fN = eN(1875),
      rN = eN(1797),
      dN = eN(1676),
      LN = eN(1973),
      BN = eN(4551),
      jN = eN(5117),
      TN = eN(6529),
      hN = eN(1373),
      RN = eN(1862),
      XN = eN(125),
      YN = eN(1441);
    const gN = eN.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var JN = eN(1354),
      iN = eN.n(JN),
      wN = eN(1709),
      ZN = eN(1666),
      bN = eN(9043),
      GN = eN(1521);
    const sN = (0, tN.lazy)((() => Promise.all([eN.e(135), eN.e(101), eN.e(163), eN.e(161), eN.e(142)]).then((() => eN(9085))).then((NN => ({
      default: NN.ShaderPackPublishForm
    })))));

    function cN(NN) {
      let {
        details: nN,
        owner: eN,
        onChanged: ON
      } = NN;
      const {
        t: uN
      } = (0, YN.D)(), KN = (0, fN.useNavigatePreserveSearch)(), {
        userContext: HN
      } = (0, hN.b)(), [dN, LN] = (0, tN.useState)(!1), [BN, jN] = (0, tN.useState)(null), [TN, XN] = (0, tN.useState)(!1), {
        packId: gN,
        name: JN,
        description: cN,
        live: oN
      } = nN;
      async function yN(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ON;
        LN(!0), jN(null);
        try {
          await NN(), nN()
        } catch (eN) {
          console.error("Failed to change a shader pack", eN), jN((0, bN.u)(eN, uN, "shaderPackListing:ownerActionFailed"))
        } finally {
          LN(!1)
        }
      }
      const CN = (0, bN.p)(HN);
      return (0, GN.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, GN.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: uN("general:manage")
        }), (0, bN.W)(eN, !(null === oN || void 0 === oN || !oN.renderId), Date.now(), uN).map((NN => (0, GN.jsxs)("div", {
          className: iN()("ShaderPackOwnerNotice", {
            Warning: "warning" === NN.tone
          }),
          children: [(0, GN.jsx)(wN.d, {
            name: "warning" === NN.tone ? "triangle-exclamation" : "circle-info"
          }), (0, GN.jsxs)("div", {
            children: [NN.text, NN.detail && (0, GN.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: NN.detail
            })]
          })]
        }, NN.text))), nN.ban && (0, GN.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, GN.jsx)(wN.d, {
            name: "ban"
          }), (0, GN.jsxs)("div", {
            children: ["Banned by ", nN.ban.byName, " on ", new Date(nN.ban.at).toLocaleString()]
          })]
        }), BN && (0, GN.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: BN
        }), (0, GN.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, GN.jsxs)(rN.bb, {
            disabled: dN,
            onClick: () => {
              !async function() {
                const NN = await ZN.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: JN,
                  maxLength: VN.A,
                  submitText: "general:save",
                  validate: NN => NN.trim().length < VN.C ? uN("shaderPackListing:nameTooShort", {
                    min: String(VN.C)
                  }) : null
                }).getResult();
                "notificationTornDown" !== NN && "submit" === (null === NN || void 0 === NN ? void 0 : NN.type) && NN.value.trim() !== JN && await yN((() => RN.d.updateShaderPack(HN, {
                  packId: gN,
                  name: NN.value.trim()
                })))
              }()
            },
            children: [(0, GN.jsx)(wN.d, {
              name: "pen"
            }), " ", uN("shaderPackListing:rename")]
          }), (0, GN.jsxs)(rN.bb, {
            disabled: dN,
            onClick: () => {
              !async function() {
                const NN = await ZN.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: cN,
                  maxLength: VN.v,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== NN && "submit" === (null === NN || void 0 === NN ? void 0 : NN.type) && NN.value.trim() !== cN && await yN((() => RN.d.updateShaderPack(HN, {
                  packId: gN,
                  description: NN.value.trim()
                })))
              }()
            },
            children: [(0, GN.jsx)(wN.d, {
              name: "file-lines"
            }), " ", uN("shaderPackListing:editDescription")]
          }), (0, GN.jsxs)(rN.bb, {
            disabled: dN || eN.isBanned && !eN.listed,
            onClick: () => {
              yN((() => RN.d.updateShaderPack(HN, {
                packId: gN,
                listed: !eN.listed
              })))
            },
            children: [(0, GN.jsx)(wN.d, {
              name: eN.listed ? "eye-slash" : "eye"
            }), " ", uN(eN.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !eN.isBanned && (0, GN.jsxs)(rN.f, {
            disabled: dN,
            onClick: () => {
              XN(!TN)
            },
            children: [(0, GN.jsx)(wN.d, {
              name: "upload"
            }), " ", uN("shaderPackListing:uploadVersion")]
          }), (0, GN.jsxs)(rN.W, {
            disabled: dN || eN.isBanned,
            onClick: () => {
              !async function() {
                !0 === await ZN.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await yN((() => RN.d.deleteShaderPack(HN, gN)), (() => {
                  KN(`${bN.S}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, GN.jsx)(wN.d, {
              name: "trash-can"
            }), " ", uN("general:delete")]
          }), CN && (0, GN.jsxs)(rN.W, {
            disabled: dN,
            onClick: () => {
              yN((() => RN.d.setShaderPackBanned(HN, gN, !eN.isBanned)))
            },
            children: [(0, GN.jsx)(wN.d, {
              name: eN.isBanned ? "circle-check" : "ban"
            }), " ", eN.isBanned ? "Unban" : "Ban"]
          })]
        }), TN && (0, GN.jsx)(tN.Suspense, {
          fallback: (0, GN.jsx)(FN.c, {}),
          children: (0, GN.jsx)(sN, {
            existing: {
              packId: gN,
              name: JN,
              description: cN
            },
            onPublished: () => {
              XN(!1), ON()
            }
          })
        })]
      })
    }
    var oN = eN(99),
      yN = eN(2378),
      CN = eN(1507),
      MN = eN(7447),
      DN = eN(1448),
      pN = eN(9067),
      vN = eN(9060),
      IN = eN(9079);

    function SN(NN) {
      let {
        item: nN
      } = NN;
      const {
        t: eN
      } = (0, YN.D)(), [ON] = (0, pN.g)(), [uN, KN] = (0, tN.useState)(ON), [HN, FN] = (0, tN.useState)(!1), [fN, rN] = (0, tN.useState)(!1), {
        s3Url: dN
      } = DN.clientSideServerUrls, {
        width: LN,
        height: BN
      } = VN.w.large, jN = (0, VN.y)(dN, nN, uN, "large"), {
        renderVersion: TN
      } = nN;
      return (0, GN.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, GN.jsx)(IN.b, {
          selected: uN,
          onSelect: NN => {
            KN(NN), FN(!1)
          },
          imageUrl: NN => (0, VN.y)(dN, nN, NN, "thumb")
        }), (0, GN.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!HN && (0, GN.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === TN ? void 0 : eN("shaderPackListing:fullSize"),
            disabled: null === TN,
            onClick: () => {
              rN(!0)
            },
            children: [(0, GN.jsx)("img", {
              src: jN,
              width: LN,
              height: BN,
              alt: eN(bN.eb[uN]),
              draggable: !1
            }), (0, GN.jsx)(vN.c, {
              item: nN
            })]
          }), !HN && null !== TN && (0, GN.jsxs)(lN, {
            side: "Right",
            onClick: () => {
              FN(!0)
            },
            children: [(0, GN.jsx)(wN.d, {
              name: "arrows-left-right"
            }), " ", eN("shaderPackListing:compare")]
          }), HN && null !== TN && (0, GN.jsx)(QN, {
            item: nN,
            packUrl: jN,
            baselineUrl: (0, VN.t)(dN, TN, uN, "large")
          }), HN && (0, GN.jsx)(lN, {
            side: "Left",
            onClick: () => {
              FN(!1)
            },
            children: eN("shaderPackListing:withPack")
          }), HN && (0, GN.jsx)(lN, {
            side: "Right",
            onClick: () => {
              FN(!1)
            },
            children: eN("shaderPackListing:withoutPack")
          })]
        }), fN && (0, GN.jsx)(kN, {
          fullUrl: (0, VN.y)(dN, nN, uN, "full"),
          largeUrl: jN,
          alt: eN(bN.eb[uN]),
          onClose: () => {
            rN(!1)
          }
        })]
      })
    }

    function kN(NN) {
      let {
        fullUrl: nN,
        largeUrl: eN,
        alt: ON,
        onClose: VN
      } = NN;
      const uN = (0, tN.useRef)(null);
      return (0, CN.p)("popup", uN, VN), (0, tN.useEffect)((() => {
        function NN(NN) {
          "Escape" === NN.key && (NN.stopPropagation(), VN())
        }
        return window.addEventListener("keydown", NN, !0), () => {
          window.removeEventListener("keydown", NN, !0)
        }
      }), [VN]), (0, oN.createPortal)((0, GN.jsxs)("div", {
        ref: uN,
        className: "ShaderPackFullSize",
        onClick: VN,
        children: [(0, GN.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: nN,
          alt: ON,
          draggable: !1,
          style: {
            backgroundImage: `url(${eN})`
          }
        }), (0, GN.jsx)(rN.i, {
          className: "ShaderPackFullSizeClose",
          onClick: VN
        })]
      }), document.body)
    }
    const UN = 5;

    function QN(NN) {
      let {
        item: nN,
        packUrl: eN,
        baselineUrl: ON
      } = NN;
      const {
        t: uN
      } = (0, YN.D)(), [KN, HN] = (0, tN.useState)(50), FN = (0, tN.useRef)(!1), fN = (0, tN.useRef)(null), {
        width: rN,
        height: dN
      } = VN.w.large;

      function LN(NN) {
        HN((nN => (0, yN.g)(nN + NN, 0, 100)))
      }

      function BN(NN) {
        const nN = NN.currentTarget.getBoundingClientRect();
        HN((0, yN.g)((NN.clientX - nN.left) / nN.width * 100, 0, 100))
      }
      return (0, MN.f)(fN, {
        adjust: NN => {
          LN(NN * UN)
        },
        setFraction: NN => {
          HN(100 * NN)
        },
        endDrag: () => {}
      }), (0, GN.jsxs)("div", {
        ref: fN,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": uN("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(KN),
        style: {
          "--split": `${KN}%`
        },
        onKeyDown: function(NN) {
          const nN = "ArrowLeft" === NN.key ? -UN : "ArrowRight" === NN.key ? UN : 0;
          0 !== nN && (NN.preventDefault(), LN(nN))
        },
        onPointerDown: NN => {
          FN.current = !0, NN.currentTarget.setPointerCapture(NN.pointerId), BN(NN)
        },
        onPointerMove: NN => {
          FN.current && BN(NN)
        },
        onPointerUp: () => {
          FN.current = !1
        },
        onPointerCancel: () => {
          FN.current = !1
        },
        children: [(0, GN.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: ON,
          width: rN,
          height: dN,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${eN})`
          }
        }), (0, GN.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, GN.jsx)("img", {
          className: "ShaderPackComparePack",
          src: eN,
          width: rN,
          height: dN,
          alt: "",
          draggable: !1
        }), (0, GN.jsx)(vN.c, {
          item: nN,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function lN(NN) {
      let {
        side: nN,
        onClick: eN,
        children: tN
      } = NN;
      return (0, GN.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${nN}`,
        onClick: eN,
        children: (0, GN.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: tN
        })
      })
    }
    var xN = eN(7421),
      aN = eN(1010),
      PN = eN(1157),
      EN = eN(5300);
    const mN = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function WN(NN) {
      const {
        userContext: nN
      } = (0, hN.b)(), [ON, VN] = (0, tN.useState)(null), [uN, KN] = (0, tN.useState)(!1), [HN, FN] = (0, tN.useState)(!1), [fN, rN] = (0, tN.useState)(null), dN = null === NN || void 0 === NN ? void 0 : NN.packId, LN = null === NN || void 0 === NN ? void 0 : NN.sourceHash;
      return (0, tN.useEffect)((() => {
        if (KN(!1), rN(null), void 0 === dN) return;
        let NN = !1;
        return Promise.all([(0, XN.hasUsableWebGpuAdapter)(), (0, EN.e)()]).then((nN => {
          let [eN, tN] = nN;
          var ON;
          NN || (VN(eN), KN((null === tN || void 0 === tN || null === (ON = tN.listing) || void 0 === ON ? void 0 : ON.packId) === dN && tN.listing.sourceHash === LN))
        })).catch((nN => {
          console.error("Failed to check whether this shader pack can be used", nN), NN || VN(!1)
        })), () => {
          NN = !0
        }
      }), [dN, LN]), {
        webGpuUsable: ON,
        inUse: uN,
        busy: HN,
        errorKey: fN,
        use: () => {
          null !== NN && async function(NN) {
            FN(!0), rN(null);
            try {
              const {
                installListedShaderPack: tN
              } = await Promise.all([eN.e(101), eN.e(163), eN.e(161), eN.e(341)]).then((() => eN(45257))), ON = await tN({
                packId: NN.packId,
                sourceHash: NN.sourceHash,
                name: NN.name,
                ownerName: NN.ownerName,
                description: NN.description
              });
              if ("failed" === ON.kind) return void rN(mN[ON.reason]);
              KN(!0), RN.d.recordShaderPackDownload(nN, NN.packId).catch((NN => {
                console.error("Failed to count a shader pack's download", NN)
              })), (0, xN.m)()
            } catch (tN) {
              console.error("Failed to use the shader pack", tN), rN("shaderPack:unexpectedError")
            } finally {
              FN(!1)
            }
          }(NN)
        }
      }
    }

    function zN(NN) {
      let {
        packUse: nN
      } = NN;
      const {
        t: eN
      } = (0, YN.D)(), {
        webGpuUsable: tN,
        inUse: ON,
        busy: VN,
        errorKey: uN,
        use: KN
      } = nN, HN = (0, PN.b)(), FN = ON && !HN;
      return (0, GN.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, GN.jsxs)(rN.m, {
          disabled: !0 !== tN || ON || HN,
          loading: VN,
          onClick: KN,
          children: [(0, GN.jsx)(wN.d, {
            name: FN ? "check" : "download"
          }), " ", eN(FN ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), HN && (0, GN.jsx)("div", {
          className: "ShaderPackUseNote",
          children: eN("shaderPack:pausedOnIos")
        }), !HN && !1 === tN && (0, GN.jsx)("div", {
          className: "ShaderPackUseNote",
          children: eN((0, aN.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), uN && (0, GN.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: eN(uN)
        })]
      })
    }

    function qN() {
      var NN;
      const {
        t: nN
      } = (0, YN.D)(), eN = (0, fN.useNavigatePreserveSearch)(), {
        packId: VN
      } = (0, ON.I)(), {
        userContext: uN,
        isUserContextUpdating: KN
      } = (0, hN.b)(), [dN, BN] = (0, tN.useState)(null), [jN, XN] = (0, tN.useState)(null), [gN, JN] = (0, tN.useState)(0), iN = (0, tN.useRef)(0);

      function wN() {
        var NN;
        null !== (NN = (0, fN.getPreviousLocation)()) && void 0 !== NN && NN.startsWith(bN.S) ? eN(-1) : eN(bN.S)
      }(0, TN.d)(wN), (0, pN.c)(), (0, tN.useEffect)((() => {
        if (KN || void 0 === VN) return;
        const NN = ++iN.current;
        XN(null), RN.d.getShaderPack(uN, VN).then((nN => {
          iN.current === NN && BN(nN)
        })).catch((nN => {
          iN.current === NN && (console.error("Failed to get the shader pack", nN), BN(null), XN({
            error: nN
          }))
        }))
      }), [VN, uN, KN, gN]);
      const ZN = () => {
          JN((NN => NN + 1))
        },
        sN = (null === dN || void 0 === dN ? void 0 : dN.packId) === VN ? dN : null,
        oN = (0, pN.h)(),
        yN = WN(null !== (NN = null === sN || void 0 === sN ? void 0 : sN.live) && void 0 !== NN ? NN : null),
        CN = null !== sN && void 0 !== sN && sN.live ? (0, GN.jsx)(AN, {
          item: sN.live,
          favourites: oN,
          packUse: yN
        }) : null;
      return (0, GN.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== sN && (0, GN.jsx)(LN.d, {
          meta: (0, HN.Z)(sN.name)
        }), (0, GN.jsx)(rN.d, {
          onClick: wN,
          children: nN("shaderPackListing:backToPacks")
        }), null === sN && null === jN && (0, GN.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, GN.jsx)(FN.c, {})
        }), null !== jN && (0, GN.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, bN.u)(jN.error, nN, "shaderPackListing:loadPackFailed"), (0, GN.jsx)(rN.f, {
            onClick: ZN,
            children: nN("general:tryAgain")
          })]
        }), null !== sN && null === jN && (0, GN.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, GN.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, GN.jsx)("h1", {
              className: "FullyFancyText",
              children: sN.name
            }), CN]
          }), sN.live && (0, GN.jsx)(SN, {
            item: sN.live
          }), sN.live && (0, GN.jsx)(Nn, {
            item: sN.live,
            ownerPreview: sN.ownerPreview,
            bloxdhubSlug: sN.bloxdhubSlug,
            actions: CN
          }), sN.owner && (0, GN.jsx)(cN, {
            details: sN,
            owner: sN.owner,
            onChanged: ZN
          })]
        })]
      })
    }

    function AN(NN) {
      let {
        item: nN,
        favourites: eN,
        packUse: tN
      } = NN;
      const ON = eN.isFavourite(nN.packId);
      return (0, GN.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [XN.featureFlags.settings.canUseShaderPacks && (0, GN.jsx)(zN, {
          packUse: tN
        }), (0, GN.jsx)(rN.z, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            eN.toggle(nN.packId)
          },
          isLiked: !0 === ON,
          isLoading: null === ON
        })]
      })
    }

    function Nn(NN) {
      let {
        item: nN,
        ownerPreview: eN,
        bloxdhubSlug: tN,
        actions: ON
      } = NN;
      const {
        t: KN
      } = (0, YN.D)(), HN = (0, jN.s)(), FN = null === tN ? null : (0, VN.d)(tN);
      return (0, GN.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [nN.description && (0, GN.jsx)("p", {
          className: "ShaderPackDescription",
          children: nN.description
        }), (0, GN.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== eN || null !== FN) && (0, GN.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== eN ? (0, GN.jsxs)(GN.Fragment, {
              children: [(0, GN.jsx)(BN.c, {
                playerSocialPreview: eN,
                showLocation: !1,
                linkToProfile: !0
              }), null !== FN && (0, GN.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: FN,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, GN.jsx)("img", {
                  src: gN,
                  alt: VN.b
                })
              })]
            }) : (0, GN.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: FN,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [VN.b, (0, GN.jsx)("img", {
                src: gN,
                alt: ""
              })]
            })
          }), bN.x.filter((NN => nN.features.includes(NN))).map((NN => (0, GN.jsx)(fN.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, bN.J)(NN),
            children: KN(bN.L[NN])
          }, NN)))]
        }), ON, (0, GN.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, GN.jsxs)("div", {
            children: [(0, GN.jsx)("dt", {
              children: KN("shaderPackListing:downloads")
            }), (0, GN.jsx)("dd", {
              children: (0, uN.I)(nN.downloads)
            })]
          }), (0, GN.jsx)(nn, {
            label: KN("shaderPackListing:updated"),
            time: nN.listedUpdatedAt,
            now: HN
          }), (0, GN.jsx)(nn, {
            label: KN("shaderPackListing:created"),
            time: nN.publishedAt,
            now: HN
          }), null !== nN.gpuCost && (0, GN.jsxs)("div", {
            children: [(0, GN.jsx)("dt", {
              children: KN("shaderPackListing:lag")
            }), (0, GN.jsx)("dd", {
              children: KN("shaderPackListing:lagPercent", {
                percent: String((0, bN.P)(nN.gpuCost))
              })
            })]
          }), (0, GN.jsxs)("div", {
            children: [(0, GN.jsx)("dt", {
              children: KN("shaderPackListing:size")
            }), (0, GN.jsx)("dd", {
              children: KN("shaderPackListing:sizeValue", {
                kilobytes: String((0, bN.N)(nN.sourceBytes))
              })
            })]
          }), (0, GN.jsxs)("div", {
            children: [(0, GN.jsx)("dt", {
              children: KN("shaderPackListing:files")
            }), (0, GN.jsx)("dd", {
              children: nN.fileCount
            })]
          })]
        })]
      })
    }

    function nn(NN) {
      let {
        label: nN,
        time: eN,
        now: tN
      } = NN;
      const {
        t: ON,
        selectedLanguage: VN
      } = (0, YN.D)(), uN = new Date(eN);
      let HN = uN.toLocaleDateString();
      if (tN - eN <= 30 * KN.j) {
        const NN = (0, YN.l)(VN.code, "shaderPackListing:timeAgo");
        HN = ON("shaderPackListing:timeAgo", {
          time: (0, KN.qb)(NN, eN, tN)
        })
      }
      return (0, GN.jsx)(dN.g, {
        tooltipInner: uN.toLocaleString(),
        children: (0, GN.jsxs)("div", {
          children: [(0, GN.jsx)("dt", {
            children: nN
          }), (0, GN.jsx)("dd", {
            children: HN
          })]
        })
      })
    }
  },
  9060: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(1521);

    function KN(NN) {
      let {
        item: nN,
        className: eN
      } = NN;
      const {
        t: tN
      } = (0, VN.D)();
      return null === nN.renderId || nN.previewsOutdated ? (0, uN.jsx)("div", {
        className: ON()("ShaderPackPreviewsNotice", eN),
        children: (0, uN.jsx)("span", {
          children: tN(null === nN.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9079: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(9051),
      uN = eN(1441),
      KN = eN(9043),
      HN = eN(1521);

    function FN(NN) {
      let {
        selected: nN,
        onSelect: eN,
        imageUrl: tN
      } = NN;
      const {
        t: FN
      } = (0, uN.D)();
      return (0, HN.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: VN.F.map((NN => {
          const VN = tN(NN);
          return (0, HN.jsxs)("button", {
            type: "button",
            "aria-pressed": NN === nN,
            className: ON()("ShaderPackViewOption", {
              Selected: NN === nN
            }),
            onClick: () => {
              eN(NN)
            },
            children: [null !== VN && (0, HN.jsx)("img", {
              src: VN,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, HN.jsx)("span", {
              className: "SmallTextBold",
              children: FN(KN.eb[NN])
            })]
          }, NN)
        }))
      })
    }
  },
  7447: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      f: () => uN
    });
    var tN = eN(77);
    const ON = new WeakMap,
      VN = NN => {
        var nN;
        const eN = NN.closest("[data-pad-slider]");
        return eN && null !== (nN = ON.get(eN)) && void 0 !== nN ? nN : null
      },
      uN = (NN, nN) => {
        const eN = (0, tN.useRef)(nN);
        eN.current = nN, (0, tN.useEffect)((() => {
          if (NN.current) return ((NN, nN) => (ON.set(NN, nN), () => {
            ON.get(NN) === nN && ON.delete(NN)
          }))(NN.current, {
            adjust: NN => {
              eN.current.adjust(NN)
            },
            setFraction: NN => {
              eN.current.setFraction(NN)
            },
            endDrag: () => {
              eN.current.endDrag()
            }
          })
        }), [NN])
      }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);