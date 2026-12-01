export const id = 36;
export const ids = [36];
export const modules = {
  10216: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => ir,
      d: () => Hr,
      g: () => Er
    });
    var pr = tr(72),
      sr = tr(5684),
      Kr = tr(1239),
      Cr = tr(1669),
      br = tr(33),
      kr = tr(4987),
      Sr = tr(3304),
      Rr = tr(1378),
      Nr = tr(3846),
      yr = tr(2237),
      qr = tr(2282),
      Br = tr(1317),
      ar = tr(26),
      er = tr(1864),
      Zr = tr(1218),
      vr = tr.n(Zr),
      wr = tr(10223),
      xr = tr(10228),
      jr = tr(10234),
      gr = tr(10137),
      cr = tr(10237),
      lr = tr(4632),
      fr = (tr(10242), tr(1423));
    let ur = null;

    function Hr() {
      return null !== ur
    }

    function Er() {
      return "pad" === ur
    }

    function Yr() {
      return "inGame" === ar.d.get("gameState") && !(0, er.s)()
    }

    function Fr(rr) {
      return (0, xr.u)(rr, Rr.m, xr.i, xr.k, xr.l)
    }
    const ir = (0, pr.memo)((function() {
      const {
        t: rr
      } = (0, Br.z)(), {
        userContext: Lr
      } = (0, Kr.b)(), [tr, ar] = (0, pr.useState)(null), [Zr, Hr] = (0, pr.useState)(null), Er = (0, pr.useRef)(null), ir = (0, pr.useCallback)((rr => {
        Er.current = rr, Hr(rr)
      }), []), nr = (0, pr.useRef)(0), Dr = (0, pr.useRef)(null), Tr = (0, pr.useRef)({
        x: 0,
        y: 0
      }), [Jr, Wr] = (0, pr.useState)(0), Pr = (0, pr.useMemo)((() => function(rr) {
        const Lr = [];
        for (let pr = 0; pr < Rr.m; pr++) {
          var tr;
          Lr.push(null !== (tr = rr[pr]) && void 0 !== tr ? tr : null)
        }
        return Lr
      }((0, Nr.g)(Lr.getPlayerCosmetics().emote))), [Lr, Jr]);
      (0, qr.c)("cosmeticsUpdated", (rr => {
        rr.some((rr => rr.local && "emote" === rr.XK)) && Wr((rr => rr + 1))
      }));
      const or = (0, pr.useRef)(!1),
        Or = (0, pr.useCallback)((function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === rr && (0, jr.f)(), or.current = Lr, Tr.current = {
            x: 0,
            y: 0
          }, ir(null), ar(rr)
        }), [ir]),
        Ar = (0, pr.useCallback)((() => {
          ar(null), ir(null), Tr.current = {
            x: 0,
            y: 0
          }
        }), [ir]),
        dr = (0, pr.useCallback)((rr => {
          if (Date.now() < nr.current) return;
          const Lr = (0, Sr.i)(rr),
            tr = !!Lr.holdUntilMove,
            pr = tr ? 600 : Math.ceil(1e3 * Lr.animation.animation_length / Sr.d) + 200;
          nr.current = Date.now() + pr, Dr.current = rr, yr.gameBridge.send("playEmote", rr), yr.gameBridge.send("applyTemporaryThirdPerson", tr ? {} : {
            durationMs: pr
          })
        }), []);
      (0, Cr.d)("requestToggleEmoteWheel", (() => {
        null === tr ? Yr() && Or("click") : Ar()
      })), (0, Cr.d)("requestEmoteWheelHoldOpen", (() => {
        null === tr && Yr() && Or((0, wr.c)() ? "hold" : "click")
      })), (0, Cr.d)("requestEmoteWheelPadOpen", (rr => {
        null !== tr || !Yr() || (0, gr.c)() || (0, cr.p)() || Or("pad", rr)
      })), (0, Cr.d)("requestEmoteRepeatLast", (() => {
        if (null !== tr || !Yr() || (0, gr.c)() || (0, cr.p)()) return;
        const rr = Dr.current;
        null !== rr && Pr.includes(rr) ? dr(rr) : Or("pad", !0)
      }));
      const Ir = () => {
        const rr = Er.current,
          Lr = null !== rr ? Pr[rr] : null;
        null !== Lr && "pad" === tr && Date.now() < nr.current || (Ar(), null !== Lr && dr(Lr))
      };
      (0, Cr.d)("emoteWheelPadAim", (rr => {
        if ("pad" !== tr) return;
        const Lr = (0, xr.E)(rr, Rr.m, Er.current);
        ir(null !== Lr && null !== Pr[Lr] ? Lr : null)
      })), (0, Cr.d)("requestEmoteWheelPadCommit", (rr => {
        "pad" !== tr || rr && or.current || Ir()
      })), (0, Cr.d)("appManagerUpdated|activeInputDevice", (rr => {
        null !== tr && "pad" === tr !== ("gamepad" === rr) && Ar()
      })), (0, pr.useLayoutEffect)((() => (ur = tr, (0, kr.r)("emoteWheel", "pad" === tr), br.l.qN(kr.k), () => {
        ur = null, (0, kr.r)("emoteWheel", !1), br.l.qN(kr.k)
      })), [tr]), (0, Cr.d)("requestEmoteWheelHoldRelease", (() => {
        "hold" === tr && Ir()
      })), (0, Cr.d)("requestEmoteWheelClose", (() => {
        null !== tr && Ar()
      })), (0, Cr.d)("appManagerUpdated|gameState", (rr => {
        "inGame" !== rr && Ar()
      }));
      const Xr = () => {
        (0, er.s)() && Ar()
      };
      if ((0, Cr.d)("appManagerUpdated|openEverythingMenuName", Xr), (0, Cr.d)("appManagerUpdated|openInGameMenuName", Xr), (0, Cr.d)("pointerLockUpdate", (rr => {
          rr || "hold" !== tr || Ar()
        })), (0, pr.useEffect)((() => {
          if (null === tr) return;
          const rr = rr => {
            "Escape" === rr.key && (rr.stopImmediatePropagation(), rr.preventDefault(), Ar())
          };
          return document.addEventListener("keydown", rr, !0), () => {
            document.removeEventListener("keydown", rr, !0)
          }
        }), [tr, Ar]), (0, sr.d)(!0, "click" === tr, "EmoteWheelOverlay"), (0, pr.useEffect)((() => {
          if ("hold" === tr) return yr.gameBridge.send("holdEmoteWheel", !0), () => {
            yr.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [tr]), (0, pr.useEffect)((() => {
          if ("hold" !== tr) return;
          const rr = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            Lr = xr.t * rr,
            pr = xr.r * rr,
            sr = rr => {
              let tr = Tr.current.x + rr.movementX,
                sr = Tr.current.y + rr.movementY;
              const Kr = Math.hypot(tr, sr);
              if (Kr > Lr) {
                const rr = Lr / Kr;
                tr *= rr, sr *= rr
              }
              Tr.current = {
                x: tr,
                y: sr
              }, ir(function(rr, Lr, tr, pr) {
                if (Math.hypot(rr, Lr) < tr) return null;
                const sr = (0, xr.x)(rr, Lr, Rr.m);
                return null === pr[sr] ? null : sr
              }(tr, sr, pr, Pr))
            };
          return document.addEventListener("mousemove", sr), () => {
            document.removeEventListener("mousemove", sr)
          }
        }), [tr, Pr, ir]), null === tr) return null;
      const Mr = "hold" === tr || "pad" === tr,
        hr = null !== Zr ? Pr[Zr] : null,
        mr = null !== hr ? (0, Sr.i)(hr).displayName : rr("emotes:pickEmote");
      return (0, fr.jsx)("div", {
        className: vr()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === tr
        }),
        onMouseDown: rr => {
          rr.target === rr.currentTarget && Ar()
        },
        children: (0, fr.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * xr.t + "rem",
            height: 2 * xr.t + "rem"
          },
          children: [(0, fr.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${xr.o} ${xr.o}`,
            children: [Pr.map(((Lr, tr) => {
              const pr = null !== Lr,
                sr = Mr && tr === Zr;
              return (0, fr.jsx)("path", {
                d: Fr(tr),
                className: vr()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: sr,
                  EmoteWheelWedgeDisabled: !pr
                }),
                onClick: rr => {
                  rr.stopPropagation(), null !== Lr && (rr => {
                    Ar(), dr(rr)
                  })(Lr)
                },
                "aria-label": null !== Lr ? (0, Sr.i)(Lr).displayName : rr("emotes:emptySlot")
              }, tr)
            })), (0, fr.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: xr.i,
              cy: xr.i,
              r: xr.l
            }), (0, fr.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: xr.i,
              cy: xr.i,
              r: xr.k
            }), Mr && null !== Zr && (0, fr.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: Fr(Zr)
            })]
          }), Pr.map(((rr, Lr) => {
            const tr = null !== rr,
              pr = Mr && Lr === Zr,
              sr = (0, xr.z)(Lr, Rr.m),
              Kr = xr.e * Math.cos(sr),
              Cr = xr.e * Math.sin(sr);
            return (0, fr.jsx)("div", {
              className: vr()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: pr,
                EmoteWheelSlotIconDisabled: !tr
              }),
              style: {
                left: `calc(50% + ${Kr}rem)`,
                top: `calc(50% + ${Cr}rem)`,
                backgroundImage: tr ? `url(${(0,lr.g)("emote",rr)})` : void 0
              },
              "aria-hidden": !0
            }, Lr)
          })), (0, fr.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: mr
          })]
        })
      })
    }))
  },
  6259: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br,
      e: () => xr,
      g: () => ar,
      i: () => wr
    });
    var pr = tr(72),
      sr = tr(6266),
      Kr = tr(5429),
      Cr = tr(1595),
      br = tr(4556),
      kr = tr(1218),
      Sr = tr.n(kr),
      Rr = tr(1583),
      Nr = tr(1995),
      yr = tr(6289),
      qr = tr(1423);

    function Br(rr) {
      let {
        label: Lr,
        onClick: tr,
        checked: pr,
        circleInfoText: sr,
        className: br,
        disabled: kr,
        note: Rr
      } = rr;
      return (0, qr.jsxs)("div", {
        "aria-disabled": kr || void 0,
        "data-pad-focusable": !0,
        className: Sr()("SettingBox CheckboxContainer", {
          [br]: br,
          SettingBoxDisabled: kr
        }),
        onClick: () => {
          kr || tr(!pr)
        },
        children: [(0, qr.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, qr.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, qr.jsx)(Kr.b, {
              className: "SettingsCheckbox",
              checked: pr,
              disabled: kr,
              onChange: () => {}
            })
          }), (0, qr.jsxs)("div", {
            className: "CheckboxText",
            children: [Lr, sr && (0, qr.jsx)("span", {
              onClick: rr => rr.stopPropagation(),
              children: (0, qr.jsx)(Cr.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sr
              })
            })]
          })]
        }), Rr && (0, qr.jsx)("div", {
          className: "SettingNote",
          children: Rr
        })]
      })
    }

    function ar(rr) {
      let {
        name: Lr,
        onChange: tr,
        min: sr,
        max: Kr,
        step: br,
        initValue: kr,
        circleInfoText: Rr,
        format: Nr,
        className: yr,
        padStep: Br,
        disabled: ar = !1,
        selectableMax: er,
        cappedNote: Zr,
        note: wr,
        onChangeComplete: xr,
        labelAction: jr
      } = rr;
      const [gr, cr] = (0, pr.useState)(kr), lr = (0, pr.useRef)(kr);
      (0, pr.useEffect)((() => {
        lr.current = kr, cr(kr)
      }), [kr]);
      const fr = void 0 !== er && er < Kr,
        ur = fr ? {
          "--slider-selectable": (er - sr) / (Kr - sr)
        } : void 0,
        Hr = fr && Zr ? Zr : wr,
        Er = (0, qr.jsxs)("div", {
          className: "SliderText",
          children: [`${Lr}: ${Nr?Nr(gr):gr}`, Rr && (0, qr.jsx)(Cr.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Rr
          })]
        });
      return (0, qr.jsxs)("div", {
        className: Sr()("SettingBox SettingsSliderDiv", {
          [yr]: yr,
          SettingBoxDisabled: ar,
          SliderCapped: fr
        }),
        style: ur,
        children: [void 0 === jr && Er, void 0 !== jr && (0, qr.jsxs)("div", {
          className: "SliderHeader",
          children: [Er, jr]
        }), (0, qr.jsx)("div", {
          className: "SliderDiv",
          children: (0, qr.jsx)(vr, {
            value: gr,
            min: sr,
            max: Kr,
            step: br,
            onChange: rr => {
              if (fr && rr >= er && gr === er) return;
              const Lr = fr ? Math.min(rr, er) : rr;
              lr.current = Lr, cr(Lr), tr(Lr)
            },
            onChangeComplete: xr && (() => {
              xr(lr.current)
            }),
            format: Nr,
            padStep: Br,
            disabled: ar
          })
        }), Hr && (0, qr.jsx)("div", {
          className: "SettingNote",
          children: Hr
        })]
      })
    }
    const er = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Zr(rr) {
      var Lr;
      return (null !== (Lr = String(rr).split(".")[1]) && void 0 !== Lr ? Lr : "").length
    }

    function vr(rr) {
      let {
        value: Lr,
        min: tr,
        max: Kr,
        step: Cr,
        onChange: br,
        orientation: kr,
        reverse: Sr,
        setIsChanging: Rr,
        tooltip: Nr,
        labels: Br,
        handleLabel: ar,
        format: vr,
        onChangeStart: wr,
        onChangeComplete: xr,
        padStep: jr,
        disabled: gr = !1
      } = rr;
      const cr = (0, pr.useRef)(null),
        lr = (0, pr.useRef)(null);
      (0, pr.useLayoutEffect)((() => {
        var rr, Lr, tr;
        const pr = null !== (rr = null === (Lr = cr.current) || void 0 === Lr ? void 0 : Lr.querySelector(".rangeslider")) && void 0 !== rr ? rr : null;
        null === pr || void 0 === pr || pr.setAttribute("data-pad-slider", ""), null === pr || void 0 === pr || pr.setAttribute("data-pad-focusable", ""), null === pr || void 0 === pr || null === (tr = pr.querySelector(".rangeslider__handle")) || void 0 === tr || tr.setAttribute("data-pad-slider-handle", ""), lr.current = pr
      }), []), (0, pr.useLayoutEffect)((() => {
        var rr, Lr;
        gr ? null === (rr = lr.current) || void 0 === rr || rr.setAttribute("aria-disabled", "true") : null === (Lr = lr.current) || void 0 === Lr || Lr.removeAttribute("aria-disabled")
      }), [gr]);
      const fr = Math.max(Zr(Cr), Zr(tr)),
        ur = rr => {
          if (rr >= Kr) return Kr;
          if (rr <= tr) return tr;
          const Lr = Number((Math.round((rr - tr) / Cr) * Cr + tr).toFixed(fr));
          return Math.min(Kr, Math.max(tr, Lr))
        },
        Hr = (0, pr.useRef)(xr);
      Hr.current = xr, (0, pr.useEffect)((() => {
        const rr = cr.current;
        if (!rr) return;
        const Lr = rr => {
          var Lr;
          er.has(rr.key) && (null === (Lr = Hr.current) || void 0 === Lr || Lr.call(Hr))
        };
        return rr.addEventListener("keyup", Lr), () => {
          rr.removeEventListener("keyup", Lr)
        }
      }), []);
      const Er = (0, pr.useRef)(null),
        Yr = (0, pr.useRef)((() => {}));
      Yr.current = () => {
        null === Rr || void 0 === Rr || Rr(!1), null === xr || void 0 === xr || xr()
      }, (0, pr.useLayoutEffect)((() => {
        const rr = Er.current,
          Lr = cr.current;
        let tr = !1;
        const pr = () => {
            rr.state.active && rr.handleEnd()
          },
          sr = rr => {
            tr = Array.from(rr.touches).some((rr => rr.target instanceof Node && Lr.contains(rr.target))), "touchcancel" !== rr.type || tr || pr()
          },
          Kr = () => {
            tr || document.hasFocus() || pr()
          },
          Cr = rr => {
            tr || rr.buttons !== 1 << [0, 2, 1][rr.button] || pr()
          };
        return Lr.addEventListener("touchstart", sr, !0), Lr.addEventListener("touchend", sr, !0), Lr.addEventListener("touchcancel", sr, !0), window.addEventListener("blur", Kr), document.addEventListener("mousedown", Cr, !0), () => {
          Lr.removeEventListener("touchstart", sr, !0), Lr.removeEventListener("touchend", sr, !0), Lr.removeEventListener("touchcancel", sr, !0), window.removeEventListener("blur", Kr), document.removeEventListener("mousedown", Cr, !0), document.removeEventListener("mousemove", rr.handleDrag), document.removeEventListener("mouseup", rr.handleEnd), rr.state.active && Yr.current()
        }
      }), []);
      const Fr = (0, pr.useRef)(!1);
      return (0, yr.f)(lr, {
        adjust: rr => {
          if (gr) return;
          const pr = null !== jr && void 0 !== jr ? jr : Math.max(Cr, Math.round((Kr - tr) / 20 / Cr) * Cr),
            sr = ur(Lr + rr * pr * (Sr ? -1 : 1));
          sr !== Lr && (null === wr || void 0 === wr || wr(), br(sr), null === xr || void 0 === xr || xr())
        },
        setFraction: rr => {
          if (gr) return;
          const pr = ur(tr + (Sr ? 1 - rr : rr) * (Kr - tr));
          pr !== Lr && (Fr.current || (Fr.current = !0, null === wr || void 0 === wr || wr()), br(pr))
        },
        endDrag: () => {
          Fr.current && (Fr.current = !1, null === xr || void 0 === xr || xr())
        }
      }), (0, qr.jsx)("div", {
        ref: cr,
        style: {
          display: "contents"
        },
        children: (0, qr.jsx)(sr.b, {
          ref: Er,
          value: Lr,
          min: tr,
          max: Kr,
          step: Cr,
          onChange: (rr, Lr) => {
            if ("keydown" !== Lr.type) {
              if ("mousemove" === Lr.type && 0 === Lr.buttons) return void Er.current.handleEnd();
              if (Er.current.state.limit <= 0) return
            }
            br(ur(rr))
          },
          orientation: kr,
          reverse: Sr,
          tooltip: Nr,
          labels: Br,
          handleLabel: ar,
          format: vr,
          onChangeStart: () => {
            null === wr || void 0 === wr || wr(), null === Rr || void 0 === Rr || Rr(!0)
          },
          onChangeComplete: () => {
            Yr.current()
          }
        })
      })
    }
    async function wr() {
      const rr = Rr.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await rr.getResult() && (0, Nr.reloadBloxd)()
    }

    function xr(rr) {
      let {
        label: Lr,
        options: tr,
        value: pr,
        onChange: sr,
        circleInfoText: Kr
      } = rr;
      return (0, qr.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, qr.jsxs)("div", {
          className: "SliderText",
          children: [Lr, Kr && (0, qr.jsx)(Cr.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Kr
          })]
        }), (0, qr.jsx)(br.b, {
          ariaLabel: Lr,
          options: tr,
          value: pr,
          onChange: sr
        })]
      })
    }
  },
  10167: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      h: () => Kr
    });
    var pr = tr(2318);
    const sr = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Kr = rr => "string" === typeof rr.icon && "" !== rr.icon && "string" === typeof rr.keycode && sr.test(rr.keycode),
      Cr = rr => "Space" === rr ? "_" : pr.i[rr]
  },
  10223: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(26);

    function sr() {
      return !pr.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10228: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => yr,
      E: () => qr,
      e: () => Kr,
      i: () => br,
      k: () => Sr,
      l: () => kr,
      o: () => Cr,
      r: () => sr,
      t: () => pr,
      u: () => Br,
      x: () => Nr,
      z: () => Rr
    });
    const pr = 14,
      sr = 6,
      Kr = (pr + sr) / 2,
      Cr = 200,
      br = Cr / 2,
      kr = Cr / 2 - 1,
      Sr = sr / pr * (Cr / 2),
      Rr = (rr, Lr) => -Math.PI / 2 + 2 * rr * Math.PI / Lr,
      Nr = (rr, Lr, tr) => {
        const pr = 2 * Math.PI / tr;
        return (Math.round((Math.atan2(Lr, rr) + Math.PI / 2) / pr) % tr + tr) % tr
      },
      yr = .5,
      qr = (rr, Lr, tr) => Math.hypot(rr.x, rr.y) < yr ? tr : Nr(rr.x, rr.y, Lr),
      Br = (rr, Lr, tr, pr, sr) => {
        const Kr = Math.PI / Lr,
          Cr = Rr(rr, Lr),
          br = Cr - Kr,
          kr = Cr + Kr,
          Sr = (rr, Lr) => `${tr+rr*Math.cos(Lr)} ${tr+rr*Math.sin(Lr)}`;
        return [`M ${Sr(pr,br)}`, `L ${Sr(sr,br)}`, `A ${sr} ${sr} 0 0 1 ${Sr(sr,kr)}`, `L ${Sr(pr,kr)}`, `A ${pr} ${pr} 0 0 0 ${Sr(pr,br)}`, "Z"].join(" ")
      }
  },
  10252: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(72),
      sr = tr(10196),
      Kr = tr(3644);

    function Cr() {
      const rr = (0, Kr.g)("shopInfo"),
        [, Lr] = (0, pr.useState)((() => (0, sr.d)(rr)));
      return (0, Kr.f)("shopInfo", (rr => {
        Lr((0, sr.d)(rr))
      })), !(0, sr.d)(rr)
    }
  },
  9612: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => Br,
      b: () => Cr,
      c: () => sr,
      e: () => Kr,
      f: () => yr,
      j: () => Nr,
      n: () => Sr,
      o: () => br,
      s: () => pr,
      w: () => qr
    });
    const pr = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      sr = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: pr
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Kr = {
        jump: "A",
        sneak: "B",
        sneakToggle: "RS",
        zoom: "RS",
        sprint: "LS",
        attack: "RT",
        use: "LT",
        hotbarPrevious: "LB",
        hotbarNext: "RB",
        inventory: "Y",
        actionButton: "X",
        perspective: "Up",
        pickBlock: "Up",
        drop: "Down",
        emoteWheel: "Left",
        chat: "Right",
        pause: "Menu",
        leaderboard: "View",
        menuConfirm: "A",
        menuBack: "B",
        menuTabPrevious: "LB",
        menuTabNext: "RB",
        menuPageUp: "LT",
        menuPageDown: "RT",
        menuSecondary: "X",
        menuToggleCursor: "LS",
        inventoryPrimary: "A",
        inventorySecondary: "X",
        inventoryQuickMove: "RS",
        inventoryClose: "B",
        inventoryPanelPrevious: "LB",
        inventoryPanelNext: "RB",
        inventoryDrop: "View",
        inventoryHotbarSwap: "LS",
        keyboardType: "A",
        keyboardBackspace: "X",
        keyboardSpace: "Y",
        keyboardCaretLeft: "LB",
        keyboardCaretRight: "RB",
        keyboardShift: "LT",
        keyboardSymbols: "RT",
        keyboardSubmit: "Menu",
        keyboardClose: "B",
        keyboardChannel: "View"
      },
      Cr = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      br = rr => {
        var Lr;
        return null !== (Lr = Cr.find((Lr => Lr.includes(rr)))) && void 0 !== Lr ? Lr : [rr]
      },
      kr = Object.fromEntries(sr.flatMap((rr => {
        let {
          group: Lr,
          actions: tr
        } = rr;
        return tr.map((rr => [rr, Lr]))
      }))),
      Sr = rr => kr[rr],
      Rr = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Nr = rr => {
        var Lr;
        return [Sr(rr), ...null !== (Lr = Rr[rr]) && void 0 !== Lr ? Lr : []]
      },
      yr = new Set(["menu", "inventory", "keyboard"]),
      qr = {
        jump: "jump",
        crouch: "sneak",
        sprint: "sprint",
        "primary-fire": "attack",
        "alt-fire": "use",
        SpecialAction1: "actionButton",
        SpecialAction2: "actionButton",
        ReloadGun: "actionButton",
        DropItem: "drop",
        SwapCameraZoom: "perspective",
        Zoom: "zoom",
        "mid-fire": "pickBlock",
        OpenInventory: "inventory",
        OpenSettings: "pause",
        OpenLobbyLeaderboard: "leaderboard",
        OpenShop: "leaderboard",
        OpenEmoteWheel: "emoteWheel"
      },
      Br = new Set(["forward", "backward", "left", "right"])
  },
  9610: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => ur,
      D: () => Rr,
      G: () => fr,
      H: () => Yr,
      b: () => vr,
      d: () => jr,
      h: () => yr,
      k: () => qr,
      m: () => ir,
      n: () => Er,
      q: () => Hr,
      s: () => xr,
      t: () => Fr,
      x: () => lr,
      z: () => wr
    });
    var pr = tr(9612),
      sr = tr(9617),
      Kr = tr(9600),
      Cr = tr(9636);
    const br = rr => {
        var Lr, tr;
        return null !== (Lr = null === (tr = pr.b.find((Lr => {
          let [tr] = Lr;
          return tr === rr
        }))) || void 0 === tr ? void 0 : tr[1]) && void 0 !== Lr ? Lr : rr
      },
      kr = (rr, Lr) => {
        var tr;
        const sr = br(Lr);
        return null !== (tr = rr[sr]) && void 0 !== tr ? tr : pr.e[sr]
      },
      Sr = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((rr => {
        let [Lr, tr] = rr;
        return [
          [Lr, tr],
          [tr, Lr]
        ]
      }))),
      Rr = (rr, Lr) => null !== rr && void 0 !== rr ? rr : "nintendo" === Lr,
      Nr = rr => Rr((0, sr.e)().swapConfirmBack, (0, sr.h)()) && Sr.get(rr) || rr,
      yr = rr => kr((0, sr.e)().bindings, Nr(rr)),
      qr = rr => pr.e[br(Nr(rr))],
      Br = Object.keys(pr.e),
      ar = rr => "gameplay" === (0, pr.n)(rr) ? ["gameplay"] : (0, pr.j)(rr),
      er = (rr, Lr) => {
        const tr = ar(Lr);
        return ar(rr).some((rr => tr.includes(rr)))
      },
      Zr = (rr, Lr, tr) => {
        const sr = kr(rr, Lr),
          Cr = new Set((0, pr.o)(Lr)),
          Sr = [...Cr];
        for (let pr = Sr.pop(); pr; pr = Sr.pop())
          for (const Lr of Br) {
            const Kr = kr(rr, Lr);
            Cr.has(Lr) || Kr !== tr && Kr !== sr || !er(pr, Lr) || (Cr.add(Lr), Sr.push(Lr))
          }
        const Rr = {
          ...rr
        };
        for (const Nr of Cr) {
          const Lr = kr(rr, Nr) === sr ? tr : sr,
            Cr = (0, pr.j)(Nr).some((rr => pr.f.has(rr)));
          if ((0, Kr.L)(Lr) && Cr) return null;
          Rr[br(Nr)] = Lr
        }
        for (const Kr of Object.keys(Rr)) Rr[Kr] === pr.e[Kr] && delete Rr[Kr];
        return Rr
      },
      vr = (rr, Lr) => null !== Zr((0, sr.e)().bindings, Nr(rr), Lr),
      wr = (rr, Lr) => {
        if (yr(rr) === Lr) return !0;
        const tr = Zr((0, sr.e)().bindings, Nr(rr), Lr);
        return !!tr && ((0, sr.k)({
          bindings: tr
        }), !0)
      },
      xr = (rr, Lr) => {
        const tr = (0, pr.o)(Lr);
        return Br.filter((Lr => br(Lr) === Lr && !tr.includes(Lr) && kr(rr, Nr(Lr)) !== yr(Lr)))
      },
      jr = ["southpaw", "triggersSwapped"],
      gr = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      cr = rr => Object.keys(gr[rr]),
      lr = (rr, Lr) => "southpaw" === rr ? Lr.swapSticks : cr(rr).every((tr => kr(Lr.bindings, tr) === gr[rr][tr])),
      fr = (rr, Lr) => {
        const tr = (0, sr.e)();
        let Kr = tr.bindings;
        for (const sr of cr(rr)) {
          const tr = Lr ? gr[rr][sr] : pr.e[sr];
          if (Kr = Zr(Kr, sr, tr), !Kr) return !1
        }
        return (0, sr.k)({
          swapSticks: "southpaw" === rr ? Lr : tr.swapSticks,
          bindings: Kr
        }), !0
      },
      ur = () => {
        (0, sr.k)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Hr = () => (0, sr.e)().swapSticks ? "RightStick" : "LeftStick",
      Er = () => (0, sr.e)().swapSticks ? "LeftStick" : "RightStick",
      Yr = rr => (0, sr.e)().swapSticks && (0, Kr.L)(rr),
      Fr = rr => Yr(rr) ? Hr() : Er(),
      ir = rr => {
        if (pr.A.has(rr)) return Hr();
        const Lr = pr.w[rr];
        return Lr && ("leaderboard" !== Lr || (0, Cr.c)(rr, (0, Cr.b)())) ? yr(Lr) : null
      }
  },
  9593: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      ControllerCategory: () => gb,
      ControllerGlyph: () => fs,
      ControllerRoot: () => gC,
      PadLobbyShortcuts: () => oC,
      PadSneakChip: () => YC,
      PadTooltip: () => iC,
      attachPressToContinue: () => mC,
      getBoundButton: () => Rr.h,
      getControllerSettings: () => yr.e,
      getGlyphForNoaAction: () => Rr.m,
      getInventoryCursorState: () => lb,
      getMenuShortcutButton: () => Mt,
      getPadGlyphIconName: () => uC,
      getPadGlyphIconUrl: () => HC,
      getPadRepeatTiming: () => ar.h,
      handOverPadFocus: () => ub,
      hasActivePad: () => cb,
      isPadSteppingSlots: () => fb
    });
    const pr = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var sr = tr(1317),
      Kr = tr(1638),
      Cr = tr(9598),
      br = tr(88),
      kr = tr(26),
      Sr = tr(33),
      Rr = tr(9610),
      Nr = tr(9641),
      yr = tr(9617),
      qr = tr(9647),
      Br = tr(9600),
      ar = tr(10095),
      er = tr(10099),
      Zr = tr(1914);
    const vr = (rr, Lr, tr) => Math.max(Lr, Math.min(tr, rr)),
      wr = rr => Math.min(rr.width, rr.height) / 720,
      xr = rr => Math.max(.15, rr);
    class jr {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(rr, Lr) {
        const tr = Math.hypot(rr.x, rr.y) >= (rr => Math.max(.3, rr))(Lr);
        return this.locked ? (this.locked = tr, !1) : tr
      }
    }
    const gr = (rr, Lr) => {
        const tr = vr(Lr.dtMs, 0, 100),
          pr = tr / 1e3,
          sr = wr(Lr.viewport) * (Lr.cursorSpeedPercent / 100),
          Kr = (0, Br.m)(Lr.stick, xr(Lr.moveDeadzone)),
          Cr = Math.hypot(Kr.x, Kr.y),
          br = ((rr, Lr, tr) => {
            if (Lr < .3) return 0;
            const pr = tr / 350;
            return Lr >= .85 ? Math.min(1, rr + pr) : Math.max(0, rr - pr)
          })(rr.speedRamp, Cr, tr);
        let kr = rr.x,
          Sr = rr.y;
        if (Cr > 0) {
          const rr = .45 + .55 * br,
            tr = Lr.context.overInteractive ? .45 : 1,
            Rr = 1400 * (rr => {
              const Lr = vr(rr, 0, 1);
              return .3 * Lr + .7 * Lr * Lr
            })(Cr) * sr * rr * tr;
          kr += Kr.x / Cr * Rr * pr, Sr += Kr.y / Cr * Rr * pr
        }
        const Rr = Math.hypot(Lr.dpad.x, Lr.dpad.y);
        if (Rr > 0) {
          const rr = 500 * sr;
          kr += Lr.dpad.x / Rr * rr * pr, Sr += Lr.dpad.y / Rr * rr * pr
        }
        const Nr = Lr.context.magnetTarget;
        if (Nr && Cr < .3 && 0 === Rr) {
          const rr = ((rr, Lr, tr, pr, sr) => {
            const Kr = Lr.x - rr.x,
              Cr = Lr.y - rr.y,
              br = Math.hypot(Kr, Cr);
            if (0 === br) return {
              x: 0,
              y: 0
            };
            const kr = Math.min(br, sr * (1 - pr / .3));
            let Sr = Kr / br * kr,
              Rr = Cr / br * kr;
            if (pr > 0) {
              const rr = tr.x / pr,
                Lr = tr.y / pr,
                sr = Sr * rr + Rr * Lr;
              sr < 0 && (Sr -= sr * rr, Rr -= sr * Lr)
            }
            return {
              x: Sr,
              y: Rr
            }
          })({
            x: kr,
            y: Sr
          }, Nr, Kr, Cr, 120 * wr(Lr.viewport) * pr);
          kr += rr.x, Sr += rr.y
        }
        return {
          x: vr(kr, 0, Math.max(0, Lr.viewport.width - 1)),
          y: vr(Sr, 0, Math.max(0, Lr.viewport.height - 1)),
          speedRamp: br
        }
      },
      cr = rr => {
        const Lr = (0, Br.m)(rr, .2);
        return 0 !== Lr.x || 0 !== Lr.y
      },
      lr = (rr, Lr) => {
        const tr = (0, Br.m)(rr, .2),
          pr = Math.hypot(tr.x, tr.y);
        if (0 === pr) return {
          x: 0,
          y: 0
        };
        const sr = pr * pr * 1600,
          Kr = vr(Lr, 0, 100) / 1e3;
        return {
          x: tr.x / pr * sr * Kr,
          y: tr.y / pr * sr * Kr
        }
      },
      fr = (rr, Lr) => "y" === Lr ? rr.scrollHeight > rr.clientHeight + 1 : rr.scrollWidth > rr.clientWidth + 1,
      ur = (rr, Lr) => {
        if (!fr(rr, Lr)) return !1;
        const tr = getComputedStyle(rr),
          pr = "y" === Lr ? tr.overflowY : tr.overflowX;
        return "auto" === pr || "scroll" === pr
      },
      Hr = (rr, Lr, tr) => {
        for (let Kr = rr instanceof HTMLElement ? rr : null !== (pr = null === rr || void 0 === rr ? void 0 : rr.parentElement) && void 0 !== pr ? pr : null; Kr; Kr = Kr.parentElement) {
          var pr;
          if (ur(Kr, Lr)) return Kr;
          if (Kr === tr) return null
        }
        if (tr) return null;
        const sr = document.scrollingElement;
        return sr instanceof HTMLElement && fr(sr, Lr) ? sr : null
      },
      Er = new WeakMap,
      Yr = (rr, Lr) => {
        const tr = performance.now(),
          pr = Er.get(rr);
        if (pr && pr.axis === Lr && tr - pr.atMs < 500 && (!pr.container || pr.container.isConnected)) return pr.container;
        const sr = Fr(rr, Lr);
        return Er.set(rr, {
          axis: Lr,
          atMs: tr,
          container: sr
        }), sr
      },
      Fr = (rr, Lr) => {
        let tr = ur(rr, Lr) ? rr : null,
          pr = tr ? tr.clientWidth * tr.clientHeight : 0;
        for (const sr of rr.querySelectorAll("*")) {
          const rr = sr.clientWidth * sr.clientHeight;
          rr > pr && ur(sr, Lr) && (tr = sr, pr = rr)
        }
        return tr
      },
      ir = (rr, Lr, tr) => "y" === Lr ? tr < 0 ? rr.scrollTop > 0 : rr.scrollTop + rr.clientHeight < rr.scrollHeight - 1 : tr < 0 ? rr.scrollLeft > 0 : rr.scrollLeft + rr.clientWidth < rr.scrollWidth - 1,
      nr = (rr, Lr, tr) => {
        "y" === Lr ? rr.scrollBy({
          top: tr,
          behavior: "instant"
        }) : rr.scrollBy({
          left: tr,
          behavior: "instant"
        })
      },
      Dr = rr => {
        if (!rr || rr === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Lr = rr.getBoundingClientRect(),
          tr = Math.max(0, Lr.left),
          pr = Math.max(0, Lr.top);
        return new DOMRect(tr, pr, Math.min(window.innerWidth, Lr.right) - tr, Math.min(window.innerHeight, Lr.bottom) - pr)
      },
      Tr = (rr, Lr) => rr.left < Lr.right && Lr.left < rr.right && rr.top < Lr.bottom && Lr.top < rr.bottom;
    var Jr = tr(72),
      Wr = tr(1218),
      Pr = tr.n(Wr),
      or = tr(1423);
    let Or = 0,
      Ar = !1;
    class dr {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(rr) {
        this.element = rr, this.shownKey = "", this.gap = null
      }
      show(rr) {
        const Lr = this.element;
        if (!Lr) return;
        const tr = rr ? this.keepOnScreen(Lr, rr) : null,
          pr = tr ? `${tr.left},${tr.top},${tr.width},${tr.height}` : "";
        if (pr === this.shownKey) return;
        const sr = "" === this.shownKey;
        this.shownKey = pr, Lr.classList.toggle("Visible", null !== tr), tr && (Lr.classList.toggle("Snap", sr), Lr.style.width = `${tr.width}px`, Lr.style.height = `${tr.height}px`, Lr.style.transform = `translate(${tr.left}px, ${tr.top}px)`, sr && (Lr.offsetWidth, Lr.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(rr, Lr) {
        var tr;
        const pr = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Ar){Ar=!0;const rr=document.createElement("div");rr.setAttribute("aria-hidden","true"),rr.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(rr),new ResizeObserver((()=>{Or++})).observe(rr)}return String(Or)})()}`;
        (null === (tr = this.gap) || void 0 === tr ? void 0 : tr.key) !== pr && (this.gap = {
          px: parseFloat(getComputedStyle(rr).paddingLeft) || 0,
          key: pr
        });
        const sr = this.gap.px + 2,
          Kr = Math.max(Lr.left, sr),
          Cr = Math.max(Lr.top, sr),
          br = Math.min(Lr.left + Lr.width, window.innerWidth - sr),
          kr = Math.min(Lr.top + Lr.height, window.innerHeight - sr);
        return br <= Kr || kr <= Cr ? Lr : {
          left: Kr,
          top: Cr,
          width: br - Kr,
          height: kr - Cr
        }
      }
    }
    const Ir = rr => {
      let {
        placer: Lr,
        className: tr
      } = rr;
      const pr = (0, Jr.useCallback)((rr => {
        Lr.setElement(rr)
      }), [Lr]);
      return (0, or.jsx)("div", {
        ref: pr,
        className: Pr()("PadReticle", tr),
        "aria-hidden": !0
      })
    };
    var Xr = tr(10101);
    const Mr = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const hr = new class {
      constructor() {
        this.state = Mr, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(rr) {
        if (Lr = this.state, tr = rr, (Lr.visible || tr.visible) && (Lr.visible !== tr.visible || Lr.x !== tr.x || Lr.y !== tr.y || Lr.pressed !== tr.pressed)) {
          var Lr, tr;
          this.state = rr;
          for (const Lr of this.listeners) Lr(rr)
        }
      }
      hide() {
        this.set(Mr)
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    };
    var mr = tr(10112);
    const Gr = (rr, Lr) => {
        let {
          kind: tr,
          holding: pr,
          hasPress: sr,
          hasBack: Kr,
          slotHasItem: Cr
        } = Lr;
        switch (rr) {
          case "primary":
            return "slot" === tr ? "slotPrimary" : "recipe" === tr || "button" === tr ? sr ? "pressPrimary" : "click" : "textField" === tr ? "openKeyboard" : null;
          case "secondary":
            return "slot" === tr ? "slotSecondary" : "button" !== tr && "recipe" !== tr || !sr ? null : "pressSecondary";
          case "quickMove":
            return "slot" === tr && Cr ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === tr && Cr && !pr ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return pr ? "cancel" : Kr ? "pressBack" : "close"
        }
      },
      Qr = rr => {
        const Lr = [];
        if (rr.hotbarPicking) return Lr.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Lr.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Lr;
        if (rr.holding) "slot" === rr.kind ? (Lr.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Lr.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === rr.kind && Lr.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Lr.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Lr.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), rr.openButtonCloses && Lr.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var tr;
          "slot" === rr.kind && rr.slotHasItem ? (Lr.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Lr.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Lr.push({
            actions: ["inventoryQuickMove"],
            labelKey: rr.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Lr.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Lr.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== rr.kind && "recipe" !== rr.kind || !rr.pressHints ? "button" === rr.kind || "recipe" === rr.kind ? Lr.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === rr.kind && Lr.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (rr.pressHints.primary && Lr.push({
            actions: ["inventoryPrimary"],
            labelKey: rr.pressHints.primary
          }), rr.pressHints.secondary && Lr.push({
            actions: ["inventorySecondary"],
            labelKey: rr.pressHints.secondary
          }));
          const pr = null === (tr = rr.pressHints) || void 0 === tr ? void 0 : tr.back;
          pr && Lr.push({
            actions: ["inventoryClose"],
            labelKey: pr
          });
          const sr = [];
          rr.openButtonCloses && sr.push("inventory"), pr || sr.push("inventoryClose"), sr.length > 0 && Lr.push({
            actions: sr,
            labelKey: "inventoryClose"
          })
        }
        return Lr.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), rr.hasCategories ? Lr.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : rr.hasList && Lr.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Lr
      };
    var Vr = tr(10116),
      zr = tr(3561);
    class Ur {
      constructor(rr) {
        this.probes = rr, this.byContainer = new Map, this.byParent = new Map
      }
      find(rr, Lr) {
        const tr = Hr(rr, "y", Lr);
        if (!tr) return null;
        let pr = this.byContainer.get(tr);
        return pr || (this.probes.push({
          element: tr,
          rect: pL(tr.getBoundingClientRect())
        }), pr = {
          container: tr,
          box: Dr(tr),
          group: tL(tr)
        }, this.byContainer.set(tr, pr)), pr
      }
      findForParent(rr, Lr) {
        let tr = this.byParent.get(rr);
        return void 0 === tr && (tr = this.find(rr, Lr), this.byParent.set(rr, tr)), tr
      }
    }
    const rL = new WeakMap;
    let LL = 0;
    const tL = rr => {
        let Lr = rL.get(rr);
        return Lr || (Lr = "el:" + LL++, rL.set(rr, Lr)), Lr
      },
      pL = rr => ({
        left: rr.left,
        top: rr.top,
        width: rr.width,
        height: rr.height
      }),
      sL = rr => rr.width > 0 && rr.height > 0,
      KL = (rr, Lr) => sL(rr) && rr.left + rr.width > 0 && rr.top + rr.height > 0 && rr.left < Lr.width && rr.top < Lr.height,
      CL = (rr, Lr, tr) => {
        const pr = rr.top + rr.height / 2;
        return KL(rr, Lr) && (!tr || pr >= tr.top && pr <= tr.bottom)
      },
      bL = rr => ({
        x: rr.left + rr.width / 2,
        y: rr.top + rr.height / 2
      }),
      kL = (rr, Lr, tr) => rr < 0 ? tr >= 0 ? 0 : Lr - 1 : ((rr + tr) % Lr + Lr) % Lr,
      SL = rr => "Left" === rr || "Right" === rr,
      RL = (rr, Lr, tr) => {
        const pr = SL(tr),
          sr = pr ? rr.top : rr.left,
          Kr = pr ? rr.height : rr.width,
          Cr = pr ? Lr.top : Lr.left,
          br = pr ? Lr.height : Lr.width,
          kr = Math.max(0, Math.max(Cr - (sr + Kr), sr - (Cr + br)));
        return Kr > 1.5 * br ? {
          gap: kr,
          offset: Math.max(0, Cr - sr) + .1 * Math.max(0, sr - Cr)
        } : {
          gap: kr,
          offset: Math.abs(Cr + br / 2 - (sr + Kr / 2))
        }
      },
      NL = (rr, Lr, tr) => {
        const pr = ((rr, Lr, tr) => {
          const pr = bL(rr),
            sr = bL(Lr),
            Kr = SL(tr) ? Math.min(rr.width, Lr.width) / 4 : Math.min(rr.height, Lr.height) / 4;
          switch (tr) {
            case "Right":
              return sr.x - pr.x >= Kr ? Math.max(0, Lr.left - (rr.left + rr.width)) : null;
            case "Left":
              return pr.x - sr.x >= Kr ? Math.max(0, rr.left - (Lr.left + Lr.width)) : null;
            case "Down":
              return sr.y - pr.y >= Kr ? Math.max(0, Lr.top - (rr.top + rr.height)) : null;
            case "Up":
              return pr.y - sr.y >= Kr ? Math.max(0, rr.top - (Lr.top + Lr.height)) : null
          }
        })(rr, Lr, tr);
        if (null === pr) return null;
        const sr = RL(rr, Lr, tr);
        return pr + 3 * sr.gap + .5 * sr.offset
      },
      yL = (rr, Lr) => Lr.visible || null !== Lr.scrollGroup && Lr.scrollGroup === rr.scrollGroup,
      qL = (rr, Lr, tr, pr) => {
        let sr = null,
          Kr = 1 / 0;
        for (const Cr of Lr) {
          if (Cr.key === rr.key || !yL(rr, Cr) || !pr(Cr)) continue;
          const Lr = NL(rr.rect, Cr.rect, tr);
          null !== Lr && Lr < Kr && (sr = Cr, Kr = Lr)
        }
        return sr
      },
      BL = (rr, Lr, tr) => {
        const pr = qL(rr, Lr, tr, (() => !0));
        if (!pr || SL(tr) || null === rr.scrollGroup || pr.scrollGroup === rr.scrollGroup) return pr;
        const sr = qL(rr, Lr, tr, (Lr => 0 === RL(rr.rect, Lr.rect, tr).gap));
        return null !== sr && void 0 !== sr ? sr : pr
      },
      aL = (rr, Lr, tr) => {
        let pr = null,
          sr = 1 / 0;
        for (const Kr of Lr) {
          if (!Kr.visible || tr && !tr(Kr)) continue;
          const Lr = bL(Kr.rect),
            Cr = Math.hypot(Lr.x - rr.x, Lr.y - rr.y);
          Cr < sr && (pr = Kr, sr = Cr)
        }
        return pr
      },
      eL = rr => {
        const {
          rect: Lr,
          clip: tr
        } = rr;
        if (!tr) return Lr;
        const pr = Math.max(Lr.left, tr.left),
          sr = Math.max(Lr.top, tr.top);
        return {
          left: pr,
          top: sr,
          width: Math.min(Lr.left + Lr.width, tr.left + tr.width) - pr,
          height: Math.min(Lr.top + Lr.height, tr.top + tr.height) - sr
        }
      },
      ZL = (rr, Lr) => Lr.x >= rr.left && Lr.x < rr.left + rr.width && Lr.y >= rr.top && Lr.y < rr.top + rr.height,
      vL = (rr, Lr) => {
        let tr = null,
          pr = 1 / 0;
        for (const sr of Lr) {
          const Lr = eL(sr);
          (sr.visible || sr.clip) && ZL(Lr, rr) && (Lr.width * Lr.height < pr && (tr = sr, pr = Lr.width * Lr.height))
        }
        return tr
      },
      wL = rr => {
        let Lr = null;
        for (const tr of rr) {
          if (!tr.visible) continue;
          if (!Lr) {
            Lr = tr;
            continue
          }
          const rr = Math.min(Lr.rect.height, tr.rect.height) / 2,
            pr = tr.rect.top - Lr.rect.top;
          (pr < -rr || Math.abs(pr) <= rr && tr.rect.left < Lr.rect.left) && (Lr = tr)
        }
        return Lr
      },
      xL = (rr, Lr, tr, pr, sr) => {
        const Kr = sr % Lr,
          Cr = Math.floor(sr / Lr);
        return {
          left: rr.left + Kr * tr,
          top: rr.top + Cr * pr,
          width: rr.width,
          height: rr.height
        }
      },
      jL = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      gL = ".LazyLoadedItemWrapper",
      cL = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      lL = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      fL = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      uL = rr => rr.hasAttribute("data-inven-idx") ? "slot" : rr.hasAttribute("data-recipe-key") ? "recipe" : rr.hasAttribute("data-craft-ingredient") || (0, zr.s)(rr) ? "info" : (0, Xr.N)(rr) ? "textField" : "button",
      HL = (rr, Lr) => "slot" === Lr ? Number(rr.getAttribute("data-inven-idx")) : null,
      EL = rr => rr.matches(gL) ? rr.querySelector(cL) : rr,
      YL = rr => {
        var Lr, tr;
        return {
          element: rr,
          recipe: null !== (Lr = rr && (null === (tr = EL(rr)) || void 0 === tr ? void 0 : tr.getAttribute("data-recipe-key"))) && void 0 !== Lr ? Lr : null
        }
      },
      FL = rr => {
        const Lr = EL(rr);
        if (!Lr) return {
          kind: "pending",
          idx: null
        };
        const tr = uL(Lr);
        return {
          kind: tr,
          idx: HL(Lr, tr)
        }
      },
      iL = rr => {
        const Lr = [];
        for (const [tr, pr] of lL) {
          rr.matches(pr) && Lr.push([tr, rr]);
          for (const sr of rr.querySelectorAll(pr)) Lr.push([tr, sr])
        }
        return Lr
      },
      nL = (rr, Lr) => {
        for (const [tr, pr] of rr)
          if (pr.contains(Lr)) return tr;
        return "other"
      },
      DL = (rr, Lr, tr, pr, sr, Kr, Cr, br) => {
        var kr;
        const Sr = rr.children,
          Rr = pL(Sr[0].getBoundingClientRect()),
          Nr = [{
            element: Sr[0],
            rect: Rr
          }];
        if (Kr.push(Nr[0]), 0 === Rr.width || 0 === Rr.height) return;
        let yr = 1;
        for (; yr < Sr.length && Math.abs(Sr[yr].getBoundingClientRect().top - Rr.top) < 1;) yr++;
        const qr = rr => {
            const Lr = {
              element: Sr[rr],
              rect: pL(Sr[rr].getBoundingClientRect())
            };
            return Kr.push(Lr), Nr.push(Lr), Lr.rect
          },
          Br = yr > 1 ? qr(1).left - Rr.left : Rr.width,
          ar = Sr.length > yr ? qr(yr).top - Rr.top : Rr.height,
          er = Cr.find(rr, Lr);
        let Zr = null;
        if (er) {
          var vr;
          const {
            container: rr,
            box: Lr
          } = er;
          Zr = null !== (vr = br.get(rr)) && void 0 !== vr ? vr : null, Zr || (Zr = {
            top: rr.scrollTop,
            left: rr.scrollLeft,
            box: Lr,
            viewport: pr,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, br.set(rr, Zr)), Zr.probes.push(...Nr)
        }
        const wr = sr.length;
        for (let cr = 0; cr < Sr.length; cr++) {
          var xr, jr, gr;
          const rr = Sr[cr],
            Lr = xL(Rr, yr, Br, ar, cr),
            Kr = rr.firstElementChild ? rr.querySelector(cL) : null,
            Cr = Kr ? uL(Kr) : "pending";
          sr.push({
            key: tL(rr),
            rect: Lr,
            panel: tr,
            scrollGroup: null !== (xr = null === er || void 0 === er ? void 0 : er.group) && void 0 !== xr ? xr : null,
            visible: CL(Lr, pr, null === er || void 0 === er ? void 0 : er.box),
            clip: null !== (jr = null === er || void 0 === er ? void 0 : er.box) && void 0 !== jr ? jr : null,
            element: rr,
            kind: Cr,
            idx: Kr ? HL(Kr, Cr) : null,
            scrollContainer: null !== (gr = null === er || void 0 === er ? void 0 : er.container) && void 0 !== gr ? gr : null
          })
        }
        null === (kr = Zr) || void 0 === kr || kr.targets.push(...sr.slice(wr))
      },
      TL = rr => rr instanceof Element && null !== rr.closest(gL),
      JL = rr => null !== rr.scrollContainer && TL(rr.element);
    class WL {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(rr, Lr, tr, pr) {
        this.latched = {
          source: rr,
          focusKey: Lr,
          sinceMs: tr,
          hold: {
            id: ++this.presses,
            holdMs: pr
          }
        }
      }
      update(rr, Lr, tr) {
        const pr = this.latched;
        return pr ? rr && Lr === pr.focusKey ? tr - pr.sinceMs < pr.hold.holdMs ? null : (this.latched = null, pr.source) : (this.latched = null, null) : null
      }
      getHold() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.latched) || void 0 === Lr ? void 0 : Lr.hold) && void 0 !== rr ? rr : null
      }
      reset() {
        this.latched = null
      }
    }
    var PL = tr(10120);
    const oL = {
        kind: "none"
      },
      OL = rr => ({
        x: rr.clientX,
        y: rr.clientY
      }),
      AL = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class dL {
      constructor() {
        this.hovered = oL, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(rr, Lr, tr, pr, sr) {
        const Kr = null !== Lr ? {
            kind: "slot",
            idx: Lr
          } : tr ? {
            kind: "element",
            element: tr
          } : oL,
          Cr = `${sr}|${Math.round(pr.clientX)},${Math.round(pr.clientY)}`,
          br = (kr = this.hovered, Sr = Kr, "slot" === kr.kind && "slot" === Sr.kind ? kr.idx === Sr.idx : "element" === kr.kind && "element" === Sr.kind ? kr.element === Sr.element : kr.kind === Sr.kind);
        var kr, Sr;
        if (br && Cr === this.signature) return;
        const Rr = !br || sr !== this.holding || "" === this.signature;
        this.signature = Cr, this.holding = sr, this.lastPoint = pr;
        const Nr = this.hovered;
        if (this.hovered = Kr, "slot" === Kr.kind) return this.leaveElement(Nr, null, pr), void(Rr ? rr.hover(Kr.idx, pr) : rr.moveTo(pr));
        if (br) return void("element" === Kr.kind ? (0, Xr.t)(Kr.element, Kr.element, OL(pr)) : rr.hover(null, pr));
        rr.hover(null, pr);
        const yr = "element" === Kr.kind ? Kr.element : null;
        "element" === Nr.kind ? (0, Xr.t)(Nr.element, yr, OL(pr)) : yr && (0, Xr.t)(null, yr, OL(pr))
      }
      invalidate() {
        this.signature = ""
      }
      clear(rr) {
        const Lr = this.hovered;
        this.hovered = oL, this.signature = "", "none" !== Lr.kind && (this.leaveElement(Lr, null, this.lastPoint), rr && "slot" === Lr.kind && rr.hover(null, this.lastPoint))
      }
      leaveElement(rr, Lr, tr) {
        "element" === rr.kind && (0, Xr.t)(rr.element, Lr, OL(tr))
      }
    }
    class IL {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(rr, Lr) {
        cr(rr) && (this.lastTiltedMs = Lr)
      }
      allowsClick(rr) {
        return rr - this.lastTiltedMs > 150
      }
    }
    class XL {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(rr) {
        return 0 !== (0, Br.m)(rr, .2).y
      }
      step(rr, Lr, tr) {
        rr !== this.container && (this.container = rr, this.remainder = 0);
        const pr = lr(Lr, tr).y;
        if (0 === pr) return this.remainder = 0, !1;
        const sr = this.remainder + pr,
          Kr = Math.trunc(sr);
        if (this.remainder = sr - Kr, 0 === Kr) return !1;
        const Cr = rr.scrollTop;
        return rr.scrollTop = Cr + Kr, rr.scrollTop !== Cr
      }
      current() {
        var rr;
        return null !== (rr = this.container) && void 0 !== rr && rr.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var ML = tr(10122);
    const hL = "[data-pad-inventory-default]",
      mL = ".HotBarGameItemsContainer .InvenItem.Selected",
      GL = {
        Up: {
          x: 0,
          y: -1
        },
        Down: {
          x: 0,
          y: 1
        },
        Left: {
          x: -1,
          y: 0
        },
        Right: {
          x: 1,
          y: 0
        }
      },
      QL = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      VL = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      zL = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      UL = [...VL, ...zL],
      rt = () => {
        return rr = (0, Rr.h)("inventory"), !UL.map(Rr.h).includes(rr) && !(0, Br.L)(rr);
        var rr
      },
      Lt = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      tt = (rr, Lr) => {
        const tr = !(null === Lr || void 0 === Lr || !Lr.isHolding());
        return function(rr, Lr) {
          const tr = rr.find((rr => rr.visible && Lr(rr)));
          if (tr) return tr;
          for (var pr = arguments.length, sr = new Array(pr > 2 ? pr - 2 : 0), Kr = 2; Kr < pr; Kr++) sr[Kr - 2] = arguments[Kr];
          for (const Cr of sr) {
            const Lr = wL(rr.filter(Cr));
            if (Lr) return Lr
          }
          return wL(rr)
        }(rr, (rr => {
          const {
            element: Lr
          } = rr;
          return Lr.matches(hL) || null !== Lr.querySelector(hL) || Lr.matches(mL)
        }), (rr => "slot" === rr.kind ? tr || null !== rr.idx && !(null === Lr || void 0 === Lr || !Lr.hasItemAt(rr.idx)) : "recipe" === rr.kind || "pending" === rr.kind), (rr => "slot" === rr.kind || "button" === rr.kind))
      };
    class pt {
      constructor() {
        this.set = null, this.observer = new MutationObserver((rr => {
          rr.some((rr => !TL(rr.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = rr => {
          this.scrolled(rr.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const rr = [],
              Lr = [];
            let tr = !1;
            const pr = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              sr = new Map,
              Kr = new Ur(Lr);
            for (const Nr of document.querySelectorAll(jL)) {
              const Rr = iL(Nr);
              tr ||= null !== Nr.querySelector(".CreativeCategoryTab");
              for (const tr of Nr.querySelectorAll(`${gL}:first-child`)) {
                const Cr = tr.parentElement;
                DL(Cr, Nr, nL(Rr, Cr), pr, rr, Lr, Kr, sr)
              }
              for (const tr of Nr.querySelectorAll(cL)) {
                var Cr, br, kr, Sr;
                if (tr.closest(gL) || tr.closest("[data-pad-ignore]")) continue;
                const yr = null === (Cr = tr.parentElement) || void 0 === Cr ? void 0 : Cr.closest(cL);
                if (yr && Nr.contains(yr)) continue;
                const qr = uL(tr),
                  Br = HL(tr, qr);
                if (-1 === Br) continue;
                const ar = pL(tr.getBoundingClientRect());
                Lr.push({
                  element: tr,
                  rect: ar
                });
                const er = Kr.findForParent(tr.parentElement, Nr),
                  Zr = er && !sr.has(er.container) ? er : null;
                (Zr ? sL(ar) : KL(ar, pr)) && rr.push({
                  key: tL(tr),
                  rect: ar,
                  panel: nL(Rr, tr),
                  scrollGroup: null !== (br = null === Zr || void 0 === Zr ? void 0 : Zr.group) && void 0 !== br ? br : null,
                  visible: CL(ar, pr, null === Zr || void 0 === Zr ? void 0 : Zr.box),
                  clip: null !== (kr = null === Zr || void 0 === Zr ? void 0 : Zr.box) && void 0 !== kr ? kr : null,
                  element: tr,
                  kind: qr,
                  idx: Br,
                  scrollContainer: null !== (Sr = null === Zr || void 0 === Zr ? void 0 : Zr.container) && void 0 !== Sr ? Sr : null
                })
              }
            }
            for (const [Nr, yr] of sr) yr.holdsOthers = Lr.some((rr => rr.element !== Nr && Nr.contains(rr.element) && !rr.element.closest(gL)));
            const Rr = new Map;
            for (const Nr of rr) Rr.set(Nr.element, Nr);
            return {
              targets: rr,
              byElement: Rr,
              hasCategories: tr,
              probes: Lr,
              scrollers: sr
            }
          })(), this.observer.disconnect();
          for (const rr of document.querySelectorAll(jL)) this.observer.observe(rr, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(rr) {
        !this.set || rr instanceof Element && ((rr, Lr) => {
          const tr = rr.scrollers.get(Lr);
          if (!tr || tr.holdsOthers || Lr.scrollLeft !== tr.left) return !1;
          const pr = Lr.scrollTop - tr.top;
          if (0 === pr) return !0;
          tr.top = Lr.scrollTop;
          for (const sr of tr.probes) sr.rect.top -= pr;
          for (const sr of tr.targets) sr.rect.top -= pr, sr.visible = CL(sr.rect, tr.viewport, tr.box);
          return !0
        })(this.set, rr) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((rr => {
          return Lr = rr.rect, tr = rr.element.getBoundingClientRect(), !(Lr.left === tr.left && Lr.top === tr.top && Lr.width === tr.width && Lr.height === tr.height);
          var Lr, tr
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const st = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Br.G.map((rr => [rr, (0, ar.d)(Br.H)]))), this.stickRepeat = new Br.d((0, ar.d)(Br.gb)), this.pageUpTimer = (0, ar.d)(Br.db), this.pageDownTimer = (0, ar.d)(Br.db), this.stickGate = new jr, this.pointer = null, this.activePress = null, this.dropLatch = new WL, this.scroller = new XL, this.scrollStickClick = new IL, this.hover = new dL, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new dr, this.targets = new pt, this.hasCategories = !1, this.wasShowing = !1, this.state = PL.e, this.isActive = () => (0, Vr.h)(), this.isShowing = () => "inventory" === Nr.b.getActiveConsumerName() && (0, qr.h)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Vr.f)()), (0, Vr.h)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var rr;
            this.reopenSlotIdx = null !== (rr = this.focused ? FL(this.focused).idx : null) && void 0 !== rr ? rr : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Vr.s)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = rr => {
            (0, br.unstable_batchedUpdates)((() => {
              this.frame(rr)
            }))
          }, this.shouldBlockRealPointer = rr => rr.isTrusted && !(0, Zr.u)(rr) && this.isShowing(), this.noteRealPointer = rr => {
            rr instanceof MouseEvent && rr.isTrusted && !(0, Zr.u)(rr) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = rr.clientX, this.lastRealPointer.y = rr.clientY)
          }, this.wakePressActs = rr => {
            var Lr;
            return rr === (0, Rr.h)("inventoryClose") ? !(null !== (Lr = (0, Vr.f)()) && void 0 !== Lr && Lr.isHolding()) : !(rr !== (0, Rr.h)("inventory") || !rt()) || ((0, Br.L)(rr) ? this.isNavButton(rr) : zL.some((Lr => (0, Rr.h)(Lr) === rr)))
          }
        }
        frame(rr) {
          var Lr, tr, pr, sr, Kr;
          const Cr = (0, Vr.f)();
          if (!(0, qr.h)()) return void(this.wasShowing && (this.endInteraction(Cr), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), rr.wokeDevice && this.focusWakePointer(!(null === Cr || void 0 === Cr || !Cr.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, yr.e)().inventoryNavigation || this.pointer || this.engagePointer();
          const br = performance.now();
          this.handleNavigation(rr, br), this.handlePanels(rr), this.handlePaging(rr, br), this.handleScroll(rr), this.handleButtons(rr, br, Cr), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const kr = this.ensureFocus(),
            Sr = this.focusContext(Cr);
          this.ring.show(kr);
          const Nr = "slot" === Sr.kind ? Sr.idx : null,
            Br = null !== (Lr = null === (tr = Sr.actionElement) || void 0 === tr ? void 0 : tr.querySelector(".DoCraftItem")) && void 0 !== Lr ? Lr : Sr.actionElement;
          this.pointer ? (this.hover.sync(Cr, Nr, Br, ((rr, Lr) => {
            const tr = Lr ? AL() : 0;
            return {
              clientX: rr.x - tr,
              clientY: rr.y - tr
            }
          })(this.pointer, Sr.holding), Sr.holding), hr.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: rr.isHeld((0, Rr.h)("inventoryPrimary"))
          })) : kr && this.focused && this.hover.sync(Cr, Nr, Br, ((rr, Lr) => {
            if (!Lr) return {
              clientX: rr.left + rr.width - 10,
              clientY: rr.top + rr.height / 2 - 10
            };
            const tr = AL();
            return {
              clientX: rr.left + rr.width / 2 - tr,
              clientY: rr.top + rr.height / 2 - tr
            }
          })(kr, Sr.holding), Sr.holding), this.publishState({
            showing: !0,
            kind: Sr.kind,
            holding: Sr.holding,
            slotHasItem: Sr.slotHasItem,
            pressHints: null !== (pr = null === (sr = Sr.press) || void 0 === sr ? void 0 : sr.hints) && void 0 !== pr ? pr : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && JL(this.focusTarget),
            openButtonCloses: rt(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Sr.kind && !(null === (Kr = Sr.actionElement) || void 0 === Kr || !Kr.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(rr) {
          var Lr;
          const tr = (0, qr.b)();
          if (!tr) return;
          this.targets.revalidate();
          const pr = this.getTargets().targets;
          this.setFocus(null !== (Lr = vL(tr, pr)) && void 0 !== Lr ? Lr : rr ? aL(tr, pr, (rr => {
            let {
              rect: Lr
            } = rr;
            const pr = Math.max(Lr.left - tr.x, 0, tr.x - (Lr.left + Lr.width)),
              sr = Math.max(Lr.top - tr.y, 0, tr.y - (Lr.top + Lr.height));
            return Math.hypot(pr, sr) <= Math.min(Lr.width, Lr.height) / 2
          })) : null, !1), "cursor" === (0, yr.e)().inventoryNavigation && (this.pointer = {
            x: tr.x,
            y: tr.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const rr = this.lastRealPointer;
          if (!rr || "keyboardMouse" !== kr.d.get("activeInputDevice")) return;
          const Lr = document.elementFromPoint(rr.x, rr.y);
          Lr && (0, Xr.t)(null, Lr, rr)
        }
        endInteraction(rr) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Lr of this.dpadTimers.values()) Lr.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(rr), this.ring.hide(), this.releasePointer(), this.publishState(PL.e)
        }
        getTargets() {
          const rr = this.targets.get();
          return this.hasCategories = rr.hasCategories, rr
        }
        currentTarget() {
          var rr;
          return this.focused && null !== (rr = this.getTargets().byElement.get(this.focused)) && void 0 !== rr ? rr : null
        }
        readFocusRect() {
          const rr = this.focused;
          if (null === rr || void 0 === rr || !rr.isConnected || !rr.closest(jL)) return null;
          const Lr = rr.getBoundingClientRect();
          return Lr.width > 0 && Lr.height > 0 ? {
            left: Lr.left,
            top: Lr.top,
            width: Lr.width,
            height: Lr.height
          } : null
        }
        ensureFocus() {
          const rr = this.readFocusRect();
          if (rr || this.pointer) return rr;
          const {
            targets: Lr,
            byElement: tr
          } = this.getTargets();
          let pr = null,
            sr = !1;
          if (this.lastRect) pr = aL(bL(this.lastRect), Lr);
          else {
            var Kr, Cr;
            const rr = ((rr, Lr) => {
                const tr = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return tr ? tt(rr.filter((rr => tr.contains(rr.element))), Lr) : null
              })(Lr, (0, Vr.f)()),
              br = Lr.find((rr => null !== rr.idx && rr.idx === this.reopenSlotIdx)),
              kr = document.querySelector(mL);
            sr = null !== rr || void 0 !== br, pr = null !== (Kr = null !== (Cr = null !== rr && void 0 !== rr ? rr : br) && void 0 !== Cr ? Cr : kr && tr.get(kr)) && void 0 !== Kr ? Kr : wL(Lr)
          }
          return this.setFocus(pr, sr), this.lastRect
        }
        setFocus(rr) {
          let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          rr && (this.focused = rr.element, this.focusTarget = rr, this.panelMemory.set(rr.panel, rr.element), Lr && rr.scrollContainer && ((rr, Lr) => {
            const tr = rr.getBoundingClientRect(),
              pr = Dr(Lr),
              sr = Lr.scrollTop;
            return tr.top < pr.top ? Lr.scrollTop -= pr.top - tr.top : tr.bottom > pr.bottom && (Lr.scrollTop += tr.bottom - pr.bottom), Lr.scrollTop !== sr
          })(rr.element, rr.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, yr.e)().inventoryNavigation) {
              if (this.lastRect) {
                const rr = bL(this.lastRect);
                this.pointer = {
                  x: rr.x,
                  y: rr.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const rr = this.lastRect ? bL(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: rr.x,
            y: rr.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, hr.hide()
        }
        hoverAtPointer() {
          var rr;
          const Lr = vL(this.pointer, this.getTargets().targets);
          this.focusTarget = Lr, (null === Lr || void 0 === Lr ? void 0 : Lr.element) !== this.focused && (this.focused = null !== (rr = null === Lr || void 0 === Lr ? void 0 : Lr.element) && void 0 !== rr ? rr : null, Lr && (this.panelMemory.set(Lr.panel, Lr.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(rr, Lr) {
          const tr = this.focusTarget,
            pr = tr && (0, yr.e)().cursorMagnetism ? bL(eL(tr)) : null;
          this.pointer = gr(this.pointer, {
            stick: rr.leftStick,
            moveDeadzone: (0, yr.e)().moveDeadzone,
            dpad: Lr,
            dtMs: rr.dtMs,
            cursorSpeedPercent: (0, yr.e)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: pr
            }
          })
        }
        move(rr) {
          this.targets.revalidate();
          const Lr = this.currentTarget();
          Lr && this.setFocus(BL(Lr, this.getTargets().targets, rr))
        }
        step(rr) {
          const Lr = this.pointer;
          if (Lr && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((rr, Lr, tr) => {
            var pr;
            const sr = {
              key: "",
              rect: {
                left: rr.x,
                top: rr.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (pr = BL(sr, Lr, tr)) && void 0 !== pr ? pr : aL(rr, Lr)
          })(Lr, this.getTargets().targets, rr));
          this.move(rr)
        }
        isNavButton(rr) {
          return !VL.some((Lr => (0, Rr.h)(Lr) === rr)) && !(rr === (0, Rr.h)("inventory") && rt())
        }
        handleNavigation(rr, Lr) {
          const tr = (0, yr.e)().inventoryNavigation,
            pr = {
              x: 0,
              y: 0
            };
          let sr = null;
          for (const kr of Br.G) {
            const Kr = this.isNavButton(kr) && rr.isHeld(kr);
            Kr && (pr.x += GL[kr].x, pr.y += GL[kr].y), this.dpadTimers.get(kr).update(Kr, Lr) && "cursor" !== tr && (sr ??= kr)
          }
          const Kr = this.stickGate.update(rr.leftStick, (0, yr.e)().moveDeadzone);
          if (sr && (this.step(sr), this.stickGate.lock()), "slot" !== tr) {
            const Lr = ((rr, Lr, tr, pr) => "hybrid" !== rr ? "cursor" === rr : !pr && (Lr || tr))(tr, null !== this.pointer, Kr, null !== sr);
            return Lr && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(rr, "cursor" === tr ? pr : {
              x: 0,
              y: 0
            }))
          }
          const Cr = (0, Br.m)(rr.leftStick, (0, yr.e)().moveDeadzone),
            br = this.stickRepeat.update(Kr ? (0, Br.jb)(Cr) : null, Lr);
          br && this.move(br)
        }
        applyCategoryPlace() {
          const rr = this.placeAfterCategory;
          if (!rr) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Lr = aL(bL(rr.rect), this.getTargets().targets, (Lr => Lr.scrollGroup === rr.scrollGroup));
          this.setFocus(Lr, !1)
        }
        applyFocusRequest() {
          const rr = (0, Vr.s)();
          rr && (this.targets.invalidate(), this.setFocus((0, Vr.c)(this.getTargets().targets, rr)))
        }
        handlePanels(rr) {
          var Lr, tr, pr;
          const sr = rr.wasPressed((0, Rr.h)("inventoryPanelPrevious")),
            Kr = rr.wasPressed((0, Rr.h)("inventoryPanelNext"));
          if (!sr && !Kr) return;
          const {
            targets: Cr
          } = this.getTargets(), br = (kr = ((rr, Lr) => {
            const tr = [];
            for (const sr of rr) sr.visible && !tr.includes(sr.panel) && tr.push(sr.panel);
            const pr = rr => {
              const pr = Lr.indexOf(rr);
              return -1 === pr ? Lr.length + tr.indexOf(rr) : pr
            };
            return tr.sort(((rr, Lr) => pr(rr) - pr(Lr)))
          })(Cr, fL), Sr = null !== (Lr = null === (tr = this.focusTarget) || void 0 === tr ? void 0 : tr.panel) && void 0 !== Lr ? Lr : null, Nr = Kr ? 1 : -1, 0 === kr.length ? null : kr[kL(null === Sr ? -1 : kr.indexOf(Sr), kr.length, Nr)]);
          var kr, Sr, Nr;
          if (null === br) return;
          const yr = this.panelMemory.get(br),
            qr = Cr.filter((rr => rr.panel === br)),
            Br = null !== (pr = qr.find((rr => rr.element === yr && rr.visible))) && void 0 !== pr ? pr : tt(qr, (0, Vr.f)());
          this.setFocus(Br)
        }
        handlePaging(rr, Lr) {
          const tr = (0, Rr.h)("menuPageUp"),
            pr = (0, Rr.h)("menuPageDown"),
            sr = this.pageUpTimer.update(rr.isHeld(tr), Lr),
            Kr = this.pageDownTimer.update(rr.isHeld(pr), Lr);
          if (!sr && !Kr) return;
          const Cr = Kr ? 1 : -1;
          if (!rr.wasPressed(Kr ? pr : tr) && this.hasCategories) return;
          if ((rr => {
              const Lr = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Lr.length) return !1;
              const tr = Lr.findIndex((rr => rr.classList.contains("Selected"))),
                pr = Lr[kL(tr, Lr.length, rr)];
              return (0, Xr.q)(pr, (0, Xr.A)(pr)), !0
            })(Cr)) {
            var br, kr;
            this.targets.invalidate();
            const rr = null !== (br = null === (kr = this.focusTarget) || void 0 === kr ? void 0 : kr.scrollGroup) && void 0 !== br ? br : null,
              Lr = this.readFocusRect();
            return void(this.placeAfterCategory = null !== rr && Lr && !this.pointer ? {
              rect: Lr,
              scrollGroup: rr
            } : null)
          }
          const {
            targets: Sr
          } = this.getTargets(), Nr = this.currentTarget(), yr = Nr && JL(Nr) ? Nr : Sr.find((rr => JL(rr) && rr.visible));
          if (!yr) return;
          const qr = ((rr, Lr, tr, pr) => {
            if (null === rr.scrollGroup) return null;
            const sr = bL(rr.rect),
              Kr = sr.x,
              Cr = sr.y + ("Down" === tr ? pr : -pr);
            let br = null,
              kr = 1 / 0;
            for (const Sr of Lr) {
              if (Sr.scrollGroup !== rr.scrollGroup || Sr.key === rr.key) continue;
              const Lr = bL(Sr.rect);
              if ("Down" === tr ? Lr.y <= sr.y : Lr.y >= sr.y) continue;
              const pr = Math.hypot(Lr.x - Kr, Lr.y - Cr);
              pr < kr && (br = Sr, kr = pr)
            }
            return br
          })(yr, Sr, Cr > 0 ? "Down" : "Up", yr.scrollContainer.clientHeight);
          this.setFocus(null !== qr && void 0 !== qr ? qr : yr)
        }
        handleScroll(rr) {
          var Lr, tr, pr, sr, Kr, Cr;
          if (!this.scroller.isScrolling(rr.rightStick)) return void this.scroller.reset();
          const {
            targets: br
          } = this.getTargets(), kr = this.pointer, Sr = !kr && this.focusTarget && JL(this.focusTarget) ? this.focusTarget.scrollContainer : null, Rr = kr && (null === (Lr = br.find((rr => rr.clip && ZL(rr.clip, kr)))) || void 0 === Lr ? void 0 : Lr.scrollContainer), Nr = null !== (tr = null !== (pr = null !== (sr = this.scroller.current()) && void 0 !== sr ? sr : Rr) && void 0 !== pr ? pr : Sr) && void 0 !== tr ? tr : null === (Kr = br.find(JL)) || void 0 === Kr ? void 0 : Kr.scrollContainer;
          if (!Nr || !this.scroller.step(Nr, rr.rightStick, rr.dtMs)) return;
          this.targets.scrolled(Nr);
          const yr = kr || (null === (Cr = this.focusTarget) || void 0 === Cr ? void 0 : Cr.scrollContainer) !== Nr ? null : this.readFocusRect();
          if (!yr) return;
          const qr = Dr(Nr),
            Br = bL(yr);
          if (Br.y < qr.top || Br.y > qr.bottom) {
            const rr = this.focusTarget.scrollGroup,
              Lr = aL(Br, this.getTargets().targets, (Lr => Lr.scrollGroup === rr));
            this.setFocus(Lr, !1)
          }
        }
        focusContext(rr) {
          const {
            kind: Lr,
            idx: tr
          } = this.focused ? FL(this.focused) : {
            kind: null,
            idx: null
          }, pr = this.focused ? EL(this.focused) : null, sr = pr ? (0, ML.e)(pr) : null;
          return {
            kind: Lr,
            idx: tr,
            actionElement: pr,
            press: sr,
            hasPress: null !== sr,
            hasBack: !(null === sr || void 0 === sr || !sr.back),
            holding: rr.isHolding(),
            slotHasItem: null !== tr && rr.hasItemAt(tr)
          }
        }
        handleButtons(rr, Lr, tr) {
          var pr, sr;
          if (!this.activePress || rr.isHeld(this.activePress.button) && (pr = this.activePress.target, sr = this.focused, null !== pr.recipe ? YL(sr).recipe === pr.recipe : sr === pr.element) || this.releasePress(), this.scrollStickClick.update(rr.rightStick, Lr), !this.handleHotbarPick(rr, tr)) {
            for (const [pr, sr] of QL) {
              const Kr = (0, Rr.h)(sr);
              if (!rr.wasPressed(Kr) || "openButton" === pr && !rt()) continue;
              if ("RS" === Kr && !this.scrollStickClick.allowsClick(Lr)) continue;
              const Cr = this.focusContext(tr),
                br = Gr(pr, Cr);
              br && this.runIntent(br, Cr, Kr, tr)
            }
            this.handleDrop(rr, Lr, tr)
          }
        }
        handleHotbarPick(rr, Lr) {
          const tr = this.hotbarPick;
          if (!tr) return !1;
          const pr = rr.wasPressed((0, Rr.h)("inventoryPrimary")) || rr.wasPressed((0, Rr.h)("inventoryHotbarSwap"));
          if (!pr && !rr.wasPressed((0, Rr.h)("inventoryClose")) && !Lr.isHolding()) return !(rr.wasPressed((0, Rr.h)("inventory")) && rt());
          const sr = this.focusTarget;
          pr && "hotbar" === (null === sr || void 0 === sr ? void 0 : sr.panel) && null !== sr.idx && sr.idx !== tr.idx && (Lr.swapWithHotbar(sr.idx, tr.idx), this.afterAction()), this.hotbarPick = null;
          const Kr = tr.element.isConnected ? this.getTargets().byElement.get(tr.element) : void 0;
          return Kr && this.setFocus(Kr), !0
        }
        startHotbarPick(rr) {
          var Lr;
          const {
            targets: tr,
            byElement: pr
          } = this.getTargets(), sr = document.querySelector(mL), Kr = null !== (Lr = sr && pr.get(sr)) && void 0 !== Lr ? Lr : tr.find((rr => "hotbar" === rr.panel));
          Kr && this.focused && (this.hotbarPick = {
            idx: rr,
            element: this.focused
          }, this.setFocus(Kr))
        }
        focusKey() {
          return this.focused ? tL(this.focused) : null
        }
        handleDrop(rr, Lr, tr) {
          const pr = (0, Rr.h)("inventoryDrop");
          if (rr.wasPressed(pr)) {
            const rr = (sr = this.focusContext(tr)).holding ? {
              kind: "QS"
            } : "slot" === sr.kind && sr.slotHasItem && null !== sr.idx ? {
              kind: "slot",
              idx: sr.idx
            } : null;
            return void(rr && (this.dropFrom(rr, !1, tr), this.dropLatch.press(rr, this.focusKey(), Lr, er.d[(0, yr.e)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var sr;
          const Kr = this.dropLatch.update(rr.isHeld(pr), this.focusKey(), Lr);
          Kr && ((rr, Lr, tr) => "QS" === rr.kind ? Lr : !Lr && tr(rr.idx))(Kr, tr.isHolding(), tr.hasItemAt) && (this.dropFrom(Kr, !0, tr), this.afterAction())
        }
        dropFrom(rr, Lr, tr) {
          "QS" === rr.kind ? tr.dropHeld(Lr, this.slotPoint()) : tr.dropSlot(rr.idx, Lr)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (rr => {
            const Lr = bL(rr);
            return {
              clientX: Lr.x,
              clientY: Lr.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(rr, Lr, tr, pr) {
          const sr = Lr.idx,
            Kr = Lr.actionElement;
          switch (Kr && Lt.has(rr) && (0, Zr.z)(Kr), rr) {
            case "slotPrimary":
              pr.primary(sr, this.slotPoint());
              break;
            case "slotSecondary":
              pr.secondary(sr, this.slotPoint());
              break;
            case "slotQuickMove":
              pr.quickMove(sr, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(sr);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Lr.press, "pressPrimary" === rr ? "primary" : "secondary", tr);
              break;
            case "click":
              (0, Xr.q)(Kr, (0, Xr.A)(Kr));
              break;
            case "openKeyboard":
              (0, Xr.N)(Kr) && (0, Xr.J)(Kr);
              break;
            case "pressBack":
              Lr.press.back();
              break;
            case "cancel":
              pr.cancel();
              break;
            case "close":
              return this.releasePress(), void pr.close()
          }
          this.afterAction()
        }
        startPress(rr, Lr, tr) {
          this.releasePress(), rr.press(Lr) && (this.activePress = {
            handlers: rr,
            button: tr,
            target: YL(this.focused)
          })
        }
        releasePress() {
          var rr, Lr, tr;
          null === (rr = this.activePress) || void 0 === rr || null === (Lr = (tr = rr.handlers).release) || void 0 === Lr || Lr.call(tr), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(rr) {
          ((rr, Lr) => {
            var tr, pr, sr, Kr, Cr, br;
            return rr.showing === Lr.showing && rr.kind === Lr.kind && rr.holding === Lr.holding && rr.slotHasItem === Lr.slotHasItem && (null === (tr = rr.pressHints) || void 0 === tr ? void 0 : tr.primary) === (null === (pr = Lr.pressHints) || void 0 === pr ? void 0 : pr.primary) && (null === (sr = rr.pressHints) || void 0 === sr ? void 0 : sr.secondary) === (null === (Kr = Lr.pressHints) || void 0 === Kr ? void 0 : Kr.secondary) && (null === (Cr = rr.pressHints) || void 0 === Cr ? void 0 : Cr.back) === (null === (br = Lr.pressHints) || void 0 === br ? void 0 : br.back) && rr.hasCategories === Lr.hasCategories && rr.hasList === Lr.hasList && rr.openButtonCloses === Lr.openButtonCloses && rr.steppingSlots === Lr.steppingSlots && rr.hotbarPicking === Lr.hotbarPicking && rr.quickMoveToHotbar === Lr.quickMoveToHotbar && rr.dropStackHold === Lr.dropStackHold
          })(rr, this.state) || (this.state = rr, Sr.l.qN(PL.f, rr))
        }
      },
      Kt = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Ct = tr(10129),
      bt = tr(375),
      kt = tr(1864),
      St = tr(9612);
    const Rt = "[data-pad-secondary]",
      Nt = rr => rr instanceof HTMLElement && (0, zr.p)(rr) && !(0, zr.s)(rr),
      yt = rr => {
        const Lr = rr.querySelector(Rt);
        if (Lr && Nt(Lr)) return Lr;
        for (const sr of null !== (tr = null === (pr = rr.parentElement) || void 0 === pr ? void 0 : pr.children) && void 0 !== tr ? tr : []) {
          var tr, pr;
          if (sr !== rr && sr.matches(Rt) && Nt(sr)) return sr
        }
        return null
      },
      qt = (rr, Lr, tr, pr) => Math.max(0, Math.max(rr, tr) - Math.min(Lr, pr)),
      Bt = (rr, Lr, tr, pr) => Math.max(0, Math.min(Lr, pr) - Math.max(rr, tr)),
      et = (rr, Lr, tr) => {
        const pr = (rr.left + rr.right) / 2,
          sr = (rr.top + rr.bottom) / 2,
          Kr = (Lr.left + Lr.right) / 2,
          Cr = (Lr.top + Lr.bottom) / 2;
        if ("Left" === tr || "Right" === tr) {
          const br = "Right" === tr ? 1 : -1;
          return {
            forwardGap: "Right" === tr ? Lr.left - rr.right : rr.left - Lr.right,
            centreForward: (Kr - pr) * br,
            sidewaysGap: qt(rr.top, rr.bottom, Lr.top, Lr.bottom),
            sidewaysOverlap: Bt(rr.top, rr.bottom, Lr.top, Lr.bottom),
            centreSideways: Math.abs(Cr - sr),
            startSideways: Math.abs(Lr.top - rr.top),
            fromSidewaysSize: rr.bottom - rr.top,
            toSidewaysSize: Lr.bottom - Lr.top,
            toLength: Lr.right - Lr.left
          }
        }
        const br = "Down" === tr ? 1 : -1;
        return {
          forwardGap: "Down" === tr ? Lr.top - rr.bottom : rr.top - Lr.bottom,
          centreForward: (Cr - sr) * br,
          sidewaysGap: qt(rr.left, rr.right, Lr.left, Lr.right),
          sidewaysOverlap: Bt(rr.left, rr.right, Lr.left, Lr.right),
          centreSideways: Math.abs(Kr - pr),
          startSideways: Math.abs(Lr.left - rr.left),
          fromSidewaysSize: rr.right - rr.left,
          toSidewaysSize: Lr.right - Lr.left,
          toLength: Lr.bottom - Lr.top
        }
      },
      Zt = rr => rr.centreForward > .5 && rr.forwardGap >= -rr.toLength / 2,
      vt = rr => {
        const Lr = rr.sidewaysOverlap > 0 ? 0 : 2 * rr.fromSidewaysSize,
          tr = rr.fromSidewaysSize > 1.5 * rr.toSidewaysSize ? rr.startSideways : rr.centreSideways;
        return Math.max(0, rr.forwardGap) + 3 * rr.sidewaysGap + Lr + .1 * tr
      },
      wt = (rr, Lr) => Bt(rr.top, rr.bottom, Lr.top, Lr.bottom) > 0 || Lr.bottom - Lr.top > Lr.right - Lr.left,
      xt = (rr, Lr, tr, pr, sr, Kr) => {
        const Cr = sr ? gt(rr, Lr, tr, sr) : new Set,
          br = lt(rr, Lr, tr, Cr);
        return br < 0 && Cr.size > 0 && Kr ? jt(rr, Lr, tr, Kr) : pr && br >= 0 ? ct(rr, Lr, tr, pr, br, Cr) : br
      },
      jt = (rr, Lr, tr, pr) => {
        const sr = new Set,
          Kr = lt(rr, Lr, "Up", sr) >= 0,
          Cr = lt(rr, Lr, "Down", sr) >= 0,
          br = new Set;
        return Lr.forEach(((Lr, tr) => {
          const sr = Lr.top + Lr.bottom < rr.top + rr.bottom;
          pr[tr] && !(sr ? Kr : Cr) || br.add(tr)
        })), lt(rr, Lr, tr, br)
      },
      gt = (rr, Lr, tr, pr) => {
        const sr = new Set;
        return "Left" !== tr && "Right" !== tr || Lr.forEach(((Lr, tr) => {
          pr[tr] && Bt(rr.top, rr.bottom, Lr.top, Lr.bottom) <= 0 && sr.add(tr)
        })), sr
      },
      ct = (rr, Lr, tr, pr, sr, Kr) => {
        const Cr = et(rr, Lr[sr], tr).forwardGap;
        let br = sr,
          kr = pr[sr],
          Sr = 1 / 0;
        return Lr.forEach(((Lr, Rr) => {
          const Nr = pr[Rr];
          if (Kr.has(Rr) || Nr < kr || Nr === kr && br === sr) return;
          const yr = et(rr, Lr, tr);
          if (!Zt(yr) || yr.forwardGap < 0 || yr.forwardGap >= Cr) return;
          const qr = vt(yr);
          (Nr > kr || qr < Sr) && (br = Rr, kr = Nr, Sr = qr)
        })), br
      },
      lt = (rr, Lr, tr, pr) => {
        let sr = -1,
          Kr = 1 / 0;
        if (Lr.forEach(((Lr, Cr) => {
            const br = ((rr, Lr, tr) => {
              const pr = et(rr, Lr, tr);
              if (!Zt(pr)) return null;
              const sr = Math.max(0, pr.forwardGap);
              return pr.sidewaysOverlap <= 0 && pr.sidewaysGap > 2 * (sr + 1) ? null : vt(pr)
            })(rr, Lr, tr);
            null !== br && br < Kr && !pr.has(Cr) && (Kr = br, sr = Cr)
          })), sr < 0) return -1;
        const Cr = Lr[sr],
          br = et(rr, Cr, tr).forwardGap;
        let kr = br,
          Sr = sr;
        return Lr.forEach(((Lr, Kr) => {
          if (Kr === sr || pr.has(Kr) || !((rr, Lr, tr) => {
              const pr = "Left" === tr || "Right" === tr,
                sr = pr ? Bt(rr.top, rr.bottom, Lr.top, Lr.bottom) : Bt(rr.left, rr.right, Lr.left, Lr.right),
                Kr = pr ? Math.min(rr.bottom - rr.top, Lr.bottom - Lr.top) : Math.min(rr.right - rr.left, Lr.right - Lr.left);
              return sr > 0 && sr >= Kr / 2
            })(Lr, Cr, tr)) return;
          const Rr = et(rr, Lr, tr);
          Zt(Rr) && Rr.forwardGap + Rr.toLength <= br + 1 && Rr.forwardGap < kr && (kr = Rr.forwardGap, Sr = Kr)
        })), Sr
      },
      ft = (rr, Lr) => {
        let tr = -1,
          pr = 1 / 0;
        return Lr.forEach(((Lr, sr) => {
          const Kr = Math.max(Lr.left - rr.x, 0, rr.x - Lr.right),
            Cr = Math.max(Lr.top - rr.y, 0, rr.y - Lr.bottom),
            br = Math.hypot(Kr, Cr);
          br < pr && (pr = br, tr = sr)
        })), tr
      },
      ut = (rr, Lr) => {
        const tr = Math.min(rr.bottom - rr.top, Lr.bottom - Lr.top) / 2;
        return Math.abs(rr.top - Lr.top) > tr ? rr.top - Lr.top : rr.left - Lr.left
      },
      Ht = rr => {
        let Lr = -1;
        for (let tr = 0; tr < rr.length; tr++)(Lr < 0 || ut(rr[tr], rr[Lr]) < 0) && (Lr = tr);
        return Lr
      };
    var Et = tr(1923),
      Yt = tr(10131),
      Ft = tr(10137);
    const it = rr => {
        if ("death" !== rr || "inGame" !== kr.d.get("gameState") || "off" === (0, yr.e)().quickChat || null === (0, Et.e)()) return !1;
        const Lr = (0, Rr.h)("chat");
        return Lr !== (0, Rr.h)("menuConfirm") && Lr !== (0, Rr.h)("menuBack")
      },
      nt = new Yt.e;
    var Dt = tr(5298),
      Tt = tr(10141),
      Jt = tr(10150);
    const Wt = rr => {
        let Lr = null;
        for (const tr of rr.querySelectorAll("[data-pad-tabs]"))(0, zr.p)(tr) && (!Lr || Number(tr.dataset.padTabs) < Number(Lr.dataset.padTabs)) && (Lr = tr);
        return Lr
      },
      Pt = (rr, Lr, tr, pr) => {
        rr.focusWhenFound((() => {
          const sr = rr.pickInitial(Lr);
          if (sr && !tr.has(sr) && (null === pr || void 0 === pr || !pr.contains(sr))) return sr;
          const Kr = ((rr, Lr) => {
              const tr = Lr => rr.getEnabledCandidates(Lr).filter((rr => !rr.closest("[data-pad-tabs]")));
              for (const pr of (0, zr.g)(Lr)) {
                const rr = tr(pr);
                if (rr.length > 0) return rr
              }
              return tr(Lr)
            })(rr, Lr).filter((rr => !tr.has(rr))),
            Cr = Ht(Kr.map((rr => rr.getBoundingClientRect())));
          return Cr >= 0 ? Kr[Cr] : null
        }), 3e3)
      },
      ot = (rr, Lr, tr, pr) => {
        var sr;
        const Kr = ((rr, Lr) => {
          if (0 === rr.length) return null;
          const tr = rr.findIndex((rr => "true" === rr.dataset.padSelected));
          return tr < 0 ? Lr > 0 ? rr[0] : rr[rr.length - 1] : rr[(tr + Lr + rr.length) % rr.length]
        })([...tr.querySelectorAll("[data-pad-tab]")].filter((rr => (0, zr.p)(rr) && !(0, zr.s)(rr))), pr);
        if (!Kr) return;
        const Cr = null !== (sr = null === rr || void 0 === rr ? void 0 : rr.getFocused()) && void 0 !== sr ? sr : null,
          br = !(null === Cr || void 0 === Cr || !Cr.isConnected) && tr.contains(Cr),
          kr = rr && !br ? new Set(rr.getEnabledCandidates(Lr)) : null;
        (0, Xr.d)(Kr), rr && (kr ? Pt(rr, Lr, kr, tr) : rr.setFocus(Kr, {
          byUser: !0
        }))
      },
      Ot = rr => {
        var Lr;
        const tr = Dr(null !== (Lr = Hr(rr, "x")) && void 0 !== Lr ? Lr : rr),
          pr = (0, zr.e)(rr).filter((rr => !(0, zr.s)(rr))),
          sr = pr.filter((rr => Tr(rr.getBoundingClientRect(), tr)));
        return (sr.length > 0 ? sr : pr).sort(((rr, Lr) => ut(rr.getBoundingClientRect(), Lr.getBoundingClientRect())))
      },
      At = (rr, Lr, tr) => {
        const pr = [...Lr.querySelectorAll("[data-pad-row]")].filter(zr.p),
          sr = rr.getFocused(),
          Kr = sr ? pr.findIndex((rr => rr.contains(sr))) : -1;
        let Cr = 0,
          br = tr > 0 ? 0 : pr.length - 1;
        if (Kr >= 0 && sr) Cr = Math.max(0, Ot(pr[Kr]).indexOf(sr)), br = Kr + tr;
        else if (sr) {
          const rr = sr.getBoundingClientRect(),
            Lr = pr.map((Lr => {
              const pr = Lr.getBoundingClientRect();
              return tr > 0 ? pr.top >= rr.top : pr.bottom <= rr.bottom
            }));
          br = tr > 0 ? Lr.indexOf(!0) : Lr.lastIndexOf(!0)
        }
        for (let kr = br; kr >= 0 && kr < pr.length; kr += tr) {
          const Lr = Ot(pr[kr]);
          if (Lr.length > 0) return void rr.setFocus(Lr[Math.min(Cr, Lr.length - 1)], {
            byUser: !0
          })
        }
      },
      dt = (rr, Lr, tr) => {
        var pr, sr;
        const Kr = null !== (pr = null === rr || void 0 === rr ? void 0 : rr.getFocused()) && void 0 !== pr ? pr : null,
          Cr = null !== Kr && void 0 !== Kr && Kr.closest("[data-pad-row]") ? "x" : "y",
          br = null !== (sr = Kr ? Hr(Kr, Cr, Lr) : null) && void 0 !== sr ? sr : Yr(Lr, Cr);
        if (!br) return;
        const kr = Kr ? (0, Xr.A)(Kr) : null;
        if (nr(br, Cr, tr * ("y" === Cr ? br.clientHeight : br.clientWidth) * .85), !rr || !kr) return;
        const Sr = Dr(br),
          Rr = rr.getEnabledCandidates(Lr).filter((rr => br.contains(rr) && Tr(rr.getBoundingClientRect(), Sr))),
          Nr = ft(kr, Rr.map((rr => rr.getBoundingClientRect())));
        Nr >= 0 && rr.setFocus(Rr[Nr], {
          scroll: !1,
          byUser: !0
        })
      };
    let It = null;
    const Xt = (rr, Lr) => {
        var tr, pr;
        const sr = Lr.querySelector("[data-pad-friends-column]"),
          Kr = rr.getFocused();
        if (!sr || !Kr || !sr.contains(Kr)) return !1;
        const Cr = rr.getEnabledCandidates(Lr).filter((rr => !sr.contains(rr))),
          br = ft((0, Xr.A)(Kr), Cr.map((rr => rr.getBoundingClientRect()))),
          kr = null === (tr = It) || void 0 === tr ? void 0 : tr.deref();
        return rr.setFocus(null !== kr && void 0 !== kr && kr.isConnected ? kr : null !== (pr = Cr[br]) && void 0 !== pr ? pr : null, {
          byUser: !0
        }), !0
      },
      Mt = rr => {
        const Lr = (0, Rr.h)(rr);
        return (0, Br.L)(Lr) || St.s.some((rr => (0, Rr.h)(rr) === Lr)) ? null : Lr
      },
      ht = (rr, Lr) => {
        const tr = Mt(Lr);
        return null !== tr && rr.wasPressed(tr)
      },
      mt = function(rr, Lr, tr) {
        let pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sr = (rr => {
            var Lr, tr;
            return null !== (Lr = null === (tr = Wt(rr)) || void 0 === tr ? void 0 : tr.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Lr ? Lr : null
          })(Lr),
          Kr = rr && sr ? new Set(rr.getEnabledCandidates(Lr)) : null;
        (0, Ct.d)(), tr === bt.o.SETTINGS && (0, kt.k)(kr.d.get("openEverythingMenuName")) ? kr.d.set({
          openEverythingMenuName: tr
        }) : (0, kt.P)((0, Jt.c)("padMenuShortcut"), tr, pr), rr && Kr && sr && Pt(rr, Lr, Kr, sr.closest("[data-pad-tabs]"))
      },
      Gt = rr => null !== rr.closest(".Dropdown-root") || null !== rr.querySelector(".Dropdown-root.is-open"),
      Qt = rr => null !== (0, Tt.b)() && "popup" !== rr.layer.kind && !Wt(rr.root) && !Gt(rr.root),
      Vt = (0, ar.d)(Br.db),
      zt = (0, ar.d)(Br.db),
      Ut = (rr, Lr, tr) => {
        if (((rr, Lr) => {
            const tr = (0, Rr.h)("chat");
            return it(Lr) && rr.isHeld(tr) ? "hold" === nt.update(rr.wasPressed(tr), rr.isHeld(tr), performance.now(), er.d[(0, yr.e)().tapHoldTime].wheelMs) && (Nr.b.consumeButton(tr), Sr.l.qN(Ft.n), !0) : (nt.release(), !1)
          })(Lr, tr.layer.kind)) return !0;
        const pr = tr.root;
        for (const [Cr, br] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Lr.wasPressed((0, Rr.h)(Cr))) {
            const Lr = Gt(pr) ? null : Wt(pr);
            if (Lr) ot(rr, pr, Lr, br);
            else if (Qt(tr)) {
              var sr;
              const Lr = rr ? new Set(rr.getEnabledCandidates(pr)) : null;
              null !== (sr = (0, Tt.b)()) && void 0 !== sr && sr(br) && rr && Lr && Pt(rr, pr, Lr, null)
            } else rr && At(rr, pr, br);
            return !0
          } for (const [Cr, br, kr] of [
            ["menuPageUp", -1, Vt],
            ["menuPageDown", 1, zt]
          ]) {
          const tr = (0, Rr.h)(Cr);
          if (Lr.wasPressed(tr) && kr.reset(), kr.update(Lr.isHeld(tr), performance.now())) return dt(rr, pr, br), !0
        }
        const Kr = "popup" === tr.layer.kind;
        return ht(Lr, "pause") ? (Kr || (0, kt.v)() && "menu" !== tr.layer.kind || mt(rr, pr, (0, kt.v)() ? bt.o.SETTINGS : (0, Dt.c)()), !0) : !!ht(Lr, "leaderboard") && ("home" === tr.layer.kind ? (rr => {
          const Lr = [...rr.querySelectorAll("[data-pad-notifications]")].find(zr.p);
          Lr && (0, Xr.d)(Lr)
        })(pr) : Kr || mt(rr, pr, bt.o.LOBBY_LEADERBOARD, "inGame" === kr.d.get("gameState")), !0)
      },
      rp = (rr, Lr, tr) => {
        if (Ut(rr, Lr, tr)) return !0;
        const pr = "home" === tr.layer.kind;
        if (Lr.wasPressed((0, Rr.h)("menuSecondary"))) {
          const Lr = rr.getFocused(),
            sr = Lr ? yt(Lr) : null;
          if (sr) return (0, Xr.d)(sr), !0;
          if (pr) {
            const Lr = tr.root.querySelector("[data-pad-search] input");
            return Lr && (0, zr.q)(Lr, tr.root) ? (rr.setFocus(Lr, {
              byUser: !0
            }), (0, Xr.d)(Lr)) : kr.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!pr || !ht(Lr, "inventory")) && (((rr, Lr) => {
          var tr, pr;
          const sr = Lr.querySelector("[data-pad-friends-column]");
          if (!sr || !(0, zr.p)(sr)) return void(0, kt.P)((0, Jt.c)("padMenuShortcut"), bt.o.SOCIAL);
          if (Xt(rr, Lr)) return;
          const Kr = null !== (tr = null === (pr = sr.querySelector("[data-pad-friends-start]")) || void 0 === pr ? void 0 : pr.getBoundingClientRect().top) && void 0 !== tr ? tr : -1 / 0,
            Cr = rr.getEnabledCandidates(sr),
            br = Cr.filter((rr => rr.getBoundingClientRect().top >= Kr)),
            kr = br.length > 0 ? br : Cr,
            Sr = Ht(kr.map((rr => rr.getBoundingClientRect())));
          rr.setFocus(Sr >= 0 ? kr[Sr] : null, {
            byUser: !0
          })
        })(rr, tr.root), !0)
      },
      Lp = rr => {
        var Lr, tr, pr;
        const sr = (0, Xr.E)(rr);
        if (null !== sr) return sr;
        const Kr = (null !== (Lr = null !== (tr = null !== (pr = rr.getAttribute("aria-label")) && void 0 !== pr ? pr : rr.getAttribute("title")) && void 0 !== tr ? tr : rr.textContent) && void 0 !== Lr ? Lr : "").replace(/\s+/g, " ").trim();
        return Kr ? `${rr.tagName}:${Kr.slice(0,100)}` : null
      };
    class tp {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(rr) {
        const Lr = this.history.indexOf(rr);
        if (Lr >= 0) {
          for (const rr of this.history.splice(Lr + 1)) this.remembered.delete(rr);
          return !0
        }
        return this.remembered.delete(rr), this.history.push(rr), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(rr) {
        this.remembered.delete(rr);
        const Lr = this.history.indexOf(rr);
        Lr >= 0 && this.history.splice(Lr, 1)
      }
      remember(rr, Lr, tr, pr) {
        const sr = Lp(Lr),
          Kr = (0, Xr.E)(Lr),
          Cr = null !== Kr && ((rr, Lr) => {
            let tr = 0;
            for (const pr of rr.querySelectorAll("[data-pad-key], [href]"))
              if ((pr.getAttribute("data-pad-key") === Lr || pr.getAttribute("href") === Lr) && (tr++, tr > 1)) return !0;
            return !1
          })(tr, Kr) ? Math.max(0, this.twins(pr(), Kr).indexOf(Lr)) : 0;
        this.remembered.set(rr, {
          element: new WeakRef(Lr),
          identity: sr,
          ordinal: Cr
        })
      }
      has(rr) {
        return this.remembered.has(rr)
      }
      recall(rr, Lr) {
        var tr, pr;
        const sr = this.remembered.get(rr);
        if (!sr) return null;
        const Kr = sr.element.deref();
        if (Kr && Lr.includes(Kr)) return Kr;
        if (null === sr.identity) return null;
        const Cr = this.twins(Lr, sr.identity);
        return null !== (tr = null !== (pr = Cr[sr.ordinal]) && void 0 !== pr ? pr : Cr[0]) && void 0 !== tr ? tr : null
      }
      twins(rr, Lr) {
        return rr.filter((rr => Lp(rr) === Lr))
      }
    }
    var pp = tr(1415);
    const sp = rr => {
        const Lr = [];
        let tr = rr;
        for (; tr && tr !== document.body;) {
          const rr = getComputedStyle(tr).zIndex;
          "auto" !== rr && Lr.push(Number(rr) || 0), tr = tr.parentElement
        }
        return Lr.reverse()
      },
      Kp = (rr, Lr) => {
        const tr = ((rr, Lr) => {
          const tr = Math.max(rr.length, Lr.length);
          for (let Kr = 0; Kr < tr; Kr++) {
            var pr, sr;
            const tr = (null !== (pr = rr[Kr]) && void 0 !== pr ? pr : 0) - (null !== (sr = Lr[Kr]) && void 0 !== sr ? sr : 0);
            if (0 !== tr) return tr
          }
          return 0
        })(sp(rr), sp(Lr));
        if (0 !== tr) return tr > 0;
        if (rr.contains(Lr)) return !1;
        if (Lr.contains(rr)) return !0;
        const pr = rr.compareDocumentPosition(Lr);
        return !!(pr & Node.DOCUMENT_POSITION_PRECEDING) || !(pr & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Cp = (rr, Lr) => {
        var tr;
        return null !== (tr = Kp(rr.root, Lr.root)) && void 0 !== tr ? tr : rr.order > Lr.order
      },
      bp = (rr, Lr) => Lr.some((Lr => !Lr.contains(rr) && !rr.contains(Lr) && !0 === Kp(Lr, rr)));
    let kp = null,
      Sp = null,
      Rp = -1;
    const Np = () => {
        var rr;
        const Lr = null === (rr = document.timeline) || void 0 === rr ? void 0 : rr.currentTime,
          tr = "number" === typeof Lr ? Lr : null;
        if (null !== tr && tr === Sp && Rp === (0, pp.e)()) return kp;
        let pr = null;
        const sr = [],
          Kr = [...document.querySelectorAll("[data-pad-covers]")].filter(zr.p);
        for (const Cr of (0, pp.h)()) {
          const rr = Cr.getRoot(),
            Lr = !!rr && (0, zr.p)(rr) && !bp(rr, Kr);
          if (Cr.shown && !Lr && sr.push(Cr), Cr.shown = Lr, !rr || !Lr) continue;
          const tr = {
            layer: Cr,
            root: rr,
            order: Cr.order
          };
          pr && !Cp(tr, pr) || (pr = tr)
        }
        kp = pr, Sp = tr, Rp = (0, pp.e)();
        for (const Cr of sr)(0, pp.k)(Cr);
        return kp
      },
      yp = () => {
        const rr = Np();
        return !(null === rr || void 0 === rr || !rr.layer.close) && (rr.layer.close(), Sp = null, !0)
      },
      qp = () => {
        var rr, Lr;
        return null !== (rr = null === (Lr = Np()) || void 0 === Lr ? void 0 : Lr.root) && void 0 !== rr ? rr : null
      },
      Bp = rr => rr ? {
        ...rr,
        root: qp()
      } : null;
    let ap = null,
      ep = null,
      Zp = (0, yr.e)().menuNavigation,
      vp = null;
    const wp = new jr;
    let xp = null;
    Sr.l.subscribe(yr.d, (() => {
      const rr = (0, yr.e)().menuNavigation;
      rr !== Zp && (Zp = rr, ap = null, ep = null)
    }));
    const jp = () => {
        var rr;
        return null !== (rr = ap) && void 0 !== rr ? rr : (0, yr.e)().menuNavigation
      },
      gp = rr => {
        if (Hp()) {
          if (vp = Bp(rr), "hybrid" === jp()) return wp.lock(), void(ep = ep ? null : qp());
          ap = "focus" === jp() ? "cursor" : "focus"
        }
      },
      cp = () => {
        const rr = vp;
        return vp = null, rr
      };
    let lp = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const fp = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const tr = lp.root === rr,
          pr = tr ? lp.firstSeenMs : Lr,
          sr = lp.has || Lr - pr > 1e3;
        return (!tr || !sr || Lr - lp.atMs > 250) && (lp = {
          root: rr,
          firstSeenMs: pr,
          atMs: Lr,
          has: (0, zr.i)(rr)
        }), lp.has
      },
      Hp = () => {
        const rr = qp();
        return null !== rr && fp(rr)
      },
      Ep = () => {
        const rr = Np();
        return ep && (null === rr || void 0 === rr ? void 0 : rr.root) !== ep && (ep = null), (rr => {
          let {
            mode: Lr,
            hasLayer: tr,
            hasCandidates: pr,
            hybridCursorEngaged: sr
          } = rr;
          return tr ? "cursor" !== Lr && pr() ? "hybrid" === Lr && sr ? "cursor" : "focus" : "cursor" : null
        })({
          mode: jp(),
          hasLayer: null !== rr,
          hasCandidates: () => null !== rr && fp(rr.root),
          hybridCursorEngaged: null !== ep
        })
      },
      Yp = () => "hybrid" === jp() && Hp(),
      Fp = "pad-focused";
    var ip = tr(5693),
      np = tr(6289);
    const Dp = "[data-pad-destructive]",
      Tp = `${Dp}, [data-pad-back]`,
      Jp = rr => ({
        rect: rr.getBoundingClientRect(),
        destructive: rr.matches(Dp),
        closes: null !== rr.closest("[data-pad-close-button]"),
        unavailable: rr.matches("[data-pad-unavailable]")
      }),
      Wp = rr => {
        let {
          destructive: Lr,
          closes: tr,
          unavailable: pr
        } = rr;
        return Lr ? tr ? 2 : 3 : pr ? 1 : 0
      },
      Pp = rr => {
        let Lr = -1;
        for (let tr = 0; tr < rr.length; tr++) {
          if (Lr < 0) {
            Lr = tr;
            continue
          }
          const pr = rr[tr],
            sr = rr[Lr];
          Wp(pr) === Wp(sr) ? ut(pr.rect, sr.rect) < 0 && (Lr = tr) : Wp(pr) < Wp(sr) && (Lr = tr)
        }
        return Lr
      },
      op = "[data-pad-tabs]",
      Op = "[data-pad-tab]",
      Ap = (rr, Lr) => {
        const tr = rr.querySelector(`${Op}[data-pad-selected='true']`);
        return tr && Lr.includes(tr) ? tr : null
      },
      dp = (rr, Lr) => {
        let tr = Lr;
        for (let pr = Lr.parentElement; pr && !pr.contains(rr); pr = pr.parentElement) tr = pr;
        return tr
      };
    class Ip {
      constructor() {
        this.contentReturn = null
      }
      redirect(rr, Lr, tr, pr) {
        var sr, Kr;
        const Cr = rr.closest(op),
          br = Lr.closest(op);
        var kr;
        if (br && br !== Cr) return Cr || (this.contentReturn = new WeakRef(rr)), null !== (kr = Ap(br, tr)) && void 0 !== kr ? kr : Lr;
        if (!Cr || br) return Lr;
        const Sr = dp(rr, Lr),
          Rr = null === (sr = this.contentReturn) || void 0 === sr ? void 0 : sr.deref();
        return Rr && Sr.contains(Rr) && tr.includes(Rr) ? Rr : null !== (Kr = this.pickRegionStart(Sr, Hr(Lr, "y", pr), tr)) && void 0 !== Kr ? Kr : Lr
      }
      findTabContent(rr, Lr, tr) {
        const pr = rr.closest(op);
        if (!pr || !rr.matches(Op) || pr.contains(Lr)) return null;
        const sr = Lr.closest(op);
        if (sr && Number(sr.dataset.padTabs) <= Number(pr.dataset.padTabs)) return null;
        const Kr = dp(rr, Lr);
        return tr.some((rr => Kr.contains(rr) && !rr.closest(Tp))) || !Lr.closest(Tp) ? Kr : null
      }
      pickContentStart(rr, Lr, tr) {
        return this.contentReturn = null, this.pickRegionStart(rr, Hr(rr, "y", tr), Lr)
      }
      pickReplacedContentStart(rr, Lr, tr, pr) {
        if (!Lr.contains(rr)) return null;
        const sr = dp(Lr, rr),
          Kr = tr.filter((rr => Lr.contains(rr) && !sr.contains(rr) && !rr.closest(Tp)));
        return 0 === Kr.length ? null : (this.contentReturn = null, this.pickRegionStart(Lr, Hr(Kr[0], "y", pr), Kr))
      }
      backToStrip(rr, Lr, tr) {
        if (rr.closest(op)) return null;
        const pr = Wt(tr);
        for (const sr of tr.querySelectorAll(op)) {
          if (Number(sr.dataset.padTabs) <= 1 || sr === pr) continue;
          const Kr = Ap(sr, Lr),
            Cr = Kr ? dp(rr, sr).parentElement : null;
          if (Kr && Cr && Cr !== tr && tr.contains(Cr)) return this.contentReturn = new WeakRef(rr), Kr
        }
        return null
      }
      pickRegionStart(rr, Lr, tr) {
        const pr = Dr(Lr),
          sr = rr => {
            const Lr = tr.filter((Lr => rr.contains(Lr) && !Lr.closest(op) && Tr(Lr.getBoundingClientRect(), pr))),
              sr = Pp(Lr.map(Jp));
            return sr >= 0 ? Lr[sr] : null
          };
        for (const Kr of (0, zr.g)(rr)) {
          const rr = sr(Kr);
          if (rr) return rr
        }
        for (const Kr of rr.querySelectorAll(op)) {
          const rr = Ap(Kr, tr);
          if (rr) return rr
        }
        return sr(rr)
      }
    }
    const Xp = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Mp = ".Dropdown-root.is-open > .Dropdown-menu",
      hp = "[data-pad-no-step-in]",
      mp = "[data-pad-tabs]",
      Gp = "[data-pad-press-area]",
      Qp = rr => {
        let Lr = rr;
        for (let tr = 0; Lr && tr <= 4; tr++, Lr = Lr.parentElement) {
          const tr = Lr.querySelector(".CircleInfo");
          if (tr) return Lr === rr || Lr.querySelectorAll(zr.c).length <= 1 ? tr : null;
          if (Lr !== rr && Lr.querySelectorAll(zr.c).length > 1) return null
        }
        return null
      },
      Vp = (rr, Lr, tr) => {
        (0, Xr.t)(rr, Lr, tr);
        const pr = null !== rr && void 0 !== rr && rr.isConnected ? Qp(rr) : null,
          sr = Qp(Lr);
        pr !== sr && (0, Xr.t)(pr, sr, sr ? (0, Xr.A)(sr) : tr, {
          leaveBelow: rr,
          enterBelow: Lr
        })
      },
      zp = rr => rr.getBoundingClientRect(),
      Up = (rr, Lr, tr) => {
        const pr = new Set(tr);
        for (let sr = rr; sr; sr = sr === Lr ? null : sr.parentElement)
          if (pr.has(sr)) return sr;
        return null
      },
      rs = (rr, Lr) => !rr.root || rr.root === Lr || Lr.matches(Mp) && rr.root.contains(Lr);
    const Ls = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new tp, this.tabStripNav = new Ip, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, ar.d)(Br.A), this.dpadRepeats = new Map(Br.G.map((rr => [rr, (0, ar.d)(Br.H)]))), this.stickRepeat = new Br.d((0, ar.d)(Br.gb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const rr = Nr.b.register({
            name: "focus",
            isActive: () => (0, qr.h)() && "focus" === Ep(),
            onFrame: rr => {
              this.onFrame(rr)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: rr => (0, Nr.c)(rr) || rr === (0, Rr.h)("menuConfirm") && (0, Xr.G)((0, qr.b)())
          }),
          Lr = (0, pp.l)((rr => {
            const Lr = (0, pp.q)(rr);
            null === rr.memoryKey && this.memory.forget(Lr), Lr === this.layerKey && (this.layerKey = null)
          }));
        let tr = -1 / 0;
        const pr = Cr.g.onFrame((rr => {
            (0, qr.h)() || rr.timestampMs - tr < 100 || (tr = rr.timestampMs, Np())
          })),
          sr = rr => {
            rr.isTrusted && rr.target instanceof Element && Cr.g.getActivePad() && this.noteChosenStop(rr.target)
          };
        return document.addEventListener("click", sr, !0), () => {
          rr(), Lr(), pr(), document.removeEventListener("click", sr, !0), this.deactivate()
        }
      }
      noteChosenStop(rr) {
        var Lr, tr;
        const pr = Np();
        if (!pr || !pr.root.contains(rr)) return;
        const sr = null !== (Lr = null === (tr = rr.closest(".Dropdown-root")) || void 0 === tr ? void 0 : tr.querySelector(".Dropdown-control")) && void 0 !== Lr ? Lr : rr,
          Kr = Up(sr, pr.root, this.getEnabledCandidates(pr.root));
        if (!Kr) return;
        const Cr = (0, pp.q)(pr.layer);
        Cr === this.layerKey && pr.root === this.layerRoot || this.beginLayer(pr, Cr), this.wasActive ? this.setFocus(Kr, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Kr, this.lastFocusedCentre = (0, Xr.A)(Kr), this.rememberFocus(Kr), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
      deactivate() {
        var rr;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const rr of this.dpadRepeats.values()) rr.reset();
          this.stickRepeat.reset(), null !== (rr = this.focused) && void 0 !== rr && rr.isConnected && Vp(this.focused, null, (0, Xr.A)(this.focused)), this.notify()
        }
      }
      setFocus(rr) {
        var Lr;
        let {
          scroll: tr = !0,
          byUser: pr = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (pr && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), rr === this.focused) return;
        const sr = null !== (Lr = this.focused) && void 0 !== Lr && Lr.isConnected ? this.focused : null;
        if (this.focused = rr, rr) {
          tr && (rr.classList.add(Fp), rr.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), pr && ((rr, Lr) => {
            const tr = Lr.closest("[data-pad-friends-column]");
            tr && rr && !tr.contains(rr) && (It = new WeakRef(rr))
          })(sr, rr);
          const Lr = (0, Xr.A)(rr);
          this.lastFocusedCentre = Lr, this.movedInLayer && this.rememberFocus(rr), Vp(sr, rr, Lr), "false" === rr.getAttribute("aria-pressed") && rr.closest("[data-pad-select-on-focus]") && (0, Xr.d)(rr)
        } else sr && Vp(sr, null, (0, Xr.A)(sr));
        this.notify()
      }
      rememberFocus(rr) {
        const Lr = this.layerRoot;
        this.layerKey && Lr && this.memory.remember(this.layerKey, rr, Lr, (() => this.getEnabledCandidates(Lr)))
      }
      noteCursorActivation(rr) {
        const Lr = Np();
        if (!Lr || !Lr.root.contains(rr)) return;
        const tr = this.getEnabledCandidates(Lr.root),
          pr = new Set(tr);
        let sr = rr;
        for (; sr && !pr.has(sr);) sr = sr === Lr.root ? null : sr.parentElement;
        if (!(sr instanceof HTMLElement)) return;
        const Kr = (0, pp.q)(Lr.layer);
        this.memory.enter(Kr), this.memory.remember(Kr, sr, Lr.root, (() => tr))
      }
      notePageEnteredByCursor(rr) {
        return this.memory.enter(rr)
      }
      recallStop(rr, Lr) {
        return this.findRemembered(rr, Lr)
      }
      focusWhenFound(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: rr,
          untilMs: performance.now() + Lr,
          holdWhile: tr
        }
      }
      getEnabledCandidates(rr) {
        return (0, zr.e)(rr).filter((rr => !(0, zr.s)(rr)))
      }
      onFrame(rr) {
        var Lr;
        const tr = Np();
        if (!tr) return;
        const pr = null !== (Lr = this.findOpenDropdown(tr)) && void 0 !== Lr ? Lr : tr,
          sr = performance.now(),
          Kr = (0, pp.q)(pr.layer);
        if (Kr !== this.layerKey || pr.root !== this.layerRoot) {
          const Lr = this.focused;
          if (null !== this.layerKey && pr.root === this.layerRoot && Lr && (0, zr.q)(Lr, pr.root)) this.continueLayer(Kr, Lr), this.wasActive || this.resume(pr.root, sr);
          else {
            const Lr = !this.wasActive && !rr.wokeDevice,
              Cr = "death" === this.layerKind || Lr,
              br = this.enterLayer(pr, Kr);
            "popup" !== pr.layer.kind || pr !== tr || br ? "menu" === pr.layer.kind && Cr && "inGame" === kr.d.get("gameState") && !(0, Ct.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = sr + ip.d) : (this.pressGuardExtends = Lr, this.pressGuardUntilMs = sr + (Lr ? ip.d : Cr ? 500 : 250))
          }
        } else this.wasActive || this.resume(pr.root, sr);
        if (this.layerKind = pr.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), rr.wokeDevice && this.focusPointedStop(pr.root), this.validateFocus(pr, sr), sr < this.pressGuardUntilMs && this.pressGuardExtends && (rr.wasPressed((0, Rr.h)("menuConfirm")) || rr.wasPressed((0, Rr.h)("menuBack"))) && (this.pressGuardUntilMs = sr + ip.d), sr >= this.pressGuardUntilMs && this.handleButtons(rr, pr)) return;
        const Cr = "hybrid" === jp();
        if (Cr && (rr => {
            const Lr = qp();
            return Lr !== xp && (xp = Lr, wp.lock()), wp.update(rr, (0, yr.e)().moveDeadzone)
          })(rr.leftStick)) return br = this.getHandoff(), vp = Bp(br), ep = qp(), void Nr.b.handOffHeldInput();
        var br;
        this.handleDirections(rr, pr, sr, !Cr), this.handleScroll(rr, pr)
      }
      findOpenDropdown(rr) {
        const Lr = rr.root.querySelector(Mp);
        if (!Lr || !(0, zr.p)(Lr)) return null;
        let tr = this.dropdownLayers.get(Lr);
        return tr || (this.dropdownLayerCounter++, tr = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: rr.layer.kind,
          getRoot: () => Lr,
          close: () => {
            (0, Xr.m)(Lr)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Lr, tr)), {
          layer: tr,
          root: Lr,
          order: rr.order
        }
      }
      focusPointedStop(rr) {
        const Lr = (0, qr.b)(),
          tr = Lr ? document.elementFromPoint(Lr.x, Lr.y) : null;
        if (!tr || !rr.contains(tr)) return;
        const pr = Up(tr, rr, this.getEnabledCandidates(rr));
        pr && this.setFocus(pr, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(rr, Lr) {
        const tr = this.beginLayer(rr, Lr),
          pr = cp();
        return pr && rs(pr, rr.root) ? (this.takeOver(rr.root, pr, this.enteredLayerAtMs), tr) : (this.restoreLayerFocus(rr.root, tr), tr)
      }
      beginLayer(rr, Lr) {
        return this.layerKey = Lr, this.layerRoot = rr.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Lr)
      }
      restoreLayerFocus(rr, Lr) {
        const tr = Lr && this.layerKey ? this.findRemembered(rr, this.layerKey) : null;
        this.restoredFromMemory = null !== tr, this.setFocus(null !== tr && void 0 !== tr ? tr : this.pickInitial(rr, {
          waitForContent: !0
        }))
      }
      continueLayer(rr, Lr) {
        this.layerKey = rr;
        const tr = this.memory.enter(rr);
        this.restoreOnFocusLoss = tr, this.movedInLayer && !tr && this.rememberFocus(Lr)
      }
      resume(rr, Lr) {
        var tr;
        const pr = cp();
        pr && rs(pr, rr) ? this.takeOver(rr, pr, Lr) : null !== (tr = this.focused) && void 0 !== tr && tr.isConnected && Vp(null, this.focused, (0, Xr.A)(this.focused))
      }
      pickPreferred(rr) {
        var Lr;
        return null !== (Lr = this.layerKey ? this.findRemembered(rr, this.layerKey) : null) && void 0 !== Lr ? Lr : this.pickInitial(rr, {
          waitForContent: !0
        })
      }
      findRemembered(rr, Lr) {
        return this.memory.has(Lr) ? this.memory.recall(Lr, this.getEnabledCandidates(rr)) : null
      }
      getHandoff() {
        var rr, Lr, tr;
        const pr = null !== (rr = this.focused) && void 0 !== rr && rr.isConnected ? this.focused : null,
          sr = null !== (Lr = this.layerRoot) && void 0 !== Lr && Lr.isConnected ? this.layerRoot : null;
        return {
          point: pr ? (0, Xr.A)(pr) : null !== (tr = this.lastFocusedCentre) && void 0 !== tr ? tr : this.getLayerStartPoint(sr),
          element: pr,
          direction: null
        }
      }
      getLayerStartPoint(rr) {
        if (!rr) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Lr = this.pickInitial(rr, {
          includeDisabled: !0
        });
        return (0, Xr.A)(null !== Lr && void 0 !== Lr ? Lr : rr)
      }
      takeOver(rr, Lr, tr) {
        const {
          element: pr,
          direction: sr,
          point: Kr
        } = Lr, Cr = pr instanceof HTMLElement && (0, zr.q)(pr, rr) ? pr : null;
        if (!sr) {
          const Lr = this.focused;
          return Cr ? this.setFocus(Cr, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(rr, Kr), void(this.focused && this.focused === Lr && this.focused.isConnected && Vp(null, this.focused, (0, Xr.A)(this.focused)))
        }
        if (this.dpadRepeats.get(sr).update(!0, tr), Cr) return this.setFocus(Cr, {
          scroll: !1,
          byUser: !0
        }), void this.move(rr, sr, tr, !0);
        const br = this.getEnabledCandidates(rr),
          kr = br.map(zp),
          Sr = xt(new DOMRect(Kr.x, Kr.y, 0, 0), kr, sr),
          Rr = Sr >= 0 ? Sr : ft(Kr, kr);
        this.setFocus(Rr >= 0 ? br[Rr] : this.pickInitial(rr), {
          byUser: !0
        })
      }
      focusNearest(rr, Lr) {
        const tr = this.getEnabledCandidates(rr),
          pr = ft(Lr, tr.map(zp));
        this.setFocus(pr >= 0 ? tr[pr] : this.pickInitial(rr), {
          byUser: !0
        })
      }
      pickDefault(rr) {
        let {
          includeDisabled: Lr = !1,
          exclude: tr = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pr = [...rr.querySelectorAll(Xp)].filter((pr => (null === tr || void 0 === tr || !tr.has(pr)) && (Lr ? (0, zr.v)(pr, rr) : (0, zr.q)(pr, rr)))),
          sr = Pp(pr.map(Jp));
        return sr >= 0 ? pr[sr] : null
      }
      pickNewAreaStart(rr, Lr) {
        const tr = [...rr.querySelectorAll(Gp)].filter(zr.p);
        for (const pr of [...(0, zr.g)(rr), ...tr]) {
          if (Lr.has(pr)) continue;
          const rr = this.getEnabledCandidates(pr),
            tr = Pp(rr.map(Jp));
          if (tr >= 0) return rr[tr]
        }
        return null
      }
      pickInitial(rr) {
        let {
          includeDisabled: Lr = !1,
          waitForContent: tr = !1,
          enteredAtMs: pr = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sr = this.pickDefault(rr, {
          includeDisabled: Lr
        });
        if (sr) return sr;
        const Kr = rr => Lr ? (0, zr.e)(rr) : this.getEnabledCandidates(rr);
        let Cr = [];
        for (const yr of (0, zr.g)(rr))
          if (Cr = Kr(yr), Cr.length > 0) break;
        if (0 === Cr.length) {
          if (tr && performance.now() - pr < 1e4 && (0, zr.l)(rr)) return null;
          Cr = Kr(rr)
        }
        const br = Cr.map(zp),
          kr = Dr(null),
          Sr = Cr.filter(((rr, Lr) => Tr(br[Lr], kr))),
          Rr = Sr.length > 0 ? Sr : Cr,
          Nr = Pp(Rr.map(Jp));
        return Nr >= 0 ? Rr[Nr] : null
      }
      validateFocus(rr, Lr) {
        if (this.pendingFocus) {
          var tr, pr;
          const sr = this.pendingFocus.find();
          if (sr && (0, zr.q)(sr, rr.root)) return this.pendingFocus = null, void this.setFocus(sr, {
            byUser: !0
          });
          Lr > this.pendingFocus.untilMs && (null === (tr = (pr = this.pendingFocus).holdWhile) || void 0 === tr || !tr.call(pr)) && (this.pendingFocus = null)
        }
        const sr = this.focused,
          Kr = !!sr && (0, zr.q)(sr, rr.root);
        if (!(!Kr && sr && sr === this.lastActivated && Lr - this.lastActivatedAtMs < 5e3 && rr.root.contains(sr) && (0, zr.p)(sr) && (0, zr.s)(sr))) {
          if (!Kr && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Lr, void this.restoreLayerFocus(rr.root, !0);
          if ((!Kr || !this.movedInLayer && !this.scrolledInLayer) && !(Lr - this.lastRefocusCheckMs < (Kr ? 200 : 50)))
            if (this.lastRefocusCheckMs = Lr, Kr) {
              const tr = Lr - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(rr.root) : null,
                pr = null !== tr && void 0 !== tr ? tr : this.restoredFromMemory ? null : this.pickDefault(rr.root);
              pr && pr !== sr && this.setFocus(pr)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Lr = this.pendingFocus;
                return this.focusNearest(rr.root, this.lastFocusedCentre), void(this.pendingFocus = Lr)
              }
              this.setFocus(this.pickPreferred(rr.root))
            }
        }
      }
      handleButtons(rr, Lr) {
        if (rr.wasPressed((0, Rr.h)("menuToggleCursor"))) return gp(this.getHandoff()), !0;
        if (rr.wasPressed((0, Rr.h)("menuBack"))) {
          const rr = (0, Xr.m)(Lr.root);
          return rr ? this.setFocus(rr, {
            byUser: !0
          }) : Xt(this, Lr.root) || ((0, Xr.g)(Lr.root) ? this.returnToOpener(Lr.root) : this.backToStrip(Lr.root) || yp()), !0
        }
        const tr = (0, Rr.h)("menuConfirm");
        var pr, sr;
        rr.wasPressed(tr) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (pr = null === (sr = this.focused) || void 0 === sr ? void 0 : sr.getAttribute("data-pad-repeat")) && void 0 !== pr ? pr : null, this.confirmRepeated = rr.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (rr.wasReleased(tr)) {
          const rr = this.confirmPressedOn;
          if (this.confirmPressedOn = null, rr && !this.confirmRepeated && rr === this.focused && rr.isConnected && !(0, zr.s)(rr)) {
            const tr = rr.matches("[data-pad-tab]") ? rr.closest(mp) : null;
            tr ? this.enterTab(rr, tr, Lr.root, performance.now()) : this.activate(rr)
          }
          return !0
        }
        return this.repeatConfirm(rr, tr), rp(this, rr, Lr)
      }
      repeatConfirm(rr, Lr) {
        const tr = this.confirmPressedOn;
        tr && null !== this.confirmRepeatKey && rr.isHeld(Lr) && (tr === this.focused && tr.isConnected && !(0, zr.s)(tr) && tr.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? tr.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(tr)) : this.confirmRepeatKey = null)
      }
      backToStrip(rr) {
        const Lr = this.focused;
        if (!(0, yr.e)().menuBackToCategories) return !1;
        const tr = null !== Lr && void 0 !== Lr && Lr.isConnected ? this.tabStripNav.backToStrip(Lr, this.getEnabledCandidates(rr), rr) : null;
        return tr && this.setFocus(tr, {
          byUser: !0
        }), null !== tr
      }
      returnToOpener(rr) {
        const Lr = this.lastActivatedKey;
        Lr && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var tr;
          return null !== (tr = this.getEnabledCandidates(rr).find((rr => (0, Xr.E)(rr) === Lr))) && void 0 !== tr ? tr : null
        })))
      }
      activate(rr) {
        var Lr;
        if ((0, np.d)(rr) || (0, Xr.F)(rr)) return;
        this.lastActivatedKey = null !== (Lr = (0, Xr.E)(rr)) && void 0 !== Lr ? Lr : this.lastActivatedKey, this.lastActivated = rr, this.lastActivatedAtMs = performance.now(), this.rememberFocus(rr);
        const tr = this.layerRoot;
        if (tr) {
          const Lr = new Set(tr.querySelectorAll(Xp)),
            pr = new Set(tr.querySelectorAll(`[data-pad-initial-area], ${Gp}`)),
            sr = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var sr;
            return (0, zr.q)(rr, tr) ? null : null !== (sr = this.pickDefault(tr, {
              exclude: Lr
            })) && void 0 !== sr ? sr : this.pickNewAreaStart(tr, pr)
          }), 5e3, (() => rr.isConnected && (0, zr.s)(rr) && performance.now() - sr < 6e4))
        }(0, Xr.d)(rr), (0, Xr.j)(rr)
      }
      handleDirections(rr, Lr, tr, pr) {
        const sr = it(Lr.layer.kind) ? (0, Rr.h)("chat") : null;
        for (const br of Br.G) {
          this.dpadRepeats.get(br).update(rr.isHeld(br), tr) && (br !== sr || rr.wasPressed(br)) && this.move(Lr.root, br, tr, !0)
        }
        const Kr = pr ? (0, Br.m)(rr.leftStick, (0, yr.e)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Cr = this.stickRepeat.update((0, Br.jb)(Kr), tr);
        if (Cr && this.move(Lr.root, Cr, tr, !0), this.retryMove && tr >= this.retryMove.atMs) {
          const {
            direction: rr
          } = this.retryMove;
          this.retryMove = null, this.move(Lr.root, rr, tr, !1)
        }
      }
      move(rr, Lr, tr, pr) {
        var sr;
        let Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (sr = this.tabOpenWait) || void 0 === sr ? void 0 : sr.wait) && Lr === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Cr = this.focused;
        if (!Cr || !Cr.isConnected) {
          const Lr = this.pickInitial(rr);
          return void(Lr && this.setFocus(Lr, {
            byUser: !0
          }))
        }
        const br = "Left" === Lr || "Right" === Lr,
          kr = br ? (0, np.d)(Cr) : null;
        if (kr) return void kr.adjust("Left" === Lr ? -1 : 1);
        const Sr = rr => null !== rr.closest("[data-pad-friends-column]"),
          Rr = Sr(Cr),
          Nr = zp(Cr),
          yr = br || Cr.closest(mp) ? null : (rr => {
            const Lr = new Map;
            return tr => {
              const pr = tr.closest(mp);
              if (!pr) return !1;
              let sr = Lr.get(pr);
              if (void 0 === sr) {
                const tr = zp(pr);
                sr = wt(rr, tr) && (tr.right <= rr.left || tr.left >= rr.right), Lr.set(pr, sr)
              }
              return sr
            }
          })(Nr),
          qr = null !== Cr.closest(hp),
          Br = this.getEnabledCandidates(rr).filter((rr => rr !== Cr && (br || Sr(rr) === Rr) && !(null !== yr && void 0 !== yr && yr(rr)) && (qr || !rr.closest(hp)))),
          ar = Br.map(zp),
          er = Hr(Cr, "y", rr),
          Zr = Dr(er);
        if (!Kr && !Tr(Nr, Zr)) {
          const rr = Br.filter(((rr, Lr) => Tr(ar[Lr], Zr)));
          if (rr.length > 0) {
            const Lr = {
              x: Zr.left + Zr.width / 2,
              y: Zr.top + Zr.height / 2
            };
            return void this.setFocus(rr[ft(Lr, rr.map(zp))], {
              byUser: !0
            })
          }
        }
        const vr = br ? ((rr, Lr, tr) => {
            const pr = zp(rr),
              sr = rr.closest(mp),
              Kr = sr ? zp(sr) : null;
            return Lr.map(((Lr, Cr) => {
              const br = tr[Cr];
              if (br.bottom > pr.top && br.top < pr.bottom) return !0;
              const kr = Lr.closest(mp);
              if (sr && Kr) return kr !== sr && (null !== kr || br.bottom <= Kr.top || br.top >= Kr.bottom);
              if (kr) return !wt(pr, zp(kr));
              let Sr = rr;
              for (let tr = rr.parentElement; tr && !tr.contains(Lr); tr = tr.parentElement) Sr = tr;
              const Rr = zp(Sr);
              return br.right > Rr.left && br.left < Rr.right
            }))
          })(Cr, Br, ar) : void 0,
          wr = br && !Cr.closest(mp) ? (rr => rr.map((rr => !rr.closest(Tp))))(Br) : void 0,
          xr = ((rr, Lr) => {
            const tr = [];
            for (let sr = rr; sr; sr = sr.parentElement) tr.push(sr);
            const pr = new Map;
            return tr.forEach(((rr, Lr) => {
              pr.set(rr, tr.length - 1 - Lr)
            })), Lr.map((rr => {
              for (let Lr = rr; Lr; Lr = Lr.parentElement) {
                const rr = pr.get(Lr);
                if (void 0 !== rr) return rr
              }
              return -1
            }))
          })(Cr, Br),
          jr = br ? "x" : "y",
          gr = Hr(Cr, jr, rr);
        let cr = xt(Nr, ar, Lr, xr, vr, wr);
        if (cr >= 0 && gr && !gr.contains(Br[cr])) {
          const rr = Br.flatMap(((rr, Lr) => gr.contains(rr) ? [Lr] : [])),
            tr = Lr => Lr && rr.map((rr => Lr[rr])),
            pr = xt(Nr, rr.map((rr => ar[rr])), Lr, rr.map((rr => xr[rr])), tr(vr), tr(wr));
          cr = pr >= 0 ? rr[pr] : cr
        }
        if (cr >= 0) return void this.moveTo(Cr, Br[cr], Br, rr, Lr, Kr);
        if (!pr) return;
        const lr = "Right" === Lr || "Down" === Lr ? 1 : -1;
        if (gr && ir(gr, jr, lr)) {
          const rr = "y" === jr ? gr.clientHeight : gr.clientWidth;
          nr(gr, jr, lr * rr * .5), this.retryMove = {
            direction: Lr,
            atMs: tr + 80
          }
        }
      }
      moveTo(rr, Lr, tr, pr, sr, Kr) {
        const Cr = this.tabStripNav.findTabContent(rr, Lr, tr);
        Cr && "true" !== rr.dataset.padSelected ? this.openTab(rr, Cr, pr, sr) : Kr && !Cr || this.setFocus(this.tabStripNav.redirect(rr, Lr, tr, pr), {
          byUser: !0
        })
      }
      openTab(rr, Lr, tr, pr) {
        const sr = Lr.parentElement;
        (0, Xr.d)(rr), this.focusWhenFound((() => "true" !== rr.dataset.padSelected ? null : Lr.isConnected ? this.tabStripNav.pickContentStart(Lr, this.getEnabledCandidates(tr), tr) : sr ? this.tabStripNav.pickReplacedContentStart(rr, sr, this.getEnabledCandidates(tr), tr) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: pr
        }
      }
      enterTab(rr, Lr, tr, pr) {
        this.move(tr, (rr => {
          const Lr = [...rr.querySelectorAll(Op)].filter((Lr => Lr.closest(op) === rr));
          if (Lr.length >= 2) {
            const rr = Lr[0].getBoundingClientRect(),
              tr = Lr[1].getBoundingClientRect();
            return Math.abs(tr.top - rr.top) > Math.abs(tr.left - rr.left) ? "Right" : "Down"
          }
          const tr = rr.getBoundingClientRect();
          return tr.height > tr.width ? "Right" : "Down"
        })(Lr), pr, !1, !0), this.focused !== rr || this.pendingFocus || this.activate(rr)
      }
      handleScroll(rr, Lr) {
        const tr = (0, Br.m)(rr.rightStick, .2);
        if (0 === tr.x && 0 === tr.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const pr = rr.dtMs / 1e3;
        for (const Kr of ["x", "y"]) {
          var sr;
          const rr = tr[Kr];
          if (0 === rr) continue;
          const Cr = null !== (sr = Hr(this.focused, Kr, Lr.root)) && void 0 !== sr ? sr : Yr(Lr.root, Kr);
          if (!Cr) continue;
          const br = Math.sign(rr) * rr * rr * 1500 * pr + this.scrollRemainder[Kr],
            kr = Math.trunc(br);
          this.scrollRemainder[Kr] = br - kr, 0 !== kr && (nr(Cr, Kr, kr), this.scrolledInLayer = !0)
        }
      }
    };
    var ts = tr(9649);
    var ps = tr(10157);
    const ss = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Ks = {
        damage: {
          duration: 120,
          strongMagnitude: .45,
          weakMagnitude: .3,
          minIntervalMs: 250,
          needsPadInUse: !0
        },
        blockBreak: {
          duration: 40,
          strongMagnitude: 0,
          weakMagnitude: .25,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        hit: {
          duration: 50,
          strongMagnitude: .15,
          weakMagnitude: .35,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        connect: {
          ...ss,
          minIntervalMs: 1e3
        },
        preview: {
          ...ss,
          minIntervalMs: 0
        }
      };
    const Cs = new class {
        constructor(rr) {
          this.deps = rr, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = rr => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", rr))
          }
        }
        play(rr, Lr) {
          const tr = Ks[rr];
          if (!this.deps.isVibrationOn() || tr.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const pr = this.lastPlayedMs[rr];
          if (void 0 !== pr && Lr - pr < tr.minIntervalMs) return !1;
          const sr = this.deps.getActuator();
          if (!sr) return !1;
          this.lastPlayedMs[rr] = Lr;
          const {
            duration: Kr,
            strongMagnitude: Cr,
            weakMagnitude: br
          } = tr;
          try {
            sr.playEffect("dual-rumble", {
              duration: Kr,
              strongMagnitude: Cr,
              weakMagnitude: br
            }).catch(this.logFailure)
          } catch (kr) {
            this.logFailure(kr)
          }
          return !0
        }
      }({
        getActuator: () => (rr => {
          const Lr = null === rr || void 0 === rr ? void 0 : rr.vibrationActuator;
          return "function" === typeof(null === Lr || void 0 === Lr ? void 0 : Lr.playEffect) ? Lr : null
        })(Cr.g.getActiveGamepad()),
        isVibrationOn: () => (0, yr.e)().vibration,
        isPadInUse: qr.h
      }),
      bs = rr => {
        Cs.play(rr, performance.now())
      };
    var ks = tr(9652),
      Ss = tr(4314),
      Rs = tr(122),
      Ns = tr(50),
      ys = tr(713);
    class qs {
      constructor(rr) {
        this.deps = rr
      }
      check() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Lr = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Lr) return "skipped";
        const tr = rr ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === tr || this.deps.readReportedVisitId() === tr ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(tr), this.deps.jN(Lr, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Bs = "controllerUsageReportedVisit";
    var as = tr(1583),
      es = tr(1995),
      Zs = tr(693),
      vs = tr(1669),
      ws = tr(1389);
    const xs = rr => ({
        translationKey: `controller:${rr}`
      }),
      gs = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: xs("padButtonView"),
        Menu: xs("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: xs("padButtonDpadUp"),
        Down: xs("padButtonDpadDown"),
        Left: xs("padButtonDpadLeft"),
        Right: xs("padButtonDpadRight"),
        Home: xs("padButtonHome"),
        LeftStick: xs("padButtonLeftStick"),
        RightStick: xs("padButtonRightStick")
      },
      cs = {
        xbox: {
          LS: "LS",
          RS: "RS"
        },
        generic: {},
        steamdeck: {
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2"
        },
        playstation: {
          A: "\u2715",
          B: "\u25cb",
          X: "\u25a1",
          Y: "\u25b3",
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2",
          View: xs("padButtonCreate"),
          Menu: xs("padButtonOptions")
        },
        nintendo: {
          A: "B",
          B: "A",
          X: "Y",
          Y: "X",
          LB: "L",
          RB: "R",
          LT: "ZL",
          RT: "ZR",
          View: "\u2212",
          Menu: "+"
        }
      },
      ls = (rr, Lr) => {
        var tr;
        const pr = null !== (tr = cs[rr][Lr]) && void 0 !== tr ? tr : gs[Lr];
        return "string" === typeof pr ? pr : (0, sr.v)(ws.d.get().getCurrentLanguageCode(), pr.translationKey)
      },
      fs = rr => {
        let {
          glyph: Lr,
          family: tr,
          className: pr
        } = rr;
        const sr = (0, qr.D)(),
          Kr = null !== tr && void 0 !== tr ? tr : sr,
          Cr = (0, ks.e)(Kr, Lr);
        return (0, or.jsx)("span", {
          className: Pr()("ControllerGlyph", pr),
          role: "img",
          "aria-label": ls(Kr, Lr),
          style: {
            "--pad-glyph-mask": `url(${Cr})`,
            "--pad-glyph-aspect": (0, ks.b)(Kr, Lr)
          }
        })
      };
    var us = tr(2207);
    const Hs = rr => {
      let {
        action: Lr
      } = rr;
      const {
        t: tr
      } = (0, sr.z)();
      switch (Lr.kind) {
        case "reload":
          return (0, or.jsx)("span", {
            children: tr("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, or.jsx)(us.c, {
            text: Lr.description ? [{
              icon: Lr.icon
            }, ` ${Lr.description}`] : [{
              icon: Lr.icon
            }]
          });
        case "touchButton":
          return (0, or.jsx)(us.c, {
            text: Lr.label
          })
      }
    };
    var Es = tr(10159);
    const Ys = rr => {
      let {
        hold: Lr
      } = rr;
      return (0, or.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Lr.holdMs}ms`
        },
        children: (0, or.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Lr.id)
    };
    var Fs = tr(10178),
      is = tr(10182),
      ns = tr(10187),
      Ds = tr(10171);
    const Ts = () => {
        const {
          gameState: rr
        } = (0, kr.q)(["gameState"]), Lr = (0, qr.B)(), [pr, sr] = (0, Jr.useState)(!1), [Kr, Cr] = (0, Jr.useState)(!1);
        return (0, Jr.useEffect)((() => {
          "inGame" === rr && sr(!0)
        }), [rr]), (0, Jr.useEffect)((() => {
          if (!pr) return;
          let rr = null,
            Lr = !1;
          return (Zs.E ? Promise.all([tr.e(89), tr.e(112), tr.e(320), tr.e(222), tr.e(271), tr.e(260), tr.e(111)]).then((() => tr(43309))).then((rr => rr.startWasmPadGameplay)) : Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(119), tr.e(93), tr.e(90), tr.e(91), tr.e(92), tr.e(218), tr.e(275), tr.e(95), tr.e(112), tr.e(268), tr.e(138), tr.e(118), tr.e(281), tr.e(219), tr.e(272), tr.e(136), tr.e(109), tr.e(94), tr.e(187), tr.e(188), tr.e(271), tr.e(269)]).then((() => tr(43434))).then((rr => rr.startPadGameplay))).then((tr => {
            Lr || (rr = tr())
          })).catch((rr => {
            console.error("Pad gameplay failed to load", rr), Lr || Cr(!0)
          })), () => {
            var tr;
            Lr = !0, null === (tr = rr) || void 0 === tr || tr()
          }
        }), [pr]), (0, Jr.useEffect)((() => {
          Kr && Lr && (Cr(!1), as.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((rr => {
            !0 === rr && (0, es.reloadBloxd)()
          })))
        }), [Kr, Lr]), (0, or.jsxs)(or.Fragment, {
          children: [(0, or.jsx)(Ws, {}), (0, or.jsx)(Ps, {}), (0, or.jsx)(os, {})]
        })
      },
      Ws = () => {
        const {
          t: rr
        } = (0, sr.z)(), Lr = (0, qr.B)(), {
          gameState: tr,
          isUiHidden: pr
        } = (0, kr.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: Kr
        } = (0, yr.m)(), Cr = (0, Es.e)(), br = (0, Es.h)(), [Sr, Nr] = (0, Jr.useState)(ns.b);
        return (0, vs.d)(Ds.p, Nr), !Lr || Kr || pr || "inGame" !== tr || !Cr && !Sr ? null : (0, or.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Cr && (0, or.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, or.jsx)(fs, {
              glyph: (0, Rr.h)("actionButton")
            }), (0, or.jsx)(Hs, {
              action: Cr
            }), br && (0, or.jsx)("span", {
              className: "PadActionHintMore",
              children: rr("controller:gameplayActionWheelHint")
            })]
          }), Sr && (0, or.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, or.jsx)(fs, {
              glyph: (0, Rr.h)("pickBlock")
            }), (0, or.jsx)("span", {
              children: rr("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Ps = () => {
        const {
          t: rr
        } = (0, sr.z)(), Lr = (0, qr.B)(), {
          gameState: tr,
          isUiHidden: pr
        } = (0, kr.q)(["gameState", "isUiHidden"]), [Kr, Cr] = (0, Jr.useState)(Fs.d);
        return (0, vs.d)(Ds.m, Cr), Lr && !pr && "inGame" === tr && Kr ? (0, or.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, or.jsx)("span", {
            children: rr("controller:gameplayDropStack")
          }), (0, or.jsx)(Ys, {
            hold: Kr
          })]
        }) : null
      },
      os = () => {
        const {
          t: rr
        } = (0, sr.z)(), Lr = (0, qr.B)(), {
          gameState: tr,
          isUiHidden: pr
        } = (0, kr.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: Kr
        } = (0, yr.m)(), [Cr, br] = (0, Jr.useState)(is.c);
        return (0, vs.d)(Ds.i, br), Lr && !pr && "inGame" === tr && Cr ? (0, or.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Kr && (0, or.jsx)(fs, {
            glyph: (0, Rr.h)("attack")
          }), (0, or.jsx)("span", {
            children: rr("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Os = tr(10196),
      As = tr(2266),
      ds = tr(3644),
      Is = tr(9636);
    const Xs = rr => rr && !(0, Os.d)(As.e.get("shopInfo")),
      Ms = () => {
        const rr = "inGame" === (0, kr.q)(["gameState"]).gameState;
        return (0, ds.f)("shopInfo", (() => {
          (0, Is.f)(Xs(rr))
        })), (0, Jr.useEffect)((() => {
          (0, Is.f)(Xs(rr))
        }), [rr]), null
      },
      hs = () => {
        const {
          t: rr
        } = (0, sr.z)(), {
          hideButtonHints: Lr
        } = (0, yr.m)();
        (0, qr.D)();
        const tr = (0, PL.l)();
        return (0, Jr.useEffect)((() => (() => {
          const rr = Nr.b.register({
              name: "inventory",
              isActive: st.isActive,
              onFrame: st.onFrame,
              onDeactivate: st.onDeactivate,
              wakePressActs: st.wakePressActs
            }),
            Lr = rr => {
              st.noteRealPointer(rr), st.shouldBlockRealPointer(rr) && rr.stopPropagation()
            };
          for (const Cr of Kt) window.addEventListener(Cr, Lr, !0);
          const tr = (0, Vr.j)((() => {
              "inventory" !== Nr.b.getActiveConsumerName() && st.forgetSurface()
            })),
            pr = rr => {
              const Lr = rr.target;
              (0, qr.h)() && (0, mr.i)(Lr) && Lr.closest(jL) && (0, Vr.h)() && (0, Vr.p)(Lr)
            };
          document.addEventListener("focusout", pr, !0);
          const {
            invalidate: sr,
            onScroll: Kr
          } = st.targets;
          return document.addEventListener("scroll", Kr, !0), window.addEventListener("resize", sr), () => {
            rr(), tr();
            for (const rr of Kt) window.removeEventListener(rr, Lr, !0);
            document.removeEventListener("scroll", Kr, !0), document.removeEventListener("focusout", pr, !0), window.removeEventListener("resize", sr), st.targets.disconnect()
          }
        })()), []), (0, or.jsxs)(or.Fragment, {
          children: [(0, or.jsx)(Ir, {
            placer: st.ring,
            className: "InventorySlotCursorRing"
          }), tr.showing && !Lr && (0, or.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Qr(tr).map((Lr => {
              let {
                actions: pr,
                labelKey: sr
              } = Lr;
              return (0, or.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [pr.map((rr => (0, or.jsx)(fs, {
                  glyph: (0, Rr.h)(rr)
                }, rr))), (0, or.jsx)("span", {
                  children: rr(`controller:${sr}`)
                }), "inventoryDrop" === sr && tr.dropStackHold && (0, or.jsx)(Ys, {
                  hold: tr.dropStackHold
                })]
              }, sr)
            }))
          })]
        })
      },
      ms = [{
        command: "close",
        action: "keyboardClose",
        repeats: !1
      }, {
        command: "submit",
        action: "keyboardSubmit",
        repeats: !1
      }, {
        command: "backspace",
        action: "keyboardBackspace",
        repeats: !0
      }, {
        command: "space",
        action: "keyboardSpace",
        repeats: !1
      }, {
        command: "caretLeft",
        action: "keyboardCaretLeft",
        repeats: !0
      }, {
        command: "caretRight",
        action: "keyboardCaretRight",
        repeats: !0
      }, {
        command: "shift",
        action: "keyboardShift",
        repeats: !1
      }, {
        command: "page",
        action: "keyboardSymbols",
        repeats: !1
      }, {
        command: "channel",
        action: "keyboardChannel",
        repeats: !1
      }],
      Gs = rr => Array.from(rr).map((rr => ({
        type: "char",
        char: rr,
        width: 1
      }))),
      Qs = function(rr) {
        return {
          type: "command",
          command: rr,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Vs = [Qs("page", 2), Qs("otherPage"), Qs("caretLeft"), Qs("space", 3), Qs("caretRight"), Qs("close", 1.5), Qs("submit", 1.5)],
      zs = [Qs("page", 2), Qs("otherPage"), Qs("caretLeft"), Qs("space", 2), Qs("caretRight"), Qs("newline"), Qs("close", 1.5), Qs("submit", 1.5)],
      Us = [
        [...Gs("1234567890"), Qs("backspace")], Gs("qwertyuiop/"), Gs("asdfghjkl'?"), [Qs("shift", 2), ...Gs("zxcvbnm,.")]
      ],
      rK = [
        [...Gs("1234567890"), Qs("backspace")], Gs("!@#$%^&*()/"), Gs('-_=+[]{};:"'), Gs("~`|\\<>'\u20ac\xa3,.")
      ],
      LK = {
        letters: Us,
        accents: [
          [...Gs("1234567890"), Qs("backspace")], Gs("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Gs("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Qs("shift", 2), ...Gs("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: rK
      },
      tK = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      pK = (rr, Lr) => "letters" === rr ? Lr ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === rr ? "symbols" : "accents"
      },
      sK = function(rr, Lr) {
        const tr = ((rr, Lr) => [...LK[rr], Lr ? zs : Vs])(rr, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Lr) return tr;
        const pr = Math.min(2, KK(tr[0]) / Lr);
        return [Array.from({
          length: Lr
        }, ((rr, Lr) => ({
          type: "phrase",
          phraseIndex: Lr,
          width: pr
        }))), ...tr]
      },
      KK = rr => rr.reduce(((rr, Lr) => rr + Lr.width), 0),
      CK = rr => Math.max(...rr.map(KK)),
      bK = (rr, Lr) => {
        const tr = rr[Lr.row];
        let pr = (CK(rr) - KK(tr)) / 2;
        for (let sr = 0; sr < Lr.col; sr++) pr += tr[sr].width;
        return pr + tr[Lr.col].width / 2
      },
      kK = (rr, Lr, tr) => {
        let pr = 0,
          sr = 1 / 0;
        for (let Kr = 0; Kr < rr[Lr].length; Kr++) {
          const Cr = Math.abs(bK(rr, {
            row: Lr,
            col: Kr
          }) - tr);
          Cr < sr - 1e-9 && (pr = Kr, sr = Cr)
        }
        return pr
      },
      SK = (rr, Lr) => {
        const tr = Math.max(0, Math.min(rr.length - 1, Lr.row));
        return {
          row: tr,
          col: Math.max(0, Math.min(rr[tr].length - 1, Lr.col))
        }
      },
      RK = (rr, Lr, tr) => "once" === rr && Lr - tr <= 400 ? "caps" : "off" === rr ? "once" : "off",
      NK = (rr, Lr) => "once" === rr && (rr => rr.toLowerCase() !== rr.toUpperCase())(Lr) ? "off" : rr,
      yK = (rr, Lr, tr) => {
        if ("symbols" === Lr || "off" === tr) return rr;
        const pr = rr.toUpperCase();
        return 1 === pr.length ? pr : rr
      };
    var qK = tr(10086),
      BK = tr(10205);
    const aK = {
        visible: !1,
        target: null,
        kind: null,
        page: "letters",
        accentsFirst: !1,
        shift: "off",
        focus: {
          row: 0,
          col: 0
        },
        preferredX: 0,
        placement: "bottom",
        maxHeightPx: 0
      },
      eK = ["dC", "nameTag"],
      ZK = rr => {
        const Lr = rr.target instanceof HTMLTextAreaElement && !eK.includes(rr.kind);
        return sK(rr.page, "chat" === rr.kind ? BK.f.length : 0, Lr)
      },
      vK = rr => {
        const Lr = rr.getBoundingClientRect(),
          tr = window.innerHeight,
          pr = Lr.top + Lr.height / 2 < tr / 2 ? "bottom" : "top",
          sr = "bottom" === pr ? tr - Lr.bottom - 6 : Lr.top - 6;
        return {
          placement: pr,
          maxHeightPx: Math.min(.46 * tr, Math.max(.3 * tr, sr))
        }
      },
      wK = rr => {
        (0, Et.h)(rr) ? (0, Et.e)().close(): (Ls.noteChosenStop(rr), rr.blur())
      };
    class xK {
      constructor(rr) {
        this.host = rr, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(rr, Lr) {
        this.phraseTexts = rr, this.phrasesFill = Lr
      }
      pressKey(rr) {
        const Lr = this.host.getState(),
          tr = ZK(Lr),
          pr = tr[rr.row][rr.col];
        this.host.setState({
          ...Lr,
          focus: rr,
          preferredX: bK(tr, rr)
        }), "char" === pr.type ? this.typeChar(pr.char) : "command" === pr.type ? this.runCommand(pr.command) : this.sendPhrase(pr.phraseIndex)
      }
      runCommand(rr) {
        const Lr = this.host.getState();
        switch (rr) {
          case "backspace":
            (0, mr.e)(Lr.target);
            break;
          case "space":
            (0, mr.h)(Lr.target, " ");
            break;
          case "newline":
            (0, mr.h)(Lr.target, "\n");
            break;
          case "caretLeft":
            (0, mr.m)(Lr.target, -1);
            break;
          case "caretRight":
            (0, mr.m)(Lr.target, 1);
            break;
          case "shift": {
            const rr = performance.now();
            this.host.setState({
              ...Lr,
              shift: RK(Lr.shift, rr, this.lastShiftPressMs)
            }), this.lastShiftPressMs = rr;
            break
          }
          case "page":
          case "otherPage": {
            const tr = pK(Lr.page, Lr.accentsFirst)[rr];
            this.host.setState({
              ...Lr,
              page: tr,
              focus: SK(ZK({
                ...Lr,
                page: tr
              }), Lr.focus)
            });
            break
          }
          case "submit":
            this.submit();
            break;
          case "close":
            this.close();
            break;
          case "channel":
            (0, Et.h)(Lr.target) && (0, Et.e)().selectNextChannel()
        }
      }
      submit() {
        var rr, Lr;
        const {
          target: tr
        } = this.host.getState();
        this.host.hide(), (0, Et.h)(tr) ? (0, Et.e)().submit() : (Ls.noteChosenStop(tr), null === (rr = (Lr = (0, Et.g)(tr)).submit) || void 0 === rr || rr.call(Lr), document.activeElement === tr && tr.blur())
      }
      close() {
        const {
          target: rr
        } = this.host.getState();
        this.host.hide(), wK(rr)
      }
      typeChar(rr) {
        const {
          target: Lr,
          page: tr,
          shift: pr
        } = this.host.getState();
        (0, mr.h)(Lr, yK(rr, tr, pr)), this.host.setState({
          ...this.host.getState(),
          shift: NK(pr, rr)
        })
      }
      sendPhrase(rr) {
        if (this.phrasesFill) {
          const {
            target: Lr
          } = this.host.getState(), tr = this.phraseTexts[rr];
          tr && (Lr.setSelectionRange(0, Lr.value.length), (0, mr.h)(Lr, tr))
        } else BK.h.claim(performance.now()) && (this.host.hide(), (0, Et.e)().sendLine(this.phraseTexts[rr]))
      }
    }
    var jK = tr(10109);
    const gK = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      cK = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class lK {
      constructor(rr, Lr) {
        this.host = rr, this.editor = Lr, this.lastDirection = null, this.navRepeat = new Br.d((0, ar.d)(gK)), this.commandRepeats = new Map(ms.filter((rr => {
          let {
            repeats: Lr
          } = rr;
          return Lr
        })).map((rr => {
          let {
            command: Lr
          } = rr;
          return [Lr, (0, ar.d)(cK)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const rr of this.commandRepeats.values()) rr.reset()
      }
      onVisibleFrame(rr) {
        const Lr = performance.now();
        for (const {
            command: sr,
            action: Kr
          }
          of ms) {
          const tr = (0, Rr.h)(Kr),
            pr = this.commandRepeats.get(sr);
          if ((pr ? pr.update(rr.isHeld(tr), Lr) : rr.wasPressed(tr)) && (this.editor.runCommand(sr), !this.host.getState().visible)) return
        }
        if (rr.wasPressed((0, Rr.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const tr = this.readNavDirection(rr);
        this.lastDirection = tr;
        const pr = this.navRepeat.update(tr, Lr);
        pr && this.navigate(pr)
      }
      onHiddenFrame(rr, Lr) {
        var tr;
        if (rr.wasPressed((0, Rr.h)("keyboardClose"))) return void wK(Lr);
        const pr = (0, Rr.h)("keyboardType");
        if (rr.wasPressed(pr)) return Nr.b.consumeButton(pr), void this.host.open(Lr);
        const sr = this.readNavDirection(rr),
          Kr = null !== sr && sr !== this.lastDirection;
        if (this.lastDirection = sr, !Kr || (0, Et.h)(Lr)) return;
        const Cr = (null === (tr = Np()) || void 0 === tr ? void 0 : tr.root.contains(Lr)) || null !== Lr.closest(".EntireInventoryWrapper");
        wK(Lr), Cr && Nr.b.handOffHeldInput()
      }
      navigate(rr) {
        const Lr = this.host.getState();
        if ("Up" === rr && 0 === Lr.focus.row && "chat" === Lr.kind) return (0, Et.e)().stepHistory(), void this.host.setState({
          ...Lr
        });
        const tr = ((rr, Lr, tr, pr) => {
          if ("Left" === tr || "Right" === tr) {
            const pr = rr[Lr.row].length,
              sr = (Lr.col + ("Right" === tr ? 1 : -1) + pr) % pr,
              Kr = {
                row: Lr.row,
                col: sr
              };
            return {
              pos: Kr,
              preferredX: bK(rr, Kr)
            }
          }
          const sr = (Lr.row + ("Down" === tr ? 1 : -1) + rr.length) % rr.length;
          return {
            pos: {
              row: sr,
              col: kK(rr, sr, pr)
            },
            preferredX: pr
          }
        })(ZK(Lr), Lr.focus, rr, Lr.preferredX);
        this.host.setState({
          ...Lr,
          focus: tr.pos,
          preferredX: tr.preferredX
        })
      }
      readNavDirection(rr) {
        for (const Lr of Br.G)
          if (rr.isHeld(Lr)) return Lr;
        return (0, Br.jb)((0, Br.m)(rr.leftStick, (0, yr.e)().moveDeadzone))
      }
    }
    const fK = ["Up", "Down", "Left", "Right"],
      uK = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const HK = new class {
      constructor() {
        this.state = aK, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new xK(this), this.padInput = new lK(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(rr) {
        const Lr = rr.visible !== this.state.visible;
        this.state = rr;
        for (const tr of this.listeners) tr();
        Lr && Sr.l.qN(jK.c, rr.visible)
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      install() {
        const rr = Nr.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, mr.i)(document.activeElement),
            onFrame: rr => {
              this.onFrame(rr)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: rr => fK.includes(rr) || !this.state.visible && rr === (0, Rr.h)("keyboardType")
          }),
          Lr = rr => {
            const Lr = rr.target;
            (0, mr.i)(Lr) && (Lr === this.pendingChatInput || (0, qr.h)() ? this.open(Lr) : this.state.visible && Lr !== this.state.target && (this.ownedField = null, this.hide()))
          },
          tr = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          pr = rr => {
            rr.isTrusted && this.state.visible && (rr => !rr.repeat && !uK.has(rr.key) && !(0, qK.c)(rr.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(rr.key))(rr) && this.hide()
          },
          sr = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...vK(this.state.target)
            })
          };
        document.addEventListener("focusin", Lr, !0), document.addEventListener("focusout", tr, !0), window.addEventListener("keydown", pr, !0), window.addEventListener("resize", sr);
        const Kr = Sr.l.subscribe(Ds.b, (() => {
            this.openChat()
          })),
          Cr = Sr.l.subscribe(jK.e, (rr => {
            this.openForField(rr)
          }));
        return () => {
          rr(), document.removeEventListener("focusin", Lr, !0), document.removeEventListener("focusout", tr, !0), window.removeEventListener("keydown", pr, !0), window.removeEventListener("resize", sr), Sr.l.unsubscribe(Kr), Sr.l.unsubscribe(Cr), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const rr = (0, Et.e)();
        rr ? document.activeElement !== rr.input ? (this.clearPendingChat(), this.pendingChatInput = rr.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), rr.open()) : this.open(rr.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(rr) {
        (0, mr.i)(rr) ? (document.activeElement !== rr && rr.focus(), document.activeElement === rr && this.open(rr)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", rr)
      }
      open(rr) {
        var Lr;
        if (this.clearPendingChat(), this.ownedField = rr, this.state.visible && this.state.target === rr) return;
        this.restoreInputMode(), (0, mr.p)(rr), this.savedInputMode = rr.getAttribute("inputmode"), rr.setAttribute("inputmode", "none");
        const tr = {
          ...aK,
          visible: !0,
          target: rr,
          kind: (0, Et.h)(rr) ? "chat" : null !== (Lr = (0, Et.g)(rr).kind) && void 0 !== Lr ? Lr : null,
          accentsFirst: (pr = ws.d.get().getCurrentLanguageCode(), tK.has(pr)),
          ...vK(rr)
        };
        var pr;
        const sr = ZK(tr),
          Kr = ((rr, Lr) => {
            for (let tr = 0; tr < rr.length; tr++) {
              const pr = rr[tr].findIndex((rr => "char" === rr.type && rr.char === Lr));
              if (-1 !== pr) return {
                row: tr,
                col: pr
              }
            }
            return null
          })(sr, "q");
        this.padInput.reset(), this.setState({
          ...tr,
          focus: Kr,
          preferredX: bK(sr, Kr)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(aK))
      }
      onFrame(rr) {
        if (this.releaseLostField()) return;
        const Lr = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(rr) : (0, mr.i)(Lr) && this.padInput.onHiddenFrame(rr, Lr)
      }
      releaseLostField() {
        const rr = this.ownedField;
        return !(null === rr || rr.isConnected && document.activeElement === rr) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: rr
        } = this.state;
        rr && (null === this.savedInputMode ? rr.removeAttribute("inputmode") : rr.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var EK = tr(10210),
      YK = tr(4099);
    const FK = new Map(ms.map((rr => {
        let {
          command: Lr,
          action: tr
        } = rr;
        return [Lr, tr]
      }))),
      iK = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      nK = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        dC: "controller:keyboardTargetBookTitle"
      },
      DK = rr => {
        const Lr = (() => {
          const [, rr] = (0, Jr.useReducer)((rr => rr + 1), 0);
          return rr
        })();
        (0, Jr.useEffect)((() => {
          if (!rr) return;
          const tr = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const sr of tr) rr.addEventListener(sr, Lr);
          document.addEventListener("selectionchange", Lr);
          const pr = new MutationObserver(Lr);
          return pr.observe(rr, {
            attributeFilter: ["placeholder"]
          }), () => {
            pr.disconnect();
            for (const pr of tr) rr.removeEventListener(pr, Lr);
            document.removeEventListener("selectionchange", Lr)
          }
        }), [rr, Lr])
      },
      TK = rr => {
        rr.preventDefault()
      },
      JK = rr => {
        "mouse" !== rr.pointerType && rr.preventDefault()
      },
      WK = () => {
        var rr;
        const {
          t: Lr
        } = (0, sr.z)(), tr = (() => {
          const [rr, Lr] = (0, Jr.useState)(HK.getState());
          return (0, Jr.useEffect)((() => HK.subscribe((() => {
            Lr(HK.getState())
          }))), []), rr
        })(), pr = (0, qr.B)(), Kr = (0, Jr.useRef)(null);
        (0, yr.m)(), (0, qr.D)(), (0, Jr.useEffect)((() => {
          const rr = HK.install(),
            Lr = null;
          return () => {
            rr(), null === Lr || void 0 === Lr || Lr()
          }
        }), []);
        const Cr = (0, EK.o)(),
          br = tr.visible && "chat" === tr.kind ? tr.target : null;
        DK(br);
        const kr = null !== (rr = null === br || void 0 === br ? void 0 : br.value) && void 0 !== rr ? rr : "",
          Sr = (0, BK.c)(kr, kr.startsWith("/") ? (0, YK.d)() : [], BK.f.length),
          Nr = kr.startsWith("/"),
          Br = Nr ? BK.f.map(((rr, Lr) => {
            var tr;
            return null !== (tr = Sr[Lr]) && void 0 !== tr ? tr : ""
          })) : Cr;
        if ((0, Jr.useEffect)((() => {
            HK.editor.setPhraseRow(Br, Nr)
          })), (0, Jr.useEffect)((() => {
            const rr = Kr.current;
            if (rr) return rr.addEventListener("touchstart", TK, {
              passive: !1
            }), () => {
              rr.removeEventListener("touchstart", TK)
            }
          }), [tr.visible]), !tr.visible) return null;
        const ar = ZK(tr),
          er = CK(ar),
          Zr = rr => "char" === rr.type ? yK(rr.char, tr.page, tr.shift) : "phrase" === rr.type ? Br[rr.phraseIndex] : (rr => {
            switch (rr) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === tr.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return iK[pK(tr.page, tr.accentsFirst)[rr]];
              case "space":
                return Lr("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Lr("chat" === tr.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(rr.command),
          vr = rr => {
            HK.editor.pressKey(rr)
          };
        return (0, or.jsxs)("div", {
          ref: Kr,
          className: Pr()(Et.o, "top" === tr.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: tr.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": ar.length,
            "--pad-keyboard-height": `${tr.maxHeightPx}px`
          },
          onPointerDown: JK,
          onMouseDown: TK,
          children: [(0, or.jsx)(PK, {
            target: tr.target,
            label: tr.kind ? Lr(nK[tr.kind]) : tr.target.placeholder || Lr("controller:keyboardTargetText")
          }), (0, or.jsx)("div", {
            className: "PadKeyboardRows",
            children: ar.map(((rr, Lr) => (0, or.jsx)("div", {
              className: Pr()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === rr[0].type
              }),
              children: rr.map(((rr, sr) => {
                const Kr = pr && tr.focus.row === Lr && tr.focus.col === sr,
                  Cr = "command" === rr.type ? FK.get(rr.command) : void 0;
                return (0, or.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: rr.width / er * 100 + "%"
                  },
                  children: (0, or.jsxs)("div", {
                    className: Pr()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Kr,
                      PadKeyboardKeyCommand: "command" === rr.type,
                      PadKeyboardKeyPhrase: "phrase" === rr.type,
                      PadKeyboardKeyActive: "command" === rr.type && "shift" === rr.command && "off" !== tr.shift,
                      PadKeyboardKeySubmit: "command" === rr.type && "submit" === rr.command
                    }),
                    role: "button",
                    onClick: () => {
                      vr({
                        row: Lr,
                        col: sr
                      })
                    },
                    onTouchEnd: rr => {
                      var tr, pr;
                      rr.preventDefault(), tr = rr.changedTouches[0], pr = rr.currentTarget.getBoundingClientRect(), tr && tr.clientX >= pr.left && tr.clientX <= pr.right && tr.clientY >= pr.top && tr.clientY <= pr.bottom && vr({
                        row: Lr,
                        col: sr
                      })
                    },
                    children: [(0, or.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Zr(rr)
                    }), pr && Cr && (0, or.jsx)(fs, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Rr.h)(Cr)
                    })]
                  })
                }, sr)
              }))
            }, Lr)))
          })]
        })
      },
      PK = rr => {
        let {
          target: Lr,
          label: tr
        } = rr;
        DK(Lr);
        const pr = (0, Jr.useRef)(null),
          sr = (0, Jr.useRef)(null),
          Kr = Lr instanceof HTMLTextAreaElement;
        (0, Jr.useLayoutEffect)((() => {
          const rr = pr.current,
            Lr = sr.current;
          Kr ? rr.scrollTop = Lr.offsetTop - rr.clientHeight / 2 : rr.scrollLeft = Lr.offsetLeft - rr.clientWidth / 2
        }));
        const {
          value: Cr,
          start: br,
          end: kr
        } = (0, mr.t)(Lr), Sr = "password" === Lr.type ? "\u2022".repeat(Cr.length) : Cr;
        return (0, or.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, or.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: tr
          }), (0, or.jsxs)("div", {
            ref: pr,
            className: Pr()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Kr
            }),
            children: [(0, or.jsx)("span", {
              children: Sr.slice(0, br)
            }), (0, or.jsx)("span", {
              ref: sr,
              className: "PadKeyboardCaret"
            }), br !== kr && (0, or.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Sr.slice(br, kr)
            }), (0, or.jsx)("span", {
              children: Sr.slice(kr)
            }), 0 === Sr.length && Lr.placeholder && Lr.placeholder !== tr && (0, or.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Lr.placeholder
            })]
          })]
        })
      };
    var oK = tr(1622),
      OK = tr(4987);
    const AK = function() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        return Lr.map(Rr.h)
      },
      dK = (rr, Lr) => {
        const tr = Mt(rr);
        return tr ? [{
          glyphs: [tr],
          labelKey: Lr
        }] : []
      },
      IK = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      XK = "--pad-hint-bar-clearance",
      MK = "[data-pad-hint-bar-avoid]",
      hK = rr => {
        const Lr = [];
        for (const tr of rr)(0, zr.p)(tr) && Lr.push(tr.getBoundingClientRect());
        return Lr
      },
      mK = rr => {
        if (!rr) return null;
        const Lr = Np(),
          tr = Lr ? hK(((rr, Lr) => {
            const tr = rr.closest(MK);
            return tr ? [tr] : ("popup" === Lr ? document : rr).querySelectorAll(MK)
          })(Lr.root, Lr.layer.kind)) : [],
          pr = !Lr || Lr.root.hasAttribute("data-pad-shows-hud");
        if (((0, OK.g)(null === Lr || void 0 === Lr ? void 0 : Lr.layer.kind, (0, OK.j)()) || pr) && tr.push(...hK(document.querySelectorAll(IK.join(",")))), 0 === tr.length) return null;
        const {
          width: sr,
          height: Kr
        } = rr.getBoundingClientRect(), Cr = window.innerHeight - 8, br = (0, OK.m)(Cr, {
          width: sr,
          height: Kr
        }, window.innerWidth / 2, tr, 8);
        return br === Cr ? null : Math.round(window.innerHeight - br)
      },
      GK = rr => {
        const Lr = document.documentElement.style,
          tr = rr ? `${Math.round(window.innerHeight-rr.getBoundingClientRect().top)}px` : "";
        Lr.getPropertyValue(XK) !== tr && (tr ? Lr.setProperty(XK, tr) : Lr.removeProperty(XK))
      },
      QK = () => {
        const {
          t: rr
        } = (0, sr.z)(), {
          hideButtonHints: Lr
        } = (0, yr.m)(), tr = (0, qr.B)(), [pr, Kr] = (0, Jr.useState)(!1), [Cr, Sr] = (0, Jr.useState)([]), [ar, er] = (0, Jr.useState)(null), Zr = (0, Jr.useRef)(null), vr = (0, Jr.useRef)(null);
        (0, vs.d)(jK.c, (rr => {
          Kr(rr)
        })), (0, vs.d)(OK.k, (() => {
          var rr;
          null === (rr = vr.current) || void 0 === rr || rr.call(vr)
        }));
        const wr = tr && !Lr && !pr;
        return (0, Jr.useEffect)((() => {
          if (!wr) return;
          let rr = null;
          const Lr = () => {
            const Lr = (() => {
                var rr;
                const Lr = Nr.b.getActiveConsumerName(),
                  tr = (0, OK.f)();
                if (tr) {
                  const rr = (0, Rr.h)(tr),
                    Lr = "emoteWheel" === tr && "wheel" === (0, yr.e)().emoteButton || !(0, Br.P)(Nr.b.getLastFrame().values, rr) ? {
                      glyphs: AK("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [rr],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Rr.t)(rr)],
                    labelKey: "controller:wheelChoose"
                  }, Lr, {
                    glyphs: AK("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const pr = Np();
                if (!pr || "focus" !== Lr && "cursor" !== Lr) return (0, OK.c)(Rr.h);
                const sr = [],
                  Kr = {
                    glyphs: AK("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Cr = (0, Xr.x)(pr.root),
                  br = Cr ? !(0, zr.s)(Cr) : Boolean(pr.layer.close),
                  Sr = !Cr && pr.layer.closeLabelKey ? pr.layer.closeLabelKey : Kr.labelKey,
                  qr = br ? [{
                    ...Kr,
                    labelKey: Sr
                  }] : [],
                  ar = it(pr.layer.kind) ? [{
                    glyphs: AK("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Lr) return sr.push({
                  glyphs: AK("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), sr.push({
                  glyphs: AK("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), sr.push(...qr), sr.push(...ar), sr.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Hp() && sr.push({
                  glyphs: AK("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), sr;
                const er = Ls.getFocused();
                er && (0, np.d)(er) ? sr.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : er && (0, Xr.F)(er) ? sr.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : sr.push({
                  glyphs: AK("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Zr = er ? null === (rr = yt(er)) || void 0 === rr ? void 0 : rr.dataset.padSecondary : void 0;
                Zr && sr.push({
                  glyphs: AK("menuSecondary"),
                  labelKey: Zr
                }), sr.push(...null !== er && void 0 !== er && er.closest("[data-pad-friends-column]") ? [Kr] : qr), sr.push(...ar);
                const vr = "home" === pr.layer.kind;
                Gt(pr.root) || !Wt(pr.root) && !Qt(pr) ? vr && sr.push({
                  glyphs: AK("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : sr.push({
                  glyphs: AK("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), vr && (sr.push(...dK("inventory", "controller:menusFriends")), Zr || sr.push({
                  glyphs: AK("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), sr.push(...dK("pause", "controller:menusSettings")), sr.push(...dK("leaderboard", "controller:menusNotifications")));
                const wr = kr.d.get("openEverythingMenuName");
                return "inGame" === kr.d.get("gameState") && "popup" !== pr.layer.kind && null !== wr && ((0, kt.k)(wr) ? sr.push(...dK("leaderboard", "controller:menusClose")) : wr !== bt.o.LOBBY_LEADERBOARD && sr.push(...dK("leaderboard", "controller:menusLobby"))), sr.push({
                  glyphs: AK("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), sr
              })(),
              tr = mK(Zr.current),
              pr = ((rr, Lr) => `${rr.map((rr=>`${rr.glyphs.join("+")}:${rr.labelKey}`)).join("|")}@${Lr}`)(Lr, tr);
            pr !== rr && (rr = pr, (0, br.unstable_batchedUpdates)((() => {
              Sr(Lr), er(tr)
            }))), GK(Zr.current)
          };
          Lr(), vr.current = Lr;
          const tr = requestAnimationFrame(Lr),
            pr = setInterval(Lr, 150);
          return () => {
            vr.current = null, cancelAnimationFrame(tr), clearInterval(pr), GK(null)
          }
        }), [wr]), (0, Jr.useLayoutEffect)((() => {
          if (!wr) return;
          if (0 === Cr.length) return void GK(null);
          const rr = mK(Zr.current);
          rr === ar ? GK(Zr.current) : er(rr)
        }), [wr, Cr, ar]), wr && 0 !== Cr.length ? (0, or.jsx)("div", {
          ref: Zr,
          className: "PadButtonHintBar SmallTextBold",
          style: null === ar ? void 0 : {
            bottom: ar
          },
          "aria-hidden": !0,
          children: Cr.map((Lr => (0, or.jsxs)("div", {
            className: "PadButtonHint",
            children: [Lr.glyphs.map((rr => (0, or.jsx)(fs, {
              glyph: rr,
              className: "PadButtonHintGlyph"
            }, rr))), (0, or.jsx)("span", {
              children: rr(Lr.labelKey)
            })]
          }, Lr.labelKey)))
        }) : null
      };
    var VK = tr(2003);
    const zK = [zr.c, "label", "[data-pad-slider]"].join(","),
      UK = "data-pad-cursor-probe",
      rC = rr => {
        var Lr;
        const tr = (rr => {
          const Lr = [];
          for (let pr = rr; pr && pr !== document.body && pr !== document.documentElement && (Lr.push(pr), !(Lr.length > 8)); pr = pr.parentElement);
          const tr = document.documentElement.classList.contains(qr.s) ? Lr[Lr.length - 1] : void 0;
          null === tr || void 0 === tr || tr.setAttribute(UK, "");
          try {
            return Lr.map((rr => ({
              element: rr,
              cursor: getComputedStyle(rr).cursor
            })))
          } finally {
            null === tr || void 0 === tr || tr.removeAttribute(UK)
          }
        })(rr);
        if ("pointer" !== (null === (Lr = tr[0]) || void 0 === Lr ? void 0 : Lr.cursor)) return null;
        let pr = 0;
        for (; pr + 1 < tr.length && "pointer" === tr[pr + 1].cursor;) pr++;
        return tr[pr].element
      },
      LC = (rr, Lr, tr, pr) => {
        const sr = pr.root.contains(rr) ? pr.root : null;
        for (let Kr = rr; Kr && Kr !== document.body && Kr !== document.documentElement; Kr = Kr.parentElement) {
          if (Kr instanceof HTMLElement && ur(Kr, Lr) && ir(Kr, Lr, tr)) return Kr;
          if (Kr === sr) break
        }
        return "home" === pr.layer.kind || "gamePage" === pr.layer.kind ? ((rr, Lr) => {
          const tr = document.scrollingElement;
          return tr instanceof HTMLElement && ![document.documentElement, document.body].some((Lr => {
            const tr = getComputedStyle(Lr),
              pr = "y" === rr ? tr.overflowY : tr.overflowX;
            return "hidden" === pr || "clip" === pr
          })) && ir(tr, rr, Lr) ? tr : null
        })(Lr, tr) : null
      };
    const tC = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, ar.d)(Br.A), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const rr = Nr.b.register({
              name: "cursor",
              isActive: () => "cursor" === Ep(),
              onFrame: rr => {
                this.onFrame(rr)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: rr => (0, Nr.c)(rr) || rr === (0, Rr.h)("menuConfirm") && (0, Xr.G)((0, qr.b)())
            }),
            Lr = (0, pp.l)((rr => {
              const Lr = rr.getRoot();
              Lr && this.layerPoints.delete(Lr), Lr === this.layerRoot && (this.layerRoot = null)
            })),
            tr = Sr.l.subscribe("appManagerUpdated|activeInputDevice", (rr => {
              "gamepad" !== rr && this.active && !this.hidden && this.hide()
            }));
          return () => {
            rr(), Lr(), Sr.l.unsubscribe(tr), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, qr.h)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.qN()
        }
        activate(rr) {
          this.active = !0, this.hidden = !1;
          const Lr = cp();
          !Lr || Lr.root && Lr.root !== rr.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(rr), this.jumpTo(Lr.point))
        }
        jumpTo(rr) {
          this.state = {
            x: rr.x,
            y: rr.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.qN())
        }
        onFrame(rr) {
          const Lr = Np();
          if (!Lr) return;
          if (this.active || this.activate(Lr), this.followPage(Lr)) return;
          this.followLayer(Lr);
          const tr = rr.wokeDevice ? (0, qr.b)() : null;
          if (tr && this.jumpTo(tr), !(0, qr.h)()) return void this.hide();
          const pr = (0, Rr.h)("menuToggleCursor");
          if (rr.wasPressed(pr)) return Nr.b.consumeButton(pr), void gp(this.getHandoff(null));
          if (this.handBackToFocus(rr)) return;
          const sr = (0, Rr.h)("menuConfirm"),
            Kr = (0, Rr.h)("menuSecondary");
          if (rr.wasPressed((0, Rr.h)("menuBack"))) return (0, Xr.m)(Lr.root) || (0, Xr.g)(Lr.root) || yp(), void this.qN();
          if (Ut(null, rr, Lr)) return rr.wasReleased(sr) && this.press && (this.updateHit(!1), this.updateConfirm(rr, sr)), void this.qN();
          if (document.pointerLockElement) return void this.hide();
          const Cr = Yp() ? {
              x: 0,
              y: 0
            } : (rr => {
              const Lr = (rr, Lr) => (rr ? 1 : 0) - (Lr ? 1 : 0);
              return {
                x: Lr(rr.isHeld("Right"), rr.isHeld("Left")),
                y: Lr(rr.isHeld("Down"), rr.isHeld("Up"))
              }
            })(rr),
            br = (0, yr.e)().moveDeadzone,
            kr = ((rr, Lr) => {
              const tr = (0, Br.m)(rr, xr(Lr));
              return Math.hypot(tr.x, tr.y)
            })(rr.leftStick, br) > 0 || 0 !== Cr.x || 0 !== Cr.y;
          if (this.hidden) {
            const Lr = rr.wasPressed(sr),
              tr = rr.wasPressed(Kr);
            if (!kr && !cr(rr.rightStick) && !Lr && !tr && !rr.wokeDevice) return void this.qN();
            if (this.hidden = !1, this.updateHit(!1), Lr || tr) return Lr && (this.press = {
              kind: "ignored"
            }, rr.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.qN()
          }
          this.movePendingPageStart(kr);
          const Sr = this.getPoint();
          this.state = gr(this.state, {
            stick: rr.leftStick,
            moveDeadzone: br,
            dpad: Cr,
            dtMs: rr.dtMs,
            cursorSpeedPercent: (0, yr.e)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const ar = this.state.x !== Sr.x || this.state.y !== Sr.y,
            er = [sr, Kr].some((Lr => rr.wasPressed(Lr) || rr.wasReleased(Lr)));
          (ar || er || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(ar), this.updateConfirm(rr, sr), this.updateSecondary(rr, Kr), this.updateScroll(rr, Lr), this.qN()
        }
        followPage(rr) {
          const Lr = "home" === rr.layer.kind || "gamePage" === rr.layer.kind,
            tr = this.page;
          if (this.page = Lr ? {
              key: (0, pp.q)(rr.layer),
              root: rr.root
            } : null, !this.page || !tr || tr.root !== rr.root || tr.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(rr), "hybrid" === jp()) return vp = null, ep = null, wp.lock(), !0;
          const {
            key: pr
          } = this.page;
          return this.pendingPageStart = {
            root: rr.root,
            key: pr,
            returning: Ls.notePageEnteredByCursor(pr),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(rr) {
          const Lr = this.pendingPageStart;
          if (!Lr) return;
          if (rr || Lr.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const tr = Lr.returning ? Ls.recallStop(Lr.root, Lr.key) : null;
          if (!tr && Lr.returning && performance.now() - Lr.enteredAtMs < 1e3) return;
          const pr = null !== tr && void 0 !== tr ? tr : Ls.pickInitial(Lr.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Lr.enteredAtMs
          });
          pr && (this.pendingPageStart = null, this.jumpTo((0, Xr.A)(pr)))
        }
        setLayer(rr) {
          this.layerRoot = rr.root, this.layerOrder = rr.order
        }
        followLayer(rr) {
          var Lr;
          if (rr.root === this.layerRoot) return;
          null !== (Lr = this.layerRoot) && void 0 !== Lr && Lr.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const tr = this.layerPoints.get(rr.root),
            pr = tr && rr.order <= this.layerOrder ? tr : Ls.getLayerStartPoint(rr.root);
          this.setLayer(rr), this.jumpTo(pr)
        }
        getHandoff(rr) {
          var Lr;
          return {
            point: this.getPoint(),
            element: null !== (Lr = this.interactive) && void 0 !== Lr ? Lr : this.findDraggedSliderNearby(),
            direction: rr
          }
        }
        findDraggedSliderNearby() {
          const rr = this.draggedSlider;
          if (null === rr || void 0 === rr || !rr.isConnected) return null;
          const Lr = rr.getBoundingClientRect(),
            {
              y: tr
            } = this.getPoint();
          return tr >= Lr.top - 40 && tr <= Lr.bottom + 40 ? rr : null
        }
        handBackToFocus(rr) {
          if (!Yp()) return !1;
          const Lr = Br.G.find((Lr => rr.wasPressed(Lr)));
          return !!Lr && (tr = this.getHandoff(Lr), vp = Bp(tr), ep = null, wp.lock(), Nr.b.handOffHeldInput(), !0);
          var tr
        }
        getAssistContext() {
          const rr = this.interactive;
          if (null === rr || void 0 === rr || !rr.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Lr = rr.getBoundingClientRect();
          if (Lr.width > .4 * window.innerWidth || Lr.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const tr = (0, yr.e)().cursorMagnetism && !(0, VK.d)(rr) && !rr.closest("[data-pad-slider]"),
            pr = this.magnet && this.magnet !== rr && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Lr;
          return {
            overInteractive: !0,
            magnetTarget: tr ? {
              x: pr.left + pr.width / 2,
              y: pr.top + pr.height / 2
            } : null
          }
        }
        updateHit(rr) {
          this.lastHitTestMs = performance.now();
          const Lr = this.getPoint(),
            tr = document.elementFromPoint(Lr.x, Lr.y),
            pr = tr && !(0, Zr.s)(tr) && (rr => {
              var Lr;
              const tr = Np();
              return !(tr && !tr.root.contains(rr) && !rr.closest(".tooltip-container")) || !(null !== (Lr = document.getElementById("root")) && void 0 !== Lr && Lr.contains(rr))
            })(tr) ? tr : null;
          if (pr !== this.hit) return (0, Xr.t)(this.hit, pr, Lr), this.hit = pr, void this.setInteractive(pr ? (rr => {
            const Lr = rr.closest(zK);
            if (Lr) {
              var tr, pr;
              const rr = null !== (tr = null === (pr = Lr.parentElement) || void 0 === pr ? void 0 : pr.closest("[data-pad-focusable]")) && void 0 !== tr ? tr : Lr;
              return (0, zr.s)(rr) ? {
                element: null,
                magnet: null
              } : {
                element: rr,
                magnet: Lr
              }
            }
            const sr = rC(rr);
            return {
              element: sr,
              magnet: sr
            }
          })(pr) : {
            element: null,
            magnet: null
          });
          rr && pr && (0, Xr.t)(pr, pr, Lr)
        }
        setInteractive(rr) {
          let {
            element: Lr,
            magnet: tr
          } = rr;
          this.interactive = Lr, this.magnet = tr
        }
        clearHover() {
          this.hit && (0, Xr.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const rr = this.hit;
          if (!rr || (0, Xr.F)(rr)) return {
            kind: "ignored"
          };
          const Lr = (0, np.d)(rr),
            tr = rr.closest("[data-pad-slider]");
          return Lr && tr ? {
            kind: "slider",
            slider: tr,
            adjuster: Lr
          } : ((0, Xr.u)(rr, this.getPoint()), {
            kind: "pointer",
            target: rr
          })
        }
        applySliderFraction(rr) {
          var Lr;
          const tr = rr.slider.getBoundingClientRect(),
            pr = tr.height > tr.width,
            sr = null === (Lr = rr.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Lr ? void 0 : Lr.getBoundingClientRect(),
            Kr = sr ? pr ? sr.height : sr.width : 0,
            Cr = (pr ? tr.height : tr.width) - Kr;
          if (Cr <= 0) return;
          const br = pr ? tr.bottom - Kr / 2 - this.state.y : this.state.x - tr.left - Kr / 2;
          rr.adjuster.setFraction(Math.max(0, Math.min(1, br / Cr)))
        }
        updateConfirm(rr, Lr) {
          rr.wasPressed(Lr) && (this.press = rr.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const tr = this.press;
          if (!tr) return;
          if (rr.isHeld(Lr)) return "slider" === tr.kind && this.applySliderFraction(tr), void this.updateRepeat();
          this.press = null;
          const pr = this.repeated;
          if (this.endRepeat(), !rr.wasReleased(Lr)) return void this.endPressWithoutClick(tr);
          const sr = this.getPoint(),
            Kr = this.hit;
          if ("slider" === tr.kind && tr.adjuster.endDrag(), "pointer" === tr.kind) {
            const rr = null !== Kr && void 0 !== Kr ? Kr : tr.target.isConnected ? tr.target : null;
            rr && (0, Xr.w)(rr, sr);
            const Lr = Kr && tr.target.isConnected && !pr ? ((rr, Lr) => {
              for (let tr = rr; tr; tr = tr.parentElement)
                if (tr.contains(Lr)) return tr;
              return null
            })(tr.target, Kr) : null;
            Lr && (Ls.noteCursorActivation(Lr), (0, Zr.h)(Lr, new MouseEvent("click", (0, Xr.R)(sr, 0, 0))), (0, Xr.j)(Lr), (0, Xr.N)(Lr) && (0, Xr.J)(Lr))
          }
        }
        beginRepeat() {
          var rr, Lr, tr;
          const pr = null !== (rr = null === (Lr = this.hit) || void 0 === Lr ? void 0 : Lr.closest("[data-pad-repeat]")) && void 0 !== rr ? rr : null;
          this.repeatStop = pr, this.repeatKey = null !== (tr = null === pr || void 0 === pr ? void 0 : pr.getAttribute("data-pad-repeat")) && void 0 !== tr ? tr : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const rr = this.repeatStop;
          if (!rr) return;
          const Lr = this.hit;
          rr.isConnected && !(0, zr.s)(rr) && rr.getAttribute("data-pad-repeat") === this.repeatKey && Lr && rr.contains(Lr) ? rr.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ls.noteCursorActivation(rr), (0, Zr.h)(rr, new MouseEvent("click", (0, Xr.R)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(rr) {
          "slider" === rr.kind && rr.adjuster.endDrag(), "pointer" === rr.kind && rr.target.isConnected && (0, Xr.w)(rr.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(rr, Lr) {
          rr.wasPressed(Lr) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !rr.isHeld(Lr) && (this.secondaryArmed = !1, rr.wasReleased(Lr) && this.hit && (0, Xr.q)(this.hit, this.getPoint(), 2))
        }
        updateScroll(rr, Lr) {
          const tr = lr(rr.rightStick, rr.dtMs);
          if (0 === tr.x && 0 === tr.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + tr.x,
            y: this.scrollRemainder.y + tr.y
          };
          const pr = Math.trunc(this.scrollRemainder.x),
            sr = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - pr,
            y: this.scrollRemainder.y - sr
          };
          const Kr = this.hit;
          if (!Kr) return;
          let Cr = !1;
          if (0 !== sr) {
            const rr = LC(Kr, "y", sr > 0 ? 1 : -1, Lr);
            rr && (rr.scrollBy({
              top: sr,
              behavior: "instant"
            }), Cr = !0)
          }
          if (0 !== pr) {
            const rr = LC(Kr, "x", pr > 0 ? 1 : -1, Lr);
            rr && (rr.scrollBy({
              left: pr,
              behavior: "instant"
            }), Cr = !0)
          }
          Cr && (this.lastHitTestMs = -1 / 0)
        }
        qN() {
          hr.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      pC = () => {
        const rr = (0, Jr.useMemo)((() => new dr), []),
          Lr = (0, qr.B)();
        return (0, Jr.useEffect)((() => {
          if (!Lr) return;
          let tr = 0,
            pr = {
              of: null,
              atMs: 0,
              list: []
            };
          const sr = document.getElementsByClassName(Fp),
            Kr = rr => {
              for (const Lr of [...sr]) Lr !== rr && Lr.classList.remove(Fp)
            },
            Cr = () => {
              var Lr;
              tr = requestAnimationFrame(Cr);
              const sr = (() => {
                const rr = Ls.getFocused();
                if (Ls.isActive() && null !== rr && void 0 !== rr && rr.isConnected) return rr;
                const Lr = tC.getHighlighted();
                return null !== Lr && void 0 !== Lr && Lr.isConnected ? Lr : null
              })();
              Kr(sr), sr && !sr.classList.contains(Fp) && sr.classList.add(Fp);
              const br = null !== (Lr = null === sr || void 0 === sr ? void 0 : sr.closest("[data-pad-reticle-box]")) && void 0 !== Lr ? Lr : sr;
              rr.show(br ? ((rr, Lr) => {
                let tr = rr.left,
                  pr = rr.top,
                  sr = rr.right,
                  Kr = rr.bottom;
                for (const Cr of Lr) {
                  if (!Cr) continue;
                  const rr = Dr(Cr);
                  tr = Math.max(tr, rr.left), pr = Math.max(pr, rr.top), sr = Math.min(sr, rr.right), Kr = Math.min(Kr, rr.bottom)
                }
                return sr <= tr || Kr <= pr ? null : {
                  left: tr,
                  top: pr,
                  width: sr - tr,
                  height: Kr - pr
                }
              })(br.getBoundingClientRect(), (rr => {
                const Lr = performance.now();
                return (pr.of !== rr || Lr - pr.atMs > 500) && (pr = {
                  of: rr,
                  atMs: Lr,
                  list: [Hr(rr, "y"), Hr(rr, "x")]
                }), pr.list
              })(br)) : null)
            };
          return tr = requestAnimationFrame(Cr), () => {
            cancelAnimationFrame(tr), Kr(null), rr.hide()
          }
        }), [Lr, rr]), (0, or.jsx)(Ir, {
          placer: rr,
          className: "PadFocusRing"
        })
      },
      sC = (rr, Lr) => {
        rr.style.transform = `translate3d(${Lr.x}px, ${Lr.y}px, 0)`, rr.classList.toggle("Visible", Lr.visible), rr.classList.toggle("Pressed", Lr.pressed)
      },
      KC = () => {
        const rr = (0, Jr.useRef)(null);
        return (0, Jr.useEffect)((() => {
          const Lr = hr.subscribe((Lr => {
            rr.current && sC(rr.current, Lr)
          }));
          return rr.current && sC(rr.current, hr.get()), Lr
        }), []), (0, or.jsx)("div", {
          ref: rr,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, or.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      CC = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      bC = "PadOverThirdParty",
      kC = new Set(CC.map((rr => rr.id))),
      SC = () => {
        const rr = CC.map((rr => {
            let {
              id: Lr,
              find: tr,
              startSelectors: pr
            } = rr;
            return (0, pp.n)({
              id: Lr,
              kind: "popup",
              getRoot: () => {
                const rr = tr(),
                  Lr = rr ? ((rr, Lr) => {
                    var tr;
                    for (const pr of Lr) {
                      const Lr = rr.querySelector(pr);
                      if (Lr) return Lr
                    }
                    return null !== (tr = [...rr.querySelectorAll("button")].find((rr => !rr.matches(".fc-cta-consent")))) && void 0 !== tr ? tr : null
                  })(rr, pr) : null;
                if (rr && Lr && !Lr.hasAttribute("data-pad-default-focus")) {
                  for (const Lr of rr.querySelectorAll("[data-pad-default-focus]")) Lr.removeAttribute("data-pad-default-focus");
                  for (const Lr of rr.querySelectorAll("[data-pad-hint-bar-avoid]")) Lr.removeAttribute("data-pad-hint-bar-avoid");
                  Lr.setAttribute("data-pad-default-focus", ""), ((rr, Lr) => {
                    let tr = rr;
                    for (let pr = rr.parentElement; pr && Lr.contains(pr) && !(pr.getBoundingClientRect().height >= window.innerHeight / 2); pr = pr.parentElement) tr = pr;
                    return tr
                  })(Lr, rr).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return rr
              },
              close: null,
              memoryKey: null
            })
          })),
          Lr = document.documentElement,
          tr = Cr.g.onFrame((() => {
            const rr = (0, qr.h)() ? Np() : null,
              tr = !!rr && (pr = rr.layer, kC.has(pr.id));
            var pr;
            Lr.classList.contains(bC) !== tr && Lr.classList.toggle(bC, tr)
          }));
        return () => {
          for (const Lr of rr) Lr();
          tr(), Lr.classList.remove(bC)
        }
      },
      RC = "PadLargePointer",
      NC = () => {
        (0, Jr.useEffect)((() => {
          const rr = (0, Zr.m)(document.body),
            Lr = Ls.install(),
            tr = tC.install(),
            pr = SC();
          return () => {
            rr(), Lr(), tr(), pr()
          }
        }), []);
        const {
          largePointer: rr
        } = (0, yr.m)(), Lr = (0, oK.v)() && rr;
        return (0, Jr.useEffect)((() => {
          if (Lr) return document.documentElement.classList.add(RC), () => {
            document.documentElement.classList.remove(RC)
          }
        }), [Lr]), (0, br.createPortal)((0, or.jsxs)(or.Fragment, {
          children: [(0, or.jsx)(QK, {}), (0, or.jsx)(pC, {}), (0, or.jsx)(KC, {})]
        }), document.body)
      };
    var yC = tr(10216),
      qC = tr(10237),
      BC = tr(10228);
    tr(10242);
    const aC = (rr, Lr) => {
        const [tr, pr] = (0, Jr.useState)(!1), [sr, Kr] = (0, Jr.useState)(null), Cr = (0, Jr.useRef)(null), br = (0, Jr.useCallback)((rr => {
          Cr.current = rr, Kr(rr)
        }), []), kr = (0, Jr.useCallback)((() => {
          pr(!1), br(null)
        }), [br]), Rr = (0, Jr.useCallback)((() => {
          pr(!0)
        }), []), Nr = (0, Jr.useCallback)(((rr, Lr) => {
          br((0, BC.E)(rr, Lr, Cr.current))
        }), [br]);
        (0, Jr.useLayoutEffect)((() => (Lr(tr), (0, OK.r)(rr, tr), Sr.l.qN(OK.k), () => {
          Lr(!1), (0, OK.r)(rr, !1), Sr.l.qN(OK.k)
        })), [tr, rr, Lr]), (0, vs.d)("appManagerUpdated|activeInputDevice", (rr => {
          "gamepad" !== rr && kr()
        })), (0, vs.d)("appManagerUpdated|gameState", (rr => {
          "inGame" !== rr && kr()
        }));
        const yr = () => {
          (0, kt.s)() && kr()
        };
        return (0, vs.d)("appManagerUpdated|openEverythingMenuName", yr), (0, vs.d)("appManagerUpdated|openInGameMenuName", yr), {
          open: tr,
          picked: sr,
          pickedRef: Cr,
          show: Rr,
          aim: Nr,
          close: kr
        }
      },
      eC = rr => {
        let {
          className: Lr,
          slotCount: tr,
          picked: pr,
          slotLabel: sr,
          renderSlot: Kr,
          centre: Cr
        } = rr;
        const br = Array.from({
          length: tr
        }, ((rr, Lr) => Lr));
        return (0, or.jsx)("div", {
          className: Pr()("EmoteWheelOverlay PadRadialWheel", Lr),
          children: (0, or.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * BC.t + "rem",
              height: 2 * BC.t + "rem"
            },
            children: [(0, or.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${BC.o} ${BC.o}`,
              children: [br.map((rr => (0, or.jsx)("path", {
                d: (0, BC.u)(rr, tr, BC.i, BC.k, BC.l),
                className: Pr()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: rr === pr
                }),
                "aria-label": sr(rr)
              }, rr))), (0, or.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: BC.i,
                cy: BC.i,
                r: BC.l
              }), (0, or.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: BC.i,
                cy: BC.i,
                r: BC.k
              }), null !== pr && (0, or.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, BC.u)(pr, tr, BC.i, BC.k, BC.l)
              })]
            }), br.map((rr => {
              const Lr = (0, BC.z)(rr, tr);
              return (0, or.jsx)("div", {
                className: Pr()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: rr === pr
                }),
                style: {
                  left: `calc(50% + ${BC.e*Math.cos(Lr)}rem)`,
                  top: `calc(50% + ${BC.e*Math.sin(Lr)}rem)`
                },
                "aria-hidden": !0,
                children: Kr(rr)
              }, rr)
            })), (0, or.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Cr
            })]
          })
        })
      },
      ZC = BK.f.length,
      vC = () => {
        const {
          t: rr
        } = (0, sr.z)(), Lr = aC("chat", Ft.q), tr = (0, EK.o)();
        return (0, vs.d)(Ft.n, (() => {
          Lr.open || (0, yC.d)() || (0, qC.p)() || "inGame" !== kr.d.get("gameState") || (0, kt.s)() || !(0, Et.e)() || Lr.show()
        })), (0, vs.d)(Ft.g, (rr => {
          Lr.open && Lr.aim(rr, ZC)
        })), (0, vs.d)(Ft.k, (() => {
          var rr;
          if (!Lr.open) return;
          const pr = Lr.pickedRef.current;
          null !== pr ? BK.h.claim(performance.now()) && (Lr.close(), null === (rr = (0, Et.e)()) || void 0 === rr || rr.sendLine(tr[pr])) : Lr.close()
        })), (0, vs.d)(Ft.h, Lr.close), Lr.open ? (0, or.jsx)(eC, {
          className: "QuickChatWheel",
          slotCount: ZC,
          picked: Lr.picked,
          slotLabel: rr => tr[rr],
          renderSlot: rr => tr[rr],
          centre: null !== Lr.picked ? tr[Lr.picked] : rr("controller:quickChatPick")
        }) : null
      },
      wC = () => {
        const {
          t: rr
        } = (0, sr.z)(), Lr = aC("actionButton", qC.q), [tr, pr] = (0, Jr.useState)([]);
        if ((0, vs.d)(qC.l, (rr => {
            Lr.open || (0, yC.d)() || (0, Ft.c)() || "inGame" !== kr.d.get("gameState") || (0, kt.s)() || (pr(rr), Lr.show())
          })), (0, vs.d)(qC.e, (rr => {
            Lr.open && Lr.aim(rr, tr.length)
          })), (0, vs.d)(qC.i, (() => {
            if (!Lr.open) return;
            const rr = Lr.pickedRef.current;
            Lr.close(), null !== rr && Sr.l.qN(qC.o, tr[rr])
          })), (0, vs.d)(qC.f, Lr.close), !Lr.open) return null;
        const Kr = null !== Lr.picked ? tr[Lr.picked] : null;
        return (0, or.jsx)(eC, {
          className: "ActionWheel",
          slotCount: tr.length,
          picked: Lr.picked,
          slotLabel: Lr => {
            const pr = tr[Lr];
            return "reload" === pr.kind ? rr("controller:gameplayReload") : "customButton" === pr.kind ? pr.description || pr.icon : "touchButton" === pr.kind && "string" === typeof pr.label ? pr.label : ""
          },
          renderSlot: rr => (0, or.jsx)(Hs, {
            action: tr[rr]
          }),
          centre: Kr ? (0, or.jsx)(Hs, {
            action: Kr
          }) : rr("controller:actionWheelPick")
        })
      };
    var xC = tr(107);
    const jC = () => ((0, Jr.useEffect)((() => {
        var rr, Lr;
        const tr = (0, Zr.m)(document.getElementById("root")),
          pr = (0, qr.e)(),
          sr = (() => {
            const rr = [Sr.l.subscribe(ps.h, (() => {
                bs("blockBreak")
              })), Sr.l.subscribe("damagedByOtherPlayer", (() => {
                bs("damage")
              })), Sr.l.subscribe("yourAttackHit", (rr => {
                let {
                  hitSelf: Lr
                } = rr;
                Lr || bs("hit")
              }))],
              Lr = Cr.g.onActivePadChanged((rr => {
                rr && bs("connect")
              }));
            return () => {
              for (const Lr of rr) Sr.l.unsubscribe(Lr);
              Lr()
            }
          })(),
          Kr = (() => {
            const rr = new qs({
              getVisitId: ys.getVisitSessionId,
              peekVisitId: ys.peekVisitSessionId,
              readReportedVisitId: () => {
                const rr = Ns.l.getItem(Bs);
                return "string" === typeof rr ? rr : null
              },
              writeReportedVisitId: rr => {
                Ns.l.setItem(Bs, rr)
              },
              isPadActive: qr.h,
              getPadFamily: () => {
                var rr, Lr;
                return null !== (rr = null === (Lr = Cr.g.getActivePad()) || void 0 === Lr ? void 0 : Lr.family) && void 0 !== rr ? rr : null
              },
              canReport: Ss.isBloxdGa4Ready,
              getInputType: Rs.c,
              jN: Ss.logControllerUsedToGtag
            });
            let Lr = 0,
              tr = null;
            const pr = sr => {
                null === tr && ("notReady" !== rr.check(sr) || null !== tr || Lr >= 20 || (Lr++, tr = setTimeout((() => {
                  tr = null, pr(!1)
                }), 3e3)))
              },
              sr = Sr.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                pr(!0)
              })),
              Kr = (0, ys.onVisitStarted)((() => {
                Lr = 0, pr(!0)
              }));
            return () => {
              Sr.l.unsubscribe(sr), Kr(), null !== tr && clearTimeout(tr)
            }
          })(),
          br = Cr.g.onFrame(((rr, Lr, tr) => {
            const pr = (0, qr.o)(rr, tr);
            Nr.b.dispatch(rr, Lr, pr)
          }));
        let Rr = null !== (rr = null === (Lr = Cr.g.getActivePad()) || void 0 === Lr ? void 0 : Lr.family) && void 0 !== rr ? rr : null;
        const Br = Cr.g.onActivePadChanged((rr => {
            var Lr, tr;
            (Nr.b.reset(), (0, qr.t)(), Sr.l.qN(Cr.d, rr), (null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.family) && void 0 !== Lr ? Lr : null) !== Rr) && (Rr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.family) && void 0 !== tr ? tr : null, Sr.l.qN(yr.c, (0, yr.e)()));
            !rr && (0, qr.h)() && (0, qr.x)(kr.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          ar = () => {
            "visible" !== document.visibilityState && Nr.b.clear()
          },
          er = () => {
            Nr.b.clear()
          };
        document.addEventListener("visibilitychange", ar), window.addEventListener("blur", er), Cr.g.start(), (0, ks.m)();
        const vr = null;
        return () => {
          tr(), pr(), sr(), Kr(), br(), Br(), document.removeEventListener("visibilitychange", ar), window.removeEventListener("blur", er), Cr.g.stop(), null === vr || void 0 === vr || vr()
        }
      }), []), (0, or.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, or.jsx)(Ts, {}), (0, or.jsx)(Ms, {}), (0, or.jsx)(hs, {}), (0, or.jsx)(WK, {}), (0, or.jsx)(NC, {}), (0, or.jsx)(vC, {}), (0, or.jsx)(wC, {})]
      })),
      gC = () => xC.featureFlags.useControllerSupport ? (0, or.jsx)(jC, {}) : null;
    var cC = tr(9625),
      lC = tr(10244);
    const fC = new Set(ks.i),
      uC = rr => `${lC.q}${(0,yr.h)()}/${rr}`,
      HC = rr => {
        if (!(0, lC.m)(rr)) return null;
        const [Lr, tr] = rr.slice(lC.q.length).split("/");
        return (0, cC.e)(Lr) && fC.has(tr) ? (0, ks.e)(Lr, tr) : null
      };
    var EC = tr(10249);
    const YC = () => {
        const {
          t: rr
        } = (0, sr.z)(), Lr = (0, qr.B)(), {
          gameState: tr,
          isUiHidden: pr
        } = (0, kr.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: Kr,
          sneakMode: Cr
        } = (0, yr.m)(), [br, Sr] = (0, Jr.useState)(EC.c);
        return (0, vs.d)(Ds.s, Sr), Lr && !pr && "inGame" === tr && br ? (0, or.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Kr && (0, or.jsx)(fs, {
            glyph: (0, Rr.h)("toggle" === Cr ? "sneak" : "sneakToggle")
          }), (0, or.jsx)("span", {
            children: rr("controller:gameplaySneaking")
          })]
        }) : null
      },
      FC = 12,
      iC = rr => {
        let {
          trigger: Lr,
          className: tr,
          children: pr
        } = rr;
        const sr = (0, Jr.useRef)(null);
        return (0, Jr.useEffect)((() => {
          let rr = 0;
          const tr = Hr(Lr, "y"),
            pr = () => {
              rr = requestAnimationFrame(pr);
              const Kr = sr.current;
              if (!Kr || null === Lr || void 0 === Lr || !Lr.isConnected) return;
              const {
                left: Cr,
                top: br
              } = function(rr, Lr, tr) {
                let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Kr = rr.left + rr.width / 2,
                  Cr = Math.max(FC, tr.width - FC - Lr.width),
                  br = Math.min(Math.max(Kr - Lr.width / 2, FC), Cr),
                  kr = tr.height - pr;
                let Sr = 0,
                  Rr = kr;
                if (sr) {
                  const rr = Math.max(0, sr.top),
                    pr = Math.min(kr, sr.bottom);
                  pr - rr >= Math.max(tr.height / 2, Lr.height + 24) && (Sr = rr, Rr = pr)
                }
                const Nr = rr.top + rr.height / 2 < (Sr + Rr) / 2 ? Rr - FC - Lr.height : Sr + FC;
                return {
                  left: br,
                  top: Math.max(FC, Nr)
                }
              }(Lr.getBoundingClientRect(), {
                width: Kr.offsetWidth,
                height: Kr.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(XK)) || 0, null !== tr && void 0 !== tr && tr.isConnected ? tr.getBoundingClientRect() : null);
              Kr.style.transform = `translate3d(${Math.round(Cr)}px, ${Math.round(br)}px, 0)`, Kr.style.visibility = "visible"
            };
          return pr(), () => {
            cancelAnimationFrame(rr)
          }
        }), [Lr]), (0, or.jsx)("div", {
          ref: sr,
          className: tr,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: pr
        })
      };
    var nC = tr(1554),
      DC = tr(10252),
      TC = tr(1678),
      JC = tr(10259),
      WC = tr(10266);
    const PC = {
        shop: {
          icon: "cart-shopping",
          labelKey: "controller:menusShop"
        },
        tasks: {
          icon: "bars",
          labelKey: "controller:menusTasks"
        },
        invite: {
          icon: "user-plus",
          labelKey: "controller:menusInvite"
        },
        leave: {
          icon: "arrow-left",
          labelKey: "settingsMenu:exitGame"
        }
      },
      oC = () => {
        const {
          t: rr
        } = (0, sr.z)(), Lr = (0, qr.B)(), tr = (0, DC.d)(), pr = (0, ds.g)("_tasks"), Kr = (0, ds.g)("_availableLeaderboards");
        if (!Lr) return null;
        const Cr = (rr => {
          let {
            hasShop: Lr,
            hasTasksOrLeaderboards: tr,
            canInvite: pr
          } = rr;
          const sr = [];
          return Lr && sr.push("shop"), tr && sr.push("tasks"), pr && sr.push("invite"), sr.push("leave"), sr
        })({
          hasShop: tr,
          hasTasksOrLeaderboards: !(!pr && !Kr),
          canInvite: !!xC.featureFlags.canUseInviteLinks
        });
        return (0, or.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Cr.map((Lr => {
            const {
              icon: tr,
              labelKey: pr
            } = PC[Lr], sr = "leave" === Lr ? TC.F : TC.d;
            return (0, or.jsx)(sr, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (rr => {
                  switch (rr) {
                    case "shop":
                      return Sr.l.qN(WC.h), void kr.d.set({
                        openEverythingMenuName: bt.o.SHOP
                      });
                    case "tasks":
                      return void Sr.l.qN("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void Sr.l.qN("toggleMenu", "inviteLink");
                    case "leave":
                      (0, JC.e)()
                  }
                })(Lr)
              },
              children: (0, or.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, or.jsx)(nC.d, {
                  name: tr
                }), (0, or.jsx)("span", {
                  children: rr(pr)
                })]
              })
            }, Lr)
          }))
        })
      };
    var OC = tr(2309);
    const AC = Br.F,
      dC = ["forward", "backward", "left", "right", "sprint"],
      IC = rr => rr.ctrlKey || rr.altKey || "Alt" === rr.key || "ArrowUp" === rr.key || "ArrowDown" === rr.key || "Tab" === rr.code || "/" === rr.key || "Slash" === rr.code;
    class XC {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Br.$).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(rr) {
        this.armed = rr
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Lr ? !rr.repeat && this.swallowedKeys.delete(rr.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(rr.code),
          continues: !1
        } : "Escape" === rr.key || rr.repeat && !this.swallowedKeys.has(rr.code) ? {
          swallow: !1,
          continues: !1
        } : tr ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(rr.code), {
          swallow: !0,
          continues: (0, qr.f)(rr)
        })
      }
      onKeyUp(rr) {
        return this.swallowedKeys.delete(rr.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sr = (0, Br.w)(rr.values, this.previousHeld),
          Kr = null === tr ? -1 : (0, Br.q)(tr),
          Cr = Kr >= 0 && sr[Kr] && !this.previousHeld[Kr],
          br = sr.some(((rr, Lr) => rr && !this.previousHeld[Lr] && Lr !== Kr)),
          kr = Math.hypot(rr.leftStick.x, rr.leftStick.y) >= AC,
          Sr = Math.hypot(rr.rightStick.x, rr.rightStick.y) >= AC,
          Rr = kr && !this.leftStickWasPressed || Sr && !this.rightStickWasPressed;
        this.previousHeld = sr, this.leftStickWasPressed = kr, this.rightStickWasPressed = Sr;
        let Nr = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Nr = !0);
        const yr = !Lr && Cr && !pr,
          qr = !yr && this.armed && !Lr && (br || Rr);
        return (yr || qr) && (this.consumeNextFrame = !0, this.consumeAfterContinue = qr, Nr = !0), {
          continues: qr,
          back: yr,
          consumeHeld: Nr
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const MC = new Set([...OC.l, ...OC.z]),
      hC = rr => ((rr, Lr, tr) => {
        const pr = Object.keys(Lr).filter((pr => !tr.has(pr) && Lr[pr].includes(rr)));
        return pr.length > 0 && pr.every((rr => dC.includes(rr)))
      })(rr, OC.u, MC),
      mC = (rr, Lr, tr) => {
        const pr = new XC,
          sr = rr => {
            if (!rr.isTrusted) return;
            const {
              swallow: tr,
              continues: sr
            } = pr.onKeyDown(rr, !(0, qr.E)(rr) || (0, ts.i)() || (0, kt.s)(), hC(rr.code));
            tr && (rr.stopImmediatePropagation(), IC(rr) && rr.preventDefault()), sr && ((0, qr.x)("keyboardMouse"), Lr())
          },
          Kr = rr => {
            rr.isTrusted && pr.onKeyUp(rr) && (rr.stopImmediatePropagation(), IC(rr) && rr.preventDefault())
          },
          br = () => {
            pr.forgetKeys()
          };
        window.addEventListener("keydown", sr, !0), window.addEventListener("keyup", Kr, !0), window.addEventListener("blur", br);
        const kr = Cr.g.onFrame((rr => {
            const sr = Nr.b.getActiveConsumerName(),
              Kr = tr(),
              Cr = Kr ? (0, Rr.h)("menuBack") : null,
              br = null !== sr && "gameplay" !== sr,
              {
                continues: kr,
                back: Sr,
                consumeHeld: Br
              } = pr.onPadFrame(rr, br, Cr, (0, qr.k)(rr));
            if (Br) {
              const rr = (0, yr.e)().swapSticks ? "right" : "left";
              Nr.b.consumeAllHeld(pr.consumeLeavesMoveStick() ? rr : null)
            }
            Sr ? null === Kr || void 0 === Kr || Kr() : kr && Lr()
          })),
          Sr = (0, ts.l)(`pressToContinue:${rr}`, (() => pr.blocksGameplay()));
        return {
          setArmed: rr => {
            pr.setArmed(rr)
          },
          dispose: () => {
            window.removeEventListener("keydown", sr, !0), window.removeEventListener("keyup", Kr, !0), window.removeEventListener("blur", br), kr(), Sr()
          }
        }
      };
    var GC = tr(6259),
      QC = tr(4989),
      VC = tr(4672),
      zC = tr(9627);
    const UC = rr => {
        let {
          text: Lr
        } = rr;
        return (0, or.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Lr
        })
      },
      rb = rr => {
        let {
          label: Lr,
          hint: tr,
          options: pr,
          value: Kr,
          onChange: Cr
        } = rr;
        const {
          t: br
        } = (0, sr.z)();
        return (0, or.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, or.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, or.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, or.jsx)("div", {
                className: "SliderText",
                children: Lr
              }), tr && (0, or.jsx)("div", {
                className: "ControllerSettingsHint",
                children: tr
              })]
            }), (0, or.jsx)(VC.b, {
              options: pr.map((rr => ({
                label: "label" in rr ? rr.label : br(rr.labelKey),
                value: rr.value
              }))),
              value: Kr,
              onChange: rr => {
                Cr(rr.value)
              }
            })]
          })
        })
      },
      Lb = rr => {
        let {
          settingKey: Lr,
          label: tr,
          range: pr,
          format: sr
        } = rr;
        const Kr = (0, yr.m)();
        return (0, or.jsx)(GC.g, {
          name: tr,
          min: pr.min,
          max: pr.max,
          step: pr.step,
          padStep: pr.step,
          initValue: Kr[Lr],
          format: sr,
          onChange: rr => {
            (0, yr.k)({
              [Lr]: (0, zC.w)(rr, pr)
            })
          }
        })
      };
    var tb = tr(10268),
      pb = tr(10270);
    const sb = rr => rr instanceof DOMException && ("SecurityError" === rr.name || "NotAllowedError" === rr.name),
      Kb = rr => {
        const [Lr] = [...rr.controllers].sort(((rr, Lr) => pb.l[rr] - pb.l[Lr]));
        return pb.k[Lr]
      },
      Cb = rr => {
        (0, tb.d)().allowPhoneMotion().catch((Lr => {
          rr && sb(Lr) ? rr() : console.warn("Could not enable the motion sensor", Lr)
        }))
      },
      bb = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      kb = rr => {
        let {
          status: Lr
        } = rr;
        const {
          t: tr
        } = (0, sr.z)(), [pr, Kr] = (0, Jr.useState)(null), Cr = `${Lr.controllers.join(",")}|${Lr.phoneMotion}`;
        (0, Jr.useEffect)((() => {
          Kr(null)
        }), [Cr]);
        const br = () => {
          (0, tb.d)().connectController().then((rr => {
            Kr(rr > 0 ? "openFailed" : null)
          })).catch((rr => {
            sb(rr) ? Kr("needsClick") : console.warn("Could not connect motion controller", rr)
          }))
        };
        if (Lr.hidSupported) {
          let rr = tr("controller:settingsGyroConnectHint");
          return "needsClick" === pr ? rr = tr("controller:settingsGyroConnectNeedsClick") : "openFailed" === pr ? rr = tr("controller:settingsGyroOpenFailed") : Lr.controllers.length > 0 && (rr = tr("controller:settingsGyroConnected", {
            name: Kb(Lr)
          })), (0, or.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, or.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, or.jsx)("div", {
                className: "ControllerSettingsHint",
                children: rr
              }), (0, or.jsx)(TC.d, {
                onClick: br,
                children: tr("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Lr.phoneMotion) return (0, or.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, or.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === pr && (0, or.jsx)("div", {
              className: "ControllerSettingsHint",
              children: tr("controller:settingsGyroAllowNeedsTap")
            }), (0, or.jsx)(TC.d, {
              onClick: () => {
                Cb((() => {
                  Kr("needsTap")
                }))
              },
              children: tr("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const kr = bb[Lr.phoneMotion];
        return kr ? (0, or.jsx)("div", {
          className: "ControllerSettingsHint",
          children: tr(kr)
        }) : null
      },
      Sb = () => {
        const {
          t: rr
        } = (0, sr.z)(), Lr = (0, yr.m)(), tr = (0, tb.g)(), pr = (0, qr.D)(), Kr = !tr.hidSupported && tr.phoneSupported && !tr.padConnected, Cr = (tr.hidSupported || tr.phoneSupported) && !Kr, br = (0, Rr.h)("pause");
        return (0, or.jsxs)(or.Fragment, {
          children: [(0, or.jsx)(UC, {
            text: rr("controller:settingsGyro")
          }), Kr && (0, or.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr("controller:settingsGyroPhoneNeedsController")
          }), !Cr && !Kr && (0, or.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr(tr.hidBlocked || tr.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Cr && (0, or.jsx)(GC.c, {
            label: rr(tr.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Lr.gyroAiming,
            onClick: rr => {
              var Lr, tr;
              (0, yr.k)({
                gyroAiming: rr
              });
              const pr = null === (Lr = null === (tr = navigator.userActivation) || void 0 === tr ? void 0 : tr.isActive) || void 0 === Lr || Lr;
              if (!rr || !pr) return;
              const sr = (0, tb.d)(),
                Kr = sr.getStatus();
              Kr.hidSupported ? sr.connectControllerIfNoneGranted().catch((rr => {
                console.warn("Motion controller picker unavailable", rr)
              })) : "needsPermission" === Kr.phoneMotion && Cb()
            },
            circleInfoText: rr(tr.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Cr && tr.hidSupported && (0, or.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr("controller:settingsGyroSteamHint")
          }), Cr && Lr.gyroAiming && (0, or.jsxs)(or.Fragment, {
            children: [(0, or.jsx)(kb, {
              status: tr
            }), (0, or.jsx)(Lb, {
              settingKey: "gyroSensitivity",
              label: rr("controller:settingsGyroSensitivity"),
              range: zC.M,
              format: zC.F
            }), (0, or.jsx)(rb, {
              label: rr("controller:settingsGyroActivation"),
              hint: "aiming" === Lr.gyroActivation && (0, or.jsx)(QC.b, {
                text: rr("controller:settingsGyroAimingHint", {
                  button: QC.e
                }),
                glyph: (0, Rr.h)("use")
              }),
              options: zC.I,
              value: Lr.gyroActivation,
              onChange: rr => {
                (0, yr.k)({
                  gyroActivation: rr
                })
              }
            }), "button" === Lr.gyroActivation && (0, or.jsx)(rb, {
              label: rr("controller:settingsGyroButton"),
              hint: rr("controller:settingsGyroButtonHint"),
              options: zC.r.filter((rr => rr !== br || rr === Lr.gyroButton)).map((rr => ({
                label: ls(pr, rr),
                value: rr
              }))),
              value: Lr.gyroButton,
              onChange: rr => {
                (0, yr.k)({
                  gyroButton: rr
                })
              }
            })]
          })]
        })
      };
    var Rb = tr(2157);
    const Nb = () => {
      const {
        t: rr
      } = (0, sr.z)(), Lr = (0, yr.m)(), tr = (0, qr.D)();
      return (0, or.jsxs)(or.Fragment, {
        children: [(0, or.jsx)(UC, {
          text: rr("controller:settingsAccessibility")
        }), (0, or.jsx)(GC.c, {
          label: rr("controller:settingsSwapConfirmBack"),
          checked: (0, Rr.D)(Lr.swapConfirmBack, tr),
          onClick: rr => {
            (0, yr.k)({
              swapConfirmBack: rr === (0, Rr.D)(null, tr) ? null : rr
            }), Rb.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: rr("controller:settingsSwapConfirmBackInfo")
        }), (0, or.jsx)(rb, {
          label: rr("controller:settingsButtonRepeat"),
          hint: rr("controller:settingsButtonRepeatHint"),
          options: zC.q,
          value: Lr.buttonRepeat,
          onChange: rr => {
            (0, yr.k)({
              buttonRepeat: rr
            })
          }
        }), (0, or.jsx)(rb, {
          label: rr("controller:settingsTapHoldTime"),
          hint: rr("controller:settingsTapHoldTimeHint"),
          options: zC.rb,
          value: Lr.tapHoldTime,
          onChange: rr => {
            (0, yr.k)({
              tapHoldTime: rr
            })
          }
        }), (0, or.jsx)(rb, {
          label: rr("controller:settingsEmoteButton"),
          hint: rr("wheel" === Lr.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: zC.D,
          value: Lr.emoteButton,
          onChange: rr => {
            (0, yr.k)({
              emoteButton: rr
            })
          }
        }), (0, or.jsx)(rb, {
          label: rr("controller:settingsAttackMode"),
          hint: rr("toggle" === Lr.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: zC.n,
          value: Lr.attackMode,
          onChange: rr => {
            (0, yr.k)({
              attackMode: rr
            })
          }
        }), (0, or.jsx)(GC.c, {
          label: rr("controller:settingsLargePointer"),
          checked: Lr.largePointer,
          onClick: rr => {
            (0, yr.k)({
              largePointer: rr
            })
          },
          circleInfoText: rr("controller:settingsLargePointerInfo")
        })]
      })
    };
    var yb = tr(10273);
    const qb = new class {
        constructor(rr) {
          this.router = rr, this.current = null
        }
        claim(rr, Lr) {
          const tr = this.current;
          tr && (this.current = null, tr.release(), tr.onTakenOver());
          const pr = this.router.register({
              ...rr,
              name: "capture"
            }),
            sr = {
              release: pr,
              onTakenOver: Lr
            };
          return this.current = sr, () => {
            this.current === sr && (this.current = null), pr()
          }
        }
      }(Nr.b),
      Bb = rr => {
        (0, Jr.useEffect)((() => {
          if (!rr) return;
          const Lr = rr();
          let tr = !1;
          const pr = () => {
              tr || (tr = !0, Lr.onEnd())
            },
            sr = qb.claim({
              isActive: () => !tr,
              onFrame: rr => {
                Lr.onFrame(rr, pr)
              }
            }, pr),
            Kr = void 0 === Lr.timeoutMs ? void 0 : window.setTimeout(pr, Lr.timeoutMs),
            Cr = rr => {
              "Escape" === rr.key && (rr.preventDefault(), rr.stopPropagation(), pr())
            };
          return window.addEventListener("keydown", Cr, !0), () => {
            tr = !0, sr(), window.clearTimeout(Kr), window.removeEventListener("keydown", Cr, !0)
          }
        }), [rr])
      },
      ab = rr => {
        let {
          row: Lr,
          capturing: tr,
          onCapture: pr,
          holdFillRef: Kr,
          onRebind: Cr,
          swapped: br
        } = rr;
        const {
          t: kr
        } = (0, sr.z)();
        if ("fixed" === Lr.kind) return (0, or.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, or.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, or.jsx)("div", {
              className: "ControlName",
              children: kr(Lr.labelKey)
            }), (0, or.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, or.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, or.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, or.jsx)(fs, {
                    glyph: "move" === Lr.stick ? (0, Rr.q)() : (0, Rr.n)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Sr
        } = Lr, Nr = (0, Rr.h)(Sr), yr = (0, Rr.k)(Sr), qr = Nr !== yr && (0, Rr.b)(Sr, yr);
        return (0, or.jsxs)("div", {
          className: Pr()("ControlRow PadControlRow", {
            Capturing: tr
          }),
          children: [(0, or.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, or.jsx)("div", {
              className: "ControlName",
              children: kr(zC.h[Sr])
            }), (0, or.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!tr && (0, or.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, or.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    pr(Sr)
                  },
                  children: (0, or.jsx)(fs, {
                    glyph: Nr
                  })
                }), qr && (0, or.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: kr("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Cr(Sr, yr)
                  },
                  children: (0, or.jsx)(nC.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), tr && (0, or.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, or.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, or.jsx)("span", {
                    children: kr("controller:settingsCapturePrompt")
                  }), (0, or.jsx)("div", {
                    ref: Kr,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, or.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    pr(null)
                  },
                  children: "\xd7"
                })]
              }), tr && (0, or.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, or.jsx)(QC.b, {
                  text: kr((0, Rr.b)(Sr, (0, Rr.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: QC.e
                  }),
                  glyph: (0, Rr.h)("menuBack")
                })
              })]
            })]
          }), br.map((rr => (0, or.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, or.jsx)(QC.b, {
              text: kr("controller:settingsSwapNotice", {
                action: kr(zC.h[rr]),
                button: QC.e
              }),
              glyph: (0, Rr.h)(rr)
            })
          }, rr))), tr && (0, or.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${zC.s}ms`
            }
          })]
        })
      },
      eb = [],
      Zb = rr => {
        let {
          layoutSetting: Lr
        } = rr;
        const {
          t: tr
        } = (0, sr.z)(), pr = (0, yr.m)();
        (0, qr.D)();
        const Kr = (0, Jr.useRef)(null),
          [Cr, br] = (0, Jr.useState)(null),
          kr = (0, Jr.useCallback)(((rr, Lr) => {
            const tr = (0, yr.e)().bindings;
            (0, Rr.z)(rr, Lr);
            const pr = (0, Rr.s)(tr, rr);
            br(pr.length > 0 ? {
              action: rr,
              swapped: pr
            } : null)
          }), []),
          [Sr, ar] = ((rr, Lr) => {
            const [tr, pr] = (0, Jr.useState)(null), sr = (0, Jr.useMemo)((() => tr ? () => {
              const sr = (0, Rr.h)("menuBack"),
                Kr = new zC.c(sr, (0, Rr.h)("menuConfirm"), (rr => (0, Rr.b)(tr, rr)));
              return {
                onFrame: (pr, Cr) => {
                  var br;
                  const kr = pr.frame.timestampMs,
                    Sr = Kr.update({
                      ...pr,
                      isDown: rr => (0, Br.P)(pr.frame.values, rr)
                    }, kr);
                  null === (br = rr.current) || void 0 === br || br.style.setProperty("width", 100 * Kr.getBindHoldProgress(kr) + "%"), Sr && ("bind" === Sr.kind ? (Nr.b.consumeButton(Sr.button), Lr(tr, Sr.button)) : Nr.b.consumeButton(sr), Cr())
                },
                onEnd: () => {
                  pr(null)
                },
                timeoutMs: zC.s
              }
            } : null), [tr, rr, Lr]);
            return Bb(sr), [tr, pr]
          })(Kr, kr),
          er = rr => {
            rr && br(null), ar(rr)
          };
        (0, Jr.useEffect)((() => {
          if (!Cr) return;
          const rr = window.setTimeout((() => {
            br(null)
          }), zC.nb);
          return () => {
            window.clearTimeout(rr)
          }
        }), [Cr]);
        const Zr = !pr.swapSticks && 0 === Object.keys(pr.bindings).length;
        return (0, or.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, or.jsx)("div", {
            className: "SliderText",
            children: tr("controller:settingsRemap")
          }), (0, or.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tr("controller:settingsRemapHint")
          }), (0, or.jsx)(TC.F, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Zr,
            onClick: () => {
              er(null), br(null), (0, Rr.C)()
            },
            children: tr("controller:settingsResetAll")
          }), Lr, zC.fb.map(((rr, Lr) => (0, or.jsx)(yb.c, {
            title: tr(rr.titleKey),
            defaultOpen: 0 === Lr,
            children: rr.rows.map((rr => (0, or.jsx)(ab, {
              row: rr,
              capturing: "action" === rr.kind && rr.action === Sr,
              onCapture: er,
              holdFillRef: Kr,
              onRebind: kr,
              swapped: "action" === rr.kind && (null === Cr || void 0 === Cr ? void 0 : Cr.action) === rr.action ? Cr.swapped : eb
            }, "action" === rr.kind ? rr.action : rr.labelKey)))
          }, rr.titleKey)))]
        })
      },
      vb = rr => {
        let {
          deadzone: Lr,
          dotRef: tr,
          labelKey: pr
        } = rr;
        const {
          t: Kr
        } = (0, sr.z)();
        return (0, or.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, or.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, or.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Lr + "%",
                height: 100 * Lr + "%"
              }
            }), (0, or.jsx)("div", {
              ref: tr,
              className: "ControllerTesterDot"
            })]
          }), (0, or.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Kr(pr)
          })]
        })
      },
      wb = (rr, Lr, tr, pr) => {
        var sr;
        rr && (rr.style.left = 50 + 50 * Math.max(-1, Math.min(1, Lr.x)) + "%", rr.style.top = 50 + 50 * Math.max(-1, Math.min(1, Lr.y)) + "%", null === (sr = rr.parentElement) || void 0 === sr || sr.classList.toggle("Active", pr || Math.hypot(Lr.x, Lr.y) > tr))
      },
      xb = rr => {
        const Lr = {
            deadzone: rr.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          tr = {
            deadzone: rr.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return rr.swapSticks ? {
          left: tr,
          right: Lr
        } : {
          left: Lr,
          right: tr
        }
      },
      jb = () => {
        const {
          t: rr
        } = (0, sr.z)(), Lr = (() => {
          const [rr, Lr] = (0, Jr.useState)((() => Cr.g.getActivePad()));
          return (0, vs.d)(Cr.d, (() => {
            Lr(Cr.g.getActivePad())
          })), rr
        })(), tr = xb((0, yr.m)()), pr = (0, Jr.useRef)(null), Kr = (0, Jr.useRef)(null), br = (0, Jr.useRef)([]), kr = (0, Jr.useRef)(null), Sr = (0, Jr.useRef)(null), [qr, ar] = (rr => {
          const [Lr, tr] = (0, Jr.useState)(!1), pr = (0, Jr.useMemo)((() => Lr ? () => {
            const Lr = (0, Rr.h)("menuBack"),
              pr = new zC.f;
            return {
              onFrame: (tr, sr) => {
                var Kr;
                const Cr = pr.update({
                  pressed: tr.wasPressed(Lr),
                  QS: tr.isHeld(Lr)
                }, tr.frame.timestampMs);
                null === (Kr = rr.current) || void 0 === Kr || Kr.style.setProperty("width", 100 * Cr + "%"), Cr >= 1 && (Nr.b.consumeButton(Lr), sr())
              },
              onEnd: () => {
                tr(!1)
              }
            }
          } : null), [Lr, rr]);
          return Bb(pr), [Lr, tr]
        })(Kr);
        (0, Jr.useEffect)((() => {
          const rr = rr => {
            for (const tr of Br.ab) {
              const Lr = (0, Br.q)(tr),
                pr = br.current[Lr];
              if (!pr) continue;
              const sr = rr.values[Lr];
              pr.classList.toggle("Pressed", sr >= Br.F), (0, Br.T)(Lr) && pr.style.setProperty("--trigger-fill", `${Math.round(100*sr)}%`)
            }
            const Lr = xb((0, yr.e)());
            wb(kr.current, rr.leftStick, Lr.left.deadzone, rr.values[(0, Br.q)("LS")] >= Br.F), wb(Sr.current, rr.rightStick, Lr.right.deadzone, rr.values[(0, Br.q)("RS")] >= Br.F)
          };
          return Lr || rr((0, Br.D)()), Cr.g.onFrame(rr)
        }), [Lr]), (0, Jr.useEffect)((() => {
          Lr || ar(!1)
        }), [Lr, ar]), (0, Jr.useEffect)((() => {
          var rr;
          qr && (null === (rr = pr.current) || void 0 === rr || rr.scrollIntoView({
            block: "nearest"
          }))
        }), [qr]);
        const er = zC._.find((rr => rr.value === (null === Lr || void 0 === Lr ? void 0 : Lr.family)));
        return (0, or.jsxs)("div", {
          ref: pr,
          className: Pr()("SettingBox ControllerTester", {
            Testing: qr
          }),
          children: [(0, or.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, or.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Lr && (0, or.jsx)("div", {
                children: rr("controller:settingsTesterFamily", {
                  family: er ? rr(er.labelKey) : Lr.family
                })
              }), Lr && (0, or.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Lr.id
              }), !Lr && (0, or.jsx)("div", {
                children: rr("controller:settingsTesterNoPad")
              })]
            }), (Lr || qr) && (0, or.jsx)(TC.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                ar(!qr)
              },
              children: rr(qr ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Lr && !qr && (0, or.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr("controller:settingsTesterHint")
          }), qr && (0, or.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, or.jsx)(QC.b, {
              text: rr("controller:settingsTesterTesting", {
                button: QC.e
              }),
              glyph: (0, Rr.h)("menuBack")
            }), (0, or.jsx)("div", {
              ref: Kr,
              className: "ControllerTesterExitFill"
            })]
          }), (0, or.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, or.jsx)(vb, {
              deadzone: tr.left.deadzone,
              dotRef: kr,
              labelKey: tr.left.labelKey
            }), (0, or.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Br.ab.map((rr => {
                const tr = (0, Br.q)(rr);
                return (0, or.jsx)("div", {
                  ref: rr => {
                    br.current[tr] = rr
                  },
                  className: (0, Br.T)(tr) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, or.jsx)(fs, {
                    glyph: rr,
                    family: null === Lr || void 0 === Lr ? void 0 : Lr.family
                  })
                }, rr)
              }))
            }), (0, or.jsx)(vb, {
              deadzone: tr.right.deadzone,
              dotRef: Sr,
              labelKey: tr.right.labelKey
            })]
          })]
        })
      },
      gb = (0, Jr.memo)((function() {
        const {
          t: rr
        } = (0, sr.z)(), Lr = (0, yr.m)(), [tr, pr] = (0, Jr.useState)(!1);
        return (0, Jr.useEffect)((() => {
          if (!tr) return;
          const rr = window.setTimeout((() => {
            pr(!1)
          }), zC.nb);
          return () => {
            window.clearTimeout(rr)
          }
        }), [tr]), (0, or.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, or.jsx)(UC, {
            text: rr("controller:settingsLook")
          }), (0, or.jsx)(Lb, {
            settingKey: "lookSensitivityX",
            label: rr("controller:settingsLookSensitivityX"),
            range: zC.hb,
            format: zC.G
          }), (0, or.jsx)(Lb, {
            settingKey: "lookSensitivityY",
            label: rr("controller:settingsLookSensitivityY"),
            range: zC.hb,
            format: zC.G
          }), (0, or.jsx)(Lb, {
            settingKey: "aimLookSensitivity",
            label: rr("controller:settingsAimLookSensitivity"),
            range: zC.j,
            format: zC.G
          }), (0, or.jsx)(rb, {
            label: rr("controller:settingsLookCurve"),
            hint: rr("controller:settingsLookCurveHint"),
            options: zC.W,
            value: Lr.lookCurve,
            onChange: rr => {
              (0, yr.k)({
                lookCurve: rr
              })
            }
          }), (0, or.jsx)(GC.c, {
            label: rr("controller:settingsInvertLookX"),
            checked: Lr.invertLookX,
            onClick: rr => {
              (0, yr.k)({
                invertLookX: rr
              })
            }
          }), (0, or.jsx)(GC.c, {
            label: rr("controller:settingsInvertLookY"),
            checked: Lr.invertLookY,
            onClick: rr => {
              (0, yr.k)({
                invertLookY: rr
              })
            }
          }), (0, or.jsx)(Lb, {
            settingKey: "lookDeadzone",
            label: rr("controller:settingsLookDeadzone"),
            range: zC.A,
            format: zC.E
          }), (0, or.jsx)(Sb, {}), (0, or.jsx)(UC, {
            text: rr("controller:settingsMovement")
          }), (0, or.jsx)(Lb, {
            settingKey: "moveDeadzone",
            label: rr("controller:settingsMoveDeadzone"),
            range: zC.A,
            format: zC.E
          }), (0, or.jsx)(GC.c, {
            label: rr("controller:settingsAutoSprint"),
            checked: Lr.autoSprint,
            onClick: rr => {
              (0, yr.k)({
                autoSprint: rr
              })
            },
            circleInfoText: rr("controller:settingsAutoSprintInfo")
          }), (0, or.jsx)(rb, {
            label: rr("controller:settingsSneak"),
            options: zC.lb,
            value: Lr.sneakMode,
            onChange: rr => {
              (0, yr.k)({
                sneakMode: rr
              })
            }
          }), (0, or.jsx)(UC, {
            text: rr("controller:settingsButtons")
          }), (0, or.jsx)(rb, {
            label: rr("controller:settingsPromptFamily"),
            options: zC._,
            value: Lr.promptFamily,
            onChange: rr => {
              (0, yr.k)({
                promptFamily: rr
              })
            }
          }), (0, or.jsx)(GC.c, {
            label: rr("controller:settingsHideButtonHints"),
            checked: Lr.hideButtonHints,
            onClick: rr => {
              (0, yr.k)({
                hideButtonHints: rr
              })
            }
          }), (0, or.jsx)(GC.c, {
            label: rr("controller:settingsVibration"),
            checked: Lr.vibration,
            onClick: rr => {
              (0, yr.k)({
                vibration: rr
              }), rr && bs("preview")
            }
          }), (0, or.jsx)(Lb, {
            settingKey: "cursorSpeed",
            label: rr("controller:settingsCursorSpeed"),
            range: zC.z,
            format: zC.G
          }), (0, or.jsx)(GC.c, {
            label: rr("controller:settingsCursorMagnetism"),
            checked: Lr.cursorMagnetism,
            onClick: rr => {
              (0, yr.k)({
                cursorMagnetism: rr
              })
            }
          }), (0, or.jsx)(GC.c, {
            label: rr("controller:settingsMenuBackToCategories"),
            checked: Lr.menuBackToCategories,
            onClick: rr => {
              (0, yr.k)({
                menuBackToCategories: rr
              })
            }
          }), (0, or.jsx)(Zb, {
            layoutSetting: (0, or.jsxs)(or.Fragment, {
              children: [Rr.d.map((tr => (0, or.jsx)(GC.c, {
                label: rr(zC.Q[tr]),
                checked: (0, Rr.x)(tr, Lr),
                onClick: rr => {
                  pr(!(0, Rr.G)(tr, rr))
                }
              }, tr))), tr && (0, or.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: rr("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, or.jsx)(Nb, {}), (0, or.jsx)(UC, {
            text: rr("controller:settingsAlternatives")
          }), (0, or.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr("controller:settingsAlternativesHint")
          }), (0, or.jsx)(rb, {
            label: rr("controller:settingsMenuNavigation"),
            hint: rr("controller:settingsMenuNavigationHint"),
            options: zC.Y,
            value: Lr.menuNavigation,
            onChange: rr => {
              (0, yr.k)({
                menuNavigation: rr
              })
            }
          }), (0, or.jsx)(rb, {
            label: rr("controller:settingsInventoryNavigation"),
            hint: rr("controller:settingsInventoryNavigationHint"),
            options: zC.N,
            value: Lr.inventoryNavigation,
            onChange: rr => {
              (0, yr.k)({
                inventoryNavigation: rr
              })
            }
          }), (0, or.jsx)(rb, {
            label: rr("controller:settingsQuickChat"),
            hint: rr("controller:settingsQuickChatHint"),
            options: zC.bb,
            value: Lr.quickChat,
            onChange: rr => {
              (0, yr.k)({
                quickChat: rr
              })
            }
          }), (0, or.jsx)(rb, {
            label: rr("controller:settingsLeaderboardButton"),
            hint: rr("controller:settingsLeaderboardButtonHint"),
            options: zC.U,
            value: Lr.leaderboardButton,
            onChange: rr => {
              (0, yr.k)({
                leaderboardButton: rr
              })
            }
          }), (0, or.jsx)(UC, {
            text: rr("controller:settingsTester")
          }), (0, or.jsx)(jb, {})]
        })
      }));
    (0, sr.e)(pr);
    for (const Hb of (0, Kr.k)()) Hb.connected ? Cr.g.handleConnectionEvent(Hb) : Cr.g.handleDisconnectionEvent(Hb);
    const cb = () => null !== Cr.g.getActivePad(),
      lb = () => st.getState(),
      fb = () => st.isSteppingSlots(),
      ub = (rr, Lr) => {
        const tr = Ls.getFocused();
        Ls.isActive() && tr && rr.contains(tr) && Ls.setFocus(Lr, {
          scroll: !1
        })
      }
  },
  9608: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      g: () => Sr
    });
    var pr = tr(1649),
      sr = tr(1647);
    const Kr = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Cr = "28de",
      br = new Set(["1205"]),
      kr = (rr, Lr) => {
        const tr = (0, pr.b)(rr);
        if ((null === tr || void 0 === tr ? void 0 : tr.vendor) === Cr) return br.has(tr.product) ? "steamdeck" : "xbox";
        if (tr && Kr[tr.vendor]) return Kr[tr.vendor];
        if ((0, sr.b)(rr)) return "nintendo";
        const kr = `${rr} ${null!==Lr&&void 0!==Lr?Lr:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(kr) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(kr) ? "nintendo" : /steam deck/.test(kr) ? "steamdeck" : "xbox"
      },
      Sr = rr => {
        var Lr;
        return (null === (Lr = (0, pr.b)(rr)) || void 0 === Lr ? void 0 : Lr.vendor) === Cr
      }
  },
  9641: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr,
      c: () => br
    });
    var pr = tr(9600);
    const sr = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Kr = new Set(["capture", "gameplay"]),
      Cr = ["Up", "Down", "Left", "Right"],
      br = rr => Cr.includes(rr),
      kr = .25;
    const Sr = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.QS = new Array(pr.$).fill(!1), this.previousHeld = new Array(pr.$).fill(!1), this.consumedButtons = new Array(pr.$).fill(!1), this.suppressedReleases = new Array(pr.$).fill(!1), this.wakeOwned = new Array(pr.$).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, pr.D)()
      }
      register(rr) {
        return this.consumers.has(rr.name) && console.warn(`Controller consumer "${rr.name}" registered twice; the newer one replaces it.`), this.consumers.set(rr.name, rr), () => {
          var Lr;
          this.consumers.get(rr.name) === rr && (this.activeName === rr.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Lr = this.peek) || void 0 === Lr ? void 0 : Lr.over) === rr.name && (this.peek = null), this.consumers.delete(rr.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(rr) {
        return this.QS[(0, pr.q)(rr)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.QS = new Array(pr.$).fill(!1), this.previousHeld = new Array(pr.$).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, pr.D)()
      }
      dispatch(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = rr, this.previousHeld = this.QS, this.QS = (0, pr.w)(rr.values, this.previousHeld);
        for (let Kr = 0; Kr < pr.$; Kr++) this.suppressedReleases[Kr] = !this.QS[Kr] && this.consumedButtons[Kr], this.QS[Kr] || (this.consumedButtons[Kr] = !1), this.wakeOwned[Kr] && (this.QS[Kr] ? (this.consumedButtons[Kr] = !0, this.wakeOwned[Kr] = !1) : rr.values[Kr] < pr.Y && (this.wakeOwned[Kr] = !1));
        Math.hypot(rr.leftStick.x, rr.leftStick.y) < kr && (this.leftStickConsumed = !1), Math.hypot(rr.rightStick.x, rr.rightStick.y) < kr && (this.rightStickConsumed = !1);
        const sr = this.pickActive();
        if ((null === sr || void 0 === sr ? void 0 : sr.name) !== this.activeName) {
          var Cr, br, Sr, Rr, Nr, yr;
          const rr = this.activeName,
            Lr = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            tr = null !== (Cr = null === sr || void 0 === sr || null === (br = sr.peek) || void 0 === br ? void 0 : br.call(sr)) && void 0 !== Cr ? Cr : null,
            Kr = null === rr && !!tr && !(null === (Sr = this.consumers.get(tr.over)) || void 0 === Sr || !Sr.onPeekFrame),
            kr = tr && (tr.over === rr || Kr) ? tr : null,
            qr = null !== this.peek && this.peek.over === (null === sr || void 0 === sr ? void 0 : sr.name) ? this.peek : null;
          this.deactivateCurrent(null !== kr, null !== qr), this.activeName = null !== (Rr = null === sr || void 0 === sr ? void 0 : sr.name) && void 0 !== Rr ? Rr : null, null === rr || this.handOffPending || this.consumeAllHeld();
          const Br = null === (Nr = null !== kr && void 0 !== kr ? kr : qr) || void 0 === Nr ? void 0 : Nr.stick;
          "left" === Br && Lr.left ? this.leftStickConsumed = !1 : "right" === Br && Lr.right && (this.rightStickConsumed = !1), this.peek = kr, sr || null === rr ? sr && (null === (yr = this.idleResume) || void 0 === yr ? void 0 : yr.name) === sr.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: rr,
            left: Lr.left && this.leftStickConsumed,
            right: Lr.right && this.rightStickConsumed
          }, sr && (this.idleResume = null);
          for (let sr = 0; sr < pr.$; sr++) this.previousHeld[sr] && !this.QS[sr] && (this.suppressedReleases[sr] = !0)
        }
        var qr, Br;
        (this.handOffPending = !1, sr) && (tr && !Kr.has(sr.name) && this.consumeWakePress(sr), sr.onFrame(this.buildInput(rr, Lr, tr)), this.peek && (null === (qr = this.consumers.get(this.peek.over)) || void 0 === qr || null === (Br = qr.onPeekFrame) || void 0 === Br || Br.call(qr, this.buildInput(rr, Lr, !1, this.peek.stick))))
      }
      consumeWakePress(rr) {
        for (let sr = 0; sr < pr.$; sr++) {
          var Lr, tr;
          const Kr = pr.ab[sr];
          (null !== (Lr = null === (tr = rr.wakePressActs) || void 0 === tr ? void 0 : tr.call(rr, Kr)) && void 0 !== Lr ? Lr : Cr.includes(Kr)) || (this.QS[sr] ? this.consumedButtons[sr] = !0 : this.lastFrame.values[sr] >= pr.X && (this.wakeOwned[sr] = !0))
        }
      }
      pickActive() {
        for (const rr of sr) {
          const Lr = this.consumers.get(rr);
          if (Lr && Lr.isActive()) return Lr
        }
        return null
      }
      deactivateCurrent() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var tr, pr, sr, Kr;
        this.activeName && (null === (tr = this.consumers.get(this.activeName)) || void 0 === tr || null === (pr = tr.onDeactivate) || void 0 === pr || pr.call(tr, rr));
        this.peek && !Lr && (null === (sr = this.consumers.get(this.peek.over)) || void 0 === sr || null === (Kr = sr.onDeactivate) || void 0 === Kr || Kr.call(sr, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let sr = 0; sr < pr.$; sr++) this.QS[sr] && (this.consumedButtons[sr] = !0);
        const {
          leftStick: Lr,
          rightStick: tr
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== rr && (this.leftStickConsumed || Math.hypot(Lr.x, Lr.y) >= kr), this.rightStickConsumed = "right" !== rr && (this.rightStickConsumed || Math.hypot(tr.x, tr.y) >= kr)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(rr) {
        const Lr = (0, pr.q)(rr);
        this.QS[Lr] && (this.consumedButtons[Lr] = !0)
      }
      buildInput(rr, Lr, tr, sr) {
        const Kr = this.QS,
          Cr = this.previousHeld,
          br = sr ? new Array(pr.$).fill(!0) : [...this.consumedButtons],
          kr = sr ? br : [...this.suppressedReleases],
          Sr = !this.leftStickConsumed && (!sr || "left" === sr),
          Rr = !this.rightStickConsumed && (!sr || "right" === sr);
        return {
          frame: rr,
          dtMs: Lr,
          isHeld: rr => {
            const Lr = (0, pr.q)(rr);
            return Kr[Lr] && !br[Lr]
          },
          wasPressed: rr => {
            const Lr = (0, pr.q)(rr);
            return Kr[Lr] && !Cr[Lr] && !br[Lr]
          },
          wasReleased: rr => {
            const Lr = (0, pr.q)(rr);
            return !Kr[Lr] && Cr[Lr] && !kr[Lr]
          },
          value: Lr => {
            const tr = (0, pr.q)(Lr);
            return br[tr] ? 0 : rr.values[tr]
          },
          leftStick: Sr ? rr.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Rr ? rr.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: tr
        }
      }
    }
  },
  9617: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Nr.d,
      d: () => Nr.g,
      e: () => Hr,
      h: () => Er,
      k: () => Yr,
      m: () => Fr
    });
    var pr = tr(72),
      sr = tr(33),
      Kr = tr(1669),
      Cr = tr(50),
      br = tr(9625),
      kr = tr(9600),
      Sr = tr(9612),
      Rr = tr(9598),
      Nr = tr(2339),
      yr = tr(9627);
    const qr = {
        lookSensitivityX: 100,
        lookSensitivityY: 100,
        aimLookSensitivity: 100,
        invertLookX: !1,
        invertLookY: !1,
        lookCurve: "exponential",
        lookDeadzone: .12,
        moveDeadzone: .15,
        swapSticks: !1,
        autoSprint: !0,
        sneakMode: "toggle",
        tapHoldTime: "short",
        attackMode: "hold",
        promptFamily: "auto",
        hideButtonHints: !1,
        vibration: !0,
        cursorSpeed: 100,
        cursorMagnetism: !1,
        buttonRepeat: "default",
        largePointer: !1,
        menuBackToCategories: !0,
        swapConfirmBack: null,
        menuNavigation: "hybrid",
        inventoryNavigation: "hybrid",
        quickChat: "wheel",
        leaderboardButton: "shop",
        gyroAiming: !1,
        gyroSensitivity: 2,
        gyroActivation: "always",
        gyroButton: "RB",
        emoteButton: "tapHold",
        bindings: {}
      },
      Br = "controllerSettings",
      ar = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      er = ["auto", ...br.c],
      Zr = (rr, Lr) => "string" === typeof Lr && rr.includes(Lr),
      vr = rr => Lr => "number" === typeof Lr && Number.isFinite(Lr) ? (0, yr.w)(Lr, rr) : void 0,
      wr = rr => "boolean" === typeof rr ? rr : void 0,
      xr = rr => Lr => Zr(rr, Lr) ? Lr : void 0,
      jr = {
        lookSensitivityX: vr(yr.hb),
        lookSensitivityY: vr(yr.hb),
        aimLookSensitivity: vr(yr.j),
        invertLookX: wr,
        invertLookY: wr,
        lookCurve: xr(kr.V),
        lookDeadzone: vr(yr.A),
        moveDeadzone: vr(yr.A),
        swapSticks: wr,
        autoSprint: wr,
        sneakMode: xr(["toggle", "hold"]),
        tapHoldTime: xr(["short", "medium", "long"]),
        attackMode: xr(["hold", "toggle"]),
        promptFamily: xr(er),
        hideButtonHints: wr,
        vibration: wr,
        cursorSpeed: vr(yr.z),
        cursorMagnetism: wr,
        buttonRepeat: xr(kr.s),
        largePointer: wr,
        menuBackToCategories: wr,
        swapConfirmBack: wr,
        menuNavigation: xr(["hybrid", "focus", "cursor"]),
        inventoryNavigation: xr(["hybrid", "slot", "cursor"]),
        quickChat: xr(["wheel", "off"]),
        leaderboardButton: xr(["shop", "leaderboard"]),
        gyroAiming: wr,
        gyroSensitivity: vr(yr.M),
        gyroActivation: xr(["always", "aiming", "button"]),
        gyroButton: xr(kr.ab),
        emoteButton: xr(["tapHold", "wheel"])
      },
      gr = [{
        param: "padMenuNav",
        key: "menuNavigation"
      }, {
        param: "padInventoryNav",
        key: "inventoryNavigation"
      }, {
        param: "padQuickChat",
        key: "quickChat"
      }, {
        param: "padSneak",
        key: "sneakMode"
      }, {
        param: "padGyro",
        key: "gyroActivation"
      }, {
        param: "padLeaderboardButton",
        key: "leaderboardButton"
      }],
      cr = rr => {
        const Lr = {};
        if ("object" !== typeof rr || null === rr) return Lr;
        for (const [tr, pr] of Object.entries(rr)) Object.prototype.hasOwnProperty.call(Sr.e, tr) && Zr(kr.ab, pr) && (Lr[tr] = pr);
        return Lr
      },
      lr = rr => {
        const Lr = {};
        for (const tr of Object.keys(qr))("bindings" === tr ? Object.keys(rr.bindings).length > 0 : rr[tr] !== qr[tr]) && (Lr[tr] = rr[tr]);
        0 !== Object.keys(Lr).length ? Cr.h.setItem(Br, Lr) : Cr.h.removeItem(Br)
      };
    let fr = (() => {
        const rr = Cr.h.getItem(Br),
          Lr = (rr => {
            const Lr = "object" === typeof rr && null !== rr ? rr : {},
              tr = {
                ...qr,
                bindings: cr(Lr.bindings)
              };
            for (const sr of Object.keys(jr)) {
              const rr = jr[sr](Lr[sr]);
              void 0 !== rr && (tr[sr] = rr)
            }
            const pr = Object.keys(Lr).filter((rr => !!Object.prototype.hasOwnProperty.call(qr, rr) && ("bindings" === rr ? "object" !== typeof Lr.bindings || null === Lr.bindings || Object.keys(Lr.bindings).length !== Object.keys(tr.bindings).length : tr[rr] !== Lr[rr])));
            return pr.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${pr.join(", ")}`), tr
          })(rr);
        return null !== rr && void 0 !== rr && lr(Lr), Lr
      })(),
      ur = {
        ...fr,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const rr = {},
            Lr = new URLSearchParams(window.location.search);
          for (const {
              param: tr,
              key: pr
            }
            of gr) {
            const sr = jr[pr](Lr.get(tr));
            void 0 !== sr && (rr[pr] = sr)
          }
          return rr
        })()
      };
    const Hr = () => ur,
      Er = () => {
        var rr, Lr;
        const tr = Hr().promptFamily;
        return "auto" !== tr ? tr : null !== (rr = null === (Lr = Rr.g.getActivePad()) || void 0 === Lr ? void 0 : Lr.family) && void 0 !== rr ? rr : "xbox"
      },
      Yr = rr => {
        const Lr = ur;
        fr = {
          ...fr,
          ...rr
        }, lr(fr), ur = {
          ...ur,
          ...rr
        }, (rr => {
          sr.l.qN(Nr.g, ur), ar.some((Lr => rr[Lr] !== ur[Lr])) && sr.l.qN(Nr.d, ur)
        })(Lr)
      },
      Fr = () => {
        const [rr, Lr] = (0, pr.useState)(ur);
        return (0, Kr.d)(Nr.g, Lr), rr
      }
  },
  10086: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    const pr = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      sr = rr => pr.has(rr)
  },
  9598: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => ar.c,
      g: () => wr
    });
    var pr = tr(9600),
      sr = tr(9608);
    const Kr = .1,
      Cr = .3;
    class br {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(rr, Lr) {
        const tr = null === this.lastMs ? 0 : Math.min(Math.max(0, Lr - this.lastMs), 100);
        this.lastMs = Lr;
        const pr = Math.hypot(rr.x, rr.y);
        if (pr >= Cr) return this.anchor = null, void(this.returning = !0);
        pr >= Kr || (this.returning = !1);
        const sr = this.anchor;
        if (!sr || Math.hypot(rr.x - sr.x, rr.y - sr.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: rr.x,
          y: rr.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += tr, this.steadyMs < 1e3) return;
        const br = Math.max(pr, Math.hypot(sr.x, sr.y));
        br < Kr ? this.deadzone = 0 : this.returning && (this.deadzone = br + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(rr) {
        return Math.hypot(rr.x, rr.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : rr
      }
    }
    const kr = (rr, Lr) => {
        var tr, pr;
        return null !== (tr = rr && (null === (pr = Object.getOwnPropertyDescriptor(rr, Lr)) || void 0 === pr ? void 0 : pr.get)) && void 0 !== tr ? tr : null
      },
      Sr = rr => {
        const Lr = rr.vendorName;
        return "string" === typeof Lr ? Lr : void 0
      },
      Rr = ((rr, Lr) => {
        const tr = kr(rr, "index"),
          pr = kr(rr, "id"),
          sr = kr(rr, "connected"),
          Kr = kr(rr, "mapping"),
          Cr = kr(rr, "buttons"),
          br = kr(rr, "axes"),
          Rr = kr(Lr, "pressed"),
          Nr = kr(Lr, "value");
        return tr && pr && sr && Kr && Cr && br && Rr && Nr ? rr => {
          const Lr = Cr.call(rr),
            kr = br.call(rr),
            yr = {
              index: Number(tr.call(rr)),
              id: String(pr.call(rr)),
              connected: !0 === sr.call(rr),
              mapping: String(Kr.call(rr)),
              buttons: [],
              axes: [],
              vendorName: Sr(rr)
            };
          for (let tr = 0; tr < Lr.length; tr++) yr.buttons.push({
            pressed: !0 === Rr.call(Lr[tr]),
            value: Number(Nr.call(Lr[tr]))
          });
          for (let tr = 0; tr < kr.length; tr++) yr.axes.push(Number(kr[tr]));
          return yr
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Nr = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var yr = tr(1645),
      qr = tr(1647);
    const Br = rr => ({
      pressed: rr,
      value: rr ? 1 : 0
    });
    var ar = tr(2339);
    const er = Cr,
      Zr = rr => {
        const Lr = new Array(pr.$).fill(0);
        for (let tr = 0; tr < pr.$ && tr < rr.buttons.length; tr++) {
          const sr = rr.buttons[tr];
          Lr[tr] = sr.pressed && !(0, pr.T)(tr) ? Math.max(sr.value, pr.F) : sr.value
        }
        return Lr
      },
      vr = (rr, Lr) => {
        var tr, pr;
        return {
          x: null !== (tr = rr.axes[Lr]) && void 0 !== tr ? tr : 0,
          y: null !== (pr = rr.axes[Lr + 1]) && void 0 !== pr ? pr : 0
        }
      };
    const wr = new class {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rr;
        this.readGamepads = rr, this.requireTrustedPads = Lr, this.nativeReader = tr, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = rr => {
          rr.isTrusted && this.trustedIndices.add(rr.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = rr => {
          this.trustedIndices.delete(rr.gamepad.index)
        }, this.ON = rr => {
          if (this.rafId = 0, !this.running) return;
          const Lr = 0 === this.lastTimestampMs ? 16 : Math.min(100, rr - this.lastTimestampMs);
          this.lastTimestampMs = rr;
          try {
            this.poll(rr, Lr)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.ON))
          }
        }
      }
      start() {
        this.running || "undefined" === typeof navigator || "function" !== typeof navigator.getGamepads || (this.running = !0, this.listenForConnections(), this.wake())
      }
      stop() {
        this.running = !1, cancelAnimationFrame(this.rafId), this.rafId = 0, this.listening = !1, window.removeEventListener("gamepadconnected", this.handleConnectionEvent), window.removeEventListener("gamepaddisconnected", this.handleDisconnectionEvent)
      }
      listenForConnections() {
        this.listening || "undefined" === typeof window || (this.listening = !0, window.addEventListener("gamepadconnected", this.handleConnectionEvent), window.addEventListener("gamepaddisconnected", this.handleDisconnectionEvent))
      }
      onFrame(rr) {
        return this.frameListeners.add(rr), () => {
          this.frameListeners.delete(rr)
        }
      }
      onActivePadChanged(rr) {
        return this.connectionListeners.add(rr), () => {
          this.connectionListeners.delete(rr)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(rr) {
        return this.connectedListeners.add(rr), () => {
          this.connectedListeners.delete(rr)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const rr = this.readPads()[this.activeInfo.index],
          Lr = rr ? this.readPad(rr) : null;
        return Lr && Lr.id === this.activeInfo.id ? rr : null
      }
      poll(rr, Lr) {
        var tr, sr;
        const Kr = this.readPads();
        let Cr = null,
          kr = !1;
        const Sr = [],
          Rr = Math.max(Kr.length, this.slots.length);
        for (let wr = 0; wr < Rr; wr++) {
          var Nr;
          const Lr = wr < Kr.length ? Kr[wr] : null,
            tr = Lr ? this.readPad(Lr) : null;
          if (!tr || !tr.connected || !this.isUsable(tr)) {
            this.slots[wr] = null;
            continue
          }
          let sr = this.slots[wr];
          sr && sr.id === tr.id || (sr = {
            id: tr.id,
            QS: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new br,
            rightRest: new br
          }, this.slots[wr] = sr);
          const Rr = vr(tr, 0),
            yr = vr(tr, 2);
          !sr.leftSettled && Math.hypot(Rr.x, Rr.y) < er && (sr.leftSettled = !0), !sr.rightSettled && Math.hypot(yr.x, yr.y) < er && (sr.rightSettled = !0), sr.leftRest.observe(Rr, rr), sr.rightRest.observe(yr, rr);
          const qr = Zr(tr),
            Br = (0, pr.w)(qr, sr.QS),
            ar = sr.QS,
            xr = Br.map(((rr, Lr) => rr && !ar[Lr]));
          sr.QS = Br;
          const jr = {
            pad: tr,
            slot: sr,
            values: qr
          };
          wr === (null === (Nr = this.activeInfo) || void 0 === Nr ? void 0 : Nr.index) && tr.id === this.activeInfo.id ? (Cr = jr, kr = xr.includes(!0)) : xr.includes(!0) && Sr.push({
            polled: jr,
            rose: xr
          })
        }
        const yr = this.slots.some((rr => null !== rr));
        if (yr !== this.anyPadConnected) {
          this.anyPadConnected = yr;
          for (const rr of this.connectedListeners) rr()
        }
        const qr = null !== (tr = null === (sr = Cr) || void 0 === sr ? void 0 : sr.slot.QS) && void 0 !== tr ? tr : [],
          Br = kr ? void 0 : Sr.find((rr => {
            let {
              rose: Lr
            } = rr;
            return Lr.some(((rr, Lr) => rr && !qr[Lr]))
          }));
        if (Br ? (Cr = Br.polled, this.setActive(Br.polled.pad)) : this.activeInfo && !Cr && this.setActive(null), !Cr || !this.activeInfo) return;
        const ar = ((rr, Lr) => {
          let {
            pad: tr,
            slot: sr,
            values: Kr
          } = rr;
          const Cr = (0, pr.D)(Lr);
          return Cr.values = Kr, sr.leftSettled && (Cr.leftStick = sr.leftRest.apply(vr(tr, 0))), sr.rightSettled && (Cr.rightStick = sr.rightRest.apply(vr(tr, 2))), Cr
        })(Cr, rr);
        for (const pr of this.frameListeners) pr(ar, Lr, this.activeInfo)
      }
      readPad(rr) {
        const Lr = this.readSnapshot(rr);
        return Lr && (0, qr.f)(Lr) ? (rr => {
          const Lr = Lr => {
              var tr;
              return null !== (tr = rr.buttons[Lr]) && void 0 !== tr ? tr : Br(!1)
            },
            tr = Lr => {
              var tr;
              return null !== (tr = rr.axes[Lr]) && void 0 !== tr ? tr : 0
            },
            pr = rr.axes.length > 9,
            sr = pr ? (rr => {
              const Lr = 0 !== rr;
              return {
                up: Lr && (rr >= -1 && rr < -.7 || rr >= .95 && rr <= 1),
                right: Lr && rr >= -.75 && rr < -.1,
                down: Lr && rr >= -.2 && rr < .45,
                left: Lr && rr >= .4 && rr <= 1
              }
            })(tr(9)) : {
              up: tr(5) < -.5,
              down: tr(5) > .5,
              left: tr(4) < -.5,
              right: tr(4) > .5
            };
          return {
            ...rr,
            mapping: "standard",
            buttons: [Lr(1), Lr(2), Lr(0), Lr(3), Lr(4), Lr(5), Lr(6), Lr(7), Lr(8), Lr(9), Lr(10), Lr(11), Br(sr.up), Br(sr.down), Br(sr.left), Br(sr.right), Lr(12)],
            axes: [tr(0), tr(1), tr(2), tr(pr ? 5 : 3)]
          }
        })(Lr) : Lr
      }
      readSnapshot(rr) {
        if (this.nativeReader) try {
          return this.nativeReader(rr)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (rr => {
          const Lr = rr;
          return {
            index: Lr.index,
            id: Lr.id,
            connected: Lr.connected,
            mapping: Lr.mapping,
            buttons: Array.from(Lr.buttons, (rr => ({
              pressed: rr.pressed,
              value: rr.value
            }))),
            axes: Array.from(Lr.axes),
            vendorName: Sr(rr)
          }
        })(rr)
      }
      isUsable(rr) {
        return !(0, yr.c)(rr.id) && ("standard" !== rr.mapping ? (this.warnedNonStandardIds.has(rr.id) || (this.warnedNonStandardIds.add(rr.id), console.warn(`Controller "${rr.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(rr.index))
      }
      setActive(rr) {
        this.activeInfo = rr ? {
          index: rr.index,
          id: rr.id,
          family: (0, sr.e)(rr.id, rr.vendorName)
        } : null;
        for (const Lr of this.connectionListeners) Lr(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (rr) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", rr)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.ON))
      }
    }((() => Nr ? Nr.call(navigator) : []), !0);
    wr.listenForConnections()
  },
  10163: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      h: () => Cr,
      l: () => br,
      n: () => sr
    });
    var pr = tr(10167);
    const sr = rr => {
        const Lr = [];
        rr.holdingGun && Lr.push({
          kind: "reload"
        }), rr.touchscreenActionButton && Lr.push({
          kind: "touchButton",
          label: rr.touchscreenActionButton
        });
        for (const Kr of null !== (tr = null === (sr = rr.customButtons) || void 0 === sr ? void 0 : sr.filter(pr.h)) && void 0 !== tr ? tr : []) {
          var tr, sr;
          Lr.push({
            kind: "customButton",
            id: Kr.id,
            icon: Kr.icon,
            description: Kr.description
          })
        }
        return Lr
      },
      Kr = rr => rr.length >= 2,
      Cr = rr => "specialAction" !== rr.kind,
      br = (rr, Lr) => {
        if (null === rr || null === Lr) return rr === Lr;
        if (rr.kind !== Lr.kind) return !1;
        switch (rr.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return rr.action === Lr.action;
          case "customButton":
            return rr.id === Lr.id && rr.icon === Lr.icon;
          case "touchButton":
            return rr.label === Lr.label
        }
      }
  },
  10099: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    const pr = {
      short: {
        wheelMs: 250,
        dropStackMs: 800
      },
      medium: {
        wheelMs: 500,
        dropStackMs: 1e3
      },
      long: {
        wheelMs: 800,
        dropStackMs: 1300
      }
    }
  },
  10159: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Rr,
      d: () => qr,
      e: () => Nr,
      h: () => Br
    });
    var pr = tr(72),
      sr = tr(33),
      Kr = tr(1669),
      Cr = tr(10163),
      br = tr(10171);
    let kr = null;
    const Sr = () => kr,
      Rr = rr => {
        (0, Cr.l)(kr, rr) || (kr = rr, sr.l.qN(br.f, kr))
      },
      Nr = () => {
        const [rr, Lr] = (0, pr.useState)(Sr);
        return (0, Kr.d)(br.f, Lr), rr
      };
    let yr = !1;
    const qr = rr => {
        rr !== yr && (yr = rr, sr.l.qN(br.g, rr))
      },
      Br = () => {
        const [rr, Lr] = (0, pr.useState)(yr);
        return (0, Kr.d)(br.g, Lr), rr
      }
  },
  10182: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      e: () => br
    });
    var pr = tr(33),
      sr = tr(10171);
    let Kr = !1;
    const Cr = () => Kr,
      br = rr => {
        rr !== Kr && (Kr = rr, pr.l.qN(sr.i, Kr))
      }
  },
  10178: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      e: () => kr
    });
    var pr = tr(33),
      sr = tr(10171);
    let Kr = null,
      Cr = 0;
    const br = () => Kr,
      kr = rr => {
        null === rr && null === Kr || (Kr = null === rr ? null : {
          id: ++Cr,
          holdMs: rr
        }, pr.l.qN(sr.m, Kr))
      }
  },
  10171: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      f: () => pr,
      g: () => sr,
      i: () => br,
      m: () => kr,
      p: () => Sr,
      s: () => Cr
    });
    const pr = "controllerActionHintChanged",
      sr = "controllerActionWheelHintChanged",
      Kr = "controllerOpenChat",
      Cr = "controllerSneakToggledChanged",
      br = "controllerAttackLatchedChanged",
      kr = "controllerDropStackHoldChanged",
      Sr = "controllerPickBlockHintChanged"
  },
  10187: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      d: () => br
    });
    var pr = tr(33),
      sr = tr(10171);
    let Kr = !1;
    const Cr = () => Kr,
      br = rr => {
        rr !== Kr && (Kr = rr, pr.l.qN(sr.p, Kr))
      }
  },
  10249: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      d: () => br
    });
    var pr = tr(33),
      sr = tr(10171);
    let Kr = !1;
    const Cr = () => Kr,
      br = rr => {
        rr !== Kr && (Kr = rr, pr.l.qN(sr.s, Kr))
      }
  },
  10131: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    class pr {
      constructor() {
        this.downAtMs = null
      }
      update(rr, Lr, tr, pr) {
        if (rr) return this.downAtMs = tr, null;
        if (null === this.downAtMs) return null;
        const sr = tr - this.downAtMs >= pr;
        return Lr ? sr ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, sr ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9652: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Nr,
      e: () => yr,
      i: () => br,
      m: () => wr,
      q: () => vr
    });
    var pr = tr(50),
      sr = tr(9625),
      Kr = tr(9600);
    const Cr = (() => {
        try {
          return tr(9659)
        } catch {
          return null
        }
      })(),
      br = [...Kr.ab, "LeftStick", "RightStick"],
      kr = new Map,
      Sr = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Rr = (new Set(Object.values(Sr)), {
        xbox: {
          LB: 1.5,
          RB: 1.5
        },
        steamdeck: {
          Home: 2,
          Menu: 2,
          View: 2
        }
      }),
      Nr = (rr, Lr) => {
        var tr, pr;
        return null !== (tr = null === (pr = Rr[Sr[rr]]) || void 0 === pr ? void 0 : pr[Lr]) && void 0 !== tr ? tr : 1
      },
      yr = (rr, Lr) => {
        const tr = `./${Sr[rr]}/${Lr}.svg`;
        let pr = kr.get(tr);
        return void 0 === pr && (pr = Cr ? Cr(tr) : "", kr.set(tr, pr)), pr
      },
      qr = new Set,
      Br = [],
      ar = rr => {
        if (!qr.has(rr)) {
          qr.add(rr);
          for (const Lr of br) {
            const tr = yr(rr, Lr);
            if (tr) {
              const rr = new Image;
              rr.crossOrigin = "anonymous", rr.src = tr, Br.push(rr)
            }
          }
        }
      },
      er = "controllerGlyphFamily";
    let Zr = null;
    const vr = rr => {
        rr !== Zr && (Zr = rr, pr.h.setItem(er, rr), ar(rr))
      },
      wr = () => {
        const rr = pr.h.getItem(er);
        (0, sr.e)(rr) && rr !== Zr && (Zr = rr, ar(rr))
      }
  },
  10268: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Pr,
      g: () => or
    });
    var pr = tr(72),
      sr = tr(33),
      Kr = tr(1669),
      Cr = tr(9610),
      br = tr(9598),
      kr = tr(9641),
      Sr = tr(9617);
    const Rr = {
        x: 0,
        y: 0,
        z: 0
      },
      Nr = Math.PI / 180,
      yr = rr => Math.hypot(rr.x, rr.y, rr.z),
      qr = (rr, Lr) => ({
        x: rr.x * Lr,
        y: rr.y * Lr,
        z: rr.z * Lr
      }),
      Br = (rr, Lr) => ({
        x: rr.x + Lr.x,
        y: rr.y + Lr.y,
        z: rr.z + Lr.z
      }),
      ar = (rr, Lr) => ({
        x: rr.x - Lr.x,
        y: rr.y - Lr.y,
        z: rr.z - Lr.z
      }),
      er = rr => {
        const Lr = yr(rr);
        return 0 === Lr ? Rr : qr(rr, 1 / Lr)
      },
      Zr = rr => ({
        min: {
          ...rr
        },
        max: {
          ...rr
        }
      }),
      vr = (rr, Lr) => ({
        min: {
          x: Math.min(rr.min.x, Lr.x),
          y: Math.min(rr.min.y, Lr.y),
          z: Math.min(rr.min.z, Lr.z)
        },
        max: {
          x: Math.max(rr.max.x, Lr.x),
          y: Math.max(rr.max.y, Lr.y),
          z: Math.max(rr.max.z, Lr.z)
        }
      }),
      wr = (rr, Lr) => rr.max.x - rr.min.x <= Lr && rr.max.y - rr.min.y <= Lr && rr.max.z - rr.min.z <= Lr;
    class xr {
      constructor() {
        this.bias = Rr, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Rr, this.windowSec = 0
      }
      update(rr) {
        const Lr = this.gyroRange ? vr(this.gyroRange, rr.gyro) : Zr(rr.gyro),
          tr = rr.accel ? this.accelRange ? vr(this.accelRange, rr.accel) : Zr(rr.accel) : null;
        if (!wr(Lr, 1) || tr && !wr(tr, .01)) return void this.restartWindow(rr);
        if (this.gyroRange = Lr, this.accelRange = tr, this.sum = Br(this.sum, qr(rr.gyro, rr.dtSec)), this.windowSec += rr.dtSec, this.windowSec < 1) return;
        const pr = qr(this.sum, 1 / this.windowSec);
        if (yr(pr) > 5) return;
        const sr = ar(pr, this.bias);
        let Kr = 0;
        !this.calibrated || this.windowSec >= 3 ? Kr = 1 : yr(sr) <= 1 && (Kr = Math.min(1, rr.dtSec / 1)), this.bias = Br(this.bias, qr(sr, Kr)), this.calibrated = this.calibrated || Kr > 0
      }
      correct(rr) {
        return ar(rr, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Rr, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Rr, this.windowSec = 0
      }
      restartWindow(rr) {
        this.gyroRange = Zr(rr.gyro), this.accelRange = rr.accel ? Zr(rr.accel) : null, this.sum = Rr, this.windowSec = 0
      }
    }
    class jr {
      constructor() {
        this.down = null
      }
      update(rr, Lr, tr) {
        const pr = er(qr(Lr, -1));
        if (!this.down) return this.down = pr, pr;
        const sr = qr(rr, Nr * tr),
          Kr = this.down,
          Cr = {
            x: Kr.x - (sr.y * Kr.z - sr.z * Kr.y),
            y: Kr.y - (sr.z * Kr.x - sr.x * Kr.z),
            z: Kr.z - (sr.x * Kr.y - sr.y * Kr.x)
          },
          br = 0 === yr(pr) ? 0 : Math.min(1, tr / .25);
        var kr, Sr;
        return this.down = er((Sr = br, Br(kr = Cr, qr(ar(pr, kr), Sr)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class gr {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(rr, Lr, tr) {
        const pr = Math.hypot(rr, Lr),
          sr = Math.max(0, Math.min(1, (pr - 2) / 2)),
          Kr = {
            yaw: rr * (1 - sr),
            pitch: Lr * (1 - sr),
            dtSec: tr
          };
        for (this.entries.push(Kr), this.windowSec += tr; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Cr = 0,
          br = 0;
        for (const Sr of this.entries) Cr += Sr.yaw * Sr.dtSec, br += Sr.pitch * Sr.dtSec;
        const kr = this.windowSec > 0 ? {
          yaw: Cr / this.windowSec,
          pitch: br / this.windowSec
        } : {
          yaw: Kr.yaw,
          pitch: Kr.pitch
        };
        return {
          yaw: rr * sr + kr.yaw,
          pitch: Lr * sr + kr.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class cr {
      constructor() {
        this.calibrator = new xr, this.gravity = new jr, this.smoother = new gr
      }
      process(rr, Lr, tr) {
        const pr = Math.max(0, Math.min(.05, Lr));
        this.calibrator.update({
          ...rr,
          dtSec: pr
        });
        const sr = this.calibrator.correct(rr.gyro);
        let Kr = sr.y;
        "player" === tr && rr.accel && (Kr = ((rr, Lr) => {
          const tr = rr.y * Lr.y + rr.z * Lr.z;
          return -Math.sign(tr) * Math.min(1.41 * Math.abs(tr), Math.hypot(rr.y, rr.z))
        })(sr, this.gravity.update(sr, rr.accel, pr)));
        const Cr = this.smoother.apply(Kr, sr.x, pr),
          br = ((rr, Lr) => {
            const tr = Math.hypot(rr, Lr);
            if (tr >= 1) return {
              yaw: rr,
              pitch: Lr
            };
            const pr = tr / 1;
            return {
              yaw: rr * pr,
              pitch: Lr * pr
            }
          })(Cr.yaw, Cr.pitch);
        return {
          yawDeg: br.yaw * pr,
          pitchDeg: br.pitch * pr
        }
      }
      getCalibration() {
        return {
          calibrated: this.calibrator.isCalibrated(),
          bias: this.calibrator.getBias()
        }
      }
      reset() {
        this.calibrator.reset(), this.gravity.reset(), this.smoother.reset()
      }
    }
    const lr = (rr, Lr) => {
      var tr, pr, sr;
      const Kr = Lr * Nr,
        Cr = null !== (tr = rr.beta) && void 0 !== tr ? tr : 0,
        br = null !== (pr = rr.gamma) && void 0 !== pr ? pr : 0;
      return {
        x: Cr * Math.cos(Kr) - br * Math.sin(Kr),
        y: Cr * Math.sin(Kr) + br * Math.cos(Kr),
        z: null !== (sr = rr.alpha) && void 0 !== sr ? sr : 0
      }
    };
    var fr = tr(10270);
    class ur {
      constructor(rr, Lr, tr) {
        this.hid = rr, this.sink = Lr, this.onControllersChanged = tr, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = rr => {
          this.openController(rr.device).catch((rr => {
            console.warn("Could not open motion controller", rr)
          }))
        }, this.onDisconnect = rr => {
          this.opening.has(rr.device) && this.disconnectedWhileOpening.add(rr.device);
          const Lr = this.controllers.get(rr.device);
          Lr && (this.forget(Lr), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const rr = await this.hid.getDevices();
        for (const Lr of rr) await this.openController(Lr).catch((rr => {
          console.warn("Could not open motion controller", rr)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const rr of [...this.controllers.values()]) this.forget(rr);
        this.onControllersChanged()
      }
      async request() {
        const rr = await this.hid.requestDevice({
          filters: fr.h
        });
        let Lr = 0;
        for (const tr of rr) await this.openController(tr).catch((rr => {
          console.warn("Could not open motion controller", rr), Lr++
        }));
        return Lr
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((rr => null !== (0, fr.e)(rr.vendorId, rr.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((rr => rr.kind))
      }
      forget(rr) {
        rr.device.removeEventListener("inputreport", rr.onReport), this.controllers.get(rr.device) === rr && this.controllers.delete(rr.device)
      }
      async openController(rr) {
        const Lr = (0, fr.e)(rr.vendorId, rr.productId);
        if (!Lr || !this.running || this.controllers.has(rr) || this.opening.has(rr)) return;
        this.opening.add(rr);
        let tr = !1;
        try {
          rr.opened || await rr.open()
        } finally {
          this.opening.delete(rr), tr = this.disconnectedWhileOpening.delete(rr)
        }
        if (tr) return void rr.close().catch((rr => {
          console.debug("Could not close an unplugged motion controller", rr)
        }));
        if (!this.running) return;
        const pr = {
          device: rr,
          kind: Lr,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: rr => {
            this.onReport(pr, rr)
          }
        };
        this.controllers.set(rr, pr), rr.addEventListener("inputreport", pr.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(pr)
        } catch (sr) {
          console.warn(`Could not turn on motion for ${Lr}`, sr), this.controllers.get(rr) === pr && (this.forget(pr), this.onControllersChanged())
        }
      }
      async enableMotion(rr) {
        let {
          device: Lr,
          kind: tr
        } = rr;
        if ((0, fr.g)(tr))
          for (const pr of fr.r[tr]) await Lr.receiveFeatureReport(pr).catch((rr => {
            console.debug(`Motion controller feature report ${pr} unavailable`, rr)
          }));
        else
          for (let pr = 0; pr < 2; pr++)
            for (const {
                subcommand: rr,
                args: tr
              }
              of fr.u) await Lr.sendReport(fr.w, (0, fr.b)(this.switchPacketCounter++, rr, tr)), await new Promise((rr => {
              setTimeout(rr, 60)
            }))
      }
      onReport(rr, Lr) {
        const tr = (0, fr.o)(rr.kind, Lr.reportId, Lr.data, rr.device.productId);
        if (!tr) return;
        const pr = null === rr.lastEventMs ? 0 : (Lr.timeStamp - rr.lastEventMs) / 1e3;
        rr.lastEventMs = Lr.timeStamp;
        let sr = tr.dtSec;
        if (null !== sr && pr > 0 && (sr = Math.max(.001, Math.min(.017, pr / tr.readings.length))), null === sr && null !== tr.sensorClock && (0, fr.g)(rr.kind)) {
          const Lr = (0, fr.p)(rr.kind, rr.lastClock, tr.sensorClock);
          rr.lastClock = tr.sensorClock, sr = 0 === Lr ? null : Lr
        }
        if (rr.lastReadingMs = Lr.timeStamp, this.isPreferred(rr, Lr.timeStamp))
          for (const Cr of tr.readings) {
            var Kr;
            this.sink(Cr, null !== (Kr = sr) && void 0 !== Kr ? Kr : pr, `hid${rr.openedOrder}`)
          }
      }
      isPreferred(rr, Lr) {
        const tr = rr => 1e6 * fr.l[rr.kind] + rr.openedOrder;
        for (const pr of this.controllers.values())
          if (pr !== rr && Lr - pr.lastReadingMs < 500 && tr(pr) < tr(rr)) return !1;
        return !0
      }
    }
    var Hr = tr(107);
    const Er = () => DeviceMotionEvent,
      Yr = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Hr.isMobile)(),
      Fr = () => {
        var rr;
        const Lr = null === (rr = window.screen.orientation) || void 0 === rr ? void 0 : rr.angle;
        return "number" === typeof Lr ? Lr : "number" === typeof window.orientation ? window.orientation : 0
      };
    class ir {
      constructor(rr, Lr) {
        this.sink = rr, this.onStateChanged = Lr, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((rr => {
            console.warn("Could not enable the motion sensor", rr)
          }))
        }, this.onMotion = rr => {
          const Lr = rr.rotationRate;
          if (!Lr || null === Lr.alpha && null === Lr.beta && null === Lr.gamma) return;
          const tr = null === this.lastEventMs ? 0 : (rr.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = rr.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: lr(Lr, Fr()),
            accel: null
          }, tr, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Er().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const rr = Er().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof rr) return void this.listen();
        let Lr;
        this.disarmGestureRequest();
        try {
          Lr = await rr.call(DeviceMotionEvent)
        } catch (tr) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), tr
        }
        this.wanted && ("granted" === Lr ? (this.granted = !0, this.listen()) : this.setState("denied"))
      }
      stop() {
        this.wanted = !1, this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), this.clearNoSensorTimer(), this.lastEventMs = null, this.setState("off")
      }
      armGestureRequest() {
        window.addEventListener("touchend", this.onGesture), window.addEventListener("click", this.onGesture)
      }
      disarmGestureRequest() {
        window.removeEventListener("touchend", this.onGesture), window.removeEventListener("click", this.onGesture)
      }
      listen() {
        this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), window.addEventListener("devicemotion", this.onMotion), this.setState("waiting"), this.clearNoSensorTimer(), this.noSensorTimer = setTimeout((() => {
          this.noSensorTimer = null, "waiting" === this.state && this.setState("noSensor")
        }), 3e3)
      }
      clearNoSensorTimer() {
        null !== this.noSensorTimer && (clearTimeout(this.noSensorTimer), this.noSensorTimer = null)
      }
      setState(rr) {
        this.state !== rr && (this.state = rr, this.onStateChanged())
      }
    }
    const nr = "controllerGyroStatusChanged",
      Dr = {
        oW: 0,
        OW: 0
      },
      Tr = rr => {
        var Lr, tr;
        return "undefined" === typeof document || (null === (Lr = null === (tr = document.featurePolicy) || void 0 === tr ? void 0 : tr.allowsFeature(rr)) || void 0 === Lr || Lr)
      };
    class Jr {
      constructor() {
        this.processor = new cr, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = rr => {
          const Lr = rr.gyroAiming && br.g.hasConnectedPad();
          var tr, pr;
          Lr !== this.phoneRunning && (this.phoneRunning = Lr, Lr ? null === (tr = this.phone) || void 0 === tr || tr.start() : null === (pr = this.phone) || void 0 === pr || pr.stop());
          if (rr.gyroAiming !== this.running) {
            var sr, Kr;
            if (this.running = rr.gyroAiming, this.running) null === (sr = this.hid) || void 0 === sr || sr.start().catch((rr => {
              console.warn("Could not open motion controllers", rr)
            }));
            else null === (Kr = this.hid) || void 0 === Kr || Kr.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          sr.l.qN(nr, this.getStatus())
        };
        const rr = (() => {
            var rr;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (rr = navigator.hid) && void 0 !== rr ? rr : null
          })(),
          Lr = Tr("hid");
        this.hidBlocked = null !== rr && !Lr, this.hid = rr && Lr ? new ur(rr, ((rr, Lr, tr) => {
          this.lastHidReadingMs = performance.now(), this.feed(rr, Lr, "player", tr)
        }), this.publishStatus) : null;
        const tr = Tr("accelerometer") && Tr("gyroscope");
        this.phoneBlocked = Yr() && !tr, this.phone = Yr() && tr ? new ir(((rr, Lr, tr) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(rr, Lr, "local", tr)
        }), this.publishStatus) : null, sr.l.subscribe(Sr.d, this.syncWithSettings), br.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Sr.e)()), this.publishStatus()
        })), this.syncWithSettings((0, Sr.e)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var rr, Lr, tr, pr;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (rr = null === (Lr = this.hid) || void 0 === Lr ? void 0 : Lr.getConnectedKinds()) && void 0 !== rr ? rr : [],
          phoneMotion: null !== (tr = null === (pr = this.phone) || void 0 === pr ? void 0 : pr.getState()) && void 0 !== tr ? tr : "off",
          padConnected: br.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var rr;
        await (null === (rr = this.phone) || void 0 === rr ? void 0 : rr.requestPermission())
      }
      drainLookDelta() {
        const rr = performance.now();
        rr - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = rr;
        const Lr = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const tr = (0, Sr.e)();
        return tr.gyroAiming && (rr => {
          let {
            activation: Lr,
            isHeld: tr,
            useButton: pr,
            gyroButton: sr
          } = rr;
          return "always" === Lr || tr("aiming" === Lr ? pr : sr)
        })({
          activation: tr.gyroActivation,
          isHeld: rr => kr.b.isButtonHeld(rr),
          useButton: (0, Cr.h)("use"),
          gyroButton: tr.gyroButton
        }) ? ((rr, Lr) => ({
          oW: -rr.yawDeg * Lr * Nr,
          OW: -rr.pitchDeg * Lr * Nr
        }))(Lr, tr.gyroSensitivity) : Dr
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(rr, Lr) {
        this.feed(rr, Lr, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(rr, Lr, tr, pr) {
        this.source !== pr && (this.processor.reset(), this.source = pr);
        const sr = this.processor.process(rr, Lr, tr);
        this.pendingYawDeg += sr.yawDeg, this.pendingPitchDeg += sr.pitchDeg
      }
    }
    let Wr = null;
    const Pr = () => (Wr || (Wr = new Jr), Wr),
      or = () => {
        const [rr, Lr] = (0, pr.useState)((() => Pr().getStatus()));
        return (0, Kr.d)(nr, Lr), (0, pr.useEffect)((() => {
          Lr(Pr().getStatus())
        }), []), rr
      }
  },
  10270: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => jr,
      e: () => kr,
      g: () => pr,
      h: () => br,
      k: () => Sr,
      l: () => Rr,
      o: () => vr,
      p: () => er,
      r: () => cr,
      u: () => gr,
      w: () => wr
    });
    const pr = rr => "dualShock4" === rr || "dualSense" === rr,
      sr = 1356,
      Kr = 1406,
      Cr = [{
        vendorId: sr,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: sr,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: sr,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: sr,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: sr,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Kr,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Kr,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Kr,
        productId: 8199,
        kind: "joyConRight"
      }],
      br = Cr.map((rr => {
        let {
          vendorId: Lr,
          productId: tr
        } = rr;
        return {
          vendorId: Lr,
          productId: tr
        }
      })),
      kr = (rr, Lr) => {
        var tr, pr;
        return null !== (tr = null === (pr = Cr.find((tr => tr.vendorId === rr && tr.productId === Lr))) || void 0 === pr ? void 0 : pr.kind) && void 0 !== tr ? tr : null
      },
      Sr = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Rr = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Nr = 2e3 / 32767,
      yr = 1 / 8192,
      qr = 936 / 13371,
      Br = (rr, Lr, tr) => ({
        x: rr.getInt16(Lr, !0) * tr,
        y: rr.getInt16(Lr + 2, !0) * tr,
        z: rr.getInt16(Lr + 4, !0) * tr
      }),
      ar = rr => 0 === rr.x && 0 === rr.y && 0 === rr.z,
      er = (rr, Lr, tr) => null === Lr ? null : "dualShock4" === rr ? 16 * (tr - Lr & 65535) / 3 / 1e6 : (tr - Lr >>> 0) / 3 / 1e6,
      Zr = (rr, Lr) => "joyConRight" === Lr ? {
        x: rr.y,
        y: -rr.z,
        z: -rr.x
      } : {
        x: -rr.y,
        y: rr.z,
        z: -rr.x
      },
      vr = (rr, Lr, tr, sr) => pr(rr) ? ((rr, Lr, tr, pr) => {
        const sr = ((rr, Lr, tr) => "dualShock4" === rr ? 1 === Lr && tr >= 63 ? 0 : 17 === Lr && tr >= 65 ? 2 : null : 1 === Lr && tr >= 62 ? 0 : 49 === Lr && tr >= 63 ? 1 : null)(rr, Lr, tr.byteLength);
        if (null === sr) return null;
        if (2976 === pr && 1 === Lr && 0 !== (4 & tr.getUint8(30))) return null;
        const Kr = sr + ("dualShock4" === rr ? 12 : 15),
          Cr = Br(tr, Kr, Nr),
          br = Br(tr, Kr + 6, yr);
        return ar(Cr) && ar(br) ? null : {
          readings: [{
            gyro: Cr,
            accel: br
          }],
          dtSec: null,
          sensorClock: "dualShock4" === rr ? tr.getUint16(sr + 9, !0) : tr.getUint32(sr + 27, !0)
        }
      })(rr, Lr, tr, sr) : ((rr, Lr, tr) => {
        if (48 !== Lr && 49 !== Lr || tr.byteLength < 48) return null;
        const pr = [];
        for (let sr = 0; sr < 3; sr++) {
          const Lr = Br(tr, 12 + 12 * sr, 244e-6),
            Kr = Br(tr, 18 + 12 * sr, qr);
          if (ar(Kr) && ar(Lr)) return null;
          pr.push({
            gyro: Zr(Kr, rr),
            accel: Zr(Lr, rr)
          })
        }
        return {
          readings: pr,
          dtSec: .005,
          sensorClock: null
        }
      })(rr, Lr, tr),
      wr = 1,
      xr = [0, 1, 64, 64, 0, 1, 64, 64],
      jr = (rr, Lr, tr) => new Uint8Array([15 & rr, ...xr, Lr, ...tr]),
      gr = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      cr = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9647: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Jr,
      e: () => Ir,
      f: () => gr,
      h: () => qr.j,
      k: () => or,
      o: () => Pr,
      s: () => cr,
      t: () => Or,
      x: () => qr.o,
      B: () => qr.v,
      D: () => Xr,
      E: () => qr.D,
      F: () => ir
    });
    var pr = tr(72),
      sr = tr(26),
      Kr = tr(33),
      Cr = tr(1669),
      br = tr(1429),
      kr = tr(9617),
      Sr = tr(9649),
      Rr = tr(9608),
      Nr = tr(9598),
      yr = tr(9652),
      qr = tr(1622),
      Br = tr(9600),
      ar = tr(10086),
      er = tr(5439),
      Zr = tr(122);
    class vr {
      constructor(rr) {
        this.deps = rr, this.pads = new Map
      }
      observe(rr, Lr, tr) {
        if (!this.deps.touchOnly) return;
        const pr = this.pads.get(Lr.id);
        "proven" !== pr && tr ? (this.pads.set(Lr.id, "proven"), void 0 !== pr && this.deps.onReleased(Lr, rr, rr.timestampMs - pr)) : void 0 === pr && (this.pads.set(Lr.id, rr.timestampMs), this.deps.onHeld(Lr, rr)), this.deps.setMayHide("proven" === this.pads.get(Lr.id))
      }
    }
    const wr = rr => rr.values.flatMap(((rr, Lr) => rr >= Br.X ? [String(Lr)] : [])).join(",") || "none",
      xr = (rr, Lr, pr, sr, Kr) => {
        const Cr = (0, qr.e)(),
          br = document.visibilityState,
          kr = document.hasFocus(),
          Sr = "QS" === rr ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => tr(4314))), Promise.resolve().then((() => tr(1446))), Promise.resolve().then((() => tr(144)))]).then((tr => {
          let [{
            logControllerHudHoldToGtag: Rr
          }, {
            logClientLineFromEveryPage: Nr
          }, {
            siteUsed: yr
          }] = tr;
          Rr(rr, Lr.family, null === Kr ? void 0 : Math.round(Kr / 1e3)), Nr(Sr, jr(Lr, pr, sr, Kr, Cr, br, kr, yr))
        }), (() => {}))
      },
      jr = (rr, Lr, tr, pr, sr, Kr, Cr, br) => {
        var kr;
        const Sr = {
          pad_id: rr.id.slice(0, 120),
          pad_family: rr.family,
          pad_mapping: null !== (kr = null === tr || void 0 === tr ? void 0 : tr.mapping) && void 0 !== kr ? kr : "unread",
          pad_axes: tr ? String(tr.axes.length) : "unread",
          pad_buttons: tr ? String(tr.buttons.length) : "unread",
          pressed: wr(Lr),
          ms_since_touch: null === sr ? "none" : String(Math.round(Lr.timestampMs - sr)),
          visibility: Kr,
          focused: String(Cr),
          site: br
        };
        return null !== pr && (Sr.held_ms = String(Math.round(pr))), Sr
      };
    const gr = rr => !rr.repeat && !(0, ar.c)(rr.key),
      cr = "PadHidesCursor";
    let lr = !1;
    const fr = rr => {
        rr !== lr && (lr = rr, document.documentElement.classList.toggle(cr, rr))
      },
      ur = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(rr) {
          let Lr = !1,
            tr = !1;
          rr.values.forEach(((rr, pr) => {
            const sr = rr >= (this.buttonsDown[pr] ? Br.Y : Br.X);
            sr && !this.buttonsDown[pr] && (Lr = !0, tr = !0), this.buttonsDown[pr] = sr
          }));
          return [rr.leftStick, rr.rightStick].forEach(((rr, pr) => {
            const sr = this.stickAnchors[pr];
            Math.hypot(rr.x, rr.y) < (sr ? Br.Y : .3) ? this.stickAnchors[pr] = null : (!sr || Math.hypot(rr.x - sr.x, rr.y - sr.y) >= .3) && (this.stickAnchors[pr] = {
              x: rr.x,
              y: rr.y
            }, Lr = !0, tr ||= !sr)
          })), Lr && (this.lastActivityMs = rr.timestampMs), this.onlyMovedOn = Lr && !tr, Lr
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(rr) {
          return !(rr - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((rr => rr)) || this.stickAnchors.some((rr => null !== rr)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((rr => null !== rr))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      Hr = (Er = () => Nr.g.getActiveGamepad(), new vr({
        touchOnly: "touchOnly" === (0, Zr.c)(),
        setMayHide: qr.r,
        onHeld: (rr, Lr) => {
          xr("QS", rr, Lr, Er(), null)
        },
        onReleased: (rr, Lr, tr) => {
          xr("released", rr, Lr, Er(), tr)
        }
      }));
    var Er;
    let Yr = null,
      Fr = !1;
    const ir = () => Fr;
    let nr = null,
      Dr = !1,
      Tr = null;
    const Jr = () => Tr;
    let Wr = !1;
    const Pr = (rr, Lr) => {
        if (!ur.observe(rr)) return !1;
        if (Hr.observe(rr, Lr, ur.isStickOffRest()), Wr && ur.wasOnlyMoveOn() && !(0, qr.j)()) return !1;
        Wr = !1, Fr = !1;
        const tr = !(0, qr.j)();
        return tr && (Yr = rr, Tr = !lr && Dr && nr ? {
          ...nr
        } : null), Dr = !1, (0, qr.o)("gamepad"), fr(!0), (0, yr.q)((0, kr.h)()), tr
      },
      or = rr => !(0, qr.j)() || rr === Yr,
      Or = () => {
        ur.reset()
      },
      Ar = () => {
        const rr = sr.d.get("activeInputDevice"),
          Lr = "gamepad" === rr ? Nr.g.getActivePad() : null;
        return {
          device: rr,
          inGame: (0, br.y)(),
          padMovesMouse: null !== Lr && (0, Rr.g)(Lr.id)
        }
      },
      dr = rr => {
        document.pointerLockElement ? nr = null : (nr ??= {
          x: 0,
          y: 0
        }, nr.x = rr.clientX, nr.y = rr.clientY)
      },
      Ir = () => {
        const rr = new er.e,
          Lr = Lr => {
            rr.reset(), Wr = !1, (0, qr.o)(Lr)
          },
          tr = rr => {
            if (rr.isTrusted) {
              if (rr instanceof KeyboardEvent) {
                if ((0, qr.n)(rr), !gr(rr)) return;
                Fr = !0
              }
              if (rr instanceof PointerEvent && "touch" === rr.pointerType) return nr = null, void Lr("touch");
              rr instanceof PointerEvent && (dr(rr), Dr = !0), ("pointerdown" !== rr.type || (rr => {
                let {
                  device: Lr,
                  inGame: tr,
                  padMovesMouse: pr
                } = rr;
                return !("gamepad" === Lr && pr && tr)
              })(Ar())) && Lr("keyboardMouse")
            }
          },
          pr = rr => {
            rr.isTrusted && (nr = null, Lr("touch"))
          },
          Cr = rr => {
            rr.isTrusted && "touch" !== rr.pointerType && !rr.relatedTarget && (nr = null)
          },
          br = tr => {
            if (!tr.isTrusted || "touch" === tr.pointerType) return;
            dr(tr);
            const pr = tr.movementX || 0,
              Kr = tr.movementY || 0;
            if (0 === pr && 0 === Kr) return;
            if (Dr = !0, fr(!1), "keyboardMouse" === sr.d.get("activeInputDevice")) return;
            const Cr = ur.isHolding(tr.timeStamp),
              br = Ar(),
              kr = (rr => {
                let {
                  device: Lr,
                  inGame: tr,
                  padMovesMouse: pr,
                  padHolding: sr
                } = rr;
                return ("gamepad" !== Lr || !pr) && "keyboardMouse" !== Lr && (tr || !sr)
              })({
                ...br,
                inGame: br.inGame && (0, Sr.e)(),
                padHolding: Cr
              });
            kr && rr.add(pr, Kr, tr.timeStamp) && (Lr("keyboardMouse"), Wr = ur.isStickOffRest())
          },
          kr = rr => {
            fr("gamepad" === rr)
          },
          Rr = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", tr, Rr), window.addEventListener("pointerdown", tr, Rr), window.addEventListener("wheel", tr, Rr), window.addEventListener("touchstart", pr, Rr), window.addEventListener("pointermove", br, Rr), window.addEventListener("pointerout", Cr, Rr);
        const Nr = Kr.l.subscribe("appManagerUpdated|activeInputDevice", kr);
        return kr(sr.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", tr, Rr), window.removeEventListener("pointerdown", tr, Rr), window.removeEventListener("wheel", tr, Rr), window.removeEventListener("touchstart", pr, Rr), window.removeEventListener("pointermove", br, Rr), window.removeEventListener("pointerout", Cr, Rr), nr = null, Kr.l.unsubscribe(Nr), fr(!1)
        }
      },
      Xr = () => {
        const [rr, Lr] = (0, pr.useState)(kr.h);
        return (0, Cr.d)(kr.c, (() => {
          Lr((0, kr.h)())
        })), (0, Cr.d)(Nr.d, (() => {
          Lr((0, kr.h)())
        })), rr
      }
  },
  9625: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr,
      e: () => sr
    });
    const pr = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      sr = rr => pr.includes(rr)
  },
  10120: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      f: () => Kr,
      h: () => kr,
      l: () => br
    });
    var pr = tr(1669),
      sr = tr(1638);
    const Kr = "controllerInventoryCursorChanged",
      Cr = {
        showing: !1,
        kind: null,
        holding: !1,
        slotHasItem: !1,
        pressHints: null,
        hasCategories: !1,
        hasList: !1,
        openButtonCloses: !1,
        steppingSlots: !1,
        quickMoveToHotbar: !1,
        dropStackHold: null,
        hotbarPicking: !1
      },
      br = () => {
        var rr, Lr;
        return (0, pr.g)(Kr, null !== (rr = null === (Lr = (0, sr.f)()) || void 0 === Lr ? void 0 : Lr.getInventoryCursorState()) && void 0 !== rr ? rr : Cr)
      },
      kr = () => {
        var rr, Lr;
        return null !== (rr = null === (Lr = (0, sr.f)()) || void 0 === Lr ? void 0 : Lr.isPadSteppingSlots()) && void 0 !== rr && rr
      }
  },
  10116: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr,
      f: () => br,
      h: () => kr,
      j: () => Cr,
      n: () => Kr,
      p: () => Rr,
      s: () => Nr
    });
    let pr = null;
    const sr = new Set,
      Kr = rr => (pr = rr, () => {
        if (pr === rr) {
          pr = null;
          for (const rr of sr) rr()
        }
      }),
      Cr = rr => (sr.add(rr), () => {
        sr.delete(rr)
      }),
      br = () => pr,
      kr = () => null !== pr;
    let Sr = null;
    const Rr = rr => {
        Sr = rr
      },
      Nr = () => {
        const rr = Sr;
        return Sr = null, rr
      },
      yr = (rr, Lr) => {
        var tr, pr;
        return null !== (tr = null !== (pr = rr.find((rr => rr.element === Lr))) && void 0 !== pr ? pr : rr.find((rr => rr.element.contains(Lr)))) && void 0 !== tr ? tr : null
      }
  },
  10122: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      i: () => Cr
    });
    var pr = tr(72);
    const sr = new WeakMap,
      Kr = rr => {
        var Lr, tr;
        return null !== (Lr = null === (tr = sr.get(rr)) || void 0 === tr ? void 0 : tr.current) && void 0 !== Lr ? Lr : null
      },
      Cr = (rr, Lr) => {
        const tr = (0, pr.useRef)(Lr);
        tr.current = Lr;
        const Kr = (0, pr.useRef)(null);
        (0, pr.useEffect)((() => {
          const Lr = rr.current,
            pr = Kr.current;
          Lr !== pr && (pr && sr.get(pr) === tr && sr.delete(pr), Kr.current = Lr, Lr && sr.set(Lr, tr))
        })), (0, pr.useEffect)((() => () => {
          const rr = Kr.current;
          rr && sr.get(rr) === tr && sr.delete(rr), Kr.current = null
        }), [])
      }
  },
  10244: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => Sr,
      i: () => Nr,
      m: () => Rr,
      q: () => kr,
      r: () => qr
    });
    var pr = tr(33),
      sr = tr(2339),
      Kr = tr(1638),
      Cr = tr(1622);
    const br = rr => {
        var Lr, tr;
        return (0, Cr.j)() && null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getGlyphForNoaAction(rr)) && void 0 !== Lr ? Lr : null
      },
      kr = "controllerGlyph:",
      Sr = rr => {
        var Lr, tr;
        return null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getPadGlyphIconName(rr)) && void 0 !== Lr ? Lr : `${kr}xbox/${rr}`
      },
      Rr = rr => rr.startsWith(kr),
      Nr = rr => {
        var Lr, tr;
        return Rr(rr) && null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getPadGlyphIconUrl(rr)) && void 0 !== Lr ? Lr : null
      },
      yr = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Cr.c, sr.d, sr.c],
      qr = rr => {
        const Lr = yr.map((Lr => pr.l.subscribe(Lr, rr)));
        return () => {
          for (const rr of Lr) pr.l.unsubscribe(rr)
        }
      }
  },
  9649: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr,
      e: () => Rr,
      i: () => kr,
      l: () => br
    });
    var pr = tr(26),
      sr = tr(1864),
      Kr = tr(2003);
    const Cr = new Map,
      br = (rr, Lr) => (Cr.has(rr) && console.warn(`Gameplay blocker "${rr}" registered twice; the newer one replaces it.`), Cr.set(rr, Lr), () => {
        Cr.get(rr) === Lr && Cr.delete(rr)
      }),
      kr = () => (0, Kr.d)(document.activeElement),
      Sr = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Lr, tr] of Cr)
          if (!rr.includes(Lr) && tr()) return Lr;
        return null
      },
      Rr = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === pr.d.get("gameState") && (!(0, sr.s)() && (!kr() && null === Sr(rr)))
      }
  },
  9600: (rr, Lr, tr) => {
    tr.d(Lr, {
      $: () => sr,
      A: () => cr,
      D: () => Kr,
      F: () => Nr,
      G: () => wr,
      H: () => Yr,
      L: () => xr,
      P: () => Zr,
      T: () => er,
      V: () => Sr,
      X: () => yr,
      Y: () => qr,
      ab: () => pr,
      d: () => ir,
      db: () => gr,
      eb: () => Hr,
      gb: () => Fr,
      h: () => Er,
      j: () => Rr,
      jb: () => jr,
      m: () => kr,
      q: () => br,
      s: () => lr,
      w: () => vr
    });
    const pr = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      sr = pr.length,
      Kr = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(sr).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: rr
        }
      },
      Cr = Object.fromEntries(pr.map(((rr, Lr) => [rr, Lr]))),
      br = rr => Cr[rr],
      kr = function(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const pr = Math.hypot(rr.x, rr.y);
        if (pr <= Lr) return {
          x: 0,
          y: 0
        };
        const sr = Math.min(1, (pr - Lr) / Math.max(1e-4, tr - Lr));
        return {
          x: rr.x / pr * sr,
          y: rr.y / pr * sr
        }
      },
      Sr = ["exponential", "linear", "boost"],
      Rr = (rr, Lr) => {
        const tr = Math.hypot(rr.x, rr.y);
        if (0 === tr) return {
          x: 0,
          y: 0
        };
        const pr = ((rr, Lr) => {
          const tr = Math.max(0, Math.min(1, rr));
          return "linear" === Lr ? tr : tr * tr
        })(tr, Lr);
        return {
          x: rr.x / tr * pr,
          y: rr.y / tr * pr
        }
      },
      Nr = .5,
      yr = .3,
      qr = .2,
      Br = br("LT"),
      ar = br("RT"),
      er = rr => rr === Br || rr === ar,
      Zr = (rr, Lr) => {
        const tr = br(Lr);
        return er(tr) ? rr[tr] > .35 : rr[tr] >= Nr
      },
      vr = (rr, Lr) => rr.map(((rr, tr) => er(tr) ? Lr[tr] ? rr > .35 : rr >= .55 : rr >= Nr)),
      wr = ["Up", "Down", "Left", "Right"],
      xr = rr => wr.includes(rr),
      jr = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(rr.x, rr.y) < Lr ? null : Math.abs(rr.x) > Math.abs(rr.y) ? rr.x > 0 ? "Right" : "Left" : rr.y > 0 ? "Down" : "Up"
      },
      gr = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      cr = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      lr = ["default", "slow", "off"],
      fr = 800,
      ur = 250,
      Hr = (rr, Lr) => "off" === Lr ? null : "slow" === Lr ? {
        initialDelayMs: Math.max(rr.initialDelayMs, fr),
        intervalMs: Math.max(rr.intervalMs, ur)
      } : rr;
    class Er {
      constructor(rr) {
        this.readTiming = rr, this.QS = !1, this.timing = null, this.nextFireMs = 0
      }
      update(rr, Lr) {
        return rr ? this.QS ? !!(this.timing && Lr >= this.nextFireMs) && (this.nextFireMs = Lr + this.timing.intervalMs, !0) : (this.QS = !0, this.timing = this.readTiming(), this.nextFireMs = Lr + (null !== (tr = null === (pr = this.timing) || void 0 === pr ? void 0 : pr.initialDelayMs) && void 0 !== tr ? tr : 0), !0) : (this.QS = !1, !1);
        var tr, pr
      }
      reset() {
        this.QS = !1
      }
    }
    const Yr = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Fr = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class ir {
      constructor(rr) {
        this.timer = rr, this.direction = null
      }
      update(rr, Lr) {
        return rr !== this.direction && (this.timer.reset(), this.direction = rr), this.timer.update(null !== rr, Lr) ? rr : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10129: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      e: () => Kr
    });
    let pr = -1 / 0;
    const sr = () => {
        pr = performance.now()
      },
      Kr = rr => performance.now() - pr < rr
  },
  10095: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      h: () => Kr
    });
    var pr = tr(9617),
      sr = tr(9600);
    const Kr = rr => (0, sr.eb)(rr, (0, pr.e)().buttonRepeat),
      Cr = rr => new sr.h((() => Kr(rr)))
  },
  9636: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => kr,
      c: () => Kr,
      f: () => br
    });
    var pr = tr(33),
      sr = tr(9617);
    const Kr = (rr, Lr) => "OpenShop" === rr ? "shop" === Lr : "OpenLobbyLeaderboard" !== rr || "leaderboard" === Lr;
    let Cr = !1;
    const br = rr => {
        rr !== Cr && (Cr = rr, pr.l.qN(sr.c, (0, sr.e)()))
      },
      kr = () => ((rr, Lr) => "shop" === rr && Lr ? "shop" : "leaderboard")((0, sr.e)().leaderboardButton, Cr)
  },
  9627: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => br,
      D: () => jr,
      E: () => yr,
      F: () => qr,
      G: () => Nr,
      I: () => xr,
      M: () => Sr,
      N: () => Zr,
      Q: () => ur,
      U: () => wr,
      W: () => ar,
      Y: () => er,
      _: () => Br,
      bb: () => vr,
      c: () => Dr,
      f: () => Jr,
      fb: () => Fr,
      h: () => Hr,
      hb: () => Kr,
      j: () => Cr,
      lb: () => gr,
      n: () => fr,
      nb: () => Tr,
      q: () => cr,
      r: () => ir,
      rb: () => lr,
      s: () => nr,
      w: () => Rr,
      z: () => kr
    });
    var pr = tr(9612),
      sr = tr(9600);
    const Kr = {
        min: 25,
        max: 500,
        step: 5
      },
      Cr = {
        min: 25,
        max: 100,
        step: 5
      },
      br = {
        min: 0,
        max: .4,
        step: .01
      },
      kr = {
        min: 25,
        max: 300,
        step: 5
      },
      Sr = {
        min: .5,
        max: 6,
        step: .1
      },
      Rr = (rr, Lr) => {
        if (!Number.isFinite(rr)) return Lr.min;
        const tr = Lr.min + Math.round((rr - Lr.min) / Lr.step) * Lr.step,
          pr = Math.min(Lr.max, Math.max(Lr.min, tr));
        return Math.round(1e3 * pr) / 1e3
      },
      Nr = rr => `${Math.round(rr)}%`,
      yr = rr => Nr(100 * rr),
      qr = rr => `${rr.toFixed(1)}\xd7`,
      Br = [{
        value: "auto",
        labelKey: "controller:settingsPromptAuto"
      }, {
        value: "xbox",
        labelKey: "controller:settingsPromptXbox"
      }, {
        value: "playstation",
        labelKey: "controller:settingsPromptPlayStation"
      }, {
        value: "nintendo",
        labelKey: "controller:settingsPromptNintendo"
      }, {
        value: "steamdeck",
        labelKey: "controller:settingsPromptSteamDeck"
      }, {
        value: "generic",
        labelKey: "controller:settingsPromptGeneric"
      }],
      ar = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      er = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Zr = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      vr = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      wr = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      xr = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      jr = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      gr = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      cr = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      lr = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      fr = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      ur = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Hr = {
        jump: "controller:settingsActionJump",
        sneak: "controller:settingsActionSneak",
        sneakToggle: "controller:settingsActionSneakToggle",
        zoom: "controller:settingsActionZoom",
        sprint: "controller:settingsActionSprint",
        attack: "controller:settingsActionAttack",
        use: "controller:settingsActionUse",
        hotbarPrevious: "controller:settingsActionHotbarPrevious",
        hotbarNext: "controller:settingsActionHotbarNext",
        inventory: "controller:settingsActionInventory",
        actionButton: "controller:settingsActionActionButton",
        perspective: "controller:settingsActionPerspective",
        pickBlock: "controller:settingsActionPickBlock",
        drop: "controller:settingsActionDrop",
        emoteWheel: "controller:settingsActionEmoteWheel",
        chat: "controller:settingsActionChat",
        pause: "controller:settingsActionPause",
        leaderboard: "controller:settingsActionLeaderboard",
        menuConfirm: "controller:settingsActionMenuConfirm",
        menuBack: "controller:settingsActionMenuBack",
        menuTabPrevious: "controller:settingsActionMenuTabPrevious",
        menuTabNext: "controller:settingsActionMenuTabNext",
        menuPageUp: "controller:settingsActionMenuPageUp",
        menuPageDown: "controller:settingsActionMenuPageDown",
        menuSecondary: "controller:settingsActionMenuSecondary",
        menuToggleCursor: "controller:settingsActionMenuToggleCursor",
        inventoryPrimary: "controller:settingsActionInventoryPrimary",
        inventorySecondary: "controller:settingsActionInventorySecondary",
        inventoryQuickMove: "controller:settingsActionInventoryQuickMove",
        inventoryClose: "controller:settingsActionInventoryClose",
        inventoryPanelPrevious: "controller:settingsActionInventoryPanelPrevious",
        inventoryPanelNext: "controller:settingsActionInventoryPanelNext",
        inventoryDrop: "controller:settingsActionInventoryDrop",
        inventoryHotbarSwap: "controller:settingsActionInventoryHotbarSwap",
        keyboardType: "controller:settingsActionKeyboardType",
        keyboardBackspace: "controller:settingsActionKeyboardBackspace",
        keyboardSpace: "controller:settingsActionKeyboardSpace",
        keyboardCaretLeft: "controller:settingsActionKeyboardCaretLeft",
        keyboardCaretRight: "controller:settingsActionKeyboardCaretRight",
        keyboardShift: "controller:settingsActionKeyboardShift",
        keyboardSymbols: "controller:settingsActionKeyboardSymbols",
        keyboardSubmit: "controller:settingsActionKeyboardSubmit",
        keyboardClose: "controller:settingsActionKeyboardClose",
        keyboardChannel: "controller:settingsActionKeyboardChannel"
      },
      Er = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Yr = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Fr = pr.c.map((rr => {
        let {
          group: Lr,
          actions: tr
        } = rr;
        const pr = tr.map((rr => ({
          kind: "action",
          action: rr
        })));
        return {
          titleKey: Er[Lr],
          rows: "gameplay" === Lr ? [...Yr, ...pr] : pr
        }
      })),
      ir = sr.ab.filter((rr => "Home" !== rr)),
      nr = 1e4;
    class Dr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = rr, this.openButton = Lr, this.accepts = tr, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(rr, Lr) {
        var tr;
        this.updateIgnored(rr, Lr);
        const pr = Lr - (null !== (tr = this.startMs) && void 0 !== tr ? tr : Lr) >= 250;
        for (const sr of ir)
          if (sr !== this.cancelButton && pr && !this.ignoredUntilMs.has(sr) && rr.wasPressed(sr) && this.accepts(sr)) return {
            kind: "bind",
            button: sr
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (rr.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Lr
        }
        return null === this.cancelDownAtMs ? null : rr.isHeld(this.cancelButton) && Lr - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : rr.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(rr) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (rr - this.cancelDownAtMs) / 700)
      }
      updateIgnored(rr, Lr) {
        if (null === this.startMs) {
          this.startMs = Lr;
          for (const Lr of ir) rr.isDown(Lr) && this.ignoredUntilMs.set(Lr, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Lr + 250)
        }
        for (const [tr, pr] of this.ignoredUntilMs) {
          const sr = rr.isDown(tr);
          pr === 1 / 0 ? sr || tr !== this.openButton ? sr || this.ignoredUntilMs.delete(tr) : this.ignoredUntilMs.set(tr, Lr + 250) : Lr >= pr ? this.ignoredUntilMs.delete(tr) : sr && this.ignoredUntilMs.set(tr, 1 / 0)
        }
      }
    }
    const Tr = 6e3;
    class Jr {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(rr, Lr) {
        let {
          pressed: tr,
          QS: pr
        } = rr;
        if (tr) {
          const rr = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== rr && Lr - rr < 1500 ? [...this.pressesAtMs, Lr] : [Lr], this.pressesAtMs.length >= 3) return 1
        }
        return pr ? (this.downAtMs ??= Lr, Math.min(1, (Lr - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10141: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => sr
    });
    let pr = null;
    const sr = function(rr) {
        const Lr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pr = Lr, () => {
          pr === Lr && (pr = null)
        }
      },
      Kr = () => {
        var rr;
        return null !== (rr = pr) && void 0 !== rr && rr.canCycle() ? pr.cycle : null
      }
  },
  6289: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      f: () => Cr
    });
    var pr = tr(72);
    const sr = new WeakMap,
      Kr = rr => {
        var Lr;
        const tr = rr.closest("[data-pad-slider]");
        return tr && null !== (Lr = sr.get(tr)) && void 0 !== Lr ? Lr : null
      },
      Cr = (rr, Lr) => {
        const tr = (0, pr.useRef)(Lr);
        tr.current = Lr, (0, pr.useEffect)((() => {
          if (rr.current) return ((rr, Lr) => (sr.set(rr, Lr), () => {
            sr.get(rr) === Lr && sr.delete(rr)
          }))(rr.current, {
            adjust: rr => {
              tr.current.adjust(rr)
            },
            setFraction: rr => {
              tr.current.setFraction(rr)
            },
            endDrag: () => {
              tr.current.endDrag()
            }
          })
        }), [rr])
      }
  },
  10237: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => Cr,
      i: () => Kr,
      l: () => pr,
      o: () => br,
      p: () => Sr,
      q: () => Rr
    });
    const pr = "controllerActionWheelOpen",
      sr = "controllerActionWheelAim",
      Kr = "controllerActionWheelCommit",
      Cr = "controllerActionWheelClose",
      br = "controllerActionWheelPick";
    let kr = !1;
    const Sr = () => kr,
      Rr = rr => {
        kr = rr
      }
  },
  10234: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      f: () => sr
    });
    let pr = 0;
    const sr = () => {
        pr++
      },
      Kr = () => pr
  },
  10137: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr,
      g: () => sr,
      h: () => Cr,
      k: () => Kr,
      n: () => pr,
      q: () => Sr
    });
    const pr = "controllerQuickChatWheelOpen",
      sr = "controllerQuickChatWheelAim",
      Kr = "controllerQuickChatWheelCommit",
      Cr = "controllerQuickChatWheelClose";
    let br = !1;
    const kr = () => br,
      Sr = rr => {
        br = rr
      }
  },
  10157: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      h: () => sr
    });
    var pr = tr(33);
    const sr = "localBlockBroken";

    function Kr() {
      return {
        onPlayerChangeBlock(rr, Lr, tr, Kr, Cr, br) {
          "Air" === br && pr.l.qN(sr)
        }
      }
    }
  },
  10150: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(1392);

    function sr(rr, Lr) {
      var tr, sr;
      try {
        const tr = (0, pr.b)();
        if ("function" === typeof tr) {
          const pr = new tr(rr, Lr);
          if (pr.type === rr) return pr
        }
      } catch {}
      const Kr = document.createEvent("Event");
      return Kr.initEvent(rr, null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.bubbles) && void 0 !== tr && tr, null !== (sr = null === Lr || void 0 === Lr ? void 0 : Lr.cancelable) && void 0 !== sr && sr), Kr
    }
  },
  10196: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(10199),
      sr = tr(674),
      Kr = tr(144);

    function Cr(rr) {
      var Lr, tr;
      if ((0, sr.R)(rr)) return !0;
      const Cr = null !== (Lr = null === (tr = Kr.siteUsedData[Kr.siteUsed]) || void 0 === tr ? void 0 : tr.adConfig.showRewardedAds) && void 0 !== Lr && Lr;
      for (const sr in rr) {
        const Lr = rr[sr];
        if (null !== Lr && void 0 !== Lr && Lr.items)
          for (const rr in Lr.items)
            if ((0, pr.j)(Lr.items[rr], Cr)) return !1
      }
      return !0
    }
  },
  10242: () => {},
  9659: (rr, Lr, tr) => {
    var pr = {
      "./nintendo/A.svg": 9667,
      "./nintendo/B.svg": 9672,
      "./nintendo/Down.svg": 9681,
      "./nintendo/Home.svg": 9690,
      "./nintendo/LB.svg": 9694,
      "./nintendo/LS.svg": 9698,
      "./nintendo/LT.svg": 9704,
      "./nintendo/Left.svg": 9709,
      "./nintendo/LeftStick.svg": 9716,
      "./nintendo/Menu.svg": 9725,
      "./nintendo/RB.svg": 9731,
      "./nintendo/RS.svg": 9738,
      "./nintendo/RT.svg": 9742,
      "./nintendo/Right.svg": 9747,
      "./nintendo/RightStick.svg": 9753,
      "./nintendo/Up.svg": 9755,
      "./nintendo/View.svg": 9758,
      "./nintendo/X.svg": 9761,
      "./nintendo/Y.svg": 9767,
      "./playstation/A.svg": 9774,
      "./playstation/B.svg": 9776,
      "./playstation/Down.svg": 9785,
      "./playstation/Home.svg": 9794,
      "./playstation/LB.svg": 9797,
      "./playstation/LS.svg": 9803,
      "./playstation/LT.svg": 9810,
      "./playstation/Left.svg": 9818,
      "./playstation/LeftStick.svg": 9827,
      "./playstation/Menu.svg": 9833,
      "./playstation/RB.svg": 9839,
      "./playstation/RS.svg": 9842,
      "./playstation/RT.svg": 9844,
      "./playstation/Right.svg": 9846,
      "./playstation/RightStick.svg": 9853,
      "./playstation/Up.svg": 9860,
      "./playstation/View.svg": 9866,
      "./playstation/X.svg": 9875,
      "./playstation/Y.svg": 9878,
      "./steamdeck/A.svg": 9881,
      "./steamdeck/B.svg": 9883,
      "./steamdeck/Down.svg": 9885,
      "./steamdeck/Home.svg": 9891,
      "./steamdeck/LB.svg": 9896,
      "./steamdeck/LS.svg": 9903,
      "./steamdeck/LT.svg": 9910,
      "./steamdeck/Left.svg": 9915,
      "./steamdeck/LeftStick.svg": 9919,
      "./steamdeck/Menu.svg": 9921,
      "./steamdeck/RB.svg": 9924,
      "./steamdeck/RS.svg": 9929,
      "./steamdeck/RT.svg": 9934,
      "./steamdeck/Right.svg": 9940,
      "./steamdeck/RightStick.svg": 9943,
      "./steamdeck/Up.svg": 9952,
      "./steamdeck/View.svg": 9960,
      "./steamdeck/X.svg": 9966,
      "./steamdeck/Y.svg": 9972,
      "./xbox/A.svg": 9980,
      "./xbox/B.svg": 9989,
      "./xbox/Down.svg": 9995,
      "./xbox/Home.svg": 10002,
      "./xbox/LB.svg": 10007,
      "./xbox/LS.svg": 10012,
      "./xbox/LT.svg": 10016,
      "./xbox/Left.svg": 10019,
      "./xbox/LeftStick.svg": 10025,
      "./xbox/Menu.svg": 10030,
      "./xbox/RB.svg": 10034,
      "./xbox/RS.svg": 10040,
      "./xbox/RT.svg": 10047,
      "./xbox/Right.svg": 10053,
      "./xbox/RightStick.svg": 10058,
      "./xbox/Up.svg": 10062,
      "./xbox/View.svg": 10066,
      "./xbox/X.svg": 10075,
      "./xbox/Y.svg": 10079
    };

    function sr(rr) {
      var Lr = Kr(rr);
      return tr(Lr)
    }

    function Kr(rr) {
      if (!tr.o(pr, rr)) {
        var Lr = new Error("Cannot find module '" + rr + "'");
        throw Lr.code = "MODULE_NOT_FOUND", Lr
      }
      return pr[rr]
    }
    sr.keys = function() {
      return Object.keys(pr)
    }, sr.resolve = Kr, rr.exports = sr, sr.id = 9659
  },
  9667: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9672: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9681: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9690: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9694: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  9698: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9704: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  9709: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9716: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9725: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  9731: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  9738: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9742: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  9747: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9753: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9755: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9758: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  9761: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  9767: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  9774: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  9776: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  9785: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  9794: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9797: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  9803: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  9810: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  9818: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  9827: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9833: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  9839: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  9842: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  9844: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  9846: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  9853: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9860: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  9866: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  9875: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  9878: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  9881: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9883: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9885: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9891: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  9896: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  9903: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9910: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  9915: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9919: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9921: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  9924: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  9929: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9934: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RT.a0523211130959598bed.svg"
  },
  9940: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9943: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9952: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9960: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  9966: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9972: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  9980: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9989: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9995: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10002: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10007: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10012: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10016: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10019: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10025: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10030: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10034: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10040: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10047: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10053: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10058: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10062: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10066: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10075: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10079: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);