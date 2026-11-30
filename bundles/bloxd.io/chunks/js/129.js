export const id = 129;
export const ids = [129];
export const modules = {
  6123: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Os,
      e: () => Ns,
      f: () => As,
      h: () => ns
    });
    var Ts = fs(53),
      ws = fs(6127),
      Ds = fs(5372),
      Ks = fs(1531),
      ls = fs(4408),
      Fs = fs(1165),
      vs = fs.n(Fs),
      Us = fs(1521),
      Hs = fs(1921),
      as = fs(6148),
      Bs = fs(1357);

    function Os(ss) {
      let {
        label: Qs,
        onClick: fs,
        checked: Ts,
        circleInfoText: ws,
        className: ls,
        disabled: Fs,
        note: Us
      } = ss;
      return (0, Bs.jsxs)("div", {
        "aria-disabled": Fs || void 0,
        "data-pad-focusable": !0,
        className: vs()("SettingBox CheckboxContainer", {
          [ls]: ls,
          SettingBoxDisabled: Fs
        }),
        onClick: () => {
          Fs || fs(!Ts)
        },
        children: [(0, Bs.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Bs.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Bs.jsx)(Ds.e, {
              className: "SettingsCheckbox",
              checked: Ts,
              disabled: Fs,
              onChange: () => {}
            })
          }), (0, Bs.jsxs)("div", {
            className: "CheckboxText",
            children: [Qs, ws && (0, Bs.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, Bs.jsx)(Ks.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: ws
              })
            })]
          })]
        }), Us && (0, Bs.jsx)("div", {
          className: "SettingNote",
          children: Us
        })]
      })
    }

    function As(ss) {
      let {
        name: Qs,
        onChange: fs,
        min: ws,
        max: Ds,
        step: ls,
        initValue: Fs,
        circleInfoText: Us,
        format: Hs,
        className: as,
        padStep: Os,
        disabled: As = !1,
        selectableMax: Ms,
        cappedNote: ys,
        note: ns,
        onChangeComplete: Ns,
        labelAction: cs
      } = ss;
      const [Gs, Cs] = (0, Ts.useState)(Fs), ks = (0, Ts.useRef)(Fs);
      (0, Ts.useEffect)((() => {
        ks.current = Fs, Cs(Fs)
      }), [Fs]);
      const hs = void 0 !== Ms && Ms < Ds,
        Zs = hs ? {
          "--slider-selectable": (Ms - ws) / (Ds - ws)
        } : void 0,
        Ls = hs && ys ? ys : ns,
        ds = (0, Bs.jsxs)("div", {
          className: "SliderText",
          children: [`${Qs}: ${Hs?Hs(Gs):Gs}`, Us && (0, Bs.jsx)(Ks.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Us
          })]
        });
      return (0, Bs.jsxs)("div", {
        className: vs()("SettingBox SettingsSliderDiv", {
          [as]: as,
          SettingBoxDisabled: As,
          SliderCapped: hs
        }),
        style: Zs,
        children: [void 0 === cs && ds, void 0 !== cs && (0, Bs.jsxs)("div", {
          className: "SliderHeader",
          children: [ds, cs]
        }), (0, Bs.jsx)("div", {
          className: "SliderDiv",
          children: (0, Bs.jsx)(es, {
            value: Gs,
            min: ws,
            max: Ds,
            step: ls,
            onChange: ss => {
              if (hs && ss >= Ms && Gs === Ms) return;
              const Qs = hs ? Math.min(ss, Ms) : ss;
              ks.current = Qs, Cs(Qs), fs(Qs)
            },
            onChangeComplete: Ns && (() => {
              Ns(ks.current)
            }),
            format: Hs,
            padStep: Os,
            disabled: As
          })
        }), Ls && (0, Bs.jsx)("div", {
          className: "SettingNote",
          children: Ls
        })]
      })
    }
    const Ms = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function ys(ss) {
      var Qs;
      return (null !== (Qs = String(ss).split(".")[1]) && void 0 !== Qs ? Qs : "").length
    }

    function es(ss) {
      let {
        value: Qs,
        min: fs,
        max: Ds,
        step: Ks,
        onChange: ls,
        orientation: Fs,
        reverse: vs,
        setIsChanging: Us,
        tooltip: Hs,
        labels: Os,
        handleLabel: As,
        format: es,
        onChangeStart: ns,
        onChangeComplete: Ns,
        padStep: cs,
        disabled: Gs = !1
      } = ss;
      const Cs = (0, Ts.useRef)(null),
        ks = (0, Ts.useRef)(null);
      (0, Ts.useLayoutEffect)((() => {
        var ss, Qs, fs;
        const Ts = null !== (ss = null === (Qs = Cs.current) || void 0 === Qs ? void 0 : Qs.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === Ts || void 0 === Ts || Ts.setAttribute("data-pad-slider", ""), null === Ts || void 0 === Ts || Ts.setAttribute("data-pad-focusable", ""), null === Ts || void 0 === Ts || null === (fs = Ts.querySelector(".rangeslider__handle")) || void 0 === fs || fs.setAttribute("data-pad-slider-handle", ""), ks.current = Ts
      }), []), (0, Ts.useLayoutEffect)((() => {
        var ss, Qs;
        Gs ? null === (ss = ks.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (Qs = ks.current) || void 0 === Qs || Qs.removeAttribute("aria-disabled")
      }), [Gs]);
      const hs = Math.max(ys(Ks), ys(fs)),
        Zs = ss => {
          if (ss >= Ds) return Ds;
          if (ss <= fs) return fs;
          const Qs = Number((Math.round((ss - fs) / Ks) * Ks + fs).toFixed(hs));
          return Math.min(Ds, Math.max(fs, Qs))
        },
        Ls = (0, Ts.useRef)(Ns);
      Ls.current = Ns, (0, Ts.useEffect)((() => {
        const ss = Cs.current;
        if (!ss) return;
        const Qs = ss => {
          var Qs;
          Ms.has(ss.key) && (null === (Qs = Ls.current) || void 0 === Qs || Qs.call(Ls))
        };
        return ss.addEventListener("keyup", Qs), () => {
          ss.removeEventListener("keyup", Qs)
        }
      }), []);
      const ds = (0, Ts.useRef)(null),
        ts = (0, Ts.useRef)((() => {}));
      ts.current = () => {
        null === Us || void 0 === Us || Us(!1), null === Ns || void 0 === Ns || Ns()
      }, (0, Ts.useLayoutEffect)((() => {
        const ss = ds.current,
          Qs = Cs.current;
        let fs = !1;
        const Ts = () => {
            ss.state.active && ss.handleEnd()
          },
          ws = ss => {
            fs = Array.from(ss.touches).some((ss => ss.target instanceof Node && Qs.contains(ss.target))), "touchcancel" !== ss.type || fs || Ts()
          },
          Ds = () => {
            fs || document.hasFocus() || Ts()
          },
          Ks = ss => {
            fs || ss.buttons !== 1 << [0, 2, 1][ss.button] || Ts()
          };
        return Qs.addEventListener("touchstart", ws, !0), Qs.addEventListener("touchend", ws, !0), Qs.addEventListener("touchcancel", ws, !0), window.addEventListener("blur", Ds), document.addEventListener("mousedown", Ks, !0), () => {
          Qs.removeEventListener("touchstart", ws, !0), Qs.removeEventListener("touchend", ws, !0), Qs.removeEventListener("touchcancel", ws, !0), window.removeEventListener("blur", Ds), document.removeEventListener("mousedown", Ks, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && ts.current()
        }
      }), []);
      const rs = (0, Ts.useRef)(!1);
      return (0, as.i)(ks, {
        adjust: ss => {
          if (Gs) return;
          const Ts = null !== cs && void 0 !== cs ? cs : Math.max(Ks, Math.round((Ds - fs) / 20 / Ks) * Ks),
            ws = Zs(Qs + ss * Ts * (vs ? -1 : 1));
          ws !== Qs && (null === ns || void 0 === ns || ns(), ls(ws), null === Ns || void 0 === Ns || Ns())
        },
        setFraction: ss => {
          if (Gs) return;
          const Ts = Zs(fs + (vs ? 1 - ss : ss) * (Ds - fs));
          Ts !== Qs && (rs.current || (rs.current = !0, null === ns || void 0 === ns || ns()), ls(Ts))
        },
        endDrag: () => {
          rs.current && (rs.current = !1, null === Ns || void 0 === Ns || Ns())
        }
      }), (0, Bs.jsx)("div", {
        ref: Cs,
        style: {
          display: "contents"
        },
        children: (0, Bs.jsx)(ws.d, {
          ref: ds,
          value: Qs,
          min: fs,
          max: Ds,
          step: Ks,
          onChange: (ss, Qs) => {
            if ("keydown" !== Qs.type) {
              if ("mousemove" === Qs.type && 0 === Qs.buttons) return void ds.current.handleEnd();
              if (ds.current.state.limit <= 0) return
            }
            ls(Zs(ss))
          },
          orientation: Fs,
          reverse: vs,
          tooltip: Hs,
          labels: Os,
          handleLabel: As,
          format: es,
          onChangeStart: () => {
            null === ns || void 0 === ns || ns(), null === Us || void 0 === Us || Us(!0)
          },
          onChangeComplete: () => {
            ts.current()
          }
        })
      })
    }
    async function ns() {
      const ss = Us.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, Hs.reloadBloxd)()
    }

    function Ns(ss) {
      let {
        label: Qs,
        options: fs,
        value: Ts,
        onChange: ws,
        circleInfoText: Ds
      } = ss;
      return (0, Bs.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Bs.jsxs)("div", {
          className: "SliderText",
          children: [Qs, Ds && (0, Bs.jsx)(Ks.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ds
          })]
        }), (0, Bs.jsx)(ls.c, {
          ariaLabel: Qs,
          options: fs,
          value: Ts,
          onChange: ws
        })]
      })
    }
  },
  7835: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Ss
    });
    var Ts = fs(53),
      ws = fs(1685),
      Ds = fs(7725),
      Ks = fs(1303),
      ls = fs(351),
      Fs = fs(1704),
      vs = fs(1491),
      Us = fs(1672),
      Hs = fs(1602),
      as = fs(1531),
      Bs = fs(1777),
      Os = fs(3814),
      As = fs(3935),
      Ms = fs(5604),
      ys = fs(1183),
      es = fs(1653),
      ns = fs(101),
      Ns = fs(1260);
    const cs = fs.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Gs = fs(1165),
      Cs = fs.n(Gs),
      ks = fs(1500),
      hs = fs(1521),
      Zs = fs(7722),
      Ls = fs(1357);
    const ds = (0, Ts.lazy)((() => Promise.all([fs.e(123), fs.e(92), fs.e(153), fs.e(152), fs.e(130), fs.e(721)]).then((() => fs(7758))).then((ss => ({
      default: ss.ShaderPackPublishForm
    })))));

    function ts(ss) {
      let {
        details: Qs,
        owner: fs,
        onChanged: ws
      } = ss;
      const {
        t: Ks
      } = (0, Ns.D)(), ls = (0, Us.useNavigatePreserveSearch)(), {
        userContext: Fs
      } = (0, ys.e)(), [as, Bs] = (0, Ts.useState)(!1), [Os, As] = (0, Ts.useState)(null), [Ms, ns] = (0, Ts.useState)(!1), {
        packId: cs,
        name: Gs,
        description: ts,
        live: rs
      } = Qs;
      async function us(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws;
        Bs(!0), As(null);
        try {
          await ss(), Qs()
        } catch (fs) {
          console.error("Failed to change a shader pack", fs), As((0, Zs.z)(fs, Ks, "shaderPackListing:ownerActionFailed"))
        } finally {
          Bs(!1)
        }
      }
      const Is = (0, Zs.t)(Fs);
      return (0, Ls.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Ls.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Ks("general:manage")
        }), (0, Zs.eb)(fs, !(null === rs || void 0 === rs || !rs.renderId), Date.now(), Ks).map((ss => (0, Ls.jsxs)("div", {
          className: Cs()("ShaderPackOwnerNotice", {
            Warning: "warning" === ss.tone
          }),
          children: [(0, Ls.jsx)(ks.e, {
            name: "warning" === ss.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Ls.jsxs)("div", {
            children: [ss.text, ss.detail && (0, Ls.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ss.detail
            })]
          })]
        }, ss.text))), Qs.ban && (0, Ls.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Ls.jsx)(ks.e, {
            name: "ban"
          }), (0, Ls.jsxs)("div", {
            children: ["Banned by ", Qs.ban.byName, " on ", new Date(Qs.ban.at).toLocaleString()]
          })]
        }), Os && (0, Ls.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Os
        }), (0, Ls.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Ls.jsxs)(Hs.P, {
            disabled: as,
            onClick: () => {
              !async function() {
                const ss = await hs.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Gs,
                  maxLength: Ds.w,
                  submitText: "general:save",
                  validate: ss => ss.trim().length < Ds.A ? Ks("shaderPackListing:nameTooShort", {
                    min: String(Ds.A)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== Gs && await us((() => es.c.updateShaderPack(Fs, {
                  packId: cs,
                  name: ss.value.trim()
                })))
              }()
            },
            children: [(0, Ls.jsx)(ks.e, {
              name: "pen"
            }), " ", Ks("shaderPackListing:rename")]
          }), (0, Ls.jsxs)(Hs.P, {
            disabled: as,
            onClick: () => {
              !async function() {
                const ss = await hs.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: ts,
                  maxLength: Ds.p,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== ts && await us((() => es.c.updateShaderPack(Fs, {
                  packId: cs,
                  description: ss.value.trim()
                })))
              }()
            },
            children: [(0, Ls.jsx)(ks.e, {
              name: "file-lines"
            }), " ", Ks("shaderPackListing:editDescription")]
          }), (0, Ls.jsxs)(Hs.P, {
            disabled: as || fs.isBanned && !fs.listed,
            onClick: () => {
              us((() => es.c.updateShaderPack(Fs, {
                packId: cs,
                listed: !fs.listed
              })))
            },
            children: [(0, Ls.jsx)(ks.e, {
              name: fs.listed ? "eye-slash" : "eye"
            }), " ", Ks(fs.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !fs.isBanned && (0, Ls.jsxs)(Hs.h, {
            disabled: as,
            onClick: () => {
              ns(!Ms)
            },
            children: [(0, Ls.jsx)(ks.e, {
              name: "upload"
            }), " ", Ks("shaderPackListing:uploadVersion")]
          }), (0, Ls.jsxs)(Hs.M, {
            disabled: as || fs.isBanned,
            onClick: () => {
              !async function() {
                !0 === await hs.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await us((() => es.c.deleteShaderPack(Fs, cs)), (() => {
                  ls(`${Zs.ab}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Ls.jsx)(ks.e, {
              name: "trash-can"
            }), " ", Ks("general:delete")]
          }), Is && (0, Ls.jsxs)(Hs.M, {
            disabled: as,
            onClick: () => {
              us((() => es.c.setShaderPackBanned(Fs, cs, !fs.isBanned)))
            },
            children: [(0, Ls.jsx)(ks.e, {
              name: fs.isBanned ? "circle-check" : "ban"
            }), " ", fs.isBanned ? "Unban" : "Ban"]
          })]
        }), Ms && (0, Ls.jsx)(Ts.Suspense, {
          fallback: (0, Ls.jsx)(vs.c, {}),
          children: (0, Ls.jsx)(ds, {
            existing: {
              packId: cs,
              name: Gs,
              description: ts
            },
            onPublished: () => {
              ns(!1), ws()
            }
          })
        })]
      })
    }
    var rs = fs(73),
      us = fs(2110),
      Is = fs(1345),
      ps = fs(6148),
      xs = fs(1272),
      qs = fs(7733),
      ms = fs(7730),
      is = fs(7749);

    function Vs(ss) {
      let {
        item: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ns.D)(), [ws] = (0, qs.h)(), [Ks, ls] = (0, Ts.useState)(ws), [Fs, vs] = (0, Ts.useState)(!1), [Us, Hs] = (0, Ts.useState)(!1), {
        s3Url: as
      } = xs.clientSideServerUrls, {
        width: Bs,
        height: Os
      } = Ds.q.large, As = (0, Ds.s)(as, Qs, Ks, "large"), {
        renderVersion: Ms
      } = Qs;
      return (0, Ls.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Ls.jsx)(is.b, {
          selected: Ks,
          onSelect: ss => {
            ls(ss), vs(!1)
          },
          imageUrl: ss => (0, Ds.s)(as, Qs, ss, "thumb")
        }), (0, Ls.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Fs && (0, Ls.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Ms ? void 0 : fs("shaderPackListing:fullSize"),
            disabled: null === Ms,
            onClick: () => {
              Hs(!0)
            },
            children: [(0, Ls.jsx)("img", {
              src: As,
              width: Bs,
              height: Os,
              alt: fs(Zs.ob[Ks]),
              draggable: !1
            }), (0, Ls.jsx)(ms.c, {
              item: Qs
            })]
          }), !Fs && null !== Ms && (0, Ls.jsxs)(gs, {
            side: "Right",
            onClick: () => {
              vs(!0)
            },
            children: [(0, Ls.jsx)(ks.e, {
              name: "arrows-left-right"
            }), " ", fs("shaderPackListing:compare")]
          }), Fs && null !== Ms && (0, Ls.jsx)(Ys, {
            item: Qs,
            packUrl: As,
            baselineUrl: (0, Ds.o)(as, Ms, Ks, "large")
          }), Fs && (0, Ls.jsx)(gs, {
            side: "Left",
            onClick: () => {
              vs(!1)
            },
            children: fs("shaderPackListing:withPack")
          }), Fs && (0, Ls.jsx)(gs, {
            side: "Right",
            onClick: () => {
              vs(!1)
            },
            children: fs("shaderPackListing:withoutPack")
          })]
        }), Us && (0, Ls.jsx)(Es, {
          fullUrl: (0, Ds.s)(as, Qs, Ks, "full"),
          largeUrl: As,
          alt: fs(Zs.ob[Ks]),
          onClose: () => {
            Hs(!1)
          }
        })]
      })
    }

    function Es(ss) {
      let {
        fullUrl: Qs,
        largeUrl: fs,
        alt: ws,
        onClose: Ds
      } = ss;
      const Ks = (0, Ts.useRef)(null);
      return (0, Is.q)("popup", Ks, Ds), (0, Ts.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Ds())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [Ds]), (0, rs.createPortal)((0, Ls.jsxs)("div", {
        ref: Ks,
        className: "ShaderPackFullSize",
        onClick: Ds,
        children: [(0, Ls.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Qs,
          alt: ws,
          draggable: !1,
          style: {
            backgroundImage: `url(${fs})`
          }
        }), (0, Ls.jsx)(Hs.l, {
          className: "ShaderPackFullSizeClose",
          onClick: Ds
        })]
      }), document.body)
    }
    const zs = 5;

    function Ys(ss) {
      let {
        item: Qs,
        packUrl: fs,
        baselineUrl: ws
      } = ss;
      const {
        t: Ks
      } = (0, Ns.D)(), [ls, Fs] = (0, Ts.useState)(50), vs = (0, Ts.useRef)(!1), Us = (0, Ts.useRef)(null), {
        width: Hs,
        height: as
      } = Ds.q.large;

      function Bs(ss) {
        Fs((Qs => (0, us.d)(Qs + ss, 0, 100)))
      }

      function Os(ss) {
        const Qs = ss.currentTarget.getBoundingClientRect();
        Fs((0, us.d)((ss.clientX - Qs.left) / Qs.width * 100, 0, 100))
      }
      return (0, ps.i)(Us, {
        adjust: ss => {
          Bs(ss * zs)
        },
        setFraction: ss => {
          Fs(100 * ss)
        },
        endDrag: () => {}
      }), (0, Ls.jsxs)("div", {
        ref: Us,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Ks("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(ls),
        style: {
          "--split": `${ls}%`
        },
        onKeyDown: function(ss) {
          const Qs = "ArrowLeft" === ss.key ? -zs : "ArrowRight" === ss.key ? zs : 0;
          0 !== Qs && (ss.preventDefault(), Bs(Qs))
        },
        onPointerDown: ss => {
          vs.current = !0, ss.currentTarget.setPointerCapture(ss.pointerId), Os(ss)
        },
        onPointerMove: ss => {
          vs.current && Os(ss)
        },
        onPointerUp: () => {
          vs.current = !1
        },
        onPointerCancel: () => {
          vs.current = !1
        },
        children: [(0, Ls.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: ws,
          width: Hs,
          height: as,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${fs})`
          }
        }), (0, Ls.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Ls.jsx)("img", {
          className: "ShaderPackComparePack",
          src: fs,
          width: Hs,
          height: as,
          alt: "",
          draggable: !1
        }), (0, Ls.jsx)(ms.c, {
          item: Qs,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function gs(ss) {
      let {
        side: Qs,
        onClick: fs,
        children: Ts
      } = ss;
      return (0, Ls.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Qs}`,
        onClick: fs,
        children: (0, Ls.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Ts
        })
      })
    }
    var bs = fs(6123),
      Ws = fs(329),
      Xs = fs(7827);
    const Rs = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Ps(ss) {
      const {
        userContext: Qs
      } = (0, ys.e)(), [ws, Ds] = (0, Ts.useState)(null), [Ks, ls] = (0, Ts.useState)(!1), [Fs, vs] = (0, Ts.useState)(!1), [Us, Hs] = (0, Ts.useState)(null), as = null === ss || void 0 === ss ? void 0 : ss.packId, Bs = null === ss || void 0 === ss ? void 0 : ss.sourceHash;
      return (0, Ts.useEffect)((() => {
        if (ls(!1), Hs(null), void 0 === as) return;
        let ss = !1;
        return Promise.all([(0, ns.hasUsableWebGpuAdapter)(), (0, Xs.e)()]).then((Qs => {
          let [fs, Ts] = Qs;
          var ws;
          ss || (Ds(fs), ls((null === Ts || void 0 === Ts || null === (ws = Ts.listing) || void 0 === ws ? void 0 : ws.packId) === as && Ts.listing.sourceHash === Bs))
        })).catch((Qs => {
          console.error("Failed to check whether this shader pack can be used", Qs), ss || Ds(!1)
        })), () => {
          ss = !0
        }
      }), [as, Bs]), {
        webGpuUsable: ws,
        inUse: Ks,
        busy: Fs,
        errorKey: Us,
        use: () => {
          null !== ss && async function(ss) {
            vs(!0), Hs(null);
            try {
              const {
                installListedShaderPack: Ts
              } = await Promise.all([fs.e(92), fs.e(153), fs.e(131)]).then((() => fs(42890))), ws = await Ts({
                packId: ss.packId,
                sourceHash: ss.sourceHash,
                name: ss.name,
                ownerName: ss.ownerName,
                description: ss.description
              });
              if ("failed" === ws.kind) return void Hs(Rs[ws.reason]);
              ls(!0), es.c.recordShaderPackDownload(Qs, ss.packId).catch((ss => {
                console.error("Failed to count a shader pack's download", ss)
              })), (0, bs.h)()
            } catch (Ts) {
              console.error("Failed to use the shader pack", Ts), Hs("shaderPack:unexpectedError")
            } finally {
              vs(!1)
            }
          }(ss)
        }
      }
    }

    function os(ss) {
      let {
        packUse: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ns.D)(), {
        webGpuUsable: Ts,
        inUse: ws,
        busy: Ds,
        errorKey: Ks,
        use: ls
      } = Qs;
      return (0, Ls.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Ls.jsxs)(Hs.o, {
          disabled: !0 !== Ts || ws,
          loading: Ds,
          onClick: ls,
          children: [(0, Ls.jsx)(ks.e, {
            name: ws ? "check" : "download"
          }), " ", fs(ws ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), !1 === Ts && (0, Ls.jsx)("div", {
          className: "ShaderPackUseNote",
          children: fs((0, Ws.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Ks && (0, Ls.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: fs(Ks)
        })]
      })
    }

    function Ss() {
      var ss;
      const {
        t: Qs
      } = (0, Ns.D)(), fs = (0, Us.useNavigatePreserveSearch)(), {
        packId: Ds
      } = (0, ws.B)(), {
        userContext: Ks,
        isUserContextUpdating: ls
      } = (0, ys.e)(), [as, Os] = (0, Ts.useState)(null), [As, ns] = (0, Ts.useState)(null), [cs, Gs] = (0, Ts.useState)(0), Cs = (0, Ts.useRef)(0);

      function ks() {
        var ss;
        null !== (ss = (0, Us.getPreviousLocation)()) && void 0 !== ss && ss.startsWith(Zs.ab) ? fs(-1) : fs(Zs.ab)
      }(0, Ms.e)(ks), (0, qs.b)(), (0, Ts.useEffect)((() => {
        if (ls || void 0 === Ds) return;
        const ss = ++Cs.current;
        ns(null), es.c.getShaderPack(Ks, Ds).then((Qs => {
          Cs.current === ss && Os(Qs)
        })).catch((Qs => {
          Cs.current === ss && (console.error("Failed to get the shader pack", Qs), Os(null), ns({
            error: Qs
          }))
        }))
      }), [Ds, Ks, ls, cs]);
      const hs = () => {
          Gs((ss => ss + 1))
        },
        ds = (null === as || void 0 === as ? void 0 : as.packId) === Ds ? as : null,
        rs = (0, qs.k)(),
        us = Ps(null !== (ss = null === ds || void 0 === ds ? void 0 : ds.live) && void 0 !== ss ? ss : null),
        Is = null !== ds && void 0 !== ds && ds.live ? (0, Ls.jsx)(sQ, {
          item: ds.live,
          favourites: rs,
          packUse: us
        }) : null;
      return (0, Ls.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== ds && (0, Ls.jsx)(Bs.b, {
          meta: (0, Fs.Z)(ds.name)
        }), (0, Ls.jsx)(Hs.e, {
          onClick: ks,
          children: Qs("shaderPackListing:backToPacks")
        }), null === ds && null === As && (0, Ls.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Ls.jsx)(vs.c, {})
        }), null !== As && (0, Ls.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Zs.z)(As.error, Qs, "shaderPackListing:loadPackFailed"), (0, Ls.jsx)(Hs.h, {
            onClick: hs,
            children: Qs("general:tryAgain")
          })]
        }), null !== ds && null === As && (0, Ls.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Ls.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Ls.jsx)("h1", {
              className: "FullyFancyText",
              children: ds.name
            }), Is]
          }), ds.live && (0, Ls.jsx)(Vs, {
            item: ds.live
          }), ds.live && (0, Ls.jsx)(QQ, {
            item: ds.live,
            ownerPreview: ds.ownerPreview,
            bloxdhubSlug: ds.bloxdhubSlug,
            actions: Is
          }), ds.owner && (0, Ls.jsx)(ts, {
            details: ds,
            owner: ds.owner,
            onChanged: hs
          })]
        })]
      })
    }

    function sQ(ss) {
      let {
        item: Qs,
        favourites: fs,
        packUse: Ts
      } = ss;
      const ws = fs.isFavourite(Qs.packId);
      return (0, Ls.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [ns.featureFlags.settings.canUseShaderPacks && (0, Ls.jsx)(os, {
          packUse: Ts
        }), (0, Ls.jsx)(Hs.A, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            fs.toggle(Qs.packId)
          },
          isLiked: !0 === ws,
          isLoading: null === ws
        })]
      })
    }

    function QQ(ss) {
      let {
        item: Qs,
        ownerPreview: fs,
        bloxdhubSlug: Ts,
        actions: ws
      } = ss;
      const {
        t: ls
      } = (0, Ns.D)(), Fs = (0, As.p)(), vs = null === Ts ? null : (0, Ds.f)(Ts);
      return (0, Ls.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Qs.description && (0, Ls.jsx)("p", {
          className: "ShaderPackDescription",
          children: Qs.description
        }), (0, Ls.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== fs || null !== vs) && (0, Ls.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== fs ? (0, Ls.jsxs)(Ls.Fragment, {
              children: [(0, Ls.jsx)(Os.e, {
                playerSocialPreview: fs,
                showLocation: !1,
                linkToProfile: !0
              }), null !== vs && (0, Ls.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: vs,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Ls.jsx)("img", {
                  src: cs,
                  alt: Ds.b
                })
              })]
            }) : (0, Ls.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: vs,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Ds.b, (0, Ls.jsx)("img", {
                src: cs,
                alt: ""
              })]
            })
          }), Zs.D.filter((ss => Qs.features.includes(ss))).map((ss => (0, Ls.jsx)(Us.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Zs.P)(ss),
            children: ls(Zs.S[ss])
          }, ss)))]
        }), ws, (0, Ls.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Ls.jsxs)("div", {
            children: [(0, Ls.jsx)("dt", {
              children: ls("shaderPackListing:downloads")
            }), (0, Ls.jsx)("dd", {
              children: (0, Ks.R)(Qs.downloads)
            })]
          }), (0, Ls.jsx)(fQ, {
            label: ls("shaderPackListing:updated"),
            time: Qs.listedUpdatedAt,
            now: Fs
          }), (0, Ls.jsx)(fQ, {
            label: ls("shaderPackListing:created"),
            time: Qs.publishedAt,
            now: Fs
          }), null !== Qs.gpuCost && (0, Ls.jsxs)("div", {
            children: [(0, Ls.jsx)("dt", {
              children: ls("shaderPackListing:lag")
            }), (0, Ls.jsx)("dd", {
              children: ls("shaderPackListing:lagPercent", {
                percent: String((0, Zs._)(Qs.gpuCost))
              })
            })]
          }), (0, Ls.jsxs)("div", {
            children: [(0, Ls.jsx)("dt", {
              children: ls("shaderPackListing:size")
            }), (0, Ls.jsx)("dd", {
              children: ls("shaderPackListing:sizeValue", {
                kilobytes: String((0, Zs.W)(Qs.sourceBytes))
              })
            })]
          }), (0, Ls.jsxs)("div", {
            children: [(0, Ls.jsx)("dt", {
              children: ls("shaderPackListing:files")
            }), (0, Ls.jsx)("dd", {
              children: Qs.fileCount
            })]
          })]
        })]
      })
    }

    function fQ(ss) {
      let {
        label: Qs,
        time: fs,
        now: Ts
      } = ss;
      const {
        t: ws,
        selectedLanguage: Ds
      } = (0, Ns.D)(), Ks = new Date(fs);
      let Fs = Ks.toLocaleDateString();
      if (Ts - fs <= 30 * ls.j) {
        const ss = (0, Ns.r)(Ds.code, "shaderPackListing:timeAgo");
        Fs = ws("shaderPackListing:timeAgo", {
          time: (0, ls.hb)(ss, fs, Ts)
        })
      }
      return (0, Ls.jsx)(as.h, {
        tooltipInner: Ks.toLocaleString(),
        children: (0, Ls.jsxs)("div", {
          children: [(0, Ls.jsx)("dt", {
            children: Qs
          }), (0, Ls.jsx)("dd", {
            children: Fs
          })]
        })
      })
    }
  },
  6148: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => Ks
    });
    var Ts = fs(53);
    const ws = new WeakMap,
      Ds = ss => {
        var Qs;
        const fs = ss.closest("[data-pad-slider]");
        return fs && null !== (Qs = ws.get(fs)) && void 0 !== Qs ? Qs : null
      },
      Ks = (ss, Qs) => {
        const fs = (0, Ts.useRef)(Qs);
        fs.current = Qs, (0, Ts.useEffect)((() => {
          if (ss.current) return ((ss, Qs) => (ws.set(ss, Qs), () => {
            ws.get(ss) === Qs && ws.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              fs.current.adjust(ss)
            },
            setFraction: ss => {
              fs.current.setFraction(ss)
            },
            endDrag: () => {
              fs.current.endDrag()
            }
          })
        }), [ss])
      }
  },
  7827: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      e: () => Ds
    });
    var Ts = fs(34);
    const ws = "shaderPack";
    async function Ds() {
      var ss;
      let Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ss = await Ts.g.getItem(ws, Qs)) && void 0 !== ss ? ss : null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);