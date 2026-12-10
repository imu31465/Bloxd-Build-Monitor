export const id = 131;
export const ids = [131];
export const modules = {
  7185: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1656),
      Es = Gs(1749),
      Ks = Gs(4630),
      bs = Gs(763),
      os = Gs(4592),
      Zs = Gs(5881),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        game: ws
      } = ss;
      const Gs = (0, bs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        us = (0, os.f)(ws, Gs),
        Ps = (0, Ks.h)(us),
        xs = void 0 !== Ps.blurhash;
      return (0, Us.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ps.isLoading && !xs && (0, Us.jsx)(Es.d, {
          loaderType: "Secondary"
        }), !Ps.failed && (null !== Ps.src || xs) && (0, Us.jsx)("div", {
          className: ns()("SchematicImage", Zs.g, {
            SchematicImageFadeIn: Ps.fadeIn && !xs
          }),
          style: (0, Zs.e)(Ps),
          children: (0, Us.jsx)(Zs.d, {
            image: Ps
          })
        }), Ps.failed && (0, Us.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Us.jsx)(cs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7308: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(7242),
      Ks = Gs(1749),
      bs = Gs(1389),
      os = Gs(5498),
      Zs = Gs(5636),
      Us = Gs(1656),
      Ps = Gs(5506),
      xs = Gs(7314),
      qs = Gs(7322),
      ks = Gs(1481);

    function Qs(ss) {
      let {
        folderName: ws,
        onTexturePackUpdated: ns,
        disabled: Qs = !1,
        maxFileSizeMb: Ms,
        packOwner: ls
      } = ss;
      const {
        t: Cs
      } = (0, bs.B)(), [ms, gs] = (0, us.useState)(!1), [rs, Ds] = (0, us.useState)(null), [ys, Fs] = (0, us.useState)(null), zs = (0, us.useRef)(null);
      async function Os(ss) {
        gs(!0);
        try {
          const ws = await (0, os.o)(ss);
          if ("customGame" === ls && (0, Zs.h)(ws)) return void Ds(Cs(Zs.c));
          if (void 0 !== Ms) {
            const ss = JSON.stringify(ws).length / 1048576;
            if (ss > Ms) return void Ds(Cs("customTexturePack:packTooBig", {
              size: ss.toFixed(1),
              max: Ms
            }))
          }
          Ds(null), Fs(null), ns(ws), zs.current = ws,
            function(ss, ws) {
              const us = ss.modelOverrides;
              us && Promise.all([Gs.e(267), Gs.e(266)]).then((() => Gs(37551))).then((Gs => {
                let {
                  packDisplayName: ns,
                  refusedPackModels: cs,
                  packModelSummary: Es
                } = Gs;
                const Ks = ns(ss.metaData);
                ws(Es(Ks, cs(Ks, us, !1)))
              })).catch((ss => {
                console.error("Checking the texture pack's models failed:", ss)
              }))
            }(ws, (ss => {
              zs.current === ws && Fs(ss)
            }))
        } catch (ws) {
          if (ws instanceof Ps.e) {
            const ss = "customTexturePack:invalidPack" !== ws.translationKey || (0, qs.e)() ? ws.translationKey : "customTexturePack:invalidPackZip";
            Ds((0, xs.k)(Cs, ss, ws.params))
          } else console.error("Couldn't read the texture pack", ws), Ds(Cs("customTexturePack:errorTitle"))
        } finally {
          gs(!1)
        }
      }
      const {
        getRootProps: Is,
        getInputProps: es,
        isDragActive: Bs,
        open: Hs
      } = (0, Es.c)({
        onDrop: Os,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Qs
      });
      return (0, ks.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, ks.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Cs("settingsMenu:customTextureWarning"), ".", (0, ks.jsx)("br", {}), Cs("settingsMenu:viewDocumentation"), ":", " ", (0, ks.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), rs && (0, ks.jsxs)("div", {
          className: "CustomTextureError",
          children: [Cs("general:error"), ": ", rs]
        }), ys && (0, ks.jsx)("div", {
          className: "CustomTextureError",
          children: ys
        }), (0, ks.jsxs)("div", {
          ...Is({
            className: cs()("CustomTextureFolderUpload", {
              ActiveDrag: Bs,
              Disabled: Qs
            })
          }),
          children: [(0, ks.jsx)("input", {
            ...es({
              webkitdirectory: "true"
            })
          }), ms && (0, ks.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, ks.jsx)(Ks.d, {})
          }), !ms && !Bs && ws && (0, ks.jsxs)(ks.Fragment, {
            children: [(0, ks.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, ks.jsx)(Us.e, {
                name: "folder-image"
              })
            }), (0, ks.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ws
            })]
          }), !ms && (Bs || !ws) && (0, ks.jsxs)(ks.Fragment, {
            children: [(0, ks.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, ks.jsx)(Us.e, {
                name: "up-from-bracket"
              })
            }), (0, ks.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Cs((0, qs.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !ms && (0, ks.jsx)(qs.d, {
            disabled: Qs,
            openFolderPicker: Hs,
            onFiles: ss => {
              Os(ss)
            }
          })]
        })]
      })
    }
  },
  7322: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      e: () => os
    });
    var us = Gs(67),
      ns = Gs(1733),
      cs = Gs(1389),
      Es = Gs(100),
      Ks = Gs(5461),
      bs = Gs(1481);

    function os() {
      return !(0, Es.isMobile)()
    }

    function Zs(ss) {
      let {
        disabled: ws,
        openFolderPicker: Gs,
        onFiles: Es
      } = ss;
      const {
        t: Zs
      } = (0, cs.B)(), Us = (0, us.useRef)(null);
      return (0, bs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, bs.jsx)("input", {
          ref: Us,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const ws = Array.from(ss.target.files);
            ss.target.value = "", Es(ws)
          }
        }), os() && (0, bs.jsx)(ns.h, {
          disabled: ws,
          onClick: Gs,
          children: Zs("general:chooseFolder")
        }), (0, bs.jsx)(ns.h, {
          disabled: ws,
          onClick: () => {
            (0, Ks.f)(Us.current)
          },
          children: Zs("general:chooseZip")
        })]
      })
    }
  },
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
  7270: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Qs,
      h: () => Ms
    });
    var us = Gs(5498),
      ns = Gs(2667),
      cs = Gs(67),
      Es = Gs(1294),
      Ks = Gs.n(Es),
      bs = Gs(1749),
      os = Gs(5490),
      Zs = Gs(1618),
      Us = Gs(7275),
      Ps = Gs(7308),
      xs = Gs(987),
      qs = Gs(7324),
      ks = Gs(1481);

    function Qs(ss) {
      var ws;
      let {
        setApplySettingsCallback: Gs
      } = ss;
      const [, Es] = (0, cs.useReducer)((ss => ss + 1), 0), Ks = (0, cs.useRef)(!1), bs = (0, cs.useRef)(null);

      function Qs(ss, ws) {
        os.c.setFromJson(ss, "player");
        const us = os.c.saveTexturePack();
        if (xs.B) {
          const ss = os.c.toJson();
          us.then((ws => {
            ws && (0, qs.e)(ss)
          }))
        } else Ks.current ||= ws, bs.current !== os.c.getId() || os.c.getId() === ns.r.CUSTOM && Ks.current ? Gs((() => Us.n)) : Gs(null);
        Es()
      }
      async function ls(ss) {
        if (os.c.getId() !== ss.metaData.id) {
          if (os.c.getId() === ns.r.CUSTOM && os.c.getFromFolderName()) {
            const ss = Zs.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ss.getResult()) return
          }
          Qs(ss, !1)
        }
      }(0, cs.useEffect)((() => {
        bs.current = os.c.getId()
      }), []);
      const Cs = us.b,
        ms = [Cs, ...Object.values(ns.r).filter((ss => ss !== Cs))];
      return (0, ks.jsx)(ks.Fragment, {
        children: (0, ks.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, ks.jsx)("div", {
            className: "TexturePackList",
            children: ms.map((ss => (0, ks.jsx)(Ms, {
              id: ss,
              isSelected: ss === os.c.getId(),
              setSelected: ls
            }, ss)))
          }), os.c.getId() === ns.r.CUSTOM && (0, ks.jsx)(Ps.d, {
            folderName: null !== (ws = os.c.getFromFolderName()) && void 0 !== ws ? ws : null,
            onTexturePackUpdated: function(ss) {
              Qs(ss, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Ms(ss) {
      let {
        id: ws,
        isSelected: Gs,
        setSelected: Es,
        disabled: os = !1
      } = ss;
      const [Zs, Us] = (0, cs.useState)(!0), [Ps, xs] = (0, cs.useState)(""), [qs, Qs] = (0, cs.useState)(""), [Ms, ls] = (0, cs.useState)(""), Cs = (0, cs.useRef)({});
      return (0, cs.useEffect)((() => {
        (0, us.k)(ws).then((ss => {
          var ws;
          ss && (Cs.current = ss, Us(!1), xs(Cs.current.metaData.name), Qs(Cs.current.metaData.author), ls(null !== (ws = Cs.current.metaData.previewImage) && void 0 !== ws ? ws : ""))
        })).catch((ss => {
          console.warn(`Failed to fetch texture pack ${ws}`, ss)
        }))
      }), [ws]), (0, ks.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": os || void 0,
        className: Ks()("TexturePack", {
          Selected: Gs,
          Custom: ws === ns.r.CUSTOM,
          Disabled: os
        }),
        onClick: () => {
          Zs || os || Es(Cs.current)
        },
        children: [(0, ks.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Ms ? `url(${Ms})` : void 0
          }
        }), Zs && (0, ks.jsx)("div", {
          className: "TexturePackName",
          children: (0, ks.jsx)(bs.d, {})
        }), !Zs && Ps && (0, ks.jsx)("div", {
          className: "TexturePackName",
          children: Ps
        }), !Zs && qs && (0, ks.jsx)("div", {
          className: "TexturePackAuthor",
          children: qs
        })]
      })
    }
  },
  7314: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      h: () => Es,
      k: () => cs
    });
    var us = Gs(5165);
    const ns = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function cs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const us = {};
      for (const ns in Gs) us[ns] = `\0${ns}\0`;
      return ss(ws, us).replace(/\0(\w+)\0/g, ((ss, ws) => Gs[ws]))
    }

    function Es(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function Ks(ss) {
      const ws = new Map(ss.map((ss => [bs(ss).join("."), ss])));
      if (0 === ws.size) return [];
      const Gs = Zs([...ws.values()]);
      return 0 === Gs[0].length ? [] : Gs
    }

    function bs(ss) {
      return ns.map((ws => ws(ss)))
    }
    const os = ns.map((ss => new Set(us.h.map(ss)).size));

    function Zs(ss) {
      const ws = ns.map((ws => new Set(ss.map(ws)))),
        Gs = ws.reduce(((ss, ws) => ss * ws.size), 1),
        us = ws.every(((ss, ws) => 1 === ss.size || ss.size === os[ws]));
      if (Gs === ss.length && us) return [ns.filter(((ss, Gs) => 1 === ws[Gs].size)).map((ws => ws(ss[0])))];
      let cs = null;
      for (let Es = 0; Es < ns.length; Es++) {
        if (1 === ws[Es].size) continue;
        const Gs = Us(ss, ns[Es]).flatMap(Zs);
        (null === cs || Gs.length < cs.length) && (cs = Gs)
      }
      return cs
    }

    function Us(ss, ws) {
      const Gs = new Map;
      for (const ns of ss) {
        var us;
        const ss = ws(ns);
        Gs.set(ss, [...null !== (us = Gs.get(ss)) && void 0 !== us ? us : [], ns])
      }
      return [...Gs.values()]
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
  },
  7326: (ss, ws, Gs) => {
    function us(ss, ws) {
      return Es(ss, ws)
    }

    function ns(ss, ws) {
      return Es(cs(ss), cs(ws))
    }

    function cs(ss) {
      var ws, Gs, us, ns, cs;
      return {
        textureOverrides: null !== (ws = ss.textureOverrides) && void 0 !== ws ? ws : {},
        modelOverrides: null !== (Gs = ss.modelOverrides) && void 0 !== Gs ? Gs : {},
        skyBoxes: null !== (us = ss.skyBoxes) && void 0 !== us ? us : {},
        customCss: null !== (ns = ss.customCss) && void 0 !== ns ? ns : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (cs = ss.animations) && void 0 !== cs ? cs : {}
      }
    }

    function Es(ss, ws) {
      if (ss === ws) return !0;
      if ("object" !== typeof ss || "object" !== typeof ws || null === ss || null === ws || Array.isArray(ss) !== Array.isArray(ws)) return !1;
      const Gs = ss,
        us = ws,
        ns = Object.keys(Gs);
      return ns.length === Object.keys(us).length && ns.every((ss => Object.prototype.hasOwnProperty.call(us, ss) && Es(Gs[ss], us[ss])))
    }
    Gs.d(ws, {
      b: () => ns,
      f: () => us
    })
  },
  7324: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      i: () => Ks
    });
    var us = Gs(2667),
      ns = Gs(7326);
    let cs = null;

    function Es(ss) {
      cs = {
        pack: ss.metaData.id === us.e ? null : ss
      }
    }

    function Ks(ss) {
      return !(null === cs || !(0, ns.f)(cs.pack, ss)) && (cs = null, !0)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);