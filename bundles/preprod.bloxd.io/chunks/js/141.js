export const id = 141;
export const ids = [141];
export const modules = {
  7327: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => rt,
      g: () => It,
      j: () => ft,
      n: () => ot
    });
    var Lt = ht(64),
      Rt = ht(7332),
      At = ht(6176),
      bt = ht(1646),
      Ut = ht(4587),
      Gt = ht(1330),
      et = ht.n(Gt),
      kt = ht(1631),
      mt = ht(2169),
      Tt = ht(7347),
      Ot = ht(1504);

    function rt(tt) {
      let {
        label: pt,
        onClick: ht,
        checked: Lt,
        circleInfoText: Rt,
        className: Ut,
        disabled: Gt,
        note: kt
      } = tt;
      return (0, Ot.jsxs)("div", {
        "aria-disabled": Gt || void 0,
        "data-pad-focusable": !0,
        className: et()("SettingBox CheckboxContainer", {
          [Ut]: Ut,
          SettingBoxDisabled: Gt
        }),
        onClick: () => {
          Gt || ht(!Lt)
        },
        children: [(0, Ot.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Ot.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Ot.jsx)(At.d, {
              className: "SettingsCheckbox",
              checked: Lt,
              disabled: Gt,
              onChange: () => {}
            })
          }), (0, Ot.jsxs)("div", {
            className: "CheckboxText",
            children: [pt, Rt && (0, Ot.jsx)("span", {
              onClick: tt => tt.stopPropagation(),
              children: (0, Ot.jsx)(bt.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Rt
              })
            })]
          })]
        }), kt && (0, Ot.jsx)("div", {
          className: "SettingNote",
          children: kt
        })]
      })
    }

    function ft(tt) {
      let {
        name: pt,
        onChange: ht,
        min: Rt,
        max: At,
        step: Ut,
        initValue: Gt,
        circleInfoText: kt,
        format: mt,
        formatLabel: Tt = mt,
        className: rt,
        padStep: ft,
        disabled: Kt = !1,
        selectableMax: it,
        cappedNote: ot,
        cappedNoteOnPush: It = !1,
        note: Qt,
        onChangeComplete: Yt,
        labelAction: Bt
      } = tt;
      const [Dt, Mt] = (0, Lt.useState)(Gt), Ct = (0, Lt.useRef)(Gt), [jt, lt] = (0, Lt.useState)(!1);
      (0, Lt.useEffect)((() => {
        Gt !== Ct.current && lt(!1), Ct.current = Gt, Mt(Gt)
      }), [Gt]), (0, Lt.useEffect)((() => {
        lt(!1)
      }), [it]);
      const Xt = void 0 !== it && it < At,
        st = Xt ? {
          "--slider-selectable": (it - Rt) / (At - Rt)
        } : void 0,
        dt = Xt && ot && (!It || jt) ? ot : Qt,
        Wt = (0, Ot.jsxs)("div", {
          className: "SliderText",
          children: [`${pt}: ${Tt?Tt(Dt):Dt}`, kt && (0, Ot.jsx)(bt.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: kt
          })]
        });
      return (0, Ot.jsxs)("div", {
        className: et()("SettingBox SettingsSliderDiv", {
          [rt]: rt,
          SettingBoxDisabled: Kt,
          SliderCapped: Xt
        }),
        style: st,
        children: [void 0 === Bt && Wt, void 0 !== Bt && (0, Ot.jsxs)("div", {
          className: "SliderHeader",
          children: [Wt, Bt]
        }), (0, Ot.jsx)("div", {
          className: "SliderDiv",
          children: (0, Ot.jsx)(qt, {
            value: Dt,
            min: Rt,
            max: At,
            step: Ut,
            onChange: tt => {
              if (Xt && tt > it && lt(!0), Xt && tt >= it && Dt === it) return;
              const pt = Xt ? Math.min(tt, it) : tt;
              Xt && pt < it && lt(!1), Ct.current = pt, Mt(pt), ht(pt)
            },
            onChangeComplete: Yt && (() => {
              Yt(Ct.current)
            }),
            format: mt,
            padStep: ft,
            disabled: Kt
          })
        }), dt && (0, Ot.jsx)("div", {
          className: "SettingNote",
          children: dt
        })]
      })
    }
    const Kt = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function it(tt) {
      var pt;
      return (null !== (pt = String(tt).split(".")[1]) && void 0 !== pt ? pt : "").length
    }

    function qt(tt) {
      let {
        value: pt,
        min: ht,
        max: At,
        step: bt,
        onChange: Ut,
        orientation: Gt,
        reverse: et,
        setIsChanging: kt,
        tooltip: mt,
        labels: rt,
        handleLabel: ft,
        format: qt,
        onChangeStart: ot,
        onChangeComplete: It,
        padStep: Qt,
        disabled: Yt = !1
      } = tt;
      const Bt = (0, Lt.useRef)(null),
        Dt = (0, Lt.useRef)(null);
      (0, Lt.useLayoutEffect)((() => {
        var tt, pt, ht;
        const Lt = null !== (tt = null === (pt = Bt.current) || void 0 === pt ? void 0 : pt.querySelector(".rangeslider")) && void 0 !== tt ? tt : null;
        null === Lt || void 0 === Lt || Lt.setAttribute("data-pad-slider", ""), null === Lt || void 0 === Lt || Lt.setAttribute("data-pad-focusable", ""), null === Lt || void 0 === Lt || null === (ht = Lt.querySelector(".rangeslider__handle")) || void 0 === ht || ht.setAttribute("data-pad-slider-handle", ""), Dt.current = Lt
      }), []), (0, Lt.useLayoutEffect)((() => {
        var tt, pt;
        Yt ? null === (tt = Dt.current) || void 0 === tt || tt.setAttribute("aria-disabled", "true") : null === (pt = Dt.current) || void 0 === pt || pt.removeAttribute("aria-disabled")
      }), [Yt]);
      const Mt = Math.max(it(bt), it(ht)),
        Ct = tt => {
          if (tt >= At) return At;
          if (tt <= ht) return ht;
          const pt = Number((Math.round((tt - ht) / bt) * bt + ht).toFixed(Mt));
          return Math.min(At, Math.max(ht, pt))
        },
        jt = (0, Lt.useRef)(It);
      jt.current = It, (0, Lt.useEffect)((() => {
        const tt = Bt.current;
        if (!tt) return;
        const pt = tt => {
          var pt;
          Kt.has(tt.key) && (null === (pt = jt.current) || void 0 === pt || pt.call(jt))
        };
        return tt.addEventListener("keyup", pt), () => {
          tt.removeEventListener("keyup", pt)
        }
      }), []);
      const lt = (0, Lt.useRef)(null),
        Xt = (0, Lt.useRef)((() => {}));
      Xt.current = () => {
        null === kt || void 0 === kt || kt(!1), null === It || void 0 === It || It()
      }, (0, Lt.useLayoutEffect)((() => {
        const tt = lt.current,
          pt = Bt.current;
        let ht = !1;
        const Lt = () => {
            tt.state.active && tt.handleEnd()
          },
          Rt = tt => {
            ht = Array.from(tt.touches).some((tt => tt.target instanceof Node && pt.contains(tt.target))), "touchcancel" !== tt.type || ht || Lt()
          },
          At = () => {
            ht || document.hasFocus() || Lt()
          },
          bt = tt => {
            ht || tt.buttons !== 1 << [0, 2, 1][tt.button] || Lt()
          };
        return pt.addEventListener("touchstart", Rt, !0), pt.addEventListener("touchend", Rt, !0), pt.addEventListener("touchcancel", Rt, !0), window.addEventListener("blur", At), document.addEventListener("mousedown", bt, !0), () => {
          pt.removeEventListener("touchstart", Rt, !0), pt.removeEventListener("touchend", Rt, !0), pt.removeEventListener("touchcancel", Rt, !0), window.removeEventListener("blur", At), document.removeEventListener("mousedown", bt, !0), document.removeEventListener("mousemove", tt.handleDrag), document.removeEventListener("mouseup", tt.handleEnd), tt.state.active && Xt.current()
        }
      }), []);
      const st = (0, Lt.useRef)(!1);
      return (0, Tt.f)(Dt, {
        adjust: tt => {
          if (Yt) return;
          const Lt = null !== Qt && void 0 !== Qt ? Qt : Math.max(bt, Math.round((At - ht) / 20 / bt) * bt),
            Rt = Ct(pt + tt * Lt * (et ? -1 : 1));
          Rt !== pt && (null === ot || void 0 === ot || ot(), Ut(Rt), null === It || void 0 === It || It())
        },
        setFraction: tt => {
          if (Yt) return;
          const Lt = Ct(ht + (et ? 1 - tt : tt) * (At - ht));
          Lt !== pt && (st.current || (st.current = !0, null === ot || void 0 === ot || ot()), Ut(Lt))
        },
        endDrag: () => {
          st.current && (st.current = !1, null === It || void 0 === It || It())
        }
      }), (0, Ot.jsx)("div", {
        ref: Bt,
        style: {
          display: "contents"
        },
        children: (0, Ot.jsx)(Rt.b, {
          ref: lt,
          value: pt,
          min: ht,
          max: At,
          step: bt,
          onChange: (tt, pt) => {
            if ("keydown" !== pt.type) {
              if ("mousemove" === pt.type && 0 === pt.buttons) return void lt.current.handleEnd();
              if (lt.current.state.limit <= 0) return
            }
            Ut(Ct(tt))
          },
          orientation: Gt,
          reverse: et,
          tooltip: mt,
          labels: rt,
          handleLabel: ft,
          format: qt,
          onChangeStart: () => {
            null === ot || void 0 === ot || ot(), null === kt || void 0 === kt || kt(!0)
          },
          onChangeComplete: () => {
            Xt.current()
          }
        })
      })
    }
    async function ot() {
      const tt = kt.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await tt.getResult() && (0, mt.reloadBloxd)()
    }

    function It(tt) {
      let {
        label: pt,
        options: ht,
        value: Lt,
        onChange: Rt,
        circleInfoText: At
      } = tt;
      return (0, Ot.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Ot.jsxs)("div", {
          className: "SliderText",
          children: [pt, At && (0, Ot.jsx)(bt.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: At
          })]
        }), (0, Ot.jsx)(Ut.c, {
          ariaLabel: pt,
          options: ht,
          value: Lt,
          onChange: Rt
        })]
      })
    }
  },
  9032: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Jt
    });
    var Lt = ht(64),
      Rt = ht(1857),
      At = ht(8950),
      bt = ht(417),
      Ut = ht(432),
      Gt = ht(1880),
      et = ht(1771),
      kt = ht(1847),
      mt = ht(1762),
      Tt = ht(1646),
      Ot = ht(1964),
      rt = ht(4466),
      ft = ht(5024),
      Kt = ht(6481),
      it = ht(1345),
      qt = ht(1823),
      ot = ht(97),
      It = ht(1418);
    const Qt = ht.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Yt = ht(1330),
      Bt = ht.n(Yt),
      Dt = ht(1679),
      Mt = ht(1631),
      Ct = ht(8947),
      jt = ht(1504);
    const lt = (0, Lt.lazy)((() => Promise.all([ht.e(135), ht.e(101), ht.e(163), ht.e(161), ht.e(142)]).then((() => ht(8973))).then((tt => ({
      default: tt.ShaderPackPublishForm
    })))));

    function Xt(tt) {
      let {
        details: pt,
        owner: ht,
        onChanged: Rt
      } = tt;
      const {
        t: bt
      } = (0, It.A)(), Ut = (0, kt.useNavigatePreserveSearch)(), {
        userContext: Gt
      } = (0, it.d)(), [Tt, Ot] = (0, Lt.useState)(!1), [rt, ft] = (0, Lt.useState)(null), [Kt, ot] = (0, Lt.useState)(!1), {
        packId: Qt,
        name: Yt,
        description: Xt,
        live: st
      } = pt;
      async function dt(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt;
        Ot(!0), ft(null);
        try {
          await tt(), pt()
        } catch (ht) {
          console.error("Failed to change a shader pack", ht), ft((0, Ct.v)(ht, bt, "shaderPackListing:ownerActionFailed"))
        } finally {
          Ot(!1)
        }
      }
      const Wt = (0, Ct.t)(Gt);
      return (0, jt.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, jt.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: bt("general:manage")
        }), (0, Ct.R)(ht, !(null === st || void 0 === st || !st.renderId), Date.now(), bt).map((tt => (0, jt.jsxs)("div", {
          className: Bt()("ShaderPackOwnerNotice", {
            Warning: "warning" === tt.tone
          }),
          children: [(0, jt.jsx)(Dt.e, {
            name: "warning" === tt.tone ? "triangle-exclamation" : "circle-info"
          }), (0, jt.jsxs)("div", {
            children: [tt.text, tt.detail && (0, jt.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: tt.detail
            })]
          })]
        }, tt.text))), pt.ban && (0, jt.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, jt.jsx)(Dt.e, {
            name: "ban"
          }), (0, jt.jsxs)("div", {
            children: ["Banned by ", pt.ban.byName, " on ", new Date(pt.ban.at).toLocaleString()]
          })]
        }), rt && (0, jt.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: rt
        }), (0, jt.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, jt.jsxs)(mt.S, {
            disabled: Tt,
            onClick: () => {
              !async function() {
                const tt = await Mt.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Yt,
                  maxLength: At.z,
                  submitText: "general:save",
                  validate: tt => tt.trim().length < At.B ? bt("shaderPackListing:nameTooShort", {
                    min: String(At.B)
                  }) : null
                }).getResult();
                "notificationTornDown" !== tt && "submit" === (null === tt || void 0 === tt ? void 0 : tt.type) && tt.value.trim() !== Yt && await dt((() => qt.d.updateShaderPack(Gt, {
                  packId: Qt,
                  name: tt.value.trim()
                })))
              }()
            },
            children: [(0, jt.jsx)(Dt.e, {
              name: "pen"
            }), " ", bt("shaderPackListing:rename")]
          }), (0, jt.jsxs)(mt.S, {
            disabled: Tt,
            onClick: () => {
              !async function() {
                const tt = await Mt.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Xt,
                  maxLength: At.s,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== tt && "submit" === (null === tt || void 0 === tt ? void 0 : tt.type) && tt.value.trim() !== Xt && await dt((() => qt.d.updateShaderPack(Gt, {
                  packId: Qt,
                  description: tt.value.trim()
                })))
              }()
            },
            children: [(0, jt.jsx)(Dt.e, {
              name: "file-lines"
            }), " ", bt("shaderPackListing:editDescription")]
          }), (0, jt.jsxs)(mt.S, {
            disabled: Tt || ht.isBanned && !ht.listed,
            onClick: () => {
              dt((() => qt.d.updateShaderPack(Gt, {
                packId: Qt,
                listed: !ht.listed
              })))
            },
            children: [(0, jt.jsx)(Dt.e, {
              name: ht.listed ? "eye-slash" : "eye"
            }), " ", bt(ht.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !ht.isBanned && (0, jt.jsxs)(mt.e, {
            disabled: Tt,
            onClick: () => {
              ot(!Kt)
            },
            children: [(0, jt.jsx)(Dt.e, {
              name: "upload"
            }), " ", bt("shaderPackListing:uploadVersion")]
          }), (0, jt.jsxs)(mt.N, {
            disabled: Tt || ht.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Mt.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await dt((() => qt.d.deleteShaderPack(Gt, Qt)), (() => {
                  Ut(`${Ct.Q}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, jt.jsx)(Dt.e, {
              name: "trash-can"
            }), " ", bt("general:delete")]
          }), Wt && (0, jt.jsxs)(mt.N, {
            disabled: Tt,
            onClick: () => {
              dt((() => qt.d.setShaderPackBanned(Gt, Qt, !ht.isBanned)))
            },
            children: [(0, jt.jsx)(Dt.e, {
              name: ht.isBanned ? "circle-check" : "ban"
            }), " ", ht.isBanned ? "Unban" : "Ban"]
          })]
        }), Kt && (0, jt.jsx)(Lt.Suspense, {
          fallback: (0, jt.jsx)(et.b, {}),
          children: (0, jt.jsx)(lt, {
            existing: {
              packId: Qt,
              name: Yt,
              description: Xt
            },
            onPublished: () => {
              ot(!1), Rt()
            }
          })
        })]
      })
    }
    var st = ht(77),
      dt = ht(2345),
      Wt = ht(1490),
      ut = ht(7347),
      Pt = ht(1429),
      gt = ht(8959),
      Ft = ht(8956),
      nt = ht(8965);

    function vt(tt) {
      let {
        item: pt
      } = tt;
      const {
        t: ht
      } = (0, It.A)(), [Rt] = (0, gt.h)(), [bt, Ut] = (0, Lt.useState)(Rt), [Gt, et] = (0, Lt.useState)(!1), [kt, mt] = (0, Lt.useState)(!1), {
        s3Url: Tt
      } = Pt.clientSideServerUrls, {
        width: Ot,
        height: rt
      } = At.t.large, ft = (0, At.u)(Tt, pt, bt, "large"), {
        renderVersion: Kt
      } = pt;
      return (0, jt.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, jt.jsx)(nt.e, {
          selected: bt,
          onSelect: tt => {
            Ut(tt), et(!1)
          },
          imageUrl: tt => (0, At.u)(Tt, pt, tt, "thumb")
        }), (0, jt.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Gt && (0, jt.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Kt ? void 0 : ht("shaderPackListing:fullSize"),
            disabled: null === Kt,
            onClick: () => {
              mt(!0)
            },
            children: [(0, jt.jsx)("img", {
              src: ft,
              width: Ot,
              height: rt,
              alt: ht(Ct.cb[bt]),
              draggable: !1
            }), (0, jt.jsx)(Ft.e, {
              item: pt
            })]
          }), !Gt && null !== Kt && (0, jt.jsxs)(wt, {
            side: "Right",
            onClick: () => {
              et(!0)
            },
            children: [(0, jt.jsx)(Dt.e, {
              name: "arrows-left-right"
            }), " ", ht("shaderPackListing:compare")]
          }), Gt && null !== Kt && (0, jt.jsx)(Nt, {
            item: pt,
            packUrl: ft,
            baselineUrl: (0, At.q)(Tt, Kt, bt, "large")
          }), Gt && (0, jt.jsx)(wt, {
            side: "Left",
            onClick: () => {
              et(!1)
            },
            children: ht("shaderPackListing:withPack")
          }), Gt && (0, jt.jsx)(wt, {
            side: "Right",
            onClick: () => {
              et(!1)
            },
            children: ht("shaderPackListing:withoutPack")
          })]
        }), kt && (0, jt.jsx)(Zt, {
          fullUrl: (0, At.u)(Tt, pt, bt, "full"),
          largeUrl: ft,
          alt: ht(Ct.cb[bt]),
          onClose: () => {
            mt(!1)
          }
        })]
      })
    }

    function Zt(tt) {
      let {
        fullUrl: pt,
        largeUrl: ht,
        alt: Rt,
        onClose: At
      } = tt;
      const bt = (0, Lt.useRef)(null);
      return (0, Wt.q)("popup", bt, At), (0, Lt.useEffect)((() => {
        function tt(tt) {
          "Escape" === tt.key && (tt.stopPropagation(), At())
        }
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), [At]), (0, st.createPortal)((0, jt.jsxs)("div", {
        ref: bt,
        className: "ShaderPackFullSize",
        onClick: At,
        children: [(0, jt.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: pt,
          alt: Rt,
          draggable: !1,
          style: {
            backgroundImage: `url(${ht})`
          }
        }), (0, jt.jsx)(mt.k, {
          className: "ShaderPackFullSizeClose",
          onClick: At
        })]
      }), document.body)
    }
    const yt = 5;

    function Nt(tt) {
      let {
        item: pt,
        packUrl: ht,
        baselineUrl: Rt
      } = tt;
      const {
        t: bt
      } = (0, It.A)(), [Ut, Gt] = (0, Lt.useState)(50), et = (0, Lt.useRef)(!1), kt = (0, Lt.useRef)(null), {
        width: mt,
        height: Tt
      } = At.t.large;

      function Ot(tt) {
        Gt((pt => (0, dt.c)(pt + tt, 0, 100)))
      }

      function rt(tt) {
        const pt = tt.currentTarget.getBoundingClientRect();
        Gt((0, dt.c)((tt.clientX - pt.left) / pt.width * 100, 0, 100))
      }
      return (0, ut.f)(kt, {
        adjust: tt => {
          Ot(tt * yt)
        },
        setFraction: tt => {
          Gt(100 * tt)
        },
        endDrag: () => {}
      }), (0, jt.jsxs)("div", {
        ref: kt,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": bt("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Ut),
        style: {
          "--split": `${Ut}%`
        },
        onKeyDown: function(tt) {
          const pt = "ArrowLeft" === tt.key ? -yt : "ArrowRight" === tt.key ? yt : 0;
          0 !== pt && (tt.preventDefault(), Ot(pt))
        },
        onPointerDown: tt => {
          et.current = !0, tt.currentTarget.setPointerCapture(tt.pointerId), rt(tt)
        },
        onPointerMove: tt => {
          et.current && rt(tt)
        },
        onPointerUp: () => {
          et.current = !1
        },
        onPointerCancel: () => {
          et.current = !1
        },
        children: [(0, jt.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Rt,
          width: mt,
          height: Tt,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${ht})`
          }
        }), (0, jt.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, jt.jsx)("img", {
          className: "ShaderPackComparePack",
          src: ht,
          width: mt,
          height: Tt,
          alt: "",
          draggable: !1
        }), (0, jt.jsx)(Ft.e, {
          item: pt,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function wt(tt) {
      let {
        side: pt,
        onClick: ht,
        children: Lt
      } = tt;
      return (0, jt.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${pt}`,
        onClick: ht,
        children: (0, jt.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Lt
        })
      })
    }
    var xt = ht(7327),
      Ht = ht(983),
      Vt = ht(1095),
      ct = ht(5215);
    const zt = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Et(tt) {
      const {
        userContext: pt
      } = (0, it.d)(), [Rt, At] = (0, Lt.useState)(null), [bt, Ut] = (0, Lt.useState)(!1), [Gt, et] = (0, Lt.useState)(!1), [kt, mt] = (0, Lt.useState)(null), Tt = null === tt || void 0 === tt ? void 0 : tt.packId, Ot = null === tt || void 0 === tt ? void 0 : tt.sourceHash;
      return (0, Lt.useEffect)((() => {
        if (Ut(!1), mt(null), void 0 === Tt) return;
        let tt = !1;
        return Promise.all([(0, ot.hasUsableWebGpuAdapter)(), (0, ct.d)()]).then((pt => {
          let [ht, Lt] = pt;
          var Rt;
          tt || (At(ht), Ut((null === Lt || void 0 === Lt || null === (Rt = Lt.listing) || void 0 === Rt ? void 0 : Rt.packId) === Tt && Lt.listing.sourceHash === Ot))
        })).catch((pt => {
          console.error("Failed to check whether this shader pack can be used", pt), tt || At(!1)
        })), () => {
          tt = !0
        }
      }), [Tt, Ot]), {
        webGpuUsable: Rt,
        inUse: bt,
        busy: Gt,
        errorKey: kt,
        use: () => {
          null !== tt && async function(tt) {
            et(!0), mt(null);
            try {
              const {
                installListedShaderPack: Lt
              } = await Promise.all([ht.e(101), ht.e(163), ht.e(161), ht.e(341)]).then((() => ht(45343))), Rt = await Lt({
                packId: tt.packId,
                sourceHash: tt.sourceHash,
                name: tt.name,
                ownerName: tt.ownerName,
                description: tt.description
              });
              if ("failed" === Rt.kind) return void mt(zt[Rt.reason]);
              Ut(!0), qt.d.recordShaderPackDownload(pt, tt.packId).catch((tt => {
                console.error("Failed to count a shader pack's download", tt)
              })), (0, xt.n)()
            } catch (Lt) {
              console.error("Failed to use the shader pack", Lt), mt("shaderPack:unexpectedError")
            } finally {
              et(!1)
            }
          }(tt)
        }
      }
    }

    function St(tt) {
      let {
        packUse: pt
      } = tt;
      const {
        t: ht
      } = (0, It.A)(), {
        webGpuUsable: Lt,
        inUse: Rt,
        busy: At,
        errorKey: bt,
        use: Ut
      } = pt, Gt = (0, Vt.e)(), et = Rt && !Gt;
      return (0, jt.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, jt.jsxs)(mt.m, {
          disabled: !0 !== Lt || Rt || Gt,
          loading: At,
          onClick: Ut,
          children: [(0, jt.jsx)(Dt.e, {
            name: et ? "check" : "download"
          }), " ", ht(et ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Gt && (0, jt.jsx)("div", {
          className: "ShaderPackUseNote",
          children: ht("shaderPack:pausedOnIos")
        }), !Gt && !1 === Lt && (0, jt.jsx)("div", {
          className: "ShaderPackUseNote",
          children: ht((0, Ht.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), bt && (0, jt.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: ht(bt)
        })]
      })
    }

    function Jt() {
      var tt;
      const {
        t: pt
      } = (0, It.A)(), ht = (0, kt.useNavigatePreserveSearch)(), {
        packId: At
      } = (0, Rt.w)(), {
        userContext: bt,
        isUserContextUpdating: Ut
      } = (0, it.d)(), [Tt, rt] = (0, Lt.useState)(null), [ft, ot] = (0, Lt.useState)(null), [Qt, Yt] = (0, Lt.useState)(0), Bt = (0, Lt.useRef)(0);

      function Dt() {
        var tt;
        null !== (tt = (0, kt.getPreviousLocation)()) && void 0 !== tt && tt.startsWith(Ct.Q) ? ht(-1) : ht(Ct.Q)
      }(0, Kt.c)(Dt), (0, gt.e)(), (0, Lt.useEffect)((() => {
        if (Ut || void 0 === At) return;
        const tt = ++Bt.current;
        ot(null), qt.d.getShaderPack(bt, At).then((pt => {
          Bt.current === tt && rt(pt)
        })).catch((pt => {
          Bt.current === tt && (console.error("Failed to get the shader pack", pt), rt(null), ot({
            error: pt
          }))
        }))
      }), [At, bt, Ut, Qt]);
      const Mt = () => {
          Yt((tt => tt + 1))
        },
        lt = (null === Tt || void 0 === Tt ? void 0 : Tt.packId) === At ? Tt : null,
        st = (0, gt.i)(),
        dt = Et(null !== (tt = null === lt || void 0 === lt ? void 0 : lt.live) && void 0 !== tt ? tt : null),
        Wt = null !== lt && void 0 !== lt && lt.live ? (0, jt.jsx)(tp, {
          item: lt.live,
          favourites: st,
          packUse: dt
        }) : null;
      return (0, jt.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== lt && (0, jt.jsx)(Ot.e, {
          meta: (0, Gt.Z)(lt.name)
        }), (0, jt.jsx)(mt.c, {
          onClick: Dt,
          children: pt("shaderPackListing:backToPacks")
        }), null === lt && null === ft && (0, jt.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, jt.jsx)(et.b, {})
        }), null !== ft && (0, jt.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Ct.v)(ft.error, pt, "shaderPackListing:loadPackFailed"), (0, jt.jsx)(mt.e, {
            onClick: Mt,
            children: pt("general:tryAgain")
          })]
        }), null !== lt && null === ft && (0, jt.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, jt.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, jt.jsx)("h1", {
              className: "FullyFancyText",
              children: lt.name
            }), Wt]
          }), lt.live && (0, jt.jsx)(vt, {
            item: lt.live
          }), lt.live && (0, jt.jsx)(pp, {
            item: lt.live,
            ownerPreview: lt.ownerPreview,
            bloxdhubSlug: lt.bloxdhubSlug,
            actions: Wt
          }), lt.owner && (0, jt.jsx)(Xt, {
            details: lt,
            owner: lt.owner,
            onChanged: Mt
          })]
        })]
      })
    }

    function tp(tt) {
      let {
        item: pt,
        favourites: ht,
        packUse: Lt
      } = tt;
      const Rt = ht.isFavourite(pt.packId);
      return (0, jt.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [ot.featureFlags.settings.canUseShaderPacks && (0, jt.jsx)(St, {
          packUse: Lt
        }), (0, jt.jsx)(mt.v, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            ht.toggle(pt.packId)
          },
          isLiked: !0 === Rt,
          isLoading: null === Rt
        })]
      })
    }

    function pp(tt) {
      let {
        item: pt,
        ownerPreview: ht,
        bloxdhubSlug: Lt,
        actions: Rt
      } = tt;
      const {
        t: Ut
      } = (0, It.A)(), Gt = (0, ft.m)(), et = null === Lt ? null : (0, At.c)(Lt);
      return (0, jt.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [pt.description && (0, jt.jsx)("p", {
          className: "ShaderPackDescription",
          children: pt.description
        }), (0, jt.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== ht || null !== et) && (0, jt.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== ht ? (0, jt.jsxs)(jt.Fragment, {
              children: [(0, jt.jsx)(rt.d, {
                playerSocialPreview: ht,
                showLocation: !1,
                linkToProfile: !0
              }), null !== et && (0, jt.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: et,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, jt.jsx)("img", {
                  src: Qt,
                  alt: At.b
                })
              })]
            }) : (0, jt.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: et,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [At.b, (0, jt.jsx)("img", {
                src: Qt,
                alt: ""
              })]
            })
          }), Ct.w.filter((tt => pt.features.includes(tt))).map((tt => (0, jt.jsx)(kt.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Ct.G)(tt),
            children: Ut(Ct.I[tt])
          }, tt)))]
        }), Rt, (0, jt.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, jt.jsxs)("div", {
            children: [(0, jt.jsx)("dt", {
              children: Ut("shaderPackListing:downloads")
            }), (0, jt.jsx)("dd", {
              children: (0, bt.N)(pt.downloads)
            })]
          }), (0, jt.jsx)(hp, {
            label: Ut("shaderPackListing:updated"),
            time: pt.listedUpdatedAt,
            now: Gt
          }), (0, jt.jsx)(hp, {
            label: Ut("shaderPackListing:created"),
            time: pt.publishedAt,
            now: Gt
          }), null !== pt.gpuCost && (0, jt.jsxs)("div", {
            children: [(0, jt.jsx)("dt", {
              children: Ut("shaderPackListing:lag")
            }), (0, jt.jsx)("dd", {
              children: Ut("shaderPackListing:lagPercent", {
                percent: String((0, Ct.N)(pt.gpuCost))
              })
            })]
          }), (0, jt.jsxs)("div", {
            children: [(0, jt.jsx)("dt", {
              children: Ut("shaderPackListing:size")
            }), (0, jt.jsx)("dd", {
              children: Ut("shaderPackListing:sizeValue", {
                kilobytes: String((0, Ct.K)(pt.sourceBytes))
              })
            })]
          }), (0, jt.jsxs)("div", {
            children: [(0, jt.jsx)("dt", {
              children: Ut("shaderPackListing:files")
            }), (0, jt.jsx)("dd", {
              children: pt.fileCount
            })]
          })]
        })]
      })
    }

    function hp(tt) {
      let {
        label: pt,
        time: ht,
        now: Lt
      } = tt;
      const {
        t: Rt,
        selectedLanguage: At
      } = (0, It.A)(), bt = new Date(ht);
      let Gt = bt.toLocaleDateString();
      if (Lt - ht <= 30 * Ut.g) {
        const tt = (0, It.p)(At.code, "shaderPackListing:timeAgo");
        Gt = Rt("shaderPackListing:timeAgo", {
          time: (0, Ut.ib)(tt, ht, Lt)
        })
      }
      return (0, jt.jsx)(Tt.d, {
        tooltipInner: bt.toLocaleString(),
        children: (0, jt.jsxs)("div", {
          children: [(0, jt.jsx)("dt", {
            children: pt
          }), (0, jt.jsx)("dd", {
            children: Gt
          })]
        })
      })
    }
  },
  8956: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(1504);

    function Ut(tt) {
      let {
        item: pt,
        className: ht
      } = tt;
      const {
        t: Lt
      } = (0, At.A)();
      return null === pt.renderId || pt.previewsOutdated ? (0, bt.jsx)("div", {
        className: Rt()("ShaderPackPreviewsNotice", ht),
        children: (0, bt.jsx)("span", {
          children: Lt(null === pt.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8965: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(8950),
      bt = ht(1418),
      Ut = ht(8947),
      Gt = ht(1504);

    function et(tt) {
      let {
        selected: pt,
        onSelect: ht,
        imageUrl: Lt
      } = tt;
      const {
        t: et
      } = (0, bt.A)();
      return (0, Gt.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: At.F.map((tt => {
          const At = Lt(tt);
          return (0, Gt.jsxs)("button", {
            type: "button",
            "aria-pressed": tt === pt,
            className: Rt()("ShaderPackViewOption", {
              Selected: tt === pt
            }),
            onClick: () => {
              ht(tt)
            },
            children: [null !== At && (0, Gt.jsx)("img", {
              src: At,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Gt.jsx)("span", {
              className: "SmallTextBold",
              children: et(Ut.cb[tt])
            })]
          }, tt)
        }))
      })
    }
  },
  7347: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      f: () => bt
    });
    var Lt = ht(64);
    const Rt = new WeakMap,
      At = tt => {
        var pt;
        const ht = tt.closest("[data-pad-slider]");
        return ht && null !== (pt = Rt.get(ht)) && void 0 !== pt ? pt : null
      },
      bt = (tt, pt) => {
        const ht = (0, Lt.useRef)(pt);
        ht.current = pt, (0, Lt.useEffect)((() => {
          if (tt.current) return ((tt, pt) => (Rt.set(tt, pt), () => {
            Rt.get(tt) === pt && Rt.delete(tt)
          }))(tt.current, {
            adjust: tt => {
              ht.current.adjust(tt)
            },
            setFraction: tt => {
              ht.current.setFraction(tt)
            },
            endDrag: () => {
              ht.current.endDrag()
            }
          })
        }), [tt])
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);