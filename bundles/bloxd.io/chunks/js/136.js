export const id = 136;
export const ids = [136];
export const modules = {
  6876: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => fs,
      f: () => As,
      j: () => Hs,
      k: () => Xs
    });
    var ks = ts(49),
      os = ts(6885),
      Es = ts(5747),
      Ps = ts(1649),
      Os = ts(4910),
      zs = ts(1325),
      hs = ts.n(zs),
      ps = ts(1636),
      xs = ts(2083),
      Ds = ts(6905),
      qs = ts(1516);

    function fs(ss) {
      let {
        label: Cs,
        onClick: ts,
        checked: ks,
        circleInfoText: os,
        className: Os,
        disabled: zs,
        note: ps
      } = ss;
      return (0, qs.jsxs)("div", {
        "aria-disabled": zs || void 0,
        "data-pad-focusable": !0,
        className: hs()("SettingBox CheckboxContainer", {
          [Os]: Os,
          SettingBoxDisabled: zs
        }),
        onClick: () => {
          zs || ts(!ks)
        },
        children: [(0, qs.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, qs.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, qs.jsx)(Es.d, {
              className: "SettingsCheckbox",
              checked: ks,
              disabled: zs,
              onChange: () => {}
            })
          }), (0, qs.jsxs)("div", {
            className: "CheckboxText",
            children: [Cs, os && (0, qs.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, qs.jsx)(Ps.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: os
              })
            })]
          })]
        }), ps && (0, qs.jsx)("div", {
          className: "SettingNote",
          children: ps
        })]
      })
    }

    function Hs(ss) {
      let {
        name: Cs,
        onChange: ts,
        min: os,
        max: Es,
        step: Os,
        initValue: zs,
        circleInfoText: ps,
        format: xs,
        className: Ds,
        padStep: fs,
        disabled: Hs = !1,
        selectableMax: Ts,
        cappedNote: Ms,
        note: Xs,
        onChangeComplete: As,
        labelAction: Ss
      } = ss;
      const [us, ns] = (0, ks.useState)(zs), vs = (0, ks.useRef)(zs);
      (0, ks.useEffect)((() => {
        vs.current = zs, ns(zs)
      }), [zs]);
      const ls = void 0 !== Ts && Ts < Es,
        Vs = ls ? {
          "--slider-selectable": (Ts - os) / (Es - os)
        } : void 0,
        Gs = ls && Ms ? Ms : Xs,
        as = (0, qs.jsxs)("div", {
          className: "SliderText",
          children: [`${Cs}: ${xs?xs(us):us}`, ps && (0, qs.jsx)(Ps.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ps
          })]
        });
      return (0, qs.jsxs)("div", {
        className: hs()("SettingBox SettingsSliderDiv", {
          [Ds]: Ds,
          SettingBoxDisabled: Hs,
          SliderCapped: ls
        }),
        style: Vs,
        children: [void 0 === Ss && as, void 0 !== Ss && (0, qs.jsxs)("div", {
          className: "SliderHeader",
          children: [as, Ss]
        }), (0, qs.jsx)("div", {
          className: "SliderDiv",
          children: (0, qs.jsx)(ws, {
            value: us,
            min: os,
            max: Es,
            step: Os,
            onChange: ss => {
              if (ls && ss >= Ts && us === Ts) return;
              const Cs = ls ? Math.min(ss, Ts) : ss;
              vs.current = Cs, ns(Cs), ts(Cs)
            },
            onChangeComplete: As && (() => {
              As(vs.current)
            }),
            format: xs,
            padStep: fs,
            disabled: Hs
          })
        }), Gs && (0, qs.jsx)("div", {
          className: "SettingNote",
          children: Gs
        })]
      })
    }
    const Ts = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ms(ss) {
      var Cs;
      return (null !== (Cs = String(ss).split(".")[1]) && void 0 !== Cs ? Cs : "").length
    }

    function ws(ss) {
      let {
        value: Cs,
        min: ts,
        max: Es,
        step: Ps,
        onChange: Os,
        orientation: zs,
        reverse: hs,
        setIsChanging: ps,
        tooltip: xs,
        labels: fs,
        handleLabel: Hs,
        format: ws,
        onChangeStart: Xs,
        onChangeComplete: As,
        padStep: Ss,
        disabled: us = !1
      } = ss;
      const ns = (0, ks.useRef)(null),
        vs = (0, ks.useRef)(null);
      (0, ks.useLayoutEffect)((() => {
        var ss, Cs, ts;
        const ks = null !== (ss = null === (Cs = ns.current) || void 0 === Cs ? void 0 : Cs.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === ks || void 0 === ks || ks.setAttribute("data-pad-slider", ""), null === ks || void 0 === ks || ks.setAttribute("data-pad-focusable", ""), null === ks || void 0 === ks || null === (ts = ks.querySelector(".rangeslider__handle")) || void 0 === ts || ts.setAttribute("data-pad-slider-handle", ""), vs.current = ks
      }), []), (0, ks.useLayoutEffect)((() => {
        var ss, Cs;
        us ? null === (ss = vs.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (Cs = vs.current) || void 0 === Cs || Cs.removeAttribute("aria-disabled")
      }), [us]);
      const ls = Math.max(Ms(Ps), Ms(ts)),
        Vs = ss => {
          if (ss >= Es) return Es;
          if (ss <= ts) return ts;
          const Cs = Number((Math.round((ss - ts) / Ps) * Ps + ts).toFixed(ls));
          return Math.min(Es, Math.max(ts, Cs))
        },
        Gs = (0, ks.useRef)(As);
      Gs.current = As, (0, ks.useEffect)((() => {
        const ss = ns.current;
        if (!ss) return;
        const Cs = ss => {
          var Cs;
          Ts.has(ss.key) && (null === (Cs = Gs.current) || void 0 === Cs || Cs.call(Gs))
        };
        return ss.addEventListener("keyup", Cs), () => {
          ss.removeEventListener("keyup", Cs)
        }
      }), []);
      const as = (0, ks.useRef)(null),
        Fs = (0, ks.useRef)((() => {}));
      Fs.current = () => {
        null === ps || void 0 === ps || ps(!1), null === As || void 0 === As || As()
      }, (0, ks.useLayoutEffect)((() => {
        const ss = as.current,
          Cs = ns.current;
        let ts = !1;
        const ks = () => {
            ss.state.active && ss.handleEnd()
          },
          os = ss => {
            ts = Array.from(ss.touches).some((ss => ss.target instanceof Node && Cs.contains(ss.target))), "touchcancel" !== ss.type || ts || ks()
          },
          Es = () => {
            ts || document.hasFocus() || ks()
          },
          Ps = ss => {
            ts || ss.buttons !== 1 << [0, 2, 1][ss.button] || ks()
          };
        return Cs.addEventListener("touchstart", os, !0), Cs.addEventListener("touchend", os, !0), Cs.addEventListener("touchcancel", os, !0), window.addEventListener("blur", Es), document.addEventListener("mousedown", Ps, !0), () => {
          Cs.removeEventListener("touchstart", os, !0), Cs.removeEventListener("touchend", os, !0), Cs.removeEventListener("touchcancel", os, !0), window.removeEventListener("blur", Es), document.removeEventListener("mousedown", Ps, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && Fs.current()
        }
      }), []);
      const Bs = (0, ks.useRef)(!1);
      return (0, Ds.h)(vs, {
        adjust: ss => {
          if (us) return;
          const ks = null !== Ss && void 0 !== Ss ? Ss : Math.max(Ps, Math.round((Es - ts) / 20 / Ps) * Ps),
            os = Vs(Cs + ss * ks * (hs ? -1 : 1));
          os !== Cs && (null === Xs || void 0 === Xs || Xs(), Os(os), null === As || void 0 === As || As())
        },
        setFraction: ss => {
          if (us) return;
          const ks = Vs(ts + (hs ? 1 - ss : ss) * (Es - ts));
          ks !== Cs && (Bs.current || (Bs.current = !0, null === Xs || void 0 === Xs || Xs()), Os(ks))
        },
        endDrag: () => {
          Bs.current && (Bs.current = !1, null === As || void 0 === As || As())
        }
      }), (0, qs.jsx)("div", {
        ref: ns,
        style: {
          display: "contents"
        },
        children: (0, qs.jsx)(os.e, {
          ref: as,
          value: Cs,
          min: ts,
          max: Es,
          step: Ps,
          onChange: (ss, Cs) => {
            if ("keydown" !== Cs.type) {
              if ("mousemove" === Cs.type && 0 === Cs.buttons) return void as.current.handleEnd();
              if (as.current.state.limit <= 0) return
            }
            Os(Vs(ss))
          },
          orientation: zs,
          reverse: hs,
          tooltip: xs,
          labels: fs,
          handleLabel: Hs,
          format: ws,
          onChangeStart: () => {
            null === Xs || void 0 === Xs || Xs(), null === ps || void 0 === ps || ps(!0)
          },
          onChangeComplete: () => {
            Fs.current()
          }
        })
      })
    }
    async function Xs() {
      const ss = ps.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, xs.reloadBloxd)()
    }

    function As(ss) {
      let {
        label: Cs,
        options: ts,
        value: ks,
        onChange: os,
        circleInfoText: Es
      } = ss;
      return (0, qs.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, qs.jsxs)("div", {
          className: "SliderText",
          children: [Cs, Es && (0, qs.jsx)(Ps.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Es
          })]
        }), (0, qs.jsx)(Os.c, {
          ariaLabel: Cs,
          options: ts,
          value: ks,
          onChange: os
        })]
      })
    }
  },
  8599: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => sC
    });
    var ks = ts(49),
      os = ts(1853),
      Es = ts(8486),
      Ps = ts(380),
      Os = ts(404),
      zs = ts(1879),
      hs = ts(1778),
      ps = ts(1839),
      xs = ts(1766),
      Ds = ts(1649),
      qs = ts(1960),
      fs = ts(4168),
      Hs = ts(4285),
      Ts = ts(5995),
      Ms = ts(1343),
      ws = ts(1824),
      Xs = ts(91),
      As = ts(1428);
    const Ss = ts.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var us = ts(1325),
      ns = ts.n(us),
      vs = ts(1679),
      ls = ts(1636),
      Vs = ts(8484),
      Gs = ts(1516);
    const as = (0, ks.lazy)((() => Promise.all([ts.e(130), ts.e(99), ts.e(158), ts.e(156), ts.e(137)]).then((() => ts(8521))).then((ss => ({
      default: ss.ShaderPackPublishForm
    })))));

    function Fs(ss) {
      let {
        details: Cs,
        owner: ts,
        onChanged: os
      } = ss;
      const {
        t: Ps
      } = (0, As.F)(), Os = (0, ps.useNavigatePreserveSearch)(), {
        userContext: zs
      } = (0, Ms.b)(), [Ds, qs] = (0, ks.useState)(!1), [fs, Hs] = (0, ks.useState)(null), [Ts, Xs] = (0, ks.useState)(!1), {
        packId: Ss,
        name: us,
        description: Fs,
        live: Bs
      } = Cs;
      async function bs(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os;
        qs(!0), Hs(null);
        try {
          await ss(), Cs()
        } catch (ts) {
          console.error("Failed to change a shader pack", ts), Hs((0, Vs.u)(ts, Ps, "shaderPackListing:ownerActionFailed"))
        } finally {
          qs(!1)
        }
      }
      const cs = (0, Vs.r)(zs);
      return (0, Gs.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Gs.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Ps("general:manage")
        }), (0, Vs.P)(ts, !(null === Bs || void 0 === Bs || !Bs.renderId), Date.now(), Ps).map((ss => (0, Gs.jsxs)("div", {
          className: ns()("ShaderPackOwnerNotice", {
            Warning: "warning" === ss.tone
          }),
          children: [(0, Gs.jsx)(vs.c, {
            name: "warning" === ss.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Gs.jsxs)("div", {
            children: [ss.text, ss.detail && (0, Gs.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ss.detail
            })]
          })]
        }, ss.text))), Cs.ban && (0, Gs.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Gs.jsx)(vs.c, {
            name: "ban"
          }), (0, Gs.jsxs)("div", {
            children: ["Banned by ", Cs.ban.byName, " on ", new Date(Cs.ban.at).toLocaleString()]
          })]
        }), fs && (0, Gs.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: fs
        }), (0, Gs.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Gs.jsxs)(xs.P, {
            disabled: Ds,
            onClick: () => {
              !async function() {
                const ss = await ls.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: us,
                  maxLength: Es.F,
                  submitText: "general:save",
                  validate: ss => ss.trim().length < Es.G ? Ps("shaderPackListing:nameTooShort", {
                    min: String(Es.G)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== us && await bs((() => ws.e.updateShaderPack(zs, {
                  packId: Ss,
                  name: ss.value.trim()
                })))
              }()
            },
            children: [(0, Gs.jsx)(vs.c, {
              name: "pen"
            }), " ", Ps("shaderPackListing:rename")]
          }), (0, Gs.jsxs)(xs.P, {
            disabled: Ds,
            onClick: () => {
              !async function() {
                const ss = await ls.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Fs,
                  maxLength: Es.t,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ss && "submit" === (null === ss || void 0 === ss ? void 0 : ss.type) && ss.value.trim() !== Fs && await bs((() => ws.e.updateShaderPack(zs, {
                  packId: Ss,
                  description: ss.value.trim()
                })))
              }()
            },
            children: [(0, Gs.jsx)(vs.c, {
              name: "file-lines"
            }), " ", Ps("shaderPackListing:editDescription")]
          }), (0, Gs.jsxs)(xs.P, {
            disabled: Ds || ts.isBanned && !ts.listed,
            onClick: () => {
              bs((() => ws.e.updateShaderPack(zs, {
                packId: Ss,
                listed: !ts.listed
              })))
            },
            children: [(0, Gs.jsx)(vs.c, {
              name: ts.listed ? "eye-slash" : "eye"
            }), " ", Ps(ts.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !ts.isBanned && (0, Gs.jsxs)(xs.c, {
            disabled: Ds,
            onClick: () => {
              Xs(!Ts)
            },
            children: [(0, Gs.jsx)(vs.c, {
              name: "upload"
            }), " ", Ps("shaderPackListing:uploadVersion")]
          }), (0, Gs.jsxs)(xs.K, {
            disabled: Ds || ts.isBanned,
            onClick: () => {
              !async function() {
                !0 === await ls.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await bs((() => ws.e.deleteShaderPack(zs, Ss)), (() => {
                  Os(`${Vs.L}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Gs.jsx)(vs.c, {
              name: "trash-can"
            }), " ", Ps("general:delete")]
          }), cs && (0, Gs.jsxs)(xs.K, {
            disabled: Ds,
            onClick: () => {
              bs((() => ws.e.setShaderPackBanned(zs, Ss, !ts.isBanned)))
            },
            children: [(0, Gs.jsx)(vs.c, {
              name: ts.isBanned ? "circle-check" : "ban"
            }), " ", ts.isBanned ? "Unban" : "Ban"]
          })]
        }), Ts && (0, Gs.jsx)(ks.Suspense, {
          fallback: (0, Gs.jsx)(hs.b, {}),
          children: (0, Gs.jsx)(as, {
            existing: {
              packId: Ss,
              name: us,
              description: Fs
            },
            onPublished: () => {
              Xs(!1), os()
            }
          })
        })]
      })
    }
    var Bs = ts(66),
      bs = ts(2291),
      cs = ts(1489),
      Ks = ts(6905),
      Rs = ts(1438),
      Ls = ts(8501),
      gs = ts(8494),
      Us = ts(8512);

    function ys(ss) {
      let {
        item: Cs
      } = ss;
      const {
        t: ts
      } = (0, As.F)(), [os] = (0, Ls.j)(), [Ps, Os] = (0, ks.useState)(os), [zs, hs] = (0, ks.useState)(!1), [ps, xs] = (0, ks.useState)(!1), {
        s3Url: Ds
      } = Rs.clientSideServerUrls, {
        width: qs,
        height: fs
      } = Es.x.large, Hs = (0, Es.B)(Ds, Cs, Ps, "large"), {
        renderVersion: Ts
      } = Cs;
      return (0, Gs.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Gs.jsx)(Us.d, {
          selected: Ps,
          onSelect: ss => {
            Os(ss), hs(!1)
          },
          imageUrl: ss => (0, Es.B)(Ds, Cs, ss, "thumb")
        }), (0, Gs.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!zs && (0, Gs.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Ts ? void 0 : ts("shaderPackListing:fullSize"),
            disabled: null === Ts,
            onClick: () => {
              xs(!0)
            },
            children: [(0, Gs.jsx)("img", {
              src: Hs,
              width: qs,
              height: fs,
              alt: ts(Vs.V[Ps]),
              draggable: !1
            }), (0, Gs.jsx)(gs.e, {
              item: Cs
            })]
          }), !zs && null !== Ts && (0, Gs.jsxs)(Zs, {
            side: "Right",
            onClick: () => {
              hs(!0)
            },
            children: [(0, Gs.jsx)(vs.c, {
              name: "arrows-left-right"
            }), " ", ts("shaderPackListing:compare")]
          }), zs && null !== Ts && (0, Gs.jsx)(rs, {
            item: Cs,
            packUrl: Hs,
            baselineUrl: (0, Es.s)(Ds, Ts, Ps, "large")
          }), zs && (0, Gs.jsx)(Zs, {
            side: "Left",
            onClick: () => {
              hs(!1)
            },
            children: ts("shaderPackListing:withPack")
          }), zs && (0, Gs.jsx)(Zs, {
            side: "Right",
            onClick: () => {
              hs(!1)
            },
            children: ts("shaderPackListing:withoutPack")
          })]
        }), ps && (0, Gs.jsx)(Ws, {
          fullUrl: (0, Es.B)(Ds, Cs, Ps, "full"),
          largeUrl: Hs,
          alt: ts(Vs.V[Ps]),
          onClose: () => {
            xs(!1)
          }
        })]
      })
    }

    function Ws(ss) {
      let {
        fullUrl: Cs,
        largeUrl: ts,
        alt: os,
        onClose: Es
      } = ss;
      const Ps = (0, ks.useRef)(null);
      return (0, cs.n)("popup", Ps, Es), (0, ks.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Es())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [Es]), (0, Bs.createPortal)((0, Gs.jsxs)("div", {
        ref: Ps,
        className: "ShaderPackFullSize",
        onClick: Es,
        children: [(0, Gs.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Cs,
          alt: os,
          draggable: !1,
          style: {
            backgroundImage: `url(${ts})`
          }
        }), (0, Gs.jsx)(xs.e, {
          className: "ShaderPackFullSizeClose",
          onClick: Es
        })]
      }), document.body)
    }
    const is = 5;

    function rs(ss) {
      let {
        item: Cs,
        packUrl: ts,
        baselineUrl: os
      } = ss;
      const {
        t: Ps
      } = (0, As.F)(), [Os, zs] = (0, ks.useState)(50), hs = (0, ks.useRef)(!1), ps = (0, ks.useRef)(null), {
        width: xs,
        height: Ds
      } = Es.x.large;

      function qs(ss) {
        zs((Cs => (0, bs.d)(Cs + ss, 0, 100)))
      }

      function fs(ss) {
        const Cs = ss.currentTarget.getBoundingClientRect();
        zs((0, bs.d)((ss.clientX - Cs.left) / Cs.width * 100, 0, 100))
      }
      return (0, Ks.h)(ps, {
        adjust: ss => {
          qs(ss * is)
        },
        setFraction: ss => {
          zs(100 * ss)
        },
        endDrag: () => {}
      }), (0, Gs.jsxs)("div", {
        ref: ps,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Ps("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Os),
        style: {
          "--split": `${Os}%`
        },
        onKeyDown: function(ss) {
          const Cs = "ArrowLeft" === ss.key ? -is : "ArrowRight" === ss.key ? is : 0;
          0 !== Cs && (ss.preventDefault(), qs(Cs))
        },
        onPointerDown: ss => {
          hs.current = !0, ss.currentTarget.setPointerCapture(ss.pointerId), fs(ss)
        },
        onPointerMove: ss => {
          hs.current && fs(ss)
        },
        onPointerUp: () => {
          hs.current = !1
        },
        onPointerCancel: () => {
          hs.current = !1
        },
        children: [(0, Gs.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: os,
          width: xs,
          height: Ds,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${ts})`
          }
        }), (0, Gs.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Gs.jsx)("img", {
          className: "ShaderPackComparePack",
          src: ts,
          width: xs,
          height: Ds,
          alt: "",
          draggable: !1
        }), (0, Gs.jsx)(gs.e, {
          item: Cs,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Zs(ss) {
      let {
        side: Cs,
        onClick: ts,
        children: ks
      } = ss;
      return (0, Gs.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Cs}`,
        onClick: ts,
        children: (0, Gs.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: ks
        })
      })
    }
    var Qs = ts(6876),
      Is = ts(955),
      Ys = ts(1116),
      ds = ts(4570);
    const es = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Ns(ss) {
      const {
        userContext: Cs
      } = (0, Ms.b)(), [os, Es] = (0, ks.useState)(null), [Ps, Os] = (0, ks.useState)(!1), [zs, hs] = (0, ks.useState)(!1), [ps, xs] = (0, ks.useState)(null), Ds = null === ss || void 0 === ss ? void 0 : ss.packId, qs = null === ss || void 0 === ss ? void 0 : ss.sourceHash;
      return (0, ks.useEffect)((() => {
        if (Os(!1), xs(null), void 0 === Ds) return;
        let ss = !1;
        return Promise.all([(0, Xs.hasUsableWebGpuAdapter)(), (0, ds.g)()]).then((Cs => {
          let [ts, ks] = Cs;
          var os;
          ss || (Es(ts), Os((null === ks || void 0 === ks || null === (os = ks.listing) || void 0 === os ? void 0 : os.packId) === Ds && ks.listing.sourceHash === qs))
        })).catch((Cs => {
          console.error("Failed to check whether this shader pack can be used", Cs), ss || Es(!1)
        })), () => {
          ss = !0
        }
      }), [Ds, qs]), {
        webGpuUsable: os,
        inUse: Ps,
        busy: zs,
        errorKey: ps,
        use: () => {
          null !== ss && async function(ss) {
            hs(!0), xs(null);
            try {
              const {
                installListedShaderPack: ks
              } = await Promise.all([ts.e(99), ts.e(158), ts.e(156), ts.e(328)]).then((() => ts(44060))), os = await ks({
                packId: ss.packId,
                sourceHash: ss.sourceHash,
                name: ss.name,
                ownerName: ss.ownerName,
                description: ss.description
              });
              if ("failed" === os.kind) return void xs(es[os.reason]);
              Os(!0), ws.e.recordShaderPackDownload(Cs, ss.packId).catch((ss => {
                console.error("Failed to count a shader pack's download", ss)
              })), (0, Qs.k)()
            } catch (ks) {
              console.error("Failed to use the shader pack", ks), xs("shaderPack:unexpectedError")
            } finally {
              hs(!1)
            }
          }(ss)
        }
      }
    }

    function ms(ss) {
      let {
        packUse: Cs
      } = ss;
      const {
        t: ts
      } = (0, As.F)(), {
        webGpuUsable: ks,
        inUse: os,
        busy: Es,
        errorKey: Ps,
        use: Os
      } = Cs, zs = (0, Ys.e)(), hs = os && !zs;
      return (0, Gs.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Gs.jsxs)(xs.h, {
          disabled: !0 !== ks || os || zs,
          loading: Es,
          onClick: Os,
          children: [(0, Gs.jsx)(vs.c, {
            name: hs ? "check" : "download"
          }), " ", ts(hs ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), zs && (0, Gs.jsx)("div", {
          className: "ShaderPackUseNote",
          children: ts("shaderPack:pausedOnIos")
        }), !zs && !1 === ks && (0, Gs.jsx)("div", {
          className: "ShaderPackUseNote",
          children: ts((0, Is.n)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Ps && (0, Gs.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: ts(Ps)
        })]
      })
    }

    function sC() {
      var ss;
      const {
        t: Cs
      } = (0, As.F)(), ts = (0, ps.useNavigatePreserveSearch)(), {
        packId: Es
      } = (0, os.z)(), {
        userContext: Ps,
        isUserContextUpdating: Os
      } = (0, Ms.b)(), [Ds, fs] = (0, ks.useState)(null), [Hs, Xs] = (0, ks.useState)(null), [Ss, us] = (0, ks.useState)(0), ns = (0, ks.useRef)(0);

      function vs() {
        var ss;
        null !== (ss = (0, ps.getPreviousLocation)()) && void 0 !== ss && ss.startsWith(Vs.L) ? ts(-1) : ts(Vs.L)
      }(0, Ts.d)(vs), (0, Ls.d)(), (0, ks.useEffect)((() => {
        if (Os || void 0 === Es) return;
        const ss = ++ns.current;
        Xs(null), ws.e.getShaderPack(Ps, Es).then((Cs => {
          ns.current === ss && fs(Cs)
        })).catch((Cs => {
          ns.current === ss && (console.error("Failed to get the shader pack", Cs), fs(null), Xs({
            error: Cs
          }))
        }))
      }), [Es, Ps, Os, Ss]);
      const ls = () => {
          us((ss => ss + 1))
        },
        as = (null === Ds || void 0 === Ds ? void 0 : Ds.packId) === Es ? Ds : null,
        Bs = (0, Ls.k)(),
        bs = Ns(null !== (ss = null === as || void 0 === as ? void 0 : as.live) && void 0 !== ss ? ss : null),
        cs = null !== as && void 0 !== as && as.live ? (0, Gs.jsx)(CC, {
          item: as.live,
          favourites: Bs,
          packUse: bs
        }) : null;
      return (0, Gs.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== as && (0, Gs.jsx)(qs.c, {
          meta: (0, zs.S)(as.name)
        }), (0, Gs.jsx)(xs.b, {
          onClick: vs,
          children: Cs("shaderPackListing:backToPacks")
        }), null === as && null === Hs && (0, Gs.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Gs.jsx)(hs.b, {})
        }), null !== Hs && (0, Gs.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Vs.u)(Hs.error, Cs, "shaderPackListing:loadPackFailed"), (0, Gs.jsx)(xs.c, {
            onClick: ls,
            children: Cs("general:tryAgain")
          })]
        }), null !== as && null === Hs && (0, Gs.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Gs.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Gs.jsx)("h1", {
              className: "FullyFancyText",
              children: as.name
            }), cs]
          }), as.live && (0, Gs.jsx)(ys, {
            item: as.live
          }), as.live && (0, Gs.jsx)(tC, {
            item: as.live,
            ownerPreview: as.ownerPreview,
            bloxdhubSlug: as.bloxdhubSlug,
            actions: cs
          }), as.owner && (0, Gs.jsx)(Fs, {
            details: as,
            owner: as.owner,
            onChanged: ls
          })]
        })]
      })
    }

    function CC(ss) {
      let {
        item: Cs,
        favourites: ts,
        packUse: ks
      } = ss;
      const os = ts.isFavourite(Cs.packId);
      return (0, Gs.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Xs.featureFlags.settings.canUseShaderPacks && (0, Gs.jsx)(ms, {
          packUse: ks
        }), (0, Gs.jsx)(xs.w, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            ts.toggle(Cs.packId)
          },
          isLiked: !0 === os,
          isLoading: null === os
        })]
      })
    }

    function tC(ss) {
      let {
        item: Cs,
        ownerPreview: ts,
        bloxdhubSlug: ks,
        actions: os
      } = ss;
      const {
        t: Os
      } = (0, As.F)(), zs = (0, Hs.u)(), hs = null === ks ? null : (0, Es.e)(ks);
      return (0, Gs.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Cs.description && (0, Gs.jsx)("p", {
          className: "ShaderPackDescription",
          children: Cs.description
        }), (0, Gs.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== ts || null !== hs) && (0, Gs.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== ts ? (0, Gs.jsxs)(Gs.Fragment, {
              children: [(0, Gs.jsx)(fs.e, {
                playerSocialPreview: ts,
                showLocation: !1,
                linkToProfile: !0
              }), null !== hs && (0, Gs.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: hs,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Gs.jsx)("img", {
                  src: Ss,
                  alt: Es.c
                })
              })]
            }) : (0, Gs.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: hs,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Es.c, (0, Gs.jsx)("img", {
                src: Ss,
                alt: ""
              })]
            })
          }), Vs.v.filter((ss => Cs.features.includes(ss))).map((ss => (0, Gs.jsx)(ps.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Vs.D)(ss),
            children: Os(Vs.E[ss])
          }, ss)))]
        }), os, (0, Gs.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Gs.jsxs)("div", {
            children: [(0, Gs.jsx)("dt", {
              children: Os("shaderPackListing:downloads")
            }), (0, Gs.jsx)("dd", {
              children: (0, Ps.J)(Cs.downloads)
            })]
          }), (0, Gs.jsx)(kC, {
            label: Os("shaderPackListing:updated"),
            time: Cs.listedUpdatedAt,
            now: zs
          }), (0, Gs.jsx)(kC, {
            label: Os("shaderPackListing:created"),
            time: Cs.publishedAt,
            now: zs
          }), null !== Cs.gpuCost && (0, Gs.jsxs)("div", {
            children: [(0, Gs.jsx)("dt", {
              children: Os("shaderPackListing:lag")
            }), (0, Gs.jsx)("dd", {
              children: Os("shaderPackListing:lagPercent", {
                percent: String((0, Vs.J)(Cs.gpuCost))
              })
            })]
          }), (0, Gs.jsxs)("div", {
            children: [(0, Gs.jsx)("dt", {
              children: Os("shaderPackListing:size")
            }), (0, Gs.jsx)("dd", {
              children: Os("shaderPackListing:sizeValue", {
                kilobytes: String((0, Vs.G)(Cs.sourceBytes))
              })
            })]
          }), (0, Gs.jsxs)("div", {
            children: [(0, Gs.jsx)("dt", {
              children: Os("shaderPackListing:files")
            }), (0, Gs.jsx)("dd", {
              children: Cs.fileCount
            })]
          })]
        })]
      })
    }

    function kC(ss) {
      let {
        label: Cs,
        time: ts,
        now: ks
      } = ss;
      const {
        t: os,
        selectedLanguage: Es
      } = (0, As.F)(), Ps = new Date(ts);
      let zs = Ps.toLocaleDateString();
      if (ks - ts <= 30 * Os.h) {
        const ss = (0, As.q)(Es.code, "shaderPackListing:timeAgo");
        zs = os("shaderPackListing:timeAgo", {
          time: (0, Os.nb)(ss, ts, ks)
        })
      }
      return (0, Gs.jsx)(Ds.g, {
        tooltipInner: Ps.toLocaleString(),
        children: (0, Gs.jsxs)("div", {
          children: [(0, Gs.jsx)("dt", {
            children: Cs
          }), (0, Gs.jsx)("dd", {
            children: zs
          })]
        })
      })
    }
  },
  8494: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(1516);

    function Os(ss) {
      let {
        item: Cs,
        className: ts
      } = ss;
      const {
        t: ks
      } = (0, Es.F)();
      return null === Cs.renderId || Cs.previewsOutdated ? (0, Ps.jsx)("div", {
        className: os()("ShaderPackPreviewsNotice", ts),
        children: (0, Ps.jsx)("span", {
          children: ks(null === Cs.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8512: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(8486),
      Ps = ts(1428),
      Os = ts(8484),
      zs = ts(1516);

    function hs(ss) {
      let {
        selected: Cs,
        onSelect: ts,
        imageUrl: ks
      } = ss;
      const {
        t: hs
      } = (0, Ps.F)();
      return (0, zs.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Es.I.map((ss => {
          const Es = ks(ss);
          return (0, zs.jsxs)("button", {
            type: "button",
            "aria-pressed": ss === Cs,
            className: os()("ShaderPackViewOption", {
              Selected: ss === Cs
            }),
            onClick: () => {
              ts(ss)
            },
            children: [null !== Es && (0, zs.jsx)("img", {
              src: Es,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, zs.jsx)("span", {
              className: "SmallTextBold",
              children: hs(Os.V[ss])
            })]
          }, ss)
        }))
      })
    }
  },
  6905: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      h: () => Ps
    });
    var ks = ts(49);
    const os = new WeakMap,
      Es = ss => {
        var Cs;
        const ts = ss.closest("[data-pad-slider]");
        return ts && null !== (Cs = os.get(ts)) && void 0 !== Cs ? Cs : null
      },
      Ps = (ss, Cs) => {
        const ts = (0, ks.useRef)(Cs);
        ts.current = Cs, (0, ks.useEffect)((() => {
          if (ss.current) return ((ss, Cs) => (os.set(ss, Cs), () => {
            os.get(ss) === Cs && os.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              ts.current.adjust(ss)
            },
            setFraction: ss => {
              ts.current.setFraction(ss)
            },
            endDrag: () => {
              ts.current.endDrag()
            }
          })
        }), [ss])
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);