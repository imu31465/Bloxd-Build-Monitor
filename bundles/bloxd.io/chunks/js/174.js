export const id = 174;
export const ids = [174];
export const modules = {
  9338: (pp, op, gp) => {
    gp.d(op, {
      d: () => Cp,
      f: () => vp,
      i: () => ip,
      m: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(9341),
      zp = gp(6499),
      Op = gp(1847),
      Dp = gp(4904),
      ap = gp(1396),
      Bp = gp.n(ap),
      Ip = gp(1840),
      lp = gp(2348),
      bp = gp(9330),
      jp = gp(9364),
      qp = gp(1620);

    function Cp(pp) {
      let {
        label: op,
        onClick: gp,
        checked: Zp,
        circleInfoText: Tp,
        className: Dp,
        disabled: ap,
        note: Ip
      } = pp;
      return (0, qp.jsxs)("div", {
        "aria-disabled": ap || void 0,
        "data-pad-focusable": !0,
        className: Bp()("SettingBox CheckboxContainer", {
          [Dp]: Dp,
          SettingBoxDisabled: ap
        }),
        onClick: () => {
          ap || gp(!Zp)
        },
        children: [(0, qp.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, qp.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, qp.jsx)(zp.d, {
              className: "SettingsCheckbox",
              checked: Zp,
              disabled: ap,
              onChange: () => {}
            })
          }), (0, qp.jsxs)("div", {
            className: "CheckboxText",
            children: [op, Tp && (0, qp.jsx)("span", {
              onClick: pp => pp.stopPropagation(),
              children: (0, qp.jsx)(Op.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Tp
              })
            })]
          })]
        }), Ip && (0, qp.jsx)("div", {
          className: "SettingNote",
          children: Ip
        })]
      })
    }

    function ip(pp) {
      let {
        name: op,
        onChange: gp,
        min: Tp,
        max: zp,
        step: Dp,
        initValue: ap,
        circleInfoText: Ip,
        format: lp,
        formatLabel: bp = lp,
        className: jp,
        padStep: Cp,
        disabled: ip = !1,
        selectableMax: Up,
        cappedNote: rp,
        cappedNoteOnPush: Vp = !1,
        note: vp,
        onChangeComplete: Sp,
        labelAction: Rp
      } = pp;
      const [Fp, Ap] = (0, Zp.useState)(ap), yp = (0, Zp.useRef)(ap), [sp, Jp] = (0, Zp.useState)(!1);
      (0, Zp.useEffect)((() => {
        ap !== yp.current && Jp(!1), yp.current = ap, Ap(ap)
      }), [ap]), (0, Zp.useEffect)((() => {
        Jp(!1)
      }), [Up]);
      const Lp = void 0 !== Up && Up < zp,
        kp = Lp ? {
          "--slider-selectable": (Up - Tp) / (zp - Tp)
        } : void 0,
        Mp = Lp && rp && (!Vp || sp) ? rp : vp,
        np = (0, qp.jsxs)("div", {
          className: "SliderText",
          children: [`${op}: ${bp?bp(Fp):Fp}`, Ip && (0, qp.jsx)(Op.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ip
          })]
        });
      return (0, qp.jsxs)("div", {
        className: Bp()("SettingBox SettingsSliderDiv", {
          [jp]: jp,
          SettingBoxDisabled: ip,
          SliderCapped: Lp
        }),
        style: kp,
        children: [void 0 === Rp && np, void 0 !== Rp && (0, qp.jsxs)("div", {
          className: "SliderHeader",
          children: [np, Rp]
        }), (0, qp.jsx)("div", {
          className: "SliderDiv",
          children: (0, qp.jsx)(dp, {
            value: Fp,
            min: Tp,
            max: zp,
            step: Dp,
            onChange: pp => {
              if (Lp && pp > Up && Jp(!0), Lp && pp >= Up && Fp === Up) return;
              const op = Lp ? Math.min(pp, Up) : pp;
              Lp && op < Up && Jp(!1), yp.current = op, Ap(op), gp(op)
            },
            onChangeComplete: Sp && (() => {
              Sp(yp.current)
            }),
            format: lp,
            padStep: Cp,
            disabled: ip
          })
        }), Mp && (0, qp.jsx)("div", {
          className: "SettingNote",
          children: Mp
        })]
      })
    }
    const Up = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function rp(pp) {
      var op;
      return (null !== (op = String(pp).split(".")[1]) && void 0 !== op ? op : "").length
    }

    function dp(pp) {
      let {
        value: op,
        min: gp,
        max: zp,
        step: Op,
        onChange: Dp,
        orientation: ap,
        reverse: Bp,
        setIsChanging: Ip,
        tooltip: lp,
        labels: Cp,
        handleLabel: ip,
        format: dp,
        onChangeStart: Vp,
        onChangeComplete: vp,
        padStep: Sp,
        disabled: Rp = !1
      } = pp;
      const Fp = (0, Zp.useRef)(null),
        Ap = (0, Zp.useRef)(null);
      (0, Zp.useLayoutEffect)((() => {
        var pp, op, gp;
        const Zp = null !== (pp = null === (op = Fp.current) || void 0 === op ? void 0 : op.querySelector(".rangeslider")) && void 0 !== pp ? pp : null;
        null === Zp || void 0 === Zp || Zp.setAttribute("data-pad-slider", ""), null === Zp || void 0 === Zp || Zp.setAttribute("data-pad-focusable", ""), null === Zp || void 0 === Zp || null === (gp = Zp.querySelector(".rangeslider__handle")) || void 0 === gp || gp.setAttribute("data-pad-slider-handle", ""), Ap.current = Zp
      }), []), (0, Zp.useLayoutEffect)((() => {
        var pp, op;
        Rp ? null === (pp = Ap.current) || void 0 === pp || pp.setAttribute("aria-disabled", "true") : null === (op = Ap.current) || void 0 === op || op.removeAttribute("aria-disabled")
      }), [Rp]);
      const yp = Math.max(rp(Op), rp(gp)),
        sp = pp => {
          if (pp >= zp) return zp;
          if (pp <= gp) return gp;
          const op = Number((Math.round((pp - gp) / Op) * Op + gp).toFixed(yp));
          return Math.min(zp, Math.max(gp, op))
        },
        Jp = (0, Zp.useRef)(vp);
      Jp.current = vp, (0, Zp.useEffect)((() => {
        const pp = Fp.current;
        if (!pp) return;
        const op = pp => {
          var op;
          Up.has(pp.key) && (null === (op = Jp.current) || void 0 === op || op.call(Jp))
        };
        return pp.addEventListener("keyup", op), () => {
          pp.removeEventListener("keyup", op)
        }
      }), []);
      const Lp = (0, Zp.useRef)(null),
        kp = (0, Zp.useRef)((() => {}));
      kp.current = () => {
        null === Ip || void 0 === Ip || Ip(!1), null === vp || void 0 === vp || vp()
      }, (0, Zp.useLayoutEffect)((() => {
        const pp = Lp.current,
          op = Fp.current;
        let gp = !1;
        const Zp = () => {
            pp.state.active && pp.handleEnd()
          },
          Tp = pp => {
            gp = Array.from(pp.touches).some((pp => pp.target instanceof Node && op.contains(pp.target))), "touchcancel" !== pp.type || gp || Zp()
          },
          zp = () => {
            gp || document.hasFocus() || Zp()
          },
          Op = pp => {
            gp || pp.buttons !== 1 << [0, 2, 1][pp.button] || Zp()
          };
        return op.addEventListener("touchstart", Tp, !0), op.addEventListener("touchend", Tp, !0), op.addEventListener("touchcancel", Tp, !0), window.addEventListener("blur", zp), document.addEventListener("mousedown", Op, !0), () => {
          op.removeEventListener("touchstart", Tp, !0), op.removeEventListener("touchend", Tp, !0), op.removeEventListener("touchcancel", Tp, !0), window.removeEventListener("blur", zp), document.removeEventListener("mousedown", Op, !0), document.removeEventListener("mousemove", pp.handleDrag), document.removeEventListener("mouseup", pp.handleEnd), pp.state.active && kp.current()
        }
      }), []);
      const Mp = (0, Zp.useRef)(!1);
      return (0, bp.h)(Ap, {
        adjust: pp => {
          if (Rp) return;
          const Zp = null !== Sp && void 0 !== Sp ? Sp : Math.max(Op, Math.round((zp - gp) / 20 / Op) * Op),
            Tp = sp(op + pp * Zp * (Bp ? -1 : 1));
          Tp !== op && (null === Vp || void 0 === Vp || Vp(), Dp(Tp), null === vp || void 0 === vp || vp())
        },
        setFraction: pp => {
          if (Rp) return;
          const Zp = sp(gp + (Bp ? 1 - pp : pp) * (zp - gp));
          Zp !== op && (Mp.current || (Mp.current = !0, null === Vp || void 0 === Vp || Vp()), Dp(Zp))
        },
        endDrag: () => {
          Mp.current && (Mp.current = !1, null === vp || void 0 === vp || vp())
        }
      }), (0, qp.jsx)("div", {
        ref: Fp,
        style: {
          display: "contents"
        },
        ...jp.d,
        children: (0, qp.jsx)(Tp.b, {
          ref: Lp,
          value: op,
          min: gp,
          max: zp,
          step: Op,
          onChange: (pp, op) => {
            if ("keydown" !== op.type) {
              if ("mousemove" === op.type && 0 === op.buttons) return void Lp.current.handleEnd();
              if (Lp.current.state.limit <= 0) return
            }
            Dp(sp(pp))
          },
          orientation: ap,
          reverse: Bp,
          tooltip: lp,
          labels: Cp,
          handleLabel: ip,
          format: dp,
          onChangeStart: () => {
            null === Vp || void 0 === Vp || Vp(), null === Ip || void 0 === Ip || Ip(!0)
          },
          onChangeComplete: () => {
            kp.current()
          }
        })
      })
    }
    async function Vp() {
      const pp = Ip.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await pp.getResult() && (0, lp.reloadBloxd)()
    }

    function vp(pp) {
      let {
        label: op,
        options: gp,
        value: Zp,
        onChange: Tp,
        circleInfoText: zp
      } = pp;
      return (0, qp.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, qp.jsxs)("div", {
          className: "SliderText",
          children: [op, zp && (0, qp.jsx)(Op.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: zp
          })]
        }), (0, qp.jsx)(Dp.d, {
          ariaLabel: op,
          options: gp,
          value: Zp,
          onChange: Tp
        })]
      })
    }
  },
  9317: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => po
    });
    var Zp = gp(64),
      Tp = gp(2030),
      zp = gp(9230),
      Op = gp(421),
      Dp = gp(441),
      ap = gp(2056),
      Bp = gp(1962),
      Ip = gp(2023),
      lp = gp(1954),
      bp = gp(1847),
      jp = gp(2126),
      qp = gp(4782),
      Cp = gp(5412),
      ip = gp(6689),
      Up = gp(1437),
      rp = gp(2011),
      dp = gp(106),
      Vp = gp(1521);
    const vp = gp.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Sp = gp(1396),
      Rp = gp.n(Sp),
      Fp = gp(1875),
      Ap = gp(1840),
      yp = gp(9224),
      sp = gp(1620);
    const Jp = (0, Zp.lazy)((() => Promise.all([gp.e(145), gp.e(104), gp.e(176), gp.e(175), gp.e(152), gp.e(711)]).then((() => gp(9264))).then((pp => ({
      default: pp.ShaderPackPublishForm
    })))));

    function Lp(pp) {
      let {
        details: op,
        owner: gp,
        onChanged: Tp
      } = pp;
      const {
        t: Op
      } = (0, Vp.D)(), Dp = (0, Ip.useNavigatePreserveSearch)(), {
        userContext: ap
      } = (0, Up.d)(), [bp, jp] = (0, Zp.useState)(!1), [qp, Cp] = (0, Zp.useState)(null), [ip, dp] = (0, Zp.useState)(!1), {
        packId: vp,
        name: Sp,
        description: Lp,
        live: kp
      } = op;
      async function Mp(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp;
        jp(!0), Cp(null);
        try {
          await pp(), op()
        } catch (gp) {
          console.error("Failed to change a shader pack", gp), Cp((0, yp.u)(gp, Op, "shaderPackListing:ownerActionFailed"))
        } finally {
          jp(!1)
        }
      }
      const np = (0, yp.p)(ap);
      return (0, sp.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, sp.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Op("general:manage")
        }), (0, yp.S)(gp, !(null === kp || void 0 === kp || !kp.renderId), Date.now(), Op).map((pp => (0, sp.jsxs)("div", {
          className: Rp()("ShaderPackOwnerNotice", {
            Warning: "warning" === pp.tone
          }),
          children: [(0, sp.jsx)(Fp.e, {
            name: "warning" === pp.tone ? "triangle-exclamation" : "circle-info"
          }), (0, sp.jsxs)("div", {
            children: [pp.text, pp.detail && (0, sp.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: pp.detail
            })]
          })]
        }, pp.text))), op.ban && (0, sp.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, sp.jsx)(Fp.e, {
            name: "ban"
          }), (0, sp.jsxs)("div", {
            children: ["Banned by ", op.ban.byName, " on ", new Date(op.ban.at).toLocaleString()]
          })]
        }), qp && (0, sp.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: qp
        }), (0, sp.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, sp.jsxs)(lp.Y, {
            disabled: bp,
            onClick: () => {
              !async function() {
                const pp = await Ap.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Sp,
                  maxLength: zp.A,
                  submitText: "general:save",
                  validate: pp => pp.trim().length < zp.B ? Op("shaderPackListing:nameTooShort", {
                    min: String(zp.B)
                  }) : null
                }).getResult();
                "notificationTornDown" !== pp && "submit" === (null === pp || void 0 === pp ? void 0 : pp.type) && pp.value.trim() !== Sp && await Mp((() => rp.d.updateShaderPack(ap, {
                  packId: vp,
                  name: pp.value.trim()
                })))
              }()
            },
            children: [(0, sp.jsx)(Fp.e, {
              name: "pen"
            }), " ", Op("shaderPackListing:rename")]
          }), (0, sp.jsxs)(lp.Y, {
            disabled: bp,
            onClick: () => {
              !async function() {
                const pp = await Ap.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Lp,
                  maxLength: zp.r,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== pp && "submit" === (null === pp || void 0 === pp ? void 0 : pp.type) && pp.value.trim() !== Lp && await Mp((() => rp.d.updateShaderPack(ap, {
                  packId: vp,
                  description: pp.value.trim()
                })))
              }()
            },
            children: [(0, sp.jsx)(Fp.e, {
              name: "file-lines"
            }), " ", Op("shaderPackListing:editDescription")]
          }), (0, sp.jsxs)(lp.Y, {
            disabled: bp || gp.isBanned && !gp.listed,
            onClick: () => {
              Mp((() => rp.d.updateShaderPack(ap, {
                packId: vp,
                listed: !gp.listed
              })))
            },
            children: [(0, sp.jsx)(Fp.e, {
              name: gp.listed ? "eye-slash" : "eye"
            }), " ", Op(gp.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !gp.isBanned && (0, sp.jsxs)(lp.d, {
            disabled: bp,
            onClick: () => {
              dp(!ip)
            },
            children: [(0, sp.jsx)(Fp.e, {
              name: "upload"
            }), " ", Op("shaderPackListing:uploadVersion")]
          }), (0, sp.jsxs)(lp.V, {
            disabled: bp || gp.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Ap.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Mp((() => rp.d.deleteShaderPack(ap, vp)), (() => {
                  Dp(`${yp.Q}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, sp.jsx)(Fp.e, {
              name: "trash-can"
            }), " ", Op("general:delete")]
          }), np && (0, sp.jsxs)(lp.V, {
            disabled: bp,
            onClick: () => {
              Mp((() => rp.d.setShaderPackBanned(ap, vp, !gp.isBanned)))
            },
            children: [(0, sp.jsx)(Fp.e, {
              name: gp.isBanned ? "circle-check" : "ban"
            }), " ", gp.isBanned ? "Unban" : "Ban"]
          })]
        }), ip && (0, sp.jsx)(Zp.Suspense, {
          fallback: (0, sp.jsx)(Bp.d, {}),
          children: (0, sp.jsx)(Jp, {
            existing: {
              packId: vp,
              name: Sp,
              description: Lp
            },
            onPublished: () => {
              dp(!1), Tp()
            }
          })
        })]
      })
    }
    var kp = gp(79),
      Mp = gp(2550),
      np = gp(1631),
      Xp = gp(9330),
      mp = gp(1531),
      Wp = gp(9241),
      cp = gp(9233),
      Gp = gp(9258),
      wp = gp(1607);

    function Pp(pp) {
      let {
        item: op
      } = pp;
      const {
        t: gp
      } = (0, Vp.D)(), [Tp] = (0, Wp.j)(), [Op, Dp] = (0, Zp.useState)(Tp), [ap, Bp] = (0, Zp.useState)(!1), [Ip, lp] = (0, Zp.useState)(!1), {
        s3Url: bp
      } = mp.clientSideServerUrls, {
        width: jp,
        height: qp
      } = zp.t.large, Cp = (0, zp.v)(bp, op, Op, "large"), {
        renderVersion: ip
      } = op;
      return (0, sp.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, sp.jsx)(Gp.e, {
          selected: Op,
          onSelect: pp => {
            Dp(pp), Bp(!1)
          },
          imageUrl: pp => (0, zp.v)(bp, op, pp, "thumb")
        }), (0, sp.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!ap && (0, sp.jsxs)(wp.b, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === ip ? void 0 : gp("shaderPackListing:fullSize"),
            disabled: null === ip,
            onClick: () => {
              lp(!0)
            },
            children: [(0, sp.jsx)("img", {
              src: Cp,
              width: jp,
              height: qp,
              alt: gp(yp._[Op]),
              draggable: !1
            }), (0, sp.jsx)(cp.d, {
              item: op
            })]
          }), !ap && null !== ip && (0, sp.jsxs)(Qp, {
            side: "Right",
            onClick: () => {
              Bp(!0)
            },
            children: [(0, sp.jsx)(Fp.e, {
              name: "arrows-left-right"
            }), " ", gp("shaderPackListing:compare")]
          }), ap && null !== ip && (0, sp.jsx)(xp, {
            item: op,
            packUrl: Cp,
            baselineUrl: (0, zp.q)(bp, ip, Op, "large")
          }), ap && (0, sp.jsx)(Qp, {
            side: "Left",
            onClick: () => {
              Bp(!1)
            },
            children: gp("shaderPackListing:withPack")
          }), ap && (0, sp.jsx)(Qp, {
            side: "Right",
            onClick: () => {
              Bp(!1)
            },
            children: gp("shaderPackListing:withoutPack")
          })]
        }), Ip && (0, sp.jsx)(Hp, {
          fullUrl: (0, zp.v)(bp, op, Op, "full"),
          largeUrl: Cp,
          alt: gp(yp._[Op]),
          onClose: () => {
            lp(!1)
          }
        })]
      })
    }

    function Hp(pp) {
      let {
        fullUrl: op,
        largeUrl: gp,
        alt: Tp,
        onClose: zp
      } = pp;
      const Op = (0, Zp.useRef)(null);
      return (0, np.p)("popup", Op, zp), (0, Zp.useEffect)((() => {
        function pp(pp) {
          "Escape" === pp.key && (pp.stopPropagation(), zp())
        }
        return window.addEventListener("keydown", pp, !0), () => {
          window.removeEventListener("keydown", pp, !0)
        }
      }), [zp]), (0, kp.createPortal)((0, sp.jsxs)("div", {
        ref: Op,
        className: "ShaderPackFullSize",
        onClick: zp,
        children: [(0, sp.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: op,
          alt: Tp,
          draggable: !1,
          style: {
            backgroundImage: `url(${gp})`
          }
        }), (0, sp.jsx)(lp.i, {
          className: "ShaderPackFullSizeClose",
          onClick: zp
        })]
      }), document.body)
    }
    const Yp = 5;

    function xp(pp) {
      let {
        item: op,
        packUrl: gp,
        baselineUrl: Tp
      } = pp;
      const {
        t: Op
      } = (0, Vp.D)(), [Dp, ap] = (0, Zp.useState)(50), Bp = (0, Zp.useRef)(!1), Ip = (0, Zp.useRef)(null), {
        width: lp,
        height: bp
      } = zp.t.large;

      function jp(pp) {
        ap((op => (0, Mp.c)(op + pp, 0, 100)))
      }

      function qp(pp) {
        const op = pp.currentTarget.getBoundingClientRect();
        ap((0, Mp.c)((pp.clientX - op.left) / op.width * 100, 0, 100))
      }
      return (0, Xp.h)(Ip, {
        adjust: pp => {
          jp(pp * Yp)
        },
        setFraction: pp => {
          ap(100 * pp)
        },
        endDrag: () => {}
      }), (0, sp.jsxs)(wp.b, {
        level: 3,
        surface: "raised",
        ref: Ip,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Op("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Dp),
        style: {
          "--split": `${Dp}%`
        },
        onKeyDown: function(pp) {
          const op = "ArrowLeft" === pp.key ? -Yp : "ArrowRight" === pp.key ? Yp : 0;
          0 !== op && (pp.preventDefault(), jp(op))
        },
        onPointerDown: pp => {
          Bp.current = !0, pp.currentTarget.setPointerCapture(pp.pointerId), qp(pp)
        },
        onPointerMove: pp => {
          Bp.current && qp(pp)
        },
        onPointerUp: () => {
          Bp.current = !1
        },
        onPointerCancel: () => {
          Bp.current = !1
        },
        children: [(0, sp.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Tp,
          width: lp,
          height: bp,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${gp})`
          }
        }), (0, sp.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, sp.jsx)("img", {
          className: "ShaderPackComparePack",
          src: gp,
          width: lp,
          height: bp,
          alt: "",
          draggable: !1
        }), (0, sp.jsx)(cp.d, {
          item: op,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Qp(pp) {
      let {
        side: op,
        onClick: gp,
        children: Zp
      } = pp;
      return (0, sp.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${op}`,
        onClick: gp,
        children: (0, sp.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Zp
        })
      })
    }
    var Ep = gp(9338),
      hp = gp(1064),
      tp = gp(1144),
      ep = gp(5617);
    const fp = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Kp(pp) {
      const {
        userContext: op
      } = (0, Up.d)(), [Tp, zp] = (0, Zp.useState)(null), [Op, Dp] = (0, Zp.useState)(!1), [ap, Bp] = (0, Zp.useState)(!1), [Ip, lp] = (0, Zp.useState)(null), bp = null === pp || void 0 === pp ? void 0 : pp.packId, jp = null === pp || void 0 === pp ? void 0 : pp.sourceHash;
      return (0, Zp.useEffect)((() => {
        if (Dp(!1), lp(null), void 0 === bp) return;
        let pp = !1;
        return Promise.all([(0, dp.hasUsableWebGpuAdapter)(), (0, ep.c)()]).then((op => {
          let [gp, Zp] = op;
          var Tp;
          pp || (zp(gp), Dp((null === Zp || void 0 === Zp || null === (Tp = Zp.listing) || void 0 === Tp ? void 0 : Tp.packId) === bp && Zp.listing.sourceHash === jp))
        })).catch((op => {
          console.error("Failed to check whether this shader pack can be used", op), pp || zp(!1)
        })), () => {
          pp = !0
        }
      }), [bp, jp]), {
        webGpuUsable: Tp,
        inUse: Op,
        busy: ap,
        errorKey: Ip,
        use: () => {
          null !== pp && async function(pp) {
            Bp(!0), lp(null);
            try {
              const {
                installListedShaderPack: Zp
              } = await Promise.all([gp.e(104), gp.e(176), gp.e(175), gp.e(182)]).then((() => gp(42828))), Tp = await Zp({
                packId: pp.packId,
                sourceHash: pp.sourceHash,
                name: pp.name,
                ownerName: pp.ownerName,
                description: pp.description
              });
              if ("failed" === Tp.kind) return void lp(fp[Tp.reason]);
              Dp(!0), rp.d.recordShaderPackDownload(op, pp.packId).catch((pp => {
                console.error("Failed to count a shader pack's download", pp)
              })), (0, Ep.m)()
            } catch (Zp) {
              console.error("Failed to use the shader pack", Zp), lp("shaderPack:unexpectedError")
            } finally {
              Bp(!1)
            }
          }(pp)
        }
      }
    }

    function Np(pp) {
      let {
        packUse: op
      } = pp;
      const {
        t: gp
      } = (0, Vp.D)(), {
        webGpuUsable: Zp,
        inUse: Tp,
        busy: zp,
        errorKey: Op,
        use: Dp
      } = op, ap = (0, tp.c)(), Bp = Tp && !ap;
      return (0, sp.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, sp.jsxs)(lp.m, {
          disabled: !0 !== Zp || Tp || ap,
          loading: zp,
          onClick: Dp,
          children: [(0, sp.jsx)(Fp.e, {
            name: Bp ? "check" : "download"
          }), " ", gp(Bp ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), ap && (0, sp.jsx)("div", {
          className: "ShaderPackUseNote",
          children: gp("shaderPack:pausedOnIos")
        }), !ap && !1 === Zp && (0, sp.jsx)("div", {
          className: "ShaderPackUseNote",
          children: gp((0, hp.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Op && (0, sp.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: gp(Op)
        })]
      })
    }

    function po() {
      var pp;
      const {
        t: op
      } = (0, Vp.D)(), gp = (0, Ip.useNavigatePreserveSearch)(), {
        packId: zp
      } = (0, Tp.x)(), {
        userContext: Op,
        isUserContextUpdating: Dp
      } = (0, Up.d)(), [bp, qp] = (0, Zp.useState)(null), [Cp, dp] = (0, Zp.useState)(null), [vp, Sp] = (0, Zp.useState)(0), Rp = (0, Zp.useRef)(0);

      function Fp() {
        var pp;
        null !== (pp = (0, Ip.getPreviousLocation)()) && void 0 !== pp && pp.startsWith(yp.Q) ? gp(-1) : gp(yp.Q)
      }(0, ip.e)(Fp), (0, Wp.d)(), (0, Zp.useEffect)((() => {
        if (Dp || void 0 === zp) return;
        const pp = ++Rp.current;
        dp(null), rp.d.getShaderPack(Op, zp).then((op => {
          Rp.current === pp && qp(op)
        })).catch((op => {
          Rp.current === pp && (console.error("Failed to get the shader pack", op), qp(null), dp({
            error: op
          }))
        }))
      }), [zp, Op, Dp, vp]);
      const Ap = () => {
          Sp((pp => pp + 1))
        },
        Jp = (null === bp || void 0 === bp ? void 0 : bp.packId) === zp ? bp : null,
        kp = (0, Wp.n)(),
        Mp = Kp(null !== (pp = null === Jp || void 0 === Jp ? void 0 : Jp.live) && void 0 !== pp ? pp : null),
        np = null !== Jp && void 0 !== Jp && Jp.live ? (0, sp.jsx)(oo, {
          item: Jp.live,
          favourites: kp,
          packUse: Mp
        }) : null;
      return (0, sp.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Jp && (0, sp.jsx)(jp.c, {
          meta: (0, ap._)(Jp.name)
        }), (0, sp.jsx)(lp.b, {
          onClick: Fp,
          children: op("shaderPackListing:backToPacks")
        }), null === Jp && null === Cp && (0, sp.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, sp.jsx)(Bp.d, {})
        }), null !== Cp && (0, sp.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, yp.u)(Cp.error, op, "shaderPackListing:loadPackFailed"), (0, sp.jsx)(lp.d, {
            onClick: Ap,
            children: op("general:tryAgain")
          })]
        }), null !== Jp && null === Cp && (0, sp.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, sp.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, sp.jsx)("h1", {
              className: "FullyFancyText",
              children: Jp.name
            }), np]
          }), Jp.live && (0, sp.jsx)(Pp, {
            item: Jp.live
          }), Jp.live && (0, sp.jsx)(go, {
            item: Jp.live,
            ownerPreview: Jp.ownerPreview,
            bloxdhubSlug: Jp.bloxdhubSlug,
            actions: np
          }), Jp.owner && (0, sp.jsx)(Lp, {
            details: Jp,
            owner: Jp.owner,
            onChanged: Ap
          })]
        })]
      })
    }

    function oo(pp) {
      let {
        item: op,
        favourites: gp,
        packUse: Zp
      } = pp;
      const Tp = gp.isFavourite(op.packId);
      return (0, sp.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [dp.featureFlags.settings.canUseShaderPacks && (0, sp.jsx)(Np, {
          packUse: Zp
        }), (0, sp.jsx)(lp.B, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            gp.toggle(op.packId)
          },
          isLiked: !0 === Tp,
          isLoading: null === Tp
        })]
      })
    }

    function go(pp) {
      let {
        item: op,
        ownerPreview: gp,
        bloxdhubSlug: Zp,
        actions: Tp
      } = pp;
      const {
        t: Dp
      } = (0, Vp.D)(), ap = (0, Cp.p)(), Bp = null === Zp ? null : (0, zp.d)(Zp);
      return (0, sp.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [op.description && (0, sp.jsx)("p", {
          className: "ShaderPackDescription",
          children: op.description
        }), (0, sp.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== gp || null !== Bp) && (0, sp.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== gp ? (0, sp.jsxs)(sp.Fragment, {
              children: [(0, sp.jsx)(qp.g, {
                playerSocialPreview: gp,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Bp && (0, sp.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Bp,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, sp.jsx)("img", {
                  src: vp,
                  alt: zp.b
                })
              })]
            }) : (0, sp.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Bp,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [zp.b, (0, sp.jsx)("img", {
                src: vp,
                alt: ""
              })]
            })
          }), yp.x.filter((pp => op.features.includes(pp))).map((pp => (0, sp.jsx)(Ip.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, yp.F)(pp),
            children: Dp(yp.H[pp])
          }, pp)))]
        }), Tp, (0, sp.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, sp.jsxs)("div", {
            children: [(0, sp.jsx)("dt", {
              children: Dp("shaderPackListing:downloads")
            }), (0, sp.jsx)("dd", {
              children: (0, Op.H)(op.downloads)
            })]
          }), (0, sp.jsx)(Zo, {
            label: Dp("shaderPackListing:updated"),
            time: op.listedUpdatedAt,
            now: ap
          }), (0, sp.jsx)(Zo, {
            label: Dp("shaderPackListing:created"),
            time: op.publishedAt,
            now: ap
          }), null !== op.gpuCost && (0, sp.jsxs)("div", {
            children: [(0, sp.jsx)("dt", {
              children: Dp("shaderPackListing:lag")
            }), (0, sp.jsx)("dd", {
              children: Dp("shaderPackListing:lagPercent", {
                percent: String((0, yp.N)(op.gpuCost))
              })
            })]
          }), (0, sp.jsxs)("div", {
            children: [(0, sp.jsx)("dt", {
              children: Dp("shaderPackListing:size")
            }), (0, sp.jsx)("dd", {
              children: Dp("shaderPackListing:sizeValue", {
                kilobytes: String((0, yp.K)(op.sourceBytes))
              })
            })]
          }), (0, sp.jsxs)("div", {
            children: [(0, sp.jsx)("dt", {
              children: Dp("shaderPackListing:files")
            }), (0, sp.jsx)("dd", {
              children: op.fileCount
            })]
          })]
        })]
      })
    }

    function Zo(pp) {
      let {
        label: op,
        time: gp,
        now: Zp
      } = pp;
      const {
        t: Tp,
        selectedLanguage: zp
      } = (0, Vp.D)(), Op = new Date(gp);
      let ap = Op.toLocaleDateString();
      if (Zp - gp <= 30 * Dp.l) {
        const pp = (0, Vp.o)(zp.code, "shaderPackListing:timeAgo");
        ap = Tp("shaderPackListing:timeAgo", {
          time: (0, Dp.bb)(pp, gp, Zp)
        })
      }
      return (0, sp.jsx)(bp.d, {
        tooltipInner: Op.toLocaleString(),
        children: (0, sp.jsxs)("div", {
          children: [(0, sp.jsx)("dt", {
            children: op
          }), (0, sp.jsx)("dd", {
            children: ap
          })]
        })
      })
    }
  },
  9233: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1521),
      Op = gp(1620);

    function Dp(pp) {
      let {
        item: op,
        className: gp
      } = pp;
      const {
        t: Zp
      } = (0, zp.D)();
      return null === op.renderId || op.previewsOutdated ? (0, Op.jsx)("div", {
        className: Tp()("ShaderPackPreviewsNotice", gp),
        children: (0, Op.jsx)("span", {
          children: Zp(null === op.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9258: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(9230),
      Op = gp(1521),
      Dp = gp(9224),
      ap = gp(1620);

    function Bp(pp) {
      let {
        selected: op,
        onSelect: gp,
        imageUrl: Zp
      } = pp;
      const {
        t: Bp
      } = (0, Op.D)();
      return (0, ap.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: zp.F.map((pp => {
          const zp = Zp(pp);
          return (0, ap.jsxs)("button", {
            type: "button",
            "aria-pressed": pp === op,
            className: Tp()("ShaderPackViewOption", {
              Selected: pp === op
            }),
            onClick: () => {
              gp(pp)
            },
            children: [null !== zp && (0, ap.jsx)("img", {
              src: zp,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, ap.jsx)("span", {
              className: "SmallTextBold",
              children: Bp(Dp._[pp])
            })]
          }, pp)
        }))
      })
    }
  },
  9364: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      h: () => lp
    });
    var Zp = gp(64);
    const Tp = "data-tab-swipe-ignore",
      zp = {
        [Tp]: ""
      },
      Op = 60,
      Dp = 2.5,
      ap = 700,
      Bp = 24,
      Ip = `input, textarea, select, [contenteditable], [${Tp}]`;

    function lp(pp, op, gp) {
      const Tp = (0, Zp.useRef)(gp);
      Tp.current = gp, (0, Zp.useEffect)((() => {
        const gp = pp.current;
        if (!op || null === gp) return;
        let Zp = null;
        const zp = pp => {
            Zp = null;
            const op = pp.touches[0];
            1 !== pp.touches.length || !(pp.target instanceof Element) || op.clientX < Bp || op.clientX > window.innerWidth - Bp || null !== pp.target.closest(Ip) || (Zp = {
              x: op.clientX,
              y: op.clientY,
              time: pp.timeStamp,
              target: pp.target
            })
          },
          lp = pp => {
            const op = Zp;
            if (Zp = null, null === op || pp.touches.length > 0 || pp.timeStamp - op.time > ap) return;
            const zp = pp.changedTouches[0],
              Bp = zp.clientX - op.x,
              Ip = zp.clientY - op.y;
            Math.abs(Bp) >= Op && Math.abs(Bp) >= Dp * Math.abs(Ip) && ! function(pp, op) {
              for (let gp = pp; null !== gp && gp !== op; gp = gp.parentElement)
                if (gp.scrollWidth > gp.clientWidth + 1) {
                  const pp = getComputedStyle(gp).overflowX;
                  if ("auto" === pp || "scroll" === pp) return !0
                } return !1
            }(op.target, gp) && Tp.current(Bp < 0 ? 1 : -1)
          },
          bp = () => {
            Zp = null
          };
        return gp.addEventListener("touchstart", zp, {
          passive: !0
        }), gp.addEventListener("touchend", lp, {
          passive: !0
        }), gp.addEventListener("touchcancel", bp, {
          passive: !0
        }), () => {
          gp.removeEventListener("touchstart", zp), gp.removeEventListener("touchend", lp), gp.removeEventListener("touchcancel", bp)
        }
      }), [pp, op])
    }
  },
  9330: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      h: () => Op
    });
    var Zp = gp(64);
    const Tp = new WeakMap,
      zp = pp => {
        var op;
        const gp = pp.closest("[data-pad-slider]");
        return gp && null !== (op = Tp.get(gp)) && void 0 !== op ? op : null
      },
      Op = (pp, op) => {
        const gp = (0, Zp.useRef)(op);
        gp.current = op, (0, Zp.useEffect)((() => {
          if (pp.current) return ((pp, op) => (Tp.set(pp, op), () => {
            Tp.get(pp) === op && Tp.delete(pp)
          }))(pp.current, {
            adjust: pp => {
              gp.current.adjust(pp)
            },
            setFraction: pp => {
              gp.current.setFraction(pp)
            },
            endDrag: () => {
              gp.current.endDrag()
            }
          })
        }), [pp])
      }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);