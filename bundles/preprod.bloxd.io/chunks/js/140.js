export const id = 140;
export const ids = [140];
export const modules = {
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
  8691: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Rb
    });
    var Yb = Qb(73),
      Vb = Qb(1905),
      Hb = Qb(8572),
      Sb = Qb(424),
      rb = Qb(445),
      fb = Qb(1919),
      mb = Qb(1821),
      Ab = Qb(1889),
      Fb = Qb(1811),
      wb = Qb(1710),
      Xb = Qb(1999),
      Gb = Qb(4343),
      Tb = Qb(4719),
      kb = Qb(6135),
      ib = Qb(1400),
      ab = Qb(1868),
      lb = Qb(111),
      Nb = Qb(1477);
    const sb = Qb.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var xb = Qb(1385),
      zb = Qb.n(xb),
      Pb = Qb(1729),
      gb = Qb(1694),
      Jb = Qb(8567),
      eb = Qb(1569);
    const Kb = (0, Yb.lazy)((() => Promise.all([Qb.e(134), Qb.e(100), Qb.e(163), Qb.e(161), Qb.e(141)]).then((() => Qb(8610))).then((bb => ({
      default: bb.ShaderPackPublishForm
    })))));

    function pb(bb) {
      let {
        details: Lb,
        owner: Qb,
        onChanged: Vb
      } = bb;
      const {
        t: Sb
      } = (0, Nb.F)(), rb = (0, Ab.useNavigatePreserveSearch)(), {
        userContext: fb
      } = (0, ib.e)(), [wb, Xb] = (0, Yb.useState)(!1), [Gb, Tb] = (0, Yb.useState)(null), [kb, lb] = (0, Yb.useState)(!1), {
        packId: sb,
        name: xb,
        description: pb,
        live: Mb
      } = Lb;
      async function ob(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb;
        Xb(!0), Tb(null);
        try {
          await bb(), Lb()
        } catch (Qb) {
          console.error("Failed to change a shader pack", Qb), Tb((0, Jb.A)(Qb, Sb, "shaderPackListing:ownerActionFailed"))
        } finally {
          Xb(!1)
        }
      }
      const jb = (0, Jb.s)(fb);
      return (0, eb.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, eb.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Sb("general:manage")
        }), (0, Jb.V)(Qb, !(null === Mb || void 0 === Mb || !Mb.renderId), Date.now(), Sb).map((bb => (0, eb.jsxs)("div", {
          className: zb()("ShaderPackOwnerNotice", {
            Warning: "warning" === bb.tone
          }),
          children: [(0, eb.jsx)(Pb.b, {
            name: "warning" === bb.tone ? "triangle-exclamation" : "circle-info"
          }), (0, eb.jsxs)("div", {
            children: [bb.text, bb.detail && (0, eb.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: bb.detail
            })]
          })]
        }, bb.text))), Lb.ban && (0, eb.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, eb.jsx)(Pb.b, {
            name: "ban"
          }), (0, eb.jsxs)("div", {
            children: ["Banned by ", Lb.ban.byName, " on ", new Date(Lb.ban.at).toLocaleString()]
          })]
        }), Gb && (0, eb.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Gb
        }), (0, eb.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, eb.jsxs)(Fb.ab, {
            disabled: wb,
            onClick: () => {
              !async function() {
                const bb = await gb.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: xb,
                  maxLength: Hb.H,
                  submitText: "general:save",
                  validate: bb => bb.trim().length < Hb.K ? Sb("shaderPackListing:nameTooShort", {
                    min: String(Hb.K)
                  }) : null
                }).getResult();
                "notificationTornDown" !== bb && "submit" === (null === bb || void 0 === bb ? void 0 : bb.type) && bb.value.trim() !== xb && await ob((() => ab.c.updateShaderPack(fb, {
                  packId: sb,
                  name: bb.value.trim()
                })))
              }()
            },
            children: [(0, eb.jsx)(Pb.b, {
              name: "pen"
            }), " ", Sb("shaderPackListing:rename")]
          }), (0, eb.jsxs)(Fb.ab, {
            disabled: wb,
            onClick: () => {
              !async function() {
                const bb = await gb.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: pb,
                  maxLength: Hb.s,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== bb && "submit" === (null === bb || void 0 === bb ? void 0 : bb.type) && bb.value.trim() !== pb && await ob((() => ab.c.updateShaderPack(fb, {
                  packId: sb,
                  description: bb.value.trim()
                })))
              }()
            },
            children: [(0, eb.jsx)(Pb.b, {
              name: "file-lines"
            }), " ", Sb("shaderPackListing:editDescription")]
          }), (0, eb.jsxs)(Fb.ab, {
            disabled: wb || Qb.isBanned && !Qb.listed,
            onClick: () => {
              ob((() => ab.c.updateShaderPack(fb, {
                packId: sb,
                listed: !Qb.listed
              })))
            },
            children: [(0, eb.jsx)(Pb.b, {
              name: Qb.listed ? "eye-slash" : "eye"
            }), " ", Sb(Qb.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Qb.isBanned && (0, eb.jsxs)(Fb.e, {
            disabled: wb,
            onClick: () => {
              lb(!kb)
            },
            children: [(0, eb.jsx)(Pb.b, {
              name: "upload"
            }), " ", Sb("shaderPackListing:uploadVersion")]
          }), (0, eb.jsxs)(Fb.U, {
            disabled: wb || Qb.isBanned,
            onClick: () => {
              !async function() {
                !0 === await gb.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await ob((() => ab.c.deleteShaderPack(fb, sb)), (() => {
                  rb(`${Jb.T}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, eb.jsx)(Pb.b, {
              name: "trash-can"
            }), " ", Sb("general:delete")]
          }), jb && (0, eb.jsxs)(Fb.U, {
            disabled: wb,
            onClick: () => {
              ob((() => ab.c.setShaderPackBanned(fb, sb, !Qb.isBanned)))
            },
            children: [(0, eb.jsx)(Pb.b, {
              name: Qb.isBanned ? "circle-check" : "ban"
            }), " ", Qb.isBanned ? "Unban" : "Ban"]
          })]
        }), kb && (0, eb.jsx)(Yb.Suspense, {
          fallback: (0, eb.jsx)(mb.c, {}),
          children: (0, eb.jsx)(Kb, {
            existing: {
              packId: sb,
              name: xb,
              description: pb
            },
            onPublished: () => {
              lb(!1), Vb()
            }
          })
        })]
      })
    }
    var Mb = Qb(90),
      ob = Qb(2364),
      jb = Qb(1551),
      Ib = Qb(7060),
      Eb = Qb(1484),
      Ob = Qb(8588),
      Bb = Qb(8581),
      hb = Qb(8597);

    function tb(bb) {
      let {
        item: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Nb.F)(), [Vb] = (0, Ob.i)(), [Sb, rb] = (0, Yb.useState)(Vb), [fb, mb] = (0, Yb.useState)(!1), [Ab, Fb] = (0, Yb.useState)(!1), {
        s3Url: wb
      } = Eb.clientSideServerUrls, {
        width: Xb,
        height: Gb
      } = Hb.w.large, Tb = (0, Hb.A)(wb, Lb, Sb, "large"), {
        renderVersion: kb
      } = Lb;
      return (0, eb.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, eb.jsx)(hb.b, {
          selected: Sb,
          onSelect: bb => {
            rb(bb), mb(!1)
          },
          imageUrl: bb => (0, Hb.A)(wb, Lb, bb, "thumb")
        }), (0, eb.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!fb && (0, eb.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === kb ? void 0 : Qb("shaderPackListing:fullSize"),
            disabled: null === kb,
            onClick: () => {
              Fb(!0)
            },
            children: [(0, eb.jsx)("img", {
              src: Tb,
              width: Xb,
              height: Gb,
              alt: Qb(Jb.eb[Sb]),
              draggable: !1
            }), (0, eb.jsx)(Bb.e, {
              item: Lb
            })]
          }), !fb && null !== kb && (0, eb.jsxs)(cb, {
            side: "Right",
            onClick: () => {
              mb(!0)
            },
            children: [(0, eb.jsx)(Pb.b, {
              name: "arrows-left-right"
            }), " ", Qb("shaderPackListing:compare")]
          }), fb && null !== kb && (0, eb.jsx)(ub, {
            item: Lb,
            packUrl: Tb,
            baselineUrl: (0, Hb.o)(wb, kb, Sb, "large")
          }), fb && (0, eb.jsx)(cb, {
            side: "Left",
            onClick: () => {
              mb(!1)
            },
            children: Qb("shaderPackListing:withPack")
          }), fb && (0, eb.jsx)(cb, {
            side: "Right",
            onClick: () => {
              mb(!1)
            },
            children: Qb("shaderPackListing:withoutPack")
          })]
        }), Ab && (0, eb.jsx)(Cb, {
          fullUrl: (0, Hb.A)(wb, Lb, Sb, "full"),
          largeUrl: Tb,
          alt: Qb(Jb.eb[Sb]),
          onClose: () => {
            Fb(!1)
          }
        })]
      })
    }

    function Cb(bb) {
      let {
        fullUrl: Lb,
        largeUrl: Qb,
        alt: Vb,
        onClose: Hb
      } = bb;
      const Sb = (0, Yb.useRef)(null);
      return (0, jb.o)("popup", Sb, Hb), (0, Yb.useEffect)((() => {
        function bb(bb) {
          "Escape" === bb.key && (bb.stopPropagation(), Hb())
        }
        return window.addEventListener("keydown", bb, !0), () => {
          window.removeEventListener("keydown", bb, !0)
        }
      }), [Hb]), (0, Mb.createPortal)((0, eb.jsxs)("div", {
        ref: Sb,
        className: "ShaderPackFullSize",
        onClick: Hb,
        children: [(0, eb.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Lb,
          alt: Vb,
          draggable: !1,
          style: {
            backgroundImage: `url(${Qb})`
          }
        }), (0, eb.jsx)(Fb.j, {
          className: "ShaderPackFullSizeClose",
          onClick: Hb
        })]
      }), document.body)
    }
    const qb = 5;

    function ub(bb) {
      let {
        item: Lb,
        packUrl: Qb,
        baselineUrl: Vb
      } = bb;
      const {
        t: Sb
      } = (0, Nb.F)(), [rb, fb] = (0, Yb.useState)(50), mb = (0, Yb.useRef)(!1), Ab = (0, Yb.useRef)(null), {
        width: Fb,
        height: wb
      } = Hb.w.large;

      function Xb(bb) {
        fb((Lb => (0, ob.f)(Lb + bb, 0, 100)))
      }

      function Gb(bb) {
        const Lb = bb.currentTarget.getBoundingClientRect();
        fb((0, ob.f)((bb.clientX - Lb.left) / Lb.width * 100, 0, 100))
      }
      return (0, Ib.g)(Ab, {
        adjust: bb => {
          Xb(bb * qb)
        },
        setFraction: bb => {
          fb(100 * bb)
        },
        endDrag: () => {}
      }), (0, eb.jsxs)("div", {
        ref: Ab,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Sb("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(rb),
        style: {
          "--split": `${rb}%`
        },
        onKeyDown: function(bb) {
          const Lb = "ArrowLeft" === bb.key ? -qb : "ArrowRight" === bb.key ? qb : 0;
          0 !== Lb && (bb.preventDefault(), Xb(Lb))
        },
        onPointerDown: bb => {
          mb.current = !0, bb.currentTarget.setPointerCapture(bb.pointerId), Gb(bb)
        },
        onPointerMove: bb => {
          mb.current && Gb(bb)
        },
        onPointerUp: () => {
          mb.current = !1
        },
        onPointerCancel: () => {
          mb.current = !1
        },
        children: [(0, eb.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Vb,
          width: Fb,
          height: wb,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Qb})`
          }
        }), (0, eb.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, eb.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Qb,
          width: Fb,
          height: wb,
          alt: "",
          draggable: !1
        }), (0, eb.jsx)(Bb.e, {
          item: Lb,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function cb(bb) {
      let {
        side: Lb,
        onClick: Qb,
        children: Yb
      } = bb;
      return (0, eb.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Lb}`,
        onClick: Qb,
        children: (0, eb.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Yb
        })
      })
    }
    var yb = Qb(7026),
      Wb = Qb(1014),
      Db = Qb(1170),
      Ub = Qb(4886);
    const Zb = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function nb(bb) {
      const {
        userContext: Lb
      } = (0, ib.e)(), [Vb, Hb] = (0, Yb.useState)(null), [Sb, rb] = (0, Yb.useState)(!1), [fb, mb] = (0, Yb.useState)(!1), [Ab, Fb] = (0, Yb.useState)(null), wb = null === bb || void 0 === bb ? void 0 : bb.packId, Xb = null === bb || void 0 === bb ? void 0 : bb.sourceHash;
      return (0, Yb.useEffect)((() => {
        if (rb(!1), Fb(null), void 0 === wb) return;
        let bb = !1;
        return Promise.all([(0, lb.hasUsableWebGpuAdapter)(), (0, Ub.f)()]).then((Lb => {
          let [Qb, Yb] = Lb;
          var Vb;
          bb || (Hb(Qb), rb((null === Yb || void 0 === Yb || null === (Vb = Yb.listing) || void 0 === Vb ? void 0 : Vb.packId) === wb && Yb.listing.sourceHash === Xb))
        })).catch((Lb => {
          console.error("Failed to check whether this shader pack can be used", Lb), bb || Hb(!1)
        })), () => {
          bb = !0
        }
      }), [wb, Xb]), {
        webGpuUsable: Vb,
        inUse: Sb,
        busy: fb,
        errorKey: Ab,
        use: () => {
          null !== bb && async function(bb) {
            mb(!0), Fb(null);
            try {
              const {
                installListedShaderPack: Yb
              } = await Promise.all([Qb.e(100), Qb.e(163), Qb.e(161), Qb.e(335)]).then((() => Qb(44689))), Vb = await Yb({
                packId: bb.packId,
                sourceHash: bb.sourceHash,
                name: bb.name,
                ownerName: bb.ownerName,
                description: bb.description
              });
              if ("failed" === Vb.kind) return void Fb(Zb[Vb.reason]);
              rb(!0), ab.c.recordShaderPackDownload(Lb, bb.packId).catch((bb => {
                console.error("Failed to count a shader pack's download", bb)
              })), (0, yb.k)()
            } catch (Yb) {
              console.error("Failed to use the shader pack", Yb), Fb("shaderPack:unexpectedError")
            } finally {
              mb(!1)
            }
          }(bb)
        }
      }
    }

    function vb(bb) {
      let {
        packUse: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Nb.F)(), {
        webGpuUsable: Yb,
        inUse: Vb,
        busy: Hb,
        errorKey: Sb,
        use: rb
      } = Lb, fb = (0, Db.c)(), mb = Vb && !fb;
      return (0, eb.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, eb.jsxs)(Fb.m, {
          disabled: !0 !== Yb || Vb || fb,
          loading: Hb,
          onClick: rb,
          children: [(0, eb.jsx)(Pb.b, {
            name: mb ? "check" : "download"
          }), " ", Qb(mb ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), fb && (0, eb.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Qb("shaderPack:pausedOnIos")
        }), !fb && !1 === Yb && (0, eb.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Qb((0, Wb.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Sb && (0, eb.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Qb(Sb)
        })]
      })
    }

    function Rb() {
      var bb;
      const {
        t: Lb
      } = (0, Nb.F)(), Qb = (0, Ab.useNavigatePreserveSearch)(), {
        packId: Hb
      } = (0, Vb.B)(), {
        userContext: Sb,
        isUserContextUpdating: rb
      } = (0, ib.e)(), [wb, Gb] = (0, Yb.useState)(null), [Tb, lb] = (0, Yb.useState)(null), [sb, xb] = (0, Yb.useState)(0), zb = (0, Yb.useRef)(0);

      function Pb() {
        var bb;
        null !== (bb = (0, Ab.getPreviousLocation)()) && void 0 !== bb && bb.startsWith(Jb.T) ? Qb(-1) : Qb(Jb.T)
      }(0, kb.c)(Pb), (0, Ob.e)(), (0, Yb.useEffect)((() => {
        if (rb || void 0 === Hb) return;
        const bb = ++zb.current;
        lb(null), ab.c.getShaderPack(Sb, Hb).then((Lb => {
          zb.current === bb && Gb(Lb)
        })).catch((Lb => {
          zb.current === bb && (console.error("Failed to get the shader pack", Lb), Gb(null), lb({
            error: Lb
          }))
        }))
      }), [Hb, Sb, rb, sb]);
      const gb = () => {
          xb((bb => bb + 1))
        },
        Kb = (null === wb || void 0 === wb ? void 0 : wb.packId) === Hb ? wb : null,
        Mb = (0, Ob.j)(),
        ob = nb(null !== (bb = null === Kb || void 0 === Kb ? void 0 : Kb.live) && void 0 !== bb ? bb : null),
        jb = null !== Kb && void 0 !== Kb && Kb.live ? (0, eb.jsx)(db, {
          item: Kb.live,
          favourites: Mb,
          packUse: ob
        }) : null;
      return (0, eb.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== Kb && (0, eb.jsx)(Xb.d, {
          meta: (0, fb.bb)(Kb.name)
        }), (0, eb.jsx)(Fb.c, {
          onClick: Pb,
          children: Lb("shaderPackListing:backToPacks")
        }), null === Kb && null === Tb && (0, eb.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, eb.jsx)(mb.c, {})
        }), null !== Tb && (0, eb.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Jb.A)(Tb.error, Lb, "shaderPackListing:loadPackFailed"), (0, eb.jsx)(Fb.e, {
            onClick: gb,
            children: Lb("general:tryAgain")
          })]
        }), null !== Kb && null === Tb && (0, eb.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, eb.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, eb.jsx)("h1", {
              className: "FullyFancyText",
              children: Kb.name
            }), jb]
          }), Kb.live && (0, eb.jsx)(tb, {
            item: Kb.live
          }), Kb.live && (0, eb.jsx)(bL, {
            item: Kb.live,
            ownerPreview: Kb.ownerPreview,
            bloxdhubSlug: Kb.bloxdhubSlug,
            actions: jb
          }), Kb.owner && (0, eb.jsx)(pb, {
            details: Kb,
            owner: Kb.owner,
            onChanged: gb
          })]
        })]
      })
    }

    function db(bb) {
      let {
        item: Lb,
        favourites: Qb,
        packUse: Yb
      } = bb;
      const Vb = Qb.isFavourite(Lb.packId);
      return (0, eb.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [lb.featureFlags.settings.canUseShaderPacks && (0, eb.jsx)(vb, {
          packUse: Yb
        }), (0, eb.jsx)(Fb.B, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Qb.toggle(Lb.packId)
          },
          isLiked: !0 === Vb,
          isLoading: null === Vb
        })]
      })
    }

    function bL(bb) {
      let {
        item: Lb,
        ownerPreview: Qb,
        bloxdhubSlug: Yb,
        actions: Vb
      } = bb;
      const {
        t: rb
      } = (0, Nb.F)(), fb = (0, Tb.p)(), mb = null === Yb ? null : (0, Hb.d)(Yb);
      return (0, eb.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Lb.description && (0, eb.jsx)("p", {
          className: "ShaderPackDescription",
          children: Lb.description
        }), (0, eb.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Qb || null !== mb) && (0, eb.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Qb ? (0, eb.jsxs)(eb.Fragment, {
              children: [(0, eb.jsx)(Gb.f, {
                playerSocialPreview: Qb,
                showLocation: !1,
                linkToProfile: !0
              }), null !== mb && (0, eb.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: mb,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, eb.jsx)("img", {
                  src: sb,
                  alt: Hb.c
                })
              })]
            }) : (0, eb.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: mb,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Hb.c, (0, eb.jsx)("img", {
                src: sb,
                alt: ""
              })]
            })
          }), Jb.B.filter((bb => Lb.features.includes(bb))).map((bb => (0, eb.jsx)(Ab.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Jb.L)(bb),
            children: rb(Jb.M[bb])
          }, bb)))]
        }), Vb, (0, eb.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, eb.jsxs)("div", {
            children: [(0, eb.jsx)("dt", {
              children: rb("shaderPackListing:downloads")
            }), (0, eb.jsx)("dd", {
              children: (0, Sb.N)(Lb.downloads)
            })]
          }), (0, eb.jsx)(LL, {
            label: rb("shaderPackListing:updated"),
            time: Lb.listedUpdatedAt,
            now: fb
          }), (0, eb.jsx)(LL, {
            label: rb("shaderPackListing:created"),
            time: Lb.publishedAt,
            now: fb
          }), null !== Lb.gpuCost && (0, eb.jsxs)("div", {
            children: [(0, eb.jsx)("dt", {
              children: rb("shaderPackListing:lag")
            }), (0, eb.jsx)("dd", {
              children: rb("shaderPackListing:lagPercent", {
                percent: String((0, Jb.S)(Lb.gpuCost))
              })
            })]
          }), (0, eb.jsxs)("div", {
            children: [(0, eb.jsx)("dt", {
              children: rb("shaderPackListing:size")
            }), (0, eb.jsx)("dd", {
              children: rb("shaderPackListing:sizeValue", {
                kilobytes: String((0, Jb.P)(Lb.sourceBytes))
              })
            })]
          }), (0, eb.jsxs)("div", {
            children: [(0, eb.jsx)("dt", {
              children: rb("shaderPackListing:files")
            }), (0, eb.jsx)("dd", {
              children: Lb.fileCount
            })]
          })]
        })]
      })
    }

    function LL(bb) {
      let {
        label: Lb,
        time: Qb,
        now: Yb
      } = bb;
      const {
        t: Vb,
        selectedLanguage: Hb
      } = (0, Nb.F)(), Sb = new Date(Qb);
      let fb = Sb.toLocaleDateString();
      if (Yb - Qb <= 30 * rb.f) {
        const bb = (0, Nb.p)(Hb.code, "shaderPackListing:timeAgo");
        fb = Vb("shaderPackListing:timeAgo", {
          time: (0, rb.fb)(bb, Qb, Yb)
        })
      }
      return (0, eb.jsx)(wb.d, {
        tooltipInner: Sb.toLocaleString(),
        children: (0, eb.jsxs)("div", {
          children: [(0, eb.jsx)("dt", {
            children: Lb
          }), (0, eb.jsx)("dd", {
            children: fb
          })]
        })
      })
    }
  },
  8581: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        item: Lb,
        className: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Hb.F)();
      return null === Lb.renderId || Lb.previewsOutdated ? (0, Sb.jsx)("div", {
        className: Vb()("ShaderPackPreviewsNotice", Qb),
        children: (0, Sb.jsx)("span", {
          children: Yb(null === Lb.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8597: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(8572),
      Sb = Qb(1477),
      rb = Qb(8567),
      fb = Qb(1569);

    function mb(bb) {
      let {
        selected: Lb,
        onSelect: Qb,
        imageUrl: Yb
      } = bb;
      const {
        t: mb
      } = (0, Sb.F)();
      return (0, fb.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Hb.L.map((bb => {
          const Hb = Yb(bb);
          return (0, fb.jsxs)("button", {
            type: "button",
            "aria-pressed": bb === Lb,
            className: Vb()("ShaderPackViewOption", {
              Selected: bb === Lb
            }),
            onClick: () => {
              Qb(bb)
            },
            children: [null !== Hb && (0, fb.jsx)("img", {
              src: Hb,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, fb.jsx)("span", {
              className: "SmallTextBold",
              children: mb(rb.eb[bb])
            })]
          }, bb)
        }))
      })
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
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);