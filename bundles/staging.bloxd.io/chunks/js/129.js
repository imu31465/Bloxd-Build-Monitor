export const id = 129;
export const ids = [129];
export const modules = {
  6157: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => QC,
      d: () => EC,
      f: () => rC,
      g: () => RC
    });
    var oC = lC(81),
      aC = lC(6160),
      PC = lC(5380),
      AC = lC(1621),
      KC = lC(4426),
      LC = lC(1214),
      vC = lC.n(LC),
      bC = lC(1607),
      cC = lC(2004),
      hC = lC(6174),
      kC = lC(1431);

    function QC(CC) {
      let {
        label: DC,
        onClick: lC,
        checked: oC,
        circleInfoText: aC,
        className: KC,
        disabled: LC,
        note: bC
      } = CC;
      return (0, kC.jsxs)("div", {
        "aria-disabled": LC || void 0,
        "data-pad-focusable": !0,
        className: vC()("SettingBox CheckboxContainer", {
          [KC]: KC,
          SettingBoxDisabled: LC
        }),
        onClick: () => {
          LC || lC(!oC)
        },
        children: [(0, kC.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, kC.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, kC.jsx)(PC.c, {
              className: "SettingsCheckbox",
              checked: oC,
              disabled: LC,
              onChange: () => {}
            })
          }), (0, kC.jsxs)("div", {
            className: "CheckboxText",
            children: [DC, aC && (0, kC.jsx)("span", {
              onClick: CC => CC.stopPropagation(),
              children: (0, kC.jsx)(AC.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aC
              })
            })]
          })]
        }), bC && (0, kC.jsx)("div", {
          className: "SettingNote",
          children: bC
        })]
      })
    }

    function rC(CC) {
      let {
        name: DC,
        onChange: lC,
        min: aC,
        max: PC,
        step: KC,
        initValue: LC,
        circleInfoText: bC,
        format: cC,
        className: hC,
        padStep: QC,
        disabled: rC = !1,
        selectableMax: yC,
        cappedNote: iC,
        note: RC,
        onChangeComplete: EC,
        labelAction: xC
      } = CC;
      const [nC, wC] = (0, oC.useState)(LC), uC = (0, oC.useRef)(LC);
      (0, oC.useEffect)((() => {
        uC.current = LC, wC(LC)
      }), [LC]);
      const jC = void 0 !== yC && yC < PC,
        SC = jC ? {
          "--slider-selectable": (yC - aC) / (PC - aC)
        } : void 0,
        BC = jC && iC ? iC : RC,
        sC = (0, kC.jsxs)("div", {
          className: "SliderText",
          children: [`${DC}: ${cC?cC(nC):nC}`, bC && (0, kC.jsx)(AC.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: bC
          })]
        });
      return (0, kC.jsxs)("div", {
        className: vC()("SettingBox SettingsSliderDiv", {
          [hC]: hC,
          SettingBoxDisabled: rC,
          SliderCapped: jC
        }),
        style: SC,
        children: [void 0 === xC && sC, void 0 !== xC && (0, kC.jsxs)("div", {
          className: "SliderHeader",
          children: [sC, xC]
        }), (0, kC.jsx)("div", {
          className: "SliderDiv",
          children: (0, kC.jsx)(XC, {
            value: nC,
            min: aC,
            max: PC,
            step: KC,
            onChange: CC => {
              if (jC && CC >= yC && nC === yC) return;
              const DC = jC ? Math.min(CC, yC) : CC;
              uC.current = DC, wC(DC), lC(DC)
            },
            onChangeComplete: EC && (() => {
              EC(uC.current)
            }),
            format: cC,
            padStep: QC,
            disabled: rC
          })
        }), BC && (0, kC.jsx)("div", {
          className: "SettingNote",
          children: BC
        })]
      })
    }
    const yC = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function iC(CC) {
      var DC;
      return (null !== (DC = String(CC).split(".")[1]) && void 0 !== DC ? DC : "").length
    }

    function XC(CC) {
      let {
        value: DC,
        min: lC,
        max: PC,
        step: AC,
        onChange: KC,
        orientation: LC,
        reverse: vC,
        setIsChanging: bC,
        tooltip: cC,
        labels: QC,
        handleLabel: rC,
        format: XC,
        onChangeStart: RC,
        onChangeComplete: EC,
        padStep: xC,
        disabled: nC = !1
      } = CC;
      const wC = (0, oC.useRef)(null),
        uC = (0, oC.useRef)(null);
      (0, oC.useLayoutEffect)((() => {
        var CC, DC, lC;
        const oC = null !== (CC = null === (DC = wC.current) || void 0 === DC ? void 0 : DC.querySelector(".rangeslider")) && void 0 !== CC ? CC : null;
        null === oC || void 0 === oC || oC.setAttribute("data-pad-slider", ""), null === oC || void 0 === oC || oC.setAttribute("data-pad-focusable", ""), null === oC || void 0 === oC || null === (lC = oC.querySelector(".rangeslider__handle")) || void 0 === lC || lC.setAttribute("data-pad-slider-handle", ""), uC.current = oC
      }), []), (0, oC.useLayoutEffect)((() => {
        var CC, DC;
        nC ? null === (CC = uC.current) || void 0 === CC || CC.setAttribute("aria-disabled", "true") : null === (DC = uC.current) || void 0 === DC || DC.removeAttribute("aria-disabled")
      }), [nC]);
      const jC = Math.max(iC(AC), iC(lC)),
        SC = CC => {
          if (CC >= PC) return PC;
          if (CC <= lC) return lC;
          const DC = Number((Math.round((CC - lC) / AC) * AC + lC).toFixed(jC));
          return Math.min(PC, Math.max(lC, DC))
        },
        BC = (0, oC.useRef)(EC);
      BC.current = EC, (0, oC.useEffect)((() => {
        const CC = wC.current;
        if (!CC) return;
        const DC = CC => {
          var DC;
          yC.has(CC.key) && (null === (DC = BC.current) || void 0 === DC || DC.call(BC))
        };
        return CC.addEventListener("keyup", DC), () => {
          CC.removeEventListener("keyup", DC)
        }
      }), []);
      const sC = (0, oC.useRef)(null),
        ZC = (0, oC.useRef)((() => {}));
      ZC.current = () => {
        null === bC || void 0 === bC || bC(!1), null === EC || void 0 === EC || EC()
      }, (0, oC.useLayoutEffect)((() => {
        const CC = sC.current,
          DC = wC.current;
        let lC = !1;
        const oC = () => {
            CC.state.active && CC.handleEnd()
          },
          aC = CC => {
            lC = Array.from(CC.touches).some((CC => CC.target instanceof Node && DC.contains(CC.target))), "touchcancel" !== CC.type || lC || oC()
          },
          PC = () => {
            lC || document.hasFocus() || oC()
          },
          AC = CC => {
            lC || CC.buttons !== 1 << [0, 2, 1][CC.button] || oC()
          };
        return DC.addEventListener("touchstart", aC, !0), DC.addEventListener("touchend", aC, !0), DC.addEventListener("touchcancel", aC, !0), window.addEventListener("blur", PC), document.addEventListener("mousedown", AC, !0), () => {
          DC.removeEventListener("touchstart", aC, !0), DC.removeEventListener("touchend", aC, !0), DC.removeEventListener("touchcancel", aC, !0), window.removeEventListener("blur", PC), document.removeEventListener("mousedown", AC, !0), document.removeEventListener("mousemove", CC.handleDrag), document.removeEventListener("mouseup", CC.handleEnd), CC.state.active && ZC.current()
        }
      }), []);
      const UC = (0, oC.useRef)(!1);
      return (0, hC.g)(uC, {
        adjust: CC => {
          if (nC) return;
          const oC = null !== xC && void 0 !== xC ? xC : Math.max(AC, Math.round((PC - lC) / 20 / AC) * AC),
            aC = SC(DC + CC * oC * (vC ? -1 : 1));
          aC !== DC && (null === RC || void 0 === RC || RC(), KC(aC), null === EC || void 0 === EC || EC())
        },
        setFraction: CC => {
          if (nC) return;
          const oC = SC(lC + (vC ? 1 - CC : CC) * (PC - lC));
          oC !== DC && (UC.current || (UC.current = !0, null === RC || void 0 === RC || RC()), KC(oC))
        },
        endDrag: () => {
          UC.current && (UC.current = !1, null === EC || void 0 === EC || EC())
        }
      }), (0, kC.jsx)("div", {
        ref: wC,
        style: {
          display: "contents"
        },
        children: (0, kC.jsx)(aC.b, {
          ref: sC,
          value: DC,
          min: lC,
          max: PC,
          step: AC,
          onChange: (CC, DC) => {
            if ("keydown" !== DC.type) {
              if ("mousemove" === DC.type && 0 === DC.buttons) return void sC.current.handleEnd();
              if (sC.current.state.limit <= 0) return
            }
            KC(SC(CC))
          },
          orientation: LC,
          reverse: vC,
          tooltip: cC,
          labels: QC,
          handleLabel: rC,
          format: XC,
          onChangeStart: () => {
            null === RC || void 0 === RC || RC(), null === bC || void 0 === bC || bC(!0)
          },
          onChangeComplete: () => {
            ZC.current()
          }
        })
      })
    }
    async function RC() {
      const CC = bC.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await CC.getResult() && (0, cC.reloadBloxd)()
    }

    function EC(CC) {
      let {
        label: DC,
        options: lC,
        value: oC,
        onChange: aC,
        circleInfoText: PC
      } = CC;
      return (0, kC.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, kC.jsxs)("div", {
          className: "SliderText",
          children: [DC, PC && (0, kC.jsx)(AC.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: PC
          })]
        }), (0, kC.jsx)(KC.b, {
          ariaLabel: DC,
          options: lC,
          value: oC,
          onChange: aC
        })]
      })
    }
  },
  7900: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => YC
    });
    var oC = lC(81),
      aC = lC(1767),
      PC = lC(7801),
      AC = lC(1355),
      KC = lC(382),
      LC = lC(1795),
      vC = lC(1572),
      bC = lC(1763),
      cC = lC(1700),
      hC = lC(1621),
      kC = lC(1863),
      QC = lC(3877),
      rC = lC(3991),
      yC = lC(5609),
      iC = lC(1228),
      XC = lC(1750),
      RC = lC(125),
      EC = lC(1312);
    const xC = lC.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var nC = lC(1214),
      wC = lC.n(nC),
      uC = lC(1581),
      jC = lC(1607),
      SC = lC(7792),
      BC = lC(1431);
    const sC = (0, oC.lazy)((() => Promise.all([lC.e(123), lC.e(92), lC.e(153), lC.e(152), lC.e(130), lC.e(721)]).then((() => lC(7832))).then((CC => ({
      default: CC.ShaderPackPublishForm
    })))));

    function ZC(CC) {
      let {
        details: DC,
        owner: lC,
        onChanged: aC
      } = CC;
      const {
        t: AC
      } = (0, EC.E)(), KC = (0, bC.useNavigatePreserveSearch)(), {
        userContext: LC
      } = (0, iC.b)(), [hC, kC] = (0, oC.useState)(!1), [QC, rC] = (0, oC.useState)(null), [yC, RC] = (0, oC.useState)(!1), {
        packId: xC,
        name: nC,
        description: ZC,
        live: UC
      } = DC;
      async function TC(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC;
        kC(!0), rC(null);
        try {
          await CC(), DC()
        } catch (lC) {
          console.error("Failed to change a shader pack", lC), rC((0, SC.w)(lC, AC, "shaderPackListing:ownerActionFailed"))
        } finally {
          kC(!1)
        }
      }
      const dC = (0, SC.r)(LC);
      return (0, BC.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, BC.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: AC("general:manage")
        }), (0, SC.T)(lC, !(null === UC || void 0 === UC || !UC.renderId), Date.now(), AC).map((CC => (0, BC.jsxs)("div", {
          className: wC()("ShaderPackOwnerNotice", {
            Warning: "warning" === CC.tone
          }),
          children: [(0, BC.jsx)(uC.b, {
            name: "warning" === CC.tone ? "triangle-exclamation" : "circle-info"
          }), (0, BC.jsxs)("div", {
            children: [CC.text, CC.detail && (0, BC.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: CC.detail
            })]
          })]
        }, CC.text))), DC.ban && (0, BC.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, BC.jsx)(uC.b, {
            name: "ban"
          }), (0, BC.jsxs)("div", {
            children: ["Banned by ", DC.ban.byName, " on ", new Date(DC.ban.at).toLocaleString()]
          })]
        }), QC && (0, BC.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: QC
        }), (0, BC.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, BC.jsxs)(cC.P, {
            disabled: hC,
            onClick: () => {
              !async function() {
                const CC = await jC.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: nC,
                  maxLength: PC.C,
                  submitText: "general:save",
                  validate: CC => CC.trim().length < PC.D ? AC("shaderPackListing:nameTooShort", {
                    min: String(PC.D)
                  }) : null
                }).getResult();
                "notificationTornDown" !== CC && "submit" === (null === CC || void 0 === CC ? void 0 : CC.type) && CC.value.trim() !== nC && await TC((() => XC.e.updateShaderPack(LC, {
                  packId: xC,
                  name: CC.value.trim()
                })))
              }()
            },
            children: [(0, BC.jsx)(uC.b, {
              name: "pen"
            }), " ", AC("shaderPackListing:rename")]
          }), (0, BC.jsxs)(cC.P, {
            disabled: hC,
            onClick: () => {
              !async function() {
                const CC = await jC.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: ZC,
                  maxLength: PC.s,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== CC && "submit" === (null === CC || void 0 === CC ? void 0 : CC.type) && CC.value.trim() !== ZC && await TC((() => XC.e.updateShaderPack(LC, {
                  packId: xC,
                  description: CC.value.trim()
                })))
              }()
            },
            children: [(0, BC.jsx)(uC.b, {
              name: "file-lines"
            }), " ", AC("shaderPackListing:editDescription")]
          }), (0, BC.jsxs)(cC.P, {
            disabled: hC || lC.isBanned && !lC.listed,
            onClick: () => {
              TC((() => XC.e.updateShaderPack(LC, {
                packId: xC,
                listed: !lC.listed
              })))
            },
            children: [(0, BC.jsx)(uC.b, {
              name: lC.listed ? "eye-slash" : "eye"
            }), " ", AC(lC.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !lC.isBanned && (0, BC.jsxs)(cC.f, {
            disabled: hC,
            onClick: () => {
              RC(!yC)
            },
            children: [(0, BC.jsx)(uC.b, {
              name: "upload"
            }), " ", AC("shaderPackListing:uploadVersion")]
          }), (0, BC.jsxs)(cC.M, {
            disabled: hC || lC.isBanned,
            onClick: () => {
              !async function() {
                !0 === await jC.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await TC((() => XC.e.deleteShaderPack(LC, xC)), (() => {
                  KC(`${SC.P}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, BC.jsx)(uC.b, {
              name: "trash-can"
            }), " ", AC("general:delete")]
          }), dC && (0, BC.jsxs)(cC.M, {
            disabled: hC,
            onClick: () => {
              TC((() => XC.e.setShaderPackBanned(LC, xC, !lC.isBanned)))
            },
            children: [(0, BC.jsx)(uC.b, {
              name: lC.isBanned ? "circle-check" : "ban"
            }), " ", lC.isBanned ? "Unban" : "Ban"]
          })]
        }), yC && (0, BC.jsx)(oC.Suspense, {
          fallback: (0, BC.jsx)(vC.e, {}),
          children: (0, BC.jsx)(sC, {
            existing: {
              packId: xC,
              name: nC,
              description: ZC
            },
            onPublished: () => {
              RC(!1), aC()
            }
          })
        })]
      })
    }
    var UC = lC(100),
      TC = lC(2178),
      dC = lC(1413),
      MC = lC(6174),
      IC = lC(1321),
      eC = lC(7808),
      qC = lC(7803),
      tC = lC(7819);

    function FC(CC) {
      let {
        item: DC
      } = CC;
      const {
        t: lC
      } = (0, EC.E)(), [aC] = (0, eC.i)(), [AC, KC] = (0, oC.useState)(aC), [LC, vC] = (0, oC.useState)(!1), [bC, cC] = (0, oC.useState)(!1), {
        s3Url: hC
      } = IC.clientSideServerUrls, {
        width: kC,
        height: QC
      } = PC.t.large, rC = (0, PC.v)(hC, DC, AC, "large"), {
        renderVersion: yC
      } = DC;
      return (0, BC.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, BC.jsx)(tC.c, {
          selected: AC,
          onSelect: CC => {
            KC(CC), vC(!1)
          },
          imageUrl: CC => (0, PC.v)(hC, DC, CC, "thumb")
        }), (0, BC.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!LC && (0, BC.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === yC ? void 0 : lC("shaderPackListing:fullSize"),
            disabled: null === yC,
            onClick: () => {
              cC(!0)
            },
            children: [(0, BC.jsx)("img", {
              src: rC,
              width: kC,
              height: QC,
              alt: lC(SC.db[AC]),
              draggable: !1
            }), (0, BC.jsx)(qC.e, {
              item: DC
            })]
          }), !LC && null !== yC && (0, BC.jsxs)(HC, {
            side: "Right",
            onClick: () => {
              vC(!0)
            },
            children: [(0, BC.jsx)(uC.b, {
              name: "arrows-left-right"
            }), " ", lC("shaderPackListing:compare")]
          }), LC && null !== yC && (0, BC.jsx)(VC, {
            item: DC,
            packUrl: rC,
            baselineUrl: (0, PC.q)(hC, yC, AC, "large")
          }), LC && (0, BC.jsx)(HC, {
            side: "Left",
            onClick: () => {
              vC(!1)
            },
            children: lC("shaderPackListing:withPack")
          }), LC && (0, BC.jsx)(HC, {
            side: "Right",
            onClick: () => {
              vC(!1)
            },
            children: lC("shaderPackListing:withoutPack")
          })]
        }), bC && (0, BC.jsx)(JC, {
          fullUrl: (0, PC.v)(hC, DC, AC, "full"),
          largeUrl: rC,
          alt: lC(SC.db[AC]),
          onClose: () => {
            cC(!1)
          }
        })]
      })
    }

    function JC(CC) {
      let {
        fullUrl: DC,
        largeUrl: lC,
        alt: aC,
        onClose: PC
      } = CC;
      const AC = (0, oC.useRef)(null);
      return (0, dC.r)("popup", AC, PC), (0, oC.useEffect)((() => {
        function CC(CC) {
          "Escape" === CC.key && (CC.stopPropagation(), PC())
        }
        return window.addEventListener("keydown", CC, !0), () => {
          window.removeEventListener("keydown", CC, !0)
        }
      }), [PC]), (0, UC.createPortal)((0, BC.jsxs)("div", {
        ref: AC,
        className: "ShaderPackFullSize",
        onClick: PC,
        children: [(0, BC.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: DC,
          alt: aC,
          draggable: !1,
          style: {
            backgroundImage: `url(${lC})`
          }
        }), (0, BC.jsx)(cC.i, {
          className: "ShaderPackFullSizeClose",
          onClick: PC
        })]
      }), document.body)
    }
    const OC = 5;

    function VC(CC) {
      let {
        item: DC,
        packUrl: lC,
        baselineUrl: aC
      } = CC;
      const {
        t: AC
      } = (0, EC.E)(), [KC, LC] = (0, oC.useState)(50), vC = (0, oC.useRef)(!1), bC = (0, oC.useRef)(null), {
        width: cC,
        height: hC
      } = PC.t.large;

      function kC(CC) {
        LC((DC => (0, TC.g)(DC + CC, 0, 100)))
      }

      function QC(CC) {
        const DC = CC.currentTarget.getBoundingClientRect();
        LC((0, TC.g)((CC.clientX - DC.left) / DC.width * 100, 0, 100))
      }
      return (0, MC.g)(bC, {
        adjust: CC => {
          kC(CC * OC)
        },
        setFraction: CC => {
          LC(100 * CC)
        },
        endDrag: () => {}
      }), (0, BC.jsxs)("div", {
        ref: bC,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": AC("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(KC),
        style: {
          "--split": `${KC}%`
        },
        onKeyDown: function(CC) {
          const DC = "ArrowLeft" === CC.key ? -OC : "ArrowRight" === CC.key ? OC : 0;
          0 !== DC && (CC.preventDefault(), kC(DC))
        },
        onPointerDown: CC => {
          vC.current = !0, CC.currentTarget.setPointerCapture(CC.pointerId), QC(CC)
        },
        onPointerMove: CC => {
          vC.current && QC(CC)
        },
        onPointerUp: () => {
          vC.current = !1
        },
        onPointerCancel: () => {
          vC.current = !1
        },
        children: [(0, BC.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: aC,
          width: cC,
          height: hC,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${lC})`
          }
        }), (0, BC.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, BC.jsx)("img", {
          className: "ShaderPackComparePack",
          src: lC,
          width: cC,
          height: hC,
          alt: "",
          draggable: !1
        }), (0, BC.jsx)(qC.e, {
          item: DC,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function HC(CC) {
      let {
        side: DC,
        onClick: lC,
        children: oC
      } = CC;
      return (0, BC.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${DC}`,
        onClick: lC,
        children: (0, BC.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: oC
        })
      })
    }
    var WC = lC(6157),
      mC = lC(359),
      fC = lC(7893);
    const GC = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function gC(CC) {
      const {
        userContext: DC
      } = (0, iC.b)(), [aC, PC] = (0, oC.useState)(null), [AC, KC] = (0, oC.useState)(!1), [LC, vC] = (0, oC.useState)(!1), [bC, cC] = (0, oC.useState)(null), hC = null === CC || void 0 === CC ? void 0 : CC.packId, kC = null === CC || void 0 === CC ? void 0 : CC.sourceHash;
      return (0, oC.useEffect)((() => {
        if (KC(!1), cC(null), void 0 === hC) return;
        let CC = !1;
        return Promise.all([(0, RC.hasUsableWebGpuAdapter)(), (0, fC.h)()]).then((DC => {
          let [lC, oC] = DC;
          var aC;
          CC || (PC(lC), KC((null === oC || void 0 === oC || null === (aC = oC.listing) || void 0 === aC ? void 0 : aC.packId) === hC && oC.listing.sourceHash === kC))
        })).catch((DC => {
          console.error("Failed to check whether this shader pack can be used", DC), CC || PC(!1)
        })), () => {
          CC = !0
        }
      }), [hC, kC]), {
        webGpuUsable: aC,
        inUse: AC,
        busy: LC,
        errorKey: bC,
        use: () => {
          null !== CC && async function(CC) {
            vC(!0), cC(null);
            try {
              const {
                installListedShaderPack: oC
              } = await Promise.all([lC.e(92), lC.e(153), lC.e(131)]).then((() => lC(43027))), aC = await oC({
                packId: CC.packId,
                sourceHash: CC.sourceHash,
                name: CC.name,
                ownerName: CC.ownerName,
                description: CC.description
              });
              if ("failed" === aC.kind) return void cC(GC[aC.reason]);
              KC(!0), XC.e.recordShaderPackDownload(DC, CC.packId).catch((CC => {
                console.error("Failed to count a shader pack's download", CC)
              })), (0, WC.g)()
            } catch (oC) {
              console.error("Failed to use the shader pack", oC), cC("shaderPack:unexpectedError")
            } finally {
              vC(!1)
            }
          }(CC)
        }
      }
    }

    function zC(CC) {
      let {
        packUse: DC
      } = CC;
      const {
        t: lC
      } = (0, EC.E)(), {
        webGpuUsable: oC,
        inUse: aC,
        busy: PC,
        errorKey: AC,
        use: KC
      } = DC;
      return (0, BC.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, BC.jsxs)(cC.k, {
          disabled: !0 !== oC || aC,
          loading: PC,
          onClick: KC,
          children: [(0, BC.jsx)(uC.b, {
            name: aC ? "check" : "download"
          }), " ", lC(aC ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), !1 === oC && (0, BC.jsx)("div", {
          className: "ShaderPackUseNote",
          children: lC((0, mC.o)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), AC && (0, BC.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: lC(AC)
        })]
      })
    }

    function YC() {
      var CC;
      const {
        t: DC
      } = (0, EC.E)(), lC = (0, bC.useNavigatePreserveSearch)(), {
        packId: PC
      } = (0, aC.z)(), {
        userContext: AC,
        isUserContextUpdating: KC
      } = (0, iC.b)(), [hC, QC] = (0, oC.useState)(null), [rC, RC] = (0, oC.useState)(null), [xC, nC] = (0, oC.useState)(0), wC = (0, oC.useRef)(0);

      function uC() {
        var CC;
        null !== (CC = (0, bC.getPreviousLocation)()) && void 0 !== CC && CC.startsWith(SC.P) ? lC(-1) : lC(SC.P)
      }(0, yC.e)(uC), (0, eC.e)(), (0, oC.useEffect)((() => {
        if (KC || void 0 === PC) return;
        const CC = ++wC.current;
        RC(null), XC.e.getShaderPack(AC, PC).then((DC => {
          wC.current === CC && QC(DC)
        })).catch((DC => {
          wC.current === CC && (console.error("Failed to get the shader pack", DC), QC(null), RC({
            error: DC
          }))
        }))
      }), [PC, AC, KC, xC]);
      const jC = () => {
          nC((CC => CC + 1))
        },
        sC = (null === hC || void 0 === hC ? void 0 : hC.packId) === PC ? hC : null,
        UC = (0, eC.j)(),
        TC = gC(null !== (CC = null === sC || void 0 === sC ? void 0 : sC.live) && void 0 !== CC ? CC : null),
        dC = null !== sC && void 0 !== sC && sC.live ? (0, BC.jsx)(NC, {
          item: sC.live,
          favourites: UC,
          packUse: TC
        }) : null;
      return (0, BC.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== sC && (0, BC.jsx)(kC.c, {
          meta: (0, LC.R)(sC.name)
        }), (0, BC.jsx)(cC.c, {
          onClick: uC,
          children: DC("shaderPackListing:backToPacks")
        }), null === sC && null === rC && (0, BC.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, BC.jsx)(vC.e, {})
        }), null !== rC && (0, BC.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, SC.w)(rC.error, DC, "shaderPackListing:loadPackFailed"), (0, BC.jsx)(cC.f, {
            onClick: jC,
            children: DC("general:tryAgain")
          })]
        }), null !== sC && null === rC && (0, BC.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, BC.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, BC.jsx)("h1", {
              className: "FullyFancyText",
              children: sC.name
            }), dC]
          }), sC.live && (0, BC.jsx)(FC, {
            item: sC.live
          }), sC.live && (0, BC.jsx)(pC, {
            item: sC.live,
            ownerPreview: sC.ownerPreview,
            bloxdhubSlug: sC.bloxdhubSlug,
            actions: dC
          }), sC.owner && (0, BC.jsx)(ZC, {
            details: sC,
            owner: sC.owner,
            onChanged: jC
          })]
        })]
      })
    }

    function NC(CC) {
      let {
        item: DC,
        favourites: lC,
        packUse: oC
      } = CC;
      const aC = lC.isFavourite(DC.packId);
      return (0, BC.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [RC.featureFlags.settings.canUseShaderPacks && (0, BC.jsx)(zC, {
          packUse: oC
        }), (0, BC.jsx)(cC.t, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            lC.toggle(DC.packId)
          },
          isLiked: !0 === aC,
          isLoading: null === aC
        })]
      })
    }

    function pC(CC) {
      let {
        item: DC,
        ownerPreview: lC,
        bloxdhubSlug: oC,
        actions: aC
      } = CC;
      const {
        t: KC
      } = (0, EC.E)(), LC = (0, rC.q)(), vC = null === oC ? null : (0, PC.f)(oC);
      return (0, BC.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [DC.description && (0, BC.jsx)("p", {
          className: "ShaderPackDescription",
          children: DC.description
        }), (0, BC.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== lC || null !== vC) && (0, BC.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== lC ? (0, BC.jsxs)(BC.Fragment, {
              children: [(0, BC.jsx)(QC.g, {
                playerSocialPreview: lC,
                showLocation: !1,
                linkToProfile: !0
              }), null !== vC && (0, BC.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: vC,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, BC.jsx)("img", {
                  src: xC,
                  alt: PC.b
                })
              })]
            }) : (0, BC.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: vC,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [PC.b, (0, BC.jsx)("img", {
                src: xC,
                alt: ""
              })]
            })
          }), SC.A.filter((CC => DC.features.includes(CC))).map((CC => (0, BC.jsx)(bC.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, SC.H)(CC),
            children: KC(SC.I[CC])
          }, CC)))]
        }), aC, (0, BC.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, BC.jsxs)("div", {
            children: [(0, BC.jsx)("dt", {
              children: KC("shaderPackListing:downloads")
            }), (0, BC.jsx)("dd", {
              children: (0, AC.I)(DC.downloads)
            })]
          }), (0, BC.jsx)(CD, {
            label: KC("shaderPackListing:updated"),
            time: DC.listedUpdatedAt,
            now: LC
          }), (0, BC.jsx)(CD, {
            label: KC("shaderPackListing:created"),
            time: DC.publishedAt,
            now: LC
          }), null !== DC.gpuCost && (0, BC.jsxs)("div", {
            children: [(0, BC.jsx)("dt", {
              children: KC("shaderPackListing:lag")
            }), (0, BC.jsx)("dd", {
              children: KC("shaderPackListing:lagPercent", {
                percent: String((0, SC.L)(DC.gpuCost))
              })
            })]
          }), (0, BC.jsxs)("div", {
            children: [(0, BC.jsx)("dt", {
              children: KC("shaderPackListing:size")
            }), (0, BC.jsx)("dd", {
              children: KC("shaderPackListing:sizeValue", {
                kilobytes: String((0, SC.K)(DC.sourceBytes))
              })
            })]
          }), (0, BC.jsxs)("div", {
            children: [(0, BC.jsx)("dt", {
              children: KC("shaderPackListing:files")
            }), (0, BC.jsx)("dd", {
              children: DC.fileCount
            })]
          })]
        })]
      })
    }

    function CD(CC) {
      let {
        label: DC,
        time: lC,
        now: oC
      } = CC;
      const {
        t: aC,
        selectedLanguage: PC
      } = (0, EC.E)(), AC = new Date(lC);
      let LC = AC.toLocaleDateString();
      if (oC - lC <= 30 * KC.k) {
        const CC = (0, EC.o)(PC.code, "shaderPackListing:timeAgo");
        LC = aC("shaderPackListing:timeAgo", {
          time: (0, KC._)(CC, lC, oC)
        })
      }
      return (0, BC.jsx)(hC.f, {
        tooltipInner: AC.toLocaleString(),
        children: (0, BC.jsxs)("div", {
          children: [(0, BC.jsx)("dt", {
            children: DC
          }), (0, BC.jsx)("dd", {
            children: LC
          })]
        })
      })
    }
  },
  6174: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => AC
    });
    var oC = lC(81);
    const aC = new WeakMap,
      PC = CC => {
        var DC;
        const lC = CC.closest("[data-pad-slider]");
        return lC && null !== (DC = aC.get(lC)) && void 0 !== DC ? DC : null
      },
      AC = (CC, DC) => {
        const lC = (0, oC.useRef)(DC);
        lC.current = DC, (0, oC.useEffect)((() => {
          if (CC.current) return ((CC, DC) => (aC.set(CC, DC), () => {
            aC.get(CC) === DC && aC.delete(CC)
          }))(CC.current, {
            adjust: CC => {
              lC.current.adjust(CC)
            },
            setFraction: CC => {
              lC.current.setFraction(CC)
            },
            endDrag: () => {
              lC.current.endDrag()
            }
          })
        }), [CC])
      }
  },
  7893: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      h: () => PC
    });
    var oC = lC(46);
    const aC = "shaderPack";
    async function PC() {
      var CC;
      let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);