export const id = 168;
export const ids = [168];
export const modules = {
  8814: (ff, tf, If) => {
    If.d(tf, {
      e: () => Xf,
      i: () => rf,
      k: () => of,
      m: () => Jf
    });
    var bf = If(77),
      ef = If(8821),
      Lf = If(6115),
      nf = If(1651),
      Ef = If(4573),
      af = If(1293),
      df = If.n(af),
      sf = If(1641),
      Df = If(2142),
      zf = If(8808),
      uf = If(1474);

    function Xf(ff) {
      let {
        label: tf,
        onClick: If,
        checked: bf,
        circleInfoText: ef,
        className: Ef,
        disabled: af,
        note: sf
      } = ff;
      return (0, uf.jsxs)("div", {
        "aria-disabled": af || void 0,
        "data-pad-focusable": !0,
        className: df()("SettingBox CheckboxContainer", {
          [Ef]: Ef,
          SettingBoxDisabled: af
        }),
        onClick: () => {
          af || If(!bf)
        },
        children: [(0, uf.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, uf.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, uf.jsx)(Lf.c, {
              className: "SettingsCheckbox",
              checked: bf,
              disabled: af,
              onChange: () => {}
            })
          }), (0, uf.jsxs)("div", {
            className: "CheckboxText",
            children: [tf, ef && (0, uf.jsx)("span", {
              onClick: ff => ff.stopPropagation(),
              children: (0, uf.jsx)(nf.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: ef
              })
            })]
          })]
        }), sf && (0, uf.jsx)("div", {
          className: "SettingNote",
          children: sf
        })]
      })
    }

    function of(ff) {
      let {
        name: tf,
        onChange: If,
        min: ef,
        max: Lf,
        step: Ef,
        initValue: af,
        circleInfoText: sf,
        format: Df,
        formatLabel: zf = Df,
        className: Xf,
        padStep: of,
        disabled: Cf = !1,
        selectableMax: wf,
        cappedNote: Jf,
        cappedNoteOnPush: rf = !1,
        note: Tf,
        onChangeComplete: Of,
        labelAction: kf
      } = ff;
      const [Kf, lf] = (0, bf.useState)(af), Bf = (0, bf.useRef)(af), [Qf, Yf] = (0, bf.useState)(!1);
      (0, bf.useEffect)((() => {
        af !== Bf.current && Yf(!1), Bf.current = af, lf(af)
      }), [af]), (0, bf.useEffect)((() => {
        Yf(!1)
      }), [wf]);
      const Af = void 0 !== wf && wf < Lf,
        Sf = Af ? {
          "--slider-selectable": (wf - ef) / (Lf - ef)
        } : void 0,
        Vf = Af && Jf && (!rf || Qf) ? Jf : Tf,
        jf = (0, uf.jsxs)("div", {
          className: "SliderText",
          children: [`${tf}: ${zf?zf(Kf):Kf}`, sf && (0, uf.jsx)(nf.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: sf
          })]
        });
      return (0, uf.jsxs)("div", {
        className: df()("SettingBox SettingsSliderDiv", {
          [Xf]: Xf,
          SettingBoxDisabled: Cf,
          SliderCapped: Af
        }),
        style: Sf,
        children: [void 0 === kf && jf, void 0 !== kf && (0, uf.jsxs)("div", {
          className: "SliderHeader",
          children: [jf, kf]
        }), (0, uf.jsx)("div", {
          className: "SliderDiv",
          children: (0, uf.jsx)(Uf, {
            value: Kf,
            min: ef,
            max: Lf,
            step: Ef,
            onChange: ff => {
              if (Af && ff > wf && Yf(!0), Af && ff >= wf && Kf === wf) return;
              const tf = Af ? Math.min(ff, wf) : ff;
              Af && tf < wf && Yf(!1), Bf.current = tf, lf(tf), If(tf)
            },
            onChangeComplete: Of && (() => {
              Of(Bf.current)
            }),
            format: Df,
            padStep: of,
            disabled: Cf
          })
        }), Vf && (0, uf.jsx)("div", {
          className: "SettingNote",
          children: Vf
        })]
      })
    }
    const Cf = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function wf(ff) {
      var tf;
      return (null !== (tf = String(ff).split(".")[1]) && void 0 !== tf ? tf : "").length
    }

    function Uf(ff) {
      let {
        value: tf,
        min: If,
        max: Lf,
        step: nf,
        onChange: Ef,
        orientation: af,
        reverse: df,
        setIsChanging: sf,
        tooltip: Df,
        labels: Xf,
        handleLabel: of,
        format: Uf,
        onChangeStart: Jf,
        onChangeComplete: rf,
        padStep: Tf,
        disabled: Of = !1
      } = ff;
      const kf = (0, bf.useRef)(null),
        Kf = (0, bf.useRef)(null);
      (0, bf.useLayoutEffect)((() => {
        var ff, tf, If;
        const bf = null !== (ff = null === (tf = kf.current) || void 0 === tf ? void 0 : tf.querySelector(".rangeslider")) && void 0 !== ff ? ff : null;
        null === bf || void 0 === bf || bf.setAttribute("data-pad-slider", ""), null === bf || void 0 === bf || bf.setAttribute("data-pad-focusable", ""), null === bf || void 0 === bf || null === (If = bf.querySelector(".rangeslider__handle")) || void 0 === If || If.setAttribute("data-pad-slider-handle", ""), Kf.current = bf
      }), []), (0, bf.useLayoutEffect)((() => {
        var ff, tf;
        Of ? null === (ff = Kf.current) || void 0 === ff || ff.setAttribute("aria-disabled", "true") : null === (tf = Kf.current) || void 0 === tf || tf.removeAttribute("aria-disabled")
      }), [Of]);
      const lf = Math.max(wf(nf), wf(If)),
        Bf = ff => {
          if (ff >= Lf) return Lf;
          if (ff <= If) return If;
          const tf = Number((Math.round((ff - If) / nf) * nf + If).toFixed(lf));
          return Math.min(Lf, Math.max(If, tf))
        },
        Qf = (0, bf.useRef)(rf);
      Qf.current = rf, (0, bf.useEffect)((() => {
        const ff = kf.current;
        if (!ff) return;
        const tf = ff => {
          var tf;
          Cf.has(ff.key) && (null === (tf = Qf.current) || void 0 === tf || tf.call(Qf))
        };
        return ff.addEventListener("keyup", tf), () => {
          ff.removeEventListener("keyup", tf)
        }
      }), []);
      const Yf = (0, bf.useRef)(null),
        Af = (0, bf.useRef)((() => {}));
      Af.current = () => {
        null === sf || void 0 === sf || sf(!1), null === rf || void 0 === rf || rf()
      }, (0, bf.useLayoutEffect)((() => {
        const ff = Yf.current,
          tf = kf.current;
        let If = !1;
        const bf = () => {
            ff.state.active && ff.handleEnd()
          },
          ef = ff => {
            If = Array.from(ff.touches).some((ff => ff.target instanceof Node && tf.contains(ff.target))), "touchcancel" !== ff.type || If || bf()
          },
          Lf = () => {
            If || document.hasFocus() || bf()
          },
          nf = ff => {
            If || ff.buttons !== 1 << [0, 2, 1][ff.button] || bf()
          };
        return tf.addEventListener("touchstart", ef, !0), tf.addEventListener("touchend", ef, !0), tf.addEventListener("touchcancel", ef, !0), window.addEventListener("blur", Lf), document.addEventListener("mousedown", nf, !0), () => {
          tf.removeEventListener("touchstart", ef, !0), tf.removeEventListener("touchend", ef, !0), tf.removeEventListener("touchcancel", ef, !0), window.removeEventListener("blur", Lf), document.removeEventListener("mousedown", nf, !0), document.removeEventListener("mousemove", ff.handleDrag), document.removeEventListener("mouseup", ff.handleEnd), ff.state.active && Af.current()
        }
      }), []);
      const Sf = (0, bf.useRef)(!1);
      return (0, zf.c)(Kf, {
        adjust: ff => {
          if (Of) return;
          const bf = null !== Tf && void 0 !== Tf ? Tf : Math.max(nf, Math.round((Lf - If) / 20 / nf) * nf),
            ef = Bf(tf + ff * bf * (df ? -1 : 1));
          ef !== tf && (null === Jf || void 0 === Jf || Jf(), Ef(ef), null === rf || void 0 === rf || rf())
        },
        setFraction: ff => {
          if (Of) return;
          const bf = Bf(If + (df ? 1 - ff : ff) * (Lf - If));
          bf !== tf && (Sf.current || (Sf.current = !0, null === Jf || void 0 === Jf || Jf()), Ef(bf))
        },
        endDrag: () => {
          Sf.current && (Sf.current = !1, null === rf || void 0 === rf || rf())
        }
      }), (0, uf.jsx)("div", {
        ref: kf,
        style: {
          display: "contents"
        },
        children: (0, uf.jsx)(ef.d, {
          ref: Yf,
          value: tf,
          min: If,
          max: Lf,
          step: nf,
          onChange: (ff, tf) => {
            if ("keydown" !== tf.type) {
              if ("mousemove" === tf.type && 0 === tf.buttons) return void Yf.current.handleEnd();
              if (Yf.current.state.limit <= 0) return
            }
            Ef(Bf(ff))
          },
          orientation: af,
          reverse: df,
          tooltip: Df,
          labels: Xf,
          handleLabel: of,
          format: Uf,
          onChangeStart: () => {
            null === Jf || void 0 === Jf || Jf(), null === sf || void 0 === sf || sf(!0)
          },
          onChangeComplete: () => {
            Af.current()
          }
        })
      })
    }
    async function Jf() {
      const ff = sf.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ff.getResult() && (0, Df.reloadBloxd)()
    }

    function rf(ff) {
      let {
        label: tf,
        options: If,
        value: bf,
        onChange: ef,
        circleInfoText: Lf
      } = ff;
      return (0, uf.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, uf.jsxs)("div", {
          className: "SliderText",
          children: [tf, Lf && (0, uf.jsx)(nf.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Lf
          })]
        }), (0, uf.jsx)(Ef.b, {
          ariaLabel: tf,
          options: If,
          value: bf,
          onChange: ef
        })]
      })
    }
  },
  8801: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => ft
    });
    var bf = If(77),
      ef = If(1853),
      Lf = If(8693),
      nf = If(429),
      Ef = If(452),
      af = If(1879),
      df = If(1776),
      sf = If(1845),
      Df = If(1768),
      zf = If(1651),
      uf = If(1954),
      Xf = If(4472),
      of = If(5019),
      Cf = If(6308),
      wf = If(1299),
      Uf = If(1827),
      Jf = If(99),
      rf = If(1379);
    const Tf = If.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Of = If(1293),
      kf = If.n(Of),
      Kf = If(1686),
      lf = If(1641),
      Bf = If(8689),
      Qf = If(1474);
    const Yf = (0, bf.lazy)((() => Promise.all([If.e(141), If.e(104), If.e(171), If.e(169), If.e(150)]).then((() => If(8722))).then((ff => ({
      default: ff.ShaderPackPublishForm
    })))));

    function Af(ff) {
      let {
        details: tf,
        owner: If,
        onChanged: ef
      } = ff;
      const {
        t: nf
      } = (0, rf.B)(), Ef = (0, sf.useNavigatePreserveSearch)(), {
        userContext: af
      } = (0, wf.c)(), [zf, uf] = (0, bf.useState)(!1), [Xf, of] = (0, bf.useState)(null), [Cf, Jf] = (0, bf.useState)(!1), {
        packId: Tf,
        name: Of,
        description: Af,
        live: Sf
      } = tf;
      async function Vf(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef;
        uf(!0), of(null);
        try {
          await ff(), tf()
        } catch (If) {
          console.error("Failed to change a shader pack", If), of((0, Bf.C)(If, nf, "shaderPackListing:ownerActionFailed"))
        } finally {
          uf(!1)
        }
      }
      const jf = (0, Bf.y)(af);
      return (0, Qf.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Qf.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: nf("general:manage")
        }), (0, Bf.X)(If, !(null === Sf || void 0 === Sf || !Sf.renderId), Date.now(), nf).map((ff => (0, Qf.jsxs)("div", {
          className: kf()("ShaderPackOwnerNotice", {
            Warning: "warning" === ff.tone
          }),
          children: [(0, Qf.jsx)(Kf.b, {
            name: "warning" === ff.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Qf.jsxs)("div", {
            children: [ff.text, ff.detail && (0, Qf.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ff.detail
            })]
          })]
        }, ff.text))), tf.ban && (0, Qf.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Qf.jsx)(Kf.b, {
            name: "ban"
          }), (0, Qf.jsxs)("div", {
            children: ["Banned by ", tf.ban.byName, " on ", new Date(tf.ban.at).toLocaleString()]
          })]
        }), Xf && (0, Qf.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Xf
        }), (0, Qf.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Qf.jsxs)(Df.db, {
            disabled: zf,
            onClick: () => {
              !async function() {
                const ff = await lf.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Of,
                  maxLength: Lf.H,
                  submitText: "general:save",
                  validate: ff => ff.trim().length < Lf.J ? nf("shaderPackListing:nameTooShort", {
                    min: String(Lf.J)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ff && "submit" === (null === ff || void 0 === ff ? void 0 : ff.type) && ff.value.trim() !== Of && await Vf((() => Uf.d.updateShaderPack(af, {
                  packId: Tf,
                  name: ff.value.trim()
                })))
              }()
            },
            children: [(0, Qf.jsx)(Kf.b, {
              name: "pen"
            }), " ", nf("shaderPackListing:rename")]
          }), (0, Qf.jsxs)(Df.db, {
            disabled: zf,
            onClick: () => {
              !async function() {
                const ff = await lf.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Af,
                  maxLength: Lf.y,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ff && "submit" === (null === ff || void 0 === ff ? void 0 : ff.type) && ff.value.trim() !== Af && await Vf((() => Uf.d.updateShaderPack(af, {
                  packId: Tf,
                  description: ff.value.trim()
                })))
              }()
            },
            children: [(0, Qf.jsx)(Kf.b, {
              name: "file-lines"
            }), " ", nf("shaderPackListing:editDescription")]
          }), (0, Qf.jsxs)(Df.db, {
            disabled: zf || If.isBanned && !If.listed,
            onClick: () => {
              Vf((() => Uf.d.updateShaderPack(af, {
                packId: Tf,
                listed: !If.listed
              })))
            },
            children: [(0, Qf.jsx)(Kf.b, {
              name: If.listed ? "eye-slash" : "eye"
            }), " ", nf(If.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !If.isBanned && (0, Qf.jsxs)(Df.i, {
            disabled: zf,
            onClick: () => {
              Jf(!Cf)
            },
            children: [(0, Qf.jsx)(Kf.b, {
              name: "upload"
            }), " ", nf("shaderPackListing:uploadVersion")]
          }), (0, Qf.jsxs)(Df.X, {
            disabled: zf || If.isBanned,
            onClick: () => {
              !async function() {
                !0 === await lf.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await Vf((() => Uf.d.deleteShaderPack(af, Tf)), (() => {
                  Ef(`${Bf.U}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Qf.jsx)(Kf.b, {
              name: "trash-can"
            }), " ", nf("general:delete")]
          }), jf && (0, Qf.jsxs)(Df.X, {
            disabled: zf,
            onClick: () => {
              Vf((() => Uf.d.setShaderPackBanned(af, Tf, !If.isBanned)))
            },
            children: [(0, Qf.jsx)(Kf.b, {
              name: If.isBanned ? "circle-check" : "ban"
            }), " ", If.isBanned ? "Unban" : "Ban"]
          })]
        }), Cf && (0, Qf.jsx)(bf.Suspense, {
          fallback: (0, Qf.jsx)(df.d, {}),
          children: (0, Qf.jsx)(Yf, {
            existing: {
              packId: Tf,
              name: Of,
              description: Af
            },
            onPublished: () => {
              Jf(!1), ef()
            }
          })
        })]
      })
    }
    var Sf = If(88),
      Vf = If(2364),
      jf = If(1460),
      Rf = If(8808),
      Pf = If(1387),
      yf = If(8705),
      mf = If(8699),
      hf = If(8713);

    function vf(ff) {
      let {
        item: tf
      } = ff;
      const {
        t: If
      } = (0, rf.B)(), [ef] = (0, yf.g)(), [nf, Ef] = (0, bf.useState)(ef), [af, df] = (0, bf.useState)(!1), [sf, Df] = (0, bf.useState)(!1), {
        s3Url: zf
      } = Pf.clientSideServerUrls, {
        width: uf,
        height: Xf
      } = Lf.C.large, of = (0, Lf.F)(zf, tf, nf, "large"), {
        renderVersion: Cf
      } = tf;
      return (0, Qf.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Qf.jsx)(hf.b, {
          selected: nf,
          onSelect: ff => {
            Ef(ff), df(!1)
          },
          imageUrl: ff => (0, Lf.F)(zf, tf, ff, "thumb")
        }), (0, Qf.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!af && (0, Qf.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Cf ? void 0 : If("shaderPackListing:fullSize"),
            disabled: null === Cf,
            onClick: () => {
              Df(!0)
            },
            children: [(0, Qf.jsx)("img", {
              src: of,
              width: uf,
              height: Xf,
              alt: If(Bf.hb[nf]),
              draggable: !1
            }), (0, Qf.jsx)(mf.d, {
              item: tf
            })]
          }), !af && null !== Cf && (0, Qf.jsxs)(xf, {
            side: "Right",
            onClick: () => {
              df(!0)
            },
            children: [(0, Qf.jsx)(Kf.b, {
              name: "arrows-left-right"
            }), " ", If("shaderPackListing:compare")]
          }), af && null !== Cf && (0, Qf.jsx)(Zf, {
            item: tf,
            packUrl: of,
            baselineUrl: (0, Lf.w)(zf, Cf, nf, "large")
          }), af && (0, Qf.jsx)(xf, {
            side: "Left",
            onClick: () => {
              df(!1)
            },
            children: If("shaderPackListing:withPack")
          }), af && (0, Qf.jsx)(xf, {
            side: "Right",
            onClick: () => {
              df(!1)
            },
            children: If("shaderPackListing:withoutPack")
          })]
        }), sf && (0, Qf.jsx)(Nf, {
          fullUrl: (0, Lf.F)(zf, tf, nf, "full"),
          largeUrl: of,
          alt: If(Bf.hb[nf]),
          onClose: () => {
            Df(!1)
          }
        })]
      })
    }

    function Nf(ff) {
      let {
        fullUrl: tf,
        largeUrl: If,
        alt: ef,
        onClose: Lf
      } = ff;
      const nf = (0, bf.useRef)(null);
      return (0, jf.r)("popup", nf, Lf), (0, bf.useEffect)((() => {
        function ff(ff) {
          "Escape" === ff.key && (ff.stopPropagation(), Lf())
        }
        return window.addEventListener("keydown", ff, !0), () => {
          window.removeEventListener("keydown", ff, !0)
        }
      }), [Lf]), (0, Sf.createPortal)((0, Qf.jsxs)("div", {
        ref: nf,
        className: "ShaderPackFullSize",
        onClick: Lf,
        children: [(0, Qf.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: tf,
          alt: ef,
          draggable: !1,
          style: {
            backgroundImage: `url(${If})`
          }
        }), (0, Qf.jsx)(Df.o, {
          className: "ShaderPackFullSizeClose",
          onClick: Lf
        })]
      }), document.body)
    }
    const Gf = 5;

    function Zf(ff) {
      let {
        item: tf,
        packUrl: If,
        baselineUrl: ef
      } = ff;
      const {
        t: nf
      } = (0, rf.B)(), [Ef, af] = (0, bf.useState)(50), df = (0, bf.useRef)(!1), sf = (0, bf.useRef)(null), {
        width: Df,
        height: zf
      } = Lf.C.large;

      function uf(ff) {
        af((tf => (0, Vf.d)(tf + ff, 0, 100)))
      }

      function Xf(ff) {
        const tf = ff.currentTarget.getBoundingClientRect();
        af((0, Vf.d)((ff.clientX - tf.left) / tf.width * 100, 0, 100))
      }
      return (0, Rf.c)(sf, {
        adjust: ff => {
          uf(ff * Gf)
        },
        setFraction: ff => {
          af(100 * ff)
        },
        endDrag: () => {}
      }), (0, Qf.jsxs)("div", {
        ref: sf,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": nf("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Ef),
        style: {
          "--split": `${Ef}%`
        },
        onKeyDown: function(ff) {
          const tf = "ArrowLeft" === ff.key ? -Gf : "ArrowRight" === ff.key ? Gf : 0;
          0 !== tf && (ff.preventDefault(), uf(tf))
        },
        onPointerDown: ff => {
          df.current = !0, ff.currentTarget.setPointerCapture(ff.pointerId), Xf(ff)
        },
        onPointerMove: ff => {
          df.current && Xf(ff)
        },
        onPointerUp: () => {
          df.current = !1
        },
        onPointerCancel: () => {
          df.current = !1
        },
        children: [(0, Qf.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: ef,
          width: Df,
          height: zf,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${If})`
          }
        }), (0, Qf.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Qf.jsx)("img", {
          className: "ShaderPackComparePack",
          src: If,
          width: Df,
          height: zf,
          alt: "",
          draggable: !1
        }), (0, Qf.jsx)(mf.d, {
          item: tf,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function xf(ff) {
      let {
        side: tf,
        onClick: If,
        children: bf
      } = ff;
      return (0, Qf.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${tf}`,
        onClick: If,
        children: (0, Qf.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: bf
        })
      })
    }
    var Mf = If(8814),
      Wf = If(998),
      qf = If(1050),
      gf = If(5194);
    const pf = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Ff(ff) {
      const {
        userContext: tf
      } = (0, wf.c)(), [ef, Lf] = (0, bf.useState)(null), [nf, Ef] = (0, bf.useState)(!1), [af, df] = (0, bf.useState)(!1), [sf, Df] = (0, bf.useState)(null), zf = null === ff || void 0 === ff ? void 0 : ff.packId, uf = null === ff || void 0 === ff ? void 0 : ff.sourceHash;
      return (0, bf.useEffect)((() => {
        if (Ef(!1), Df(null), void 0 === zf) return;
        let ff = !1;
        return Promise.all([(0, Jf.hasUsableWebGpuAdapter)(), (0, gf.e)()]).then((tf => {
          let [If, bf] = tf;
          var ef;
          ff || (Lf(If), Ef((null === bf || void 0 === bf || null === (ef = bf.listing) || void 0 === ef ? void 0 : ef.packId) === zf && bf.listing.sourceHash === uf))
        })).catch((tf => {
          console.error("Failed to check whether this shader pack can be used", tf), ff || Lf(!1)
        })), () => {
          ff = !0
        }
      }), [zf, uf]), {
        webGpuUsable: ef,
        inUse: nf,
        busy: af,
        errorKey: sf,
        use: () => {
          null !== ff && async function(ff) {
            df(!0), Df(null);
            try {
              const {
                installListedShaderPack: bf
              } = await Promise.all([If.e(104), If.e(171), If.e(169), If.e(303)]).then((() => If(41808))), ef = await bf({
                packId: ff.packId,
                sourceHash: ff.sourceHash,
                name: ff.name,
                ownerName: ff.ownerName,
                description: ff.description
              });
              if ("failed" === ef.kind) return void Df(pf[ef.reason]);
              Ef(!0), Uf.d.recordShaderPackDownload(tf, ff.packId).catch((ff => {
                console.error("Failed to count a shader pack's download", ff)
              })), (0, Mf.m)()
            } catch (bf) {
              console.error("Failed to use the shader pack", bf), Df("shaderPack:unexpectedError")
            } finally {
              df(!1)
            }
          }(ff)
        }
      }
    }

    function Hf(ff) {
      let {
        packUse: tf
      } = ff;
      const {
        t: If
      } = (0, rf.B)(), {
        webGpuUsable: bf,
        inUse: ef,
        busy: Lf,
        errorKey: nf,
        use: Ef
      } = tf, af = (0, qf.d)(), df = ef && !af;
      return (0, Qf.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Qf.jsxs)(Df.q, {
          disabled: !0 !== bf || ef || af,
          loading: Lf,
          onClick: Ef,
          children: [(0, Qf.jsx)(Kf.b, {
            name: df ? "check" : "download"
          }), " ", If(df ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), af && (0, Qf.jsx)("div", {
          className: "ShaderPackUseNote",
          children: If("shaderPack:pausedOnIos")
        }), !af && !1 === bf && (0, Qf.jsx)("div", {
          className: "ShaderPackUseNote",
          children: If((0, Wf.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), nf && (0, Qf.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: If(nf)
        })]
      })
    }

    function ft() {
      var ff;
      const {
        t: tf
      } = (0, rf.B)(), If = (0, sf.useNavigatePreserveSearch)(), {
        packId: Lf
      } = (0, ef.x)(), {
        userContext: nf,
        isUserContextUpdating: Ef
      } = (0, wf.c)(), [zf, Xf] = (0, bf.useState)(null), [of, Jf] = (0, bf.useState)(null), [Tf, Of] = (0, bf.useState)(0), kf = (0, bf.useRef)(0);

      function Kf() {
        var ff;
        null !== (ff = (0, sf.getPreviousLocation)()) && void 0 !== ff && ff.startsWith(Bf.U) ? If(-1) : If(Bf.U)
      }(0, Cf.e)(Kf), (0, yf.e)(), (0, bf.useEffect)((() => {
        if (Ef || void 0 === Lf) return;
        const ff = ++kf.current;
        Jf(null), Uf.d.getShaderPack(nf, Lf).then((tf => {
          kf.current === ff && Xf(tf)
        })).catch((tf => {
          kf.current === ff && (console.error("Failed to get the shader pack", tf), Xf(null), Jf({
            error: tf
          }))
        }))
      }), [Lf, nf, Ef, Tf]);
      const lf = () => {
          Of((ff => ff + 1))
        },
        Yf = (null === zf || void 0 === zf ? void 0 : zf.packId) === Lf ? zf : null,
        Sf = (0, yf.h)(),
        Vf = Ff(null !== (ff = null === Yf || void 0 === Yf ? void 0 : Yf.live) && void 0 !== ff ? ff : null),
        jf = null !== Yf && void 0 !== Yf && Yf.live ? (0, Qf.jsx)(tt, {
          item: Yf.live,
          favourites: Sf,
          packUse: Vf
        }) : null;
      return (0, Qf.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Yf && (0, Qf.jsx)(uf.b, {
          meta: (0, af.ab)(Yf.name)
        }), (0, Qf.jsx)(Df.e, {
          onClick: Kf,
          children: tf("shaderPackListing:backToPacks")
        }), null === Yf && null === of && (0, Qf.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Qf.jsx)(df.d, {})
        }), null !== of && (0, Qf.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Bf.C)(of.error, tf, "shaderPackListing:loadPackFailed"), (0, Qf.jsx)(Df.i, {
            onClick: lf,
            children: tf("general:tryAgain")
          })]
        }), null !== Yf && null === of && (0, Qf.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Qf.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Qf.jsx)("h1", {
              className: "FullyFancyText",
              children: Yf.name
            }), jf]
          }), Yf.live && (0, Qf.jsx)(vf, {
            item: Yf.live
          }), Yf.live && (0, Qf.jsx)(It, {
            item: Yf.live,
            ownerPreview: Yf.ownerPreview,
            bloxdhubSlug: Yf.bloxdhubSlug,
            actions: jf
          }), Yf.owner && (0, Qf.jsx)(Af, {
            details: Yf,
            owner: Yf.owner,
            onChanged: lf
          })]
        })]
      })
    }

    function tt(ff) {
      let {
        item: tf,
        favourites: If,
        packUse: bf
      } = ff;
      const ef = If.isFavourite(tf.packId);
      return (0, Qf.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Jf.featureFlags.settings.canUseShaderPacks && (0, Qf.jsx)(Hf, {
          packUse: bf
        }), (0, Qf.jsx)(Df.F, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            If.toggle(tf.packId)
          },
          isLiked: !0 === ef,
          isLoading: null === ef
        })]
      })
    }

    function It(ff) {
      let {
        item: tf,
        ownerPreview: If,
        bloxdhubSlug: bf,
        actions: ef
      } = ff;
      const {
        t: Ef
      } = (0, rf.B)(), af = (0, of.r)(), df = null === bf ? null : (0, Lf.g)(bf);
      return (0, Qf.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [tf.description && (0, Qf.jsx)("p", {
          className: "ShaderPackDescription",
          children: tf.description
        }), (0, Qf.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== If || null !== df) && (0, Qf.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== If ? (0, Qf.jsxs)(Qf.Fragment, {
              children: [(0, Qf.jsx)(Xf.e, {
                playerSocialPreview: If,
                showLocation: !1,
                linkToProfile: !0
              }), null !== df && (0, Qf.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: df,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Qf.jsx)("img", {
                  src: Tf,
                  alt: Lf.c
                })
              })]
            }) : (0, Qf.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: df,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Lf.c, (0, Qf.jsx)("img", {
                src: Tf,
                alt: ""
              })]
            })
          }), Bf.D.filter((ff => tf.features.includes(ff))).map((ff => (0, Qf.jsx)(sf.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Bf.Q)(ff),
            children: Ef(Bf.R[ff])
          }, ff)))]
        }), ef, (0, Qf.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Qf.jsxs)("div", {
            children: [(0, Qf.jsx)("dt", {
              children: Ef("shaderPackListing:downloads")
            }), (0, Qf.jsx)("dd", {
              children: (0, nf.D)(tf.downloads)
            })]
          }), (0, Qf.jsx)(bt, {
            label: Ef("shaderPackListing:updated"),
            time: tf.listedUpdatedAt,
            now: af
          }), (0, Qf.jsx)(bt, {
            label: Ef("shaderPackListing:created"),
            time: tf.publishedAt,
            now: af
          }), null !== tf.gpuCost && (0, Qf.jsxs)("div", {
            children: [(0, Qf.jsx)("dt", {
              children: Ef("shaderPackListing:lag")
            }), (0, Qf.jsx)("dd", {
              children: Ef("shaderPackListing:lagPercent", {
                percent: String((0, Bf.T)(tf.gpuCost))
              })
            })]
          }), (0, Qf.jsxs)("div", {
            children: [(0, Qf.jsx)("dt", {
              children: Ef("shaderPackListing:size")
            }), (0, Qf.jsx)("dd", {
              children: Ef("shaderPackListing:sizeValue", {
                kilobytes: String((0, Bf.S)(tf.sourceBytes))
              })
            })]
          }), (0, Qf.jsxs)("div", {
            children: [(0, Qf.jsx)("dt", {
              children: Ef("shaderPackListing:files")
            }), (0, Qf.jsx)("dd", {
              children: tf.fileCount
            })]
          })]
        })]
      })
    }

    function bt(ff) {
      let {
        label: tf,
        time: If,
        now: bf
      } = ff;
      const {
        t: ef,
        selectedLanguage: Lf
      } = (0, rf.B)(), nf = new Date(If);
      let af = nf.toLocaleDateString();
      if (bf - If <= 30 * Ef.j) {
        const ff = (0, rf.q)(Lf.code, "shaderPackListing:timeAgo");
        af = ef("shaderPackListing:timeAgo", {
          time: (0, Ef.cb)(ff, If, bf)
        })
      }
      return (0, Qf.jsx)(zf.c, {
        tooltipInner: nf.toLocaleString(),
        children: (0, Qf.jsxs)("div", {
          children: [(0, Qf.jsx)("dt", {
            children: tf
          }), (0, Qf.jsx)("dd", {
            children: af
          })]
        })
      })
    }
  },
  8699: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(1474);

    function Ef(ff) {
      let {
        item: tf,
        className: If
      } = ff;
      const {
        t: bf
      } = (0, Lf.B)();
      return null === tf.renderId || tf.previewsOutdated ? (0, nf.jsx)("div", {
        className: ef()("ShaderPackPreviewsNotice", If),
        children: (0, nf.jsx)("span", {
          children: bf(null === tf.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8713: (ff, tf, If) => {
    If.d(tf, {
      b: () => df
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(8693),
      nf = If(1379),
      Ef = If(8689),
      af = If(1474);

    function df(ff) {
      let {
        selected: tf,
        onSelect: If,
        imageUrl: bf
      } = ff;
      const {
        t: df
      } = (0, nf.B)();
      return (0, af.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Lf.L.map((ff => {
          const Lf = bf(ff);
          return (0, af.jsxs)("button", {
            type: "button",
            "aria-pressed": ff === tf,
            className: ef()("ShaderPackViewOption", {
              Selected: ff === tf
            }),
            onClick: () => {
              If(ff)
            },
            children: [null !== Lf && (0, af.jsx)("img", {
              src: Lf,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, af.jsx)("span", {
              className: "SmallTextBold",
              children: df(Ef.hb[ff])
            })]
          }, ff)
        }))
      })
    }
  },
  8808: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      c: () => nf
    });
    var bf = If(77);
    const ef = new WeakMap,
      Lf = ff => {
        var tf;
        const If = ff.closest("[data-pad-slider]");
        return If && null !== (tf = ef.get(If)) && void 0 !== tf ? tf : null
      },
      nf = (ff, tf) => {
        const If = (0, bf.useRef)(tf);
        If.current = tf, (0, bf.useEffect)((() => {
          if (ff.current) return ((ff, tf) => (ef.set(ff, tf), () => {
            ef.get(ff) === tf && ef.delete(ff)
          }))(ff.current, {
            adjust: ff => {
              If.current.adjust(ff)
            },
            setFraction: ff => {
              If.current.setFraction(ff)
            },
            endDrag: () => {
              If.current.endDrag()
            }
          })
        }), [ff])
      }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);