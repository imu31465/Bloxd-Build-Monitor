export const id = 134;
export const ids = [134];
export const modules = {
  5922: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Tt,
      g: () => zt,
      j: () => nt,
      m: () => Rt
    });
    var dt = bt(44),
      qt = bt(5927),
      Kt = bt(5088),
      Wt = bt(1473),
      Dt = bt(4216),
      Qt = bt(1116),
      Ct = bt.n(Qt),
      Jt = bt(1461),
      Vt = bt(1880),
      pt = bt(5949),
      It = bt(1317);

    function Tt(tt) {
      let {
        label: jt,
        onClick: bt,
        checked: dt,
        circleInfoText: qt,
        className: Dt,
        disabled: Qt,
        note: Jt
      } = tt;
      return (0, It.jsxs)("div", {
        "aria-disabled": Qt || void 0,
        "data-pad-focusable": !0,
        className: Ct()("SettingBox CheckboxContainer", {
          [Dt]: Dt,
          SettingBoxDisabled: Qt
        }),
        onClick: () => {
          Qt || bt(!dt)
        },
        children: [(0, It.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, It.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, It.jsx)(Kt.e, {
              className: "SettingsCheckbox",
              checked: dt,
              disabled: Qt,
              onChange: () => {}
            })
          }), (0, It.jsxs)("div", {
            className: "CheckboxText",
            children: [jt, qt && (0, It.jsx)("span", {
              onClick: tt => tt.stopPropagation(),
              children: (0, It.jsx)(Wt.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: qt
              })
            })]
          })]
        }), Jt && (0, It.jsx)("div", {
          className: "SettingNote",
          children: Jt
        })]
      })
    }

    function nt(tt) {
      let {
        name: jt,
        onChange: bt,
        min: qt,
        max: Kt,
        step: Dt,
        initValue: Qt,
        circleInfoText: Jt,
        format: Vt,
        className: pt,
        padStep: Tt,
        disabled: nt = !1,
        selectableMax: ot,
        cappedNote: rt,
        note: Rt,
        onChangeComplete: zt
      } = tt;
      const [lt, Bt] = (0, dt.useState)(Qt), Yt = (0, dt.useRef)(Qt);
      (0, dt.useEffect)((() => {
        Yt.current = Qt, Bt(Qt)
      }), [Qt]);
      const Nt = void 0 !== ot && ot < Kt,
        vt = Nt ? {
          "--slider-selectable": (ot - qt) / (Kt - qt)
        } : void 0,
        Ot = Nt && rt ? rt : Rt;
      return (0, It.jsxs)("div", {
        className: Ct()("SettingBox SettingsSliderDiv", {
          [pt]: pt,
          SettingBoxDisabled: nt,
          SliderCapped: Nt
        }),
        style: vt,
        children: [(0, It.jsxs)("div", {
          className: "SliderText",
          children: [`${jt}: ${Vt?Vt(lt):lt}`, Jt && (0, It.jsx)(Wt.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Jt
          })]
        }), (0, It.jsx)("div", {
          className: "SliderDiv",
          children: (0, It.jsx)(it, {
            value: lt,
            min: qt,
            max: Kt,
            step: Dt,
            onChange: tt => {
              if (Nt && tt >= ot && lt === ot) return;
              const jt = Nt ? Math.min(tt, ot) : tt;
              Yt.current = jt, Bt(jt), bt(jt)
            },
            onChangeComplete: zt && (() => {
              zt(Yt.current)
            }),
            format: Vt,
            padStep: Tt,
            disabled: nt
          })
        }), Ot && (0, It.jsx)("div", {
          className: "SettingNote",
          children: Ot
        })]
      })
    }
    const ot = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function rt(tt) {
      var jt;
      return (null !== (jt = String(tt).split(".")[1]) && void 0 !== jt ? jt : "").length
    }

    function it(tt) {
      let {
        value: jt,
        min: bt,
        max: Kt,
        step: Wt,
        onChange: Dt,
        orientation: Qt,
        reverse: Ct,
        setIsChanging: Jt,
        tooltip: Vt,
        labels: Tt,
        handleLabel: nt,
        format: it,
        onChangeStart: Rt,
        onChangeComplete: zt,
        padStep: lt,
        disabled: Bt = !1
      } = tt;
      const Yt = (0, dt.useRef)(null),
        Nt = (0, dt.useRef)(null);
      (0, dt.useLayoutEffect)((() => {
        var tt, jt, bt;
        const dt = null !== (tt = null === (jt = Yt.current) || void 0 === jt ? void 0 : jt.querySelector(".rangeslider")) && void 0 !== tt ? tt : null;
        null === dt || void 0 === dt || dt.setAttribute("data-pad-slider", ""), null === dt || void 0 === dt || dt.setAttribute("data-pad-focusable", ""), null === dt || void 0 === dt || null === (bt = dt.querySelector(".rangeslider__handle")) || void 0 === bt || bt.setAttribute("data-pad-slider-handle", ""), Nt.current = dt
      }), []), (0, dt.useLayoutEffect)((() => {
        var tt, jt;
        Bt ? null === (tt = Nt.current) || void 0 === tt || tt.setAttribute("aria-disabled", "true") : null === (jt = Nt.current) || void 0 === jt || jt.removeAttribute("aria-disabled")
      }), [Bt]);
      const vt = Math.max(rt(Wt), rt(bt)),
        Ot = tt => {
          if (tt >= Kt) return Kt;
          if (tt <= bt) return bt;
          const jt = Number((Math.round((tt - bt) / Wt) * Wt + bt).toFixed(vt));
          return Math.min(Kt, Math.max(bt, jt))
        },
        St = (0, dt.useRef)(zt);
      St.current = zt, (0, dt.useEffect)((() => {
        const tt = Yt.current;
        if (!tt) return;
        const jt = tt => {
          var jt;
          ot.has(tt.key) && (null === (jt = St.current) || void 0 === jt || jt.call(St))
        };
        return tt.addEventListener("keyup", jt), () => {
          tt.removeEventListener("keyup", jt)
        }
      }), []);
      const Mt = (0, dt.useRef)(!1);
      return (0, pt.f)(Nt, {
        adjust: tt => {
          if (Bt) return;
          const dt = null !== lt && void 0 !== lt ? lt : Math.max(Wt, Math.round((Kt - bt) / 20 / Wt) * Wt),
            qt = Ot(jt + tt * dt * (Ct ? -1 : 1));
          qt !== jt && (null === Rt || void 0 === Rt || Rt(), Dt(qt), null === zt || void 0 === zt || zt())
        },
        setFraction: tt => {
          if (Bt) return;
          const dt = Ot(bt + (Ct ? 1 - tt : tt) * (Kt - bt));
          dt !== jt && (Mt.current || (Mt.current = !0, null === Rt || void 0 === Rt || Rt()), Dt(dt))
        },
        endDrag: () => {
          Mt.current && (Mt.current = !1, null === zt || void 0 === zt || zt())
        }
      }), (0, It.jsx)("div", {
        ref: Yt,
        style: {
          display: "contents"
        },
        children: (0, It.jsx)(qt.d, {
          value: jt,
          min: bt,
          max: Kt,
          step: Wt,
          onChange: tt => {
            Dt(Ot(tt))
          },
          orientation: Qt,
          reverse: Ct,
          tooltip: Vt,
          labels: Tt,
          handleLabel: nt,
          format: it,
          onChangeStart: () => {
            null === Rt || void 0 === Rt || Rt(), null === Jt || void 0 === Jt || Jt(!0)
          },
          onChangeComplete: () => {
            null === Jt || void 0 === Jt || Jt(!1), null === zt || void 0 === zt || zt()
          }
        })
      })
    }
    async function Rt() {
      const tt = Jt.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await tt.getResult() && (0, Vt.reloadBloxd)()
    }

    function zt(tt) {
      let {
        label: jt,
        options: bt,
        value: dt,
        onChange: qt,
        circleInfoText: Kt
      } = tt;
      return (0, It.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, It.jsxs)("div", {
          className: "SliderText",
          children: [jt, Kt && (0, It.jsx)(Wt.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Kt
          })]
        }), (0, It.jsx)(Dt.d, {
          ariaLabel: jt,
          options: bt,
          value: dt,
          onChange: qt
        })]
      })
    }
  },
  7631: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => wt
    });
    var dt = bt(44),
      qt = bt(1616),
      Kt = bt(7528),
      Wt = bt(1246),
      Dt = bt(348),
      Qt = bt(1639),
      Ct = bt(1427),
      Jt = bt(1600),
      Vt = bt(1545),
      pt = bt(1473),
      It = bt(1720),
      Tt = bt(3685),
      nt = bt(3815),
      ot = bt(5295),
      rt = bt(1136),
      it = bt(1590),
      Rt = bt(75),
      zt = bt(1204);
    const lt = bt.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Bt = bt(1116),
      Yt = bt.n(Bt),
      Nt = bt(1434),
      vt = bt(1461),
      Ot = bt(7522),
      St = bt(1317);
    const Mt = (0, dt.lazy)((() => Promise.all([bt.e(128), bt.e(91), bt.e(157), bt.e(156), bt.e(135), bt.e(716)]).then((() => bt(7556))).then((tt => ({
      default: tt.ShaderPackPublishForm
    })))));

    function Ht(tt) {
      let {
        details: jt,
        owner: bt,
        onChanged: qt
      } = tt;
      const {
        t: Wt
      } = (0, zt.J)(), Dt = (0, Jt.useNavigatePreserveSearch)(), {
        userContext: Qt
      } = (0, rt.d)(), [pt, It] = (0, dt.useState)(!1), [Tt, nt] = (0, dt.useState)(null), [ot, Rt] = (0, dt.useState)(!1), {
        packId: lt,
        name: Bt,
        description: Ht,
        live: ct
      } = jt;
      async function st(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt;
        It(!0), nt(null);
        try {
          await tt(), jt()
        } catch (bt) {
          console.error("Failed to change a shader pack", bt), nt((0, Ot.w)(bt, Wt, "shaderPackListing:ownerActionFailed"))
        } finally {
          It(!1)
        }
      }
      const mt = (0, Ot.r)(Qt);
      return (0, St.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, St.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Wt("general:manage")
        }), (0, Ot.R)(bt, !(null === ct || void 0 === ct || !ct.renderId), Date.now(), Wt).map((tt => (0, St.jsxs)("div", {
          className: Yt()("ShaderPackOwnerNotice", {
            Warning: "warning" === tt.tone
          }),
          children: [(0, St.jsx)(Nt.d, {
            name: "warning" === tt.tone ? "triangle-exclamation" : "circle-info"
          }), (0, St.jsxs)("div", {
            children: [tt.text, tt.detail && (0, St.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: tt.detail
            })]
          })]
        }, tt.text))), jt.ban && (0, St.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, St.jsx)(Nt.d, {
            name: "ban"
          }), (0, St.jsxs)("div", {
            children: ["Banned by ", jt.ban.byName, " on ", new Date(jt.ban.at).toLocaleString()]
          })]
        }), Tt && (0, St.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Tt
        }), (0, St.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, St.jsxs)(Vt.P, {
            disabled: pt,
            onClick: () => {
              !async function() {
                const tt = await vt.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Bt,
                  maxLength: Kt.A,
                  submitText: "general:save",
                  validate: tt => tt.trim().length < Kt.E ? Wt("shaderPackListing:nameTooShort", {
                    min: String(Kt.E)
                  }) : null
                }).getResult();
                "notificationTornDown" !== tt && "submit" === (null === tt || void 0 === tt ? void 0 : tt.type) && tt.value.trim() !== Bt && await st((() => it.c.updateShaderPack(Qt, {
                  packId: lt,
                  name: tt.value.trim()
                })))
              }()
            },
            children: [(0, St.jsx)(Nt.d, {
              name: "pen"
            }), " ", Wt("shaderPackListing:rename")]
          }), (0, St.jsxs)(Vt.P, {
            disabled: pt,
            onClick: () => {
              !async function() {
                const tt = await vt.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Ht,
                  maxLength: Kt.w,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== tt && "submit" === (null === tt || void 0 === tt ? void 0 : tt.type) && tt.value.trim() !== Ht && await st((() => it.c.updateShaderPack(Qt, {
                  packId: lt,
                  description: tt.value.trim()
                })))
              }()
            },
            children: [(0, St.jsx)(Nt.d, {
              name: "file-lines"
            }), " ", Wt("shaderPackListing:editDescription")]
          }), (0, St.jsxs)(Vt.P, {
            disabled: pt || bt.isBanned && !bt.listed,
            onClick: () => {
              st((() => it.c.updateShaderPack(Qt, {
                packId: lt,
                listed: !bt.listed
              })))
            },
            children: [(0, St.jsx)(Nt.d, {
              name: bt.listed ? "eye-slash" : "eye"
            }), " ", Wt(bt.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !bt.isBanned && (0, St.jsxs)(Vt.f, {
            disabled: pt,
            onClick: () => {
              Rt(!ot)
            },
            children: [(0, St.jsx)(Nt.d, {
              name: "upload"
            }), " ", Wt("shaderPackListing:uploadVersion")]
          }), (0, St.jsxs)(Vt.I, {
            disabled: pt || bt.isBanned,
            onClick: () => {
              !async function() {
                !0 === await vt.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await st((() => it.c.deleteShaderPack(Qt, lt)), (() => {
                  Dt(`${Ot.Q}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, St.jsx)(Nt.d, {
              name: "trash-can"
            }), " ", Wt("general:delete")]
          }), mt && (0, St.jsxs)(Vt.I, {
            disabled: pt,
            onClick: () => {
              st((() => it.c.setShaderPackBanned(Qt, lt, !bt.isBanned)))
            },
            children: [(0, St.jsx)(Nt.d, {
              name: bt.isBanned ? "circle-check" : "ban"
            }), " ", bt.isBanned ? "Unban" : "Ban"]
          })]
        }), ot && (0, St.jsx)(dt.Suspense, {
          fallback: (0, St.jsx)(Ct.b, {}),
          children: (0, St.jsx)(Mt, {
            existing: {
              packId: lt,
              name: Bt,
              description: Ht
            },
            onPublished: () => {
              Rt(!1), qt()
            }
          })
        })]
      })
    }
    var ct = bt(64),
      st = bt(2031),
      mt = bt(1308),
      et = bt(5949),
      Ut = bt(1215),
      Gt = bt(7532),
      xt = bt(7530),
      ht = bt(7543);

    function Zt(tt) {
      let {
        item: jt
      } = tt;
      const {
        t: bt
      } = (0, zt.J)(), [qt] = (0, Gt.f)(), [Wt, Dt] = (0, dt.useState)(qt), [Qt, Ct] = (0, dt.useState)(!1), [Jt, Vt] = (0, dt.useState)(!1), {
        s3Url: pt
      } = Ut.clientSideServerUrls, {
        width: It,
        height: Tt
      } = Kt.x.large, nt = (0, Kt.y)(pt, jt, Wt, "large"), {
        renderVersion: ot
      } = jt;
      return (0, St.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, St.jsx)(ht.e, {
          selected: Wt,
          onSelect: tt => {
            Dt(tt), Ct(!1)
          },
          imageUrl: tt => (0, Kt.y)(pt, jt, tt, "thumb")
        }), (0, St.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Qt && (0, St.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === ot ? void 0 : bt("shaderPackListing:fullSize"),
            disabled: null === ot,
            onClick: () => {
              Vt(!0)
            },
            children: [(0, St.jsx)("img", {
              src: nt,
              width: It,
              height: Tt,
              alt: bt(Ot.ab[Wt]),
              draggable: !1
            }), (0, St.jsx)(xt.b, {
              item: jt
            })]
          }), !Qt && null !== ot && (0, St.jsxs)(Xt, {
            side: "Right",
            onClick: () => {
              Ct(!0)
            },
            children: [(0, St.jsx)(Nt.d, {
              name: "arrows-left-right"
            }), " ", bt("shaderPackListing:compare")]
          }), Qt && null !== ot && (0, St.jsx)(gt, {
            item: jt,
            packUrl: nt,
            baselineUrl: (0, Kt.s)(pt, ot, Wt, "large")
          }), Qt && (0, St.jsx)(Xt, {
            side: "Left",
            onClick: () => {
              Ct(!1)
            },
            children: bt("shaderPackListing:withPack")
          }), Qt && (0, St.jsx)(Xt, {
            side: "Right",
            onClick: () => {
              Ct(!1)
            },
            children: bt("shaderPackListing:withoutPack")
          })]
        }), Jt && (0, St.jsx)(Pt, {
          fullUrl: (0, Kt.y)(pt, jt, Wt, "full"),
          largeUrl: nt,
          alt: bt(Ot.ab[Wt]),
          onClose: () => {
            Vt(!1)
          }
        })]
      })
    }

    function Pt(tt) {
      let {
        fullUrl: jt,
        largeUrl: bt,
        alt: qt,
        onClose: Kt
      } = tt;
      const Wt = (0, dt.useRef)(null);
      return (0, mt.m)("popup", Wt, Kt), (0, dt.useEffect)((() => {
        function tt(tt) {
          "Escape" === tt.key && (tt.stopPropagation(), Kt())
        }
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), [Kt]), (0, ct.createPortal)((0, St.jsxs)("div", {
        ref: Wt,
        className: "ShaderPackFullSize",
        onClick: Kt,
        children: [(0, St.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: jt,
          alt: qt,
          draggable: !1,
          style: {
            backgroundImage: `url(${bt})`
          }
        }), (0, St.jsx)(Vt.n, {
          className: "ShaderPackFullSizeClose",
          onClick: Kt
        })]
      }), document.body)
    }
    const ut = 5;

    function gt(tt) {
      let {
        item: jt,
        packUrl: bt,
        baselineUrl: qt
      } = tt;
      const {
        t: Wt
      } = (0, zt.J)(), [Dt, Qt] = (0, dt.useState)(50), Ct = (0, dt.useRef)(!1), Jt = (0, dt.useRef)(null), {
        width: Vt,
        height: pt
      } = Kt.x.large;

      function It(tt) {
        Qt((jt => (0, st.h)(jt + tt, 0, 100)))
      }

      function Tt(tt) {
        const jt = tt.currentTarget.getBoundingClientRect();
        Qt((0, st.h)((tt.clientX - jt.left) / jt.width * 100, 0, 100))
      }
      return (0, et.f)(Jt, {
        adjust: tt => {
          It(tt * ut)
        },
        setFraction: tt => {
          Qt(100 * tt)
        },
        endDrag: () => {}
      }), (0, St.jsxs)("div", {
        ref: Jt,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Wt("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Dt),
        style: {
          "--split": `${Dt}%`
        },
        onKeyDown: function(tt) {
          const jt = "ArrowLeft" === tt.key ? -ut : "ArrowRight" === tt.key ? ut : 0;
          0 !== jt && (tt.preventDefault(), It(jt))
        },
        onPointerDown: tt => {
          Ct.current = !0, tt.currentTarget.setPointerCapture(tt.pointerId), Tt(tt)
        },
        onPointerMove: tt => {
          Ct.current && Tt(tt)
        },
        onPointerUp: () => {
          Ct.current = !1
        },
        onPointerCancel: () => {
          Ct.current = !1
        },
        children: [(0, St.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: qt,
          width: Vt,
          height: pt,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${bt})`
          }
        }), (0, St.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, St.jsx)("img", {
          className: "ShaderPackComparePack",
          src: bt,
          width: Vt,
          height: pt,
          alt: "",
          draggable: !1
        }), (0, St.jsx)(xt.b, {
          item: jt,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Xt(tt) {
      let {
        side: jt,
        onClick: bt,
        children: dt
      } = tt;
      return (0, St.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${jt}`,
        onClick: bt,
        children: (0, St.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: dt
        })
      })
    }
    var Et = bt(5922),
      Ft = bt(319),
      yt = bt(7629);
    const Lt = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function kt(tt) {
      const {
        userContext: jt
      } = (0, rt.d)(), [qt, Kt] = (0, dt.useState)(null), [Wt, Dt] = (0, dt.useState)(!1), [Qt, Ct] = (0, dt.useState)(!1), [Jt, Vt] = (0, dt.useState)(null), pt = null === tt || void 0 === tt ? void 0 : tt.packId, It = null === tt || void 0 === tt ? void 0 : tt.sourceHash;
      return (0, dt.useEffect)((() => {
        if (Dt(!1), Vt(null), void 0 === pt) return;
        let tt = !1;
        return Promise.all([(0, Rt.hasUsableWebGpuAdapter)(), (0, yt.h)()]).then((jt => {
          let [bt, dt] = jt;
          var qt;
          tt || (Kt(bt), Dt((null === dt || void 0 === dt || null === (qt = dt.listing) || void 0 === qt ? void 0 : qt.packId) === pt && dt.listing.sourceHash === It))
        })).catch((jt => {
          console.error("Failed to check whether this shader pack can be used", jt), tt || Kt(!1)
        })), () => {
          tt = !0
        }
      }), [pt, It]), {
        webGpuUsable: qt,
        inUse: Wt,
        busy: Qt,
        errorKey: Jt,
        use: () => {
          null !== tt && async function(tt) {
            Ct(!0), Vt(null);
            try {
              const {
                installListedShaderPack: dt
              } = await Promise.all([bt.e(91), bt.e(157), bt.e(136)]).then((() => bt(42331))), qt = await dt({
                packId: tt.packId,
                sourceHash: tt.sourceHash,
                name: tt.name,
                ownerName: tt.ownerName,
                description: tt.description
              });
              if ("failed" === qt.kind) return void Vt(Lt[qt.reason]);
              Dt(!0), it.c.recordShaderPackDownload(jt, tt.packId).catch((tt => {
                console.error("Failed to count a shader pack's download", tt)
              })), (0, Et.m)()
            } catch (dt) {
              console.error("Failed to use the shader pack", dt), Vt("shaderPack:unexpectedError")
            } finally {
              Ct(!1)
            }
          }(tt)
        }
      }
    }

    function ft(tt) {
      let {
        packUse: jt
      } = tt;
      const {
        t: bt
      } = (0, zt.J)(), {
        webGpuUsable: dt,
        inUse: qt,
        busy: Kt,
        errorKey: Wt,
        use: Dt
      } = jt;
      return (0, St.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, St.jsxs)(Vt.q, {
          disabled: !0 !== dt || qt,
          loading: Kt,
          onClick: Dt,
          children: [(0, St.jsx)(Nt.d, {
            name: qt ? "check" : "download"
          }), " ", bt(qt ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), !1 === dt && (0, St.jsx)("div", {
          className: "ShaderPackUseNote",
          children: bt((0, Ft.o)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Wt && (0, St.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: bt(Wt)
        })]
      })
    }

    function wt() {
      var tt;
      const {
        t: jt
      } = (0, zt.J)(), bt = (0, Jt.useNavigatePreserveSearch)(), {
        packId: Kt
      } = (0, qt.C)(), {
        userContext: Wt,
        isUserContextUpdating: Dt
      } = (0, rt.d)(), [pt, Tt] = (0, dt.useState)(null), [nt, Rt] = (0, dt.useState)(null), [lt, Bt] = (0, dt.useState)(0), Yt = (0, dt.useRef)(0);

      function Nt() {
        var tt;
        null !== (tt = (0, Jt.getPreviousLocation)()) && void 0 !== tt && tt.startsWith(Ot.Q) ? bt(-1) : bt(Ot.Q)
      }(0, ot.b)(Nt), (0, Gt.b)(), (0, dt.useEffect)((() => {
        if (Dt || void 0 === Kt) return;
        const tt = ++Yt.current;
        Rt(null), it.c.getShaderPack(Wt, Kt).then((jt => {
          Yt.current === tt && Tt(jt)
        })).catch((jt => {
          Yt.current === tt && (console.error("Failed to get the shader pack", jt), Tt(null), Rt({
            error: jt
          }))
        }))
      }), [Kt, Wt, Dt, lt]);
      const vt = () => {
          Bt((tt => tt + 1))
        },
        Mt = (null === pt || void 0 === pt ? void 0 : pt.packId) === Kt ? pt : null,
        ct = (0, Gt.h)(),
        st = kt(null !== (tt = null === Mt || void 0 === Mt ? void 0 : Mt.live) && void 0 !== tt ? tt : null),
        mt = null !== Mt && void 0 !== Mt && Mt.live ? (0, St.jsx)(At, {
          item: Mt.live,
          favourites: ct,
          packUse: st
        }) : null;
      return (0, St.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Mt && (0, St.jsx)(It.d, {
          meta: (0, Qt.O)(Mt.name)
        }), (0, St.jsx)(Vt.d, {
          onClick: Nt,
          children: jt("shaderPackListing:backToPacks")
        }), null === Mt && null === nt && (0, St.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, St.jsx)(Ct.b, {})
        }), null !== nt && (0, St.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Ot.w)(nt.error, jt, "shaderPackListing:loadPackFailed"), (0, St.jsx)(Vt.f, {
            onClick: vt,
            children: jt("general:tryAgain")
          })]
        }), null !== Mt && null === nt && (0, St.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, St.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, St.jsx)("h1", {
              className: "FullyFancyText",
              children: Mt.name
            }), mt]
          }), Mt.live && (0, St.jsx)(Zt, {
            item: Mt.live
          }), Mt.live && (0, St.jsx)(tj, {
            item: Mt.live,
            ownerPreview: Mt.ownerPreview,
            bloxdhubSlug: Mt.bloxdhubSlug,
            actions: mt
          }), Mt.owner && (0, St.jsx)(Ht, {
            details: Mt,
            owner: Mt.owner,
            onChanged: vt
          })]
        })]
      })
    }

    function At(tt) {
      let {
        item: jt,
        favourites: bt,
        packUse: dt
      } = tt;
      const qt = bt.isFavourite(jt.packId);
      return (0, St.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Rt.featureFlags.settings.canUseShaderPacks && (0, St.jsx)(ft, {
          packUse: dt
        }), (0, St.jsx)(Vt.w, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            bt.toggle(jt.packId)
          },
          isLiked: !0 === qt,
          isLoading: null === qt
        })]
      })
    }

    function tj(tt) {
      let {
        item: jt,
        ownerPreview: bt,
        bloxdhubSlug: dt,
        actions: qt
      } = tt;
      const {
        t: Dt
      } = (0, zt.J)(), Qt = (0, nt.l)(), Ct = null === dt ? null : (0, Kt.f)(dt);
      return (0, St.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [jt.description && (0, St.jsx)("p", {
          className: "ShaderPackDescription",
          children: jt.description
        }), (0, St.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== bt || null !== Ct) && (0, St.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== bt ? (0, St.jsxs)(St.Fragment, {
              children: [(0, St.jsx)(Tt.c, {
                playerSocialPreview: bt,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Ct && (0, St.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Ct,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, St.jsx)("img", {
                  src: lt,
                  alt: Kt.c
                })
              })]
            }) : (0, St.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Ct,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Kt.c, (0, St.jsx)("img", {
                src: lt,
                alt: ""
              })]
            })
          }), Ot.z.filter((tt => jt.features.includes(tt))).map((tt => (0, St.jsx)(Jt.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Ot.J)(tt),
            children: Dt(Ot.K[tt])
          }, tt)))]
        }), qt, (0, St.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, St.jsxs)("div", {
            children: [(0, St.jsx)("dt", {
              children: Dt("shaderPackListing:downloads")
            }), (0, St.jsx)("dd", {
              children: (0, Wt.N)(jt.downloads)
            })]
          }), (0, St.jsx)(jj, {
            label: Dt("shaderPackListing:updated"),
            time: jt.listedUpdatedAt,
            now: Qt
          }), (0, St.jsx)(jj, {
            label: Dt("shaderPackListing:created"),
            time: jt.publishedAt,
            now: Qt
          }), null !== jt.gpuCost && (0, St.jsxs)("div", {
            children: [(0, St.jsx)("dt", {
              children: Dt("shaderPackListing:lag")
            }), (0, St.jsx)("dd", {
              children: Dt("shaderPackListing:lagPercent", {
                percent: String((0, Ot.N)(jt.gpuCost))
              })
            })]
          }), (0, St.jsxs)("div", {
            children: [(0, St.jsx)("dt", {
              children: Dt("shaderPackListing:size")
            }), (0, St.jsx)("dd", {
              children: Dt("shaderPackListing:sizeValue", {
                kilobytes: String((0, Ot.L)(jt.sourceBytes))
              })
            })]
          }), (0, St.jsxs)("div", {
            children: [(0, St.jsx)("dt", {
              children: Dt("shaderPackListing:files")
            }), (0, St.jsx)("dd", {
              children: jt.fileCount
            })]
          })]
        })]
      })
    }

    function jj(tt) {
      let {
        label: jt,
        time: bt,
        now: dt
      } = tt;
      const {
        t: qt,
        selectedLanguage: Kt
      } = (0, zt.J)(), Wt = new Date(bt);
      let Qt = Wt.toLocaleDateString();
      if (dt - bt <= 30 * Dt.j) {
        const tt = (0, zt.r)(Kt.code, "shaderPackListing:timeAgo");
        Qt = qt("shaderPackListing:timeAgo", {
          time: (0, Dt.eb)(tt, bt, dt)
        })
      }
      return (0, St.jsx)(pt.f, {
        tooltipInner: Wt.toLocaleString(),
        children: (0, St.jsxs)("div", {
          children: [(0, St.jsx)("dt", {
            children: jt
          }), (0, St.jsx)("dd", {
            children: Qt
          })]
        })
      })
    }
  },
  5949: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => Wt
    });
    var dt = bt(44);
    const qt = new WeakMap,
      Kt = tt => {
        var jt;
        const bt = tt.closest("[data-pad-slider]");
        return bt && null !== (jt = qt.get(bt)) && void 0 !== jt ? jt : null
      },
      Wt = (tt, jt) => {
        const bt = (0, dt.useRef)(jt);
        bt.current = jt, (0, dt.useEffect)((() => {
          if (tt.current) return ((tt, jt) => (qt.set(tt, jt), () => {
            qt.get(tt) === jt && qt.delete(tt)
          }))(tt.current, {
            adjust: tt => {
              bt.current.adjust(tt)
            },
            setFraction: tt => {
              bt.current.setFraction(tt)
            },
            endDrag: () => {
              bt.current.endDrag()
            }
          })
        }), [tt])
      }
  },
  7629: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      h: () => Kt
    });
    var dt = bt(27);
    const qt = "shaderPack";
    async function Kt() {
      var tt;
      let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await dt.e.getItem(qt, jt)) && void 0 !== tt ? tt : null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);