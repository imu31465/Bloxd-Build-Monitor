export const id = 127;
export const ids = [127];
export const modules = {
  6705: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1676),
      Ys = xs(1787),
      Xs = xs(5402),
      rs = xs(803),
      Es = xs(4400),
      qs = xs(5422),
      Ns = xs(1518);

    function Ks(ss) {
      let {
        game: ds
      } = ss;
      const xs = (0, rs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        fs = (0, Es.e)(ds, xs),
        Ks = (0, Xs.d)(fs),
        ws = void 0 !== Ks.blurhash;
      return (0, Ns.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ks.isLoading && !ws && (0, Ns.jsx)(Ys.d, {
          loaderType: "Secondary"
        }), !Ks.failed && (null !== Ks.src || ws) && (0, Ns.jsx)("div", {
          className: Bs()("SchematicImage", qs.m, {
            SchematicImageFadeIn: Ks.fadeIn && !ws
          }),
          style: (0, qs.i)(Ks),
          children: (0, Ns.jsx)(qs.e, {
            image: Ks
          })
        }), Ks.failed && (0, Ns.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ns.jsx)(Gs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6833: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Fs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(6764),
      Xs = xs(1787),
      rs = xs(1418),
      Es = xs(5051),
      qs = xs(5172),
      Ns = xs(1676),
      Ks = xs(5054),
      ws = xs(6841),
      Ls = xs(6843),
      Vs = xs(1518);

    function Fs(ss) {
      let {
        folderName: ds,
        onTexturePackUpdated: Bs,
        disabled: Fs = !1,
        maxFileSizeMb: is,
        packOwner: Os
      } = ss;
      const {
        t: ps
      } = (0, rs.I)(), [us, gs] = (0, fs.useState)(!1), [es, Rs] = (0, fs.useState)(null), [Ss, bs] = (0, fs.useState)(null), Ws = (0, fs.useRef)(null);
      async function cs(ss) {
        gs(!0);
        try {
          const ds = await (0, Es.u)(ss);
          if ("customGame" === Os && (0, qs.m)(ds)) return void Rs(ps(qs.d));
          if (void 0 !== is) {
            const ss = JSON.stringify(ds).length / 1048576;
            if (ss > is) return void Rs(ps("customTexturePack:packTooBig", {
              size: ss.toFixed(1),
              max: is
            }))
          }
          Rs(null), bs(null), Bs(ds), Ws.current = ds,
            function(ss, ds) {
              const fs = ss.modelOverrides;
              fs && Promise.all([xs.e(258), xs.e(257)]).then((() => xs(36898))).then((xs => {
                let {
                  packDisplayName: Bs,
                  refusedPackModels: Gs,
                  packModelSummary: Ys
                } = xs;
                const Xs = Bs(ss.metaData);
                ds(Ys(Xs, Gs(Xs, fs, !1)))
              })).catch((ss => {
                console.error("Checking the texture pack's models failed:", ss)
              }))
            }(ds, (ss => {
              Ws.current === ds && bs(ss)
            }))
        } catch (ds) {
          if (ds instanceof Ks.d) {
            const ss = "customTexturePack:invalidPack" !== ds.translationKey || (0, Ls.f)() ? ds.translationKey : "customTexturePack:invalidPackZip";
            Rs((0, ws.j)(ps, ss, ds.params))
          } else console.error("Couldn't read the texture pack", ds), Rs(ps("customTexturePack:errorTitle"))
        } finally {
          gs(!1)
        }
      }
      const {
        getRootProps: Hs,
        getInputProps: vs,
        isDragActive: Us,
        open: Ts
      } = (0, Ys.d)({
        onDrop: cs,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Fs
      });
      return (0, Vs.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Vs.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [ps("settingsMenu:customTextureWarning"), ".", (0, Vs.jsx)("br", {}), ps("settingsMenu:viewDocumentation"), ":", " ", (0, Vs.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), es && (0, Vs.jsxs)("div", {
          className: "CustomTextureError",
          children: [ps("general:error"), ": ", es]
        }), Ss && (0, Vs.jsx)("div", {
          className: "CustomTextureError",
          children: Ss
        }), (0, Vs.jsxs)("div", {
          ...Hs({
            className: Gs()("CustomTextureFolderUpload", {
              ActiveDrag: Us,
              Disabled: Fs
            })
          }),
          children: [(0, Vs.jsx)("input", {
            ...vs({
              webkitdirectory: "true"
            })
          }), us && (0, Vs.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Vs.jsx)(Xs.d, {})
          }), !us && !Us && ds && (0, Vs.jsxs)(Vs.Fragment, {
            children: [(0, Vs.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Vs.jsx)(Ns.e, {
                name: "folder-image"
              })
            }), (0, Vs.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ds
            })]
          }), !us && (Us || !ds) && (0, Vs.jsxs)(Vs.Fragment, {
            children: [(0, Vs.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Vs.jsx)(Ns.e, {
                name: "up-from-bracket"
              })
            }), (0, Vs.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: ps((0, Ls.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !us && (0, Vs.jsx)(Ls.b, {
            disabled: Fs,
            openFolderPicker: Ts,
            onFiles: ss => {
              cs(ss)
            }
          })]
        })]
      })
    }
  },
  6843: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      f: () => Es
    });
    var fs = xs(66),
      Bs = xs(1774),
      Gs = xs(1418),
      Ys = xs(117),
      Xs = xs(5027),
      rs = xs(1518);

    function Es() {
      return !(0, Ys.isMobile)()
    }

    function qs(ss) {
      let {
        disabled: ds,
        openFolderPicker: xs,
        onFiles: Ys
      } = ss;
      const {
        t: qs
      } = (0, Gs.I)(), Ns = (0, fs.useRef)(null);
      return (0, rs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rs.jsx)("input", {
          ref: Ns,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const ds = Array.from(ss.target.files);
            ss.target.value = "", Ys(ds)
          }
        }), Es() && (0, rs.jsx)(Bs.e, {
          disabled: ds,
          onClick: xs,
          children: qs("general:chooseFolder")
        }), (0, rs.jsx)(Bs.e, {
          disabled: ds,
          onClick: () => {
            (0, Xs.e)(Ns.current)
          },
          children: qs("general:chooseZip")
        })]
      })
    }
  },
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
  6790: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Fs,
      g: () => is
    });
    var fs = xs(5051),
      Bs = xs(2732),
      Gs = xs(66),
      Ys = xs(1311),
      Xs = xs.n(Ys),
      rs = xs(1787),
      Es = xs(5046),
      qs = xs(1636),
      Ns = xs(6799),
      Ks = xs(6833),
      ws = xs(1015),
      Ls = xs(6847),
      Vs = xs(1518);

    function Fs(ss) {
      var ds;
      let {
        setApplySettingsCallback: xs
      } = ss;
      const [, Ys] = (0, Gs.useReducer)((ss => ss + 1), 0), Xs = (0, Gs.useRef)(!1), rs = (0, Gs.useRef)(null);

      function Fs(ss, ds) {
        Es.c.setFromJson(ss, "player");
        const fs = Es.c.saveTexturePack();
        if (ws.D) {
          const ss = Es.c.toJson();
          fs.then((ds => {
            ds && (0, Ls.c)(ss)
          }))
        } else Xs.current ||= ds, rs.current !== Es.c.getId() || Es.c.getId() === Bs.m.CUSTOM && Xs.current ? xs((() => Ns.o)) : xs(null);
        Ys()
      }
      async function Os(ss) {
        if (Es.c.getId() !== ss.metaData.id) {
          if (Es.c.getId() === Bs.m.CUSTOM && Es.c.getFromFolderName()) {
            const ss = qs.NotificationProvider.showPromptPopup({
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
          Fs(ss, !1)
        }
      }(0, Gs.useEffect)((() => {
        rs.current = Es.c.getId()
      }), []);
      const ps = fs.e,
        us = [ps, ...Object.values(Bs.m).filter((ss => ss !== ps))];
      return (0, Vs.jsx)(Vs.Fragment, {
        children: (0, Vs.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Vs.jsx)("div", {
            className: "TexturePackList",
            children: us.map((ss => (0, Vs.jsx)(is, {
              id: ss,
              isSelected: ss === Es.c.getId(),
              setSelected: Os
            }, ss)))
          }), Es.c.getId() === Bs.m.CUSTOM && (0, Vs.jsx)(Ks.c, {
            folderName: null !== (ds = Es.c.getFromFolderName()) && void 0 !== ds ? ds : null,
            onTexturePackUpdated: function(ss) {
              Fs(ss, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function is(ss) {
      let {
        id: ds,
        isSelected: xs,
        setSelected: Ys,
        disabled: Es = !1
      } = ss;
      const [qs, Ns] = (0, Gs.useState)(!0), [Ks, ws] = (0, Gs.useState)(""), [Ls, Fs] = (0, Gs.useState)(""), [is, Os] = (0, Gs.useState)(""), ps = (0, Gs.useRef)({});
      return (0, Gs.useEffect)((() => {
        (0, fs.q)(ds).then((ss => {
          var ds;
          ss && (ps.current = ss, Ns(!1), ws(ps.current.metaData.name), Fs(ps.current.metaData.author), Os(null !== (ds = ps.current.metaData.previewImage) && void 0 !== ds ? ds : ""))
        })).catch((ss => {
          console.warn(`Failed to fetch texture pack ${ds}`, ss)
        }))
      }), [ds]), (0, Vs.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": Es || void 0,
        className: Xs()("TexturePack", {
          Selected: xs,
          Custom: ds === Bs.m.CUSTOM,
          Disabled: Es
        }),
        onClick: () => {
          qs || Es || Ys(ps.current)
        },
        children: [(0, Vs.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: is ? `url(${is})` : void 0
          }
        }), qs && (0, Vs.jsx)("div", {
          className: "TexturePackName",
          children: (0, Vs.jsx)(rs.d, {})
        }), !qs && Ks && (0, Vs.jsx)("div", {
          className: "TexturePackName",
          children: Ks
        }), !qs && Ls && (0, Vs.jsx)("div", {
          className: "TexturePackAuthor",
          children: Ls
        })]
      })
    }
  },
  6841: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      g: () => Ys,
      j: () => Gs
    });
    var fs = xs(4507);
    const Bs = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function Gs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fs = {};
      for (const Bs in xs) fs[Bs] = `\0${Bs}\0`;
      return ss(ds, fs).replace(/\0(\w+)\0/g, ((ss, ds) => xs[ds]))
    }

    function Ys(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function Xs(ss) {
      const ds = new Map(ss.map((ss => [rs(ss).join("."), ss])));
      if (0 === ds.size) return [];
      const xs = qs([...ds.values()]);
      return 0 === xs[0].length ? [] : xs
    }

    function rs(ss) {
      return Bs.map((ds => ds(ss)))
    }
    const Es = Bs.map((ss => new Set(fs.f.map(ss)).size));

    function qs(ss) {
      const ds = Bs.map((ds => new Set(ss.map(ds)))),
        xs = ds.reduce(((ss, ds) => ss * ds.size), 1),
        fs = ds.every(((ss, ds) => 1 === ss.size || ss.size === Es[ds]));
      if (xs === ss.length && fs) return [Bs.filter(((ss, xs) => 1 === ds[xs].size)).map((ds => ds(ss[0])))];
      let Gs = null;
      for (let Ys = 0; Ys < Bs.length; Ys++) {
        if (1 === ds[Ys].size) continue;
        const xs = Ns(ss, Bs[Ys]).flatMap(qs);
        (null === Gs || xs.length < Gs.length) && (Gs = xs)
      }
      return Gs
    }

    function Ns(ss, ds) {
      const xs = new Map;
      for (const Bs of ss) {
        var fs;
        const ss = ds(Bs);
        xs.set(ss, [...null !== (fs = xs.get(ss)) && void 0 !== fs ? fs : [], Bs])
      }
      return [...xs.values()]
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
  },
  6853: (ss, ds, xs) => {
    function fs(ss, ds) {
      return Ys(ss, ds)
    }

    function Bs(ss, ds) {
      return Ys(Gs(ss), Gs(ds))
    }

    function Gs(ss) {
      var ds, xs, fs, Bs, Gs;
      return {
        textureOverrides: null !== (ds = ss.textureOverrides) && void 0 !== ds ? ds : {},
        modelOverrides: null !== (xs = ss.modelOverrides) && void 0 !== xs ? xs : {},
        skyBoxes: null !== (fs = ss.skyBoxes) && void 0 !== fs ? fs : {},
        customCss: null !== (Bs = ss.customCss) && void 0 !== Bs ? Bs : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Gs = ss.animations) && void 0 !== Gs ? Gs : {}
      }
    }

    function Ys(ss, ds) {
      if (ss === ds) return !0;
      if ("object" !== typeof ss || "object" !== typeof ds || null === ss || null === ds || Array.isArray(ss) !== Array.isArray(ds)) return !1;
      const xs = ss,
        fs = ds,
        Bs = Object.keys(xs);
      return Bs.length === Object.keys(fs).length && Bs.every((ss => Object.prototype.hasOwnProperty.call(fs, ss) && Ys(xs[ss], fs[ss])))
    }
    xs.d(ds, {
      e: () => Bs,
      g: () => fs
    })
  },
  6847: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Xs
    });
    var fs = xs(2732),
      Bs = xs(6853);
    let Gs = null;

    function Ys(ss) {
      Gs = {
        pack: ss.metaData.id === fs.d ? null : ss
      }
    }

    function Xs(ss) {
      return !(null === Gs || !(0, Bs.g)(Gs.pack, ss)) && (Gs = null, !0)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);