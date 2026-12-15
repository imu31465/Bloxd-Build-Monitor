export const id = 180;
export const ids = [180];
export const modules = {
  9546: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      e: () => fD,
      f: () => rD,
      g: () => SD
    });
    var kD = FD(66),
      sD = FD(9549),
      UD = FD(6565),
      xD = FD(1761),
      dD = FD(4850),
      uD = FD(1319),
      pD = FD.n(uD),
      zD = FD(1748),
      jD = FD(2481),
      tD = FD(9542),
      eD = FD(9577),
      yD = FD(1349);

    function hD(DD) {
      let {
        label: JD,
        onClick: FD,
        checked: kD,
        circleInfoText: sD,
        className: dD,
        disabled: uD,
        note: zD
      } = DD;
      return (0, yD.jsxs)("div", {
        "aria-disabled": uD || void 0,
        "data-pad-focusable": !0,
        className: pD()("SettingBox CheckboxContainer", {
          [dD]: dD,
          SettingBoxDisabled: uD
        }),
        onClick: () => {
          uD || FD(!kD)
        },
        children: [(0, yD.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, yD.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, yD.jsx)(UD.d, {
              className: "SettingsCheckbox",
              checked: kD,
              disabled: uD,
              onChange: () => {}
            })
          }), (0, yD.jsxs)("div", {
            className: "CheckboxText",
            children: [JD, sD && (0, yD.jsx)("span", {
              onClick: DD => DD.stopPropagation(),
              children: (0, yD.jsx)(xD.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sD
              })
            })]
          })]
        }), zD && (0, yD.jsx)("div", {
          className: "SettingNote",
          children: zD
        })]
      })
    }

    function rD(DD) {
      let {
        name: JD,
        onChange: FD,
        min: sD,
        max: UD,
        step: dD,
        initValue: uD,
        circleInfoText: zD,
        format: jD,
        formatLabel: tD = jD,
        className: eD,
        padStep: hD,
        disabled: rD = !1,
        selectableMax: GD,
        cappedNote: BD,
        cappedNoteOnPush: SD = !1,
        note: fD,
        onChangeComplete: nD,
        labelAction: qD
      } = DD;
      const [ID, cD] = (0, kD.useState)(uD), CD = (0, kD.useRef)(uD), [ZD, VD] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => {
        uD !== CD.current && VD(!1), CD.current = uD, cD(uD)
      }), [uD]), (0, kD.useEffect)((() => {
        VD(!1)
      }), [GD]);
      const bD = void 0 !== GD && GD < UD,
        TD = bD ? {
          "--slider-selectable": (GD - sD) / (UD - sD)
        } : void 0,
        iD = bD && BD && (!SD || ZD) ? BD : fD,
        mD = (0, yD.jsxs)("div", {
          className: "SliderText",
          children: [`${JD}: ${tD?tD(ID):ID}`, zD && (0, yD.jsx)(xD.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: zD
          })]
        });
      return (0, yD.jsxs)("div", {
        className: pD()("SettingBox SettingsSliderDiv", {
          [eD]: eD,
          SettingBoxDisabled: rD,
          SliderCapped: bD
        }),
        style: TD,
        children: [void 0 === qD && mD, void 0 !== qD && (0, yD.jsxs)("div", {
          className: "SliderHeader",
          children: [mD, qD]
        }), (0, yD.jsx)("div", {
          className: "SliderDiv",
          children: (0, yD.jsx)(LD, {
            value: ID,
            min: sD,
            max: UD,
            step: dD,
            onChange: DD => {
              if (bD && DD > GD && VD(!0), bD && DD >= GD && ID === GD) return;
              const JD = bD ? Math.min(DD, GD) : DD;
              bD && JD < GD && VD(!1), CD.current = JD, cD(JD), FD(JD)
            },
            onChangeComplete: nD && (() => {
              nD(CD.current)
            }),
            format: jD,
            padStep: hD,
            disabled: rD
          })
        }), iD && (0, yD.jsx)("div", {
          className: "SettingNote",
          children: iD
        })]
      })
    }
    const GD = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function BD(DD) {
      var JD;
      return (null !== (JD = String(DD).split(".")[1]) && void 0 !== JD ? JD : "").length
    }

    function LD(DD) {
      let {
        value: JD,
        min: FD,
        max: UD,
        step: xD,
        onChange: dD,
        orientation: uD,
        reverse: pD,
        setIsChanging: zD,
        tooltip: jD,
        labels: hD,
        handleLabel: rD,
        format: LD,
        onChangeStart: SD,
        onChangeComplete: fD,
        padStep: nD,
        disabled: qD = !1
      } = DD;
      const ID = (0, kD.useRef)(null),
        cD = (0, kD.useRef)(null);
      (0, kD.useLayoutEffect)((() => {
        var DD, JD, FD;
        const kD = null !== (DD = null === (JD = ID.current) || void 0 === JD ? void 0 : JD.querySelector(".rangeslider")) && void 0 !== DD ? DD : null;
        null === kD || void 0 === kD || kD.setAttribute("data-pad-slider", ""), null === kD || void 0 === kD || kD.setAttribute("data-pad-focusable", ""), null === kD || void 0 === kD || null === (FD = kD.querySelector(".rangeslider__handle")) || void 0 === FD || FD.setAttribute("data-pad-slider-handle", ""), cD.current = kD
      }), []), (0, kD.useLayoutEffect)((() => {
        var DD, JD;
        qD ? null === (DD = cD.current) || void 0 === DD || DD.setAttribute("aria-disabled", "true") : null === (JD = cD.current) || void 0 === JD || JD.removeAttribute("aria-disabled")
      }), [qD]);
      const CD = Math.max(BD(xD), BD(FD)),
        ZD = DD => {
          if (DD >= UD) return UD;
          if (DD <= FD) return FD;
          const JD = Number((Math.round((DD - FD) / xD) * xD + FD).toFixed(CD));
          return Math.min(UD, Math.max(FD, JD))
        },
        VD = (0, kD.useRef)(fD);
      VD.current = fD, (0, kD.useEffect)((() => {
        const DD = ID.current;
        if (!DD) return;
        const JD = DD => {
          var JD;
          GD.has(DD.key) && (null === (JD = VD.current) || void 0 === JD || JD.call(VD))
        };
        return DD.addEventListener("keyup", JD), () => {
          DD.removeEventListener("keyup", JD)
        }
      }), []);
      const bD = (0, kD.useRef)(null),
        TD = (0, kD.useRef)((() => {}));
      TD.current = () => {
        null === zD || void 0 === zD || zD(!1), null === fD || void 0 === fD || fD()
      }, (0, kD.useLayoutEffect)((() => {
        const DD = bD.current,
          JD = ID.current;
        let FD = !1;
        const kD = () => {
            DD.state.active && DD.handleEnd()
          },
          sD = DD => {
            FD = Array.from(DD.touches).some((DD => DD.target instanceof Node && JD.contains(DD.target))), "touchcancel" !== DD.type || FD || kD()
          },
          UD = () => {
            FD || document.hasFocus() || kD()
          },
          xD = DD => {
            FD || DD.buttons !== 1 << [0, 2, 1][DD.button] || kD()
          };
        return JD.addEventListener("touchstart", sD, !0), JD.addEventListener("touchend", sD, !0), JD.addEventListener("touchcancel", sD, !0), window.addEventListener("blur", UD), document.addEventListener("mousedown", xD, !0), () => {
          JD.removeEventListener("touchstart", sD, !0), JD.removeEventListener("touchend", sD, !0), JD.removeEventListener("touchcancel", sD, !0), window.removeEventListener("blur", UD), document.removeEventListener("mousedown", xD, !0), document.removeEventListener("mousemove", DD.handleDrag), document.removeEventListener("mouseup", DD.handleEnd), DD.state.active && TD.current()
        }
      }), []);
      const iD = (0, kD.useRef)(!1);
      return (0, tD.h)(cD, {
        adjust: DD => {
          if (qD) return;
          const kD = null !== nD && void 0 !== nD ? nD : Math.max(xD, Math.round((UD - FD) / 20 / xD) * xD),
            sD = ZD(JD + DD * kD * (pD ? -1 : 1));
          sD !== JD && (null === SD || void 0 === SD || SD(), dD(sD), null === fD || void 0 === fD || fD())
        },
        setFraction: DD => {
          if (qD) return;
          const kD = ZD(FD + (pD ? 1 - DD : DD) * (UD - FD));
          kD !== JD && (iD.current || (iD.current = !0, null === SD || void 0 === SD || SD()), dD(kD))
        },
        endDrag: () => {
          iD.current && (iD.current = !1, null === fD || void 0 === fD || fD())
        }
      }), (0, yD.jsx)("div", {
        ref: ID,
        style: {
          display: "contents"
        },
        ...eD.d,
        children: (0, yD.jsx)(sD.b, {
          ref: bD,
          value: JD,
          min: FD,
          max: UD,
          step: xD,
          onChange: (DD, JD) => {
            if ("keydown" !== JD.type) {
              if ("mousemove" === JD.type && 0 === JD.buttons) return void bD.current.handleEnd();
              if (bD.current.state.limit <= 0) return
            }
            dD(ZD(DD))
          },
          orientation: uD,
          reverse: pD,
          tooltip: jD,
          labels: hD,
          handleLabel: rD,
          format: LD,
          onChangeStart: () => {
            null === SD || void 0 === SD || SD(), null === zD || void 0 === zD || zD(!0)
          },
          onChangeComplete: () => {
            TD.current()
          }
        })
      })
    }
    async function SD() {
      const DD = zD.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await DD.getResult() && (0, jD.reloadBloxd)()
    }

    function fD(DD) {
      let {
        label: JD,
        options: FD,
        value: kD,
        onChange: sD,
        circleInfoText: UD
      } = DD;
      return (0, yD.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, yD.jsxs)("div", {
          className: "SliderText",
          children: [JD, UD && (0, yD.jsx)(xD.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: UD
          })]
        }), (0, yD.jsx)(dD.c, {
          ariaLabel: JD,
          options: FD,
          value: kD,
          onChange: sD
        })]
      })
    }
  },
  9528: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => DJ
    });
    var kD = FD(66),
      sD = FD(1952),
      UD = FD(7637),
      xD = FD(409),
      dD = FD(424),
      uD = FD(1972),
      pD = FD(1875),
      zD = FD(1942),
      jD = FD(1862),
      tD = FD(6352),
      eD = FD(1761),
      yD = FD(2071),
      hD = FD(4724),
      rD = FD(5385),
      GD = FD(6770),
      BD = FD(1385),
      LD = FD(1927),
      SD = FD(105),
      fD = FD(1447);
    const nD = FD.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var qD = FD(1319),
      ID = FD.n(qD),
      cD = FD(1788),
      CD = FD(1748),
      ZD = FD(7630),
      VD = FD(1349);
    const bD = (0, kD.lazy)((() => Promise.all([FD.e(153), FD.e(107), FD.e(182), FD.e(181), FD.e(160), FD.e(724)]).then((() => FD(9462))).then((DD => ({
      default: DD.ShaderPackPublishForm
    })))));

    function TD(DD) {
      let {
        details: JD,
        owner: FD,
        onChanged: sD
      } = DD;
      const {
        t: xD
      } = (0, fD.I)(), dD = (0, zD.useNavigatePreserveSearch)(), {
        userContext: uD
      } = (0, BD.b)(), [tD, eD] = (0, kD.useState)(!1), [yD, hD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(!1), {
        packId: SD,
        name: nD,
        description: qD,
        live: TD
      } = JD;
      async function iD(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD;
        eD(!0), hD(null);
        try {
          await DD(), JD()
        } catch (FD) {
          console.error("Failed to change a shader pack", FD), hD((0, ZD.C)(FD, xD, "shaderPackListing:ownerActionFailed"))
        } finally {
          eD(!1)
        }
      }
      const mD = (0, ZD.y)(uD);
      return (0, VD.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, VD.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: xD("general:manage")
        }), (0, ZD.db)(FD, !(null === TD || void 0 === TD || !TD.renderId), Date.now(), xD).map((DD => (0, VD.jsxs)("div", {
          className: ID()("ShaderPackOwnerNotice", {
            Warning: "warning" === DD.tone
          }),
          children: [(0, VD.jsx)(cD.e, {
            name: "warning" === DD.tone ? "triangle-exclamation" : "circle-info"
          }), (0, VD.jsxs)("div", {
            children: [DD.text, DD.detail && (0, VD.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: DD.detail
            })]
          })]
        }, DD.text))), JD.ban && (0, VD.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, VD.jsx)(cD.e, {
            name: "ban"
          }), (0, VD.jsxs)("div", {
            children: ["Banned by ", JD.ban.byName, " on ", new Date(JD.ban.at).toLocaleString()]
          })]
        }), yD && (0, VD.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: yD
        }), (0, VD.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, VD.jsxs)(jD.X, {
            disabled: tD,
            onClick: () => {
              !async function() {
                const DD = await CD.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: nD,
                  maxLength: UD.G,
                  submitText: "general:save",
                  validate: DD => DD.trim().length < UD.I ? xD("shaderPackListing:nameTooShort", {
                    min: String(UD.I)
                  }) : null
                }).getResult();
                "notificationTornDown" !== DD && "submit" === (null === DD || void 0 === DD ? void 0 : DD.type) && DD.value.trim() !== nD && await iD((() => LD.b.updateShaderPack(uD, {
                  packId: SD,
                  name: DD.value.trim()
                })))
              }()
            },
            children: [(0, VD.jsx)(cD.e, {
              name: "pen"
            }), " ", xD("shaderPackListing:rename")]
          }), (0, VD.jsxs)(jD.X, {
            disabled: tD,
            onClick: () => {
              !async function() {
                const DD = await CD.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: qD,
                  maxLength: UD.t,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== DD && "submit" === (null === DD || void 0 === DD ? void 0 : DD.type) && DD.value.trim() !== qD && await iD((() => LD.b.updateShaderPack(uD, {
                  packId: SD,
                  description: DD.value.trim()
                })))
              }()
            },
            children: [(0, VD.jsx)(cD.e, {
              name: "file-lines"
            }), " ", xD("shaderPackListing:editDescription")]
          }), (0, VD.jsxs)(jD.X, {
            disabled: tD || FD.isBanned && !FD.listed,
            onClick: () => {
              iD((() => LD.b.updateShaderPack(uD, {
                packId: SD,
                listed: !FD.listed
              })))
            },
            children: [(0, VD.jsx)(cD.e, {
              name: FD.listed ? "eye-slash" : "eye"
            }), " ", xD(FD.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !FD.isBanned && (0, VD.jsxs)(jD.h, {
            disabled: tD,
            onClick: () => {
              GD(!rD)
            },
            children: [(0, VD.jsx)(cD.e, {
              name: "upload"
            }), " ", xD("shaderPackListing:uploadVersion")]
          }), (0, VD.jsxs)(jD.T, {
            disabled: tD || FD.isBanned,
            onClick: () => {
              !async function() {
                !0 === await CD.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await iD((() => LD.b.deleteShaderPack(uD, SD)), (() => {
                  dD(`${ZD.$}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, VD.jsx)(cD.e, {
              name: "trash-can"
            }), " ", xD("general:delete")]
          }), mD && (0, VD.jsxs)(jD.T, {
            disabled: tD,
            onClick: () => {
              iD((() => LD.b.setShaderPackBanned(uD, SD, !FD.isBanned)))
            },
            children: [(0, VD.jsx)(cD.e, {
              name: FD.isBanned ? "circle-check" : "ban"
            }), " ", FD.isBanned ? "Unban" : "Ban"]
          })]
        }), rD && (0, VD.jsx)(kD.Suspense, {
          fallback: (0, VD.jsx)(pD.c, {}),
          children: (0, VD.jsx)(bD, {
            existing: {
              packId: SD,
              name: nD,
              description: qD
            },
            onPublished: () => {
              GD(!1), sD()
            }
          })
        })]
      })
    }
    var iD = FD(84),
      mD = FD(2673),
      KD = FD(1536),
      ED = FD(9542),
      YD = FD(1455),
      MD = FD(9436),
      ND = FD(9431),
      aD = FD(9449),
      RD = FD(1530);

    function HD(DD) {
      let {
        item: JD
      } = DD;
      const {
        t: FD
      } = (0, fD.I)(), [sD] = (0, MD.i)(), [xD, dD] = (0, kD.useState)(sD), [uD, pD] = (0, kD.useState)(!1), [zD, jD] = (0, kD.useState)(!1), {
        s3Url: tD
      } = YD.clientSideServerUrls, {
        width: eD,
        height: yD
      } = UD.w.large, hD = (0, UD.z)(tD, JD, xD, "large"), {
        renderVersion: rD
      } = JD;
      return (0, VD.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, VD.jsx)(aD.c, {
          selected: xD,
          onSelect: DD => {
            dD(DD), pD(!1)
          },
          imageUrl: DD => (0, UD.z)(tD, JD, DD, "thumb")
        }), (0, VD.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!uD && (0, VD.jsxs)(RD.e, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === rD ? void 0 : FD("shaderPackListing:fullSize"),
            disabled: null === rD,
            onClick: () => {
              jD(!0)
            },
            children: [(0, VD.jsx)("img", {
              src: hD,
              width: eD,
              height: yD,
              alt: FD(ZD.nb[xD]),
              draggable: !1
            }), (0, VD.jsx)(ND.d, {
              item: JD
            })]
          }), !uD && null !== rD && (0, VD.jsxs)(PD, {
            side: "Right",
            onClick: () => {
              pD(!0)
            },
            children: [(0, VD.jsx)(cD.e, {
              name: "arrows-left-right"
            }), " ", FD("shaderPackListing:compare")]
          }), uD && null !== rD && (0, VD.jsx)(vD, {
            item: JD,
            packUrl: hD,
            baselineUrl: (0, UD.q)(tD, rD, xD, "large")
          }), uD && (0, VD.jsx)(PD, {
            side: "Left",
            onClick: () => {
              pD(!1)
            },
            children: FD("shaderPackListing:withPack")
          }), uD && (0, VD.jsx)(PD, {
            side: "Right",
            onClick: () => {
              pD(!1)
            },
            children: FD("shaderPackListing:withoutPack")
          })]
        }), zD && (0, VD.jsx)(oD, {
          fullUrl: (0, UD.z)(tD, JD, xD, "full"),
          largeUrl: hD,
          alt: FD(ZD.nb[xD]),
          onClose: () => {
            jD(!1)
          }
        })]
      })
    }

    function oD(DD) {
      let {
        fullUrl: JD,
        largeUrl: FD,
        alt: sD,
        onClose: UD
      } = DD;
      const xD = (0, kD.useRef)(null);
      return (0, KD.o)("popup", xD, UD), (0, kD.useEffect)((() => {
        function DD(DD) {
          "Escape" === DD.key && (DD.stopPropagation(), UD())
        }
        return window.addEventListener("keydown", DD, !0), () => {
          window.removeEventListener("keydown", DD, !0)
        }
      }), [UD]), (0, iD.createPortal)((0, VD.jsxs)("div", {
        ref: xD,
        className: "ShaderPackFullSize",
        onClick: UD,
        children: [(0, VD.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: JD,
          alt: sD,
          draggable: !1,
          style: {
            backgroundImage: `url(${FD})`
          }
        }), (0, VD.jsx)(jD.m, {
          className: "ShaderPackFullSizeClose",
          onClick: UD
        })]
      }), document.body)
    }
    const gD = 5;

    function vD(DD) {
      let {
        item: JD,
        packUrl: FD,
        baselineUrl: sD
      } = DD;
      const {
        t: xD
      } = (0, fD.I)(), [dD, uD] = (0, kD.useState)(50), pD = (0, kD.useRef)(!1), zD = (0, kD.useRef)(null), {
        width: jD,
        height: tD
      } = UD.w.large;

      function eD(DD) {
        uD((JD => (0, mD.h)(JD + DD, 0, 100)))
      }

      function yD(DD) {
        const JD = DD.currentTarget.getBoundingClientRect();
        uD((0, mD.h)((DD.clientX - JD.left) / JD.width * 100, 0, 100))
      }
      return (0, ED.h)(zD, {
        adjust: DD => {
          eD(DD * gD)
        },
        setFraction: DD => {
          uD(100 * DD)
        },
        endDrag: () => {}
      }), (0, VD.jsxs)(RD.e, {
        level: 3,
        surface: "raised",
        ref: zD,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": xD("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(dD),
        style: {
          "--split": `${dD}%`
        },
        onKeyDown: function(DD) {
          const JD = "ArrowLeft" === DD.key ? -gD : "ArrowRight" === DD.key ? gD : 0;
          0 !== JD && (DD.preventDefault(), eD(JD))
        },
        onPointerDown: DD => {
          pD.current = !0, DD.currentTarget.setPointerCapture(DD.pointerId), yD(DD)
        },
        onPointerMove: DD => {
          pD.current && yD(DD)
        },
        onPointerUp: () => {
          pD.current = !1
        },
        onPointerCancel: () => {
          pD.current = !1
        },
        children: [(0, VD.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: sD,
          width: jD,
          height: tD,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${FD})`
          }
        }), (0, VD.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, VD.jsx)("img", {
          className: "ShaderPackComparePack",
          src: FD,
          width: jD,
          height: tD,
          alt: "",
          draggable: !1
        }), (0, VD.jsx)(ND.d, {
          item: JD,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function PD(DD) {
      let {
        side: JD,
        onClick: FD,
        children: kD
      } = DD;
      return (0, VD.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${JD}`,
        onClick: FD,
        children: (0, VD.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: kD
        })
      })
    }
    var lD = FD(9546),
      OD = FD(987),
      QD = FD(1060),
      XD = FD(5597);
    const wD = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function WD(DD) {
      const {
        userContext: JD
      } = (0, BD.b)(), [sD, UD] = (0, kD.useState)(null), [xD, dD] = (0, kD.useState)(!1), [uD, pD] = (0, kD.useState)(!1), [zD, jD] = (0, kD.useState)(null), tD = null === DD || void 0 === DD ? void 0 : DD.packId, eD = null === DD || void 0 === DD ? void 0 : DD.sourceHash;
      return (0, kD.useEffect)((() => {
        if (dD(!1), jD(null), void 0 === tD) return;
        let DD = !1;
        return Promise.all([(0, SD.hasUsableWebGpuAdapter)(), (0, XD.i)()]).then((JD => {
          let [FD, kD] = JD;
          var sD;
          DD || (UD(FD), dD((null === kD || void 0 === kD || null === (sD = kD.listing) || void 0 === sD ? void 0 : sD.packId) === tD && kD.listing.sourceHash === eD))
        })).catch((JD => {
          console.error("Failed to check whether this shader pack can be used", JD), DD || UD(!1)
        })), () => {
          DD = !0
        }
      }), [tD, eD]), {
        webGpuUsable: sD,
        inUse: xD,
        busy: uD,
        errorKey: zD,
        use: () => {
          null !== DD && async function(DD) {
            pD(!0), jD(null);
            try {
              const {
                installListedShaderPack: kD
              } = await Promise.all([FD.e(107), FD.e(182), FD.e(181), FD.e(188)]).then((() => FD(43768))), sD = await kD({
                packId: DD.packId,
                sourceHash: DD.sourceHash,
                name: DD.name,
                ownerName: DD.ownerName,
                description: DD.description
              });
              if ("failed" === sD.kind) return void jD(wD[sD.reason]);
              dD(!0), LD.b.recordShaderPackDownload(JD, DD.packId).catch((DD => {
                console.error("Failed to count a shader pack's download", DD)
              })), (0, lD.g)()
            } catch (kD) {
              console.error("Failed to use the shader pack", kD), jD("shaderPack:unexpectedError")
            } finally {
              pD(!1)
            }
          }(DD)
        }
      }
    }

    function AD(DD) {
      let {
        packUse: JD
      } = DD;
      const {
        t: FD
      } = (0, fD.I)(), {
        webGpuUsable: kD,
        inUse: sD,
        busy: UD,
        errorKey: xD,
        use: dD
      } = JD, uD = (0, QD.e)(), pD = sD && !uD;
      return (0, VD.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, VD.jsxs)(jD.q, {
          disabled: !0 !== kD || sD || uD,
          loading: UD,
          onClick: dD,
          children: [(0, VD.jsx)(cD.e, {
            name: pD ? "check" : "download"
          }), " ", FD(pD ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), uD && (0, VD.jsx)("div", {
          className: "ShaderPackUseNote",
          children: FD("shaderPack:pausedOnIos")
        }), !uD && !1 === kD && (0, VD.jsx)("div", {
          className: "ShaderPackUseNote",
          children: FD((0, OD.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), xD && (0, VD.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: FD(xD)
        })]
      })
    }

    function DJ() {
      var DD;
      const {
        t: JD
      } = (0, fD.I)(), FD = (0, zD.useNavigatePreserveSearch)(), {
        packId: UD
      } = (0, sD.u)(), {
        userContext: xD,
        isUserContextUpdating: dD
      } = (0, BD.b)(), [eD, hD] = (0, kD.useState)(null), [rD, SD] = (0, kD.useState)(null), [nD, qD] = (0, kD.useState)(0), ID = (0, kD.useRef)(0);

      function cD() {
        var DD;
        null !== (DD = (0, zD.getPreviousLocation)()) && void 0 !== DD && DD.startsWith(ZD.$) ? FD(-1) : FD(ZD.$)
      }(0, GD.c)(cD), (0, MD.b)(), (0, kD.useEffect)((() => {
        if (dD || void 0 === UD) return;
        const DD = ++ID.current;
        SD(null), LD.b.getShaderPack(xD, UD).then((JD => {
          ID.current === DD && hD(JD)
        })).catch((JD => {
          ID.current === DD && (console.error("Failed to get the shader pack", JD), hD(null), SD({
            error: JD
          }))
        }))
      }), [UD, xD, dD, nD]);
      const CD = () => {
          qD((DD => DD + 1))
        },
        bD = (null === eD || void 0 === eD ? void 0 : eD.packId) === UD ? eD : null,
        iD = (0, MD.j)(),
        mD = WD(null !== (DD = null === bD || void 0 === bD ? void 0 : bD.live) && void 0 !== DD ? DD : null),
        KD = null !== bD && void 0 !== bD && bD.live ? (0, VD.jsx)(JJ, {
          item: bD.live,
          favourites: iD,
          packUse: mD
        }) : null;
      return (0, VD.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== bD && (0, VD.jsx)(yD.b, {
          meta: (0, uD.U)(bD.name)
        }), (0, VD.jsx)(tD.d, {
          onClick: cD,
          children: JD("shaderPackListing:backToPacks")
        }), null === bD && null === rD && (0, VD.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, VD.jsx)(pD.c, {})
        }), null !== rD && (0, VD.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, ZD.C)(rD.error, JD, "shaderPackListing:loadPackFailed"), (0, VD.jsx)(jD.h, {
            onClick: CD,
            children: JD("general:tryAgain")
          })]
        }), null !== bD && null === rD && (0, VD.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, VD.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, VD.jsx)("h1", {
              className: "FullyFancyText",
              children: bD.name
            }), KD]
          }), bD.live && (0, VD.jsx)(HD, {
            item: bD.live
          }), bD.live && (0, VD.jsx)(FJ, {
            item: bD.live,
            ownerPreview: bD.ownerPreview,
            bloxdhubSlug: bD.bloxdhubSlug,
            actions: KD
          }), bD.owner && (0, VD.jsx)(TD, {
            details: bD,
            owner: bD.owner,
            onChanged: CD
          })]
        })]
      })
    }

    function JJ(DD) {
      let {
        item: JD,
        favourites: FD,
        packUse: kD
      } = DD;
      const sD = FD.isFavourite(JD.packId);
      return (0, VD.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [SD.featureFlags.settings.canUseShaderPacks && (0, VD.jsx)(AD, {
          packUse: kD
        }), (0, VD.jsx)(jD.z, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            FD.toggle(JD.packId)
          },
          isLiked: !0 === sD,
          isLoading: null === sD
        })]
      })
    }

    function FJ(DD) {
      let {
        item: JD,
        ownerPreview: FD,
        bloxdhubSlug: kD,
        actions: sD
      } = DD;
      const {
        t: dD
      } = (0, fD.I)(), uD = (0, rD.p)(), pD = null === kD ? null : (0, UD.f)(kD);
      return (0, VD.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [JD.description && (0, VD.jsx)("p", {
          className: "ShaderPackDescription",
          children: JD.description
        }), (0, VD.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== FD || null !== pD) && (0, VD.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== FD ? (0, VD.jsxs)(VD.Fragment, {
              children: [(0, VD.jsx)(hD.d, {
                playerSocialPreview: FD,
                showLocation: !1,
                linkToProfile: !0
              }), null !== pD && (0, VD.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: pD,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, VD.jsx)("img", {
                  src: nD,
                  alt: UD.c
                })
              })]
            }) : (0, VD.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: pD,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [UD.c, (0, VD.jsx)("img", {
                src: nD,
                alt: ""
              })]
            })
          }), ZD.E.filter((DD => JD.features.includes(DD))).map((DD => (0, VD.jsx)(zD.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, ZD.N)(DD),
            children: dD(ZD.R[DD])
          }, DD)))]
        }), sD, (0, VD.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, VD.jsxs)("div", {
            children: [(0, VD.jsx)("dt", {
              children: dD("shaderPackListing:downloads")
            }), (0, VD.jsx)("dd", {
              children: (0, xD.N)(JD.downloads)
            })]
          }), (0, VD.jsx)(kJ, {
            label: dD("shaderPackListing:updated"),
            time: JD.listedUpdatedAt,
            now: uD
          }), (0, VD.jsx)(kJ, {
            label: dD("shaderPackListing:created"),
            time: JD.publishedAt,
            now: uD
          }), null !== JD.gpuCost && (0, VD.jsxs)("div", {
            children: [(0, VD.jsx)("dt", {
              children: dD("shaderPackListing:lag")
            }), (0, VD.jsx)("dd", {
              children: dD("shaderPackListing:lagPercent", {
                percent: String((0, ZD.X)(JD.gpuCost))
              })
            })]
          }), (0, VD.jsxs)("div", {
            children: [(0, VD.jsx)("dt", {
              children: dD("shaderPackListing:size")
            }), (0, VD.jsx)("dd", {
              children: dD("shaderPackListing:sizeValue", {
                kilobytes: String((0, ZD.T)(JD.sourceBytes))
              })
            })]
          }), (0, VD.jsxs)("div", {
            children: [(0, VD.jsx)("dt", {
              children: dD("shaderPackListing:files")
            }), (0, VD.jsx)("dd", {
              children: JD.fileCount
            })]
          })]
        })]
      })
    }

    function kJ(DD) {
      let {
        label: JD,
        time: FD,
        now: kD
      } = DD;
      const {
        t: sD,
        selectedLanguage: UD
      } = (0, fD.I)(), xD = new Date(FD);
      let uD = xD.toLocaleDateString();
      if (kD - FD <= 30 * dD.l) {
        const DD = (0, fD.s)(UD.code, "shaderPackListing:timeAgo");
        uD = sD("shaderPackListing:timeAgo", {
          time: (0, dD.hb)(DD, FD, kD)
        })
      }
      return (0, VD.jsx)(eD.f, {
        tooltipInner: xD.toLocaleString(),
        children: (0, VD.jsxs)("div", {
          children: [(0, VD.jsx)("dt", {
            children: JD
          }), (0, VD.jsx)("dd", {
            children: uD
          })]
        })
      })
    }
  },
  9431: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1447),
      xD = FD(1349);

    function dD(DD) {
      let {
        item: JD,
        className: FD
      } = DD;
      const {
        t: kD
      } = (0, UD.I)();
      return null === JD.renderId || JD.previewsOutdated ? (0, xD.jsx)("div", {
        className: sD()("ShaderPackPreviewsNotice", FD),
        children: (0, xD.jsx)("span", {
          children: kD(null === JD.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9449: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => pD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(7637),
      xD = FD(1447),
      dD = FD(7630),
      uD = FD(1349);

    function pD(DD) {
      let {
        selected: JD,
        onSelect: FD,
        imageUrl: kD
      } = DD;
      const {
        t: pD
      } = (0, xD.I)();
      return (0, uD.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: UD.M.map((DD => {
          const UD = kD(DD);
          return (0, uD.jsxs)("button", {
            type: "button",
            "aria-pressed": DD === JD,
            className: sD()("ShaderPackViewOption", {
              Selected: DD === JD
            }),
            onClick: () => {
              FD(DD)
            },
            children: [null !== UD && (0, uD.jsx)("img", {
              src: UD,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, uD.jsx)("span", {
              className: "SmallTextBold",
              children: pD(dD.nb[DD])
            })]
          }, DD)
        }))
      })
    }
  },
  9577: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => jD
    });
    var kD = FD(66);
    const sD = "data-tab-swipe-ignore",
      UD = {
        [sD]: ""
      },
      xD = 60,
      dD = 2.5,
      uD = 700,
      pD = 24,
      zD = `input, textarea, select, [contenteditable], [${sD}]`;

    function jD(DD, JD, FD) {
      const sD = (0, kD.useRef)(FD);
      sD.current = FD, (0, kD.useEffect)((() => {
        const FD = DD.current;
        if (!JD || null === FD) return;
        let kD = null;
        const UD = DD => {
            kD = null;
            const JD = DD.touches[0];
            1 !== DD.touches.length || !(DD.target instanceof Element) || JD.clientX < pD || JD.clientX > window.innerWidth - pD || null !== DD.target.closest(zD) || (kD = {
              x: JD.clientX,
              y: JD.clientY,
              time: DD.timeStamp,
              target: DD.target
            })
          },
          jD = DD => {
            const JD = kD;
            if (kD = null, null === JD || DD.touches.length > 0 || DD.timeStamp - JD.time > uD) return;
            const UD = DD.changedTouches[0],
              pD = UD.clientX - JD.x,
              zD = UD.clientY - JD.y;
            Math.abs(pD) >= xD && Math.abs(pD) >= dD * Math.abs(zD) && ! function(DD, JD) {
              for (let FD = DD; null !== FD && FD !== JD; FD = FD.parentElement)
                if (FD.scrollWidth > FD.clientWidth + 1) {
                  const DD = getComputedStyle(FD).overflowX;
                  if ("auto" === DD || "scroll" === DD) return !0
                } return !1
            }(JD.target, FD) && sD.current(pD < 0 ? 1 : -1)
          },
          tD = () => {
            kD = null
          };
        return FD.addEventListener("touchstart", UD, {
          passive: !0
        }), FD.addEventListener("touchend", jD, {
          passive: !0
        }), FD.addEventListener("touchcancel", tD, {
          passive: !0
        }), () => {
          FD.removeEventListener("touchstart", UD), FD.removeEventListener("touchend", jD), FD.removeEventListener("touchcancel", tD)
        }
      }), [DD, JD])
    }
  },
  9542: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      h: () => xD
    });
    var kD = FD(66);
    const sD = new WeakMap,
      UD = DD => {
        var JD;
        const FD = DD.closest("[data-pad-slider]");
        return FD && null !== (JD = sD.get(FD)) && void 0 !== JD ? JD : null
      },
      xD = (DD, JD) => {
        const FD = (0, kD.useRef)(JD);
        FD.current = JD, (0, kD.useEffect)((() => {
          if (DD.current) return ((DD, JD) => (sD.set(DD, JD), () => {
            sD.get(DD) === JD && sD.delete(DD)
          }))(DD.current, {
            adjust: DD => {
              FD.current.adjust(DD)
            },
            setFraction: DD => {
              FD.current.setFraction(DD)
            },
            endDrag: () => {
              FD.current.endDrag()
            }
          })
        }), [DD])
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);