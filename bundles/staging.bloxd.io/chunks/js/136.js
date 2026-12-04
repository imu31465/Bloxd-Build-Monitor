export const id = 136;
export const ids = [136];
export const modules = {
  6799: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ls,
      i: () => us,
      l: () => Vs,
      o: () => ps
    });
    var fs = xs(66),
      Bs = xs(6802),
      Gs = xs(5695),
      Ys = xs(1646),
      Xs = xs(4846),
      rs = xs(1311),
      Es = xs.n(rs),
      qs = xs(1636),
      Ns = xs(2102),
      Ks = xs(6824),
      ws = xs(1518);

    function Ls(ss) {
      let {
        label: ds,
        onClick: xs,
        checked: fs,
        circleInfoText: Bs,
        className: Xs,
        disabled: rs,
        note: qs
      } = ss;
      return (0, ws.jsxs)("div", {
        "aria-disabled": rs || void 0,
        "data-pad-focusable": !0,
        className: Es()("SettingBox CheckboxContainer", {
          [Xs]: Xs,
          SettingBoxDisabled: rs
        }),
        onClick: () => {
          rs || xs(!fs)
        },
        children: [(0, ws.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, ws.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, ws.jsx)(Gs.e, {
              className: "SettingsCheckbox",
              checked: fs,
              disabled: rs,
              onChange: () => {}
            })
          }), (0, ws.jsxs)("div", {
            className: "CheckboxText",
            children: [ds, Bs && (0, ws.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, ws.jsx)(Ys.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Bs
              })
            })]
          })]
        }), qs && (0, ws.jsx)("div", {
          className: "SettingNote",
          children: qs
        })]
      })
    }

    function Vs(ss) {
      let {
        name: ds,
        onChange: xs,
        min: Bs,
        max: Gs,
        step: Xs,
        initValue: rs,
        circleInfoText: qs,
        format: Ns,
        className: Ks,
        padStep: Ls,
        disabled: Vs = !1,
        selectableMax: Fs,
        cappedNote: is,
        note: ps,
        onChangeComplete: us,
        labelAction: gs
      } = ss;
      const [es, Rs] = (0, fs.useState)(rs), Ss = (0, fs.useRef)(rs);
      (0, fs.useEffect)((() => {
        Ss.current = rs, Rs(rs)
      }), [rs]);
      const bs = void 0 !== Fs && Fs < Gs,
        Ws = bs ? {
          "--slider-selectable": (Fs - Bs) / (Gs - Bs)
        } : void 0,
        cs = bs && is ? is : ps,
        Hs = (0, ws.jsxs)("div", {
          className: "SliderText",
          children: [`${ds}: ${Ns?Ns(es):es}`, qs && (0, ws.jsx)(Ys.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: qs
          })]
        });
      return (0, ws.jsxs)("div", {
        className: Es()("SettingBox SettingsSliderDiv", {
          [Ks]: Ks,
          SettingBoxDisabled: Vs,
          SliderCapped: bs
        }),
        style: Ws,
        children: [void 0 === gs && Hs, void 0 !== gs && (0, ws.jsxs)("div", {
          className: "SliderHeader",
          children: [Hs, gs]
        }), (0, ws.jsx)("div", {
          className: "SliderDiv",
          children: (0, ws.jsx)(Os, {
            value: es,
            min: Bs,
            max: Gs,
            step: Xs,
            onChange: ss => {
              if (bs && ss >= Fs && es === Fs) return;
              const ds = bs ? Math.min(ss, Fs) : ss;
              Ss.current = ds, Rs(ds), xs(ds)
            },
            onChangeComplete: us && (() => {
              us(Ss.current)
            }),
            format: Ns,
            padStep: Ls,
            disabled: Vs
          })
        }), cs && (0, ws.jsx)("div", {
          className: "SettingNote",
          children: cs
        })]
      })
    }
    const Fs = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function is(ss) {
      var ds;
      return (null !== (ds = String(ss).split(".")[1]) && void 0 !== ds ? ds : "").length
    }

    function Os(ss) {
      let {
        value: ds,
        min: xs,
        max: Gs,
        step: Ys,
        onChange: Xs,
        orientation: rs,
        reverse: Es,
        setIsChanging: qs,
        tooltip: Ns,
        labels: Ls,
        handleLabel: Vs,
        format: Os,
        onChangeStart: ps,
        onChangeComplete: us,
        padStep: gs,
        disabled: es = !1
      } = ss;
      const Rs = (0, fs.useRef)(null),
        Ss = (0, fs.useRef)(null);
      (0, fs.useLayoutEffect)((() => {
        var ss, ds, xs;
        const fs = null !== (ss = null === (ds = Rs.current) || void 0 === ds ? void 0 : ds.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === fs || void 0 === fs || fs.setAttribute("data-pad-slider", ""), null === fs || void 0 === fs || fs.setAttribute("data-pad-focusable", ""), null === fs || void 0 === fs || null === (xs = fs.querySelector(".rangeslider__handle")) || void 0 === xs || xs.setAttribute("data-pad-slider-handle", ""), Ss.current = fs
      }), []), (0, fs.useLayoutEffect)((() => {
        var ss, ds;
        es ? null === (ss = Ss.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (ds = Ss.current) || void 0 === ds || ds.removeAttribute("aria-disabled")
      }), [es]);
      const bs = Math.max(is(Ys), is(xs)),
        Ws = ss => {
          if (ss >= Gs) return Gs;
          if (ss <= xs) return xs;
          const ds = Number((Math.round((ss - xs) / Ys) * Ys + xs).toFixed(bs));
          return Math.min(Gs, Math.max(xs, ds))
        },
        cs = (0, fs.useRef)(us);
      cs.current = us, (0, fs.useEffect)((() => {
        const ss = Rs.current;
        if (!ss) return;
        const ds = ss => {
          var ds;
          Fs.has(ss.key) && (null === (ds = cs.current) || void 0 === ds || ds.call(cs))
        };
        return ss.addEventListener("keyup", ds), () => {
          ss.removeEventListener("keyup", ds)
        }
      }), []);
      const Hs = (0, fs.useRef)(null),
        vs = (0, fs.useRef)((() => {}));
      vs.current = () => {
        null === qs || void 0 === qs || qs(!1), null === us || void 0 === us || us()
      }, (0, fs.useLayoutEffect)((() => {
        const ss = Hs.current,
          ds = Rs.current;
        let xs = !1;
        const fs = () => {
            ss.state.active && ss.handleEnd()
          },
          Bs = ss => {
            xs = Array.from(ss.touches).some((ss => ss.target instanceof Node && ds.contains(ss.target))), "touchcancel" !== ss.type || xs || fs()
          },
          Gs = () => {
            xs || document.hasFocus() || fs()
          },
          Ys = ss => {
            xs || ss.buttons !== 1 << [0, 2, 1][ss.button] || fs()
          };
        return ds.addEventListener("touchstart", Bs, !0), ds.addEventListener("touchend", Bs, !0), ds.addEventListener("touchcancel", Bs, !0), window.addEventListener("blur", Gs), document.addEventListener("mousedown", Ys, !0), () => {
          ds.removeEventListener("touchstart", Bs, !0), ds.removeEventListener("touchend", Bs, !0), ds.removeEventListener("touchcancel", Bs, !0), window.removeEventListener("blur", Gs), document.removeEventListener("mousedown", Ys, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && vs.current()
        }
      }), []);
      const Us = (0, fs.useRef)(!1);
      return (0, Ks.f)(Ss, {
        adjust: ss => {
          if (es) return;
          const fs = null !== gs && void 0 !== gs ? gs : Math.max(Ys, Math.round((Gs - xs) / 20 / Ys) * Ys),
            Bs = Ws(ds + ss * fs * (Es ? -1 : 1));
          Bs !== ds && (null === ps || void 0 === ps || ps(), Xs(Bs), null === us || void 0 === us || us())
        },
        setFraction: ss => {
          if (es) return;
          const fs = Ws(xs + (Es ? 1 - ss : ss) * (Gs - xs));
          fs !== ds && (Us.current || (Us.current = !0, null === ps || void 0 === ps || ps()), Xs(fs))
        },
        endDrag: () => {
          Us.current && (Us.current = !1, null === us || void 0 === us || us())
        }
      }), (0, ws.jsx)("div", {
        ref: Rs,
        style: {
          display: "contents"
        },
        children: (0, ws.jsx)(Bs.b, {
          ref: Hs,
          value: ds,
          min: xs,
          max: Gs,
          step: Ys,
          onChange: (ss, ds) => {
            if ("keydown" !== ds.type) {
              if ("mousemove" === ds.type && 0 === ds.buttons) return void Hs.current.handleEnd();
              if (Hs.current.state.limit <= 0) return
            }
            Xs(Ws(ss))
          },
          orientation: rs,
          reverse: Es,
          tooltip: Ns,
          labels: Ls,
          handleLabel: Vs,
          format: Os,
          onChangeStart: () => {
            null === ps || void 0 === ps || ps(), null === qs || void 0 === qs || qs(!0)
          },
          onChangeComplete: () => {
            vs.current()
          }
        })
      })
    }
    async function ps() {
      const ss = qs.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, Ns.reloadBloxd)()
    }

    function us(ss) {
      let {
        label: ds,
        options: xs,
        value: fs,
        onChange: Bs,
        circleInfoText: Gs
      } = ss;
      return (0, ws.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, ws.jsxs)("div", {
          className: "SliderText",
          children: [ds, Gs && (0, ws.jsx)(Ys.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Gs
          })]
        }), (0, ws.jsx)(Xs.d, {
          ariaLabel: ds,
          options: xs,
          value: fs,
          onChange: Bs
        })]
      })
    }
  },
  8437: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => sj
    });
    var fs = xs(66),
      Bs = xs(1861),
      Gs = xs(8337),
      Ys = xs(439),
      Xs = xs(456),
      rs = xs(1879),
      Es = xs(1787),
      qs = xs(1852),
      Ns = xs(1774),
      Ks = xs(1646),
      ws = xs(1938),
      Ls = xs(4128),
      Vs = xs(4251),
      Fs = xs(5961),
      is = xs(1331),
      Os = xs(1831),
      ps = xs(117),
      us = xs(1418);
    const gs = xs.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var es = xs(1311),
      Rs = xs.n(es),
      Ss = xs(1676),
      bs = xs(1636),
      Ws = xs(8329),
      cs = xs(1518);
    const Hs = (0, fs.lazy)((() => Promise.all([xs.e(130), xs.e(99), xs.e(158), xs.e(156), xs.e(137)]).then((() => xs(8373))).then((ss => ({
      default: ss.ShaderPackPublishForm
    })))));

    function vs(ss) {
      let {
        details: ds,
        owner: xs,
        onChanged: Bs
      } = ss;
      const {
        t: Ys
      } = (0, us.I)(), Xs = (0, qs.useNavigatePreserveSearch)(), {
        userContext: rs
      } = (0, is.d)(), [Ks, ws] = (0, fs.useState)(!1), [Ls, Vs] = (0, fs.useState)(null), [Fs, ps] = (0, fs.useState)(!1), {
        packId: gs,
        name: es,
        description: vs,
        live: Us
      } = ds;
      async function Ts(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs;
        ws(!0), Vs(null);
        try {
          await ss(), ds()
        } catch (xs) {
          console.error("Failed to change a shader pack", xs), Vs((0, Ws.z)(xs, Ys, "shaderPackListing:ownerActionFailed"))
        } finally {
          ws(!1)
        }
      }
      const ys = (0, Ws.u)(rs);
      return (0, cs.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, cs.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Ys("general:manage")
        }), (0, Ws.Z)(xs, !(null === Us || void 0 === Us || !Us.renderId), Date.now(), Ys).map((ss => (0, cs.jsxs)("div", {
          className: Rs()("ShaderPackOwnerNotice", {
            Warning: "warning" === ss.tone
          }),
          children: [(0, cs.jsx)(Ss.e, {
            name: "warning" === ss.tone ? "triangle-exclamation" : "circle-info"
          }), (0, cs.jsxs)("div", {
            children: [ss.text, ss.detail && (0, cs.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ss.detail
            })]
          })]
        }, ss.text))), ds.ban && (0, cs.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, cs.jsx)(Ss.e, {
            name: "ban"
          }), (0, cs.jsxs)("div", {
            children: ["Banned by ", ds.ban.byName, " on ", new Date(ds.ban.at).toLocaleString()]
          })]
        }), Ls && (0, cs.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Ls
        }), (0, cs.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, cs.jsxs)(Ns.Z, {
            disabled: Ks,
            onClick: () => {
              !async function() {
                const ss = await bs.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: es,
                  maxLength: Gs.G,
                  submitText: "general:save",
                  validate: ss => ss.trim().length < Gs.I ? Ys("shaderPackListing:nameTooShort", {
                    min: String(Gs.I)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== es && await Ts((() => Os.b.updateShaderPack(rs, {
                  packId: gs,
                  name: ss.value.trim()
                })))
              }()
            },
            children: [(0, cs.jsx)(Ss.e, {
              name: "pen"
            }), " ", Ys("shaderPackListing:rename")]
          }), (0, cs.jsxs)(Ns.Z, {
            disabled: Ks,
            onClick: () => {
              !async function() {
                const ss = await bs.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: vs,
                  maxLength: Gs.t,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== vs && await Ts((() => Os.b.updateShaderPack(rs, {
                  packId: gs,
                  description: ss.value.trim()
                })))
              }()
            },
            children: [(0, cs.jsx)(Ss.e, {
              name: "file-lines"
            }), " ", Ys("shaderPackListing:editDescription")]
          }), (0, cs.jsxs)(Ns.Z, {
            disabled: Ks || xs.isBanned && !xs.listed,
            onClick: () => {
              Ts((() => Os.b.updateShaderPack(rs, {
                packId: gs,
                listed: !xs.listed
              })))
            },
            children: [(0, cs.jsx)(Ss.e, {
              name: xs.listed ? "eye-slash" : "eye"
            }), " ", Ys(xs.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !xs.isBanned && (0, cs.jsxs)(Ns.e, {
            disabled: Ks,
            onClick: () => {
              ps(!Fs)
            },
            children: [(0, cs.jsx)(Ss.e, {
              name: "upload"
            }), " ", Ys("shaderPackListing:uploadVersion")]
          }), (0, cs.jsxs)(Ns.S, {
            disabled: Ks || xs.isBanned,
            onClick: () => {
              !async function() {
                !0 === await bs.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Ts((() => Os.b.deleteShaderPack(rs, gs)), (() => {
                  Xs(`${Ws.W}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, cs.jsx)(Ss.e, {
              name: "trash-can"
            }), " ", Ys("general:delete")]
          }), ys && (0, cs.jsxs)(Ns.S, {
            disabled: Ks,
            onClick: () => {
              Ts((() => Os.b.setShaderPackBanned(rs, gs, !xs.isBanned)))
            },
            children: [(0, cs.jsx)(Ss.e, {
              name: xs.isBanned ? "circle-check" : "ban"
            }), " ", xs.isBanned ? "Unban" : "Ban"]
          })]
        }), Fs && (0, cs.jsx)(fs.Suspense, {
          fallback: (0, cs.jsx)(Es.d, {}),
          children: (0, cs.jsx)(Hs, {
            existing: {
              packId: gs,
              name: es,
              description: vs
            },
            onPublished: () => {
              ps(!1), Bs()
            }
          })
        })]
      })
    }
    var Us = xs(88),
      Ts = xs(2304),
      ys = xs(1501),
      Zs = xs(6824),
      Cs = xs(1429),
      As = xs(8350),
      zs = xs(8343),
      as = xs(8365);

    function ls(ss) {
      let {
        item: ds
      } = ss;
      const {
        t: xs
      } = (0, us.I)(), [Bs] = (0, As.i)(), [Ys, Xs] = (0, fs.useState)(Bs), [rs, Es] = (0, fs.useState)(!1), [qs, Ns] = (0, fs.useState)(!1), {
        s3Url: Ks
      } = Cs.clientSideServerUrls, {
        width: ws,
        height: Ls
      } = Gs.w.large, Vs = (0, Gs.A)(Ks, ds, Ys, "large"), {
        renderVersion: Fs
      } = ds;
      return (0, cs.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, cs.jsx)(as.b, {
          selected: Ys,
          onSelect: ss => {
            Xs(ss), Es(!1)
          },
          imageUrl: ss => (0, Gs.A)(Ks, ds, ss, "thumb")
        }), (0, cs.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!rs && (0, cs.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Fs ? void 0 : xs("shaderPackListing:fullSize"),
            disabled: null === Fs,
            onClick: () => {
              Ns(!0)
            },
            children: [(0, cs.jsx)("img", {
              src: Vs,
              width: ws,
              height: Ls,
              alt: xs(Ws.eb[Ys]),
              draggable: !1
            }), (0, cs.jsx)(zs.c, {
              item: ds
            })]
          }), !rs && null !== Fs && (0, cs.jsxs)(Qs, {
            side: "Right",
            onClick: () => {
              Es(!0)
            },
            children: [(0, cs.jsx)(Ss.e, {
              name: "arrows-left-right"
            }), " ", xs("shaderPackListing:compare")]
          }), rs && null !== Fs && (0, cs.jsx)(Is, {
            item: ds,
            packUrl: Vs,
            baselineUrl: (0, Gs.r)(Ks, Fs, Ys, "large")
          }), rs && (0, cs.jsx)(Qs, {
            side: "Left",
            onClick: () => {
              Es(!1)
            },
            children: xs("shaderPackListing:withPack")
          }), rs && (0, cs.jsx)(Qs, {
            side: "Right",
            onClick: () => {
              Es(!1)
            },
            children: xs("shaderPackListing:withoutPack")
          })]
        }), qs && (0, cs.jsx)(os, {
          fullUrl: (0, Gs.A)(Ks, ds, Ys, "full"),
          largeUrl: Vs,
          alt: xs(Ws.eb[Ys]),
          onClose: () => {
            Ns(!1)
          }
        })]
      })
    }

    function os(ss) {
      let {
        fullUrl: ds,
        largeUrl: xs,
        alt: Bs,
        onClose: Gs
      } = ss;
      const Ys = (0, fs.useRef)(null);
      return (0, ys.s)("popup", Ys, Gs), (0, fs.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Gs())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [Gs]), (0, Us.createPortal)((0, cs.jsxs)("div", {
        ref: Ys,
        className: "ShaderPackFullSize",
        onClick: Gs,
        children: [(0, cs.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: ds,
          alt: Bs,
          draggable: !1,
          style: {
            backgroundImage: `url(${xs})`
          }
        }), (0, cs.jsx)(Ns.i, {
          className: "ShaderPackFullSizeClose",
          onClick: Gs
        })]
      }), document.body)
    }
    const ms = 5;

    function Is(ss) {
      let {
        item: ds,
        packUrl: xs,
        baselineUrl: Bs
      } = ss;
      const {
        t: Ys
      } = (0, us.I)(), [Xs, rs] = (0, fs.useState)(50), Es = (0, fs.useRef)(!1), qs = (0, fs.useRef)(null), {
        width: Ns,
        height: Ks
      } = Gs.w.large;

      function ws(ss) {
        rs((ds => (0, Ts.g)(ds + ss, 0, 100)))
      }

      function Ls(ss) {
        const ds = ss.currentTarget.getBoundingClientRect();
        rs((0, Ts.g)((ss.clientX - ds.left) / ds.width * 100, 0, 100))
      }
      return (0, Zs.f)(qs, {
        adjust: ss => {
          ws(ss * ms)
        },
        setFraction: ss => {
          rs(100 * ss)
        },
        endDrag: () => {}
      }), (0, cs.jsxs)("div", {
        ref: qs,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Ys("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Xs),
        style: {
          "--split": `${Xs}%`
        },
        onKeyDown: function(ss) {
          const ds = "ArrowLeft" === ss.key ? -ms : "ArrowRight" === ss.key ? ms : 0;
          0 !== ds && (ss.preventDefault(), ws(ds))
        },
        onPointerDown: ss => {
          Es.current = !0, ss.currentTarget.setPointerCapture(ss.pointerId), Ls(ss)
        },
        onPointerMove: ss => {
          Es.current && Ls(ss)
        },
        onPointerUp: () => {
          Es.current = !1
        },
        onPointerCancel: () => {
          Es.current = !1
        },
        children: [(0, cs.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Bs,
          width: Ns,
          height: Ks,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${xs})`
          }
        }), (0, cs.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, cs.jsx)("img", {
          className: "ShaderPackComparePack",
          src: xs,
          width: Ns,
          height: Ks,
          alt: "",
          draggable: !1
        }), (0, cs.jsx)(zs.c, {
          item: ds,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Qs(ss) {
      let {
        side: ds,
        onClick: xs,
        children: fs
      } = ss;
      return (0, cs.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${ds}`,
        onClick: xs,
        children: (0, cs.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: fs
        })
      })
    }
    var ks = xs(6799),
      Ps = xs(976),
      ns = xs(1115),
      Ms = xs(4523);
    const ts = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function hs(ss) {
      const {
        userContext: ds
      } = (0, is.d)(), [Bs, Gs] = (0, fs.useState)(null), [Ys, Xs] = (0, fs.useState)(!1), [rs, Es] = (0, fs.useState)(!1), [qs, Ns] = (0, fs.useState)(null), Ks = null === ss || void 0 === ss ? void 0 : ss.packId, ws = null === ss || void 0 === ss ? void 0 : ss.sourceHash;
      return (0, fs.useEffect)((() => {
        if (Xs(!1), Ns(null), void 0 === Ks) return;
        let ss = !1;
        return Promise.all([(0, ps.hasUsableWebGpuAdapter)(), (0, Ms.f)()]).then((ds => {
          let [xs, fs] = ds;
          var Bs;
          ss || (Gs(xs), Xs((null === fs || void 0 === fs || null === (Bs = fs.listing) || void 0 === Bs ? void 0 : Bs.packId) === Ks && fs.listing.sourceHash === ws))
        })).catch((ds => {
          console.error("Failed to check whether this shader pack can be used", ds), ss || Gs(!1)
        })), () => {
          ss = !0
        }
      }), [Ks, ws]), {
        webGpuUsable: Bs,
        inUse: Ys,
        busy: rs,
        errorKey: qs,
        use: () => {
          null !== ss && async function(ss) {
            Es(!0), Ns(null);
            try {
              const {
                installListedShaderPack: fs
              } = await Promise.all([xs.e(99), xs.e(158), xs.e(156), xs.e(329)]).then((() => xs(44246))), Bs = await fs({
                packId: ss.packId,
                sourceHash: ss.sourceHash,
                name: ss.name,
                ownerName: ss.ownerName,
                description: ss.description
              });
              if ("failed" === Bs.kind) return void Ns(ts[Bs.reason]);
              Xs(!0), Os.b.recordShaderPackDownload(ds, ss.packId).catch((ss => {
                console.error("Failed to count a shader pack's download", ss)
              })), (0, ks.o)()
            } catch (fs) {
              console.error("Failed to use the shader pack", fs), Ns("shaderPack:unexpectedError")
            } finally {
              Es(!1)
            }
          }(ss)
        }
      }
    }

    function Ds(ss) {
      let {
        packUse: ds
      } = ss;
      const {
        t: xs
      } = (0, us.I)(), {
        webGpuUsable: fs,
        inUse: Bs,
        busy: Gs,
        errorKey: Ys,
        use: Xs
      } = ds, rs = (0, ns.b)(), Es = Bs && !rs;
      return (0, cs.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, cs.jsxs)(Ns.l, {
          disabled: !0 !== fs || Bs || rs,
          loading: Gs,
          onClick: Xs,
          children: [(0, cs.jsx)(Ss.e, {
            name: Es ? "check" : "download"
          }), " ", xs(Es ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), rs && (0, cs.jsx)("div", {
          className: "ShaderPackUseNote",
          children: xs("shaderPack:pausedOnIos")
        }), !rs && !1 === fs && (0, cs.jsx)("div", {
          className: "ShaderPackUseNote",
          children: xs((0, Ps.h)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Ys && (0, cs.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: xs(Ys)
        })]
      })
    }

    function sj() {
      var ss;
      const {
        t: ds
      } = (0, us.I)(), xs = (0, qs.useNavigatePreserveSearch)(), {
        packId: Gs
      } = (0, Bs.G)(), {
        userContext: Ys,
        isUserContextUpdating: Xs
      } = (0, is.d)(), [Ks, Ls] = (0, fs.useState)(null), [Vs, ps] = (0, fs.useState)(null), [gs, es] = (0, fs.useState)(0), Rs = (0, fs.useRef)(0);

      function Ss() {
        var ss;
        null !== (ss = (0, qs.getPreviousLocation)()) && void 0 !== ss && ss.startsWith(Ws.W) ? xs(-1) : xs(Ws.W)
      }(0, Fs.b)(Ss), (0, As.b)(), (0, fs.useEffect)((() => {
        if (Xs || void 0 === Gs) return;
        const ss = ++Rs.current;
        ps(null), Os.b.getShaderPack(Ys, Gs).then((ds => {
          Rs.current === ss && Ls(ds)
        })).catch((ds => {
          Rs.current === ss && (console.error("Failed to get the shader pack", ds), Ls(null), ps({
            error: ds
          }))
        }))
      }), [Gs, Ys, Xs, gs]);
      const bs = () => {
          es((ss => ss + 1))
        },
        Hs = (null === Ks || void 0 === Ks ? void 0 : Ks.packId) === Gs ? Ks : null,
        Us = (0, As.m)(),
        Ts = hs(null !== (ss = null === Hs || void 0 === Hs ? void 0 : Hs.live) && void 0 !== ss ? ss : null),
        ys = null !== Hs && void 0 !== Hs && Hs.live ? (0, cs.jsx)(jj, {
          item: Hs.live,
          favourites: Us,
          packUse: Ts
        }) : null;
      return (0, cs.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Hs && (0, cs.jsx)(ws.c, {
          meta: (0, rs.V)(Hs.name)
        }), (0, cs.jsx)(Ns.d, {
          onClick: Ss,
          children: ds("shaderPackListing:backToPacks")
        }), null === Hs && null === Vs && (0, cs.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, cs.jsx)(Es.d, {})
        }), null !== Vs && (0, cs.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Ws.z)(Vs.error, ds, "shaderPackListing:loadPackFailed"), (0, cs.jsx)(Ns.e, {
            onClick: bs,
            children: ds("general:tryAgain")
          })]
        }), null !== Hs && null === Vs && (0, cs.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, cs.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, cs.jsx)("h1", {
              className: "FullyFancyText",
              children: Hs.name
            }), ys]
          }), Hs.live && (0, cs.jsx)(ls, {
            item: Hs.live
          }), Hs.live && (0, cs.jsx)(dj, {
            item: Hs.live,
            ownerPreview: Hs.ownerPreview,
            bloxdhubSlug: Hs.bloxdhubSlug,
            actions: ys
          }), Hs.owner && (0, cs.jsx)(vs, {
            details: Hs,
            owner: Hs.owner,
            onChanged: bs
          })]
        })]
      })
    }

    function jj(ss) {
      let {
        item: ds,
        favourites: xs,
        packUse: fs
      } = ss;
      const Bs = xs.isFavourite(ds.packId);
      return (0, cs.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [ps.featureFlags.settings.canUseShaderPacks && (0, cs.jsx)(Ds, {
          packUse: fs
        }), (0, cs.jsx)(Ns.A, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            xs.toggle(ds.packId)
          },
          isLiked: !0 === Bs,
          isLoading: null === Bs
        })]
      })
    }

    function dj(ss) {
      let {
        item: ds,
        ownerPreview: xs,
        bloxdhubSlug: fs,
        actions: Bs
      } = ss;
      const {
        t: Xs
      } = (0, us.I)(), rs = (0, Vs.m)(), Es = null === fs ? null : (0, Gs.d)(fs);
      return (0, cs.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [ds.description && (0, cs.jsx)("p", {
          className: "ShaderPackDescription",
          children: ds.description
        }), (0, cs.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== xs || null !== Es) && (0, cs.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== xs ? (0, cs.jsxs)(cs.Fragment, {
              children: [(0, cs.jsx)(Ls.f, {
                playerSocialPreview: xs,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Es && (0, cs.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Es,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, cs.jsx)("img", {
                  src: gs,
                  alt: Gs.b
                })
              })]
            }) : (0, cs.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Es,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Gs.b, (0, cs.jsx)("img", {
                src: gs,
                alt: ""
              })]
            })
          }), Ws.B.filter((ss => ds.features.includes(ss))).map((ss => (0, cs.jsx)(qs.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Ws.M)(ss),
            children: Xs(Ws.Q[ss])
          }, ss)))]
        }), Bs, (0, cs.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, cs.jsxs)("div", {
            children: [(0, cs.jsx)("dt", {
              children: Xs("shaderPackListing:downloads")
            }), (0, cs.jsx)("dd", {
              children: (0, Ys.M)(ds.downloads)
            })]
          }), (0, cs.jsx)(xj, {
            label: Xs("shaderPackListing:updated"),
            time: ds.listedUpdatedAt,
            now: rs
          }), (0, cs.jsx)(xj, {
            label: Xs("shaderPackListing:created"),
            time: ds.publishedAt,
            now: rs
          }), null !== ds.gpuCost && (0, cs.jsxs)("div", {
            children: [(0, cs.jsx)("dt", {
              children: Xs("shaderPackListing:lag")
            }), (0, cs.jsx)("dd", {
              children: Xs("shaderPackListing:lagPercent", {
                percent: String((0, Ws.T)(ds.gpuCost))
              })
            })]
          }), (0, cs.jsxs)("div", {
            children: [(0, cs.jsx)("dt", {
              children: Xs("shaderPackListing:size")
            }), (0, cs.jsx)("dd", {
              children: Xs("shaderPackListing:sizeValue", {
                kilobytes: String((0, Ws.R)(ds.sourceBytes))
              })
            })]
          }), (0, cs.jsxs)("div", {
            children: [(0, cs.jsx)("dt", {
              children: Xs("shaderPackListing:files")
            }), (0, cs.jsx)("dd", {
              children: ds.fileCount
            })]
          })]
        })]
      })
    }

    function xj(ss) {
      let {
        label: ds,
        time: xs,
        now: fs
      } = ss;
      const {
        t: Bs,
        selectedLanguage: Gs
      } = (0, us.I)(), Ys = new Date(xs);
      let rs = Ys.toLocaleDateString();
      if (fs - xs <= 30 * Xs.g) {
        const ss = (0, us.q)(Gs.code, "shaderPackListing:timeAgo");
        rs = Bs("shaderPackListing:timeAgo", {
          time: (0, Xs.tb)(ss, xs, fs)
        })
      }
      return (0, cs.jsx)(Ks.e, {
        tooltipInner: Ys.toLocaleString(),
        children: (0, cs.jsxs)("div", {
          children: [(0, cs.jsx)("dt", {
            children: ds
          }), (0, cs.jsx)("dd", {
            children: rs
          })]
        })
      })
    }
  },
  8343: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        item: ds,
        className: xs
      } = ss;
      const {
        t: fs
      } = (0, Gs.I)();
      return null === ds.renderId || ds.previewsOutdated ? (0, Ys.jsx)("div", {
        className: Bs()("ShaderPackPreviewsNotice", xs),
        children: (0, Ys.jsx)("span", {
          children: fs(null === ds.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8365: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(8337),
      Ys = xs(1418),
      Xs = xs(8329),
      rs = xs(1518);

    function Es(ss) {
      let {
        selected: ds,
        onSelect: xs,
        imageUrl: fs
      } = ss;
      const {
        t: Es
      } = (0, Ys.I)();
      return (0, rs.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Gs.M.map((ss => {
          const Gs = fs(ss);
          return (0, rs.jsxs)("button", {
            type: "button",
            "aria-pressed": ss === ds,
            className: Bs()("ShaderPackViewOption", {
              Selected: ss === ds
            }),
            onClick: () => {
              xs(ss)
            },
            children: [null !== Gs && (0, rs.jsx)("img", {
              src: Gs,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, rs.jsx)("span", {
              className: "SmallTextBold",
              children: Es(Xs.eb[ss])
            })]
          }, ss)
        }))
      })
    }
  },
  6824: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      f: () => Ys
    });
    var fs = xs(66);
    const Bs = new WeakMap,
      Gs = ss => {
        var ds;
        const xs = ss.closest("[data-pad-slider]");
        return xs && null !== (ds = Bs.get(xs)) && void 0 !== ds ? ds : null
      },
      Ys = (ss, ds) => {
        const xs = (0, fs.useRef)(ds);
        xs.current = ds, (0, fs.useEffect)((() => {
          if (ss.current) return ((ss, ds) => (Bs.set(ss, ds), () => {
            Bs.get(ss) === ds && Bs.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              xs.current.adjust(ss)
            },
            setFraction: ss => {
              xs.current.setFraction(ss)
            },
            endDrag: () => {
              xs.current.endDrag()
            }
          })
        }), [ss])
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);