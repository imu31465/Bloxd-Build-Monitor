export const id = 127;
export const ids = [127];
export const modules = {
  6763: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1679),
      Ps = ts(1778),
      Os = ts(5448),
      zs = ts(763),
      hs = ts(4445),
      ps = ts(5469),
      xs = ts(1516);

    function Ds(ss) {
      let {
        game: Cs
      } = ss;
      const ts = (0, zs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ks = (0, hs.f)(Cs, ts),
        Ds = (0, Os.f)(ks),
        qs = void 0 !== Ds.blurhash;
      return (0, xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ds.isLoading && !qs && (0, xs.jsx)(Ps.b, {
          loaderType: "Secondary"
        }), !Ds.failed && (null !== Ds.src || qs) && (0, xs.jsx)("div", {
          className: os()("SchematicImage", ps.l, {
            SchematicImageFadeIn: Ds.fadeIn && !qs
          }),
          style: (0, ps.i)(Ds),
          children: (0, xs.jsx)(ps.e, {
            image: Ds
          })
        }), Ds.failed && (0, xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xs.jsx)(Es.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6910: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(6828),
      Os = ts(1778),
      zs = ts(1428),
      hs = ts(5098),
      ps = ts(5221),
      xs = ts(1679),
      Ds = ts(5107),
      qs = ts(6917),
      fs = ts(6920),
      Hs = ts(1516);

    function Ts(ss) {
      let {
        folderName: Cs,
        onTexturePackUpdated: os,
        disabled: Ts = !1,
        maxFileSizeMb: Ms,
        packOwner: ws
      } = ss;
      const {
        t: Xs
      } = (0, zs.F)(), [As, Ss] = (0, ks.useState)(!1), [us, ns] = (0, ks.useState)(null), [vs, ls] = (0, ks.useState)(null), Vs = (0, ks.useRef)(null);
      async function Gs(ss) {
        Ss(!0);
        try {
          const Cs = await (0, hs.r)(ss);
          if ("customGame" === ws && (0, ps.i)(Cs)) return void ns(Xs(ps.c));
          if (void 0 !== Ms) {
            const ss = JSON.stringify(Cs).length / 1048576;
            if (ss > Ms) return void ns(Xs("customTexturePack:packTooBig", {
              size: ss.toFixed(1),
              max: Ms
            }))
          }
          ns(null), ls(null), os(Cs), Vs.current = Cs,
            function(ss, Cs) {
              const ks = ss.modelOverrides;
              ks && Promise.all([ts.e(258), ts.e(257)]).then((() => ts(36740))).then((ts => {
                let {
                  packDisplayName: os,
                  refusedPackModels: Es,
                  packModelSummary: Ps
                } = ts;
                const Os = os(ss.metaData);
                Cs(Ps(Os, Es(Os, ks, !1)))
              })).catch((ss => {
                console.error("Checking the texture pack's models failed:", ss)
              }))
            }(Cs, (ss => {
              Vs.current === Cs && ls(ss)
            }))
        } catch (Cs) {
          if (Cs instanceof Ds.d) {
            const ss = "customTexturePack:invalidPack" !== Cs.translationKey || (0, fs.h)() ? Cs.translationKey : "customTexturePack:invalidPackZip";
            ns((0, qs.g)(Xs, ss, Cs.params))
          } else console.error("Couldn't read the texture pack", Cs), ns(Xs("customTexturePack:errorTitle"))
        } finally {
          Ss(!1)
        }
      }
      const {
        getRootProps: as,
        getInputProps: Fs,
        isDragActive: Bs,
        open: bs
      } = (0, Ps.b)({
        onDrop: Gs,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ts
      });
      return (0, Hs.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Hs.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Xs("settingsMenu:customTextureWarning"), ".", (0, Hs.jsx)("br", {}), Xs("settingsMenu:viewDocumentation"), ":", " ", (0, Hs.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), us && (0, Hs.jsxs)("div", {
          className: "CustomTextureError",
          children: [Xs("general:error"), ": ", us]
        }), vs && (0, Hs.jsx)("div", {
          className: "CustomTextureError",
          children: vs
        }), (0, Hs.jsxs)("div", {
          ...as({
            className: Es()("CustomTextureFolderUpload", {
              ActiveDrag: Bs,
              Disabled: Ts
            })
          }),
          children: [(0, Hs.jsx)("input", {
            ...Fs({
              webkitdirectory: "true"
            })
          }), As && (0, Hs.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Hs.jsx)(Os.b, {})
          }), !As && !Bs && Cs && (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Hs.jsx)(xs.c, {
                name: "folder-image"
              })
            }), (0, Hs.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Cs
            })]
          }), !As && (Bs || !Cs) && (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Hs.jsx)(xs.c, {
                name: "up-from-bracket"
              })
            }), (0, Hs.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Xs((0, fs.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !As && (0, Hs.jsx)(fs.d, {
            disabled: Ts,
            openFolderPicker: bs,
            onFiles: ss => {
              Gs(ss)
            }
          })]
        })]
      })
    }
  },
  6920: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      h: () => hs
    });
    var ks = ts(49),
      os = ts(1766),
      Es = ts(1428),
      Ps = ts(91),
      Os = ts(5076),
      zs = ts(1516);

    function hs() {
      return !(0, Ps.isMobile)()
    }

    function ps(ss) {
      let {
        disabled: Cs,
        openFolderPicker: ts,
        onFiles: Ps
      } = ss;
      const {
        t: ps
      } = (0, Es.F)(), xs = (0, ks.useRef)(null);
      return (0, zs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, zs.jsx)("input", {
          ref: xs,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const Cs = Array.from(ss.target.files);
            ss.target.value = "", Ps(Cs)
          }
        }), hs() && (0, zs.jsx)(os.c, {
          disabled: Cs,
          onClick: ts,
          children: ps("general:chooseFolder")
        }), (0, zs.jsx)(os.c, {
          disabled: Cs,
          onClick: () => {
            (0, Os.e)(xs.current)
          },
          children: ps("general:chooseZip")
        })]
      })
    }
  },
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
  6867: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ts,
      h: () => Ms
    });
    var ks = ts(5098),
      os = ts(2730),
      Es = ts(49),
      Ps = ts(1325),
      Os = ts.n(Ps),
      zs = ts(1778),
      hs = ts(5092),
      ps = ts(1636),
      xs = ts(6876),
      Ds = ts(6910),
      qs = ts(994),
      fs = ts(6929),
      Hs = ts(1516);

    function Ts(ss) {
      var Cs;
      let {
        setApplySettingsCallback: ts
      } = ss;
      const [, Ps] = (0, Es.useReducer)((ss => ss + 1), 0), Os = (0, Es.useRef)(!1), zs = (0, Es.useRef)(null);

      function Ts(ss, Cs) {
        hs.d.setFromJson(ss, "player");
        const ks = hs.d.saveTexturePack();
        if (qs.G) {
          const ss = hs.d.toJson();
          ks.then((Cs => {
            Cs && (0, fs.c)(ss)
          }))
        } else Os.current ||= Cs, zs.current !== hs.d.getId() || hs.d.getId() === os.q.CUSTOM && Os.current ? ts((() => xs.k)) : ts(null);
        Ps()
      }
      async function ws(ss) {
        if (hs.d.getId() !== ss.metaData.id) {
          if (hs.d.getId() === os.q.CUSTOM && hs.d.getFromFolderName()) {
            const ss = ps.NotificationProvider.showPromptPopup({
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
          Ts(ss, !1)
        }
      }(0, Es.useEffect)((() => {
        zs.current = hs.d.getId()
      }), []);
      const Xs = ks.d,
        As = [Xs, ...Object.values(os.q).filter((ss => ss !== Xs))];
      return (0, Hs.jsx)(Hs.Fragment, {
        children: (0, Hs.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Hs.jsx)("div", {
            className: "TexturePackList",
            children: As.map((ss => (0, Hs.jsx)(Ms, {
              id: ss,
              isSelected: ss === hs.d.getId(),
              setSelected: ws
            }, ss)))
          }), hs.d.getId() === os.q.CUSTOM && (0, Hs.jsx)(Ds.b, {
            folderName: null !== (Cs = hs.d.getFromFolderName()) && void 0 !== Cs ? Cs : null,
            onTexturePackUpdated: function(ss) {
              Ts(ss, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Ms(ss) {
      let {
        id: Cs,
        isSelected: ts,
        setSelected: Ps,
        disabled: hs = !1
      } = ss;
      const [ps, xs] = (0, Es.useState)(!0), [Ds, qs] = (0, Es.useState)(""), [fs, Ts] = (0, Es.useState)(""), [Ms, ws] = (0, Es.useState)(""), Xs = (0, Es.useRef)({});
      return (0, Es.useEffect)((() => {
        (0, ks.n)(Cs).then((ss => {
          var Cs;
          ss && (Xs.current = ss, xs(!1), qs(Xs.current.metaData.name), Ts(Xs.current.metaData.author), ws(null !== (Cs = Xs.current.metaData.previewImage) && void 0 !== Cs ? Cs : ""))
        })).catch((ss => {
          console.warn(`Failed to fetch texture pack ${Cs}`, ss)
        }))
      }), [Cs]), (0, Hs.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": hs || void 0,
        className: Os()("TexturePack", {
          Selected: ts,
          Custom: Cs === os.q.CUSTOM,
          Disabled: hs
        }),
        onClick: () => {
          ps || hs || Ps(Xs.current)
        },
        children: [(0, Hs.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Ms ? `url(${Ms})` : void 0
          }
        }), ps && (0, Hs.jsx)("div", {
          className: "TexturePackName",
          children: (0, Hs.jsx)(zs.b, {})
        }), !ps && Ds && (0, Hs.jsx)("div", {
          className: "TexturePackName",
          children: Ds
        }), !ps && fs && (0, Hs.jsx)("div", {
          className: "TexturePackAuthor",
          children: fs
        })]
      })
    }
  },
  6917: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      f: () => Ps,
      g: () => Es
    });
    var ks = ts(4557);
    const os = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function Es(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ks = {};
      for (const os in ts) ks[os] = `\0${os}\0`;
      return ss(Cs, ks).replace(/\0(\w+)\0/g, ((ss, Cs) => ts[Cs]))
    }

    function Ps(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function Os(ss) {
      const Cs = new Map(ss.map((ss => [zs(ss).join("."), ss])));
      if (0 === Cs.size) return [];
      const ts = ps([...Cs.values()]);
      return 0 === ts[0].length ? [] : ts
    }

    function zs(ss) {
      return os.map((Cs => Cs(ss)))
    }
    const hs = os.map((ss => new Set(ks.d.map(ss)).size));

    function ps(ss) {
      const Cs = os.map((Cs => new Set(ss.map(Cs)))),
        ts = Cs.reduce(((ss, Cs) => ss * Cs.size), 1),
        ks = Cs.every(((ss, Cs) => 1 === ss.size || ss.size === hs[Cs]));
      if (ts === ss.length && ks) return [os.filter(((ss, ts) => 1 === Cs[ts].size)).map((Cs => Cs(ss[0])))];
      let Es = null;
      for (let Ps = 0; Ps < os.length; Ps++) {
        if (1 === Cs[Ps].size) continue;
        const ts = xs(ss, os[Ps]).flatMap(ps);
        (null === Es || ts.length < Es.length) && (Es = ts)
      }
      return Es
    }

    function xs(ss, Cs) {
      const ts = new Map;
      for (const os of ss) {
        var ks;
        const ss = Cs(os);
        ts.set(ss, [...null !== (ks = ts.get(ss)) && void 0 !== ks ? ks : [], os])
      }
      return [...ts.values()]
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
  },
  6932: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return Ps(ss, Cs)
    }

    function os(ss, Cs) {
      return Ps(Es(ss), Es(Cs))
    }

    function Es(ss) {
      var Cs, ts, ks, os, Es;
      return {
        textureOverrides: null !== (Cs = ss.textureOverrides) && void 0 !== Cs ? Cs : {},
        modelOverrides: null !== (ts = ss.modelOverrides) && void 0 !== ts ? ts : {},
        skyBoxes: null !== (ks = ss.skyBoxes) && void 0 !== ks ? ks : {},
        customCss: null !== (os = ss.customCss) && void 0 !== os ? os : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Es = ss.animations) && void 0 !== Es ? Es : {}
      }
    }

    function Ps(ss, Cs) {
      if (ss === Cs) return !0;
      if ("object" !== typeof ss || "object" !== typeof Cs || null === ss || null === Cs || Array.isArray(ss) !== Array.isArray(Cs)) return !1;
      const ts = ss,
        ks = Cs,
        os = Object.keys(ts);
      return os.length === Object.keys(ks).length && os.every((ss => Object.prototype.hasOwnProperty.call(ks, ss) && Ps(ts[ss], ks[ss])))
    }
    ts.d(Cs, {
      c: () => os,
      e: () => ks
    })
  },
  6929: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      g: () => Os
    });
    var ks = ts(2730),
      os = ts(6932);
    let Es = null;

    function Ps(ss) {
      Es = {
        pack: ss.metaData.id === ks.c ? null : ss
      }
    }

    function Os(ss) {
      return !(null === Es || !(0, os.e)(Es.pack, ss)) && (Es = null, !0)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);