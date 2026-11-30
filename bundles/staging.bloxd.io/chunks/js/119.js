export const id = 119;
export const ids = [119];
export const modules = {
  6043: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => as
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(1500),
      Ks = fs(1491),
      ls = fs(5045),
      Fs = fs(128),
      vs = fs(5101),
      Us = fs(5080),
      Hs = fs(1357);

    function as(ss) {
      let {
        game: Qs
      } = ss;
      const fs = (0, Fs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Ts = (0, vs.d)(Qs, fs),
        as = (0, ls.i)(Ts),
        Bs = void 0 !== as.blurhash;
      return (0, Hs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [as.isLoading && !Bs && (0, Hs.jsx)(Ks.c, {
          loaderType: "Secondary"
        }), !as.failed && (null !== as.src || Bs) && (0, Hs.jsx)("div", {
          className: ws()("SchematicImage", Us.f, {
            SchematicImageFadeIn: as.fadeIn && !Bs
          }),
          style: (0, Us.d)(as),
          children: (0, Hs.jsx)(Us.b, {
            image: as
          })
        }), as.failed && (0, Hs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hs.jsx)(Ds.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6155: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(6099),
      ls = fs(1491),
      Fs = fs(1260),
      vs = fs(4608),
      Us = fs(4750),
      Hs = fs(1500),
      as = fs(4615),
      Bs = fs(6162),
      Os = fs(6177),
      As = fs(1357);

    function Ms(ss) {
      let {
        folderName: Qs,
        onTexturePackUpdated: ws,
        disabled: Ms = !1,
        maxFileSizeMb: ys,
        packOwner: es
      } = ss;
      const {
        t: ns
      } = (0, Fs.D)(), [Ns, cs] = (0, Ts.useState)(!1), [Gs, Cs] = (0, Ts.useState)(null), [ks, hs] = (0, Ts.useState)(null), Zs = (0, Ts.useRef)(null);
      async function Ls(ss) {
        cs(!0);
        try {
          const Qs = await (0, vs.m)(ss);
          if ("customGame" === es && (0, Us.k)(Qs)) return void Cs(ns(Us.b));
          if (void 0 !== ys) {
            const ss = JSON.stringify(Qs).length / 1048576;
            if (ss > ys) return void Cs(ns("customTexturePack:packTooBig", {
              size: ss.toFixed(1),
              max: ys
            }))
          }
          Cs(null), hs(null), ws(Qs), Zs.current = Qs,
            function(ss, Qs) {
              const Ts = ss.modelOverrides;
              Ts && Promise.all([fs.e(238), fs.e(237)]).then((() => fs(35880))).then((fs => {
                let {
                  packDisplayName: ws,
                  refusedPackModels: Ds,
                  packModelSummary: Ks
                } = fs;
                const ls = ws(ss.metaData);
                Qs(Ks(ls, Ds(ls, Ts, !1)))
              })).catch((ss => {
                console.error("Checking the texture pack's models failed:", ss)
              }))
            }(Qs, (ss => {
              Zs.current === Qs && hs(ss)
            }))
        } catch (Qs) {
          if (Qs instanceof as.b) {
            const ss = "customTexturePack:invalidPack" !== Qs.translationKey || (0, Os.e)() ? Qs.translationKey : "customTexturePack:invalidPackZip";
            Cs((0, Bs.g)(ns, ss, Qs.params))
          } else console.error("Couldn't read the texture pack", Qs), Cs(ns("customTexturePack:errorTitle"))
        } finally {
          cs(!1)
        }
      }
      const {
        getRootProps: ds,
        getInputProps: ts,
        isDragActive: rs,
        open: us
      } = (0, Ks.b)({
        onDrop: Ls,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ms
      });
      return (0, As.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, As.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [ns("settingsMenu:customTextureWarning"), ".", (0, As.jsx)("br", {}), ns("settingsMenu:viewDocumentation"), ":", " ", (0, As.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Gs && (0, As.jsxs)("div", {
          className: "CustomTextureError",
          children: [ns("general:error"), ": ", Gs]
        }), ks && (0, As.jsx)("div", {
          className: "CustomTextureError",
          children: ks
        }), (0, As.jsxs)("div", {
          ...ds({
            className: Ds()("CustomTextureFolderUpload", {
              ActiveDrag: rs,
              Disabled: Ms
            })
          }),
          children: [(0, As.jsx)("input", {
            ...ts({
              webkitdirectory: "true"
            })
          }), Ns && (0, As.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, As.jsx)(ls.c, {})
          }), !Ns && !rs && Qs && (0, As.jsxs)(As.Fragment, {
            children: [(0, As.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, As.jsx)(Hs.e, {
                name: "folder-image"
              })
            }), (0, As.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Qs
            })]
          }), !Ns && (rs || !Qs) && (0, As.jsxs)(As.Fragment, {
            children: [(0, As.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, As.jsx)(Hs.e, {
                name: "up-from-bracket"
              })
            }), (0, As.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: ns((0, Os.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Ns && (0, As.jsx)(Os.b, {
            disabled: Ms,
            openFolderPicker: us,
            onFiles: ss => {
              Ls(ss)
            }
          })]
        })]
      })
    }
  },
  6177: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      e: () => vs
    });
    var Ts = fs(53),
      ws = fs(1602),
      Ds = fs(1260),
      Ks = fs(101),
      ls = fs(4567),
      Fs = fs(1357);

    function vs() {
      return !(0, Ks.isMobile)()
    }

    function Us(ss) {
      let {
        disabled: Qs,
        openFolderPicker: fs,
        onFiles: Ks
      } = ss;
      const {
        t: Us
      } = (0, Ds.D)(), Hs = (0, Ts.useRef)(null);
      return (0, Fs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Fs.jsx)("input", {
          ref: Hs,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const Qs = Array.from(ss.target.files);
            ss.target.value = "", Ks(Qs)
          }
        }), vs() && (0, Fs.jsx)(ws.h, {
          disabled: Qs,
          onClick: fs,
          children: Us("general:chooseFolder")
        }), (0, Fs.jsx)(ws.h, {
          disabled: Qs,
          onClick: () => {
            (0, ls.f)(Hs.current)
          },
          children: Us("general:chooseZip")
        })]
      })
    }
  },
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
  6121: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ms,
      e: () => ys
    });
    var Ts = fs(4608),
      ws = fs(2385),
      Ds = fs(53),
      Ks = fs(1165),
      ls = fs.n(Ks),
      Fs = fs(1491),
      vs = fs(4600),
      Us = fs(1521),
      Hs = fs(6123),
      as = fs(6155),
      Bs = fs(676),
      Os = fs(6179),
      As = fs(1357);

    function Ms(ss) {
      var Qs;
      let {
        setApplySettingsCallback: fs
      } = ss;
      const [, Ks] = (0, Ds.useReducer)((ss => ss + 1), 0), ls = (0, Ds.useRef)(!1), Fs = (0, Ds.useRef)(null);

      function Ms(ss, Qs) {
        vs.d.setFromJson(ss, "player");
        const Ts = vs.d.saveTexturePack();
        if (Bs.G) {
          const ss = vs.d.toJson();
          Ts.then((Qs => {
            Qs && (0, Os.d)(ss)
          }))
        } else ls.current ||= Qs, Fs.current !== vs.d.getId() || vs.d.getId() === ws.p.CUSTOM && ls.current ? fs((() => Hs.h)) : fs(null);
        Ks()
      }
      async function es(ss) {
        if (vs.d.getId() !== ss.metaData.id) {
          if (vs.d.getId() === ws.p.CUSTOM && vs.d.getFromFolderName()) {
            const ss = Us.NotificationProvider.showPromptPopup({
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
          Ms(ss, !1)
        }
      }(0, Ds.useEffect)((() => {
        Fs.current = vs.d.getId()
      }), []);
      const ns = Ts.e,
        Ns = [ns, ...Object.values(ws.p).filter((ss => ss !== ns))];
      return (0, As.jsx)(As.Fragment, {
        children: (0, As.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, As.jsx)("div", {
            className: "TexturePackList",
            children: Ns.map((ss => (0, As.jsx)(ys, {
              id: ss,
              isSelected: ss === vs.d.getId(),
              setSelected: es
            }, ss)))
          }), vs.d.getId() === ws.p.CUSTOM && (0, As.jsx)(as.c, {
            folderName: null !== (Qs = vs.d.getFromFolderName()) && void 0 !== Qs ? Qs : null,
            onTexturePackUpdated: function(ss) {
              Ms(ss, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function ys(ss) {
      let {
        id: Qs,
        isSelected: fs,
        setSelected: Ks,
        disabled: vs = !1
      } = ss;
      const [Us, Hs] = (0, Ds.useState)(!0), [as, Bs] = (0, Ds.useState)(""), [Os, Ms] = (0, Ds.useState)(""), [ys, es] = (0, Ds.useState)(""), ns = (0, Ds.useRef)({});
      return (0, Ds.useEffect)((() => {
        (0, Ts.l)(Qs).then((ss => {
          var Qs;
          ss && (ns.current = ss, Hs(!1), Bs(ns.current.metaData.name), Ms(ns.current.metaData.author), es(null !== (Qs = ns.current.metaData.previewImage) && void 0 !== Qs ? Qs : ""))
        })).catch((ss => {
          console.warn(`Failed to fetch texture pack ${Qs}`, ss)
        }))
      }), [Qs]), (0, As.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": vs || void 0,
        className: ls()("TexturePack", {
          Selected: fs,
          Custom: Qs === ws.p.CUSTOM,
          Disabled: vs
        }),
        onClick: () => {
          Us || vs || Ks(ns.current)
        },
        children: [(0, As.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: ys ? `url(${ys})` : void 0
          }
        }), Us && (0, As.jsx)("div", {
          className: "TexturePackName",
          children: (0, As.jsx)(Fs.c, {})
        }), !Us && as && (0, As.jsx)("div", {
          className: "TexturePackName",
          children: as
        }), !Us && Os && (0, As.jsx)("div", {
          className: "TexturePackAuthor",
          children: Os
        })]
      })
    }
  },
  6162: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      d: () => Ks,
      g: () => Ds
    });
    var Ts = fs(6171);
    const ws = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function Ds(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ts = {};
      for (const ws in fs) Ts[ws] = `\0${ws}\0`;
      return ss(Qs, Ts).replace(/\0(\w+)\0/g, ((ss, Qs) => fs[Qs]))
    }

    function Ks(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function ls(ss) {
      const Qs = new Map(ss.map((ss => [Fs(ss).join("."), ss])));
      if (0 === Qs.size) return [];
      const fs = Us([...Qs.values()]);
      return 0 === fs[0].length ? [] : fs
    }

    function Fs(ss) {
      return ws.map((Qs => Qs(ss)))
    }
    const vs = ws.map((ss => new Set(Ts.e.map(ss)).size));

    function Us(ss) {
      const Qs = ws.map((Qs => new Set(ss.map(Qs)))),
        fs = Qs.reduce(((ss, Qs) => ss * Qs.size), 1),
        Ts = Qs.every(((ss, Qs) => 1 === ss.size || ss.size === vs[Qs]));
      if (fs === ss.length && Ts) return [ws.filter(((ss, fs) => 1 === Qs[fs].size)).map((Qs => Qs(ss[0])))];
      let Ds = null;
      for (let Ks = 0; Ks < ws.length; Ks++) {
        if (1 === Qs[Ks].size) continue;
        const fs = Hs(ss, ws[Ks]).flatMap(Us);
        (null === Ds || fs.length < Ds.length) && (Ds = fs)
      }
      return Ds
    }

    function Hs(ss, Qs) {
      const fs = new Map;
      for (const ws of ss) {
        var Ts;
        const ss = Qs(ws);
        fs.set(ss, [...null !== (Ts = fs.get(ss)) && void 0 !== Ts ? Ts : [], ws])
      }
      return [...fs.values()]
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
  6171: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts.l,
      e: () => ws,
      h: () => Ts.r
    });
    var Ts = fs(6175);
    const ws = [!1, !0].flatMap((ss => ["terrain", "liquid", "model"].map((Qs => ({
      strict: ss,
      program: Qs
    })))))
  },
  6181: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return ws(ss, Qs)
    }

    function ws(ss, Qs) {
      if (ss === Qs) return !0;
      if ("object" !== typeof ss || "object" !== typeof Qs || null === ss || null === Qs || Array.isArray(ss) !== Array.isArray(Qs)) return !1;
      const fs = ss,
        Ts = Qs,
        Ds = Object.keys(fs);
      return Ds.length === Object.keys(Ts).length && Ds.every((ss => Object.prototype.hasOwnProperty.call(Ts, ss) && ws(fs[ss], Ts[ss])))
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  6179: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks,
      g: () => ls
    });
    var Ts = fs(2385),
      ws = fs(6181);
    let Ds = null;

    function Ks(ss) {
      Ds = {
        pack: ss.metaData.id === Ts.b ? null : ss
      }
    }

    function ls(ss) {
      return !(null === Ds || !(0, ws.d)(Ds.pack, ss)) && (Ds = null, !0)
    }
  },
  6175: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      i: () => Ks,
      l: () => Ts,
      m: () => As,
      o: () => Hs,
      r: () => ws,
      u: () => Ds,
      v: () => vs,
      x: () => Us,
      y: () => as
    });
    const Ts = 5;

    function ws(ss) {
      return ss === Ts
    }

    function Ds(ss) {
      return [...ss.features]
    }
    const Ks = 262144,
      ls = 256,
      Fs = 256;

    function vs(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return "The pack has no files.";
      const Qs = [];
      for (const [fs, Ts] of Object.entries(ss)) {
        if ("string" !== typeof Ts) return `${fs} isn't text.`;
        Qs.push({
          path: fs,
          source: Ts
        })
      }
      return Qs.sort(((ss, Qs) => Hs(ss.path, Qs.path))),
        function(ss) {
          if (0 === ss.length) return "The pack has no .wgsl files.";
          if (ss.length > ls) return `The pack has more than ${ls} .wgsl files.`;
          const Qs = new Set;
          for (const {
              path: fs
            }
            of ss) {
            const ss = Bs(fs);
            if (null !== ss) return ss;
            if (Qs.has(fs)) return `The pack has two files at ${fs}.`;
            Qs.add(fs)
          }
          return as(ss) > Ks ? `The pack's .wgsl files are over ${Ks/1024} KB in total.` : null
        }(Qs) ?? Qs
    }

    function Us(ss) {
      const Qs = {};
      for (const fs of ss) Qs[fs.path] = fs.source;
      return Qs
    }

    function Hs(ss, Qs) {
      return ss < Qs ? -1 : ss > Qs ? 1 : 0
    }

    function as(ss) {
      const Qs = new TextEncoder;
      let fs = 0;
      for (const {
          source: Ts
        }
        of ss) fs += Qs.encode(Ts).byteLength;
      return fs
    }

    function Bs(ss) {
      if (!ss.toLowerCase().endsWith(".wgsl")) return `${ss} isn't a .wgsl file.`;
      if (ss.length > Fs) return `A file path is over ${Fs} characters.`;
      if (ss.includes("\\") || /[\u0000-\u001f]/.test(ss)) return `${ss} isn't a valid file path.`;
      return ss.split("/").some((ss => "" === ss || "." === ss || ".." === ss)) ? `${ss} isn't a valid file path.` : null
    }
    const Os = /^(.*)\[rot\[([1-4])$/;

    function As(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Ts = new Map;
      Qs.forEach(((ss, Qs) => {
        let {
          numAnimStates: fs,
          animStartIdx: ws
        } = ss;
        for (let Ds = 1; Ds < fs; Ds++) Ts.set(ws + Ds - 1, Qs)
      }));
      const ws = Object.entries(ss),
        Ds = new Map;
      for (const [As, Ms] of ws) {
        const ss = Os.exec(As);
        "1" === ss?.[2] && Ds.set(ss[1], Ms + 1)
      }
      const Ks = ss => {
          const Qs = Os.exec(ss);
          return Qs && Ds.has(Qs[1]) ? {
            root: Qs[1],
            rotation: Number(Qs[2]) - 1
          } : null
        },
        ls = new Set(ws.map((ss => {
          let [Qs] = ss;
          return Ks(Qs)?.root ?? Qs
        }))),
        Fs = (ss, fs) => {
          const Ts = ss.replace(/_?0$/, "");
          return (Qs[fs]?.numAnimStates ?? 0) > 1 && !ls.has(Ts) ? Ts : ss
        },
        vs = new Map;
      for (const [Os, As] of ws) vs.set(As, Fs(Ks(Os)?.root ?? Os, As));
      const Us = ws.reduce(((ss, Qs) => {
          let [, fs] = Qs;
          return Math.max(ss, fs + 1)
        }), 0),
        Hs = Array.from({
          length: Us
        }, ((ss, Qs) => ({
          id: Qs + 1,
          rotation: 0
        }))),
        as = new Map,
        Bs = new Map;
      for (const [Os, As] of ws) {
        const ss = Ks(Os),
          Qs = Ts.get(As);
        if (void 0 !== Qs) {
          const fs = vs.get(Qs);
          Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "frame"
          }), ss && !Bs.has(ss.root) && Bs.set(ss.root, {
            name: ss.root,
            texture: fs,
            kind: "frame"
          });
          continue
        }
        const fs = vs.get(As),
          ws = ss?.root ?? Os;
        if (fs !== ws && Bs.set(ws, {
            name: ws,
            texture: fs,
            kind: "frame"
          }), ss) {
          const Qs = Ds.get(ss.root);
          Hs[As] = {
            id: Qs,
            rotation: ss.rotation
          }, as.set(fs, Qs), Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "rotation"
          })
        } else as.set(fs, As + 1)
      }
      for (const Os of as.keys()) Bs.delete(Os);
      for (const [Os, As] of fs) {
        const ss = as.get(As);
        void 0 === ss || as.has(Os) || (as.set(Os, ss), Bs.delete(Os))
      }
      return {
        named: [...as].sort(((ss, Qs) => {
          let [fs] = ss, [Ts] = Qs;
          return fs < Ts ? -1 : fs > Ts ? 1 : 0
        })).map((ss => {
          let [Qs, fs] = ss;
          return {
            name: Qs,
            id: fs
          }
        })),
        aliases: [...Bs.values()],
        layers: Hs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);