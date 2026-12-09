export const id = 131;
export const ids = [131];
export const modules = {
  7235: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1679),
      bt = ht(1771),
      Ut = ht(4685),
      Gt = ht(781),
      et = ht(4649),
      kt = ht(5950),
      mt = ht(1504);

    function Tt(tt) {
      let {
        game: pt
      } = tt;
      const ht = (0, Gt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Lt = (0, et.h)(pt, ht),
        Tt = (0, Ut.d)(Lt),
        Ot = void 0 !== Tt.blurhash;
      return (0, mt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Tt.isLoading && !Ot && (0, mt.jsx)(bt.b, {
          loaderType: "Secondary"
        }), !Tt.failed && (null !== Tt.src || Ot) && (0, mt.jsx)("div", {
          className: Rt()("SchematicImage", kt.l, {
            SchematicImageFadeIn: Tt.fadeIn && !Ot
          }),
          style: (0, kt.h)(Tt),
          children: (0, mt.jsx)(kt.e, {
            image: Tt
          })
        }), Tt.failed && (0, mt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, mt.jsx)(At.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7356: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(7298),
      Ut = ht(1771),
      Gt = ht(1418),
      et = ht(5546),
      kt = ht(5687),
      mt = ht(1679),
      Tt = ht(5549),
      Ot = ht(7360),
      rt = ht(7362),
      ft = ht(1504);

    function Kt(tt) {
      let {
        folderName: pt,
        onTexturePackUpdated: Rt,
        disabled: Kt = !1,
        maxFileSizeMb: it,
        packOwner: qt
      } = tt;
      const {
        t: ot
      } = (0, Gt.A)(), [It, Qt] = (0, Lt.useState)(!1), [Yt, Bt] = (0, Lt.useState)(null), [Dt, Mt] = (0, Lt.useState)(null), Ct = (0, Lt.useRef)(null);
      async function jt(tt) {
        Qt(!0);
        try {
          const pt = await (0, et.q)(tt);
          if ("customGame" === qt && (0, kt.l)(pt)) return void Bt(ot(kt.e));
          if (void 0 !== it) {
            const tt = JSON.stringify(pt).length / 1048576;
            if (tt > it) return void Bt(ot("customTexturePack:packTooBig", {
              size: tt.toFixed(1),
              max: it
            }))
          }
          Bt(null), Mt(null), Rt(pt), Ct.current = pt,
            function(tt, pt) {
              const Lt = tt.modelOverrides;
              Lt && Promise.all([ht.e(267), ht.e(266)]).then((() => ht(37640))).then((ht => {
                let {
                  packDisplayName: Rt,
                  refusedPackModels: At,
                  packModelSummary: bt
                } = ht;
                const Ut = Rt(tt.metaData);
                pt(bt(Ut, At(Ut, Lt, !1)))
              })).catch((tt => {
                console.error("Checking the texture pack's models failed:", tt)
              }))
            }(pt, (tt => {
              Ct.current === pt && Mt(tt)
            }))
        } catch (pt) {
          if (pt instanceof Tt.c) {
            const tt = "customTexturePack:invalidPack" !== pt.translationKey || (0, rt.f)() ? pt.translationKey : "customTexturePack:invalidPackZip";
            Bt((0, Ot.i)(ot, tt, pt.params))
          } else console.error("Couldn't read the texture pack", pt), Bt(ot("customTexturePack:errorTitle"))
        } finally {
          Qt(!1)
        }
      }
      const {
        getRootProps: lt,
        getInputProps: Xt,
        isDragActive: st,
        open: dt
      } = (0, bt.d)({
        onDrop: jt,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Kt
      });
      return (0, ft.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, ft.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [ot("settingsMenu:customTextureWarning"), ".", (0, ft.jsx)("br", {}), ot("settingsMenu:viewDocumentation"), ":", " ", (0, ft.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Yt && (0, ft.jsxs)("div", {
          className: "CustomTextureError",
          children: [ot("general:error"), ": ", Yt]
        }), Dt && (0, ft.jsx)("div", {
          className: "CustomTextureError",
          children: Dt
        }), (0, ft.jsxs)("div", {
          ...lt({
            className: At()("CustomTextureFolderUpload", {
              ActiveDrag: st,
              Disabled: Kt
            })
          }),
          children: [(0, ft.jsx)("input", {
            ...Xt({
              webkitdirectory: "true"
            })
          }), It && (0, ft.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, ft.jsx)(Ut.b, {})
          }), !It && !st && pt && (0, ft.jsxs)(ft.Fragment, {
            children: [(0, ft.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, ft.jsx)(mt.e, {
                name: "folder-image"
              })
            }), (0, ft.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: pt
            })]
          }), !It && (st || !pt) && (0, ft.jsxs)(ft.Fragment, {
            children: [(0, ft.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, ft.jsx)(mt.e, {
                name: "up-from-bracket"
              })
            }), (0, ft.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: ot((0, rt.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !It && (0, ft.jsx)(rt.c, {
            disabled: Kt,
            openFolderPicker: dt,
            onFiles: tt => {
              jt(tt)
            }
          })]
        })]
      })
    }
  },
  7362: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      f: () => et
    });
    var Lt = ht(64),
      Rt = ht(1762),
      At = ht(1418),
      bt = ht(97),
      Ut = ht(5502),
      Gt = ht(1504);

    function et() {
      return !(0, bt.isMobile)()
    }

    function kt(tt) {
      let {
        disabled: pt,
        openFolderPicker: ht,
        onFiles: bt
      } = tt;
      const {
        t: kt
      } = (0, At.A)(), mt = (0, Lt.useRef)(null);
      return (0, Gt.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Gt.jsx)("input", {
          ref: mt,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(tt) {
            const pt = Array.from(tt.target.files);
            tt.target.value = "", bt(pt)
          }
        }), et() && (0, Gt.jsx)(Rt.e, {
          disabled: pt,
          onClick: ht,
          children: kt("general:chooseFolder")
        }), (0, Gt.jsx)(Rt.e, {
          disabled: pt,
          onClick: () => {
            (0, Ut.f)(mt.current)
          },
          children: kt("general:chooseZip")
        })]
      })
    }
  },
  7327: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => rt,
      g: () => It,
      j: () => ft,
      n: () => ot
    });
    var Lt = ht(64),
      Rt = ht(7332),
      At = ht(6176),
      bt = ht(1646),
      Ut = ht(4587),
      Gt = ht(1330),
      et = ht.n(Gt),
      kt = ht(1631),
      mt = ht(2169),
      Tt = ht(7347),
      Ot = ht(1504);

    function rt(tt) {
      let {
        label: pt,
        onClick: ht,
        checked: Lt,
        circleInfoText: Rt,
        className: Ut,
        disabled: Gt,
        note: kt
      } = tt;
      return (0, Ot.jsxs)("div", {
        "aria-disabled": Gt || void 0,
        "data-pad-focusable": !0,
        className: et()("SettingBox CheckboxContainer", {
          [Ut]: Ut,
          SettingBoxDisabled: Gt
        }),
        onClick: () => {
          Gt || ht(!Lt)
        },
        children: [(0, Ot.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Ot.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Ot.jsx)(At.d, {
              className: "SettingsCheckbox",
              checked: Lt,
              disabled: Gt,
              onChange: () => {}
            })
          }), (0, Ot.jsxs)("div", {
            className: "CheckboxText",
            children: [pt, Rt && (0, Ot.jsx)("span", {
              onClick: tt => tt.stopPropagation(),
              children: (0, Ot.jsx)(bt.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Rt
              })
            })]
          })]
        }), kt && (0, Ot.jsx)("div", {
          className: "SettingNote",
          children: kt
        })]
      })
    }

    function ft(tt) {
      let {
        name: pt,
        onChange: ht,
        min: Rt,
        max: At,
        step: Ut,
        initValue: Gt,
        circleInfoText: kt,
        format: mt,
        formatLabel: Tt = mt,
        className: rt,
        padStep: ft,
        disabled: Kt = !1,
        selectableMax: it,
        cappedNote: ot,
        cappedNoteOnPush: It = !1,
        note: Qt,
        onChangeComplete: Yt,
        labelAction: Bt
      } = tt;
      const [Dt, Mt] = (0, Lt.useState)(Gt), Ct = (0, Lt.useRef)(Gt), [jt, lt] = (0, Lt.useState)(!1);
      (0, Lt.useEffect)((() => {
        Gt !== Ct.current && lt(!1), Ct.current = Gt, Mt(Gt)
      }), [Gt]), (0, Lt.useEffect)((() => {
        lt(!1)
      }), [it]);
      const Xt = void 0 !== it && it < At,
        st = Xt ? {
          "--slider-selectable": (it - Rt) / (At - Rt)
        } : void 0,
        dt = Xt && ot && (!It || jt) ? ot : Qt,
        Wt = (0, Ot.jsxs)("div", {
          className: "SliderText",
          children: [`${pt}: ${Tt?Tt(Dt):Dt}`, kt && (0, Ot.jsx)(bt.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: kt
          })]
        });
      return (0, Ot.jsxs)("div", {
        className: et()("SettingBox SettingsSliderDiv", {
          [rt]: rt,
          SettingBoxDisabled: Kt,
          SliderCapped: Xt
        }),
        style: st,
        children: [void 0 === Bt && Wt, void 0 !== Bt && (0, Ot.jsxs)("div", {
          className: "SliderHeader",
          children: [Wt, Bt]
        }), (0, Ot.jsx)("div", {
          className: "SliderDiv",
          children: (0, Ot.jsx)(qt, {
            value: Dt,
            min: Rt,
            max: At,
            step: Ut,
            onChange: tt => {
              if (Xt && tt > it && lt(!0), Xt && tt >= it && Dt === it) return;
              const pt = Xt ? Math.min(tt, it) : tt;
              Xt && pt < it && lt(!1), Ct.current = pt, Mt(pt), ht(pt)
            },
            onChangeComplete: Yt && (() => {
              Yt(Ct.current)
            }),
            format: mt,
            padStep: ft,
            disabled: Kt
          })
        }), dt && (0, Ot.jsx)("div", {
          className: "SettingNote",
          children: dt
        })]
      })
    }
    const Kt = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function it(tt) {
      var pt;
      return (null !== (pt = String(tt).split(".")[1]) && void 0 !== pt ? pt : "").length
    }

    function qt(tt) {
      let {
        value: pt,
        min: ht,
        max: At,
        step: bt,
        onChange: Ut,
        orientation: Gt,
        reverse: et,
        setIsChanging: kt,
        tooltip: mt,
        labels: rt,
        handleLabel: ft,
        format: qt,
        onChangeStart: ot,
        onChangeComplete: It,
        padStep: Qt,
        disabled: Yt = !1
      } = tt;
      const Bt = (0, Lt.useRef)(null),
        Dt = (0, Lt.useRef)(null);
      (0, Lt.useLayoutEffect)((() => {
        var tt, pt, ht;
        const Lt = null !== (tt = null === (pt = Bt.current) || void 0 === pt ? void 0 : pt.querySelector(".rangeslider")) && void 0 !== tt ? tt : null;
        null === Lt || void 0 === Lt || Lt.setAttribute("data-pad-slider", ""), null === Lt || void 0 === Lt || Lt.setAttribute("data-pad-focusable", ""), null === Lt || void 0 === Lt || null === (ht = Lt.querySelector(".rangeslider__handle")) || void 0 === ht || ht.setAttribute("data-pad-slider-handle", ""), Dt.current = Lt
      }), []), (0, Lt.useLayoutEffect)((() => {
        var tt, pt;
        Yt ? null === (tt = Dt.current) || void 0 === tt || tt.setAttribute("aria-disabled", "true") : null === (pt = Dt.current) || void 0 === pt || pt.removeAttribute("aria-disabled")
      }), [Yt]);
      const Mt = Math.max(it(bt), it(ht)),
        Ct = tt => {
          if (tt >= At) return At;
          if (tt <= ht) return ht;
          const pt = Number((Math.round((tt - ht) / bt) * bt + ht).toFixed(Mt));
          return Math.min(At, Math.max(ht, pt))
        },
        jt = (0, Lt.useRef)(It);
      jt.current = It, (0, Lt.useEffect)((() => {
        const tt = Bt.current;
        if (!tt) return;
        const pt = tt => {
          var pt;
          Kt.has(tt.key) && (null === (pt = jt.current) || void 0 === pt || pt.call(jt))
        };
        return tt.addEventListener("keyup", pt), () => {
          tt.removeEventListener("keyup", pt)
        }
      }), []);
      const lt = (0, Lt.useRef)(null),
        Xt = (0, Lt.useRef)((() => {}));
      Xt.current = () => {
        null === kt || void 0 === kt || kt(!1), null === It || void 0 === It || It()
      }, (0, Lt.useLayoutEffect)((() => {
        const tt = lt.current,
          pt = Bt.current;
        let ht = !1;
        const Lt = () => {
            tt.state.active && tt.handleEnd()
          },
          Rt = tt => {
            ht = Array.from(tt.touches).some((tt => tt.target instanceof Node && pt.contains(tt.target))), "touchcancel" !== tt.type || ht || Lt()
          },
          At = () => {
            ht || document.hasFocus() || Lt()
          },
          bt = tt => {
            ht || tt.buttons !== 1 << [0, 2, 1][tt.button] || Lt()
          };
        return pt.addEventListener("touchstart", Rt, !0), pt.addEventListener("touchend", Rt, !0), pt.addEventListener("touchcancel", Rt, !0), window.addEventListener("blur", At), document.addEventListener("mousedown", bt, !0), () => {
          pt.removeEventListener("touchstart", Rt, !0), pt.removeEventListener("touchend", Rt, !0), pt.removeEventListener("touchcancel", Rt, !0), window.removeEventListener("blur", At), document.removeEventListener("mousedown", bt, !0), document.removeEventListener("mousemove", tt.handleDrag), document.removeEventListener("mouseup", tt.handleEnd), tt.state.active && Xt.current()
        }
      }), []);
      const st = (0, Lt.useRef)(!1);
      return (0, Tt.f)(Dt, {
        adjust: tt => {
          if (Yt) return;
          const Lt = null !== Qt && void 0 !== Qt ? Qt : Math.max(bt, Math.round((At - ht) / 20 / bt) * bt),
            Rt = Ct(pt + tt * Lt * (et ? -1 : 1));
          Rt !== pt && (null === ot || void 0 === ot || ot(), Ut(Rt), null === It || void 0 === It || It())
        },
        setFraction: tt => {
          if (Yt) return;
          const Lt = Ct(ht + (et ? 1 - tt : tt) * (At - ht));
          Lt !== pt && (st.current || (st.current = !0, null === ot || void 0 === ot || ot()), Ut(Lt))
        },
        endDrag: () => {
          st.current && (st.current = !1, null === It || void 0 === It || It())
        }
      }), (0, Ot.jsx)("div", {
        ref: Bt,
        style: {
          display: "contents"
        },
        children: (0, Ot.jsx)(Rt.b, {
          ref: lt,
          value: pt,
          min: ht,
          max: At,
          step: bt,
          onChange: (tt, pt) => {
            if ("keydown" !== pt.type) {
              if ("mousemove" === pt.type && 0 === pt.buttons) return void lt.current.handleEnd();
              if (lt.current.state.limit <= 0) return
            }
            Ut(Ct(tt))
          },
          orientation: Gt,
          reverse: et,
          tooltip: mt,
          labels: rt,
          handleLabel: ft,
          format: qt,
          onChangeStart: () => {
            null === ot || void 0 === ot || ot(), null === kt || void 0 === kt || kt(!0)
          },
          onChangeComplete: () => {
            Xt.current()
          }
        })
      })
    }
    async function ot() {
      const tt = kt.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await tt.getResult() && (0, mt.reloadBloxd)()
    }

    function It(tt) {
      let {
        label: pt,
        options: ht,
        value: Lt,
        onChange: Rt,
        circleInfoText: At
      } = tt;
      return (0, Ot.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Ot.jsxs)("div", {
          className: "SliderText",
          children: [pt, At && (0, Ot.jsx)(bt.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: At
          })]
        }), (0, Ot.jsx)(Ut.c, {
          ariaLabel: pt,
          options: ht,
          value: Lt,
          onChange: Rt
        })]
      })
    }
  },
  7325: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Kt,
      g: () => it
    });
    var Lt = ht(5546),
      Rt = ht(2707),
      At = ht(64),
      bt = ht(1330),
      Ut = ht.n(bt),
      Gt = ht(1771),
      et = ht(5543),
      kt = ht(1631),
      mt = ht(7327),
      Tt = ht(7356),
      Ot = ht(1026),
      rt = ht(7366),
      ft = ht(1504);

    function Kt(tt) {
      var pt;
      let {
        setApplySettingsCallback: ht
      } = tt;
      const [, bt] = (0, At.useReducer)((tt => tt + 1), 0), Ut = (0, At.useRef)(!1), Gt = (0, At.useRef)(null);

      function Kt(tt, pt) {
        et.b.setFromJson(tt, "player");
        const Lt = et.b.saveTexturePack();
        if (Ot.A) {
          const tt = et.b.toJson();
          Lt.then((pt => {
            pt && (0, rt.d)(tt)
          }))
        } else Ut.current ||= pt, Gt.current !== et.b.getId() || et.b.getId() === Rt.s.CUSTOM && Ut.current ? ht((() => mt.n)) : ht(null);
        bt()
      }
      async function qt(tt) {
        if (et.b.getId() !== tt.metaData.id) {
          if (et.b.getId() === Rt.s.CUSTOM && et.b.getFromFolderName()) {
            const tt = kt.NotificationProvider.showPromptPopup({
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
          Kt(tt, !1)
        }
      }(0, At.useEffect)((() => {
        Gt.current = et.b.getId()
      }), []);
      const ot = Lt.c,
        It = [ot, ...Object.values(Rt.s).filter((tt => tt !== ot))];
      return (0, ft.jsx)(ft.Fragment, {
        children: (0, ft.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, ft.jsx)("div", {
            className: "TexturePackList",
            children: It.map((tt => (0, ft.jsx)(it, {
              id: tt,
              isSelected: tt === et.b.getId(),
              setSelected: qt
            }, tt)))
          }), et.b.getId() === Rt.s.CUSTOM && (0, ft.jsx)(Tt.c, {
            folderName: null !== (pt = et.b.getFromFolderName()) && void 0 !== pt ? pt : null,
            onTexturePackUpdated: function(tt) {
              Kt(tt, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function it(tt) {
      let {
        id: pt,
        isSelected: ht,
        setSelected: bt,
        disabled: et = !1
      } = tt;
      const [kt, mt] = (0, At.useState)(!0), [Tt, Ot] = (0, At.useState)(""), [rt, Kt] = (0, At.useState)(""), [it, qt] = (0, At.useState)(""), ot = (0, At.useRef)({});
      return (0, At.useEffect)((() => {
        (0, Lt.m)(pt).then((tt => {
          var pt;
          tt && (ot.current = tt, mt(!1), Ot(ot.current.metaData.name), Kt(ot.current.metaData.author), qt(null !== (pt = ot.current.metaData.previewImage) && void 0 !== pt ? pt : ""))
        })).catch((tt => {
          console.warn(`Failed to fetch texture pack ${pt}`, tt)
        }))
      }), [pt]), (0, ft.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": et || void 0,
        className: Ut()("TexturePack", {
          Selected: ht,
          Custom: pt === Rt.s.CUSTOM,
          Disabled: et
        }),
        onClick: () => {
          kt || et || bt(ot.current)
        },
        children: [(0, ft.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: it ? `url(${it})` : void 0
          }
        }), kt && (0, ft.jsx)("div", {
          className: "TexturePackName",
          children: (0, ft.jsx)(Gt.b, {})
        }), !kt && Tt && (0, ft.jsx)("div", {
          className: "TexturePackName",
          children: Tt
        }), !kt && rt && (0, ft.jsx)("div", {
          className: "TexturePackAuthor",
          children: rt
        })]
      })
    }
  },
  7360: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      g: () => bt,
      i: () => At
    });
    var Lt = ht(5203);
    const Rt = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];

    function At(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Lt = {};
      for (const Rt in ht) Lt[Rt] = `\0${Rt}\0`;
      return tt(pt, Lt).replace(/\0(\w+)\0/g, ((tt, pt) => ht[pt]))
    }

    function bt(tt) {
      return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
    }

    function Ut(tt) {
      const pt = new Map(tt.map((tt => [Gt(tt).join("."), tt])));
      if (0 === pt.size) return [];
      const ht = kt([...pt.values()]);
      return 0 === ht[0].length ? [] : ht
    }

    function Gt(tt) {
      return Rt.map((pt => pt(tt)))
    }
    const et = Rt.map((tt => new Set(Lt.e.map(tt)).size));

    function kt(tt) {
      const pt = Rt.map((pt => new Set(tt.map(pt)))),
        ht = pt.reduce(((tt, pt) => tt * pt.size), 1),
        Lt = pt.every(((tt, pt) => 1 === tt.size || tt.size === et[pt]));
      if (ht === tt.length && Lt) return [Rt.filter(((tt, ht) => 1 === pt[ht].size)).map((pt => pt(tt[0])))];
      let At = null;
      for (let bt = 0; bt < Rt.length; bt++) {
        if (1 === pt[bt].size) continue;
        const ht = mt(tt, Rt[bt]).flatMap(kt);
        (null === At || ht.length < At.length) && (At = ht)
      }
      return At
    }

    function mt(tt, pt) {
      const ht = new Map;
      for (const Rt of tt) {
        var Lt;
        const tt = pt(Rt);
        ht.set(tt, [...null !== (Lt = ht.get(tt)) && void 0 !== Lt ? Lt : [], Rt])
      }
      return [...ht.values()]
    }
  },
  7347: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      f: () => bt
    });
    var Lt = ht(64);
    const Rt = new WeakMap,
      At = tt => {
        var pt;
        const ht = tt.closest("[data-pad-slider]");
        return ht && null !== (pt = Rt.get(ht)) && void 0 !== pt ? pt : null
      },
      bt = (tt, pt) => {
        const ht = (0, Lt.useRef)(pt);
        ht.current = pt, (0, Lt.useEffect)((() => {
          if (tt.current) return ((tt, pt) => (Rt.set(tt, pt), () => {
            Rt.get(tt) === pt && Rt.delete(tt)
          }))(tt.current, {
            adjust: tt => {
              ht.current.adjust(tt)
            },
            setFraction: tt => {
              ht.current.setFraction(tt)
            },
            endDrag: () => {
              ht.current.endDrag()
            }
          })
        }), [tt])
      }
  },
  7374: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return bt(tt, pt)
    }

    function Rt(tt, pt) {
      return bt(At(tt), At(pt))
    }

    function At(tt) {
      var pt, ht, Lt, Rt, At;
      return {
        textureOverrides: null !== (pt = tt.textureOverrides) && void 0 !== pt ? pt : {},
        modelOverrides: null !== (ht = tt.modelOverrides) && void 0 !== ht ? ht : {},
        skyBoxes: null !== (Lt = tt.skyBoxes) && void 0 !== Lt ? Lt : {},
        customCss: null !== (Rt = tt.customCss) && void 0 !== Rt ? Rt : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (At = tt.animations) && void 0 !== At ? At : {}
      }
    }

    function bt(tt, pt) {
      if (tt === pt) return !0;
      if ("object" !== typeof tt || "object" !== typeof pt || null === tt || null === pt || Array.isArray(tt) !== Array.isArray(pt)) return !1;
      const ht = tt,
        Lt = pt,
        Rt = Object.keys(ht);
      return Rt.length === Object.keys(Lt).length && Rt.every((tt => Object.prototype.hasOwnProperty.call(Lt, tt) && bt(ht[tt], Lt[tt])))
    }
    ht.d(pt, {
      b: () => Rt,
      f: () => Lt
    })
  },
  7366: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      f: () => Ut
    });
    var Lt = ht(2707),
      Rt = ht(7374);
    let At = null;

    function bt(tt) {
      At = {
        pack: tt.metaData.id === Lt.c ? null : tt
      }
    }

    function Ut(tt) {
      return !(null === At || !(0, Rt.f)(At.pack, tt)) && (At = null, !0)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);