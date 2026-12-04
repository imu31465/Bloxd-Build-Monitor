export const id = 136;
export const ids = [136];
export const modules = {
  6707: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Bs,
      c: () => Zs,
      e: () => Os,
      h: () => Gs
    });
    var Ps = qs(60),
      as = qs(6716),
      Ys = qs(5654),
      bs = qs(1679),
      gs = qs(4808),
      vs = qs(1345),
      Fs = qs.n(vs),
      zs = qs(1666),
      Xs = qs(2114),
      ds = qs(6742),
      os = qs(1552);

    function Bs(ss) {
      let {
        label: Ms,
        onClick: qs,
        checked: Ps,
        circleInfoText: as,
        className: gs,
        disabled: vs,
        note: zs
      } = ss;
      return (0, os.jsxs)("div", {
        "aria-disabled": vs || void 0,
        "data-pad-focusable": !0,
        className: Fs()("SettingBox CheckboxContainer", {
          [gs]: gs,
          SettingBoxDisabled: vs
        }),
        onClick: () => {
          vs || qs(!Ps)
        },
        children: [(0, os.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, os.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, os.jsx)(Ys.e, {
              className: "SettingsCheckbox",
              checked: Ps,
              disabled: vs,
              onChange: () => {}
            })
          }), (0, os.jsxs)("div", {
            className: "CheckboxText",
            children: [Ms, as && (0, os.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, os.jsx)(bs.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: as
              })
            })]
          })]
        }), zs && (0, os.jsx)("div", {
          className: "SettingNote",
          children: zs
        })]
      })
    }

    function Os(ss) {
      let {
        name: Ms,
        onChange: qs,
        min: as,
        max: Ys,
        step: gs,
        initValue: vs,
        circleInfoText: zs,
        format: Xs,
        className: ds,
        padStep: Bs,
        disabled: Os = !1,
        selectableMax: is,
        cappedNote: Ds,
        note: Gs,
        onChangeComplete: Zs,
        labelAction: Us
      } = ss;
      const [Qs, Ws] = (0, Ps.useState)(vs), Es = (0, Ps.useRef)(vs);
      (0, Ps.useEffect)((() => {
        Es.current = vs, Ws(vs)
      }), [vs]);
      const cs = void 0 !== is && is < Ys,
        Ss = cs ? {
          "--slider-selectable": (is - as) / (Ys - as)
        } : void 0,
        ps = cs && Ds ? Ds : Gs,
        Hs = (0, os.jsxs)("div", {
          className: "SliderText",
          children: [`${Ms}: ${Xs?Xs(Qs):Qs}`, zs && (0, os.jsx)(bs.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: zs
          })]
        });
      return (0, os.jsxs)("div", {
        className: Fs()("SettingBox SettingsSliderDiv", {
          [ds]: ds,
          SettingBoxDisabled: Os,
          SliderCapped: cs
        }),
        style: Ss,
        children: [void 0 === Us && Hs, void 0 !== Us && (0, os.jsxs)("div", {
          className: "SliderHeader",
          children: [Hs, Us]
        }), (0, os.jsx)("div", {
          className: "SliderDiv",
          children: (0, os.jsx)(ts, {
            value: Qs,
            min: as,
            max: Ys,
            step: gs,
            onChange: ss => {
              if (cs && ss >= is && Qs === is) return;
              const Ms = cs ? Math.min(ss, is) : ss;
              Es.current = Ms, Ws(Ms), qs(Ms)
            },
            onChangeComplete: Zs && (() => {
              Zs(Es.current)
            }),
            format: Xs,
            padStep: Bs,
            disabled: Os
          })
        }), ps && (0, os.jsx)("div", {
          className: "SettingNote",
          children: ps
        })]
      })
    }
    const is = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ds(ss) {
      var Ms;
      return (null !== (Ms = String(ss).split(".")[1]) && void 0 !== Ms ? Ms : "").length
    }

    function ts(ss) {
      let {
        value: Ms,
        min: qs,
        max: Ys,
        step: bs,
        onChange: gs,
        orientation: vs,
        reverse: Fs,
        setIsChanging: zs,
        tooltip: Xs,
        labels: Bs,
        handleLabel: Os,
        format: ts,
        onChangeStart: Gs,
        onChangeComplete: Zs,
        padStep: Us,
        disabled: Qs = !1
      } = ss;
      const Ws = (0, Ps.useRef)(null),
        Es = (0, Ps.useRef)(null);
      (0, Ps.useLayoutEffect)((() => {
        var ss, Ms, qs;
        const Ps = null !== (ss = null === (Ms = Ws.current) || void 0 === Ms ? void 0 : Ms.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === Ps || void 0 === Ps || Ps.setAttribute("data-pad-slider", ""), null === Ps || void 0 === Ps || Ps.setAttribute("data-pad-focusable", ""), null === Ps || void 0 === Ps || null === (qs = Ps.querySelector(".rangeslider__handle")) || void 0 === qs || qs.setAttribute("data-pad-slider-handle", ""), Es.current = Ps
      }), []), (0, Ps.useLayoutEffect)((() => {
        var ss, Ms;
        Qs ? null === (ss = Es.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (Ms = Es.current) || void 0 === Ms || Ms.removeAttribute("aria-disabled")
      }), [Qs]);
      const cs = Math.max(Ds(bs), Ds(qs)),
        Ss = ss => {
          if (ss >= Ys) return Ys;
          if (ss <= qs) return qs;
          const Ms = Number((Math.round((ss - qs) / bs) * bs + qs).toFixed(cs));
          return Math.min(Ys, Math.max(qs, Ms))
        },
        ps = (0, Ps.useRef)(Zs);
      ps.current = Zs, (0, Ps.useEffect)((() => {
        const ss = Ws.current;
        if (!ss) return;
        const Ms = ss => {
          var Ms;
          is.has(ss.key) && (null === (Ms = ps.current) || void 0 === Ms || Ms.call(ps))
        };
        return ss.addEventListener("keyup", Ms), () => {
          ss.removeEventListener("keyup", Ms)
        }
      }), []);
      const Hs = (0, Ps.useRef)(null),
        Ks = (0, Ps.useRef)((() => {}));
      Ks.current = () => {
        null === zs || void 0 === zs || zs(!1), null === Zs || void 0 === Zs || Zs()
      }, (0, Ps.useLayoutEffect)((() => {
        const ss = Hs.current,
          Ms = Ws.current;
        let qs = !1;
        const Ps = () => {
            ss.state.active && ss.handleEnd()
          },
          as = ss => {
            qs = Array.from(ss.touches).some((ss => ss.target instanceof Node && Ms.contains(ss.target))), "touchcancel" !== ss.type || qs || Ps()
          },
          Ys = () => {
            qs || document.hasFocus() || Ps()
          },
          bs = ss => {
            qs || ss.buttons !== 1 << [0, 2, 1][ss.button] || Ps()
          };
        return Ms.addEventListener("touchstart", as, !0), Ms.addEventListener("touchend", as, !0), Ms.addEventListener("touchcancel", as, !0), window.addEventListener("blur", Ys), document.addEventListener("mousedown", bs, !0), () => {
          Ms.removeEventListener("touchstart", as, !0), Ms.removeEventListener("touchend", as, !0), Ms.removeEventListener("touchcancel", as, !0), window.removeEventListener("blur", Ys), document.removeEventListener("mousedown", bs, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && Ks.current()
        }
      }), []);
      const ns = (0, Ps.useRef)(!1);
      return (0, ds.e)(Es, {
        adjust: ss => {
          if (Qs) return;
          const Ps = null !== Us && void 0 !== Us ? Us : Math.max(bs, Math.round((Ys - qs) / 20 / bs) * bs),
            as = Ss(Ms + ss * Ps * (Fs ? -1 : 1));
          as !== Ms && (null === Gs || void 0 === Gs || Gs(), gs(as), null === Zs || void 0 === Zs || Zs())
        },
        setFraction: ss => {
          if (Qs) return;
          const Ps = Ss(qs + (Fs ? 1 - ss : ss) * (Ys - qs));
          Ps !== Ms && (ns.current || (ns.current = !0, null === Gs || void 0 === Gs || Gs()), gs(Ps))
        },
        endDrag: () => {
          ns.current && (ns.current = !1, null === Zs || void 0 === Zs || Zs())
        }
      }), (0, os.jsx)("div", {
        ref: Ws,
        style: {
          display: "contents"
        },
        children: (0, os.jsx)(as.d, {
          ref: Hs,
          value: Ms,
          min: qs,
          max: Ys,
          step: bs,
          onChange: (ss, Ms) => {
            if ("keydown" !== Ms.type) {
              if ("mousemove" === Ms.type && 0 === Ms.buttons) return void Hs.current.handleEnd();
              if (Hs.current.state.limit <= 0) return
            }
            gs(Ss(ss))
          },
          orientation: vs,
          reverse: Fs,
          tooltip: Xs,
          labels: Bs,
          handleLabel: Os,
          format: ts,
          onChangeStart: () => {
            null === Gs || void 0 === Gs || Gs(), null === zs || void 0 === zs || zs(!0)
          },
          onChangeComplete: () => {
            Ks.current()
          }
        })
      })
    }
    async function Gs() {
      const ss = zs.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, Xs.reloadBloxd)()
    }

    function Zs(ss) {
      let {
        label: Ms,
        options: qs,
        value: Ps,
        onChange: as,
        circleInfoText: Ys
      } = ss;
      return (0, os.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, os.jsxs)("div", {
          className: "SliderText",
          children: [Ms, Ys && (0, os.jsx)(bs.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ys
          })]
        }), (0, os.jsx)(gs.c, {
          ariaLabel: Ms,
          options: qs,
          value: Ps,
          onChange: as
        })]
      })
    }
  },
  8370: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => sM
    });
    var Ps = qs(60),
      as = qs(1867),
      Ys = qs(8277),
      bs = qs(422),
      gs = qs(450),
      vs = qs(1888),
      Fs = qs(1796),
      zs = qs(1855),
      Xs = qs(1785),
      ds = qs(1679),
      os = qs(1965),
      Bs = qs(4109),
      Os = qs(4219),
      is = qs(5894),
      Ds = qs(1368),
      ts = qs(1831),
      Gs = qs(90),
      Zs = qs(1467);
    const Us = qs.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Qs = qs(1345),
      Ws = qs.n(Qs),
      Es = qs(1713),
      cs = qs(1666),
      Ss = qs(8269),
      ps = qs(1552);
    const Hs = (0, Ps.lazy)((() => Promise.all([qs.e(130), qs.e(99), qs.e(158), qs.e(156), qs.e(137)]).then((() => qs(8308))).then((ss => ({
      default: ss.ShaderPackPublishForm
    })))));

    function Ks(ss) {
      let {
        details: Ms,
        owner: qs,
        onChanged: as
      } = ss;
      const {
        t: bs
      } = (0, Zs.H)(), gs = (0, zs.useNavigatePreserveSearch)(), {
        userContext: vs
      } = (0, Ds.b)(), [ds, os] = (0, Ps.useState)(!1), [Bs, Os] = (0, Ps.useState)(null), [is, Gs] = (0, Ps.useState)(!1), {
        packId: Us,
        name: Qs,
        description: Ks,
        live: ns
      } = Ms;
      async function Is(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as;
        os(!0), Os(null);
        try {
          await ss(), Ms()
        } catch (qs) {
          console.error("Failed to change a shader pack", qs), Os((0, Ss.y)(qs, bs, "shaderPackListing:ownerActionFailed"))
        } finally {
          os(!1)
        }
      }
      const ks = (0, Ss.r)(vs);
      return (0, ps.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, ps.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: bs("general:manage")
        }), (0, Ss.V)(qs, !(null === ns || void 0 === ns || !ns.renderId), Date.now(), bs).map((ss => (0, ps.jsxs)("div", {
          className: Ws()("ShaderPackOwnerNotice", {
            Warning: "warning" === ss.tone
          }),
          children: [(0, ps.jsx)(Es.c, {
            name: "warning" === ss.tone ? "triangle-exclamation" : "circle-info"
          }), (0, ps.jsxs)("div", {
            children: [ss.text, ss.detail && (0, ps.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ss.detail
            })]
          })]
        }, ss.text))), Ms.ban && (0, ps.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, ps.jsx)(Es.c, {
            name: "ban"
          }), (0, ps.jsxs)("div", {
            children: ["Banned by ", Ms.ban.byName, " on ", new Date(Ms.ban.at).toLocaleString()]
          })]
        }), Bs && (0, ps.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Bs
        }), (0, ps.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, ps.jsxs)(Xs.P, {
            disabled: ds,
            onClick: () => {
              !async function() {
                const ss = await cs.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Qs,
                  maxLength: Ys.B,
                  submitText: "general:save",
                  validate: ss => ss.trim().length < Ys.F ? bs("shaderPackListing:nameTooShort", {
                    min: String(Ys.F)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== Qs && await Is((() => ts.e.updateShaderPack(vs, {
                  packId: Us,
                  name: ss.value.trim()
                })))
              }()
            },
            children: [(0, ps.jsx)(Es.c, {
              name: "pen"
            }), " ", bs("shaderPackListing:rename")]
          }), (0, ps.jsxs)(Xs.P, {
            disabled: ds,
            onClick: () => {
              !async function() {
                const ss = await cs.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Ks,
                  maxLength: Ys.r,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== Ks && await Is((() => ts.e.updateShaderPack(vs, {
                  packId: Us,
                  description: ss.value.trim()
                })))
              }()
            },
            children: [(0, ps.jsx)(Es.c, {
              name: "file-lines"
            }), " ", bs("shaderPackListing:editDescription")]
          }), (0, ps.jsxs)(Xs.P, {
            disabled: ds || qs.isBanned && !qs.listed,
            onClick: () => {
              Is((() => ts.e.updateShaderPack(vs, {
                packId: Us,
                listed: !qs.listed
              })))
            },
            children: [(0, ps.jsx)(Es.c, {
              name: qs.listed ? "eye-slash" : "eye"
            }), " ", bs(qs.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !qs.isBanned && (0, ps.jsxs)(Xs.c, {
            disabled: ds,
            onClick: () => {
              Gs(!is)
            },
            children: [(0, ps.jsx)(Es.c, {
              name: "upload"
            }), " ", bs("shaderPackListing:uploadVersion")]
          }), (0, ps.jsxs)(Xs.L, {
            disabled: ds || qs.isBanned,
            onClick: () => {
              !async function() {
                !0 === await cs.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Is((() => ts.e.deleteShaderPack(vs, Us)), (() => {
                  gs(`${Ss.U}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, ps.jsx)(Es.c, {
              name: "trash-can"
            }), " ", bs("general:delete")]
          }), ks && (0, ps.jsxs)(Xs.L, {
            disabled: ds,
            onClick: () => {
              Is((() => ts.e.setShaderPackBanned(vs, Us, !qs.isBanned)))
            },
            children: [(0, ps.jsx)(Es.c, {
              name: qs.isBanned ? "circle-check" : "ban"
            }), " ", qs.isBanned ? "Unban" : "Ban"]
          })]
        }), is && (0, ps.jsx)(Ps.Suspense, {
          fallback: (0, ps.jsx)(Fs.c, {}),
          children: (0, ps.jsx)(Hs, {
            existing: {
              packId: Us,
              name: Qs,
              description: Ks
            },
            onPublished: () => {
              Gs(!1), as()
            }
          })
        })]
      })
    }
    var ns = qs(74),
      Is = qs(2326),
      ks = qs(1534),
      xs = qs(6742),
      Ls = qs(1480),
      Ts = qs(8287),
      ls = qs(8283),
      As = qs(8291);

    function fs(ss) {
      let {
        item: Ms
      } = ss;
      const {
        t: qs
      } = (0, Zs.H)(), [as] = (0, Ts.g)(), [bs, gs] = (0, Ps.useState)(as), [vs, Fs] = (0, Ps.useState)(!1), [zs, Xs] = (0, Ps.useState)(!1), {
        s3Url: ds
      } = Ls.clientSideServerUrls, {
        width: os,
        height: Bs
      } = Ys.s.large, Os = (0, Ys.t)(ds, Ms, bs, "large"), {
        renderVersion: is
      } = Ms;
      return (0, ps.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, ps.jsx)(As.c, {
          selected: bs,
          onSelect: ss => {
            gs(ss), Fs(!1)
          },
          imageUrl: ss => (0, Ys.t)(ds, Ms, ss, "thumb")
        }), (0, ps.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!vs && (0, ps.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === is ? void 0 : qs("shaderPackListing:fullSize"),
            disabled: null === is,
            onClick: () => {
              Xs(!0)
            },
            children: [(0, ps.jsx)("img", {
              src: Os,
              width: os,
              height: Bs,
              alt: qs(Ss.bb[bs]),
              draggable: !1
            }), (0, ps.jsx)(ls.b, {
              item: Ms
            })]
          }), !vs && null !== is && (0, ps.jsxs)(es, {
            side: "Right",
            onClick: () => {
              Fs(!0)
            },
            children: [(0, ps.jsx)(Es.c, {
              name: "arrows-left-right"
            }), " ", qs("shaderPackListing:compare")]
          }), vs && null !== is && (0, ps.jsx)(Cs, {
            item: Ms,
            packUrl: Os,
            baselineUrl: (0, Ys.q)(ds, is, bs, "large")
          }), vs && (0, ps.jsx)(es, {
            side: "Left",
            onClick: () => {
              Fs(!1)
            },
            children: qs("shaderPackListing:withPack")
          }), vs && (0, ps.jsx)(es, {
            side: "Right",
            onClick: () => {
              Fs(!1)
            },
            children: qs("shaderPackListing:withoutPack")
          })]
        }), zs && (0, ps.jsx)(Rs, {
          fullUrl: (0, Ys.t)(ds, Ms, bs, "full"),
          largeUrl: Os,
          alt: qs(Ss.bb[bs]),
          onClose: () => {
            Xs(!1)
          }
        })]
      })
    }

    function Rs(ss) {
      let {
        fullUrl: Ms,
        largeUrl: qs,
        alt: as,
        onClose: Ys
      } = ss;
      const bs = (0, Ps.useRef)(null);
      return (0, ks.r)("popup", bs, Ys), (0, Ps.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Ys())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [Ys]), (0, ns.createPortal)((0, ps.jsxs)("div", {
        ref: bs,
        className: "ShaderPackFullSize",
        onClick: Ys,
        children: [(0, ps.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Ms,
          alt: as,
          draggable: !1,
          style: {
            backgroundImage: `url(${qs})`
          }
        }), (0, ps.jsx)(Xs.f, {
          className: "ShaderPackFullSizeClose",
          onClick: Ys
        })]
      }), document.body)
    }
    const ys = 5;

    function Cs(ss) {
      let {
        item: Ms,
        packUrl: qs,
        baselineUrl: as
      } = ss;
      const {
        t: bs
      } = (0, Zs.H)(), [gs, vs] = (0, Ps.useState)(50), Fs = (0, Ps.useRef)(!1), zs = (0, Ps.useRef)(null), {
        width: Xs,
        height: ds
      } = Ys.s.large;

      function os(ss) {
        vs((Ms => (0, Is.e)(Ms + ss, 0, 100)))
      }

      function Bs(ss) {
        const Ms = ss.currentTarget.getBoundingClientRect();
        vs((0, Is.e)((ss.clientX - Ms.left) / Ms.width * 100, 0, 100))
      }
      return (0, xs.e)(zs, {
        adjust: ss => {
          os(ss * ys)
        },
        setFraction: ss => {
          vs(100 * ss)
        },
        endDrag: () => {}
      }), (0, ps.jsxs)("div", {
        ref: zs,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": bs("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(gs),
        style: {
          "--split": `${gs}%`
        },
        onKeyDown: function(ss) {
          const Ms = "ArrowLeft" === ss.key ? -ys : "ArrowRight" === ss.key ? ys : 0;
          0 !== Ms && (ss.preventDefault(), os(Ms))
        },
        onPointerDown: ss => {
          Fs.current = !0, ss.currentTarget.setPointerCapture(ss.pointerId), Bs(ss)
        },
        onPointerMove: ss => {
          Fs.current && Bs(ss)
        },
        onPointerUp: () => {
          Fs.current = !1
        },
        onPointerCancel: () => {
          Fs.current = !1
        },
        children: [(0, ps.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: as,
          width: Xs,
          height: ds,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${qs})`
          }
        }), (0, ps.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, ps.jsx)("img", {
          className: "ShaderPackComparePack",
          src: qs,
          width: Xs,
          height: ds,
          alt: "",
          draggable: !1
        }), (0, ps.jsx)(ls.b, {
          item: Ms,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function es(ss) {
      let {
        side: Ms,
        onClick: qs,
        children: Ps
      } = ss;
      return (0, ps.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Ms}`,
        onClick: qs,
        children: (0, ps.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Ps
        })
      })
    }
    var hs = qs(6707),
      Ns = qs(1011),
      us = qs(1144),
      Vs = qs(4481);
    const ws = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function rs(ss) {
      const {
        userContext: Ms
      } = (0, Ds.b)(), [as, Ys] = (0, Ps.useState)(null), [bs, gs] = (0, Ps.useState)(!1), [vs, Fs] = (0, Ps.useState)(!1), [zs, Xs] = (0, Ps.useState)(null), ds = null === ss || void 0 === ss ? void 0 : ss.packId, os = null === ss || void 0 === ss ? void 0 : ss.sourceHash;
      return (0, Ps.useEffect)((() => {
        if (gs(!1), Xs(null), void 0 === ds) return;
        let ss = !1;
        return Promise.all([(0, Gs.hasUsableWebGpuAdapter)(), (0, Vs.c)()]).then((Ms => {
          let [qs, Ps] = Ms;
          var as;
          ss || (Ys(qs), gs((null === Ps || void 0 === Ps || null === (as = Ps.listing) || void 0 === as ? void 0 : as.packId) === ds && Ps.listing.sourceHash === os))
        })).catch((Ms => {
          console.error("Failed to check whether this shader pack can be used", Ms), ss || Ys(!1)
        })), () => {
          ss = !0
        }
      }), [ds, os]), {
        webGpuUsable: as,
        inUse: bs,
        busy: vs,
        errorKey: zs,
        use: () => {
          null !== ss && async function(ss) {
            Fs(!0), Xs(null);
            try {
              const {
                installListedShaderPack: Ps
              } = await Promise.all([qs.e(99), qs.e(158), qs.e(156), qs.e(328)]).then((() => qs(44034))), as = await Ps({
                packId: ss.packId,
                sourceHash: ss.sourceHash,
                name: ss.name,
                ownerName: ss.ownerName,
                description: ss.description
              });
              if ("failed" === as.kind) return void Xs(ws[as.reason]);
              gs(!0), ts.e.recordShaderPackDownload(Ms, ss.packId).catch((ss => {
                console.error("Failed to count a shader pack's download", ss)
              })), (0, hs.h)()
            } catch (Ps) {
              console.error("Failed to use the shader pack", Ps), Xs("shaderPack:unexpectedError")
            } finally {
              Fs(!1)
            }
          }(ss)
        }
      }
    }

    function ms(ss) {
      let {
        packUse: Ms
      } = ss;
      const {
        t: qs
      } = (0, Zs.H)(), {
        webGpuUsable: Ps,
        inUse: as,
        busy: Ys,
        errorKey: bs,
        use: gs
      } = Ms, vs = (0, us.c)(), Fs = as && !vs;
      return (0, ps.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, ps.jsxs)(Xs.j, {
          disabled: !0 !== Ps || as || vs,
          loading: Ys,
          onClick: gs,
          children: [(0, ps.jsx)(Es.c, {
            name: Fs ? "check" : "download"
          }), " ", qs(Fs ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), vs && (0, ps.jsx)("div", {
          className: "ShaderPackUseNote",
          children: qs("shaderPack:pausedOnIos")
        }), !vs && !1 === Ps && (0, ps.jsx)("div", {
          className: "ShaderPackUseNote",
          children: qs((0, Ns.h)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), bs && (0, ps.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: qs(bs)
        })]
      })
    }

    function sM() {
      var ss;
      const {
        t: Ms
      } = (0, Zs.H)(), qs = (0, zs.useNavigatePreserveSearch)(), {
        packId: Ys
      } = (0, as.G)(), {
        userContext: bs,
        isUserContextUpdating: gs
      } = (0, Ds.b)(), [ds, Bs] = (0, Ps.useState)(null), [Os, Gs] = (0, Ps.useState)(null), [Us, Qs] = (0, Ps.useState)(0), Ws = (0, Ps.useRef)(0);

      function Es() {
        var ss;
        null !== (ss = (0, zs.getPreviousLocation)()) && void 0 !== ss && ss.startsWith(Ss.U) ? qs(-1) : qs(Ss.U)
      }(0, is.b)(Es), (0, Ts.d)(), (0, Ps.useEffect)((() => {
        if (gs || void 0 === Ys) return;
        const ss = ++Ws.current;
        Gs(null), ts.e.getShaderPack(bs, Ys).then((Ms => {
          Ws.current === ss && Bs(Ms)
        })).catch((Ms => {
          Ws.current === ss && (console.error("Failed to get the shader pack", Ms), Bs(null), Gs({
            error: Ms
          }))
        }))
      }), [Ys, bs, gs, Us]);
      const cs = () => {
          Qs((ss => ss + 1))
        },
        Hs = (null === ds || void 0 === ds ? void 0 : ds.packId) === Ys ? ds : null,
        ns = (0, Ts.h)(),
        Is = rs(null !== (ss = null === Hs || void 0 === Hs ? void 0 : Hs.live) && void 0 !== ss ? ss : null),
        ks = null !== Hs && void 0 !== Hs && Hs.live ? (0, ps.jsx)(MM, {
          item: Hs.live,
          favourites: ns,
          packUse: Is
        }) : null;
      return (0, ps.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Hs && (0, ps.jsx)(os.b, {
          meta: (0, vs.R)(Hs.name)
        }), (0, ps.jsx)(Xs.b, {
          onClick: Es,
          children: Ms("shaderPackListing:backToPacks")
        }), null === Hs && null === Os && (0, ps.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, ps.jsx)(Fs.c, {})
        }), null !== Os && (0, ps.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Ss.y)(Os.error, Ms, "shaderPackListing:loadPackFailed"), (0, ps.jsx)(Xs.c, {
            onClick: cs,
            children: Ms("general:tryAgain")
          })]
        }), null !== Hs && null === Os && (0, ps.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, ps.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, ps.jsx)("h1", {
              className: "FullyFancyText",
              children: Hs.name
            }), ks]
          }), Hs.live && (0, ps.jsx)(fs, {
            item: Hs.live
          }), Hs.live && (0, ps.jsx)(qM, {
            item: Hs.live,
            ownerPreview: Hs.ownerPreview,
            bloxdhubSlug: Hs.bloxdhubSlug,
            actions: ks
          }), Hs.owner && (0, ps.jsx)(Ks, {
            details: Hs,
            owner: Hs.owner,
            onChanged: cs
          })]
        })]
      })
    }

    function MM(ss) {
      let {
        item: Ms,
        favourites: qs,
        packUse: Ps
      } = ss;
      const as = qs.isFavourite(Ms.packId);
      return (0, ps.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Gs.featureFlags.settings.canUseShaderPacks && (0, ps.jsx)(ms, {
          packUse: Ps
        }), (0, ps.jsx)(Xs.w, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            qs.toggle(Ms.packId)
          },
          isLiked: !0 === as,
          isLoading: null === as
        })]
      })
    }

    function qM(ss) {
      let {
        item: Ms,
        ownerPreview: qs,
        bloxdhubSlug: Ps,
        actions: as
      } = ss;
      const {
        t: gs
      } = (0, Zs.H)(), vs = (0, Os.t)(), Fs = null === Ps ? null : (0, Ys.g)(Ps);
      return (0, ps.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Ms.description && (0, ps.jsx)("p", {
          className: "ShaderPackDescription",
          children: Ms.description
        }), (0, ps.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== qs || null !== Fs) && (0, ps.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== qs ? (0, ps.jsxs)(ps.Fragment, {
              children: [(0, ps.jsx)(Bs.g, {
                playerSocialPreview: qs,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Fs && (0, ps.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Fs,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, ps.jsx)("img", {
                  src: Us,
                  alt: Ys.d
                })
              })]
            }) : (0, ps.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Fs,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Ys.d, (0, ps.jsx)("img", {
                src: Us,
                alt: ""
              })]
            })
          }), Ss.B.filter((ss => Ms.features.includes(ss))).map((ss => (0, ps.jsx)(zs.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Ss.L)(ss),
            children: gs(Ss.P[ss])
          }, ss)))]
        }), as, (0, ps.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, ps.jsxs)("div", {
            children: [(0, ps.jsx)("dt", {
              children: gs("shaderPackListing:downloads")
            }), (0, ps.jsx)("dd", {
              children: (0, bs.T)(Ms.downloads)
            })]
          }), (0, ps.jsx)(PM, {
            label: gs("shaderPackListing:updated"),
            time: Ms.listedUpdatedAt,
            now: vs
          }), (0, ps.jsx)(PM, {
            label: gs("shaderPackListing:created"),
            time: Ms.publishedAt,
            now: vs
          }), null !== Ms.gpuCost && (0, ps.jsxs)("div", {
            children: [(0, ps.jsx)("dt", {
              children: gs("shaderPackListing:lag")
            }), (0, ps.jsx)("dd", {
              children: gs("shaderPackListing:lagPercent", {
                percent: String((0, Ss.S)(Ms.gpuCost))
              })
            })]
          }), (0, ps.jsxs)("div", {
            children: [(0, ps.jsx)("dt", {
              children: gs("shaderPackListing:size")
            }), (0, ps.jsx)("dd", {
              children: gs("shaderPackListing:sizeValue", {
                kilobytes: String((0, Ss.Q)(Ms.sourceBytes))
              })
            })]
          }), (0, ps.jsxs)("div", {
            children: [(0, ps.jsx)("dt", {
              children: gs("shaderPackListing:files")
            }), (0, ps.jsx)("dd", {
              children: Ms.fileCount
            })]
          })]
        })]
      })
    }

    function PM(ss) {
      let {
        label: Ms,
        time: qs,
        now: Ps
      } = ss;
      const {
        t: as,
        selectedLanguage: Ys
      } = (0, Zs.H)(), bs = new Date(qs);
      let vs = bs.toLocaleDateString();
      if (Ps - qs <= 30 * gs.i) {
        const ss = (0, Zs.p)(Ys.code, "shaderPackListing:timeAgo");
        vs = as("shaderPackListing:timeAgo", {
          time: (0, gs.jb)(ss, qs, Ps)
        })
      }
      return (0, ps.jsx)(ds.f, {
        tooltipInner: bs.toLocaleString(),
        children: (0, ps.jsxs)("div", {
          children: [(0, ps.jsx)("dt", {
            children: Ms
          }), (0, ps.jsx)("dd", {
            children: vs
          })]
        })
      })
    }
  },
  8283: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(1552);

    function gs(ss) {
      let {
        item: Ms,
        className: qs
      } = ss;
      const {
        t: Ps
      } = (0, Ys.H)();
      return null === Ms.renderId || Ms.previewsOutdated ? (0, bs.jsx)("div", {
        className: as()("ShaderPackPreviewsNotice", qs),
        children: (0, bs.jsx)("span", {
          children: Ps(null === Ms.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8291: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(8277),
      bs = qs(1467),
      gs = qs(8269),
      vs = qs(1552);

    function Fs(ss) {
      let {
        selected: Ms,
        onSelect: qs,
        imageUrl: Ps
      } = ss;
      const {
        t: Fs
      } = (0, bs.H)();
      return (0, vs.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Ys.G.map((ss => {
          const Ys = Ps(ss);
          return (0, vs.jsxs)("button", {
            type: "button",
            "aria-pressed": ss === Ms,
            className: as()("ShaderPackViewOption", {
              Selected: ss === Ms
            }),
            onClick: () => {
              qs(ss)
            },
            children: [null !== Ys && (0, vs.jsx)("img", {
              src: Ys,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, vs.jsx)("span", {
              className: "SmallTextBold",
              children: Fs(gs.bb[ss])
            })]
          }, ss)
        }))
      })
    }
  },
  6742: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      e: () => bs
    });
    var Ps = qs(60);
    const as = new WeakMap,
      Ys = ss => {
        var Ms;
        const qs = ss.closest("[data-pad-slider]");
        return qs && null !== (Ms = as.get(qs)) && void 0 !== Ms ? Ms : null
      },
      bs = (ss, Ms) => {
        const qs = (0, Ps.useRef)(Ms);
        qs.current = Ms, (0, Ps.useEffect)((() => {
          if (ss.current) return ((ss, Ms) => (as.set(ss, Ms), () => {
            as.get(ss) === Ms && as.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              qs.current.adjust(ss)
            },
            setFraction: ss => {
              qs.current.setFraction(ss)
            },
            endDrag: () => {
              qs.current.endDrag()
            }
          })
        }), [ss])
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);