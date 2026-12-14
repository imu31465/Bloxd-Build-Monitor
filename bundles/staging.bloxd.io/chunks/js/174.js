export const id = 174;
export const ids = [174];
export const modules = {
  9493: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY,
      g: () => AY,
      k: () => xY,
      o: () => GY
    });
    var lY = bY(64),
      HY = bY(9498),
      vY = bY(6488),
      qY = bY(1792),
      BY = bY(4846),
      VY = bY(1391),
      yY = bY.n(VY),
      pY = bY(1776),
      ZY = bY(2297),
      fY = bY(9484),
      CY = bY(9520),
      oY = bY(1418);

    function FY(YY) {
      let {
        label: QY,
        onClick: bY,
        checked: lY,
        circleInfoText: HY,
        className: BY,
        disabled: VY,
        note: pY
      } = YY;
      return (0, oY.jsxs)("div", {
        "aria-disabled": VY || void 0,
        "data-pad-focusable": !0,
        className: yY()("SettingBox CheckboxContainer", {
          [BY]: BY,
          SettingBoxDisabled: VY
        }),
        onClick: () => {
          VY || bY(!lY)
        },
        children: [(0, oY.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, oY.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, oY.jsx)(vY.c, {
              className: "SettingsCheckbox",
              checked: lY,
              disabled: VY,
              onChange: () => {}
            })
          }), (0, oY.jsxs)("div", {
            className: "CheckboxText",
            children: [QY, HY && (0, oY.jsx)("span", {
              onClick: YY => YY.stopPropagation(),
              children: (0, oY.jsx)(qY.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: HY
              })
            })]
          })]
        }), pY && (0, oY.jsx)("div", {
          className: "SettingNote",
          children: pY
        })]
      })
    }

    function xY(YY) {
      let {
        name: QY,
        onChange: bY,
        min: HY,
        max: vY,
        step: BY,
        initValue: VY,
        circleInfoText: pY,
        format: ZY,
        formatLabel: fY = ZY,
        className: CY,
        padStep: FY,
        disabled: xY = !1,
        selectableMax: KY,
        cappedNote: eY,
        cappedNoteOnPush: GY = !1,
        note: AY,
        onChangeComplete: LY,
        labelAction: mY
      } = YY;
      const [PY, rY] = (0, lY.useState)(VY), jY = (0, lY.useRef)(VY), [cY, hY] = (0, lY.useState)(!1);
      (0, lY.useEffect)((() => {
        VY !== jY.current && hY(!1), jY.current = VY, rY(VY)
      }), [VY]), (0, lY.useEffect)((() => {
        hY(!1)
      }), [KY]);
      const wY = void 0 !== KY && KY < vY,
        dY = wY ? {
          "--slider-selectable": (KY - HY) / (vY - HY)
        } : void 0,
        gY = wY && eY && (!GY || cY) ? eY : AY,
        zY = (0, oY.jsxs)("div", {
          className: "SliderText",
          children: [`${QY}: ${fY?fY(PY):PY}`, pY && (0, oY.jsx)(qY.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: pY
          })]
        });
      return (0, oY.jsxs)("div", {
        className: yY()("SettingBox SettingsSliderDiv", {
          [CY]: CY,
          SettingBoxDisabled: xY,
          SliderCapped: wY
        }),
        style: dY,
        children: [void 0 === mY && zY, void 0 !== mY && (0, oY.jsxs)("div", {
          className: "SliderHeader",
          children: [zY, mY]
        }), (0, oY.jsx)("div", {
          className: "SliderDiv",
          children: (0, oY.jsx)(DY, {
            value: PY,
            min: HY,
            max: vY,
            step: BY,
            onChange: YY => {
              if (wY && YY > KY && hY(!0), wY && YY >= KY && PY === KY) return;
              const QY = wY ? Math.min(YY, KY) : YY;
              wY && QY < KY && hY(!1), jY.current = QY, rY(QY), bY(QY)
            },
            onChangeComplete: LY && (() => {
              LY(jY.current)
            }),
            format: ZY,
            padStep: FY,
            disabled: xY
          })
        }), gY && (0, oY.jsx)("div", {
          className: "SettingNote",
          children: gY
        })]
      })
    }
    const KY = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function eY(YY) {
      var QY;
      return (null !== (QY = String(YY).split(".")[1]) && void 0 !== QY ? QY : "").length
    }

    function DY(YY) {
      let {
        value: QY,
        min: bY,
        max: vY,
        step: qY,
        onChange: BY,
        orientation: VY,
        reverse: yY,
        setIsChanging: pY,
        tooltip: ZY,
        labels: FY,
        handleLabel: xY,
        format: DY,
        onChangeStart: GY,
        onChangeComplete: AY,
        padStep: LY,
        disabled: mY = !1
      } = YY;
      const PY = (0, lY.useRef)(null),
        rY = (0, lY.useRef)(null);
      (0, lY.useLayoutEffect)((() => {
        var YY, QY, bY;
        const lY = null !== (YY = null === (QY = PY.current) || void 0 === QY ? void 0 : QY.querySelector(".rangeslider")) && void 0 !== YY ? YY : null;
        null === lY || void 0 === lY || lY.setAttribute("data-pad-slider", ""), null === lY || void 0 === lY || lY.setAttribute("data-pad-focusable", ""), null === lY || void 0 === lY || null === (bY = lY.querySelector(".rangeslider__handle")) || void 0 === bY || bY.setAttribute("data-pad-slider-handle", ""), rY.current = lY
      }), []), (0, lY.useLayoutEffect)((() => {
        var YY, QY;
        mY ? null === (YY = rY.current) || void 0 === YY || YY.setAttribute("aria-disabled", "true") : null === (QY = rY.current) || void 0 === QY || QY.removeAttribute("aria-disabled")
      }), [mY]);
      const jY = Math.max(eY(qY), eY(bY)),
        cY = YY => {
          if (YY >= vY) return vY;
          if (YY <= bY) return bY;
          const QY = Number((Math.round((YY - bY) / qY) * qY + bY).toFixed(jY));
          return Math.min(vY, Math.max(bY, QY))
        },
        hY = (0, lY.useRef)(AY);
      hY.current = AY, (0, lY.useEffect)((() => {
        const YY = PY.current;
        if (!YY) return;
        const QY = YY => {
          var QY;
          KY.has(YY.key) && (null === (QY = hY.current) || void 0 === QY || QY.call(hY))
        };
        return YY.addEventListener("keyup", QY), () => {
          YY.removeEventListener("keyup", QY)
        }
      }), []);
      const wY = (0, lY.useRef)(null),
        dY = (0, lY.useRef)((() => {}));
      dY.current = () => {
        null === pY || void 0 === pY || pY(!1), null === AY || void 0 === AY || AY()
      }, (0, lY.useLayoutEffect)((() => {
        const YY = wY.current,
          QY = PY.current;
        let bY = !1;
        const lY = () => {
            YY.state.active && YY.handleEnd()
          },
          HY = YY => {
            bY = Array.from(YY.touches).some((YY => YY.target instanceof Node && QY.contains(YY.target))), "touchcancel" !== YY.type || bY || lY()
          },
          vY = () => {
            bY || document.hasFocus() || lY()
          },
          qY = YY => {
            bY || YY.buttons !== 1 << [0, 2, 1][YY.button] || lY()
          };
        return QY.addEventListener("touchstart", HY, !0), QY.addEventListener("touchend", HY, !0), QY.addEventListener("touchcancel", HY, !0), window.addEventListener("blur", vY), document.addEventListener("mousedown", qY, !0), () => {
          QY.removeEventListener("touchstart", HY, !0), QY.removeEventListener("touchend", HY, !0), QY.removeEventListener("touchcancel", HY, !0), window.removeEventListener("blur", vY), document.removeEventListener("mousedown", qY, !0), document.removeEventListener("mousemove", YY.handleDrag), document.removeEventListener("mouseup", YY.handleEnd), YY.state.active && dY.current()
        }
      }), []);
      const gY = (0, lY.useRef)(!1);
      return (0, fY.g)(rY, {
        adjust: YY => {
          if (mY) return;
          const lY = null !== LY && void 0 !== LY ? LY : Math.max(qY, Math.round((vY - bY) / 20 / qY) * qY),
            HY = cY(QY + YY * lY * (yY ? -1 : 1));
          HY !== QY && (null === GY || void 0 === GY || GY(), BY(HY), null === AY || void 0 === AY || AY())
        },
        setFraction: YY => {
          if (mY) return;
          const lY = cY(bY + (yY ? 1 - YY : YY) * (vY - bY));
          lY !== QY && (gY.current || (gY.current = !0, null === GY || void 0 === GY || GY()), BY(lY))
        },
        endDrag: () => {
          gY.current && (gY.current = !1, null === AY || void 0 === AY || AY())
        }
      }), (0, oY.jsx)("div", {
        ref: PY,
        style: {
          display: "contents"
        },
        ...CY.c,
        children: (0, oY.jsx)(HY.c, {
          ref: wY,
          value: QY,
          min: bY,
          max: vY,
          step: qY,
          onChange: (YY, QY) => {
            if ("keydown" !== QY.type) {
              if ("mousemove" === QY.type && 0 === QY.buttons) return void wY.current.handleEnd();
              if (wY.current.state.limit <= 0) return
            }
            BY(cY(YY))
          },
          orientation: VY,
          reverse: yY,
          tooltip: ZY,
          labels: FY,
          handleLabel: xY,
          format: DY,
          onChangeStart: () => {
            null === GY || void 0 === GY || GY(), null === pY || void 0 === pY || pY(!0)
          },
          onChangeComplete: () => {
            dY.current()
          }
        })
      })
    }
    async function GY() {
      const YY = pY.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await YY.getResult() && (0, ZY.reloadBloxd)()
    }

    function AY(YY) {
      let {
        label: QY,
        options: bY,
        value: lY,
        onChange: HY,
        circleInfoText: vY
      } = YY;
      return (0, oY.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, oY.jsxs)("div", {
          className: "SliderText",
          children: [QY, vY && (0, oY.jsx)(qY.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vY
          })]
        }), (0, oY.jsx)(BY.e, {
          ariaLabel: QY,
          options: bY,
          value: lY,
          onChange: HY
        })]
      })
    }
  },
  9473: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => kY
    });
    var lY = bY(64),
      HY = bY(1976),
      vY = bY(9387),
      qY = bY(425),
      BY = bY(446),
      VY = bY(1993),
      yY = bY(1914),
      pY = bY(1968),
      ZY = bY(1900),
      fY = bY(1792),
      CY = bY(2057),
      oY = bY(4734),
      FY = bY(5314),
      xY = bY(6722),
      KY = bY(1440),
      eY = bY(1956),
      DY = bY(105),
      GY = bY(1517);
    const AY = bY.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var LY = bY(1391),
      mY = bY.n(LY),
      PY = bY(1813),
      rY = bY(1776),
      jY = bY(9379),
      cY = bY(1418);
    const hY = (0, lY.lazy)((() => Promise.all([bY.e(145), bY.e(104), bY.e(176), bY.e(175), bY.e(152), bY.e(711)]).then((() => bY(9419))).then((YY => ({
      default: YY.ShaderPackPublishForm
    })))));

    function wY(YY) {
      let {
        details: QY,
        owner: bY,
        onChanged: HY
      } = YY;
      const {
        t: qY
      } = (0, GY.B)(), BY = (0, pY.useNavigatePreserveSearch)(), {
        userContext: VY
      } = (0, KY.c)(), [fY, CY] = (0, lY.useState)(!1), [oY, FY] = (0, lY.useState)(null), [xY, DY] = (0, lY.useState)(!1), {
        packId: AY,
        name: LY,
        description: wY,
        live: dY
      } = QY;
      async function gY(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HY;
        CY(!0), FY(null);
        try {
          await YY(), QY()
        } catch (bY) {
          console.error("Failed to change a shader pack", bY), FY((0, jY.v)(bY, qY, "shaderPackListing:ownerActionFailed"))
        } finally {
          CY(!1)
        }
      }
      const zY = (0, jY.r)(VY);
      return (0, cY.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, cY.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: qY("general:manage")
        }), (0, jY.P)(bY, !(null === dY || void 0 === dY || !dY.renderId), Date.now(), qY).map((YY => (0, cY.jsxs)("div", {
          className: mY()("ShaderPackOwnerNotice", {
            Warning: "warning" === YY.tone
          }),
          children: [(0, cY.jsx)(PY.e, {
            name: "warning" === YY.tone ? "triangle-exclamation" : "circle-info"
          }), (0, cY.jsxs)("div", {
            children: [YY.text, YY.detail && (0, cY.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: YY.detail
            })]
          })]
        }, YY.text))), QY.ban && (0, cY.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, cY.jsx)(PY.e, {
            name: "ban"
          }), (0, cY.jsxs)("div", {
            children: ["Banned by ", QY.ban.byName, " on ", new Date(QY.ban.at).toLocaleString()]
          })]
        }), oY && (0, cY.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: oY
        }), (0, cY.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, cY.jsxs)(ZY.Y, {
            disabled: fY,
            onClick: () => {
              !async function() {
                const YY = await rY.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: LY,
                  maxLength: vY.F,
                  submitText: "general:save",
                  validate: YY => YY.trim().length < vY.H ? qY("shaderPackListing:nameTooShort", {
                    min: String(vY.H)
                  }) : null
                }).getResult();
                "notificationTornDown" !== YY && "submit" === (null === YY || void 0 === YY ? void 0 : YY.type) && YY.value.trim() !== LY && await gY((() => eY.c.updateShaderPack(VY, {
                  packId: AY,
                  name: YY.value.trim()
                })))
              }()
            },
            children: [(0, cY.jsx)(PY.e, {
              name: "pen"
            }), " ", qY("shaderPackListing:rename")]
          }), (0, cY.jsxs)(ZY.Y, {
            disabled: fY,
            onClick: () => {
              !async function() {
                const YY = await rY.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: wY,
                  maxLength: vY.s,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== YY && "submit" === (null === YY || void 0 === YY ? void 0 : YY.type) && YY.value.trim() !== wY && await gY((() => eY.c.updateShaderPack(VY, {
                  packId: AY,
                  description: YY.value.trim()
                })))
              }()
            },
            children: [(0, cY.jsx)(PY.e, {
              name: "file-lines"
            }), " ", qY("shaderPackListing:editDescription")]
          }), (0, cY.jsxs)(ZY.Y, {
            disabled: fY || bY.isBanned && !bY.listed,
            onClick: () => {
              gY((() => eY.c.updateShaderPack(VY, {
                packId: AY,
                listed: !bY.listed
              })))
            },
            children: [(0, cY.jsx)(PY.e, {
              name: bY.listed ? "eye-slash" : "eye"
            }), " ", qY(bY.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !bY.isBanned && (0, cY.jsxs)(ZY.e, {
            disabled: fY,
            onClick: () => {
              DY(!xY)
            },
            children: [(0, cY.jsx)(PY.e, {
              name: "upload"
            }), " ", qY("shaderPackListing:uploadVersion")]
          }), (0, cY.jsxs)(ZY.U, {
            disabled: fY || bY.isBanned,
            onClick: () => {
              !async function() {
                !0 === await rY.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await gY((() => eY.c.deleteShaderPack(VY, AY)), (() => {
                  BY(`${jY.O}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, cY.jsx)(PY.e, {
              name: "trash-can"
            }), " ", qY("general:delete")]
          }), zY && (0, cY.jsxs)(ZY.U, {
            disabled: fY,
            onClick: () => {
              gY((() => eY.c.setShaderPackBanned(VY, AY, !bY.isBanned)))
            },
            children: [(0, cY.jsx)(PY.e, {
              name: bY.isBanned ? "circle-check" : "ban"
            }), " ", bY.isBanned ? "Unban" : "Ban"]
          })]
        }), xY && (0, cY.jsx)(lY.Suspense, {
          fallback: (0, cY.jsx)(yY.d, {}),
          children: (0, cY.jsx)(hY, {
            existing: {
              packId: AY,
              name: LY,
              description: wY
            },
            onPublished: () => {
              DY(!1), HY()
            }
          })
        })]
      })
    }
    var dY = bY(84),
      gY = bY(2494),
      zY = bY(1598),
      iY = bY(9484),
      uY = bY(1521),
      OY = bY(9397),
      WY = bY(9389),
      tY = bY(9412),
      EY = bY(1587);

    function UY(YY) {
      let {
        item: QY
      } = YY;
      const {
        t: bY
      } = (0, GY.B)(), [HY] = (0, OY.l)(), [qY, BY] = (0, lY.useState)(HY), [VY, yY] = (0, lY.useState)(!1), [pY, ZY] = (0, lY.useState)(!1), {
        s3Url: fY
      } = uY.clientSideServerUrls, {
        width: CY,
        height: oY
      } = vY.w.large, FY = (0, vY.A)(fY, QY, qY, "large"), {
        renderVersion: xY
      } = QY;
      return (0, cY.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, cY.jsx)(tY.c, {
          selected: qY,
          onSelect: YY => {
            BY(YY), yY(!1)
          },
          imageUrl: YY => (0, vY.A)(fY, QY, YY, "thumb")
        }), (0, cY.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!VY && (0, cY.jsxs)(EY.c, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === xY ? void 0 : bY("shaderPackListing:fullSize"),
            disabled: null === xY,
            onClick: () => {
              ZY(!0)
            },
            children: [(0, cY.jsx)("img", {
              src: FY,
              width: CY,
              height: oY,
              alt: bY(jY.Z[qY]),
              draggable: !1
            }), (0, cY.jsx)(WY.e, {
              item: QY
            })]
          }), !VY && null !== xY && (0, cY.jsxs)(nY, {
            side: "Right",
            onClick: () => {
              yY(!0)
            },
            children: [(0, cY.jsx)(PY.e, {
              name: "arrows-left-right"
            }), " ", bY("shaderPackListing:compare")]
          }), VY && null !== xY && (0, cY.jsx)(sY, {
            item: QY,
            packUrl: FY,
            baselineUrl: (0, vY.q)(fY, xY, qY, "large")
          }), VY && (0, cY.jsx)(nY, {
            side: "Left",
            onClick: () => {
              yY(!1)
            },
            children: bY("shaderPackListing:withPack")
          }), VY && (0, cY.jsx)(nY, {
            side: "Right",
            onClick: () => {
              yY(!1)
            },
            children: bY("shaderPackListing:withoutPack")
          })]
        }), pY && (0, cY.jsx)(NY, {
          fullUrl: (0, vY.A)(fY, QY, qY, "full"),
          largeUrl: FY,
          alt: bY(jY.Z[qY]),
          onClose: () => {
            ZY(!1)
          }
        })]
      })
    }

    function NY(YY) {
      let {
        fullUrl: QY,
        largeUrl: bY,
        alt: HY,
        onClose: vY
      } = YY;
      const qY = (0, lY.useRef)(null);
      return (0, zY.s)("popup", qY, vY), (0, lY.useEffect)((() => {
        function YY(YY) {
          "Escape" === YY.key && (YY.stopPropagation(), vY())
        }
        return window.addEventListener("keydown", YY, !0), () => {
          window.removeEventListener("keydown", YY, !0)
        }
      }), [vY]), (0, dY.createPortal)((0, cY.jsxs)("div", {
        ref: qY,
        className: "ShaderPackFullSize",
        onClick: vY,
        children: [(0, cY.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: QY,
          alt: HY,
          draggable: !1,
          style: {
            backgroundImage: `url(${bY})`
          }
        }), (0, cY.jsx)(ZY.j, {
          className: "ShaderPackFullSizeClose",
          onClick: vY
        })]
      }), document.body)
    }
    const IY = 5;

    function sY(YY) {
      let {
        item: QY,
        packUrl: bY,
        baselineUrl: HY
      } = YY;
      const {
        t: qY
      } = (0, GY.B)(), [BY, VY] = (0, lY.useState)(50), yY = (0, lY.useRef)(!1), pY = (0, lY.useRef)(null), {
        width: ZY,
        height: fY
      } = vY.w.large;

      function CY(YY) {
        VY((QY => (0, gY.g)(QY + YY, 0, 100)))
      }

      function oY(YY) {
        const QY = YY.currentTarget.getBoundingClientRect();
        VY((0, gY.g)((YY.clientX - QY.left) / QY.width * 100, 0, 100))
      }
      return (0, iY.g)(pY, {
        adjust: YY => {
          CY(YY * IY)
        },
        setFraction: YY => {
          VY(100 * YY)
        },
        endDrag: () => {}
      }), (0, cY.jsxs)(EY.c, {
        level: 3,
        surface: "raised",
        ref: pY,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": qY("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(BY),
        style: {
          "--split": `${BY}%`
        },
        onKeyDown: function(YY) {
          const QY = "ArrowLeft" === YY.key ? -IY : "ArrowRight" === YY.key ? IY : 0;
          0 !== QY && (YY.preventDefault(), CY(QY))
        },
        onPointerDown: YY => {
          yY.current = !0, YY.currentTarget.setPointerCapture(YY.pointerId), oY(YY)
        },
        onPointerMove: YY => {
          yY.current && oY(YY)
        },
        onPointerUp: () => {
          yY.current = !1
        },
        onPointerCancel: () => {
          yY.current = !1
        },
        children: [(0, cY.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: HY,
          width: ZY,
          height: fY,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${bY})`
          }
        }), (0, cY.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, cY.jsx)("img", {
          className: "ShaderPackComparePack",
          src: bY,
          width: ZY,
          height: fY,
          alt: "",
          draggable: !1
        }), (0, cY.jsx)(WY.e, {
          item: QY,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function nY(YY) {
      let {
        side: QY,
        onClick: bY,
        children: lY
      } = YY;
      return (0, cY.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${QY}`,
        onClick: bY,
        children: (0, cY.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: lY
        })
      })
    }
    var MY = bY(9493),
      aY = bY(1033),
      XY = bY(1115),
      TY = bY(5536);
    const RY = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function SY(YY) {
      const {
        userContext: QY
      } = (0, KY.c)(), [HY, vY] = (0, lY.useState)(null), [qY, BY] = (0, lY.useState)(!1), [VY, yY] = (0, lY.useState)(!1), [pY, ZY] = (0, lY.useState)(null), fY = null === YY || void 0 === YY ? void 0 : YY.packId, CY = null === YY || void 0 === YY ? void 0 : YY.sourceHash;
      return (0, lY.useEffect)((() => {
        if (BY(!1), ZY(null), void 0 === fY) return;
        let YY = !1;
        return Promise.all([(0, DY.hasUsableWebGpuAdapter)(), (0, TY.g)()]).then((QY => {
          let [bY, lY] = QY;
          var HY;
          YY || (vY(bY), BY((null === lY || void 0 === lY || null === (HY = lY.listing) || void 0 === HY ? void 0 : HY.packId) === fY && lY.listing.sourceHash === CY))
        })).catch((QY => {
          console.error("Failed to check whether this shader pack can be used", QY), YY || vY(!1)
        })), () => {
          YY = !0
        }
      }), [fY, CY]), {
        webGpuUsable: HY,
        inUse: qY,
        busy: VY,
        errorKey: pY,
        use: () => {
          null !== YY && async function(YY) {
            yY(!0), ZY(null);
            try {
              const {
                installListedShaderPack: lY
              } = await Promise.all([bY.e(104), bY.e(176), bY.e(175), bY.e(182)]).then((() => bY(43085))), HY = await lY({
                packId: YY.packId,
                sourceHash: YY.sourceHash,
                name: YY.name,
                ownerName: YY.ownerName,
                description: YY.description
              });
              if ("failed" === HY.kind) return void ZY(RY[HY.reason]);
              BY(!0), eY.c.recordShaderPackDownload(QY, YY.packId).catch((YY => {
                console.error("Failed to count a shader pack's download", YY)
              })), (0, MY.o)()
            } catch (lY) {
              console.error("Failed to use the shader pack", lY), ZY("shaderPack:unexpectedError")
            } finally {
              yY(!1)
            }
          }(YY)
        }
      }
    }

    function JY(YY) {
      let {
        packUse: QY
      } = YY;
      const {
        t: bY
      } = (0, GY.B)(), {
        webGpuUsable: lY,
        inUse: HY,
        busy: vY,
        errorKey: qY,
        use: BY
      } = QY, VY = (0, XY.e)(), yY = HY && !VY;
      return (0, cY.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, cY.jsxs)(ZY.n, {
          disabled: !0 !== lY || HY || VY,
          loading: vY,
          onClick: BY,
          children: [(0, cY.jsx)(PY.e, {
            name: yY ? "check" : "download"
          }), " ", bY(yY ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), VY && (0, cY.jsx)("div", {
          className: "ShaderPackUseNote",
          children: bY("shaderPack:pausedOnIos")
        }), !VY && !1 === lY && (0, cY.jsx)("div", {
          className: "ShaderPackUseNote",
          children: bY((0, aY.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), qY && (0, cY.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: bY(qY)
        })]
      })
    }

    function kY() {
      var YY;
      const {
        t: QY
      } = (0, GY.B)(), bY = (0, pY.useNavigatePreserveSearch)(), {
        packId: vY
      } = (0, HY.B)(), {
        userContext: qY,
        isUserContextUpdating: BY
      } = (0, KY.c)(), [fY, oY] = (0, lY.useState)(null), [FY, DY] = (0, lY.useState)(null), [AY, LY] = (0, lY.useState)(0), mY = (0, lY.useRef)(0);

      function PY() {
        var YY;
        null !== (YY = (0, pY.getPreviousLocation)()) && void 0 !== YY && YY.startsWith(jY.O) ? bY(-1) : bY(jY.O)
      }(0, xY.b)(PY), (0, OY.d)(), (0, lY.useEffect)((() => {
        if (BY || void 0 === vY) return;
        const YY = ++mY.current;
        DY(null), eY.c.getShaderPack(qY, vY).then((QY => {
          mY.current === YY && oY(QY)
        })).catch((QY => {
          mY.current === YY && (console.error("Failed to get the shader pack", QY), oY(null), DY({
            error: QY
          }))
        }))
      }), [vY, qY, BY, AY]);
      const rY = () => {
          LY((YY => YY + 1))
        },
        hY = (null === fY || void 0 === fY ? void 0 : fY.packId) === vY ? fY : null,
        dY = (0, OY.p)(),
        gY = SY(null !== (YY = null === hY || void 0 === hY ? void 0 : hY.live) && void 0 !== YY ? YY : null),
        zY = null !== hY && void 0 !== hY && hY.live ? (0, cY.jsx)(YQ, {
          item: hY.live,
          favourites: dY,
          packUse: gY
        }) : null;
      return (0, cY.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== hY && (0, cY.jsx)(CY.e, {
          meta: (0, VY.R)(hY.name)
        }), (0, cY.jsx)(ZY.c, {
          onClick: PY,
          children: QY("shaderPackListing:backToPacks")
        }), null === hY && null === FY && (0, cY.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, cY.jsx)(yY.d, {})
        }), null !== FY && (0, cY.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, jY.v)(FY.error, QY, "shaderPackListing:loadPackFailed"), (0, cY.jsx)(ZY.e, {
            onClick: rY,
            children: QY("general:tryAgain")
          })]
        }), null !== hY && null === FY && (0, cY.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, cY.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, cY.jsx)("h1", {
              className: "FullyFancyText",
              children: hY.name
            }), zY]
          }), hY.live && (0, cY.jsx)(UY, {
            item: hY.live
          }), hY.live && (0, cY.jsx)(QQ, {
            item: hY.live,
            ownerPreview: hY.ownerPreview,
            bloxdhubSlug: hY.bloxdhubSlug,
            actions: zY
          }), hY.owner && (0, cY.jsx)(wY, {
            details: hY,
            owner: hY.owner,
            onChanged: rY
          })]
        })]
      })
    }

    function YQ(YY) {
      let {
        item: QY,
        favourites: bY,
        packUse: lY
      } = YY;
      const HY = bY.isFavourite(QY.packId);
      return (0, cY.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [DY.featureFlags.settings.canUseShaderPacks && (0, cY.jsx)(JY, {
          packUse: lY
        }), (0, cY.jsx)(ZY.B, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            bY.toggle(QY.packId)
          },
          isLiked: !0 === HY,
          isLoading: null === HY
        })]
      })
    }

    function QQ(YY) {
      let {
        item: QY,
        ownerPreview: bY,
        bloxdhubSlug: lY,
        actions: HY
      } = YY;
      const {
        t: BY
      } = (0, GY.B)(), VY = (0, FY.q)(), yY = null === lY ? null : (0, vY.d)(lY);
      return (0, cY.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [QY.description && (0, cY.jsx)("p", {
          className: "ShaderPackDescription",
          children: QY.description
        }), (0, cY.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== bY || null !== yY) && (0, cY.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== bY ? (0, cY.jsxs)(cY.Fragment, {
              children: [(0, cY.jsx)(oY.f, {
                playerSocialPreview: bY,
                showLocation: !1,
                linkToProfile: !0
              }), null !== yY && (0, cY.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: yY,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, cY.jsx)("img", {
                  src: AY,
                  alt: vY.b
                })
              })]
            }) : (0, cY.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: yY,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [vY.b, (0, cY.jsx)("img", {
                src: AY,
                alt: ""
              })]
            })
          }), jY.z.filter((YY => QY.features.includes(YY))).map((YY => (0, cY.jsx)(pY.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, jY.I)(YY),
            children: BY(jY.J[YY])
          }, YY)))]
        }), HY, (0, cY.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, cY.jsxs)("div", {
            children: [(0, cY.jsx)("dt", {
              children: BY("shaderPackListing:downloads")
            }), (0, cY.jsx)("dd", {
              children: (0, qY.J)(QY.downloads)
            })]
          }), (0, cY.jsx)(bQ, {
            label: BY("shaderPackListing:updated"),
            time: QY.listedUpdatedAt,
            now: VY
          }), (0, cY.jsx)(bQ, {
            label: BY("shaderPackListing:created"),
            time: QY.publishedAt,
            now: VY
          }), null !== QY.gpuCost && (0, cY.jsxs)("div", {
            children: [(0, cY.jsx)("dt", {
              children: BY("shaderPackListing:lag")
            }), (0, cY.jsx)("dd", {
              children: BY("shaderPackListing:lagPercent", {
                percent: String((0, jY.N)(QY.gpuCost))
              })
            })]
          }), (0, cY.jsxs)("div", {
            children: [(0, cY.jsx)("dt", {
              children: BY("shaderPackListing:size")
            }), (0, cY.jsx)("dd", {
              children: BY("shaderPackListing:sizeValue", {
                kilobytes: String((0, jY.M)(QY.sourceBytes))
              })
            })]
          }), (0, cY.jsxs)("div", {
            children: [(0, cY.jsx)("dt", {
              children: BY("shaderPackListing:files")
            }), (0, cY.jsx)("dd", {
              children: QY.fileCount
            })]
          })]
        })]
      })
    }

    function bQ(YY) {
      let {
        label: QY,
        time: bY,
        now: lY
      } = YY;
      const {
        t: HY,
        selectedLanguage: vY
      } = (0, GY.B)(), qY = new Date(bY);
      let VY = qY.toLocaleDateString();
      if (lY - bY <= 30 * BY.i) {
        const YY = (0, GY.p)(vY.code, "shaderPackListing:timeAgo");
        VY = HY("shaderPackListing:timeAgo", {
          time: (0, BY.bb)(YY, bY, lY)
        })
      }
      return (0, cY.jsx)(fY.g, {
        tooltipInner: qY.toLocaleString(),
        children: (0, cY.jsxs)("div", {
          children: [(0, cY.jsx)("dt", {
            children: QY
          }), (0, cY.jsx)("dd", {
            children: VY
          })]
        })
      })
    }
  },
  9389: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1517),
      qY = bY(1418);

    function BY(YY) {
      let {
        item: QY,
        className: bY
      } = YY;
      const {
        t: lY
      } = (0, vY.B)();
      return null === QY.renderId || QY.previewsOutdated ? (0, qY.jsx)("div", {
        className: HY()("ShaderPackPreviewsNotice", bY),
        children: (0, qY.jsx)("span", {
          children: lY(null === QY.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9412: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(9387),
      qY = bY(1517),
      BY = bY(9379),
      VY = bY(1418);

    function yY(YY) {
      let {
        selected: QY,
        onSelect: bY,
        imageUrl: lY
      } = YY;
      const {
        t: yY
      } = (0, qY.B)();
      return (0, VY.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: vY.I.map((YY => {
          const vY = lY(YY);
          return (0, VY.jsxs)("button", {
            type: "button",
            "aria-pressed": YY === QY,
            className: HY()("ShaderPackViewOption", {
              Selected: YY === QY
            }),
            onClick: () => {
              bY(YY)
            },
            children: [null !== vY && (0, VY.jsx)("img", {
              src: vY,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, VY.jsx)("span", {
              className: "SmallTextBold",
              children: yY(BY.Z[YY])
            })]
          }, YY)
        }))
      })
    }
  },
  9520: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      g: () => ZY
    });
    var lY = bY(64);
    const HY = "data-tab-swipe-ignore",
      vY = {
        [HY]: ""
      },
      qY = 60,
      BY = 2.5,
      VY = 700,
      yY = 24,
      pY = `input, textarea, select, [contenteditable], [${HY}]`;

    function ZY(YY, QY, bY) {
      const HY = (0, lY.useRef)(bY);
      HY.current = bY, (0, lY.useEffect)((() => {
        const bY = YY.current;
        if (!QY || null === bY) return;
        let lY = null;
        const vY = YY => {
            lY = null;
            const QY = YY.touches[0];
            1 !== YY.touches.length || !(YY.target instanceof Element) || QY.clientX < yY || QY.clientX > window.innerWidth - yY || null !== YY.target.closest(pY) || (lY = {
              x: QY.clientX,
              y: QY.clientY,
              time: YY.timeStamp,
              target: YY.target
            })
          },
          ZY = YY => {
            const QY = lY;
            if (lY = null, null === QY || YY.touches.length > 0 || YY.timeStamp - QY.time > VY) return;
            const vY = YY.changedTouches[0],
              yY = vY.clientX - QY.x,
              pY = vY.clientY - QY.y;
            Math.abs(yY) >= qY && Math.abs(yY) >= BY * Math.abs(pY) && ! function(YY, QY) {
              for (let bY = YY; null !== bY && bY !== QY; bY = bY.parentElement)
                if (bY.scrollWidth > bY.clientWidth + 1) {
                  const YY = getComputedStyle(bY).overflowX;
                  if ("auto" === YY || "scroll" === YY) return !0
                } return !1
            }(QY.target, bY) && HY.current(yY < 0 ? 1 : -1)
          },
          fY = () => {
            lY = null
          };
        return bY.addEventListener("touchstart", vY, {
          passive: !0
        }), bY.addEventListener("touchend", ZY, {
          passive: !0
        }), bY.addEventListener("touchcancel", fY, {
          passive: !0
        }), () => {
          bY.removeEventListener("touchstart", vY), bY.removeEventListener("touchend", ZY), bY.removeEventListener("touchcancel", fY)
        }
      }), [YY, QY])
    }
  },
  9484: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      g: () => qY
    });
    var lY = bY(64);
    const HY = new WeakMap,
      vY = YY => {
        var QY;
        const bY = YY.closest("[data-pad-slider]");
        return bY && null !== (QY = HY.get(bY)) && void 0 !== QY ? QY : null
      },
      qY = (YY, QY) => {
        const bY = (0, lY.useRef)(QY);
        bY.current = QY, (0, lY.useEffect)((() => {
          if (YY.current) return ((YY, QY) => (HY.set(YY, QY), () => {
            HY.get(YY) === QY && HY.delete(YY)
          }))(YY.current, {
            adjust: YY => {
              bY.current.adjust(YY)
            },
            setFraction: YY => {
              bY.current.setFraction(YY)
            },
            endDrag: () => {
              bY.current.endDrag()
            }
          })
        }), [YY])
      }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);