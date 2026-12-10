export const id = 141;
export const ids = [141];
export const modules = {
  7275: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => qs,
      h: () => ms,
      k: () => ks,
      n: () => Cs
    });
    var us = Gs(67),
      ns = Gs(7282),
      cs = Gs(6104),
      Es = Gs(1629),
      Ks = Gs(4546),
      bs = Gs(1294),
      os = Gs.n(bs),
      Zs = Gs(1618),
      Us = Gs(2090),
      Ps = Gs(7299),
      xs = Gs(1481);

    function qs(ss) {
      let {
        label: ws,
        onClick: Gs,
        checked: us,
        circleInfoText: ns,
        className: Ks,
        disabled: bs,
        note: Zs
      } = ss;
      return (0, xs.jsxs)("div", {
        "aria-disabled": bs || void 0,
        "data-pad-focusable": !0,
        className: os()("SettingBox CheckboxContainer", {
          [Ks]: Ks,
          SettingBoxDisabled: bs
        }),
        onClick: () => {
          bs || Gs(!us)
        },
        children: [(0, xs.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, xs.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, xs.jsx)(cs.e, {
              className: "SettingsCheckbox",
              checked: us,
              disabled: bs,
              onChange: () => {}
            })
          }), (0, xs.jsxs)("div", {
            className: "CheckboxText",
            children: [ws, ns && (0, xs.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, xs.jsx)(Es.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: ns
              })
            })]
          })]
        }), Zs && (0, xs.jsx)("div", {
          className: "SettingNote",
          children: Zs
        })]
      })
    }

    function ks(ss) {
      let {
        name: ws,
        onChange: Gs,
        min: ns,
        max: cs,
        step: Ks,
        initValue: bs,
        circleInfoText: Zs,
        format: Us,
        formatLabel: Ps = Us,
        className: qs,
        padStep: ks,
        disabled: Qs = !1,
        selectableMax: Ms,
        cappedNote: Cs,
        cappedNoteOnPush: ms = !1,
        note: gs,
        onChangeComplete: rs,
        labelAction: Ds
      } = ss;
      const [ys, Fs] = (0, us.useState)(bs), zs = (0, us.useRef)(bs), [Os, Is] = (0, us.useState)(!1);
      (0, us.useEffect)((() => {
        bs !== zs.current && Is(!1), zs.current = bs, Fs(bs)
      }), [bs]), (0, us.useEffect)((() => {
        Is(!1)
      }), [Ms]);
      const es = void 0 !== Ms && Ms < cs,
        Bs = es ? {
          "--slider-selectable": (Ms - ns) / (cs - ns)
        } : void 0,
        Hs = es && Cs && (!ms || Os) ? Cs : gs,
        Ts = (0, xs.jsxs)("div", {
          className: "SliderText",
          children: [`${ws}: ${Ps?Ps(ys):ys}`, Zs && (0, xs.jsx)(Es.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Zs
          })]
        });
      return (0, xs.jsxs)("div", {
        className: os()("SettingBox SettingsSliderDiv", {
          [qs]: qs,
          SettingBoxDisabled: Qs,
          SliderCapped: es
        }),
        style: Bs,
        children: [void 0 === Ds && Ts, void 0 !== Ds && (0, xs.jsxs)("div", {
          className: "SliderHeader",
          children: [Ts, Ds]
        }), (0, xs.jsx)("div", {
          className: "SliderDiv",
          children: (0, xs.jsx)(ls, {
            value: ys,
            min: ns,
            max: cs,
            step: Ks,
            onChange: ss => {
              if (es && ss > Ms && Is(!0), es && ss >= Ms && ys === Ms) return;
              const ws = es ? Math.min(ss, Ms) : ss;
              es && ws < Ms && Is(!1), zs.current = ws, Fs(ws), Gs(ws)
            },
            onChangeComplete: rs && (() => {
              rs(zs.current)
            }),
            format: Us,
            padStep: ks,
            disabled: Qs
          })
        }), Hs && (0, xs.jsx)("div", {
          className: "SettingNote",
          children: Hs
        })]
      })
    }
    const Qs = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ms(ss) {
      var ws;
      return (null !== (ws = String(ss).split(".")[1]) && void 0 !== ws ? ws : "").length
    }

    function ls(ss) {
      let {
        value: ws,
        min: Gs,
        max: cs,
        step: Es,
        onChange: Ks,
        orientation: bs,
        reverse: os,
        setIsChanging: Zs,
        tooltip: Us,
        labels: qs,
        handleLabel: ks,
        format: ls,
        onChangeStart: Cs,
        onChangeComplete: ms,
        padStep: gs,
        disabled: rs = !1
      } = ss;
      const Ds = (0, us.useRef)(null),
        ys = (0, us.useRef)(null);
      (0, us.useLayoutEffect)((() => {
        var ss, ws, Gs;
        const us = null !== (ss = null === (ws = Ds.current) || void 0 === ws ? void 0 : ws.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === us || void 0 === us || us.setAttribute("data-pad-slider", ""), null === us || void 0 === us || us.setAttribute("data-pad-focusable", ""), null === us || void 0 === us || null === (Gs = us.querySelector(".rangeslider__handle")) || void 0 === Gs || Gs.setAttribute("data-pad-slider-handle", ""), ys.current = us
      }), []), (0, us.useLayoutEffect)((() => {
        var ss, ws;
        rs ? null === (ss = ys.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (ws = ys.current) || void 0 === ws || ws.removeAttribute("aria-disabled")
      }), [rs]);
      const Fs = Math.max(Ms(Es), Ms(Gs)),
        zs = ss => {
          if (ss >= cs) return cs;
          if (ss <= Gs) return Gs;
          const ws = Number((Math.round((ss - Gs) / Es) * Es + Gs).toFixed(Fs));
          return Math.min(cs, Math.max(Gs, ws))
        },
        Os = (0, us.useRef)(ms);
      Os.current = ms, (0, us.useEffect)((() => {
        const ss = Ds.current;
        if (!ss) return;
        const ws = ss => {
          var ws;
          Qs.has(ss.key) && (null === (ws = Os.current) || void 0 === ws || ws.call(Os))
        };
        return ss.addEventListener("keyup", ws), () => {
          ss.removeEventListener("keyup", ws)
        }
      }), []);
      const Is = (0, us.useRef)(null),
        es = (0, us.useRef)((() => {}));
      es.current = () => {
        null === Zs || void 0 === Zs || Zs(!1), null === ms || void 0 === ms || ms()
      }, (0, us.useLayoutEffect)((() => {
        const ss = Is.current,
          ws = Ds.current;
        let Gs = !1;
        const us = () => {
            ss.state.active && ss.handleEnd()
          },
          ns = ss => {
            Gs = Array.from(ss.touches).some((ss => ss.target instanceof Node && ws.contains(ss.target))), "touchcancel" !== ss.type || Gs || us()
          },
          cs = () => {
            Gs || document.hasFocus() || us()
          },
          Es = ss => {
            Gs || ss.buttons !== 1 << [0, 2, 1][ss.button] || us()
          };
        return ws.addEventListener("touchstart", ns, !0), ws.addEventListener("touchend", ns, !0), ws.addEventListener("touchcancel", ns, !0), window.addEventListener("blur", cs), document.addEventListener("mousedown", Es, !0), () => {
          ws.removeEventListener("touchstart", ns, !0), ws.removeEventListener("touchend", ns, !0), ws.removeEventListener("touchcancel", ns, !0), window.removeEventListener("blur", cs), document.removeEventListener("mousedown", Es, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && es.current()
        }
      }), []);
      const Bs = (0, us.useRef)(!1);
      return (0, Ps.d)(ys, {
        adjust: ss => {
          if (rs) return;
          const us = null !== gs && void 0 !== gs ? gs : Math.max(Es, Math.round((cs - Gs) / 20 / Es) * Es),
            ns = zs(ws + ss * us * (os ? -1 : 1));
          ns !== ws && (null === Cs || void 0 === Cs || Cs(), Ks(ns), null === ms || void 0 === ms || ms())
        },
        setFraction: ss => {
          if (rs) return;
          const us = zs(Gs + (os ? 1 - ss : ss) * (cs - Gs));
          us !== ws && (Bs.current || (Bs.current = !0, null === Cs || void 0 === Cs || Cs()), Ks(us))
        },
        endDrag: () => {
          Bs.current && (Bs.current = !1, null === ms || void 0 === ms || ms())
        }
      }), (0, xs.jsx)("div", {
        ref: Ds,
        style: {
          display: "contents"
        },
        children: (0, xs.jsx)(ns.d, {
          ref: Is,
          value: ws,
          min: Gs,
          max: cs,
          step: Es,
          onChange: (ss, ws) => {
            if ("keydown" !== ws.type) {
              if ("mousemove" === ws.type && 0 === ws.buttons) return void Is.current.handleEnd();
              if (Is.current.state.limit <= 0) return
            }
            Ks(zs(ss))
          },
          orientation: bs,
          reverse: os,
          tooltip: Us,
          labels: qs,
          handleLabel: ks,
          format: ls,
          onChangeStart: () => {
            null === Cs || void 0 === Cs || Cs(), null === Zs || void 0 === Zs || Zs(!0)
          },
          onChangeComplete: () => {
            es.current()
          }
        })
      })
    }
    async function Cs() {
      const ss = Zs.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, Us.reloadBloxd)()
    }

    function ms(ss) {
      let {
        label: ws,
        options: Gs,
        value: us,
        onChange: ns,
        circleInfoText: cs
      } = ss;
      return (0, xs.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, xs.jsxs)("div", {
          className: "SliderText",
          children: [ws, cs && (0, xs.jsx)(Es.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: cs
          })]
        }), (0, xs.jsx)(Ks.e, {
          ariaLabel: ws,
          options: Gs,
          value: us,
          onChange: ns
        })]
      })
    }
  },
  8926: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => sw
    });
    var us = Gs(67),
      ns = Gs(1826),
      cs = Gs(8819),
      Es = Gs(394),
      Ks = Gs(418),
      bs = Gs(1842),
      os = Gs(1749),
      Zs = Gs(1817),
      Us = Gs(1733),
      Ps = Gs(1629),
      xs = Gs(1914),
      qs = Gs(4439),
      ks = Gs(4987),
      Qs = Gs(6376),
      Ms = Gs(1311),
      ls = Gs(1798),
      Cs = Gs(100),
      ms = Gs(1389);
    const gs = Gs.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var rs = Gs(1294),
      Ds = Gs.n(rs),
      ys = Gs(1656),
      Fs = Gs(1618),
      zs = Gs(8810),
      Os = Gs(1481);
    const Is = (0, us.lazy)((() => Promise.all([Gs.e(135), Gs.e(101), Gs.e(163), Gs.e(161), Gs.e(142)]).then((() => Gs(8851))).then((ss => ({
      default: ss.ShaderPackPublishForm
    })))));

    function es(ss) {
      let {
        details: ws,
        owner: Gs,
        onChanged: ns
      } = ss;
      const {
        t: Es
      } = (0, ms.B)(), Ks = (0, Zs.useNavigatePreserveSearch)(), {
        userContext: bs
      } = (0, Ms.d)(), [Ps, xs] = (0, us.useState)(!1), [qs, ks] = (0, us.useState)(null), [Qs, Cs] = (0, us.useState)(!1), {
        packId: gs,
        name: rs,
        description: es,
        live: Bs
      } = ws;
      async function Hs(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns;
        xs(!0), ks(null);
        try {
          await ss(), ws()
        } catch (Gs) {
          console.error("Failed to change a shader pack", Gs), ks((0, zs.x)(Gs, Es, "shaderPackListing:ownerActionFailed"))
        } finally {
          xs(!1)
        }
      }
      const Ts = (0, zs.s)(bs);
      return (0, Os.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Os.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Es("general:manage")
        }), (0, zs.Y)(Gs, !(null === Bs || void 0 === Bs || !Bs.renderId), Date.now(), Es).map((ss => (0, Os.jsxs)("div", {
          className: Ds()("ShaderPackOwnerNotice", {
            Warning: "warning" === ss.tone
          }),
          children: [(0, Os.jsx)(ys.e, {
            name: "warning" === ss.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Os.jsxs)("div", {
            children: [ss.text, ss.detail && (0, Os.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ss.detail
            })]
          })]
        }, ss.text))), ws.ban && (0, Os.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Os.jsx)(ys.e, {
            name: "ban"
          }), (0, Os.jsxs)("div", {
            children: ["Banned by ", ws.ban.byName, " on ", new Date(ws.ban.at).toLocaleString()]
          })]
        }), qs && (0, Os.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: qs
        }), (0, Os.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Os.jsxs)(Us.cb, {
            disabled: Ps,
            onClick: () => {
              !async function() {
                const ss = await Fs.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: rs,
                  maxLength: cs.A,
                  submitText: "general:save",
                  validate: ss => ss.trim().length < cs.D ? Es("shaderPackListing:nameTooShort", {
                    min: String(cs.D)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== rs && await Hs((() => ls.e.updateShaderPack(bs, {
                  packId: gs,
                  name: ss.value.trim()
                })))
              }()
            },
            children: [(0, Os.jsx)(ys.e, {
              name: "pen"
            }), " ", Es("shaderPackListing:rename")]
          }), (0, Os.jsxs)(Us.cb, {
            disabled: Ps,
            onClick: () => {
              !async function() {
                const ss = await Fs.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: es,
                  maxLength: cs.s,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== es && await Hs((() => ls.e.updateShaderPack(bs, {
                  packId: gs,
                  description: ss.value.trim()
                })))
              }()
            },
            children: [(0, Os.jsx)(ys.e, {
              name: "file-lines"
            }), " ", Es("shaderPackListing:editDescription")]
          }), (0, Os.jsxs)(Us.cb, {
            disabled: Ps || Gs.isBanned && !Gs.listed,
            onClick: () => {
              Hs((() => ls.e.updateShaderPack(bs, {
                packId: gs,
                listed: !Gs.listed
              })))
            },
            children: [(0, Os.jsx)(ys.e, {
              name: Gs.listed ? "eye-slash" : "eye"
            }), " ", Es(Gs.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Gs.isBanned && (0, Os.jsxs)(Us.h, {
            disabled: Ps,
            onClick: () => {
              Cs(!Qs)
            },
            children: [(0, Os.jsx)(ys.e, {
              name: "upload"
            }), " ", Es("shaderPackListing:uploadVersion")]
          }), (0, Os.jsxs)(Us._, {
            disabled: Ps || Gs.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Fs.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Hs((() => ls.e.deleteShaderPack(bs, gs)), (() => {
                  Ks(`${zs.U}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Os.jsx)(ys.e, {
              name: "trash-can"
            }), " ", Es("general:delete")]
          }), Ts && (0, Os.jsxs)(Us._, {
            disabled: Ps,
            onClick: () => {
              Hs((() => ls.e.setShaderPackBanned(bs, gs, !Gs.isBanned)))
            },
            children: [(0, Os.jsx)(ys.e, {
              name: Gs.isBanned ? "circle-check" : "ban"
            }), " ", Gs.isBanned ? "Unban" : "Ban"]
          })]
        }), Qs && (0, Os.jsx)(us.Suspense, {
          fallback: (0, Os.jsx)(os.d, {}),
          children: (0, Os.jsx)(Is, {
            existing: {
              packId: gs,
              name: rs,
              description: es
            },
            onPublished: () => {
              Cs(!1), ns()
            }
          })
        })]
      })
    }
    var Bs = Gs(81),
      Hs = Gs(2269),
      Ts = Gs(1469),
      hs = Gs(7299),
      Ss = Gs(1396),
      ts = Gs(8831),
      Rs = Gs(8824),
      Ws = Gs(8842);

    function Vs(ss) {
      let {
        item: ws
      } = ss;
      const {
        t: Gs
      } = (0, ms.B)(), [ns] = (0, ts.i)(), [Es, Ks] = (0, us.useState)(ns), [bs, os] = (0, us.useState)(!1), [Zs, Us] = (0, us.useState)(!1), {
        s3Url: Ps
      } = Ss.clientSideServerUrls, {
        width: xs,
        height: qs
      } = cs.u.large, ks = (0, cs.v)(Ps, ws, Es, "large"), {
        renderVersion: Qs
      } = ws;
      return (0, Os.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Os.jsx)(Ws.e, {
          selected: Es,
          onSelect: ss => {
            Ks(ss), os(!1)
          },
          imageUrl: ss => (0, cs.v)(Ps, ws, ss, "thumb")
        }), (0, Os.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!bs && (0, Os.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Qs ? void 0 : Gs("shaderPackListing:fullSize"),
            disabled: null === Qs,
            onClick: () => {
              Us(!0)
            },
            children: [(0, Os.jsx)("img", {
              src: ks,
              width: xs,
              height: qs,
              alt: Gs(zs.gb[Es]),
              draggable: !1
            }), (0, Os.jsx)(Rs.c, {
              item: ws
            })]
          }), !bs && null !== Qs && (0, Os.jsxs)(Ys, {
            side: "Right",
            onClick: () => {
              os(!0)
            },
            children: [(0, Os.jsx)(ys.e, {
              name: "arrows-left-right"
            }), " ", Gs("shaderPackListing:compare")]
          }), bs && null !== Qs && (0, Os.jsx)(vs, {
            item: ws,
            packUrl: ks,
            baselineUrl: (0, cs.r)(Ps, Qs, Es, "large")
          }), bs && (0, Os.jsx)(Ys, {
            side: "Left",
            onClick: () => {
              os(!1)
            },
            children: Gs("shaderPackListing:withPack")
          }), bs && (0, Os.jsx)(Ys, {
            side: "Right",
            onClick: () => {
              os(!1)
            },
            children: Gs("shaderPackListing:withoutPack")
          })]
        }), Zs && (0, Os.jsx)(Ls, {
          fullUrl: (0, cs.v)(Ps, ws, Es, "full"),
          largeUrl: ks,
          alt: Gs(zs.gb[Es]),
          onClose: () => {
            Us(!1)
          }
        })]
      })
    }

    function Ls(ss) {
      let {
        fullUrl: ws,
        largeUrl: Gs,
        alt: ns,
        onClose: cs
      } = ss;
      const Es = (0, us.useRef)(null);
      return (0, Ts.m)("popup", Es, cs), (0, us.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), cs())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [cs]), (0, Bs.createPortal)((0, Os.jsxs)("div", {
        ref: Es,
        className: "ShaderPackFullSize",
        onClick: cs,
        children: [(0, Os.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: ws,
          alt: ns,
          draggable: !1,
          style: {
            backgroundImage: `url(${Gs})`
          }
        }), (0, Os.jsx)(Us.n, {
          className: "ShaderPackFullSizeClose",
          onClick: cs
        })]
      }), document.body)
    }
    const ps = 5;

    function vs(ss) {
      let {
        item: ws,
        packUrl: Gs,
        baselineUrl: ns
      } = ss;
      const {
        t: Es
      } = (0, ms.B)(), [Ks, bs] = (0, us.useState)(50), os = (0, us.useRef)(!1), Zs = (0, us.useRef)(null), {
        width: Us,
        height: Ps
      } = cs.u.large;

      function xs(ss) {
        bs((ws => (0, Hs.e)(ws + ss, 0, 100)))
      }

      function qs(ss) {
        const ws = ss.currentTarget.getBoundingClientRect();
        bs((0, Hs.e)((ss.clientX - ws.left) / ws.width * 100, 0, 100))
      }
      return (0, hs.d)(Zs, {
        adjust: ss => {
          xs(ss * ps)
        },
        setFraction: ss => {
          bs(100 * ss)
        },
        endDrag: () => {}
      }), (0, Os.jsxs)("div", {
        ref: Zs,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Es("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Ks),
        style: {
          "--split": `${Ks}%`
        },
        onKeyDown: function(ss) {
          const ws = "ArrowLeft" === ss.key ? -ps : "ArrowRight" === ss.key ? ps : 0;
          0 !== ws && (ss.preventDefault(), xs(ws))
        },
        onPointerDown: ss => {
          os.current = !0, ss.currentTarget.setPointerCapture(ss.pointerId), qs(ss)
        },
        onPointerMove: ss => {
          os.current && qs(ss)
        },
        onPointerUp: () => {
          os.current = !1
        },
        onPointerCancel: () => {
          os.current = !1
        },
        children: [(0, Os.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: ns,
          width: Us,
          height: Ps,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Gs})`
          }
        }), (0, Os.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Os.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Gs,
          width: Us,
          height: Ps,
          alt: "",
          draggable: !1
        }), (0, Os.jsx)(Rs.c, {
          item: ws,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Ys(ss) {
      let {
        side: ws,
        onClick: Gs,
        children: us
      } = ss;
      return (0, Os.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${ws}`,
        onClick: Gs,
        children: (0, Os.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: us
        })
      })
    }
    var as = Gs(7275),
      fs = Gs(950),
      Ns = Gs(1098),
      Xs = Gs(5180);
    const As = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function ds(ss) {
      const {
        userContext: ws
      } = (0, Ms.d)(), [ns, cs] = (0, us.useState)(null), [Es, Ks] = (0, us.useState)(!1), [bs, os] = (0, us.useState)(!1), [Zs, Us] = (0, us.useState)(null), Ps = null === ss || void 0 === ss ? void 0 : ss.packId, xs = null === ss || void 0 === ss ? void 0 : ss.sourceHash;
      return (0, us.useEffect)((() => {
        if (Ks(!1), Us(null), void 0 === Ps) return;
        let ss = !1;
        return Promise.all([(0, Cs.hasUsableWebGpuAdapter)(), (0, Xs.c)()]).then((ws => {
          let [Gs, us] = ws;
          var ns;
          ss || (cs(Gs), Ks((null === us || void 0 === us || null === (ns = us.listing) || void 0 === ns ? void 0 : ns.packId) === Ps && us.listing.sourceHash === xs))
        })).catch((ws => {
          console.error("Failed to check whether this shader pack can be used", ws), ss || cs(!1)
        })), () => {
          ss = !0
        }
      }), [Ps, xs]), {
        webGpuUsable: ns,
        inUse: Es,
        busy: bs,
        errorKey: Zs,
        use: () => {
          null !== ss && async function(ss) {
            os(!0), Us(null);
            try {
              const {
                installListedShaderPack: us
              } = await Promise.all([Gs.e(101), Gs.e(163), Gs.e(161), Gs.e(341)]).then((() => Gs(45002))), ns = await us({
                packId: ss.packId,
                sourceHash: ss.sourceHash,
                name: ss.name,
                ownerName: ss.ownerName,
                description: ss.description
              });
              if ("failed" === ns.kind) return void Us(As[ns.reason]);
              Ks(!0), ls.e.recordShaderPackDownload(ws, ss.packId).catch((ss => {
                console.error("Failed to count a shader pack's download", ss)
              })), (0, as.n)()
            } catch (us) {
              console.error("Failed to use the shader pack", us), Us("shaderPack:unexpectedError")
            } finally {
              os(!1)
            }
          }(ss)
        }
      }
    }

    function is(ss) {
      let {
        packUse: ws
      } = ss;
      const {
        t: Gs
      } = (0, ms.B)(), {
        webGpuUsable: us,
        inUse: ns,
        busy: cs,
        errorKey: Es,
        use: Ks
      } = ws, bs = (0, Ns.c)(), os = ns && !bs;
      return (0, Os.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Os.jsxs)(Us.q, {
          disabled: !0 !== us || ns || bs,
          loading: cs,
          onClick: Ks,
          children: [(0, Os.jsx)(ys.e, {
            name: os ? "check" : "download"
          }), " ", Gs(os ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), bs && (0, Os.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Gs("shaderPack:pausedOnIos")
        }), !bs && !1 === us && (0, Os.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Gs((0, fs.j)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Es && (0, Os.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Gs(Es)
        })]
      })
    }

    function sw() {
      var ss;
      const {
        t: ws
      } = (0, ms.B)(), Gs = (0, Zs.useNavigatePreserveSearch)(), {
        packId: cs
      } = (0, ns.y)(), {
        userContext: Es,
        isUserContextUpdating: Ks
      } = (0, Ms.d)(), [Ps, qs] = (0, us.useState)(null), [ks, Cs] = (0, us.useState)(null), [gs, rs] = (0, us.useState)(0), Ds = (0, us.useRef)(0);

      function ys() {
        var ss;
        null !== (ss = (0, Zs.getPreviousLocation)()) && void 0 !== ss && ss.startsWith(zs.U) ? Gs(-1) : Gs(zs.U)
      }(0, Qs.d)(ys), (0, ts.d)(), (0, us.useEffect)((() => {
        if (Ks || void 0 === cs) return;
        const ss = ++Ds.current;
        Cs(null), ls.e.getShaderPack(Es, cs).then((ws => {
          Ds.current === ss && qs(ws)
        })).catch((ws => {
          Ds.current === ss && (console.error("Failed to get the shader pack", ws), qs(null), Cs({
            error: ws
          }))
        }))
      }), [cs, Es, Ks, gs]);
      const Fs = () => {
          rs((ss => ss + 1))
        },
        Is = (null === Ps || void 0 === Ps ? void 0 : Ps.packId) === cs ? Ps : null,
        Bs = (0, ts.k)(),
        Hs = ds(null !== (ss = null === Is || void 0 === Is ? void 0 : Is.live) && void 0 !== ss ? ss : null),
        Ts = null !== Is && void 0 !== Is && Is.live ? (0, Os.jsx)(ww, {
          item: Is.live,
          favourites: Bs,
          packUse: Hs
        }) : null;
      return (0, Os.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Is && (0, Os.jsx)(xs.d, {
          meta: (0, bs.Q)(Is.name)
        }), (0, Os.jsx)(Us.d, {
          onClick: ys,
          children: ws("shaderPackListing:backToPacks")
        }), null === Is && null === ks && (0, Os.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Os.jsx)(os.d, {})
        }), null !== ks && (0, Os.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, zs.x)(ks.error, ws, "shaderPackListing:loadPackFailed"), (0, Os.jsx)(Us.h, {
            onClick: Fs,
            children: ws("general:tryAgain")
          })]
        }), null !== Is && null === ks && (0, Os.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Os.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Os.jsx)("h1", {
              className: "FullyFancyText",
              children: Is.name
            }), Ts]
          }), Is.live && (0, Os.jsx)(Vs, {
            item: Is.live
          }), Is.live && (0, Os.jsx)(Gw, {
            item: Is.live,
            ownerPreview: Is.ownerPreview,
            bloxdhubSlug: Is.bloxdhubSlug,
            actions: Ts
          }), Is.owner && (0, Os.jsx)(es, {
            details: Is,
            owner: Is.owner,
            onChanged: Fs
          })]
        })]
      })
    }

    function ww(ss) {
      let {
        item: ws,
        favourites: Gs,
        packUse: us
      } = ss;
      const ns = Gs.isFavourite(ws.packId);
      return (0, Os.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Cs.featureFlags.settings.canUseShaderPacks && (0, Os.jsx)(is, {
          packUse: us
        }), (0, Os.jsx)(Us.z, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Gs.toggle(ws.packId)
          },
          isLiked: !0 === ns,
          isLoading: null === ns
        })]
      })
    }

    function Gw(ss) {
      let {
        item: ws,
        ownerPreview: Gs,
        bloxdhubSlug: us,
        actions: ns
      } = ss;
      const {
        t: Ks
      } = (0, ms.B)(), bs = (0, ks.o)(), os = null === us ? null : (0, cs.g)(us);
      return (0, Os.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [ws.description && (0, Os.jsx)("p", {
          className: "ShaderPackDescription",
          children: ws.description
        }), (0, Os.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Gs || null !== os) && (0, Os.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Gs ? (0, Os.jsxs)(Os.Fragment, {
              children: [(0, Os.jsx)(qs.f, {
                playerSocialPreview: Gs,
                showLocation: !1,
                linkToProfile: !0
              }), null !== os && (0, Os.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: os,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Os.jsx)("img", {
                  src: gs,
                  alt: cs.e
                })
              })]
            }) : (0, Os.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: os,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [cs.e, (0, Os.jsx)("img", {
                src: gs,
                alt: ""
              })]
            })
          }), zs.A.filter((ss => ws.features.includes(ss))).map((ss => (0, Os.jsx)(Zs.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, zs.L)(ss),
            children: Ks(zs.O[ss])
          }, ss)))]
        }), ns, (0, Os.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Os.jsxs)("div", {
            children: [(0, Os.jsx)("dt", {
              children: Ks("shaderPackListing:downloads")
            }), (0, Os.jsx)("dd", {
              children: (0, Es.I)(ws.downloads)
            })]
          }), (0, Os.jsx)(uw, {
            label: Ks("shaderPackListing:updated"),
            time: ws.listedUpdatedAt,
            now: bs
          }), (0, Os.jsx)(uw, {
            label: Ks("shaderPackListing:created"),
            time: ws.publishedAt,
            now: bs
          }), null !== ws.gpuCost && (0, Os.jsxs)("div", {
            children: [(0, Os.jsx)("dt", {
              children: Ks("shaderPackListing:lag")
            }), (0, Os.jsx)("dd", {
              children: Ks("shaderPackListing:lagPercent", {
                percent: String((0, zs.T)(ws.gpuCost))
              })
            })]
          }), (0, Os.jsxs)("div", {
            children: [(0, Os.jsx)("dt", {
              children: Ks("shaderPackListing:size")
            }), (0, Os.jsx)("dd", {
              children: Ks("shaderPackListing:sizeValue", {
                kilobytes: String((0, zs.R)(ws.sourceBytes))
              })
            })]
          }), (0, Os.jsxs)("div", {
            children: [(0, Os.jsx)("dt", {
              children: Ks("shaderPackListing:files")
            }), (0, Os.jsx)("dd", {
              children: ws.fileCount
            })]
          })]
        })]
      })
    }

    function uw(ss) {
      let {
        label: ws,
        time: Gs,
        now: us
      } = ss;
      const {
        t: ns,
        selectedLanguage: cs
      } = (0, ms.B)(), Es = new Date(Gs);
      let bs = Es.toLocaleDateString();
      if (us - Gs <= 30 * Ks.g) {
        const ss = (0, ms.s)(cs.code, "shaderPackListing:timeAgo");
        bs = ns("shaderPackListing:timeAgo", {
          time: (0, Ks.jb)(ss, Gs, us)
        })
      }
      return (0, Os.jsx)(Ps.e, {
        tooltipInner: Es.toLocaleString(),
        children: (0, Os.jsxs)("div", {
          children: [(0, Os.jsx)("dt", {
            children: ws
          }), (0, Os.jsx)("dd", {
            children: bs
          })]
        })
      })
    }
  },
  8824: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        item: ws,
        className: Gs
      } = ss;
      const {
        t: us
      } = (0, cs.B)();
      return null === ws.renderId || ws.previewsOutdated ? (0, Es.jsx)("div", {
        className: ns()("ShaderPackPreviewsNotice", Gs),
        children: (0, Es.jsx)("span", {
          children: us(null === ws.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8842: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(8819),
      Es = Gs(1389),
      Ks = Gs(8810),
      bs = Gs(1481);

    function os(ss) {
      let {
        selected: ws,
        onSelect: Gs,
        imageUrl: us
      } = ss;
      const {
        t: os
      } = (0, Es.B)();
      return (0, bs.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: cs.E.map((ss => {
          const cs = us(ss);
          return (0, bs.jsxs)("button", {
            type: "button",
            "aria-pressed": ss === ws,
            className: ns()("ShaderPackViewOption", {
              Selected: ss === ws
            }),
            onClick: () => {
              Gs(ss)
            },
            children: [null !== cs && (0, bs.jsx)("img", {
              src: cs,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, bs.jsx)("span", {
              className: "SmallTextBold",
              children: os(Ks.gb[ss])
            })]
          }, ss)
        }))
      })
    }
  },
  7299: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => Es
    });
    var us = Gs(67);
    const ns = new WeakMap,
      cs = ss => {
        var ws;
        const Gs = ss.closest("[data-pad-slider]");
        return Gs && null !== (ws = ns.get(Gs)) && void 0 !== ws ? ws : null
      },
      Es = (ss, ws) => {
        const Gs = (0, us.useRef)(ws);
        Gs.current = ws, (0, us.useEffect)((() => {
          if (ss.current) return ((ss, ws) => (ns.set(ss, ws), () => {
            ns.get(ss) === ws && ns.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              Gs.current.adjust(ss)
            },
            setFraction: ss => {
              Gs.current.setFraction(ss)
            },
            endDrag: () => {
              Gs.current.endDrag()
            }
          })
        }), [ss])
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);