export const id = 141;
export const ids = [141];
export const modules = {
  7046: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => we,
      h: () => ce,
      i: () => fe,
      j: () => pe
    });
    var le = je(69),
      Me = je(7054),
      ae = je(5906),
      Re = je(1652),
      ne = je(4521),
      Ye = je(1315),
      re = je.n(Ye),
      oe = je(1638),
      Ke = je(2119),
      ie = je(7081),
      Ae = je(1515);

    function we(ee) {
      let {
        label: Qe,
        onClick: je,
        checked: le,
        circleInfoText: Me,
        className: ne,
        disabled: Ye,
        note: oe
      } = ee;
      return (0, Ae.jsxs)("div", {
        "aria-disabled": Ye || void 0,
        "data-pad-focusable": !0,
        className: re()("SettingBox CheckboxContainer", {
          [ne]: ne,
          SettingBoxDisabled: Ye
        }),
        onClick: () => {
          Ye || je(!le)
        },
        children: [(0, Ae.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Ae.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Ae.jsx)(ae.b, {
              className: "SettingsCheckbox",
              checked: le,
              disabled: Ye,
              onChange: () => {}
            })
          }), (0, Ae.jsxs)("div", {
            className: "CheckboxText",
            children: [Qe, Me && (0, Ae.jsx)("span", {
              onClick: ee => ee.stopPropagation(),
              children: (0, Ae.jsx)(Re.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Me
              })
            })]
          })]
        }), oe && (0, Ae.jsx)("div", {
          className: "SettingNote",
          children: oe
        })]
      })
    }

    function fe(ee) {
      let {
        name: Qe,
        onChange: je,
        min: Me,
        max: ae,
        step: ne,
        initValue: Ye,
        circleInfoText: oe,
        format: Ke,
        formatLabel: ie = Ke,
        className: we,
        padStep: fe,
        disabled: Ne = !1,
        selectableMax: Pe,
        cappedNote: pe,
        cappedNoteOnPush: ce = !1,
        note: ve,
        onChangeComplete: Se,
        labelAction: he
      } = ee;
      const [Ge, Fe] = (0, le.useState)(Ye), ge = (0, le.useRef)(Ye), [te, Be] = (0, le.useState)(!1);
      (0, le.useEffect)((() => {
        Ye !== ge.current && Be(!1), ge.current = Ye, Fe(Ye)
      }), [Ye]), (0, le.useEffect)((() => {
        Be(!1)
      }), [Pe]);
      const ze = void 0 !== Pe && Pe < ae,
        Le = ze ? {
          "--slider-selectable": (Pe - Me) / (ae - Me)
        } : void 0,
        Te = ze && pe && (!ce || te) ? pe : ve,
        Ue = (0, Ae.jsxs)("div", {
          className: "SliderText",
          children: [`${Qe}: ${ie?ie(Ge):Ge}`, oe && (0, Ae.jsx)(Re.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: oe
          })]
        });
      return (0, Ae.jsxs)("div", {
        className: re()("SettingBox SettingsSliderDiv", {
          [we]: we,
          SettingBoxDisabled: Ne,
          SliderCapped: ze
        }),
        style: Le,
        children: [void 0 === he && Ue, void 0 !== he && (0, Ae.jsxs)("div", {
          className: "SliderHeader",
          children: [Ue, he]
        }), (0, Ae.jsx)("div", {
          className: "SliderDiv",
          children: (0, Ae.jsx)(me, {
            value: Ge,
            min: Me,
            max: ae,
            step: ne,
            onChange: ee => {
              if (ze && ee > Pe && Be(!0), ze && ee >= Pe && Ge === Pe) return;
              const Qe = ze ? Math.min(ee, Pe) : ee;
              ze && Qe < Pe && Be(!1), ge.current = Qe, Fe(Qe), je(Qe)
            },
            onChangeComplete: Se && (() => {
              Se(ge.current)
            }),
            format: Ke,
            padStep: fe,
            disabled: Ne
          })
        }), Te && (0, Ae.jsx)("div", {
          className: "SettingNote",
          children: Te
        })]
      })
    }
    const Ne = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Pe(ee) {
      var Qe;
      return (null !== (Qe = String(ee).split(".")[1]) && void 0 !== Qe ? Qe : "").length
    }

    function me(ee) {
      let {
        value: Qe,
        min: je,
        max: ae,
        step: Re,
        onChange: ne,
        orientation: Ye,
        reverse: re,
        setIsChanging: oe,
        tooltip: Ke,
        labels: we,
        handleLabel: fe,
        format: me,
        onChangeStart: pe,
        onChangeComplete: ce,
        padStep: ve,
        disabled: Se = !1
      } = ee;
      const he = (0, le.useRef)(null),
        Ge = (0, le.useRef)(null);
      (0, le.useLayoutEffect)((() => {
        var ee, Qe, je;
        const le = null !== (ee = null === (Qe = he.current) || void 0 === Qe ? void 0 : Qe.querySelector(".rangeslider")) && void 0 !== ee ? ee : null;
        null === le || void 0 === le || le.setAttribute("data-pad-slider", ""), null === le || void 0 === le || le.setAttribute("data-pad-focusable", ""), null === le || void 0 === le || null === (je = le.querySelector(".rangeslider__handle")) || void 0 === je || je.setAttribute("data-pad-slider-handle", ""), Ge.current = le
      }), []), (0, le.useLayoutEffect)((() => {
        var ee, Qe;
        Se ? null === (ee = Ge.current) || void 0 === ee || ee.setAttribute("aria-disabled", "true") : null === (Qe = Ge.current) || void 0 === Qe || Qe.removeAttribute("aria-disabled")
      }), [Se]);
      const Fe = Math.max(Pe(Re), Pe(je)),
        ge = ee => {
          if (ee >= ae) return ae;
          if (ee <= je) return je;
          const Qe = Number((Math.round((ee - je) / Re) * Re + je).toFixed(Fe));
          return Math.min(ae, Math.max(je, Qe))
        },
        te = (0, le.useRef)(ce);
      te.current = ce, (0, le.useEffect)((() => {
        const ee = he.current;
        if (!ee) return;
        const Qe = ee => {
          var Qe;
          Ne.has(ee.key) && (null === (Qe = te.current) || void 0 === Qe || Qe.call(te))
        };
        return ee.addEventListener("keyup", Qe), () => {
          ee.removeEventListener("keyup", Qe)
        }
      }), []);
      const Be = (0, le.useRef)(null),
        ze = (0, le.useRef)((() => {}));
      ze.current = () => {
        null === oe || void 0 === oe || oe(!1), null === ce || void 0 === ce || ce()
      }, (0, le.useLayoutEffect)((() => {
        const ee = Be.current,
          Qe = he.current;
        let je = !1;
        const le = () => {
            ee.state.active && ee.handleEnd()
          },
          Me = ee => {
            je = Array.from(ee.touches).some((ee => ee.target instanceof Node && Qe.contains(ee.target))), "touchcancel" !== ee.type || je || le()
          },
          ae = () => {
            je || document.hasFocus() || le()
          },
          Re = ee => {
            je || ee.buttons !== 1 << [0, 2, 1][ee.button] || le()
          };
        return Qe.addEventListener("touchstart", Me, !0), Qe.addEventListener("touchend", Me, !0), Qe.addEventListener("touchcancel", Me, !0), window.addEventListener("blur", ae), document.addEventListener("mousedown", Re, !0), () => {
          Qe.removeEventListener("touchstart", Me, !0), Qe.removeEventListener("touchend", Me, !0), Qe.removeEventListener("touchcancel", Me, !0), window.removeEventListener("blur", ae), document.removeEventListener("mousedown", Re, !0), document.removeEventListener("mousemove", ee.handleDrag), document.removeEventListener("mouseup", ee.handleEnd), ee.state.active && ze.current()
        }
      }), []);
      const Le = (0, le.useRef)(!1);
      return (0, ie.d)(Ge, {
        adjust: ee => {
          if (Se) return;
          const le = null !== ve && void 0 !== ve ? ve : Math.max(Re, Math.round((ae - je) / 20 / Re) * Re),
            Me = ge(Qe + ee * le * (re ? -1 : 1));
          Me !== Qe && (null === pe || void 0 === pe || pe(), ne(Me), null === ce || void 0 === ce || ce())
        },
        setFraction: ee => {
          if (Se) return;
          const le = ge(je + (re ? 1 - ee : ee) * (ae - je));
          le !== Qe && (Le.current || (Le.current = !0, null === pe || void 0 === pe || pe()), ne(le))
        },
        endDrag: () => {
          Le.current && (Le.current = !1, null === ce || void 0 === ce || ce())
        }
      }), (0, Ae.jsx)("div", {
        ref: he,
        style: {
          display: "contents"
        },
        children: (0, Ae.jsx)(Me.d, {
          ref: Be,
          value: Qe,
          min: je,
          max: ae,
          step: Re,
          onChange: (ee, Qe) => {
            if ("keydown" !== Qe.type) {
              if ("mousemove" === Qe.type && 0 === Qe.buttons) return void Be.current.handleEnd();
              if (Be.current.state.limit <= 0) return
            }
            ne(ge(ee))
          },
          orientation: Ye,
          reverse: re,
          tooltip: Ke,
          labels: we,
          handleLabel: fe,
          format: me,
          onChangeStart: () => {
            null === pe || void 0 === pe || pe(), null === oe || void 0 === oe || oe(!0)
          },
          onChangeComplete: () => {
            ze.current()
          }
        })
      })
    }
    async function pe() {
      const ee = oe.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ee.getResult() && (0, Ke.reloadBloxd)()
    }

    function ce(ee) {
      let {
        label: Qe,
        options: je,
        value: le,
        onChange: Me,
        circleInfoText: ae
      } = ee;
      return (0, Ae.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Ae.jsxs)("div", {
          className: "SliderText",
          children: [Qe, ae && (0, Ae.jsx)(Re.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ae
          })]
        }), (0, Ae.jsx)(ne.b, {
          ariaLabel: Qe,
          options: je,
          value: le,
          onChange: Me
        })]
      })
    }
  },
  8701: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Ze
    });
    var le = je(69),
      Me = je(1863),
      ae = je(8588),
      Re = je(430),
      ne = je(450),
      Ye = je(1884),
      re = je(1782),
      oe = je(1850),
      Ke = je(1768),
      ie = je(1652),
      Ae = je(1950),
      we = je(4395),
      fe = je(4847),
      Ne = je(6182),
      Pe = je(1333),
      me = je(1837),
      pe = je(117),
      ce = je(1412);
    const ve = je.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Se = je(1315),
      he = je.n(Se),
      Ge = je(1676),
      Fe = je(1638),
      ge = je(8583),
      te = je(1515);
    const Be = (0, le.lazy)((() => Promise.all([je.e(135), je.e(101), je.e(164), je.e(162), je.e(142)]).then((() => je(8630))).then((ee => ({
      default: ee.ShaderPackPublishForm
    })))));

    function ze(ee) {
      let {
        details: Qe,
        owner: je,
        onChanged: Me
      } = ee;
      const {
        t: Re
      } = (0, ce.F)(), ne = (0, oe.useNavigatePreserveSearch)(), {
        userContext: Ye
      } = (0, Pe.c)(), [ie, Ae] = (0, le.useState)(!1), [we, fe] = (0, le.useState)(null), [Ne, pe] = (0, le.useState)(!1), {
        packId: ve,
        name: Se,
        description: ze,
        live: Le
      } = Qe;
      async function Te(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me;
        Ae(!0), fe(null);
        try {
          await ee(), Qe()
        } catch (je) {
          console.error("Failed to change a shader pack", je), fe((0, ge.x)(je, Re, "shaderPackListing:ownerActionFailed"))
        } finally {
          Ae(!1)
        }
      }
      const Ue = (0, ge.p)(Ye);
      return (0, te.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, te.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Re("general:manage")
        }), (0, ge.Z)(je, !(null === Le || void 0 === Le || !Le.renderId), Date.now(), Re).map((ee => (0, te.jsxs)("div", {
          className: he()("ShaderPackOwnerNotice", {
            Warning: "warning" === ee.tone
          }),
          children: [(0, te.jsx)(Ge.e, {
            name: "warning" === ee.tone ? "triangle-exclamation" : "circle-info"
          }), (0, te.jsxs)("div", {
            children: [ee.text, ee.detail && (0, te.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ee.detail
            })]
          })]
        }, ee.text))), Qe.ban && (0, te.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, te.jsx)(Ge.e, {
            name: "ban"
          }), (0, te.jsxs)("div", {
            children: ["Banned by ", Qe.ban.byName, " on ", new Date(Qe.ban.at).toLocaleString()]
          })]
        }), we && (0, te.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: we
        }), (0, te.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, te.jsxs)(Ke.$, {
            disabled: ie,
            onClick: () => {
              !async function() {
                const ee = await Fe.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Se,
                  maxLength: ae.F,
                  submitText: "general:save",
                  validate: ee => ee.trim().length < ae.I ? Re("shaderPackListing:nameTooShort", {
                    min: String(ae.I)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ee && "submit" === (null === ee || void 0 === ee ? void 0 : ee.type) && ee.value.trim() !== Se && await Te((() => me.b.updateShaderPack(Ye, {
                  packId: ve,
                  name: ee.value.trim()
                })))
              }()
            },
            children: [(0, te.jsx)(Ge.e, {
              name: "pen"
            }), " ", Re("shaderPackListing:rename")]
          }), (0, te.jsxs)(Ke.$, {
            disabled: ie,
            onClick: () => {
              !async function() {
                const ee = await Fe.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: ze,
                  maxLength: ae.r,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ee && "submit" === (null === ee || void 0 === ee ? void 0 : ee.type) && ee.value.trim() !== ze && await Te((() => me.b.updateShaderPack(Ye, {
                  packId: ve,
                  description: ee.value.trim()
                })))
              }()
            },
            children: [(0, te.jsx)(Ge.e, {
              name: "file-lines"
            }), " ", Re("shaderPackListing:editDescription")]
          }), (0, te.jsxs)(Ke.$, {
            disabled: ie || je.isBanned && !je.listed,
            onClick: () => {
              Te((() => me.b.updateShaderPack(Ye, {
                packId: ve,
                listed: !je.listed
              })))
            },
            children: [(0, te.jsx)(Ge.e, {
              name: je.listed ? "eye-slash" : "eye"
            }), " ", Re(je.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !je.isBanned && (0, te.jsxs)(Ke.i, {
            disabled: ie,
            onClick: () => {
              pe(!Ne)
            },
            children: [(0, te.jsx)(Ge.e, {
              name: "upload"
            }), " ", Re("shaderPackListing:uploadVersion")]
          }), (0, te.jsxs)(Ke.V, {
            disabled: ie || je.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Fe.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Te((() => me.b.deleteShaderPack(Ye, ve)), (() => {
                  ne(`${ge.W}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, te.jsx)(Ge.e, {
              name: "trash-can"
            }), " ", Re("general:delete")]
          }), Ue && (0, te.jsxs)(Ke.V, {
            disabled: ie,
            onClick: () => {
              Te((() => me.b.setShaderPackBanned(Ye, ve, !je.isBanned)))
            },
            children: [(0, te.jsx)(Ge.e, {
              name: je.isBanned ? "circle-check" : "ban"
            }), " ", je.isBanned ? "Unban" : "Ban"]
          })]
        }), Ne && (0, te.jsx)(le.Suspense, {
          fallback: (0, te.jsx)(re.d, {}),
          children: (0, te.jsx)(Be, {
            existing: {
              packId: ve,
              name: Se,
              description: ze
            },
            onPublished: () => {
              pe(!1), Me()
            }
          })
        })]
      })
    }
    var Le = je(89),
      Te = je(2311),
      Ue = je(1504),
      qe = je(7081),
      Je = je(1426),
      We = je(8602),
      Ce = je(8597),
      ye = je(8614);

    function Ie(ee) {
      let {
        item: Qe
      } = ee;
      const {
        t: je
      } = (0, ce.F)(), [Me] = (0, We.k)(), [Re, ne] = (0, le.useState)(Me), [Ye, re] = (0, le.useState)(!1), [oe, Ke] = (0, le.useState)(!1), {
        s3Url: ie
      } = Je.clientSideServerUrls, {
        width: Ae,
        height: we
      } = ae.u.large, fe = (0, ae.y)(ie, Qe, Re, "large"), {
        renderVersion: Ne
      } = Qe;
      return (0, te.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, te.jsx)(ye.b, {
          selected: Re,
          onSelect: ee => {
            ne(ee), re(!1)
          },
          imageUrl: ee => (0, ae.y)(ie, Qe, ee, "thumb")
        }), (0, te.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Ye && (0, te.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Ne ? void 0 : je("shaderPackListing:fullSize"),
            disabled: null === Ne,
            onClick: () => {
              Ke(!0)
            },
            children: [(0, te.jsx)("img", {
              src: fe,
              width: Ae,
              height: we,
              alt: je(ge.ib[Re]),
              draggable: !1
            }), (0, te.jsx)(Ce.e, {
              item: Qe
            })]
          }), !Ye && null !== Ne && (0, te.jsxs)(de, {
            side: "Right",
            onClick: () => {
              re(!0)
            },
            children: [(0, te.jsx)(Ge.e, {
              name: "arrows-left-right"
            }), " ", je("shaderPackListing:compare")]
          }), Ye && null !== Ne && (0, te.jsx)(be, {
            item: Qe,
            packUrl: fe,
            baselineUrl: (0, ae.q)(ie, Ne, Re, "large")
          }), Ye && (0, te.jsx)(de, {
            side: "Left",
            onClick: () => {
              re(!1)
            },
            children: je("shaderPackListing:withPack")
          }), Ye && (0, te.jsx)(de, {
            side: "Right",
            onClick: () => {
              re(!1)
            },
            children: je("shaderPackListing:withoutPack")
          })]
        }), oe && (0, te.jsx)(He, {
          fullUrl: (0, ae.y)(ie, Qe, Re, "full"),
          largeUrl: fe,
          alt: je(ge.ib[Re]),
          onClose: () => {
            Ke(!1)
          }
        })]
      })
    }

    function He(ee) {
      let {
        fullUrl: Qe,
        largeUrl: je,
        alt: Me,
        onClose: ae
      } = ee;
      const Re = (0, le.useRef)(null);
      return (0, Ue.u)("popup", Re, ae), (0, le.useEffect)((() => {
        function ee(ee) {
          "Escape" === ee.key && (ee.stopPropagation(), ae())
        }
        return window.addEventListener("keydown", ee, !0), () => {
          window.removeEventListener("keydown", ee, !0)
        }
      }), [ae]), (0, Le.createPortal)((0, te.jsxs)("div", {
        ref: Re,
        className: "ShaderPackFullSize",
        onClick: ae,
        children: [(0, te.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Qe,
          alt: Me,
          draggable: !1,
          style: {
            backgroundImage: `url(${je})`
          }
        }), (0, te.jsx)(Ke.p, {
          className: "ShaderPackFullSizeClose",
          onClick: ae
        })]
      }), document.body)
    }
    const se = 5;

    function be(ee) {
      let {
        item: Qe,
        packUrl: je,
        baselineUrl: Me
      } = ee;
      const {
        t: Re
      } = (0, ce.F)(), [ne, Ye] = (0, le.useState)(50), re = (0, le.useRef)(!1), oe = (0, le.useRef)(null), {
        width: Ke,
        height: ie
      } = ae.u.large;

      function Ae(ee) {
        Ye((Qe => (0, Te.e)(Qe + ee, 0, 100)))
      }

      function we(ee) {
        const Qe = ee.currentTarget.getBoundingClientRect();
        Ye((0, Te.e)((ee.clientX - Qe.left) / Qe.width * 100, 0, 100))
      }
      return (0, qe.d)(oe, {
        adjust: ee => {
          Ae(ee * se)
        },
        setFraction: ee => {
          Ye(100 * ee)
        },
        endDrag: () => {}
      }), (0, te.jsxs)("div", {
        ref: oe,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Re("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(ne),
        style: {
          "--split": `${ne}%`
        },
        onKeyDown: function(ee) {
          const Qe = "ArrowLeft" === ee.key ? -se : "ArrowRight" === ee.key ? se : 0;
          0 !== Qe && (ee.preventDefault(), Ae(Qe))
        },
        onPointerDown: ee => {
          re.current = !0, ee.currentTarget.setPointerCapture(ee.pointerId), we(ee)
        },
        onPointerMove: ee => {
          re.current && we(ee)
        },
        onPointerUp: () => {
          re.current = !1
        },
        onPointerCancel: () => {
          re.current = !1
        },
        children: [(0, te.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Me,
          width: Ke,
          height: ie,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${je})`
          }
        }), (0, te.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, te.jsx)("img", {
          className: "ShaderPackComparePack",
          src: je,
          width: Ke,
          height: ie,
          alt: "",
          draggable: !1
        }), (0, te.jsx)(Ce.e, {
          item: Qe,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function de(ee) {
      let {
        side: Qe,
        onClick: je,
        children: le
      } = ee;
      return (0, te.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Qe}`,
        onClick: je,
        children: (0, te.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: le
        })
      })
    }
    var ke = je(7046),
      Oe = je(988),
      Xe = je(1117),
      xe = je(5e3);
    const Ee = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Ve(ee) {
      const {
        userContext: Qe
      } = (0, Pe.c)(), [Me, ae] = (0, le.useState)(null), [Re, ne] = (0, le.useState)(!1), [Ye, re] = (0, le.useState)(!1), [oe, Ke] = (0, le.useState)(null), ie = null === ee || void 0 === ee ? void 0 : ee.packId, Ae = null === ee || void 0 === ee ? void 0 : ee.sourceHash;
      return (0, le.useEffect)((() => {
        if (ne(!1), Ke(null), void 0 === ie) return;
        let ee = !1;
        return Promise.all([(0, pe.hasUsableWebGpuAdapter)(), (0, xe.h)()]).then((Qe => {
          let [je, le] = Qe;
          var Me;
          ee || (ae(je), ne((null === le || void 0 === le || null === (Me = le.listing) || void 0 === Me ? void 0 : Me.packId) === ie && le.listing.sourceHash === Ae))
        })).catch((Qe => {
          console.error("Failed to check whether this shader pack can be used", Qe), ee || ae(!1)
        })), () => {
          ee = !0
        }
      }), [ie, Ae]), {
        webGpuUsable: Me,
        inUse: Re,
        busy: Ye,
        errorKey: oe,
        use: () => {
          null !== ee && async function(ee) {
            re(!0), Ke(null);
            try {
              const {
                installListedShaderPack: le
              } = await Promise.all([je.e(101), je.e(164), je.e(162), je.e(337)]).then((() => je(44937))), Me = await le({
                packId: ee.packId,
                sourceHash: ee.sourceHash,
                name: ee.name,
                ownerName: ee.ownerName,
                description: ee.description
              });
              if ("failed" === Me.kind) return void Ke(Ee[Me.reason]);
              ne(!0), me.b.recordShaderPackDownload(Qe, ee.packId).catch((ee => {
                console.error("Failed to count a shader pack's download", ee)
              })), (0, ke.j)()
            } catch (le) {
              console.error("Failed to use the shader pack", le), Ke("shaderPack:unexpectedError")
            } finally {
              re(!1)
            }
          }(ee)
        }
      }
    }

    function ue(ee) {
      let {
        packUse: Qe
      } = ee;
      const {
        t: je
      } = (0, ce.F)(), {
        webGpuUsable: le,
        inUse: Me,
        busy: ae,
        errorKey: Re,
        use: ne
      } = Qe, Ye = (0, Xe.b)(), re = Me && !Ye;
      return (0, te.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, te.jsxs)(Ke.t, {
          disabled: !0 !== le || Me || Ye,
          loading: ae,
          onClick: ne,
          children: [(0, te.jsx)(Ge.e, {
            name: re ? "check" : "download"
          }), " ", je(re ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Ye && (0, te.jsx)("div", {
          className: "ShaderPackUseNote",
          children: je("shaderPack:pausedOnIos")
        }), !Ye && !1 === le && (0, te.jsx)("div", {
          className: "ShaderPackUseNote",
          children: je((0, Oe.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Re && (0, te.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: je(Re)
        })]
      })
    }

    function Ze() {
      var ee;
      const {
        t: Qe
      } = (0, ce.F)(), je = (0, oe.useNavigatePreserveSearch)(), {
        packId: ae
      } = (0, Me.z)(), {
        userContext: Re,
        isUserContextUpdating: ne
      } = (0, Pe.c)(), [ie, we] = (0, le.useState)(null), [fe, pe] = (0, le.useState)(null), [ve, Se] = (0, le.useState)(0), he = (0, le.useRef)(0);

      function Ge() {
        var ee;
        null !== (ee = (0, oe.getPreviousLocation)()) && void 0 !== ee && ee.startsWith(ge.W) ? je(-1) : je(ge.W)
      }(0, Ne.d)(Ge), (0, We.d)(), (0, le.useEffect)((() => {
        if (ne || void 0 === ae) return;
        const ee = ++he.current;
        pe(null), me.b.getShaderPack(Re, ae).then((Qe => {
          he.current === ee && we(Qe)
        })).catch((Qe => {
          he.current === ee && (console.error("Failed to get the shader pack", Qe), we(null), pe({
            error: Qe
          }))
        }))
      }), [ae, Re, ne, ve]);
      const Fe = () => {
          Se((ee => ee + 1))
        },
        Be = (null === ie || void 0 === ie ? void 0 : ie.packId) === ae ? ie : null,
        Le = (0, We.n)(),
        Te = Ve(null !== (ee = null === Be || void 0 === Be ? void 0 : Be.live) && void 0 !== ee ? ee : null),
        Ue = null !== Be && void 0 !== Be && Be.live ? (0, te.jsx)(De, {
          item: Be.live,
          favourites: Le,
          packUse: Te
        }) : null;
      return (0, te.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Be && (0, te.jsx)(Ae.d, {
          meta: (0, Ye.O)(Be.name)
        }), (0, te.jsx)(Ke.e, {
          onClick: Ge,
          children: Qe("shaderPackListing:backToPacks")
        }), null === Be && null === fe && (0, te.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, te.jsx)(re.d, {})
        }), null !== fe && (0, te.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, ge.x)(fe.error, Qe, "shaderPackListing:loadPackFailed"), (0, te.jsx)(Ke.i, {
            onClick: Fe,
            children: Qe("general:tryAgain")
          })]
        }), null !== Be && null === fe && (0, te.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, te.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, te.jsx)("h1", {
              className: "FullyFancyText",
              children: Be.name
            }), Ue]
          }), Be.live && (0, te.jsx)(Ie, {
            item: Be.live
          }), Be.live && (0, te.jsx)(eQ, {
            item: Be.live,
            ownerPreview: Be.ownerPreview,
            bloxdhubSlug: Be.bloxdhubSlug,
            actions: Ue
          }), Be.owner && (0, te.jsx)(ze, {
            details: Be,
            owner: Be.owner,
            onChanged: Fe
          })]
        })]
      })
    }

    function De(ee) {
      let {
        item: Qe,
        favourites: je,
        packUse: le
      } = ee;
      const Me = je.isFavourite(Qe.packId);
      return (0, te.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [pe.featureFlags.settings.canUseShaderPacks && (0, te.jsx)(ue, {
          packUse: le
        }), (0, te.jsx)(Ke.F, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            je.toggle(Qe.packId)
          },
          isLiked: !0 === Me,
          isLoading: null === Me
        })]
      })
    }

    function eQ(ee) {
      let {
        item: Qe,
        ownerPreview: je,
        bloxdhubSlug: le,
        actions: Me
      } = ee;
      const {
        t: ne
      } = (0, ce.F)(), Ye = (0, fe.r)(), re = null === le ? null : (0, ae.f)(le);
      return (0, te.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Qe.description && (0, te.jsx)("p", {
          className: "ShaderPackDescription",
          children: Qe.description
        }), (0, te.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== je || null !== re) && (0, te.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== je ? (0, te.jsxs)(te.Fragment, {
              children: [(0, te.jsx)(we.d, {
                playerSocialPreview: je,
                showLocation: !1,
                linkToProfile: !0
              }), null !== re && (0, te.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: re,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, te.jsx)("img", {
                  src: ve,
                  alt: ae.d
                })
              })]
            }) : (0, te.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: re,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [ae.d, (0, te.jsx)("img", {
                src: ve,
                alt: ""
              })]
            })
          }), ge.A.filter((ee => Qe.features.includes(ee))).map((ee => (0, te.jsx)(oe.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, ge.M)(ee),
            children: ne(ge.O[ee])
          }, ee)))]
        }), Me, (0, te.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, te.jsxs)("div", {
            children: [(0, te.jsx)("dt", {
              children: ne("shaderPackListing:downloads")
            }), (0, te.jsx)("dd", {
              children: (0, Re.T)(Qe.downloads)
            })]
          }), (0, te.jsx)(QQ, {
            label: ne("shaderPackListing:updated"),
            time: Qe.listedUpdatedAt,
            now: Ye
          }), (0, te.jsx)(QQ, {
            label: ne("shaderPackListing:created"),
            time: Qe.publishedAt,
            now: Ye
          }), null !== Qe.gpuCost && (0, te.jsxs)("div", {
            children: [(0, te.jsx)("dt", {
              children: ne("shaderPackListing:lag")
            }), (0, te.jsx)("dd", {
              children: ne("shaderPackListing:lagPercent", {
                percent: String((0, ge.T)(Qe.gpuCost))
              })
            })]
          }), (0, te.jsxs)("div", {
            children: [(0, te.jsx)("dt", {
              children: ne("shaderPackListing:size")
            }), (0, te.jsx)("dd", {
              children: ne("shaderPackListing:sizeValue", {
                kilobytes: String((0, ge.S)(Qe.sourceBytes))
              })
            })]
          }), (0, te.jsxs)("div", {
            children: [(0, te.jsx)("dt", {
              children: ne("shaderPackListing:files")
            }), (0, te.jsx)("dd", {
              children: Qe.fileCount
            })]
          })]
        })]
      })
    }

    function QQ(ee) {
      let {
        label: Qe,
        time: je,
        now: le
      } = ee;
      const {
        t: Me,
        selectedLanguage: ae
      } = (0, ce.F)(), Re = new Date(je);
      let Ye = Re.toLocaleDateString();
      if (le - je <= 30 * ne.g) {
        const ee = (0, ce.r)(ae.code, "shaderPackListing:timeAgo");
        Ye = Me("shaderPackListing:timeAgo", {
          time: (0, ne.jb)(ee, je, le)
        })
      }
      return (0, te.jsx)(ie.g, {
        tooltipInner: Re.toLocaleString(),
        children: (0, te.jsxs)("div", {
          children: [(0, te.jsx)("dt", {
            children: Qe
          }), (0, te.jsx)("dd", {
            children: Ye
          })]
        })
      })
    }
  },
  8597: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(1515);

    function ne(ee) {
      let {
        item: Qe,
        className: je
      } = ee;
      const {
        t: le
      } = (0, ae.F)();
      return null === Qe.renderId || Qe.previewsOutdated ? (0, Re.jsx)("div", {
        className: Me()("ShaderPackPreviewsNotice", je),
        children: (0, Re.jsx)("span", {
          children: le(null === Qe.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8614: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(8588),
      Re = je(1412),
      ne = je(8583),
      Ye = je(1515);

    function re(ee) {
      let {
        selected: Qe,
        onSelect: je,
        imageUrl: le
      } = ee;
      const {
        t: re
      } = (0, Re.F)();
      return (0, Ye.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: ae.K.map((ee => {
          const ae = le(ee);
          return (0, Ye.jsxs)("button", {
            type: "button",
            "aria-pressed": ee === Qe,
            className: Me()("ShaderPackViewOption", {
              Selected: ee === Qe
            }),
            onClick: () => {
              je(ee)
            },
            children: [null !== ae && (0, Ye.jsx)("img", {
              src: ae,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Ye.jsx)("span", {
              className: "SmallTextBold",
              children: re(ne.ib[ee])
            })]
          }, ee)
        }))
      })
    }
  },
  7081: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      d: () => Re
    });
    var le = je(69);
    const Me = new WeakMap,
      ae = ee => {
        var Qe;
        const je = ee.closest("[data-pad-slider]");
        return je && null !== (Qe = Me.get(je)) && void 0 !== Qe ? Qe : null
      },
      Re = (ee, Qe) => {
        const je = (0, le.useRef)(Qe);
        je.current = Qe, (0, le.useEffect)((() => {
          if (ee.current) return ((ee, Qe) => (Me.set(ee, Qe), () => {
            Me.get(ee) === Qe && Me.delete(ee)
          }))(ee.current, {
            adjust: ee => {
              je.current.adjust(ee)
            },
            setFraction: ee => {
              je.current.setFraction(ee)
            },
            endDrag: () => {
              je.current.endDrag()
            }
          })
        }), [ee])
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);