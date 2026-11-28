export const id = 118;
export const ids = [118];
export const modules = {
  5697: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(1434),
      Wt = bt(1427),
      Dt = bt(4763),
      Qt = bt(111),
      Ct = bt(4802),
      Jt = bt(4793),
      Vt = bt(1317);

    function pt(tt) {
      let {
        game: jt
      } = tt;
      const bt = (0, Qt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        dt = (0, Ct.c)(jt, bt),
        pt = (0, Dt.f)(dt),
        It = void 0 !== pt.blurhash;
      return (0, Vt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [pt.isLoading && !It && (0, Vt.jsx)(Wt.b, {
          loaderType: "Secondary"
        }), !pt.failed && (null !== pt.src || It) && (0, Vt.jsx)("div", {
          className: qt()("SchematicImage", Jt.f, {
            SchematicImageFadeIn: pt.fadeIn && !It
          }),
          style: (0, Jt.d)(pt),
          children: (0, Vt.jsx)(Jt.b, {
            image: pt
          })
        }), pt.failed && (0, Vt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Vt.jsx)(Kt.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  5956: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => ot
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(5888),
      Dt = bt(1427),
      Qt = bt(1204),
      Ct = bt(4386),
      Jt = bt(4521),
      Vt = bt(1434),
      pt = bt(4391),
      It = bt(5959),
      Tt = bt(5974),
      nt = bt(1317);

    function ot(tt) {
      let {
        folderName: jt,
        onTexturePackUpdated: qt,
        disabled: ot = !1,
        maxFileSizeMb: rt,
        packOwner: it
      } = tt;
      const {
        t: Rt
      } = (0, Qt.J)(), [zt, lt] = (0, dt.useState)(!1), [Bt, Yt] = (0, dt.useState)(null), [Nt, vt] = (0, dt.useState)(null), Ot = (0, dt.useRef)(null);
      async function St(tt) {
        lt(!0);
        try {
          const jt = await (0, Ct.p)(tt);
          if ("customGame" === it && (0, Jt.j)(jt)) return void Yt(Rt(Jt.d));
          if (void 0 !== rt) {
            const tt = JSON.stringify(jt).length / 1048576;
            if (tt > rt) return void Yt(Rt("customTexturePack:packTooBig", {
              size: tt.toFixed(1),
              max: rt
            }))
          }
          Yt(null), vt(null), qt(jt), Ot.current = jt,
            function(tt, jt) {
              const dt = tt.modelOverrides;
              dt && Promise.all([bt.e(234), bt.e(233)]).then((() => bt(35557))).then((bt => {
                let {
                  packDisplayName: qt,
                  refusedPackModels: Kt,
                  packModelSummary: Wt
                } = bt;
                const Dt = qt(tt.metaData);
                jt(Wt(Dt, Kt(Dt, dt, !1)))
              })).catch((tt => {
                console.error("Checking the texture pack's models failed:", tt)
              }))
            }(jt, (tt => {
              Ot.current === jt && vt(tt)
            }))
        } catch (jt) {
          if (jt instanceof pt.e) {
            const tt = "customTexturePack:invalidPack" !== jt.translationKey || (0, Tt.e)() ? jt.translationKey : "customTexturePack:invalidPackZip";
            Yt((0, It.j)(Rt, tt, jt.params))
          } else console.error("Couldn't read the texture pack", jt), Yt(Rt("customTexturePack:errorTitle"))
        } finally {
          lt(!1)
        }
      }
      const {
        getRootProps: Mt,
        getInputProps: Ht,
        isDragActive: ct,
        open: st
      } = (0, Wt.b)({
        onDrop: St,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ot
      });
      return (0, nt.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, nt.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Rt("settingsMenu:customTextureWarning"), ".", (0, nt.jsx)("br", {}), Rt("settingsMenu:viewDocumentation"), ":", " ", (0, nt.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Bt && (0, nt.jsxs)("div", {
          className: "CustomTextureError",
          children: [Rt("general:error"), ": ", Bt]
        }), Nt && (0, nt.jsx)("div", {
          className: "CustomTextureError",
          children: Nt
        }), (0, nt.jsxs)("div", {
          ...Mt({
            className: Kt()("CustomTextureFolderUpload", {
              ActiveDrag: ct,
              Disabled: ot
            })
          }),
          children: [(0, nt.jsx)("input", {
            ...Ht({
              webkitdirectory: "true"
            })
          }), zt && (0, nt.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, nt.jsx)(Dt.b, {})
          }), !zt && !ct && jt && (0, nt.jsxs)(nt.Fragment, {
            children: [(0, nt.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, nt.jsx)(Vt.d, {
                name: "folder-image"
              })
            }), (0, nt.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: jt
            })]
          }), !zt && (ct || !jt) && (0, nt.jsxs)(nt.Fragment, {
            children: [(0, nt.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, nt.jsx)(Vt.d, {
                name: "up-from-bracket"
              })
            }), (0, nt.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Rt((0, Tt.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !zt && (0, nt.jsx)(Tt.d, {
            disabled: ot,
            openFolderPicker: st,
            onFiles: tt => {
              St(tt)
            }
          })]
        })]
      })
    }
  },
  5974: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt,
      e: () => Ct
    });
    var dt = bt(44),
      qt = bt(1545),
      Kt = bt(1204),
      Wt = bt(75),
      Dt = bt(4363),
      Qt = bt(1317);

    function Ct() {
      return !(0, Wt.isMobile)()
    }

    function Jt(tt) {
      let {
        disabled: jt,
        openFolderPicker: bt,
        onFiles: Wt
      } = tt;
      const {
        t: Jt
      } = (0, Kt.J)(), Vt = (0, dt.useRef)(null);
      return (0, Qt.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Qt.jsx)("input", {
          ref: Vt,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(tt) {
            const jt = Array.from(tt.target.files);
            tt.target.value = "", Wt(jt)
          }
        }), Ct() && (0, Qt.jsx)(qt.f, {
          disabled: jt,
          onClick: bt,
          children: Jt("general:chooseFolder")
        }), (0, Qt.jsx)(qt.f, {
          disabled: jt,
          onClick: () => {
            (0, Dt.c)(Vt.current)
          },
          children: Jt("general:chooseZip")
        })]
      })
    }
  },
  5922: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Tt,
      g: () => zt,
      j: () => nt,
      m: () => Rt
    });
    var dt = bt(44),
      qt = bt(5927),
      Kt = bt(5088),
      Wt = bt(1473),
      Dt = bt(4216),
      Qt = bt(1116),
      Ct = bt.n(Qt),
      Jt = bt(1461),
      Vt = bt(1880),
      pt = bt(5949),
      It = bt(1317);

    function Tt(tt) {
      let {
        label: jt,
        onClick: bt,
        checked: dt,
        circleInfoText: qt,
        className: Dt,
        disabled: Qt,
        note: Jt
      } = tt;
      return (0, It.jsxs)("div", {
        "aria-disabled": Qt || void 0,
        "data-pad-focusable": !0,
        className: Ct()("SettingBox CheckboxContainer", {
          [Dt]: Dt,
          SettingBoxDisabled: Qt
        }),
        onClick: () => {
          Qt || bt(!dt)
        },
        children: [(0, It.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, It.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, It.jsx)(Kt.e, {
              className: "SettingsCheckbox",
              checked: dt,
              disabled: Qt,
              onChange: () => {}
            })
          }), (0, It.jsxs)("div", {
            className: "CheckboxText",
            children: [jt, qt && (0, It.jsx)("span", {
              onClick: tt => tt.stopPropagation(),
              children: (0, It.jsx)(Wt.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: qt
              })
            })]
          })]
        }), Jt && (0, It.jsx)("div", {
          className: "SettingNote",
          children: Jt
        })]
      })
    }

    function nt(tt) {
      let {
        name: jt,
        onChange: bt,
        min: qt,
        max: Kt,
        step: Dt,
        initValue: Qt,
        circleInfoText: Jt,
        format: Vt,
        className: pt,
        padStep: Tt,
        disabled: nt = !1,
        selectableMax: ot,
        cappedNote: rt,
        note: Rt,
        onChangeComplete: zt
      } = tt;
      const [lt, Bt] = (0, dt.useState)(Qt), Yt = (0, dt.useRef)(Qt);
      (0, dt.useEffect)((() => {
        Yt.current = Qt, Bt(Qt)
      }), [Qt]);
      const Nt = void 0 !== ot && ot < Kt,
        vt = Nt ? {
          "--slider-selectable": (ot - qt) / (Kt - qt)
        } : void 0,
        Ot = Nt && rt ? rt : Rt;
      return (0, It.jsxs)("div", {
        className: Ct()("SettingBox SettingsSliderDiv", {
          [pt]: pt,
          SettingBoxDisabled: nt,
          SliderCapped: Nt
        }),
        style: vt,
        children: [(0, It.jsxs)("div", {
          className: "SliderText",
          children: [`${jt}: ${Vt?Vt(lt):lt}`, Jt && (0, It.jsx)(Wt.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Jt
          })]
        }), (0, It.jsx)("div", {
          className: "SliderDiv",
          children: (0, It.jsx)(it, {
            value: lt,
            min: qt,
            max: Kt,
            step: Dt,
            onChange: tt => {
              if (Nt && tt >= ot && lt === ot) return;
              const jt = Nt ? Math.min(tt, ot) : tt;
              Yt.current = jt, Bt(jt), bt(jt)
            },
            onChangeComplete: zt && (() => {
              zt(Yt.current)
            }),
            format: Vt,
            padStep: Tt,
            disabled: nt
          })
        }), Ot && (0, It.jsx)("div", {
          className: "SettingNote",
          children: Ot
        })]
      })
    }
    const ot = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function rt(tt) {
      var jt;
      return (null !== (jt = String(tt).split(".")[1]) && void 0 !== jt ? jt : "").length
    }

    function it(tt) {
      let {
        value: jt,
        min: bt,
        max: Kt,
        step: Wt,
        onChange: Dt,
        orientation: Qt,
        reverse: Ct,
        setIsChanging: Jt,
        tooltip: Vt,
        labels: Tt,
        handleLabel: nt,
        format: it,
        onChangeStart: Rt,
        onChangeComplete: zt,
        padStep: lt,
        disabled: Bt = !1
      } = tt;
      const Yt = (0, dt.useRef)(null),
        Nt = (0, dt.useRef)(null);
      (0, dt.useLayoutEffect)((() => {
        var tt, jt, bt;
        const dt = null !== (tt = null === (jt = Yt.current) || void 0 === jt ? void 0 : jt.querySelector(".rangeslider")) && void 0 !== tt ? tt : null;
        null === dt || void 0 === dt || dt.setAttribute("data-pad-slider", ""), null === dt || void 0 === dt || dt.setAttribute("data-pad-focusable", ""), null === dt || void 0 === dt || null === (bt = dt.querySelector(".rangeslider__handle")) || void 0 === bt || bt.setAttribute("data-pad-slider-handle", ""), Nt.current = dt
      }), []), (0, dt.useLayoutEffect)((() => {
        var tt, jt;
        Bt ? null === (tt = Nt.current) || void 0 === tt || tt.setAttribute("aria-disabled", "true") : null === (jt = Nt.current) || void 0 === jt || jt.removeAttribute("aria-disabled")
      }), [Bt]);
      const vt = Math.max(rt(Wt), rt(bt)),
        Ot = tt => {
          if (tt >= Kt) return Kt;
          if (tt <= bt) return bt;
          const jt = Number((Math.round((tt - bt) / Wt) * Wt + bt).toFixed(vt));
          return Math.min(Kt, Math.max(bt, jt))
        },
        St = (0, dt.useRef)(zt);
      St.current = zt, (0, dt.useEffect)((() => {
        const tt = Yt.current;
        if (!tt) return;
        const jt = tt => {
          var jt;
          ot.has(tt.key) && (null === (jt = St.current) || void 0 === jt || jt.call(St))
        };
        return tt.addEventListener("keyup", jt), () => {
          tt.removeEventListener("keyup", jt)
        }
      }), []);
      const Mt = (0, dt.useRef)(!1);
      return (0, pt.f)(Nt, {
        adjust: tt => {
          if (Bt) return;
          const dt = null !== lt && void 0 !== lt ? lt : Math.max(Wt, Math.round((Kt - bt) / 20 / Wt) * Wt),
            qt = Ot(jt + tt * dt * (Ct ? -1 : 1));
          qt !== jt && (null === Rt || void 0 === Rt || Rt(), Dt(qt), null === zt || void 0 === zt || zt())
        },
        setFraction: tt => {
          if (Bt) return;
          const dt = Ot(bt + (Ct ? 1 - tt : tt) * (Kt - bt));
          dt !== jt && (Mt.current || (Mt.current = !0, null === Rt || void 0 === Rt || Rt()), Dt(dt))
        },
        endDrag: () => {
          Mt.current && (Mt.current = !1, null === zt || void 0 === zt || zt())
        }
      }), (0, It.jsx)("div", {
        ref: Yt,
        style: {
          display: "contents"
        },
        children: (0, It.jsx)(qt.d, {
          value: jt,
          min: bt,
          max: Kt,
          step: Wt,
          onChange: tt => {
            Dt(Ot(tt))
          },
          orientation: Qt,
          reverse: Ct,
          tooltip: Vt,
          labels: Tt,
          handleLabel: nt,
          format: it,
          onChangeStart: () => {
            null === Rt || void 0 === Rt || Rt(), null === Jt || void 0 === Jt || Jt(!0)
          },
          onChangeComplete: () => {
            null === Jt || void 0 === Jt || Jt(!1), null === zt || void 0 === zt || zt()
          }
        })
      })
    }
    async function Rt() {
      const tt = Jt.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await tt.getResult() && (0, Vt.reloadBloxd)()
    }

    function zt(tt) {
      let {
        label: jt,
        options: bt,
        value: dt,
        onChange: qt,
        circleInfoText: Kt
      } = tt;
      return (0, It.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, It.jsxs)("div", {
          className: "SliderText",
          children: [jt, Kt && (0, It.jsx)(Wt.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Kt
          })]
        }), (0, It.jsx)(Dt.d, {
          ariaLabel: jt,
          options: bt,
          value: dt,
          onChange: qt
        })]
      })
    }
  },
  5919: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => ot,
      d: () => rt
    });
    var dt = bt(4386),
      qt = bt(2316),
      Kt = bt(44),
      Wt = bt(1116),
      Dt = bt.n(Wt),
      Qt = bt(1427),
      Ct = bt(4381),
      Jt = bt(1461),
      Vt = bt(5922),
      pt = bt(5956),
      It = bt(670),
      Tt = bt(5979),
      nt = bt(1317);

    function ot(tt) {
      var jt;
      let {
        setApplySettingsCallback: bt
      } = tt;
      const [, Wt] = (0, Kt.useReducer)((tt => tt + 1), 0), Dt = (0, Kt.useRef)(!1), Qt = (0, Kt.useRef)(null);

      function ot(tt, jt) {
        Ct.e.setFromJson(tt, "player");
        const dt = Ct.e.saveTexturePack();
        if (It.C) {
          const tt = Ct.e.toJson();
          dt.then((jt => {
            jt && (0, Tt.c)(tt)
          }))
        } else Dt.current ||= jt, Qt.current !== Ct.e.getId() || Ct.e.getId() === qt.v.CUSTOM && Dt.current ? bt((() => Vt.m)) : bt(null);
        Wt()
      }
      async function it(tt) {
        if (Ct.e.getId() !== tt.metaData.id) {
          if (Ct.e.getId() === qt.v.CUSTOM && Ct.e.getFromFolderName()) {
            const tt = Jt.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await tt.getResult()) return
          }
          ot(tt, !1)
        }
      }(0, Kt.useEffect)((() => {
        Qt.current = Ct.e.getId()
      }), []);
      const Rt = dt.e,
        zt = [Rt, ...Object.values(qt.v).filter((tt => tt !== Rt))];
      return (0, nt.jsx)(nt.Fragment, {
        children: (0, nt.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, nt.jsx)("div", {
            className: "TexturePackList",
            children: zt.map((tt => (0, nt.jsx)(rt, {
              id: tt,
              isSelected: tt === Ct.e.getId(),
              setSelected: it
            }, tt)))
          }), Ct.e.getId() === qt.v.CUSTOM && (0, nt.jsx)(pt.e, {
            folderName: null !== (jt = Ct.e.getFromFolderName()) && void 0 !== jt ? jt : null,
            onTexturePackUpdated: function(tt) {
              ot(tt, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function rt(tt) {
      let {
        id: jt,
        isSelected: bt,
        setSelected: Wt,
        disabled: Ct = !1
      } = tt;
      const [Jt, Vt] = (0, Kt.useState)(!0), [pt, It] = (0, Kt.useState)(""), [Tt, ot] = (0, Kt.useState)(""), [rt, it] = (0, Kt.useState)(""), Rt = (0, Kt.useRef)({});
      return (0, Kt.useEffect)((() => {
        (0, dt.o)(jt).then((tt => {
          var jt;
          tt && (Rt.current = tt, Vt(!1), It(Rt.current.metaData.name), ot(Rt.current.metaData.author), it(null !== (jt = Rt.current.metaData.previewImage) && void 0 !== jt ? jt : ""))
        })).catch((tt => {
          console.warn(`Failed to fetch texture pack ${jt}`, tt)
        }))
      }), [jt]), (0, nt.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": Ct || void 0,
        className: Dt()("TexturePack", {
          Selected: bt,
          Custom: jt === qt.v.CUSTOM,
          Disabled: Ct
        }),
        onClick: () => {
          Jt || Ct || Wt(Rt.current)
        },
        children: [(0, nt.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: rt ? `url(${rt})` : void 0
          }
        }), Jt && (0, nt.jsx)("div", {
          className: "TexturePackName",
          children: (0, nt.jsx)(Qt.b, {})
        }), !Jt && pt && (0, nt.jsx)("div", {
          className: "TexturePackName",
          children: pt
        }), !Jt && Tt && (0, nt.jsx)("div", {
          className: "TexturePackAuthor",
          children: Tt
        })]
      })
    }
  },
  5959: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      g: () => Wt,
      j: () => Kt
    });
    var dt = bt(5966);
    const qt = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];

    function Kt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dt = {};
      for (const qt in bt) dt[qt] = `\0${qt}\0`;
      return tt(jt, dt).replace(/\0(\w+)\0/g, ((tt, jt) => bt[jt]))
    }

    function Wt(tt) {
      return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
    }

    function Dt(tt) {
      const jt = new Map(tt.map((tt => [Qt(tt).join("."), tt])));
      if (0 === jt.size) return [];
      const bt = Jt([...jt.values()]);
      return 0 === bt[0].length ? [] : bt
    }

    function Qt(tt) {
      return qt.map((jt => jt(tt)))
    }
    const Ct = qt.map((tt => new Set(dt.g.map(tt)).size));

    function Jt(tt) {
      const jt = qt.map((jt => new Set(tt.map(jt)))),
        bt = jt.reduce(((tt, jt) => tt * jt.size), 1),
        dt = jt.every(((tt, jt) => 1 === tt.size || tt.size === Ct[jt]));
      if (bt === tt.length && dt) return [qt.filter(((tt, bt) => 1 === jt[bt].size)).map((jt => jt(tt[0])))];
      let Kt = null;
      for (let Wt = 0; Wt < qt.length; Wt++) {
        if (1 === jt[Wt].size) continue;
        const bt = Vt(tt, qt[Wt]).flatMap(Jt);
        (null === Kt || bt.length < Kt.length) && (Kt = bt)
      }
      return Kt
    }

    function Vt(tt, jt) {
      const bt = new Map;
      for (const qt of tt) {
        var dt;
        const tt = jt(qt);
        bt.set(tt, [...null !== (dt = bt.get(tt)) && void 0 !== dt ? dt : [], qt])
      }
      return [...bt.values()]
    }
  },
  5949: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => Wt
    });
    var dt = bt(44);
    const qt = new WeakMap,
      Kt = tt => {
        var jt;
        const bt = tt.closest("[data-pad-slider]");
        return bt && null !== (jt = qt.get(bt)) && void 0 !== jt ? jt : null
      },
      Wt = (tt, jt) => {
        const bt = (0, dt.useRef)(jt);
        bt.current = jt, (0, dt.useEffect)((() => {
          if (tt.current) return ((tt, jt) => (qt.set(tt, jt), () => {
            qt.get(tt) === jt && qt.delete(tt)
          }))(tt.current, {
            adjust: tt => {
              bt.current.adjust(tt)
            },
            setFraction: tt => {
              bt.current.setFraction(tt)
            },
            endDrag: () => {
              bt.current.endDrag()
            }
          })
        }), [tt])
      }
  },
  5966: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.g,
      g: () => qt,
      i: () => dt.m
    });
    var dt = bt(5970);
    const qt = [!1, !0].flatMap((tt => ["terrain", "liquid", "model"].map((jt => ({
      strict: tt,
      program: jt
    })))))
  },
  5985: (tt, jt, bt) => {
    function dt(tt, jt) {
      return qt(tt, jt)
    }

    function qt(tt, jt) {
      if (tt === jt) return !0;
      if ("object" !== typeof tt || "object" !== typeof jt || null === tt || null === jt || Array.isArray(tt) !== Array.isArray(jt)) return !1;
      const bt = tt,
        dt = jt,
        Kt = Object.keys(bt);
      return Kt.length === Object.keys(dt).length && Kt.every((tt => Object.prototype.hasOwnProperty.call(dt, tt) && qt(bt[tt], dt[tt])))
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  5979: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      d: () => Dt
    });
    var dt = bt(2316),
      qt = bt(5985);
    let Kt = null;

    function Wt(tt) {
      Kt = {
        pack: tt.metaData.id === dt.d ? null : tt
      }
    }

    function Dt(tt) {
      return !(null === Kt || !(0, qt.d)(Kt.pack, tt)) && (Kt = null, !0)
    }
  },
  5970: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      f: () => Wt,
      g: () => dt,
      i: () => nt,
      l: () => Vt,
      m: () => qt,
      q: () => Kt,
      u: () => Ct,
      w: () => Jt,
      x: () => pt
    });
    const dt = 5;

    function qt(tt) {
      return tt === dt
    }

    function Kt(tt) {
      return [...tt.features]
    }
    const Wt = 262144,
      Dt = 256,
      Qt = 256;

    function Ct(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return "The pack has no files.";
      const jt = [];
      for (const [bt, dt] of Object.entries(tt)) {
        if ("string" !== typeof dt) return `${bt} isn't text.`;
        jt.push({
          path: bt,
          source: dt
        })
      }
      return jt.sort(((tt, jt) => Vt(tt.path, jt.path))),
        function(tt) {
          if (0 === tt.length) return "The pack has no .wgsl files.";
          if (tt.length > Dt) return `The pack has more than ${Dt} .wgsl files.`;
          const jt = new Set;
          for (const {
              path: bt
            }
            of tt) {
            const tt = It(bt);
            if (null !== tt) return tt;
            if (jt.has(bt)) return `The pack has two files at ${bt}.`;
            jt.add(bt)
          }
          return pt(tt) > Wt ? `The pack's .wgsl files are over ${Wt/1024} KB in total.` : null
        }(jt) ?? jt
    }

    function Jt(tt) {
      const jt = {};
      for (const bt of tt) jt[bt.path] = bt.source;
      return jt
    }

    function Vt(tt, jt) {
      return tt < jt ? -1 : tt > jt ? 1 : 0
    }

    function pt(tt) {
      const jt = new TextEncoder;
      let bt = 0;
      for (const {
          source: dt
        }
        of tt) bt += jt.encode(dt).byteLength;
      return bt
    }

    function It(tt) {
      if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
      if (tt.length > Qt) return `A file path is over ${Qt} characters.`;
      if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
      return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
    }
    const Tt = /^(.*)\[rot\[([1-4])$/;

    function nt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const dt = new Map;
      jt.forEach(((tt, jt) => {
        let {
          numAnimStates: bt,
          animStartIdx: qt
        } = tt;
        for (let Kt = 1; Kt < bt; Kt++) dt.set(qt + Kt - 1, jt)
      }));
      const qt = Object.entries(tt),
        Kt = new Map;
      for (const [nt, ot] of qt) {
        const tt = Tt.exec(nt);
        "1" === tt?.[2] && Kt.set(tt[1], ot + 1)
      }
      const Wt = tt => {
          const jt = Tt.exec(tt);
          return jt && Kt.has(jt[1]) ? {
            root: jt[1],
            rotation: Number(jt[2]) - 1
          } : null
        },
        Dt = new Set(qt.map((tt => {
          let [jt] = tt;
          return Wt(jt)?.root ?? jt
        }))),
        Qt = (tt, bt) => {
          const dt = tt.replace(/_?0$/, "");
          return (jt[bt]?.numAnimStates ?? 0) > 1 && !Dt.has(dt) ? dt : tt
        },
        Ct = new Map;
      for (const [Tt, nt] of qt) Ct.set(nt, Qt(Wt(Tt)?.root ?? Tt, nt));
      const Jt = qt.reduce(((tt, jt) => {
          let [, bt] = jt;
          return Math.max(tt, bt + 1)
        }), 0),
        Vt = Array.from({
          length: Jt
        }, ((tt, jt) => ({
          id: jt + 1,
          rotation: 0
        }))),
        pt = new Map,
        It = new Map;
      for (const [Tt, nt] of qt) {
        const tt = Wt(Tt),
          jt = dt.get(nt);
        if (void 0 !== jt) {
          const bt = Ct.get(jt);
          It.set(Tt, {
            name: Tt,
            texture: bt,
            kind: "frame"
          }), tt && !It.has(tt.root) && It.set(tt.root, {
            name: tt.root,
            texture: bt,
            kind: "frame"
          });
          continue
        }
        const bt = Ct.get(nt),
          qt = tt?.root ?? Tt;
        if (bt !== qt && It.set(qt, {
            name: qt,
            texture: bt,
            kind: "frame"
          }), tt) {
          const jt = Kt.get(tt.root);
          Vt[nt] = {
            id: jt,
            rotation: tt.rotation
          }, pt.set(bt, jt), It.set(Tt, {
            name: Tt,
            texture: bt,
            kind: "rotation"
          })
        } else pt.set(bt, nt + 1)
      }
      for (const Tt of pt.keys()) It.delete(Tt);
      for (const [Tt, nt] of bt) {
        const tt = pt.get(nt);
        void 0 === tt || pt.has(Tt) || (pt.set(Tt, tt), It.delete(Tt))
      }
      return {
        named: [...pt].sort(((tt, jt) => {
          let [bt] = tt, [dt] = jt;
          return bt < dt ? -1 : bt > dt ? 1 : 0
        })).map((tt => {
          let [jt, bt] = tt;
          return {
            name: jt,
            id: bt
          }
        })),
        aliases: [...It.values()],
        layers: Vt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);