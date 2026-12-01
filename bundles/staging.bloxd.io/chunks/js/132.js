export const id = 132;
export const ids = [132];
export const modules = {
  6159: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => de,
      h: () => Se,
      j: () => me,
      k: () => Ze
    });
    var Be = Pe(59),
      fe = Pe(6164),
      Ee = Pe(5298),
      Ne = Pe(1617),
      Qe = Pe(4410),
      Fe = Pe(1251),
      ge = Pe.n(Fe),
      Ue = Pe(1605),
      Ke = Pe(2034),
      ke = Pe(6189),
      ie = Pe(1456);

    function de(ee) {
      let {
        label: Me,
        onClick: Pe,
        checked: Be,
        circleInfoText: fe,
        className: Qe,
        disabled: Fe,
        note: Ue
      } = ee;
      return (0, ie.jsxs)("div", {
        "aria-disabled": Fe || void 0,
        "data-pad-focusable": !0,
        className: ge()("SettingBox CheckboxContainer", {
          [Qe]: Qe,
          SettingBoxDisabled: Fe
        }),
        onClick: () => {
          Fe || Pe(!Be)
        },
        children: [(0, ie.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, ie.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, ie.jsx)(Ee.b, {
              className: "SettingsCheckbox",
              checked: Be,
              disabled: Fe,
              onChange: () => {}
            })
          }), (0, ie.jsxs)("div", {
            className: "CheckboxText",
            children: [Me, fe && (0, ie.jsx)("span", {
              onClick: ee => ee.stopPropagation(),
              children: (0, ie.jsx)(Ne.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: fe
              })
            })]
          })]
        }), Ue && (0, ie.jsx)("div", {
          className: "SettingNote",
          children: Ue
        })]
      })
    }

    function me(ee) {
      let {
        name: Me,
        onChange: Pe,
        min: fe,
        max: Ee,
        step: Qe,
        initValue: Fe,
        circleInfoText: Ue,
        format: Ke,
        className: ke,
        padStep: de,
        disabled: me = !1,
        selectableMax: Oe,
        cappedNote: Re,
        note: Ze,
        onChangeComplete: Se,
        labelAction: re
      } = ee;
      const [Ie, De] = (0, Be.useState)(Fe), be = (0, Be.useRef)(Fe);
      (0, Be.useEffect)((() => {
        be.current = Fe, De(Fe)
      }), [Fe]);
      const ve = void 0 !== Oe && Oe < Ee,
        ne = ve ? {
          "--slider-selectable": (Oe - fe) / (Ee - fe)
        } : void 0,
        Ae = ve && Re ? Re : Ze,
        ae = (0, ie.jsxs)("div", {
          className: "SliderText",
          children: [`${Me}: ${Ke?Ke(Ie):Ie}`, Ue && (0, ie.jsx)(Ne.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ue
          })]
        });
      return (0, ie.jsxs)("div", {
        className: ge()("SettingBox SettingsSliderDiv", {
          [ke]: ke,
          SettingBoxDisabled: me,
          SliderCapped: ve
        }),
        style: ne,
        children: [void 0 === re && ae, void 0 !== re && (0, ie.jsxs)("div", {
          className: "SliderHeader",
          children: [ae, re]
        }), (0, ie.jsx)("div", {
          className: "SliderDiv",
          children: (0, ie.jsx)(ue, {
            value: Ie,
            min: fe,
            max: Ee,
            step: Qe,
            onChange: ee => {
              if (ve && ee >= Oe && Ie === Oe) return;
              const Me = ve ? Math.min(ee, Oe) : ee;
              be.current = Me, De(Me), Pe(Me)
            },
            onChangeComplete: Se && (() => {
              Se(be.current)
            }),
            format: Ke,
            padStep: de,
            disabled: me
          })
        }), Ae && (0, ie.jsx)("div", {
          className: "SettingNote",
          children: Ae
        })]
      })
    }
    const Oe = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Re(ee) {
      var Me;
      return (null !== (Me = String(ee).split(".")[1]) && void 0 !== Me ? Me : "").length
    }

    function ue(ee) {
      let {
        value: Me,
        min: Pe,
        max: Ee,
        step: Ne,
        onChange: Qe,
        orientation: Fe,
        reverse: ge,
        setIsChanging: Ue,
        tooltip: Ke,
        labels: de,
        handleLabel: me,
        format: ue,
        onChangeStart: Ze,
        onChangeComplete: Se,
        padStep: re,
        disabled: Ie = !1
      } = ee;
      const De = (0, Be.useRef)(null),
        be = (0, Be.useRef)(null);
      (0, Be.useLayoutEffect)((() => {
        var ee, Me, Pe;
        const Be = null !== (ee = null === (Me = De.current) || void 0 === Me ? void 0 : Me.querySelector(".rangeslider")) && void 0 !== ee ? ee : null;
        null === Be || void 0 === Be || Be.setAttribute("data-pad-slider", ""), null === Be || void 0 === Be || Be.setAttribute("data-pad-focusable", ""), null === Be || void 0 === Be || null === (Pe = Be.querySelector(".rangeslider__handle")) || void 0 === Pe || Pe.setAttribute("data-pad-slider-handle", ""), be.current = Be
      }), []), (0, Be.useLayoutEffect)((() => {
        var ee, Me;
        Ie ? null === (ee = be.current) || void 0 === ee || ee.setAttribute("aria-disabled", "true") : null === (Me = be.current) || void 0 === Me || Me.removeAttribute("aria-disabled")
      }), [Ie]);
      const ve = Math.max(Re(Ne), Re(Pe)),
        ne = ee => {
          if (ee >= Ee) return Ee;
          if (ee <= Pe) return Pe;
          const Me = Number((Math.round((ee - Pe) / Ne) * Ne + Pe).toFixed(ve));
          return Math.min(Ee, Math.max(Pe, Me))
        },
        Ae = (0, Be.useRef)(Se);
      Ae.current = Se, (0, Be.useEffect)((() => {
        const ee = De.current;
        if (!ee) return;
        const Me = ee => {
          var Me;
          Oe.has(ee.key) && (null === (Me = Ae.current) || void 0 === Me || Me.call(Ae))
        };
        return ee.addEventListener("keyup", Me), () => {
          ee.removeEventListener("keyup", Me)
        }
      }), []);
      const ae = (0, Be.useRef)(null),
        oe = (0, Be.useRef)((() => {}));
      oe.current = () => {
        null === Ue || void 0 === Ue || Ue(!1), null === Se || void 0 === Se || Se()
      }, (0, Be.useLayoutEffect)((() => {
        const ee = ae.current,
          Me = De.current;
        let Pe = !1;
        const Be = () => {
            ee.state.active && ee.handleEnd()
          },
          fe = ee => {
            Pe = Array.from(ee.touches).some((ee => ee.target instanceof Node && Me.contains(ee.target))), "touchcancel" !== ee.type || Pe || Be()
          },
          Ee = () => {
            Pe || document.hasFocus() || Be()
          },
          Ne = ee => {
            Pe || ee.buttons !== 1 << [0, 2, 1][ee.button] || Be()
          };
        return Me.addEventListener("touchstart", fe, !0), Me.addEventListener("touchend", fe, !0), Me.addEventListener("touchcancel", fe, !0), window.addEventListener("blur", Ee), document.addEventListener("mousedown", Ne, !0), () => {
          Me.removeEventListener("touchstart", fe, !0), Me.removeEventListener("touchend", fe, !0), Me.removeEventListener("touchcancel", fe, !0), window.removeEventListener("blur", Ee), document.removeEventListener("mousedown", Ne, !0), document.removeEventListener("mousemove", ee.handleDrag), document.removeEventListener("mouseup", ee.handleEnd), ee.state.active && oe.current()
        }
      }), []);
      const we = (0, Be.useRef)(!1);
      return (0, ke.g)(be, {
        adjust: ee => {
          if (Ie) return;
          const Be = null !== re && void 0 !== re ? re : Math.max(Ne, Math.round((Ee - Pe) / 20 / Ne) * Ne),
            fe = ne(Me + ee * Be * (ge ? -1 : 1));
          fe !== Me && (null === Ze || void 0 === Ze || Ze(), Qe(fe), null === Se || void 0 === Se || Se())
        },
        setFraction: ee => {
          if (Ie) return;
          const Be = ne(Pe + (ge ? 1 - ee : ee) * (Ee - Pe));
          Be !== Me && (we.current || (we.current = !0, null === Ze || void 0 === Ze || Ze()), Qe(Be))
        },
        endDrag: () => {
          we.current && (we.current = !1, null === Se || void 0 === Se || Se())
        }
      }), (0, ie.jsx)("div", {
        ref: De,
        style: {
          display: "contents"
        },
        children: (0, ie.jsx)(fe.c, {
          ref: ae,
          value: Me,
          min: Pe,
          max: Ee,
          step: Ne,
          onChange: (ee, Me) => {
            if ("keydown" !== Me.type) {
              if ("mousemove" === Me.type && 0 === Me.buttons) return void ae.current.handleEnd();
              if (ae.current.state.limit <= 0) return
            }
            Qe(ne(ee))
          },
          orientation: Fe,
          reverse: ge,
          tooltip: Ke,
          labels: de,
          handleLabel: me,
          format: ue,
          onChangeStart: () => {
            null === Ze || void 0 === Ze || Ze(), null === Ue || void 0 === Ue || Ue(!0)
          },
          onChangeComplete: () => {
            oe.current()
          }
        })
      })
    }
    async function Ze() {
      const ee = Ue.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ee.getResult() && (0, Ke.reloadBloxd)()
    }

    function Se(ee) {
      let {
        label: Me,
        options: Pe,
        value: Be,
        onChange: fe,
        circleInfoText: Ee
      } = ee;
      return (0, ie.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, ie.jsxs)("div", {
          className: "SliderText",
          children: [Me, Ee && (0, ie.jsx)(Ne.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ee
          })]
        }), (0, ie.jsx)(Qe.d, {
          ariaLabel: Me,
          options: Pe,
          value: Be,
          onChange: fe
        })]
      })
    }
  },
  7865: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => se
    });
    var Be = Pe(59),
      fe = Pe(1780),
      Ee = Pe(7765),
      Ne = Pe(1394),
      Qe = Pe(349),
      Fe = Pe(1802),
      ge = Pe(1576),
      Ue = Pe(1769),
      Ke = Pe(1702),
      ke = Pe(1617),
      ie = Pe(1875),
      de = Pe(3820),
      me = Pe(3950),
      Oe = Pe(5539),
      Re = Pe(1272),
      ue = Pe(1754),
      Ze = Pe(105),
      Se = Pe(1355);
    const re = Pe.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Ie = Pe(1251),
      De = Pe.n(Ie),
      be = Pe(1585),
      ve = Pe(1605),
      ne = Pe(7763),
      Ae = Pe(1456);
    const ae = (0, Be.lazy)((() => Promise.all([Pe.e(126), Pe.e(95), Pe.e(158), Pe.e(155), Pe.e(133)]).then((() => Pe(7798))).then((ee => ({
      default: ee.ShaderPackPublishForm
    })))));

    function oe(ee) {
      let {
        details: Me,
        owner: Pe,
        onChanged: fe
      } = ee;
      const {
        t: Ne
      } = (0, Se.A)(), Qe = (0, Ue.useNavigatePreserveSearch)(), {
        userContext: Fe
      } = (0, Re.c)(), [ke, ie] = (0, Be.useState)(!1), [de, me] = (0, Be.useState)(null), [Oe, Ze] = (0, Be.useState)(!1), {
        packId: re,
        name: Ie,
        description: oe,
        live: we
      } = Me;
      async function Je(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
        ie(!0), me(null);
        try {
          await ee(), Me()
        } catch (Pe) {
          console.error("Failed to change a shader pack", Pe), me((0, ne.u)(Pe, Ne, "shaderPackListing:ownerActionFailed"))
        } finally {
          ie(!1)
        }
      }
      const Xe = (0, ne.r)(Fe);
      return (0, Ae.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Ae.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Ne("general:manage")
        }), (0, ne.V)(Pe, !(null === we || void 0 === we || !we.renderId), Date.now(), Ne).map((ee => (0, Ae.jsxs)("div", {
          className: De()("ShaderPackOwnerNotice", {
            Warning: "warning" === ee.tone
          }),
          children: [(0, Ae.jsx)(be.c, {
            name: "warning" === ee.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Ae.jsxs)("div", {
            children: [ee.text, ee.detail && (0, Ae.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ee.detail
            })]
          })]
        }, ee.text))), Me.ban && (0, Ae.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Ae.jsx)(be.c, {
            name: "ban"
          }), (0, Ae.jsxs)("div", {
            children: ["Banned by ", Me.ban.byName, " on ", new Date(Me.ban.at).toLocaleString()]
          })]
        }), de && (0, Ae.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: de
        }), (0, Ae.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Ae.jsxs)(Ke.S, {
            disabled: ke,
            onClick: () => {
              !async function() {
                const ee = await ve.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Ie,
                  maxLength: Ee.F,
                  submitText: "general:save",
                  validate: ee => ee.trim().length < Ee.I ? Ne("shaderPackListing:nameTooShort", {
                    min: String(Ee.I)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ee && "submit" === (null === ee || void 0 === ee ? void 0 : ee.type) && ee.value.trim() !== Ie && await Je((() => ue.e.updateShaderPack(Fe, {
                  packId: re,
                  name: ee.value.trim()
                })))
              }()
            },
            children: [(0, Ae.jsx)(be.c, {
              name: "pen"
            }), " ", Ne("shaderPackListing:rename")]
          }), (0, Ae.jsxs)(Ke.S, {
            disabled: ke,
            onClick: () => {
              !async function() {
                const ee = await ve.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: oe,
                  maxLength: Ee.x,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ee && "submit" === (null === ee || void 0 === ee ? void 0 : ee.type) && ee.value.trim() !== oe && await Je((() => ue.e.updateShaderPack(Fe, {
                  packId: re,
                  description: ee.value.trim()
                })))
              }()
            },
            children: [(0, Ae.jsx)(be.c, {
              name: "file-lines"
            }), " ", Ne("shaderPackListing:editDescription")]
          }), (0, Ae.jsxs)(Ke.S, {
            disabled: ke || Pe.isBanned && !Pe.listed,
            onClick: () => {
              Je((() => ue.e.updateShaderPack(Fe, {
                packId: re,
                listed: !Pe.listed
              })))
            },
            children: [(0, Ae.jsx)(be.c, {
              name: Pe.listed ? "eye-slash" : "eye"
            }), " ", Ne(Pe.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Pe.isBanned && (0, Ae.jsxs)(Ke.h, {
            disabled: ke,
            onClick: () => {
              Ze(!Oe)
            },
            children: [(0, Ae.jsx)(be.c, {
              name: "upload"
            }), " ", Ne("shaderPackListing:uploadVersion")]
          }), (0, Ae.jsxs)(Ke.O, {
            disabled: ke || Pe.isBanned,
            onClick: () => {
              !async function() {
                !0 === await ve.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Je((() => ue.e.deleteShaderPack(Fe, re)), (() => {
                  Qe(`${ne.U}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Ae.jsx)(be.c, {
              name: "trash-can"
            }), " ", Ne("general:delete")]
          }), Xe && (0, Ae.jsxs)(Ke.O, {
            disabled: ke,
            onClick: () => {
              Je((() => ue.e.setShaderPackBanned(Fe, re, !Pe.isBanned)))
            },
            children: [(0, Ae.jsx)(be.c, {
              name: Pe.isBanned ? "circle-check" : "ban"
            }), " ", Pe.isBanned ? "Unban" : "Ban"]
          })]
        }), Oe && (0, Ae.jsx)(Be.Suspense, {
          fallback: (0, Ae.jsx)(ge.d, {}),
          children: (0, Ae.jsx)(ae, {
            existing: {
              packId: re,
              name: Ie,
              description: oe
            },
            onPublished: () => {
              Ze(!1), fe()
            }
          })
        })]
      })
    }
    var we = Pe(80),
      Je = Pe(2239),
      Xe = Pe(1442),
      le = Pe(6189),
      Ge = Pe(1363),
      Ve = Pe(7775),
      ye = Pe(7770),
      Le = Pe(7788);

    function Ce(ee) {
      let {
        item: Me
      } = ee;
      const {
        t: Pe
      } = (0, Se.A)(), [fe] = (0, Ve.g)(), [Ne, Qe] = (0, Be.useState)(fe), [Fe, ge] = (0, Be.useState)(!1), [Ue, Ke] = (0, Be.useState)(!1), {
        s3Url: ke
      } = Ge.clientSideServerUrls, {
        width: ie,
        height: de
      } = Ee.B.large, me = (0, Ee.D)(ke, Me, Ne, "large"), {
        renderVersion: Oe
      } = Me;
      return (0, Ae.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Ae.jsx)(Le.e, {
          selected: Ne,
          onSelect: ee => {
            Qe(ee), ge(!1)
          },
          imageUrl: ee => (0, Ee.D)(ke, Me, ee, "thumb")
        }), (0, Ae.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Fe && (0, Ae.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Oe ? void 0 : Pe("shaderPackListing:fullSize"),
            disabled: null === Oe,
            onClick: () => {
              Ke(!0)
            },
            children: [(0, Ae.jsx)("img", {
              src: me,
              width: ie,
              height: de,
              alt: Pe(ne.eb[Ne]),
              draggable: !1
            }), (0, Ae.jsx)(ye.d, {
              item: Me
            })]
          }), !Fe && null !== Oe && (0, Ae.jsxs)(xe, {
            side: "Right",
            onClick: () => {
              ge(!0)
            },
            children: [(0, Ae.jsx)(be.c, {
              name: "arrows-left-right"
            }), " ", Pe("shaderPackListing:compare")]
          }), Fe && null !== Oe && (0, Ae.jsx)(Te, {
            item: Me,
            packUrl: me,
            baselineUrl: (0, Ee.u)(ke, Oe, Ne, "large")
          }), Fe && (0, Ae.jsx)(xe, {
            side: "Left",
            onClick: () => {
              ge(!1)
            },
            children: Pe("shaderPackListing:withPack")
          }), Fe && (0, Ae.jsx)(xe, {
            side: "Right",
            onClick: () => {
              ge(!1)
            },
            children: Pe("shaderPackListing:withoutPack")
          })]
        }), Ue && (0, Ae.jsx)(We, {
          fullUrl: (0, Ee.D)(ke, Me, Ne, "full"),
          largeUrl: me,
          alt: Pe(ne.eb[Ne]),
          onClose: () => {
            Ke(!1)
          }
        })]
      })
    }

    function We(ee) {
      let {
        fullUrl: Me,
        largeUrl: Pe,
        alt: fe,
        onClose: Ee
      } = ee;
      const Ne = (0, Be.useRef)(null);
      return (0, Xe.y)("popup", Ne, Ee), (0, Be.useEffect)((() => {
        function ee(ee) {
          "Escape" === ee.key && (ee.stopPropagation(), Ee())
        }
        return window.addEventListener("keydown", ee, !0), () => {
          window.removeEventListener("keydown", ee, !0)
        }
      }), [Ee]), (0, we.createPortal)((0, Ae.jsxs)("div", {
        ref: Ne,
        className: "ShaderPackFullSize",
        onClick: Ee,
        children: [(0, Ae.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Me,
          alt: fe,
          draggable: !1,
          style: {
            backgroundImage: `url(${Pe})`
          }
        }), (0, Ae.jsx)(Ke.n, {
          className: "ShaderPackFullSizeClose",
          onClick: Ee
        })]
      }), document.body)
    }
    const Ye = 5;

    function Te(ee) {
      let {
        item: Me,
        packUrl: Pe,
        baselineUrl: fe
      } = ee;
      const {
        t: Ne
      } = (0, Se.A)(), [Qe, Fe] = (0, Be.useState)(50), ge = (0, Be.useRef)(!1), Ue = (0, Be.useRef)(null), {
        width: Ke,
        height: ke
      } = Ee.B.large;

      function ie(ee) {
        Fe((Me => (0, Je.f)(Me + ee, 0, 100)))
      }

      function de(ee) {
        const Me = ee.currentTarget.getBoundingClientRect();
        Fe((0, Je.f)((ee.clientX - Me.left) / Me.width * 100, 0, 100))
      }
      return (0, le.g)(Ue, {
        adjust: ee => {
          ie(ee * Ye)
        },
        setFraction: ee => {
          Fe(100 * ee)
        },
        endDrag: () => {}
      }), (0, Ae.jsxs)("div", {
        ref: Ue,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Ne("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Qe),
        style: {
          "--split": `${Qe}%`
        },
        onKeyDown: function(ee) {
          const Me = "ArrowLeft" === ee.key ? -Ye : "ArrowRight" === ee.key ? Ye : 0;
          0 !== Me && (ee.preventDefault(), ie(Me))
        },
        onPointerDown: ee => {
          ge.current = !0, ee.currentTarget.setPointerCapture(ee.pointerId), de(ee)
        },
        onPointerMove: ee => {
          ge.current && de(ee)
        },
        onPointerUp: () => {
          ge.current = !1
        },
        onPointerCancel: () => {
          ge.current = !1
        },
        children: [(0, Ae.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: fe,
          width: Ke,
          height: ke,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Pe})`
          }
        }), (0, Ae.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Ae.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Pe,
          width: Ke,
          height: ke,
          alt: "",
          draggable: !1
        }), (0, Ae.jsx)(ye.d, {
          item: Me,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function xe(ee) {
      let {
        side: Me,
        onClick: Pe,
        children: Be
      } = ee;
      return (0, Ae.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Me}`,
        onClick: Pe,
        children: (0, Ae.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Be
        })
      })
    }
    var He = Pe(6159),
      qe = Pe(333),
      ze = Pe(4074);
    const pe = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function ce(ee) {
      const {
        userContext: Me
      } = (0, Re.c)(), [fe, Ee] = (0, Be.useState)(null), [Ne, Qe] = (0, Be.useState)(!1), [Fe, ge] = (0, Be.useState)(!1), [Ue, Ke] = (0, Be.useState)(null), ke = null === ee || void 0 === ee ? void 0 : ee.packId, ie = null === ee || void 0 === ee ? void 0 : ee.sourceHash;
      return (0, Be.useEffect)((() => {
        if (Qe(!1), Ke(null), void 0 === ke) return;
        let ee = !1;
        return Promise.all([(0, Ze.hasUsableWebGpuAdapter)(), (0, ze.g)()]).then((Me => {
          let [Pe, Be] = Me;
          var fe;
          ee || (Ee(Pe), Qe((null === Be || void 0 === Be || null === (fe = Be.listing) || void 0 === fe ? void 0 : fe.packId) === ke && Be.listing.sourceHash === ie))
        })).catch((Me => {
          console.error("Failed to check whether this shader pack can be used", Me), ee || Ee(!1)
        })), () => {
          ee = !0
        }
      }), [ke, ie]), {
        webGpuUsable: fe,
        inUse: Ne,
        busy: Fe,
        errorKey: Ue,
        use: () => {
          null !== ee && async function(ee) {
            ge(!0), Ke(null);
            try {
              const {
                installListedShaderPack: Be
              } = await Promise.all([Pe.e(95), Pe.e(158), Pe.e(162)]).then((() => Pe(43506))), fe = await Be({
                packId: ee.packId,
                sourceHash: ee.sourceHash,
                name: ee.name,
                ownerName: ee.ownerName,
                description: ee.description
              });
              if ("failed" === fe.kind) return void Ke(pe[fe.reason]);
              Qe(!0), ue.e.recordShaderPackDownload(Me, ee.packId).catch((ee => {
                console.error("Failed to count a shader pack's download", ee)
              })), (0, He.k)()
            } catch (Be) {
              console.error("Failed to use the shader pack", Be), Ke("shaderPack:unexpectedError")
            } finally {
              ge(!1)
            }
          }(ee)
        }
      }
    }

    function je(ee) {
      let {
        packUse: Me
      } = ee;
      const {
        t: Pe
      } = (0, Se.A)(), {
        webGpuUsable: Be,
        inUse: fe,
        busy: Ee,
        errorKey: Ne,
        use: Qe
      } = Me;
      return (0, Ae.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Ae.jsxs)(Ke.o, {
          disabled: !0 !== Be || fe,
          loading: Ee,
          onClick: Qe,
          children: [(0, Ae.jsx)(be.c, {
            name: fe ? "check" : "download"
          }), " ", Pe(fe ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), !1 === Be && (0, Ae.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Pe((0, qe.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Ne && (0, Ae.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Pe(Ne)
        })]
      })
    }

    function se() {
      var ee;
      const {
        t: Me
      } = (0, Se.A)(), Pe = (0, Ue.useNavigatePreserveSearch)(), {
        packId: Ee
      } = (0, fe.A)(), {
        userContext: Ne,
        isUserContextUpdating: Qe
      } = (0, Re.c)(), [ke, de] = (0, Be.useState)(null), [me, Ze] = (0, Be.useState)(null), [re, Ie] = (0, Be.useState)(0), De = (0, Be.useRef)(0);

      function be() {
        var ee;
        null !== (ee = (0, Ue.getPreviousLocation)()) && void 0 !== ee && ee.startsWith(ne.U) ? Pe(-1) : Pe(ne.U)
      }(0, Oe.d)(be), (0, Ve.c)(), (0, Be.useEffect)((() => {
        if (Qe || void 0 === Ee) return;
        const ee = ++De.current;
        Ze(null), ue.e.getShaderPack(Ne, Ee).then((Me => {
          De.current === ee && de(Me)
        })).catch((Me => {
          De.current === ee && (console.error("Failed to get the shader pack", Me), de(null), Ze({
            error: Me
          }))
        }))
      }), [Ee, Ne, Qe, re]);
      const ve = () => {
          Ie((ee => ee + 1))
        },
        ae = (null === ke || void 0 === ke ? void 0 : ke.packId) === Ee ? ke : null,
        we = (0, Ve.j)(),
        Je = ce(null !== (ee = null === ae || void 0 === ae ? void 0 : ae.live) && void 0 !== ee ? ee : null),
        Xe = null !== ae && void 0 !== ae && ae.live ? (0, Ae.jsx)(he, {
          item: ae.live,
          favourites: we,
          packUse: Je
        }) : null;
      return (0, Ae.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== ae && (0, Ae.jsx)(ie.d, {
          meta: (0, Fe.Y)(ae.name)
        }), (0, Ae.jsx)(Ke.e, {
          onClick: be,
          children: Me("shaderPackListing:backToPacks")
        }), null === ae && null === me && (0, Ae.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Ae.jsx)(ge.d, {})
        }), null !== me && (0, Ae.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, ne.u)(me.error, Me, "shaderPackListing:loadPackFailed"), (0, Ae.jsx)(Ke.h, {
            onClick: ve,
            children: Me("general:tryAgain")
          })]
        }), null !== ae && null === me && (0, Ae.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Ae.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Ae.jsx)("h1", {
              className: "FullyFancyText",
              children: ae.name
            }), Xe]
          }), ae.live && (0, Ae.jsx)(Ce, {
            item: ae.live
          }), ae.live && (0, Ae.jsx)(te, {
            item: ae.live,
            ownerPreview: ae.ownerPreview,
            bloxdhubSlug: ae.bloxdhubSlug,
            actions: Xe
          }), ae.owner && (0, Ae.jsx)(oe, {
            details: ae,
            owner: ae.owner,
            onChanged: ve
          })]
        })]
      })
    }

    function he(ee) {
      let {
        item: Me,
        favourites: Pe,
        packUse: Be
      } = ee;
      const fe = Pe.isFavourite(Me.packId);
      return (0, Ae.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Ze.featureFlags.settings.canUseShaderPacks && (0, Ae.jsx)(je, {
          packUse: Be
        }), (0, Ae.jsx)(Ke.B, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Pe.toggle(Me.packId)
          },
          isLiked: !0 === fe,
          isLoading: null === fe
        })]
      })
    }

    function te(ee) {
      let {
        item: Me,
        ownerPreview: Pe,
        bloxdhubSlug: Be,
        actions: fe
      } = ee;
      const {
        t: Qe
      } = (0, Se.A)(), Fe = (0, me.o)(), ge = null === Be ? null : (0, Ee.h)(Be);
      return (0, Ae.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Me.description && (0, Ae.jsx)("p", {
          className: "ShaderPackDescription",
          children: Me.description
        }), (0, Ae.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Pe || null !== ge) && (0, Ae.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Pe ? (0, Ae.jsxs)(Ae.Fragment, {
              children: [(0, Ae.jsx)(de.f, {
                playerSocialPreview: Pe,
                showLocation: !1,
                linkToProfile: !0
              }), null !== ge && (0, Ae.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: ge,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Ae.jsx)("img", {
                  src: re,
                  alt: Ee.e
                })
              })]
            }) : (0, Ae.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: ge,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Ee.e, (0, Ae.jsx)("img", {
                src: re,
                alt: ""
              })]
            })
          }), ne.w.filter((ee => Me.features.includes(ee))).map((ee => (0, Ae.jsx)(Ue.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, ne.K)(ee),
            children: Qe(ne.L[ee])
          }, ee)))]
        }), fe, (0, Ae.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Ae.jsxs)("div", {
            children: [(0, Ae.jsx)("dt", {
              children: Qe("shaderPackListing:downloads")
            }), (0, Ae.jsx)("dd", {
              children: (0, Ne.F)(Me.downloads)
            })]
          }), (0, Ae.jsx)(eM, {
            label: Qe("shaderPackListing:updated"),
            time: Me.listedUpdatedAt,
            now: Fe
          }), (0, Ae.jsx)(eM, {
            label: Qe("shaderPackListing:created"),
            time: Me.publishedAt,
            now: Fe
          }), null !== Me.gpuCost && (0, Ae.jsxs)("div", {
            children: [(0, Ae.jsx)("dt", {
              children: Qe("shaderPackListing:lag")
            }), (0, Ae.jsx)("dd", {
              children: Qe("shaderPackListing:lagPercent", {
                percent: String((0, ne.Q)(Me.gpuCost))
              })
            })]
          }), (0, Ae.jsxs)("div", {
            children: [(0, Ae.jsx)("dt", {
              children: Qe("shaderPackListing:size")
            }), (0, Ae.jsx)("dd", {
              children: Qe("shaderPackListing:sizeValue", {
                kilobytes: String((0, ne.M)(Me.sourceBytes))
              })
            })]
          }), (0, Ae.jsxs)("div", {
            children: [(0, Ae.jsx)("dt", {
              children: Qe("shaderPackListing:files")
            }), (0, Ae.jsx)("dd", {
              children: Me.fileCount
            })]
          })]
        })]
      })
    }

    function eM(ee) {
      let {
        label: Me,
        time: Pe,
        now: Be
      } = ee;
      const {
        t: fe,
        selectedLanguage: Ee
      } = (0, Se.A)(), Ne = new Date(Pe);
      let Fe = Ne.toLocaleDateString();
      if (Be - Pe <= 30 * Qe.e) {
        const ee = (0, Se.j)(Ee.code, "shaderPackListing:timeAgo");
        Fe = fe("shaderPackListing:timeAgo", {
          time: (0, Qe.bb)(ee, Pe, Be)
        })
      }
      return (0, Ae.jsx)(ke.g, {
        tooltipInner: Ne.toLocaleString(),
        children: (0, Ae.jsxs)("div", {
          children: [(0, Ae.jsx)("dt", {
            children: Me
          }), (0, Ae.jsx)("dd", {
            children: Fe
          })]
        })
      })
    }
  },
  6189: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => Ne
    });
    var Be = Pe(59);
    const fe = new WeakMap,
      Ee = ee => {
        var Me;
        const Pe = ee.closest("[data-pad-slider]");
        return Pe && null !== (Me = fe.get(Pe)) && void 0 !== Me ? Me : null
      },
      Ne = (ee, Me) => {
        const Pe = (0, Be.useRef)(Me);
        Pe.current = Me, (0, Be.useEffect)((() => {
          if (ee.current) return ((ee, Me) => (fe.set(ee, Me), () => {
            fe.get(ee) === Me && fe.delete(ee)
          }))(ee.current, {
            adjust: ee => {
              Pe.current.adjust(ee)
            },
            setFraction: ee => {
              Pe.current.setFraction(ee)
            },
            endDrag: () => {
              Pe.current.endDrag()
            }
          })
        }), [ee])
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);