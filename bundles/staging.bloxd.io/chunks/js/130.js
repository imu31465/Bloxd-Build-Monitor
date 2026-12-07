export const id = 130;
export const ids = [130];
export const modules = {
  6921: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => wb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1729),
      Sb = Qb(1821),
      rb = Qb(4551),
      fb = Qb(810),
      mb = Qb(4515),
      Ab = Qb(5607),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        game: Lb
      } = bb;
      const Qb = (0, fb.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Yb = (0, mb.g)(Lb, Qb),
        wb = (0, rb.c)(Yb),
        Xb = void 0 !== wb.blurhash;
      return (0, Fb.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [wb.isLoading && !Xb && (0, Fb.jsx)(Sb.c, {
          loaderType: "Secondary"
        }), !wb.failed && (null !== wb.src || Xb) && (0, Fb.jsx)("div", {
          className: Vb()("SchematicImage", Ab.e, {
            SchematicImageFadeIn: wb.fadeIn && !Xb
          }),
          style: (0, Ab.d)(wb),
          children: (0, Fb.jsx)(Ab.b, {
            image: wb
          })
        }), wb.failed && (0, Fb.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Fb.jsx)(Hb.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7064: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(6988),
      rb = Qb(1821),
      fb = Qb(1477),
      mb = Qb(5234),
      Ab = Qb(5368),
      Fb = Qb(1729),
      wb = Qb(5238),
      Xb = Qb(7066),
      Gb = Qb(7070),
      Tb = Qb(1569);

    function kb(bb) {
      let {
        folderName: Lb,
        onTexturePackUpdated: Vb,
        disabled: kb = !1,
        maxFileSizeMb: ib,
        packOwner: ab
      } = bb;
      const {
        t: lb
      } = (0, fb.F)(), [Nb, sb] = (0, Yb.useState)(!1), [xb, zb] = (0, Yb.useState)(null), [Pb, gb] = (0, Yb.useState)(null), Jb = (0, Yb.useRef)(null);
      async function eb(bb) {
        sb(!0);
        try {
          const Lb = await (0, mb.p)(bb);
          if ("customGame" === ab && (0, Ab.k)(Lb)) return void zb(lb(Ab.c));
          if (void 0 !== ib) {
            const bb = JSON.stringify(Lb).length / 1048576;
            if (bb > ib) return void zb(lb("customTexturePack:packTooBig", {
              size: bb.toFixed(1),
              max: ib
            }))
          }
          zb(null), gb(null), Vb(Lb), Jb.current = Lb,
            function(bb, Lb) {
              const Yb = bb.modelOverrides;
              Yb && Promise.all([Qb.e(261), Qb.e(260)]).then((() => Qb(37042))).then((Qb => {
                let {
                  packDisplayName: Vb,
                  refusedPackModels: Hb,
                  packModelSummary: Sb
                } = Qb;
                const rb = Vb(bb.metaData);
                Lb(Sb(rb, Hb(rb, Yb, !1)))
              })).catch((bb => {
                console.error("Checking the texture pack's models failed:", bb)
              }))
            }(Lb, (bb => {
              Jb.current === Lb && gb(bb)
            }))
        } catch (Lb) {
          if (Lb instanceof wb.e) {
            const bb = "customTexturePack:invalidPack" !== Lb.translationKey || (0, Gb.c)() ? Lb.translationKey : "customTexturePack:invalidPackZip";
            zb((0, Xb.i)(lb, bb, Lb.params))
          } else console.error("Couldn't read the texture pack", Lb), zb(lb("customTexturePack:errorTitle"))
        } finally {
          sb(!1)
        }
      }
      const {
        getRootProps: Kb,
        getInputProps: pb,
        isDragActive: Mb,
        open: ob
      } = (0, Sb.c)({
        onDrop: eb,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: kb
      });
      return (0, Tb.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Tb.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [lb("settingsMenu:customTextureWarning"), ".", (0, Tb.jsx)("br", {}), lb("settingsMenu:viewDocumentation"), ":", " ", (0, Tb.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), xb && (0, Tb.jsxs)("div", {
          className: "CustomTextureError",
          children: [lb("general:error"), ": ", xb]
        }), Pb && (0, Tb.jsx)("div", {
          className: "CustomTextureError",
          children: Pb
        }), (0, Tb.jsxs)("div", {
          ...Kb({
            className: Hb()("CustomTextureFolderUpload", {
              ActiveDrag: Mb,
              Disabled: kb
            })
          }),
          children: [(0, Tb.jsx)("input", {
            ...pb({
              webkitdirectory: "true"
            })
          }), Nb && (0, Tb.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Tb.jsx)(rb.c, {})
          }), !Nb && !Mb && Lb && (0, Tb.jsxs)(Tb.Fragment, {
            children: [(0, Tb.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Tb.jsx)(Fb.b, {
                name: "folder-image"
              })
            }), (0, Tb.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Lb
            })]
          }), !Nb && (Mb || !Lb) && (0, Tb.jsxs)(Tb.Fragment, {
            children: [(0, Tb.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Tb.jsx)(Fb.b, {
                name: "up-from-bracket"
              })
            }), (0, Tb.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: lb((0, Gb.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Nb && (0, Tb.jsx)(Gb.b, {
            disabled: kb,
            openFolderPicker: ob,
            onFiles: bb => {
              eb(bb)
            }
          })]
        })]
      })
    }
  },
  7070: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      c: () => mb
    });
    var Yb = Qb(73),
      Vb = Qb(1811),
      Hb = Qb(1477),
      Sb = Qb(111),
      rb = Qb(5178),
      fb = Qb(1569);

    function mb() {
      return !(0, Sb.isMobile)()
    }

    function Ab(bb) {
      let {
        disabled: Lb,
        openFolderPicker: Qb,
        onFiles: Sb
      } = bb;
      const {
        t: Ab
      } = (0, Hb.F)(), Fb = (0, Yb.useRef)(null);
      return (0, fb.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fb.jsx)("input", {
          ref: Fb,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(bb) {
            const Lb = Array.from(bb.target.files);
            bb.target.value = "", Sb(Lb)
          }
        }), mb() && (0, fb.jsx)(Vb.e, {
          disabled: Lb,
          onClick: Qb,
          children: Ab("general:chooseFolder")
        }), (0, fb.jsx)(Vb.e, {
          disabled: Lb,
          onClick: () => {
            (0, rb.g)(Fb.current)
          },
          children: Ab("general:chooseZip")
        })]
      })
    }
  },
  7026: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Gb,
      g: () => Nb,
      j: () => Tb,
      k: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(7034),
      Hb = Qb(5878),
      Sb = Qb(1710),
      rb = Qb(4449),
      fb = Qb(1385),
      mb = Qb.n(fb),
      Ab = Qb(1694),
      Fb = Qb(2169),
      wb = Qb(7060),
      Xb = Qb(1569);

    function Gb(bb) {
      let {
        label: Lb,
        onClick: Qb,
        checked: Yb,
        circleInfoText: Vb,
        className: rb,
        disabled: fb,
        note: Ab
      } = bb;
      return (0, Xb.jsxs)("div", {
        "aria-disabled": fb || void 0,
        "data-pad-focusable": !0,
        className: mb()("SettingBox CheckboxContainer", {
          [rb]: rb,
          SettingBoxDisabled: fb
        }),
        onClick: () => {
          fb || Qb(!Yb)
        },
        children: [(0, Xb.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Xb.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Xb.jsx)(Hb.c, {
              className: "SettingsCheckbox",
              checked: Yb,
              disabled: fb,
              onChange: () => {}
            })
          }), (0, Xb.jsxs)("div", {
            className: "CheckboxText",
            children: [Lb, Vb && (0, Xb.jsx)("span", {
              onClick: bb => bb.stopPropagation(),
              children: (0, Xb.jsx)(Sb.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Vb
              })
            })]
          })]
        }), Ab && (0, Xb.jsx)("div", {
          className: "SettingNote",
          children: Ab
        })]
      })
    }

    function Tb(bb) {
      let {
        name: Lb,
        onChange: Qb,
        min: Vb,
        max: Hb,
        step: rb,
        initValue: fb,
        circleInfoText: Ab,
        format: Fb,
        formatLabel: wb = Fb,
        className: Gb,
        padStep: Tb,
        disabled: kb = !1,
        selectableMax: ib,
        cappedNote: lb,
        cappedNoteOnPush: Nb = !1,
        note: sb,
        onChangeComplete: xb,
        labelAction: zb
      } = bb;
      const [Pb, gb] = (0, Yb.useState)(fb), Jb = (0, Yb.useRef)(fb), [eb, Kb] = (0, Yb.useState)(!1);
      (0, Yb.useEffect)((() => {
        fb !== Jb.current && Kb(!1), Jb.current = fb, gb(fb)
      }), [fb]), (0, Yb.useEffect)((() => {
        Kb(!1)
      }), [ib]);
      const pb = void 0 !== ib && ib < Hb,
        Mb = pb ? {
          "--slider-selectable": (ib - Vb) / (Hb - Vb)
        } : void 0,
        ob = pb && lb && (!Nb || eb) ? lb : sb,
        jb = (0, Xb.jsxs)("div", {
          className: "SliderText",
          children: [`${Lb}: ${wb?wb(Pb):Pb}`, Ab && (0, Xb.jsx)(Sb.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ab
          })]
        });
      return (0, Xb.jsxs)("div", {
        className: mb()("SettingBox SettingsSliderDiv", {
          [Gb]: Gb,
          SettingBoxDisabled: kb,
          SliderCapped: pb
        }),
        style: Mb,
        children: [void 0 === zb && jb, void 0 !== zb && (0, Xb.jsxs)("div", {
          className: "SliderHeader",
          children: [jb, zb]
        }), (0, Xb.jsx)("div", {
          className: "SliderDiv",
          children: (0, Xb.jsx)(ab, {
            value: Pb,
            min: Vb,
            max: Hb,
            step: rb,
            onChange: bb => {
              if (pb && bb > ib && Kb(!0), pb && bb >= ib && Pb === ib) return;
              const Lb = pb ? Math.min(bb, ib) : bb;
              pb && Lb < ib && Kb(!1), Jb.current = Lb, gb(Lb), Qb(Lb)
            },
            onChangeComplete: xb && (() => {
              xb(Jb.current)
            }),
            format: Fb,
            padStep: Tb,
            disabled: kb
          })
        }), ob && (0, Xb.jsx)("div", {
          className: "SettingNote",
          children: ob
        })]
      })
    }
    const kb = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function ib(bb) {
      var Lb;
      return (null !== (Lb = String(bb).split(".")[1]) && void 0 !== Lb ? Lb : "").length
    }

    function ab(bb) {
      let {
        value: Lb,
        min: Qb,
        max: Hb,
        step: Sb,
        onChange: rb,
        orientation: fb,
        reverse: mb,
        setIsChanging: Ab,
        tooltip: Fb,
        labels: Gb,
        handleLabel: Tb,
        format: ab,
        onChangeStart: lb,
        onChangeComplete: Nb,
        padStep: sb,
        disabled: xb = !1
      } = bb;
      const zb = (0, Yb.useRef)(null),
        Pb = (0, Yb.useRef)(null);
      (0, Yb.useLayoutEffect)((() => {
        var bb, Lb, Qb;
        const Yb = null !== (bb = null === (Lb = zb.current) || void 0 === Lb ? void 0 : Lb.querySelector(".rangeslider")) && void 0 !== bb ? bb : null;
        null === Yb || void 0 === Yb || Yb.setAttribute("data-pad-slider", ""), null === Yb || void 0 === Yb || Yb.setAttribute("data-pad-focusable", ""), null === Yb || void 0 === Yb || null === (Qb = Yb.querySelector(".rangeslider__handle")) || void 0 === Qb || Qb.setAttribute("data-pad-slider-handle", ""), Pb.current = Yb
      }), []), (0, Yb.useLayoutEffect)((() => {
        var bb, Lb;
        xb ? null === (bb = Pb.current) || void 0 === bb || bb.setAttribute("aria-disabled", "true") : null === (Lb = Pb.current) || void 0 === Lb || Lb.removeAttribute("aria-disabled")
      }), [xb]);
      const gb = Math.max(ib(Sb), ib(Qb)),
        Jb = bb => {
          if (bb >= Hb) return Hb;
          if (bb <= Qb) return Qb;
          const Lb = Number((Math.round((bb - Qb) / Sb) * Sb + Qb).toFixed(gb));
          return Math.min(Hb, Math.max(Qb, Lb))
        },
        eb = (0, Yb.useRef)(Nb);
      eb.current = Nb, (0, Yb.useEffect)((() => {
        const bb = zb.current;
        if (!bb) return;
        const Lb = bb => {
          var Lb;
          kb.has(bb.key) && (null === (Lb = eb.current) || void 0 === Lb || Lb.call(eb))
        };
        return bb.addEventListener("keyup", Lb), () => {
          bb.removeEventListener("keyup", Lb)
        }
      }), []);
      const Kb = (0, Yb.useRef)(null),
        pb = (0, Yb.useRef)((() => {}));
      pb.current = () => {
        null === Ab || void 0 === Ab || Ab(!1), null === Nb || void 0 === Nb || Nb()
      }, (0, Yb.useLayoutEffect)((() => {
        const bb = Kb.current,
          Lb = zb.current;
        let Qb = !1;
        const Yb = () => {
            bb.state.active && bb.handleEnd()
          },
          Vb = bb => {
            Qb = Array.from(bb.touches).some((bb => bb.target instanceof Node && Lb.contains(bb.target))), "touchcancel" !== bb.type || Qb || Yb()
          },
          Hb = () => {
            Qb || document.hasFocus() || Yb()
          },
          Sb = bb => {
            Qb || bb.buttons !== 1 << [0, 2, 1][bb.button] || Yb()
          };
        return Lb.addEventListener("touchstart", Vb, !0), Lb.addEventListener("touchend", Vb, !0), Lb.addEventListener("touchcancel", Vb, !0), window.addEventListener("blur", Hb), document.addEventListener("mousedown", Sb, !0), () => {
          Lb.removeEventListener("touchstart", Vb, !0), Lb.removeEventListener("touchend", Vb, !0), Lb.removeEventListener("touchcancel", Vb, !0), window.removeEventListener("blur", Hb), document.removeEventListener("mousedown", Sb, !0), document.removeEventListener("mousemove", bb.handleDrag), document.removeEventListener("mouseup", bb.handleEnd), bb.state.active && pb.current()
        }
      }), []);
      const Mb = (0, Yb.useRef)(!1);
      return (0, wb.g)(Pb, {
        adjust: bb => {
          if (xb) return;
          const Yb = null !== sb && void 0 !== sb ? sb : Math.max(Sb, Math.round((Hb - Qb) / 20 / Sb) * Sb),
            Vb = Jb(Lb + bb * Yb * (mb ? -1 : 1));
          Vb !== Lb && (null === lb || void 0 === lb || lb(), rb(Vb), null === Nb || void 0 === Nb || Nb())
        },
        setFraction: bb => {
          if (xb) return;
          const Yb = Jb(Qb + (mb ? 1 - bb : bb) * (Hb - Qb));
          Yb !== Lb && (Mb.current || (Mb.current = !0, null === lb || void 0 === lb || lb()), rb(Yb))
        },
        endDrag: () => {
          Mb.current && (Mb.current = !1, null === Nb || void 0 === Nb || Nb())
        }
      }), (0, Xb.jsx)("div", {
        ref: zb,
        style: {
          display: "contents"
        },
        children: (0, Xb.jsx)(Vb.b, {
          ref: Kb,
          value: Lb,
          min: Qb,
          max: Hb,
          step: Sb,
          onChange: (bb, Lb) => {
            if ("keydown" !== Lb.type) {
              if ("mousemove" === Lb.type && 0 === Lb.buttons) return void Kb.current.handleEnd();
              if (Kb.current.state.limit <= 0) return
            }
            rb(Jb(bb))
          },
          orientation: fb,
          reverse: mb,
          tooltip: Fb,
          labels: Gb,
          handleLabel: Tb,
          format: ab,
          onChangeStart: () => {
            null === lb || void 0 === lb || lb(), null === Ab || void 0 === Ab || Ab(!0)
          },
          onChangeComplete: () => {
            pb.current()
          }
        })
      })
    }
    async function lb() {
      const bb = Ab.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await bb.getResult() && (0, Fb.reloadBloxd)()
    }

    function Nb(bb) {
      let {
        label: Lb,
        options: Qb,
        value: Yb,
        onChange: Vb,
        circleInfoText: Hb
      } = bb;
      return (0, Xb.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Xb.jsxs)("div", {
          className: "SliderText",
          children: [Lb, Hb && (0, Xb.jsx)(Sb.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Hb
          })]
        }), (0, Xb.jsx)(rb.d, {
          ariaLabel: Lb,
          options: Qb,
          value: Yb,
          onChange: Vb
        })]
      })
    }
  },
  7023: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => kb,
      f: () => ib
    });
    var Yb = Qb(5234),
      Vb = Qb(2737),
      Hb = Qb(73),
      Sb = Qb(1385),
      rb = Qb.n(Sb),
      fb = Qb(1821),
      mb = Qb(5228),
      Ab = Qb(1694),
      Fb = Qb(7026),
      wb = Qb(7064),
      Xb = Qb(1050),
      Gb = Qb(7074),
      Tb = Qb(1569);

    function kb(bb) {
      var Lb;
      let {
        setApplySettingsCallback: Qb
      } = bb;
      const [, Sb] = (0, Hb.useReducer)((bb => bb + 1), 0), rb = (0, Hb.useRef)(!1), fb = (0, Hb.useRef)(null);

      function kb(bb, Lb) {
        mb.b.setFromJson(bb, "player");
        const Yb = mb.b.saveTexturePack();
        if (Xb.I) {
          const bb = mb.b.toJson();
          Yb.then((Lb => {
            Lb && (0, Gb.e)(bb)
          }))
        } else rb.current ||= Lb, fb.current !== mb.b.getId() || mb.b.getId() === Vb.p.CUSTOM && rb.current ? Qb((() => Fb.k)) : Qb(null);
        Sb()
      }
      async function ab(bb) {
        if (mb.b.getId() !== bb.metaData.id) {
          if (mb.b.getId() === Vb.p.CUSTOM && mb.b.getFromFolderName()) {
            const bb = Ab.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await bb.getResult()) return
          }
          kb(bb, !1)
        }
      }(0, Hb.useEffect)((() => {
        fb.current = mb.b.getId()
      }), []);
      const lb = Yb.e,
        Nb = [lb, ...Object.values(Vb.p).filter((bb => bb !== lb))];
      return (0, Tb.jsx)(Tb.Fragment, {
        children: (0, Tb.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Tb.jsx)("div", {
            className: "TexturePackList",
            children: Nb.map((bb => (0, Tb.jsx)(ib, {
              id: bb,
              isSelected: bb === mb.b.getId(),
              setSelected: ab
            }, bb)))
          }), mb.b.getId() === Vb.p.CUSTOM && (0, Tb.jsx)(wb.b, {
            folderName: null !== (Lb = mb.b.getFromFolderName()) && void 0 !== Lb ? Lb : null,
            onTexturePackUpdated: function(bb) {
              kb(bb, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function ib(bb) {
      let {
        id: Lb,
        isSelected: Qb,
        setSelected: Sb,
        disabled: mb = !1
      } = bb;
      const [Ab, Fb] = (0, Hb.useState)(!0), [wb, Xb] = (0, Hb.useState)(""), [Gb, kb] = (0, Hb.useState)(""), [ib, ab] = (0, Hb.useState)(""), lb = (0, Hb.useRef)({});
      return (0, Hb.useEffect)((() => {
        (0, Yb.l)(Lb).then((bb => {
          var Lb;
          bb && (lb.current = bb, Fb(!1), Xb(lb.current.metaData.name), kb(lb.current.metaData.author), ab(null !== (Lb = lb.current.metaData.previewImage) && void 0 !== Lb ? Lb : ""))
        })).catch((bb => {
          console.warn(`Failed to fetch texture pack ${Lb}`, bb)
        }))
      }), [Lb]), (0, Tb.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": mb || void 0,
        className: rb()("TexturePack", {
          Selected: Qb,
          Custom: Lb === Vb.p.CUSTOM,
          Disabled: mb
        }),
        onClick: () => {
          Ab || mb || Sb(lb.current)
        },
        children: [(0, Tb.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: ib ? `url(${ib})` : void 0
          }
        }), Ab && (0, Tb.jsx)("div", {
          className: "TexturePackName",
          children: (0, Tb.jsx)(fb.c, {})
        }), !Ab && wb && (0, Tb.jsx)("div", {
          className: "TexturePackName",
          children: wb
        }), !Ab && Gb && (0, Tb.jsx)("div", {
          className: "TexturePackAuthor",
          children: Gb
        })]
      })
    }
  },
  7066: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Sb,
      i: () => Hb
    });
    var Yb = Qb(4869);
    const Vb = [bb => bb.strict ? "strict" : "nonStrict", bb => bb.program];

    function Hb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Yb = {};
      for (const Vb in Qb) Yb[Vb] = `\0${Vb}\0`;
      return bb(Lb, Yb).replace(/\0(\w+)\0/g, ((bb, Lb) => Qb[Lb]))
    }

    function Sb(bb) {
      return null === bb.file ? null : bb.line > 0 ? `${bb.file}:${bb.line}` : bb.file
    }

    function rb(bb) {
      const Lb = new Map(bb.map((bb => [fb(bb).join("."), bb])));
      if (0 === Lb.size) return [];
      const Qb = Ab([...Lb.values()]);
      return 0 === Qb[0].length ? [] : Qb
    }

    function fb(bb) {
      return Vb.map((Lb => Lb(bb)))
    }
    const mb = Vb.map((bb => new Set(Yb.e.map(bb)).size));

    function Ab(bb) {
      const Lb = Vb.map((Lb => new Set(bb.map(Lb)))),
        Qb = Lb.reduce(((bb, Lb) => bb * Lb.size), 1),
        Yb = Lb.every(((bb, Lb) => 1 === bb.size || bb.size === mb[Lb]));
      if (Qb === bb.length && Yb) return [Vb.filter(((bb, Qb) => 1 === Lb[Qb].size)).map((Lb => Lb(bb[0])))];
      let Hb = null;
      for (let Sb = 0; Sb < Vb.length; Sb++) {
        if (1 === Lb[Sb].size) continue;
        const Qb = Fb(bb, Vb[Sb]).flatMap(Ab);
        (null === Hb || Qb.length < Hb.length) && (Hb = Qb)
      }
      return Hb
    }

    function Fb(bb, Lb) {
      const Qb = new Map;
      for (const Vb of bb) {
        var Yb;
        const bb = Lb(Vb);
        Qb.set(bb, [...null !== (Yb = Qb.get(bb)) && void 0 !== Yb ? Yb : [], Vb])
      }
      return [...Qb.values()]
    }
  },
  7060: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Sb
    });
    var Yb = Qb(73);
    const Vb = new WeakMap,
      Hb = bb => {
        var Lb;
        const Qb = bb.closest("[data-pad-slider]");
        return Qb && null !== (Lb = Vb.get(Qb)) && void 0 !== Lb ? Lb : null
      },
      Sb = (bb, Lb) => {
        const Qb = (0, Yb.useRef)(Lb);
        Qb.current = Lb, (0, Yb.useEffect)((() => {
          if (bb.current) return ((bb, Lb) => (Vb.set(bb, Lb), () => {
            Vb.get(bb) === Lb && Vb.delete(bb)
          }))(bb.current, {
            adjust: bb => {
              Qb.current.adjust(bb)
            },
            setFraction: bb => {
              Qb.current.setFraction(bb)
            },
            endDrag: () => {
              Qb.current.endDrag()
            }
          })
        }), [bb])
      }
  },
  7081: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return Sb(bb, Lb)
    }

    function Vb(bb, Lb) {
      return Sb(Hb(bb), Hb(Lb))
    }

    function Hb(bb) {
      var Lb, Qb, Yb, Vb, Hb;
      return {
        textureOverrides: null !== (Lb = bb.textureOverrides) && void 0 !== Lb ? Lb : {},
        modelOverrides: null !== (Qb = bb.modelOverrides) && void 0 !== Qb ? Qb : {},
        skyBoxes: null !== (Yb = bb.skyBoxes) && void 0 !== Yb ? Yb : {},
        customCss: null !== (Vb = bb.customCss) && void 0 !== Vb ? Vb : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Hb = bb.animations) && void 0 !== Hb ? Hb : {}
      }
    }

    function Sb(bb, Lb) {
      if (bb === Lb) return !0;
      if ("object" !== typeof bb || "object" !== typeof Lb || null === bb || null === Lb || Array.isArray(bb) !== Array.isArray(Lb)) return !1;
      const Qb = bb,
        Yb = Lb,
        Vb = Object.keys(Qb);
      return Vb.length === Object.keys(Yb).length && Vb.every((bb => Object.prototype.hasOwnProperty.call(Yb, bb) && Sb(Qb[bb], Yb[bb])))
    }
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Yb
    })
  },
  7074: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      h: () => rb
    });
    var Yb = Qb(2737),
      Vb = Qb(7081);
    let Hb = null;

    function Sb(bb) {
      Hb = {
        pack: bb.metaData.id === Yb.c ? null : bb
      }
    }

    function rb(bb) {
      return !(null === Hb || !(0, Vb.f)(Hb.pack, bb)) && (Hb = null, !0)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);