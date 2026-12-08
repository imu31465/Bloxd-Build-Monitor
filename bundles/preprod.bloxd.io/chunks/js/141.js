export const id = 141;
export const ids = [141];
export const modules = {
  7075: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yP,
      d: () => ZP,
      h: () => zP,
      i: () => HP
    });
    var AP = RP(71),
      fP = RP(7079),
      sP = RP(5937),
      SP = RP(1673),
      GP = RP(4538),
      lP = RP(1337),
      wP = RP.n(lP),
      IP = RP(1658),
      gP = RP(2160),
      jP = RP(7105),
      vP = RP(1536);

    function yP(PP) {
      let {
        label: JP,
        onClick: RP,
        checked: AP,
        circleInfoText: fP,
        className: GP,
        disabled: lP,
        note: IP
      } = PP;
      return (0, vP.jsxs)("div", {
        "aria-disabled": lP || void 0,
        "data-pad-focusable": !0,
        className: wP()("SettingBox CheckboxContainer", {
          [GP]: GP,
          SettingBoxDisabled: lP
        }),
        onClick: () => {
          lP || RP(!AP)
        },
        children: [(0, vP.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, vP.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, vP.jsx)(sP.b, {
              className: "SettingsCheckbox",
              checked: AP,
              disabled: lP,
              onChange: () => {}
            })
          }), (0, vP.jsxs)("div", {
            className: "CheckboxText",
            children: [JP, fP && (0, vP.jsx)("span", {
              onClick: PP => PP.stopPropagation(),
              children: (0, vP.jsx)(SP.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: fP
              })
            })]
          })]
        }), IP && (0, vP.jsx)("div", {
          className: "SettingNote",
          children: IP
        })]
      })
    }

    function zP(PP) {
      let {
        name: JP,
        onChange: RP,
        min: fP,
        max: sP,
        step: GP,
        initValue: lP,
        circleInfoText: IP,
        format: gP,
        formatLabel: jP = gP,
        className: yP,
        padStep: zP,
        disabled: pP = !1,
        selectableMax: xP,
        cappedNote: HP,
        cappedNoteOnPush: ZP = !1,
        note: nP,
        onChangeComplete: DP,
        labelAction: TP
      } = PP;
      const [hP, aP] = (0, AP.useState)(lP), YP = (0, AP.useRef)(lP), [iP, WP] = (0, AP.useState)(!1);
      (0, AP.useEffect)((() => {
        lP !== YP.current && WP(!1), YP.current = lP, aP(lP)
      }), [lP]), (0, AP.useEffect)((() => {
        WP(!1)
      }), [xP]);
      const mP = void 0 !== xP && xP < sP,
        OP = mP ? {
          "--slider-selectable": (xP - fP) / (sP - fP)
        } : void 0,
        rP = mP && HP && (!ZP || iP) ? HP : nP,
        XP = (0, vP.jsxs)("div", {
          className: "SliderText",
          children: [`${JP}: ${jP?jP(hP):hP}`, IP && (0, vP.jsx)(SP.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: IP
          })]
        });
      return (0, vP.jsxs)("div", {
        className: wP()("SettingBox SettingsSliderDiv", {
          [yP]: yP,
          SettingBoxDisabled: pP,
          SliderCapped: mP
        }),
        style: OP,
        children: [void 0 === TP && XP, void 0 !== TP && (0, vP.jsxs)("div", {
          className: "SliderHeader",
          children: [XP, TP]
        }), (0, vP.jsx)("div", {
          className: "SliderDiv",
          children: (0, vP.jsx)(LP, {
            value: hP,
            min: fP,
            max: sP,
            step: GP,
            onChange: PP => {
              if (mP && PP > xP && WP(!0), mP && PP >= xP && hP === xP) return;
              const JP = mP ? Math.min(PP, xP) : PP;
              mP && JP < xP && WP(!1), YP.current = JP, aP(JP), RP(JP)
            },
            onChangeComplete: DP && (() => {
              DP(YP.current)
            }),
            format: gP,
            padStep: zP,
            disabled: pP
          })
        }), rP && (0, vP.jsx)("div", {
          className: "SettingNote",
          children: rP
        })]
      })
    }
    const pP = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function xP(PP) {
      var JP;
      return (null !== (JP = String(PP).split(".")[1]) && void 0 !== JP ? JP : "").length
    }

    function LP(PP) {
      let {
        value: JP,
        min: RP,
        max: sP,
        step: SP,
        onChange: GP,
        orientation: lP,
        reverse: wP,
        setIsChanging: IP,
        tooltip: gP,
        labels: yP,
        handleLabel: zP,
        format: LP,
        onChangeStart: HP,
        onChangeComplete: ZP,
        padStep: nP,
        disabled: DP = !1
      } = PP;
      const TP = (0, AP.useRef)(null),
        hP = (0, AP.useRef)(null);
      (0, AP.useLayoutEffect)((() => {
        var PP, JP, RP;
        const AP = null !== (PP = null === (JP = TP.current) || void 0 === JP ? void 0 : JP.querySelector(".rangeslider")) && void 0 !== PP ? PP : null;
        null === AP || void 0 === AP || AP.setAttribute("data-pad-slider", ""), null === AP || void 0 === AP || AP.setAttribute("data-pad-focusable", ""), null === AP || void 0 === AP || null === (RP = AP.querySelector(".rangeslider__handle")) || void 0 === RP || RP.setAttribute("data-pad-slider-handle", ""), hP.current = AP
      }), []), (0, AP.useLayoutEffect)((() => {
        var PP, JP;
        DP ? null === (PP = hP.current) || void 0 === PP || PP.setAttribute("aria-disabled", "true") : null === (JP = hP.current) || void 0 === JP || JP.removeAttribute("aria-disabled")
      }), [DP]);
      const aP = Math.max(xP(SP), xP(RP)),
        YP = PP => {
          if (PP >= sP) return sP;
          if (PP <= RP) return RP;
          const JP = Number((Math.round((PP - RP) / SP) * SP + RP).toFixed(aP));
          return Math.min(sP, Math.max(RP, JP))
        },
        iP = (0, AP.useRef)(ZP);
      iP.current = ZP, (0, AP.useEffect)((() => {
        const PP = TP.current;
        if (!PP) return;
        const JP = PP => {
          var JP;
          pP.has(PP.key) && (null === (JP = iP.current) || void 0 === JP || JP.call(iP))
        };
        return PP.addEventListener("keyup", JP), () => {
          PP.removeEventListener("keyup", JP)
        }
      }), []);
      const WP = (0, AP.useRef)(null),
        mP = (0, AP.useRef)((() => {}));
      mP.current = () => {
        null === IP || void 0 === IP || IP(!1), null === ZP || void 0 === ZP || ZP()
      }, (0, AP.useLayoutEffect)((() => {
        const PP = WP.current,
          JP = TP.current;
        let RP = !1;
        const AP = () => {
            PP.state.active && PP.handleEnd()
          },
          fP = PP => {
            RP = Array.from(PP.touches).some((PP => PP.target instanceof Node && JP.contains(PP.target))), "touchcancel" !== PP.type || RP || AP()
          },
          sP = () => {
            RP || document.hasFocus() || AP()
          },
          SP = PP => {
            RP || PP.buttons !== 1 << [0, 2, 1][PP.button] || AP()
          };
        return JP.addEventListener("touchstart", fP, !0), JP.addEventListener("touchend", fP, !0), JP.addEventListener("touchcancel", fP, !0), window.addEventListener("blur", sP), document.addEventListener("mousedown", SP, !0), () => {
          JP.removeEventListener("touchstart", fP, !0), JP.removeEventListener("touchend", fP, !0), JP.removeEventListener("touchcancel", fP, !0), window.removeEventListener("blur", sP), document.removeEventListener("mousedown", SP, !0), document.removeEventListener("mousemove", PP.handleDrag), document.removeEventListener("mouseup", PP.handleEnd), PP.state.active && mP.current()
        }
      }), []);
      const OP = (0, AP.useRef)(!1);
      return (0, jP.f)(hP, {
        adjust: PP => {
          if (DP) return;
          const AP = null !== nP && void 0 !== nP ? nP : Math.max(SP, Math.round((sP - RP) / 20 / SP) * SP),
            fP = YP(JP + PP * AP * (wP ? -1 : 1));
          fP !== JP && (null === HP || void 0 === HP || HP(), GP(fP), null === ZP || void 0 === ZP || ZP())
        },
        setFraction: PP => {
          if (DP) return;
          const AP = YP(RP + (wP ? 1 - PP : PP) * (sP - RP));
          AP !== JP && (OP.current || (OP.current = !0, null === HP || void 0 === HP || HP()), GP(AP))
        },
        endDrag: () => {
          OP.current && (OP.current = !1, null === ZP || void 0 === ZP || ZP())
        }
      }), (0, vP.jsx)("div", {
        ref: TP,
        style: {
          display: "contents"
        },
        children: (0, vP.jsx)(fP.d, {
          ref: WP,
          value: JP,
          min: RP,
          max: sP,
          step: SP,
          onChange: (PP, JP) => {
            if ("keydown" !== JP.type) {
              if ("mousemove" === JP.type && 0 === JP.buttons) return void WP.current.handleEnd();
              if (WP.current.state.limit <= 0) return
            }
            GP(YP(PP))
          },
          orientation: lP,
          reverse: wP,
          tooltip: gP,
          labels: yP,
          handleLabel: zP,
          format: LP,
          onChangeStart: () => {
            null === HP || void 0 === HP || HP(), null === IP || void 0 === IP || IP(!0)
          },
          onChangeComplete: () => {
            mP.current()
          }
        })
      })
    }
    async function HP() {
      const PP = IP.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await PP.getResult() && (0, gP.reloadBloxd)()
    }

    function ZP(PP) {
      let {
        label: JP,
        options: RP,
        value: AP,
        onChange: fP,
        circleInfoText: sP
      } = PP;
      return (0, vP.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, vP.jsxs)("div", {
          className: "SliderText",
          children: [JP, sP && (0, vP.jsx)(SP.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: sP
          })]
        }), (0, vP.jsx)(GP.b, {
          ariaLabel: JP,
          options: RP,
          value: AP,
          onChange: fP
        })]
      })
    }
  },
  8760: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => EP
    });
    var AP = RP(71),
      fP = RP(1871),
      sP = RP(8653),
      SP = RP(433),
      GP = RP(457),
      lP = RP(1895),
      wP = RP(1797),
      IP = RP(1857),
      gP = RP(1784),
      jP = RP(1673),
      vP = RP(1968),
      yP = RP(4418),
      zP = RP(4826),
      pP = RP(6210),
      xP = RP(1357),
      LP = RP(1843),
      HP = RP(115),
      ZP = RP(1442);
    const nP = RP.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var DP = RP(1337),
      TP = RP.n(DP),
      hP = RP(1706),
      aP = RP(1658),
      YP = RP(8646),
      iP = RP(1536);
    const WP = (0, AP.lazy)((() => Promise.all([RP.e(135), RP.e(101), RP.e(164), RP.e(162), RP.e(142)]).then((() => RP(8687))).then((PP => ({
      default: PP.ShaderPackPublishForm
    })))));

    function mP(PP) {
      let {
        details: JP,
        owner: RP,
        onChanged: fP
      } = PP;
      const {
        t: SP
      } = (0, ZP.A)(), GP = (0, IP.useNavigatePreserveSearch)(), {
        userContext: lP
      } = (0, xP.e)(), [jP, vP] = (0, AP.useState)(!1), [yP, zP] = (0, AP.useState)(null), [pP, HP] = (0, AP.useState)(!1), {
        packId: nP,
        name: DP,
        description: mP,
        live: OP
      } = JP;
      async function rP(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP;
        vP(!0), zP(null);
        try {
          await PP(), JP()
        } catch (RP) {
          console.error("Failed to change a shader pack", RP), zP((0, YP.s)(RP, SP, "shaderPackListing:ownerActionFailed"))
        } finally {
          vP(!1)
        }
      }
      const XP = (0, YP.n)(lP);
      return (0, iP.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, iP.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: SP("general:manage")
        }), (0, YP.W)(RP, !(null === OP || void 0 === OP || !OP.renderId), Date.now(), SP).map((PP => (0, iP.jsxs)("div", {
          className: TP()("ShaderPackOwnerNotice", {
            Warning: "warning" === PP.tone
          }),
          children: [(0, iP.jsx)(hP.b, {
            name: "warning" === PP.tone ? "triangle-exclamation" : "circle-info"
          }), (0, iP.jsxs)("div", {
            children: [PP.text, PP.detail && (0, iP.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: PP.detail
            })]
          })]
        }, PP.text))), JP.ban && (0, iP.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, iP.jsx)(hP.b, {
            name: "ban"
          }), (0, iP.jsxs)("div", {
            children: ["Banned by ", JP.ban.byName, " on ", new Date(JP.ban.at).toLocaleString()]
          })]
        }), yP && (0, iP.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: yP
        }), (0, iP.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, iP.jsxs)(gP.O, {
            disabled: jP,
            onClick: () => {
              !async function() {
                const PP = await aP.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: DP,
                  maxLength: sP.E,
                  submitText: "general:save",
                  validate: PP => PP.trim().length < sP.H ? SP("shaderPackListing:nameTooShort", {
                    min: String(sP.H)
                  }) : null
                }).getResult();
                "notificationTornDown" !== PP && "submit" === (null === PP || void 0 === PP ? void 0 : PP.type) && PP.value.trim() !== DP && await rP((() => LP.e.updateShaderPack(lP, {
                  packId: nP,
                  name: PP.value.trim()
                })))
              }()
            },
            children: [(0, iP.jsx)(hP.b, {
              name: "pen"
            }), " ", SP("shaderPackListing:rename")]
          }), (0, iP.jsxs)(gP.O, {
            disabled: jP,
            onClick: () => {
              !async function() {
                const PP = await aP.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: mP,
                  maxLength: sP.t,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== PP && "submit" === (null === PP || void 0 === PP ? void 0 : PP.type) && PP.value.trim() !== mP && await rP((() => LP.e.updateShaderPack(lP, {
                  packId: nP,
                  description: PP.value.trim()
                })))
              }()
            },
            children: [(0, iP.jsx)(hP.b, {
              name: "file-lines"
            }), " ", SP("shaderPackListing:editDescription")]
          }), (0, iP.jsxs)(gP.O, {
            disabled: jP || RP.isBanned && !RP.listed,
            onClick: () => {
              rP((() => LP.e.updateShaderPack(lP, {
                packId: nP,
                listed: !RP.listed
              })))
            },
            children: [(0, iP.jsx)(hP.b, {
              name: RP.listed ? "eye-slash" : "eye"
            }), " ", SP(RP.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !RP.isBanned && (0, iP.jsxs)(gP.c, {
            disabled: jP,
            onClick: () => {
              HP(!pP)
            },
            children: [(0, iP.jsx)(hP.b, {
              name: "upload"
            }), " ", SP("shaderPackListing:uploadVersion")]
          }), (0, iP.jsxs)(gP.M, {
            disabled: jP || RP.isBanned,
            onClick: () => {
              !async function() {
                !0 === await aP.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await rP((() => LP.e.deleteShaderPack(lP, nP)), (() => {
                  GP(`${YP.V}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, iP.jsx)(hP.b, {
              name: "trash-can"
            }), " ", SP("general:delete")]
          }), XP && (0, iP.jsxs)(gP.M, {
            disabled: jP,
            onClick: () => {
              rP((() => LP.e.setShaderPackBanned(lP, nP, !RP.isBanned)))
            },
            children: [(0, iP.jsx)(hP.b, {
              name: RP.isBanned ? "circle-check" : "ban"
            }), " ", RP.isBanned ? "Unban" : "Ban"]
          })]
        }), pP && (0, iP.jsx)(AP.Suspense, {
          fallback: (0, iP.jsx)(wP.b, {}),
          children: (0, iP.jsx)(WP, {
            existing: {
              packId: nP,
              name: DP,
              description: mP
            },
            onPublished: () => {
              HP(!1), fP()
            }
          })
        })]
      })
    }
    var OP = RP(93),
      rP = RP(2356),
      XP = RP(1521),
      oP = RP(7105),
      NP = RP(1453),
      cP = RP(8664),
      FP = RP(8660),
      kP = RP(8675);

    function qP(PP) {
      let {
        item: JP
      } = PP;
      const {
        t: RP
      } = (0, ZP.A)(), [fP] = (0, cP.j)(), [SP, GP] = (0, AP.useState)(fP), [lP, wP] = (0, AP.useState)(!1), [IP, gP] = (0, AP.useState)(!1), {
        s3Url: jP
      } = NP.clientSideServerUrls, {
        width: vP,
        height: yP
      } = sP.v.large, zP = (0, sP.x)(jP, JP, SP, "large"), {
        renderVersion: pP
      } = JP;
      return (0, iP.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, iP.jsx)(kP.d, {
          selected: SP,
          onSelect: PP => {
            GP(PP), wP(!1)
          },
          imageUrl: PP => (0, sP.x)(jP, JP, PP, "thumb")
        }), (0, iP.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!lP && (0, iP.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === pP ? void 0 : RP("shaderPackListing:fullSize"),
            disabled: null === pP,
            onClick: () => {
              gP(!0)
            },
            children: [(0, iP.jsx)("img", {
              src: zP,
              width: vP,
              height: yP,
              alt: RP(YP.ab[SP]),
              draggable: !1
            }), (0, iP.jsx)(FP.c, {
              item: JP
            })]
          }), !lP && null !== pP && (0, iP.jsxs)(BP, {
            side: "Right",
            onClick: () => {
              wP(!0)
            },
            children: [(0, iP.jsx)(hP.b, {
              name: "arrows-left-right"
            }), " ", RP("shaderPackListing:compare")]
          }), lP && null !== pP && (0, iP.jsx)(KP, {
            item: JP,
            packUrl: zP,
            baselineUrl: (0, sP.p)(jP, pP, SP, "large")
          }), lP && (0, iP.jsx)(BP, {
            side: "Left",
            onClick: () => {
              wP(!1)
            },
            children: RP("shaderPackListing:withPack")
          }), lP && (0, iP.jsx)(BP, {
            side: "Right",
            onClick: () => {
              wP(!1)
            },
            children: RP("shaderPackListing:withoutPack")
          })]
        }), IP && (0, iP.jsx)(eP, {
          fullUrl: (0, sP.x)(jP, JP, SP, "full"),
          largeUrl: zP,
          alt: RP(YP.ab[SP]),
          onClose: () => {
            gP(!1)
          }
        })]
      })
    }

    function eP(PP) {
      let {
        fullUrl: JP,
        largeUrl: RP,
        alt: fP,
        onClose: sP
      } = PP;
      const SP = (0, AP.useRef)(null);
      return (0, XP.t)("popup", SP, sP), (0, AP.useEffect)((() => {
        function PP(PP) {
          "Escape" === PP.key && (PP.stopPropagation(), sP())
        }
        return window.addEventListener("keydown", PP, !0), () => {
          window.removeEventListener("keydown", PP, !0)
        }
      }), [sP]), (0, OP.createPortal)((0, iP.jsxs)("div", {
        ref: SP,
        className: "ShaderPackFullSize",
        onClick: sP,
        children: [(0, iP.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: JP,
          alt: fP,
          draggable: !1,
          style: {
            backgroundImage: `url(${RP})`
          }
        }), (0, iP.jsx)(gP.g, {
          className: "ShaderPackFullSizeClose",
          onClick: sP
        })]
      }), document.body)
    }
    const dP = 5;

    function KP(PP) {
      let {
        item: JP,
        packUrl: RP,
        baselineUrl: fP
      } = PP;
      const {
        t: SP
      } = (0, ZP.A)(), [GP, lP] = (0, AP.useState)(50), wP = (0, AP.useRef)(!1), IP = (0, AP.useRef)(null), {
        width: gP,
        height: jP
      } = sP.v.large;

      function vP(PP) {
        lP((JP => (0, rP.e)(JP + PP, 0, 100)))
      }

      function yP(PP) {
        const JP = PP.currentTarget.getBoundingClientRect();
        lP((0, rP.e)((PP.clientX - JP.left) / JP.width * 100, 0, 100))
      }
      return (0, oP.f)(IP, {
        adjust: PP => {
          vP(PP * dP)
        },
        setFraction: PP => {
          lP(100 * PP)
        },
        endDrag: () => {}
      }), (0, iP.jsxs)("div", {
        ref: IP,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": SP("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(GP),
        style: {
          "--split": `${GP}%`
        },
        onKeyDown: function(PP) {
          const JP = "ArrowLeft" === PP.key ? -dP : "ArrowRight" === PP.key ? dP : 0;
          0 !== JP && (PP.preventDefault(), vP(JP))
        },
        onPointerDown: PP => {
          wP.current = !0, PP.currentTarget.setPointerCapture(PP.pointerId), yP(PP)
        },
        onPointerMove: PP => {
          wP.current && yP(PP)
        },
        onPointerUp: () => {
          wP.current = !1
        },
        onPointerCancel: () => {
          wP.current = !1
        },
        children: [(0, iP.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: fP,
          width: gP,
          height: jP,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${RP})`
          }
        }), (0, iP.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, iP.jsx)("img", {
          className: "ShaderPackComparePack",
          src: RP,
          width: gP,
          height: jP,
          alt: "",
          draggable: !1
        }), (0, iP.jsx)(FP.c, {
          item: JP,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function BP(PP) {
      let {
        side: JP,
        onClick: RP,
        children: AP
      } = PP;
      return (0, iP.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${JP}`,
        onClick: RP,
        children: (0, iP.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: AP
        })
      })
    }
    var QP = RP(7075),
      CP = RP(1029),
      MP = RP(1161),
      UP = RP(5023);
    const tP = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function bP(PP) {
      const {
        userContext: JP
      } = (0, xP.e)(), [fP, sP] = (0, AP.useState)(null), [SP, GP] = (0, AP.useState)(!1), [lP, wP] = (0, AP.useState)(!1), [IP, gP] = (0, AP.useState)(null), jP = null === PP || void 0 === PP ? void 0 : PP.packId, vP = null === PP || void 0 === PP ? void 0 : PP.sourceHash;
      return (0, AP.useEffect)((() => {
        if (GP(!1), gP(null), void 0 === jP) return;
        let PP = !1;
        return Promise.all([(0, HP.hasUsableWebGpuAdapter)(), (0, UP.c)()]).then((JP => {
          let [RP, AP] = JP;
          var fP;
          PP || (sP(RP), GP((null === AP || void 0 === AP || null === (fP = AP.listing) || void 0 === fP ? void 0 : fP.packId) === jP && AP.listing.sourceHash === vP))
        })).catch((JP => {
          console.error("Failed to check whether this shader pack can be used", JP), PP || sP(!1)
        })), () => {
          PP = !0
        }
      }), [jP, vP]), {
        webGpuUsable: fP,
        inUse: SP,
        busy: lP,
        errorKey: IP,
        use: () => {
          null !== PP && async function(PP) {
            wP(!0), gP(null);
            try {
              const {
                installListedShaderPack: AP
              } = await Promise.all([RP.e(101), RP.e(164), RP.e(162), RP.e(337)]).then((() => RP(45042))), fP = await AP({
                packId: PP.packId,
                sourceHash: PP.sourceHash,
                name: PP.name,
                ownerName: PP.ownerName,
                description: PP.description
              });
              if ("failed" === fP.kind) return void gP(tP[fP.reason]);
              GP(!0), LP.e.recordShaderPackDownload(JP, PP.packId).catch((PP => {
                console.error("Failed to count a shader pack's download", PP)
              })), (0, QP.i)()
            } catch (AP) {
              console.error("Failed to use the shader pack", AP), gP("shaderPack:unexpectedError")
            } finally {
              wP(!1)
            }
          }(PP)
        }
      }
    }

    function VP(PP) {
      let {
        packUse: JP
      } = PP;
      const {
        t: RP
      } = (0, ZP.A)(), {
        webGpuUsable: AP,
        inUse: fP,
        busy: sP,
        errorKey: SP,
        use: GP
      } = JP, lP = (0, MP.e)(), wP = fP && !lP;
      return (0, iP.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, iP.jsxs)(gP.j, {
          disabled: !0 !== AP || fP || lP,
          loading: sP,
          onClick: GP,
          children: [(0, iP.jsx)(hP.b, {
            name: wP ? "check" : "download"
          }), " ", RP(wP ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), lP && (0, iP.jsx)("div", {
          className: "ShaderPackUseNote",
          children: RP("shaderPack:pausedOnIos")
        }), !lP && !1 === AP && (0, iP.jsx)("div", {
          className: "ShaderPackUseNote",
          children: RP((0, CP.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), SP && (0, iP.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: RP(SP)
        })]
      })
    }

    function EP() {
      var PP;
      const {
        t: JP
      } = (0, ZP.A)(), RP = (0, IP.useNavigatePreserveSearch)(), {
        packId: sP
      } = (0, fP.A)(), {
        userContext: SP,
        isUserContextUpdating: GP
      } = (0, xP.e)(), [jP, yP] = (0, AP.useState)(null), [zP, HP] = (0, AP.useState)(null), [nP, DP] = (0, AP.useState)(0), TP = (0, AP.useRef)(0);

      function hP() {
        var PP;
        null !== (PP = (0, IP.getPreviousLocation)()) && void 0 !== PP && PP.startsWith(YP.V) ? RP(-1) : RP(YP.V)
      }(0, pP.e)(hP), (0, cP.c)(), (0, AP.useEffect)((() => {
        if (GP || void 0 === sP) return;
        const PP = ++TP.current;
        HP(null), LP.e.getShaderPack(SP, sP).then((JP => {
          TP.current === PP && yP(JP)
        })).catch((JP => {
          TP.current === PP && (console.error("Failed to get the shader pack", JP), yP(null), HP({
            error: JP
          }))
        }))
      }), [sP, SP, GP, nP]);
      const aP = () => {
          DP((PP => PP + 1))
        },
        WP = (null === jP || void 0 === jP ? void 0 : jP.packId) === sP ? jP : null,
        OP = (0, cP.k)(),
        rP = bP(null !== (PP = null === WP || void 0 === WP ? void 0 : WP.live) && void 0 !== PP ? PP : null),
        XP = null !== WP && void 0 !== WP && WP.live ? (0, iP.jsx)(uP, {
          item: WP.live,
          favourites: OP,
          packUse: rP
        }) : null;
      return (0, iP.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== WP && (0, iP.jsx)(vP.b, {
          meta: (0, lP._)(WP.name)
        }), (0, iP.jsx)(gP.b, {
          onClick: hP,
          children: JP("shaderPackListing:backToPacks")
        }), null === WP && null === zP && (0, iP.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, iP.jsx)(wP.b, {})
        }), null !== zP && (0, iP.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, YP.s)(zP.error, JP, "shaderPackListing:loadPackFailed"), (0, iP.jsx)(gP.c, {
            onClick: aP,
            children: JP("general:tryAgain")
          })]
        }), null !== WP && null === zP && (0, iP.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, iP.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, iP.jsx)("h1", {
              className: "FullyFancyText",
              children: WP.name
            }), XP]
          }), WP.live && (0, iP.jsx)(qP, {
            item: WP.live
          }), WP.live && (0, iP.jsx)(PJ, {
            item: WP.live,
            ownerPreview: WP.ownerPreview,
            bloxdhubSlug: WP.bloxdhubSlug,
            actions: XP
          }), WP.owner && (0, iP.jsx)(mP, {
            details: WP,
            owner: WP.owner,
            onChanged: aP
          })]
        })]
      })
    }

    function uP(PP) {
      let {
        item: JP,
        favourites: RP,
        packUse: AP
      } = PP;
      const fP = RP.isFavourite(JP.packId);
      return (0, iP.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [HP.featureFlags.settings.canUseShaderPacks && (0, iP.jsx)(VP, {
          packUse: AP
        }), (0, iP.jsx)(gP.u, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            RP.toggle(JP.packId)
          },
          isLiked: !0 === fP,
          isLoading: null === fP
        })]
      })
    }

    function PJ(PP) {
      let {
        item: JP,
        ownerPreview: RP,
        bloxdhubSlug: AP,
        actions: fP
      } = PP;
      const {
        t: GP
      } = (0, ZP.A)(), lP = (0, zP.r)(), wP = null === AP ? null : (0, sP.d)(AP);
      return (0, iP.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [JP.description && (0, iP.jsx)("p", {
          className: "ShaderPackDescription",
          children: JP.description
        }), (0, iP.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== RP || null !== wP) && (0, iP.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== RP ? (0, iP.jsxs)(iP.Fragment, {
              children: [(0, iP.jsx)(yP.f, {
                playerSocialPreview: RP,
                showLocation: !1,
                linkToProfile: !0
              }), null !== wP && (0, iP.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: wP,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, iP.jsx)("img", {
                  src: nP,
                  alt: sP.b
                })
              })]
            }) : (0, iP.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: wP,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [sP.b, (0, iP.jsx)("img", {
                src: nP,
                alt: ""
              })]
            })
          }), YP.v.filter((PP => JP.features.includes(PP))).map((PP => (0, iP.jsx)(IP.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, YP.I)(PP),
            children: GP(YP.L[PP])
          }, PP)))]
        }), fP, (0, iP.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, iP.jsxs)("div", {
            children: [(0, iP.jsx)("dt", {
              children: GP("shaderPackListing:downloads")
            }), (0, iP.jsx)("dd", {
              children: (0, SP.X)(JP.downloads)
            })]
          }), (0, iP.jsx)(JJ, {
            label: GP("shaderPackListing:updated"),
            time: JP.listedUpdatedAt,
            now: lP
          }), (0, iP.jsx)(JJ, {
            label: GP("shaderPackListing:created"),
            time: JP.publishedAt,
            now: lP
          }), null !== JP.gpuCost && (0, iP.jsxs)("div", {
            children: [(0, iP.jsx)("dt", {
              children: GP("shaderPackListing:lag")
            }), (0, iP.jsx)("dd", {
              children: GP("shaderPackListing:lagPercent", {
                percent: String((0, YP.R)(JP.gpuCost))
              })
            })]
          }), (0, iP.jsxs)("div", {
            children: [(0, iP.jsx)("dt", {
              children: GP("shaderPackListing:size")
            }), (0, iP.jsx)("dd", {
              children: GP("shaderPackListing:sizeValue", {
                kilobytes: String((0, YP.N)(JP.sourceBytes))
              })
            })]
          }), (0, iP.jsxs)("div", {
            children: [(0, iP.jsx)("dt", {
              children: GP("shaderPackListing:files")
            }), (0, iP.jsx)("dd", {
              children: JP.fileCount
            })]
          })]
        })]
      })
    }

    function JJ(PP) {
      let {
        label: JP,
        time: RP,
        now: AP
      } = PP;
      const {
        t: fP,
        selectedLanguage: sP
      } = (0, ZP.A)(), SP = new Date(RP);
      let lP = SP.toLocaleDateString();
      if (AP - RP <= 30 * GP.g) {
        const PP = (0, ZP.o)(sP.code, "shaderPackListing:timeAgo");
        lP = fP("shaderPackListing:timeAgo", {
          time: (0, GP.kb)(PP, RP, AP)
        })
      }
      return (0, iP.jsx)(jP.g, {
        tooltipInner: SP.toLocaleString(),
        children: (0, iP.jsxs)("div", {
          children: [(0, iP.jsx)("dt", {
            children: JP
          }), (0, iP.jsx)("dd", {
            children: lP
          })]
        })
      })
    }
  },
  8660: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(1536);

    function GP(PP) {
      let {
        item: JP,
        className: RP
      } = PP;
      const {
        t: AP
      } = (0, sP.A)();
      return null === JP.renderId || JP.previewsOutdated ? (0, SP.jsx)("div", {
        className: fP()("ShaderPackPreviewsNotice", RP),
        children: (0, SP.jsx)("span", {
          children: AP(null === JP.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8675: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(8653),
      SP = RP(1442),
      GP = RP(8646),
      lP = RP(1536);

    function wP(PP) {
      let {
        selected: JP,
        onSelect: RP,
        imageUrl: AP
      } = PP;
      const {
        t: wP
      } = (0, SP.A)();
      return (0, lP.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: sP.K.map((PP => {
          const sP = AP(PP);
          return (0, lP.jsxs)("button", {
            type: "button",
            "aria-pressed": PP === JP,
            className: fP()("ShaderPackViewOption", {
              Selected: PP === JP
            }),
            onClick: () => {
              RP(PP)
            },
            children: [null !== sP && (0, lP.jsx)("img", {
              src: sP,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, lP.jsx)("span", {
              className: "SmallTextBold",
              children: wP(GP.ab[PP])
            })]
          }, PP)
        }))
      })
    }
  },
  7105: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      f: () => SP
    });
    var AP = RP(71);
    const fP = new WeakMap,
      sP = PP => {
        var JP;
        const RP = PP.closest("[data-pad-slider]");
        return RP && null !== (JP = fP.get(RP)) && void 0 !== JP ? JP : null
      },
      SP = (PP, JP) => {
        const RP = (0, AP.useRef)(JP);
        RP.current = JP, (0, AP.useEffect)((() => {
          if (PP.current) return ((PP, JP) => (fP.set(PP, JP), () => {
            fP.get(PP) === JP && fP.delete(PP)
          }))(PP.current, {
            adjust: PP => {
              RP.current.adjust(PP)
            },
            setFraction: PP => {
              RP.current.setFraction(PP)
            },
            endDrag: () => {
              RP.current.endDrag()
            }
          })
        }), [PP])
      }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);