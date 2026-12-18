export const id = 195;
export const ids = [195];
export const modules = {
  10286: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => He,
      e: () => Ze,
      i: () => Xe,
      m: () => Se
    });
    var Me = Ne(64),
      qe = Ne(10293),
      ye = Ne(6840),
      Ye = Ne(1847),
      te = Ne(5060),
      le = Ne(1373),
      se = Ne.n(le),
      Qe = Ne(23),
      xe = Ne(2197),
      Re = Ne(1834),
      Le = Ne(2398),
      me = Ne(10280),
      he = Ne(10322),
      ue = Ne(1411);

    function He(ee) {
      let {
        label: Pe,
        onClick: Ne,
        checked: Me,
        circleInfoText: qe,
        className: te,
        disabled: le,
        note: Qe
      } = ee;
      return (0, ue.jsxs)("div", {
        "aria-disabled": le || void 0,
        "data-pad-focusable": !0,
        className: se()("SettingBox CheckboxContainer", {
          [te]: te,
          SettingBoxDisabled: le
        }),
        onClick: () => {
          le || Ne(!Me)
        },
        children: [(0, ue.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, ue.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, ue.jsx)(ye.e, {
              className: "SettingsCheckbox",
              checked: Me,
              disabled: le,
              onChange: () => {}
            })
          }), (0, ue.jsxs)("div", {
            className: "CheckboxText",
            children: [Pe, qe && (0, ue.jsx)("span", {
              onClick: ee => ee.stopPropagation(),
              children: (0, ue.jsx)(Ye.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: qe
              })
            })]
          })]
        }), Qe && (0, ue.jsx)("div", {
          className: "SettingNote",
          children: Qe
        })]
      })
    }

    function Xe(ee) {
      let {
        name: Pe,
        onChange: Ne,
        min: qe,
        max: ye,
        step: te,
        initValue: le,
        circleInfoText: Qe,
        format: xe,
        formatLabel: Re = xe,
        className: Le,
        padStep: me,
        disabled: he = !1,
        selectableMax: He,
        cappedNote: Xe,
        cappedNoteOnPush: de = !1,
        note: Ve,
        onChangeComplete: Se,
        labelAction: Ze
      } = ee;
      const [je, Ke] = (0, Me.useState)(le), ze = (0, Me.useRef)(le), [We, ke] = (0, Me.useState)(!1);
      (0, Me.useEffect)((() => {
        le !== ze.current && ke(!1), ze.current = le, Ke(le)
      }), [le]), (0, Me.useEffect)((() => {
        ke(!1)
      }), [He]);
      const De = void 0 !== He && He < ye,
        Je = De ? {
          "--slider-selectable": (He - qe) / (ye - qe)
        } : void 0,
        ve = De && Xe && (!de || We) ? Xe : Ve,
        pe = (0, ue.jsxs)("div", {
          className: "SliderText",
          children: [`${Pe}: ${Re?Re(je):je}`, Qe && (0, ue.jsx)(Ye.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Qe
          })]
        });
      return (0, ue.jsxs)("div", {
        className: se()("SettingBox SettingsSliderDiv", {
          [Le]: Le,
          SettingBoxDisabled: he,
          SliderCapped: De
        }),
        style: Je,
        children: [void 0 === Ze && pe, void 0 !== Ze && (0, ue.jsxs)("div", {
          className: "SliderHeader",
          children: [pe, Ze]
        }), (0, ue.jsx)("div", {
          className: "SliderDiv",
          children: (0, ue.jsx)(Fe, {
            value: je,
            min: qe,
            max: ye,
            step: te,
            onChange: ee => {
              if (De && ee > He && ke(!0), De && ee >= He && je === He) return;
              const Pe = De ? Math.min(ee, He) : ee;
              De && Pe < He && ke(!1), ze.current = Pe, Ke(Pe), Ne(Pe)
            },
            onChangeComplete: Se && (() => {
              Se(ze.current)
            }),
            format: xe,
            padStep: me,
            disabled: he
          })
        }), ve && (0, ue.jsx)("div", {
          className: "SettingNote",
          children: ve
        })]
      })
    }
    const de = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ve(ee) {
      var Pe;
      return (null !== (Pe = String(ee).split(".")[1]) && void 0 !== Pe ? Pe : "").length
    }

    function Fe(ee) {
      let {
        value: Pe,
        min: Ne,
        max: ye,
        step: Ye,
        onChange: te,
        orientation: le,
        reverse: se,
        setIsChanging: Qe,
        tooltip: xe,
        labels: Re,
        handleLabel: Le,
        format: He,
        onChangeStart: Xe,
        onChangeComplete: Fe,
        padStep: Se,
        disabled: Ze = !1
      } = ee;
      const je = (0, Me.useRef)(null),
        Ke = (0, Me.useRef)(null);
      (0, Me.useLayoutEffect)((() => {
        var ee, Pe, Ne;
        const Me = null !== (ee = null === (Pe = je.current) || void 0 === Pe ? void 0 : Pe.querySelector(".rangeslider")) && void 0 !== ee ? ee : null;
        null === Me || void 0 === Me || Me.setAttribute("data-pad-slider", ""), null === Me || void 0 === Me || Me.setAttribute("data-pad-focusable", ""), null === Me || void 0 === Me || null === (Ne = Me.querySelector(".rangeslider__handle")) || void 0 === Ne || Ne.setAttribute("data-pad-slider-handle", ""), Ke.current = Me
      }), []), (0, Me.useLayoutEffect)((() => {
        var ee, Pe;
        Ze ? null === (ee = Ke.current) || void 0 === ee || ee.setAttribute("aria-disabled", "true") : null === (Pe = Ke.current) || void 0 === Pe || Pe.removeAttribute("aria-disabled")
      }), [Ze]);
      const ze = Math.max(Ve(Ye), Ve(Ne)),
        We = ee => {
          if (ee >= ye) return ye;
          if (ee <= Ne) return Ne;
          const Pe = Number((Math.round((ee - Ne) / Ye) * Ye + Ne).toFixed(ze));
          return Math.min(ye, Math.max(Ne, Pe))
        },
        ke = (0, Me.useRef)(Fe);
      ke.current = Fe, (0, Me.useEffect)((() => {
        const ee = je.current;
        if (!ee) return;
        const Pe = ee => {
          var Pe;
          de.has(ee.key) && (null === (Pe = ke.current) || void 0 === Pe || Pe.call(ke))
        };
        return ee.addEventListener("keyup", Pe), () => {
          ee.removeEventListener("keyup", Pe)
        }
      }), []);
      const De = (0, Me.useRef)(null),
        Je = (0, Me.useRef)((() => {}));
      Je.current = () => {
        null === Qe || void 0 === Qe || Qe(!1), null === Fe || void 0 === Fe || Fe()
      }, (0, Me.useLayoutEffect)((() => {
        const ee = De.current,
          Pe = je.current;
        let Ne = !1;
        const Me = () => {
            ee.state.active && ee.handleEnd()
          },
          qe = ee => {
            Ne = Array.from(ee.touches).some((ee => ee.target instanceof Node && Pe.contains(ee.target))), "touchcancel" !== ee.type || Ne || Me()
          },
          ye = () => {
            Ne || document.hasFocus() || Me()
          },
          Ye = ee => {
            Ne || ee.buttons !== 1 << [0, 2, 1][ee.button] || Me()
          };
        return Pe.addEventListener("touchstart", qe, !0), Pe.addEventListener("touchend", qe, !0), Pe.addEventListener("touchcancel", qe, !0), window.addEventListener("blur", ye), document.addEventListener("mousedown", Ye, !0), () => {
          Pe.removeEventListener("touchstart", qe, !0), Pe.removeEventListener("touchend", qe, !0), Pe.removeEventListener("touchcancel", qe, !0), window.removeEventListener("blur", ye), document.removeEventListener("mousedown", Ye, !0), document.removeEventListener("mousemove", ee.handleDrag), document.removeEventListener("mouseup", ee.handleEnd), ee.state.active && Je.current()
        }
      }), []);
      const ve = (0, Me.useRef)(!1);
      return (0, me.f)(Ke, {
        adjust: ee => {
          if (Ze) return;
          const Me = null !== Se && void 0 !== Se ? Se : Math.max(Ye, Math.round((ye - Ne) / 20 / Ye) * Ye),
            qe = We(Pe + ee * Me * (se ? -1 : 1));
          qe !== Pe && (null === Xe || void 0 === Xe || Xe(), te(qe), null === Fe || void 0 === Fe || Fe())
        },
        setFraction: ee => {
          if (Ze) return;
          const Me = We(Ne + (se ? 1 - ee : ee) * (ye - Ne));
          Me !== Pe && (ve.current || (ve.current = !0, null === Xe || void 0 === Xe || Xe()), te(Me))
        },
        endDrag: () => {
          ve.current && (ve.current = !1, null === Fe || void 0 === Fe || Fe())
        }
      }), (0, ue.jsx)("div", {
        ref: je,
        style: {
          display: "contents"
        },
        ...he.b,
        children: (0, ue.jsx)(qe.e, {
          ref: De,
          value: Pe,
          min: Ne,
          max: ye,
          step: Ye,
          onChange: (ee, Pe) => {
            if ("keydown" !== Pe.type) {
              if ("mousemove" === Pe.type && 0 === Pe.buttons) return void De.current.handleEnd();
              if (De.current.state.limit <= 0) return
            }
            te(We(ee))
          },
          orientation: le,
          reverse: se,
          tooltip: xe,
          labels: Re,
          handleLabel: Le,
          format: He,
          onChangeStart: () => {
            null === Xe || void 0 === Xe || Xe(), null === Qe || void 0 === Qe || Qe(!0)
          },
          onChangeComplete: () => {
            Je.current()
          }
        })
      })
    }
    async function Se() {
      const ee = Re.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Qe.d.get("gameState") || (0, xe.r)() ? "confirm" : "cancel"
      });
      !0 === await ee.getResult() && (0, Le.reloadBloxd)()
    }

    function Ze(ee) {
      let {
        label: Pe,
        options: Ne,
        value: Me,
        onChange: qe,
        circleInfoText: ye
      } = ee;
      return (0, ue.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, ue.jsxs)("div", {
          className: "SliderText",
          children: [Pe, ye && (0, ue.jsx)(Ye.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ye
          })]
        }), (0, ue.jsx)(te.d, {
          ariaLabel: Pe,
          options: Ne,
          value: Me,
          onChange: qe
        })]
      })
    }
  },
  10265: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => eP
    });
    var Me = Ne(64),
      qe = Ne(2034),
      ye = Ne(7942),
      Ye = Ne(437),
      te = Ne(459),
      le = Ne(2066),
      se = Ne(1982),
      Qe = Ne(2028),
      xe = Ne(1974),
      Re = Ne(6617),
      Le = Ne(1847),
      me = Ne(2162),
      he = Ne(4928),
      ue = Ne(5567),
      He = Ne(7061),
      Xe = Ne(1458),
      de = Ne(2006),
      Ve = Ne(99),
      Fe = Ne(1535);
    const Se = Ne.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Ze = Ne(1373),
      je = Ne.n(Ze),
      Ke = Ne(1874),
      ze = Ne(1834),
      We = Ne(7938),
      ke = Ne(1411);
    const De = (0, Me.lazy)((() => Promise.all([Ne.e(158), Ne.e(110), Ne.e(196), Ne.e(197), Ne.e(165), Ne.e(730)]).then((() => Ne(10195))).then((ee => ({
      default: ee.ShaderPackPublishForm
    })))));

    function Je(ee) {
      let {
        details: Pe,
        owner: Ne,
        onChanged: qe
      } = ee;
      const {
        t: Ye
      } = (0, Fe.D)(), te = (0, Qe.useNavigatePreserveSearch)(), {
        userContext: le
      } = (0, Xe.d)(), [Re, Le] = (0, Me.useState)(!1), [me, he] = (0, Me.useState)(null), [ue, He] = (0, Me.useState)(!1), {
        packId: Ve,
        name: Se,
        description: Ze,
        live: Je
      } = Pe;
      async function ve(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe;
        Le(!0), he(null);
        try {
          await ee(), Pe()
        } catch (Ne) {
          console.error("Failed to change a shader pack", Ne), he((0, We.C)(Ne, Ye, "shaderPackListing:ownerActionFailed"))
        } finally {
          Le(!1)
        }
      }
      const pe = (0, We.z)(le);
      return (0, ke.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, ke.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Ye("general:manage")
        }), (0, We.bb)(Ne, !(null === Je || void 0 === Je || !Je.renderId), Date.now(), Ye).map((ee => (0, ke.jsxs)("div", {
          className: je()("ShaderPackOwnerNotice", {
            Warning: "warning" === ee.tone
          }),
          children: [(0, ke.jsx)(Ke.b, {
            name: "warning" === ee.tone ? "triangle-exclamation" : "circle-info"
          }), (0, ke.jsxs)("div", {
            children: [ee.text, ee.detail && (0, ke.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ee.detail
            })]
          })]
        }, ee.text))), Pe.ban && (0, ke.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, ke.jsx)(Ke.b, {
            name: "ban"
          }), (0, ke.jsxs)("div", {
            children: ["Banned by ", Pe.ban.byName, " on ", new Date(Pe.ban.at).toLocaleString()]
          })]
        }), me && (0, ke.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: me
        }), (0, ke.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, ke.jsxs)(xe.Z, {
            disabled: Re,
            onClick: () => {
              !async function() {
                const ee = await ze.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Se,
                  maxLength: ye.E,
                  submitText: "general:save",
                  validate: ee => ee.trim().length < ye.F ? Ye("shaderPackListing:nameTooShort", {
                    min: String(ye.F)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ee && "submit" === (null === ee || void 0 === ee ? void 0 : ee.type) && ee.value.trim() !== Se && await ve((() => de.c.updateShaderPack(le, {
                  packId: Ve,
                  name: ee.value.trim()
                })))
              }()
            },
            children: [(0, ke.jsx)(Ke.b, {
              name: "pen"
            }), " ", Ye("shaderPackListing:rename")]
          }), (0, ke.jsxs)(xe.Z, {
            disabled: Re,
            onClick: () => {
              !async function() {
                const ee = await ze.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Ze,
                  maxLength: ye.u,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ee && "submit" === (null === ee || void 0 === ee ? void 0 : ee.type) && ee.value.trim() !== Ze && await ve((() => de.c.updateShaderPack(le, {
                  packId: Ve,
                  description: ee.value.trim()
                })))
              }()
            },
            children: [(0, ke.jsx)(Ke.b, {
              name: "file-lines"
            }), " ", Ye("shaderPackListing:editDescription")]
          }), (0, ke.jsxs)(xe.Z, {
            disabled: Re || Ne.isBanned && !Ne.listed,
            onClick: () => {
              ve((() => de.c.updateShaderPack(le, {
                packId: Ve,
                listed: !Ne.listed
              })))
            },
            children: [(0, ke.jsx)(Ke.b, {
              name: Ne.listed ? "eye-slash" : "eye"
            }), " ", Ye(Ne.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Ne.isBanned && (0, ke.jsxs)(xe.e, {
            disabled: Re,
            onClick: () => {
              He(!ue)
            },
            children: [(0, ke.jsx)(Ke.b, {
              name: "upload"
            }), " ", Ye("shaderPackListing:uploadVersion")]
          }), (0, ke.jsxs)(xe.V, {
            disabled: Re || Ne.isBanned,
            onClick: () => {
              !async function() {
                !0 === await ze.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await ve((() => de.c.deleteShaderPack(le, Ve)), (() => {
                  te(`${We.Z}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, ke.jsx)(Ke.b, {
              name: "trash-can"
            }), " ", Ye("general:delete")]
          }), pe && (0, ke.jsxs)(xe.V, {
            disabled: Re,
            onClick: () => {
              ve((() => de.c.setShaderPackBanned(le, Ve, !Ne.isBanned)))
            },
            children: [(0, ke.jsx)(Ke.b, {
              name: Ne.isBanned ? "circle-check" : "ban"
            }), " ", Ne.isBanned ? "Unban" : "Ban"]
          })]
        }), ue && (0, ke.jsx)(Me.Suspense, {
          fallback: (0, ke.jsx)(se.b, {}),
          children: (0, ke.jsx)(De, {
            existing: {
              packId: Ve,
              name: Se,
              description: Ze
            },
            onPublished: () => {
              He(!1), qe()
            }
          })
        })]
      })
    }
    var ve = Ne(80),
      pe = Ne(2608),
      Ae = Ne(1639),
      ne = Ne(10280),
      Ue = Ne(1541),
      we = Ne(10179),
      Ee = Ne(10177),
      Te = Ne(10189),
      oe = Ne(1623);

    function ge(ee) {
      let {
        item: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Fe.D)(), [qe] = (0, we.j)(), [Ye, te] = (0, Me.useState)(qe), [le, se] = (0, Me.useState)(!1), [Qe, xe] = (0, Me.useState)(!1), {
        s3Url: Re
      } = Ue.clientSideServerUrls, {
        width: Le,
        height: me
      } = ye.w.large, he = (0, ye.z)(Re, Pe, Ye, "large"), {
        renderVersion: ue
      } = Pe;
      return (0, ke.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, ke.jsx)(Te.c, {
          selected: Ye,
          onSelect: ee => {
            te(ee), se(!1)
          },
          imageUrl: ee => (0, ye.z)(Re, Pe, ee, "thumb")
        }), (0, ke.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!le && (0, ke.jsxs)(oe.e, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === ue ? void 0 : Ne("shaderPackListing:fullSize"),
            disabled: null === ue,
            onClick: () => {
              xe(!0)
            },
            children: [(0, ke.jsx)("img", {
              src: he,
              width: Le,
              height: me,
              alt: Ne(We.pb[Ye]),
              draggable: !1
            }), (0, ke.jsx)(Ee.e, {
              item: Pe
            })]
          }), !le && null !== ue && (0, ke.jsxs)(Ce, {
            side: "Right",
            onClick: () => {
              se(!0)
            },
            children: [(0, ke.jsx)(Ke.b, {
              name: "arrows-left-right"
            }), " ", Ne("shaderPackListing:compare")]
          }), le && null !== ue && (0, ke.jsx)(Be, {
            item: Pe,
            packUrl: he,
            baselineUrl: (0, ye.r)(Re, ue, Ye, "large")
          }), le && (0, ke.jsx)(Ce, {
            side: "Left",
            onClick: () => {
              se(!1)
            },
            children: Ne("shaderPackListing:withPack")
          }), le && (0, ke.jsx)(Ce, {
            side: "Right",
            onClick: () => {
              se(!1)
            },
            children: Ne("shaderPackListing:withoutPack")
          })]
        }), Qe && (0, ke.jsx)(Ge, {
          fullUrl: (0, ye.z)(Re, Pe, Ye, "full"),
          largeUrl: he,
          alt: Ne(We.pb[Ye]),
          onClose: () => {
            xe(!1)
          }
        })]
      })
    }

    function Ge(ee) {
      let {
        fullUrl: Pe,
        largeUrl: Ne,
        alt: qe,
        onClose: ye
      } = ee;
      const Ye = (0, Me.useRef)(null);
      return (0, Ae.m)("popup", Ye, ye), (0, Me.useEffect)((() => {
        function ee(ee) {
          "Escape" === ee.key && (ee.stopPropagation(), ye())
        }
        return window.addEventListener("keydown", ee, !0), () => {
          window.removeEventListener("keydown", ee, !0)
        }
      }), [ye]), (0, ve.createPortal)((0, ke.jsxs)("div", {
        ref: Ye,
        className: "ShaderPackFullSize",
        onClick: ye,
        children: [(0, ke.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Pe,
          alt: qe,
          draggable: !1,
          style: {
            backgroundImage: `url(${Ne})`
          }
        }), (0, ke.jsx)(xe.l, {
          className: "ShaderPackFullSizeClose",
          onClick: ye
        })]
      }), document.body)
    }
    const re = 5;

    function Be(ee) {
      let {
        item: Pe,
        packUrl: Ne,
        baselineUrl: qe
      } = ee;
      const {
        t: Ye
      } = (0, Fe.D)(), [te, le] = (0, Me.useState)(50), se = (0, Me.useRef)(!1), Qe = (0, Me.useRef)(null), {
        width: xe,
        height: Re
      } = ye.w.large;

      function Le(ee) {
        le((Pe => (0, pe.h)(Pe + ee, 0, 100)))
      }

      function me(ee) {
        const Pe = ee.currentTarget.getBoundingClientRect();
        le((0, pe.h)((ee.clientX - Pe.left) / Pe.width * 100, 0, 100))
      }
      return (0, ne.f)(Qe, {
        adjust: ee => {
          Le(ee * re)
        },
        setFraction: ee => {
          le(100 * ee)
        },
        endDrag: () => {}
      }), (0, ke.jsxs)(oe.e, {
        level: 3,
        surface: "raised",
        ref: Qe,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Ye("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(te),
        style: {
          "--split": `${te}%`
        },
        onKeyDown: function(ee) {
          const Pe = "ArrowLeft" === ee.key ? -re : "ArrowRight" === ee.key ? re : 0;
          0 !== Pe && (ee.preventDefault(), Le(Pe))
        },
        onPointerDown: ee => {
          se.current = !0, ee.currentTarget.setPointerCapture(ee.pointerId), me(ee)
        },
        onPointerMove: ee => {
          se.current && me(ee)
        },
        onPointerUp: () => {
          se.current = !1
        },
        onPointerCancel: () => {
          se.current = !1
        },
        children: [(0, ke.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: qe,
          width: xe,
          height: Re,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Ne})`
          }
        }), (0, ke.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, ke.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Ne,
          width: xe,
          height: Re,
          alt: "",
          draggable: !1
        }), (0, ke.jsx)(Ee.e, {
          item: Pe,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Ce(ee) {
      let {
        side: Pe,
        onClick: Ne,
        children: Me
      } = ee;
      return (0, ke.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Pe}`,
        onClick: Ne,
        children: (0, ke.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Me
        })
      })
    }
    var fe = Ne(10286),
      Ie = Ne(1024),
      ie = Ne(1089),
      Oe = Ne(5822);
    const ce = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function ae(ee) {
      const {
        userContext: Pe
      } = (0, Xe.d)(), [qe, ye] = (0, Me.useState)(null), [Ye, te] = (0, Me.useState)(!1), [le, se] = (0, Me.useState)(!1), [Qe, xe] = (0, Me.useState)(null), Re = null === ee || void 0 === ee ? void 0 : ee.packId, Le = null === ee || void 0 === ee ? void 0 : ee.sourceHash;
      return (0, Me.useEffect)((() => {
        if (te(!1), xe(null), void 0 === Re) return;
        let ee = !1;
        return Promise.all([(0, Ve.hasUsableWebGpuAdapter)(), (0, Oe.f)()]).then((Pe => {
          let [Ne, Me] = Pe;
          var qe;
          ee || (ye(Ne), te((null === Me || void 0 === Me || null === (qe = Me.listing) || void 0 === qe ? void 0 : qe.packId) === Re && Me.listing.sourceHash === Le))
        })).catch((Pe => {
          console.error("Failed to check whether this shader pack can be used", Pe), ee || ye(!1)
        })), () => {
          ee = !0
        }
      }), [Re, Le]), {
        webGpuUsable: qe,
        inUse: Ye,
        busy: le,
        errorKey: Qe,
        use: () => {
          null !== ee && async function(ee) {
            se(!0), xe(null);
            try {
              const {
                installListedShaderPack: Me
              } = await Promise.all([Ne.e(110), Ne.e(196), Ne.e(197), Ne.e(203)]).then((() => Ne(43607))), qe = await Me({
                packId: ee.packId,
                sourceHash: ee.sourceHash,
                name: ee.name,
                ownerName: ee.ownerName,
                description: ee.description
              });
              if ("failed" === qe.kind) return void xe(ce[qe.reason]);
              te(!0), de.c.recordShaderPackDownload(Pe, ee.packId).catch((ee => {
                console.error("Failed to count a shader pack's download", ee)
              })), (0, fe.m)()
            } catch (Me) {
              console.error("Failed to use the shader pack", Me), xe("shaderPack:unexpectedError")
            } finally {
              se(!1)
            }
          }(ee)
        }
      }
    }

    function be(ee) {
      let {
        packUse: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Fe.D)(), {
        webGpuUsable: Me,
        inUse: qe,
        busy: ye,
        errorKey: Ye,
        use: te
      } = Pe, le = (0, ie.e)(), se = qe && !le;
      return (0, ke.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, ke.jsxs)(xe.m, {
          disabled: !0 !== Me || qe || le,
          loading: ye,
          onClick: te,
          children: [(0, ke.jsx)(Ke.b, {
            name: se ? "check" : "download"
          }), " ", Ne(se ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), le && (0, ke.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Ne("shaderPack:pausedOnIos")
        }), !le && !1 === Me && (0, ke.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Ne((0, Ie.g)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Ye && (0, ke.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Ne(Ye)
        })]
      })
    }

    function eP() {
      var ee;
      const {
        t: Pe
      } = (0, Fe.D)(), Ne = (0, Qe.useNavigatePreserveSearch)(), {
        packId: ye
      } = (0, qe.C)(), {
        userContext: Ye,
        isUserContextUpdating: te
      } = (0, Xe.d)(), [Le, he] = (0, Me.useState)(null), [ue, Ve] = (0, Me.useState)(null), [Se, Ze] = (0, Me.useState)(0), je = (0, Me.useRef)(0);

      function Ke() {
        var ee;
        null !== (ee = (0, Qe.getPreviousLocation)()) && void 0 !== ee && ee.startsWith(We.Z) ? Ne(-1) : Ne(We.Z)
      }(0, He.c)(Ke), (0, we.b)(), (0, Me.useEffect)((() => {
        if (te || void 0 === ye) return;
        const ee = ++je.current;
        Ve(null), de.c.getShaderPack(Ye, ye).then((Pe => {
          je.current === ee && he(Pe)
        })).catch((Pe => {
          je.current === ee && (console.error("Failed to get the shader pack", Pe), he(null), Ve({
            error: Pe
          }))
        }))
      }), [ye, Ye, te, Se]);
      const ze = () => {
          Ze((ee => ee + 1))
        },
        De = (null === Le || void 0 === Le ? void 0 : Le.packId) === ye ? Le : null,
        ve = (0, we.m)(),
        pe = ae(null !== (ee = null === De || void 0 === De ? void 0 : De.live) && void 0 !== ee ? ee : null),
        Ae = null !== De && void 0 !== De && De.live ? (0, ke.jsx)(PP, {
          item: De.live,
          favourites: ve,
          packUse: pe
        }) : null;
      return (0, ke.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== De && (0, ke.jsx)(me.b, {
          meta: (0, le.cb)(De.name)
        }), (0, ke.jsx)(Re.b, {
          onClick: Ke,
          children: Pe("shaderPackListing:backToPacks")
        }), null === De && null === ue && (0, ke.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, ke.jsx)(se.b, {})
        }), null !== ue && (0, ke.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, We.C)(ue.error, Pe, "shaderPackListing:loadPackFailed"), (0, ke.jsx)(xe.e, {
            onClick: ze,
            children: Pe("general:tryAgain")
          })]
        }), null !== De && null === ue && (0, ke.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, ke.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, ke.jsx)("h1", {
              className: "FullyFancyText",
              children: De.name
            }), Ae]
          }), De.live && (0, ke.jsx)(ge, {
            item: De.live
          }), De.live && (0, ke.jsx)(NP, {
            item: De.live,
            ownerPreview: De.ownerPreview,
            bloxdhubSlug: De.bloxdhubSlug,
            actions: Ae
          }), De.owner && (0, ke.jsx)(Je, {
            details: De,
            owner: De.owner,
            onChanged: ze
          })]
        })]
      })
    }

    function PP(ee) {
      let {
        item: Pe,
        favourites: Ne,
        packUse: Me
      } = ee;
      const qe = Ne.isFavourite(Pe.packId);
      return (0, ke.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Ve.featureFlags.settings.canUseShaderPacks && (0, ke.jsx)(be, {
          packUse: Me
        }), (0, ke.jsx)(xe.x, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Ne.toggle(Pe.packId)
          },
          isLiked: !0 === qe,
          isLoading: null === qe
        })]
      })
    }

    function NP(ee) {
      let {
        item: Pe,
        ownerPreview: Ne,
        bloxdhubSlug: Me,
        actions: qe
      } = ee;
      const {
        t: te
      } = (0, Fe.D)(), le = (0, ue.r)(), se = null === Me ? null : (0, ye.f)(Me);
      return (0, ke.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Pe.description && (0, ke.jsx)("p", {
          className: "ShaderPackDescription",
          children: Pe.description
        }), (0, ke.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Ne || null !== se) && (0, ke.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Ne ? (0, ke.jsxs)(ke.Fragment, {
              children: [(0, ke.jsx)(he.f, {
                playerSocialPreview: Ne,
                showLocation: !1,
                linkToProfile: !0
              }), null !== se && (0, ke.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: se,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, ke.jsx)("img", {
                  src: Se,
                  alt: ye.e
                })
              })]
            }) : (0, ke.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: se,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [ye.e, (0, ke.jsx)("img", {
                src: Se,
                alt: ""
              })]
            })
          }), We.F.filter((ee => Pe.features.includes(ee))).map((ee => (0, ke.jsx)(Qe.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, We.P)(ee),
            children: te(We.Q[ee])
          }, ee)))]
        }), qe, (0, ke.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, ke.jsxs)("div", {
            children: [(0, ke.jsx)("dt", {
              children: te("shaderPackListing:downloads")
            }), (0, ke.jsx)("dd", {
              children: (0, Ye.I)(Pe.downloads)
            })]
          }), (0, ke.jsx)(MP, {
            label: te("shaderPackListing:updated"),
            time: Pe.listedUpdatedAt,
            now: le
          }), (0, ke.jsx)(MP, {
            label: te("shaderPackListing:created"),
            time: Pe.publishedAt,
            now: le
          }), null !== Pe.gpuCost && (0, ke.jsxs)("div", {
            children: [(0, ke.jsx)("dt", {
              children: te("shaderPackListing:lag")
            }), (0, ke.jsx)("dd", {
              children: te("shaderPackListing:lagPercent", {
                percent: String((0, We.V)(Pe.gpuCost))
              })
            })]
          }), (0, ke.jsxs)("div", {
            children: [(0, ke.jsx)("dt", {
              children: te("shaderPackListing:size")
            }), (0, ke.jsx)("dd", {
              children: te("shaderPackListing:sizeValue", {
                kilobytes: String((0, We.S)(Pe.sourceBytes))
              })
            })]
          }), (0, ke.jsxs)("div", {
            children: [(0, ke.jsx)("dt", {
              children: te("shaderPackListing:files")
            }), (0, ke.jsx)("dd", {
              children: Pe.fileCount
            })]
          })]
        })]
      })
    }

    function MP(ee) {
      let {
        label: Pe,
        time: Ne,
        now: Me
      } = ee;
      const {
        t: qe,
        selectedLanguage: ye
      } = (0, Fe.D)(), Ye = new Date(Ne);
      let le = Ye.toLocaleDateString();
      if (Me - Ne <= 30 * te.i) {
        const ee = (0, Fe.s)(ye.code, "shaderPackListing:timeAgo");
        le = qe("shaderPackListing:timeAgo", {
          time: (0, te.db)(ee, Ne, Me)
        })
      }
      return (0, ke.jsx)(Le.i, {
        tooltipInner: Ye.toLocaleString(),
        children: (0, ke.jsxs)("div", {
          children: [(0, ke.jsx)("dt", {
            children: Pe
          }), (0, ke.jsx)("dd", {
            children: le
          })]
        })
      })
    }
  },
  10177: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1535),
      Ye = Ne(1411);

    function te(ee) {
      let {
        item: Pe,
        className: Ne
      } = ee;
      const {
        t: Me
      } = (0, ye.D)();
      return null === Pe.renderId || Pe.previewsOutdated ? (0, Ye.jsx)("div", {
        className: qe()("ShaderPackPreviewsNotice", Ne),
        children: (0, Ye.jsx)("span", {
          children: Me(null === Pe.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10189: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(7942),
      Ye = Ne(1535),
      te = Ne(7938),
      le = Ne(1411);

    function se(ee) {
      let {
        selected: Pe,
        onSelect: Ne,
        imageUrl: Me
      } = ee;
      const {
        t: se
      } = (0, Ye.D)();
      return (0, le.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: ye.J.map((ee => {
          const ye = Me(ee);
          return (0, le.jsxs)("button", {
            type: "button",
            "aria-pressed": ee === Pe,
            className: qe()("ShaderPackViewOption", {
              Selected: ee === Pe
            }),
            onClick: () => {
              Ne(ee)
            },
            children: [null !== ye && (0, le.jsx)("img", {
              src: ye,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, le.jsx)("span", {
              className: "SmallTextBold",
              children: se(te.pb[ee])
            })]
          }, ee)
        }))
      })
    }
  },
  10322: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      d: () => xe
    });
    var Me = Ne(64);
    const qe = "data-tab-swipe-ignore",
      ye = {
        [qe]: ""
      },
      Ye = 60,
      te = 2.5,
      le = 700,
      se = 24,
      Qe = `input, textarea, select, [contenteditable], [${qe}]`;

    function xe(ee, Pe, Ne) {
      const qe = (0, Me.useRef)(Ne);
      qe.current = Ne, (0, Me.useEffect)((() => {
        const Ne = ee.current;
        if (!Pe || null === Ne) return;
        let Me = null;
        const ye = ee => {
            Me = null;
            const Pe = ee.touches[0];
            1 !== ee.touches.length || !(ee.target instanceof Element) || Pe.clientX < se || Pe.clientX > window.innerWidth - se || null !== ee.target.closest(Qe) || (Me = {
              x: Pe.clientX,
              y: Pe.clientY,
              time: ee.timeStamp,
              target: ee.target
            })
          },
          xe = ee => {
            const Pe = Me;
            if (Me = null, null === Pe || ee.touches.length > 0 || ee.timeStamp - Pe.time > le) return;
            const ye = ee.changedTouches[0],
              se = ye.clientX - Pe.x,
              Qe = ye.clientY - Pe.y;
            Math.abs(se) >= Ye && Math.abs(se) >= te * Math.abs(Qe) && ! function(ee, Pe) {
              for (let Ne = ee; null !== Ne && Ne !== Pe; Ne = Ne.parentElement)
                if (Ne.scrollWidth > Ne.clientWidth + 1) {
                  const ee = getComputedStyle(Ne).overflowX;
                  if ("auto" === ee || "scroll" === ee) return !0
                } return !1
            }(Pe.target, Ne) && qe.current(se < 0 ? 1 : -1)
          },
          Re = () => {
            Me = null
          };
        return Ne.addEventListener("touchstart", ye, {
          passive: !0
        }), Ne.addEventListener("touchend", xe, {
          passive: !0
        }), Ne.addEventListener("touchcancel", Re, {
          passive: !0
        }), () => {
          Ne.removeEventListener("touchstart", ye), Ne.removeEventListener("touchend", xe), Ne.removeEventListener("touchcancel", Re)
        }
      }), [ee, Pe])
    }
  },
  10280: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => Ye
    });
    var Me = Ne(64);
    const qe = new WeakMap,
      ye = ee => {
        var Pe;
        const Ne = ee.closest("[data-pad-slider]");
        return Ne && null !== (Pe = qe.get(Ne)) && void 0 !== Pe ? Pe : null
      },
      Ye = (ee, Pe) => {
        const Ne = (0, Me.useRef)(Pe);
        Ne.current = Pe, (0, Me.useEffect)((() => {
          if (ee.current) return ((ee, Pe) => (qe.set(ee, Pe), () => {
            qe.get(ee) === Pe && qe.delete(ee)
          }))(ee.current, {
            adjust: ee => {
              Ne.current.adjust(ee)
            },
            setFraction: ee => {
              Ne.current.setFraction(ee)
            },
            endDrag: () => {
              Ne.current.endDrag()
            }
          })
        }), [ee])
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);