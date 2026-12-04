export const id = 127;
export const ids = [127];
export const modules = {
  6597: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1713),
      bs = qs(1796),
      gs = qs(5353),
      vs = qs(830),
      Fs = qs(4367),
      zs = qs(5374),
      Xs = qs(1552);

    function ds(ss) {
      let {
        game: Ms
      } = ss;
      const qs = (0, vs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Ps = (0, Fs.e)(Ms, qs),
        ds = (0, gs.g)(Ps),
        os = void 0 !== ds.blurhash;
      return (0, Xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ds.isLoading && !os && (0, Xs.jsx)(bs.c, {
          loaderType: "Secondary"
        }), !ds.failed && (null !== ds.src || os) && (0, Xs.jsx)("div", {
          className: as()("SchematicImage", zs.l, {
            SchematicImageFadeIn: ds.fadeIn && !os
          }),
          style: (0, zs.i)(ds),
          children: (0, Xs.jsx)(zs.e, {
            image: ds
          })
        }), ds.failed && (0, Xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Xs.jsx)(Ys.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6746: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => is
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(6668),
      gs = qs(1796),
      vs = qs(1467),
      Fs = qs(4996),
      zs = qs(5131),
      Xs = qs(1713),
      ds = qs(5003),
      os = qs(6748),
      Bs = qs(6754),
      Os = qs(1552);

    function is(ss) {
      let {
        folderName: Ms,
        onTexturePackUpdated: as,
        disabled: is = !1,
        maxFileSizeMb: Ds,
        packOwner: ts
      } = ss;
      const {
        t: Gs
      } = (0, vs.H)(), [Zs, Us] = (0, Ps.useState)(!1), [Qs, Ws] = (0, Ps.useState)(null), [Es, cs] = (0, Ps.useState)(null), Ss = (0, Ps.useRef)(null);
      async function ps(ss) {
        Us(!0);
        try {
          const Ms = await (0, Fs.q)(ss);
          if ("customGame" === ts && (0, zs.h)(Ms)) return void Ws(Gs(zs.b));
          if (void 0 !== Ds) {
            const ss = JSON.stringify(Ms).length / 1048576;
            if (ss > Ds) return void Ws(Gs("customTexturePack:packTooBig", {
              size: ss.toFixed(1),
              max: Ds
            }))
          }
          Ws(null), cs(null), as(Ms), Ss.current = Ms,
            function(ss, Ms) {
              const Ps = ss.modelOverrides;
              Ps && Promise.all([qs.e(258), qs.e(257)]).then((() => qs(36633))).then((qs => {
                let {
                  packDisplayName: as,
                  refusedPackModels: Ys,
                  packModelSummary: bs
                } = qs;
                const gs = as(ss.metaData);
                Ms(bs(gs, Ys(gs, Ps, !1)))
              })).catch((ss => {
                console.error("Checking the texture pack's models failed:", ss)
              }))
            }(Ms, (ss => {
              Ss.current === Ms && cs(ss)
            }))
        } catch (Ms) {
          if (Ms instanceof ds.d) {
            const ss = "customTexturePack:invalidPack" !== Ms.translationKey || (0, Bs.d)() ? Ms.translationKey : "customTexturePack:invalidPackZip";
            Ws((0, os.h)(Gs, ss, Ms.params))
          } else console.error("Couldn't read the texture pack", Ms), Ws(Gs("customTexturePack:errorTitle"))
        } finally {
          Us(!1)
        }
      }
      const {
        getRootProps: Hs,
        getInputProps: Ks,
        isDragActive: ns,
        open: Is
      } = (0, bs.d)({
        onDrop: ps,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: is
      });
      return (0, Os.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Os.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Gs("settingsMenu:customTextureWarning"), ".", (0, Os.jsx)("br", {}), Gs("settingsMenu:viewDocumentation"), ":", " ", (0, Os.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Qs && (0, Os.jsxs)("div", {
          className: "CustomTextureError",
          children: [Gs("general:error"), ": ", Qs]
        }), Es && (0, Os.jsx)("div", {
          className: "CustomTextureError",
          children: Es
        }), (0, Os.jsxs)("div", {
          ...Hs({
            className: Ys()("CustomTextureFolderUpload", {
              ActiveDrag: ns,
              Disabled: is
            })
          }),
          children: [(0, Os.jsx)("input", {
            ...Ks({
              webkitdirectory: "true"
            })
          }), Zs && (0, Os.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Os.jsx)(gs.c, {})
          }), !Zs && !ns && Ms && (0, Os.jsxs)(Os.Fragment, {
            children: [(0, Os.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Os.jsx)(Xs.c, {
                name: "folder-image"
              })
            }), (0, Os.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Ms
            })]
          }), !Zs && (ns || !Ms) && (0, Os.jsxs)(Os.Fragment, {
            children: [(0, Os.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Os.jsx)(Xs.c, {
                name: "up-from-bracket"
              })
            }), (0, Os.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Gs((0, Bs.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Zs && (0, Os.jsx)(Bs.c, {
            disabled: is,
            openFolderPicker: Is,
            onFiles: ss => {
              ps(ss)
            }
          })]
        })]
      })
    }
  },
  6754: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      d: () => Fs
    });
    var Ps = qs(60),
      as = qs(1785),
      Ys = qs(1467),
      bs = qs(90),
      gs = qs(4962),
      vs = qs(1552);

    function Fs() {
      return !(0, bs.isMobile)()
    }

    function zs(ss) {
      let {
        disabled: Ms,
        openFolderPicker: qs,
        onFiles: bs
      } = ss;
      const {
        t: zs
      } = (0, Ys.H)(), Xs = (0, Ps.useRef)(null);
      return (0, vs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, vs.jsx)("input", {
          ref: Xs,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const Ms = Array.from(ss.target.files);
            ss.target.value = "", bs(Ms)
          }
        }), Fs() && (0, vs.jsx)(as.c, {
          disabled: Ms,
          onClick: qs,
          children: zs("general:chooseFolder")
        }), (0, vs.jsx)(as.c, {
          disabled: Ms,
          onClick: () => {
            (0, gs.g)(Xs.current)
          },
          children: zs("general:chooseZip")
        })]
      })
    }
  },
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
  6700: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => is,
      h: () => Ds
    });
    var Ps = qs(4996),
      as = qs(2713),
      Ys = qs(60),
      bs = qs(1345),
      gs = qs.n(bs),
      vs = qs(1796),
      Fs = qs(4989),
      zs = qs(1666),
      Xs = qs(6707),
      ds = qs(6746),
      os = qs(1048),
      Bs = qs(6762),
      Os = qs(1552);

    function is(ss) {
      var Ms;
      let {
        setApplySettingsCallback: qs
      } = ss;
      const [, bs] = (0, Ys.useReducer)((ss => ss + 1), 0), gs = (0, Ys.useRef)(!1), vs = (0, Ys.useRef)(null);

      function is(ss, Ms) {
        Fs.b.setFromJson(ss, "player");
        const Ps = Fs.b.saveTexturePack();
        if (os.J) {
          const ss = Fs.b.toJson();
          Ps.then((Ms => {
            Ms && (0, Bs.c)(ss)
          }))
        } else gs.current ||= Ms, vs.current !== Fs.b.getId() || Fs.b.getId() === as.l.CUSTOM && gs.current ? qs((() => Xs.h)) : qs(null);
        bs()
      }
      async function ts(ss) {
        if (Fs.b.getId() !== ss.metaData.id) {
          if (Fs.b.getId() === as.l.CUSTOM && Fs.b.getFromFolderName()) {
            const ss = zs.NotificationProvider.showPromptPopup({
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
          is(ss, !1)
        }
      }(0, Ys.useEffect)((() => {
        vs.current = Fs.b.getId()
      }), []);
      const Gs = Ps.c,
        Zs = [Gs, ...Object.values(as.l).filter((ss => ss !== Gs))];
      return (0, Os.jsx)(Os.Fragment, {
        children: (0, Os.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Os.jsx)("div", {
            className: "TexturePackList",
            children: Zs.map((ss => (0, Os.jsx)(Ds, {
              id: ss,
              isSelected: ss === Fs.b.getId(),
              setSelected: ts
            }, ss)))
          }), Fs.b.getId() === as.l.CUSTOM && (0, Os.jsx)(ds.e, {
            folderName: null !== (Ms = Fs.b.getFromFolderName()) && void 0 !== Ms ? Ms : null,
            onTexturePackUpdated: function(ss) {
              is(ss, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Ds(ss) {
      let {
        id: Ms,
        isSelected: qs,
        setSelected: bs,
        disabled: Fs = !1
      } = ss;
      const [zs, Xs] = (0, Ys.useState)(!0), [ds, os] = (0, Ys.useState)(""), [Bs, is] = (0, Ys.useState)(""), [Ds, ts] = (0, Ys.useState)(""), Gs = (0, Ys.useRef)({});
      return (0, Ys.useEffect)((() => {
        (0, Ps.p)(Ms).then((ss => {
          var Ms;
          ss && (Gs.current = ss, Xs(!1), os(Gs.current.metaData.name), is(Gs.current.metaData.author), ts(null !== (Ms = Gs.current.metaData.previewImage) && void 0 !== Ms ? Ms : ""))
        })).catch((ss => {
          console.warn(`Failed to fetch texture pack ${Ms}`, ss)
        }))
      }), [Ms]), (0, Os.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": Fs || void 0,
        className: gs()("TexturePack", {
          Selected: qs,
          Custom: Ms === as.l.CUSTOM,
          Disabled: Fs
        }),
        onClick: () => {
          zs || Fs || bs(Gs.current)
        },
        children: [(0, Os.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Ds ? `url(${Ds})` : void 0
          }
        }), zs && (0, Os.jsx)("div", {
          className: "TexturePackName",
          children: (0, Os.jsx)(vs.c, {})
        }), !zs && ds && (0, Os.jsx)("div", {
          className: "TexturePackName",
          children: ds
        }), !zs && Bs && (0, Os.jsx)("div", {
          className: "TexturePackAuthor",
          children: Bs
        })]
      })
    }
  },
  6748: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => bs,
      h: () => Ys
    });
    var Ps = qs(4464);
    const as = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function Ys(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ps = {};
      for (const as in qs) Ps[as] = `\0${as}\0`;
      return ss(Ms, Ps).replace(/\0(\w+)\0/g, ((ss, Ms) => qs[Ms]))
    }

    function bs(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function gs(ss) {
      const Ms = new Map(ss.map((ss => [vs(ss).join("."), ss])));
      if (0 === Ms.size) return [];
      const qs = zs([...Ms.values()]);
      return 0 === qs[0].length ? [] : qs
    }

    function vs(ss) {
      return as.map((Ms => Ms(ss)))
    }
    const Fs = as.map((ss => new Set(Ps.f.map(ss)).size));

    function zs(ss) {
      const Ms = as.map((Ms => new Set(ss.map(Ms)))),
        qs = Ms.reduce(((ss, Ms) => ss * Ms.size), 1),
        Ps = Ms.every(((ss, Ms) => 1 === ss.size || ss.size === Fs[Ms]));
      if (qs === ss.length && Ps) return [as.filter(((ss, qs) => 1 === Ms[qs].size)).map((Ms => Ms(ss[0])))];
      let Ys = null;
      for (let bs = 0; bs < as.length; bs++) {
        if (1 === Ms[bs].size) continue;
        const qs = Xs(ss, as[bs]).flatMap(zs);
        (null === Ys || qs.length < Ys.length) && (Ys = qs)
      }
      return Ys
    }

    function Xs(ss, Ms) {
      const qs = new Map;
      for (const as of ss) {
        var Ps;
        const ss = Ms(as);
        qs.set(ss, [...null !== (Ps = qs.get(ss)) && void 0 !== Ps ? Ps : [], as])
      }
      return [...qs.values()]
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
  },
  6770: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return bs(ss, Ms)
    }

    function as(ss, Ms) {
      return bs(Ys(ss), Ys(Ms))
    }

    function Ys(ss) {
      var Ms, qs, Ps, as, Ys;
      return {
        textureOverrides: null !== (Ms = ss.textureOverrides) && void 0 !== Ms ? Ms : {},
        modelOverrides: null !== (qs = ss.modelOverrides) && void 0 !== qs ? qs : {},
        skyBoxes: null !== (Ps = ss.skyBoxes) && void 0 !== Ps ? Ps : {},
        customCss: null !== (as = ss.customCss) && void 0 !== as ? as : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Ys = ss.animations) && void 0 !== Ys ? Ys : {}
      }
    }

    function bs(ss, Ms) {
      if (ss === Ms) return !0;
      if ("object" !== typeof ss || "object" !== typeof Ms || null === ss || null === Ms || Array.isArray(ss) !== Array.isArray(Ms)) return !1;
      const qs = ss,
        Ps = Ms,
        as = Object.keys(qs);
      return as.length === Object.keys(Ps).length && as.every((ss => Object.prototype.hasOwnProperty.call(Ps, ss) && bs(qs[ss], Ps[ss])))
    }
    qs.d(Ms, {
      e: () => as,
      g: () => Ps
    })
  },
  6762: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      d: () => gs
    });
    var Ps = qs(2713),
      as = qs(6770);
    let Ys = null;

    function bs(ss) {
      Ys = {
        pack: ss.metaData.id === Ps.b ? null : ss
      }
    }

    function gs(ss) {
      return !(null === Ys || !(0, as.g)(Ys.pack, ss)) && (Ys = null, !0)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);