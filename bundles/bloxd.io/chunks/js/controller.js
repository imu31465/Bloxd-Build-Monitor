export const id = 37;
export const ids = [37];
export const modules = {
  10755: (ss, ws, Gs) => {
    var us = {
      "./nintendo/A.svg": 10759,
      "./nintendo/B.svg": 10766,
      "./nintendo/Down.svg": 10774,
      "./nintendo/Home.svg": 10782,
      "./nintendo/LB.svg": 10786,
      "./nintendo/LS.svg": 10795,
      "./nintendo/LT.svg": 10798,
      "./nintendo/Left.svg": 10803,
      "./nintendo/LeftStick.svg": 10809,
      "./nintendo/Menu.svg": 10814,
      "./nintendo/RB.svg": 10819,
      "./nintendo/RS.svg": 10827,
      "./nintendo/RT.svg": 10829,
      "./nintendo/Right.svg": 10836,
      "./nintendo/RightStick.svg": 10840,
      "./nintendo/Up.svg": 10844,
      "./nintendo/View.svg": 10851,
      "./nintendo/X.svg": 10855,
      "./nintendo/Y.svg": 10857,
      "./playstation/A.svg": 10866,
      "./playstation/B.svg": 10869,
      "./playstation/Down.svg": 10871,
      "./playstation/Home.svg": 10875,
      "./playstation/LB.svg": 10882,
      "./playstation/LS.svg": 10885,
      "./playstation/LT.svg": 10890,
      "./playstation/Left.svg": 10896,
      "./playstation/LeftStick.svg": 10898,
      "./playstation/Menu.svg": 10900,
      "./playstation/RB.svg": 10903,
      "./playstation/RS.svg": 10909,
      "./playstation/RT.svg": 10918,
      "./playstation/Right.svg": 10926,
      "./playstation/RightStick.svg": 10930,
      "./playstation/Up.svg": 10933,
      "./playstation/View.svg": 10935,
      "./playstation/X.svg": 10939,
      "./playstation/Y.svg": 10941,
      "./steamdeck/A.svg": 10947,
      "./steamdeck/B.svg": 10954,
      "./steamdeck/Down.svg": 10962,
      "./steamdeck/Home.svg": 10971,
      "./steamdeck/LB.svg": 10980,
      "./steamdeck/LS.svg": 10984,
      "./steamdeck/LT.svg": 10990,
      "./steamdeck/Left.svg": 10993,
      "./steamdeck/LeftStick.svg": 11002,
      "./steamdeck/Menu.svg": 11008,
      "./steamdeck/RB.svg": 11017,
      "./steamdeck/RS.svg": 11019,
      "./steamdeck/RT.svg": 11028,
      "./steamdeck/Right.svg": 11035,
      "./steamdeck/RightStick.svg": 11037,
      "./steamdeck/Up.svg": 11045,
      "./steamdeck/View.svg": 11050,
      "./steamdeck/X.svg": 11053,
      "./steamdeck/Y.svg": 11060,
      "./xbox/A.svg": 11064,
      "./xbox/B.svg": 11073,
      "./xbox/Down.svg": 11080,
      "./xbox/Home.svg": 11089,
      "./xbox/LB.svg": 11093,
      "./xbox/LS.svg": 11101,
      "./xbox/LT.svg": 11109,
      "./xbox/Left.svg": 11118,
      "./xbox/LeftStick.svg": 11120,
      "./xbox/Menu.svg": 11127,
      "./xbox/RB.svg": 11135,
      "./xbox/RS.svg": 11138,
      "./xbox/RT.svg": 11143,
      "./xbox/Right.svg": 11152,
      "./xbox/RightStick.svg": 11154,
      "./xbox/Up.svg": 11159,
      "./xbox/View.svg": 11163,
      "./xbox/X.svg": 11172,
      "./xbox/Y.svg": 11174
    };

    function ns(ss) {
      var ws = cs(ss);
      return Gs(ws)
    }

    function cs(ss) {
      if (!Gs.o(us, ss)) {
        var ws = new Error("Cannot find module '" + ss + "'");
        throw ws.code = "MODULE_NOT_FOUND", ws
      }
      return us[ss]
    }
    ns.keys = function() {
      return Object.keys(us)
    }, ns.resolve = cs, ss.exports = ns, ns.id = 10755
  },
  7275: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => qs,
      h: () => ms,
      k: () => ks,
      n: () => Cs
    });
    var us = Gs(67),
      ns = Gs(7282),
      cs = Gs(6104),
      Es = Gs(1629),
      Ks = Gs(4546),
      bs = Gs(1294),
      os = Gs.n(bs),
      Zs = Gs(1618),
      Us = Gs(2090),
      Ps = Gs(7299),
      xs = Gs(1481);

    function qs(ss) {
      let {
        label: ws,
        onClick: Gs,
        checked: us,
        circleInfoText: ns,
        className: Ks,
        disabled: bs,
        note: Zs
      } = ss;
      return (0, xs.jsxs)("div", {
        "aria-disabled": bs || void 0,
        "data-pad-focusable": !0,
        className: os()("SettingBox CheckboxContainer", {
          [Ks]: Ks,
          SettingBoxDisabled: bs
        }),
        onClick: () => {
          bs || Gs(!us)
        },
        children: [(0, xs.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, xs.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, xs.jsx)(cs.e, {
              className: "SettingsCheckbox",
              checked: us,
              disabled: bs,
              onChange: () => {}
            })
          }), (0, xs.jsxs)("div", {
            className: "CheckboxText",
            children: [ws, ns && (0, xs.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, xs.jsx)(Es.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: ns
              })
            })]
          })]
        }), Zs && (0, xs.jsx)("div", {
          className: "SettingNote",
          children: Zs
        })]
      })
    }

    function ks(ss) {
      let {
        name: ws,
        onChange: Gs,
        min: ns,
        max: cs,
        step: Ks,
        initValue: bs,
        circleInfoText: Zs,
        format: Us,
        formatLabel: Ps = Us,
        className: qs,
        padStep: ks,
        disabled: Qs = !1,
        selectableMax: Ms,
        cappedNote: Cs,
        cappedNoteOnPush: ms = !1,
        note: gs,
        onChangeComplete: rs,
        labelAction: Ds
      } = ss;
      const [ys, Fs] = (0, us.useState)(bs), zs = (0, us.useRef)(bs), [Os, Is] = (0, us.useState)(!1);
      (0, us.useEffect)((() => {
        bs !== zs.current && Is(!1), zs.current = bs, Fs(bs)
      }), [bs]), (0, us.useEffect)((() => {
        Is(!1)
      }), [Ms]);
      const es = void 0 !== Ms && Ms < cs,
        Bs = es ? {
          "--slider-selectable": (Ms - ns) / (cs - ns)
        } : void 0,
        Hs = es && Cs && (!ms || Os) ? Cs : gs,
        Ts = (0, xs.jsxs)("div", {
          className: "SliderText",
          children: [`${ws}: ${Ps?Ps(ys):ys}`, Zs && (0, xs.jsx)(Es.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Zs
          })]
        });
      return (0, xs.jsxs)("div", {
        className: os()("SettingBox SettingsSliderDiv", {
          [qs]: qs,
          SettingBoxDisabled: Qs,
          SliderCapped: es
        }),
        style: Bs,
        children: [void 0 === Ds && Ts, void 0 !== Ds && (0, xs.jsxs)("div", {
          className: "SliderHeader",
          children: [Ts, Ds]
        }), (0, xs.jsx)("div", {
          className: "SliderDiv",
          children: (0, xs.jsx)(ls, {
            value: ys,
            min: ns,
            max: cs,
            step: Ks,
            onChange: ss => {
              if (es && ss > Ms && Is(!0), es && ss >= Ms && ys === Ms) return;
              const ws = es ? Math.min(ss, Ms) : ss;
              es && ws < Ms && Is(!1), zs.current = ws, Fs(ws), Gs(ws)
            },
            onChangeComplete: rs && (() => {
              rs(zs.current)
            }),
            format: Us,
            padStep: ks,
            disabled: Qs
          })
        }), Hs && (0, xs.jsx)("div", {
          className: "SettingNote",
          children: Hs
        })]
      })
    }
    const Qs = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ms(ss) {
      var ws;
      return (null !== (ws = String(ss).split(".")[1]) && void 0 !== ws ? ws : "").length
    }

    function ls(ss) {
      let {
        value: ws,
        min: Gs,
        max: cs,
        step: Es,
        onChange: Ks,
        orientation: bs,
        reverse: os,
        setIsChanging: Zs,
        tooltip: Us,
        labels: qs,
        handleLabel: ks,
        format: ls,
        onChangeStart: Cs,
        onChangeComplete: ms,
        padStep: gs,
        disabled: rs = !1
      } = ss;
      const Ds = (0, us.useRef)(null),
        ys = (0, us.useRef)(null);
      (0, us.useLayoutEffect)((() => {
        var ss, ws, Gs;
        const us = null !== (ss = null === (ws = Ds.current) || void 0 === ws ? void 0 : ws.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === us || void 0 === us || us.setAttribute("data-pad-slider", ""), null === us || void 0 === us || us.setAttribute("data-pad-focusable", ""), null === us || void 0 === us || null === (Gs = us.querySelector(".rangeslider__handle")) || void 0 === Gs || Gs.setAttribute("data-pad-slider-handle", ""), ys.current = us
      }), []), (0, us.useLayoutEffect)((() => {
        var ss, ws;
        rs ? null === (ss = ys.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (ws = ys.current) || void 0 === ws || ws.removeAttribute("aria-disabled")
      }), [rs]);
      const Fs = Math.max(Ms(Es), Ms(Gs)),
        zs = ss => {
          if (ss >= cs) return cs;
          if (ss <= Gs) return Gs;
          const ws = Number((Math.round((ss - Gs) / Es) * Es + Gs).toFixed(Fs));
          return Math.min(cs, Math.max(Gs, ws))
        },
        Os = (0, us.useRef)(ms);
      Os.current = ms, (0, us.useEffect)((() => {
        const ss = Ds.current;
        if (!ss) return;
        const ws = ss => {
          var ws;
          Qs.has(ss.key) && (null === (ws = Os.current) || void 0 === ws || ws.call(Os))
        };
        return ss.addEventListener("keyup", ws), () => {
          ss.removeEventListener("keyup", ws)
        }
      }), []);
      const Is = (0, us.useRef)(null),
        es = (0, us.useRef)((() => {}));
      es.current = () => {
        null === Zs || void 0 === Zs || Zs(!1), null === ms || void 0 === ms || ms()
      }, (0, us.useLayoutEffect)((() => {
        const ss = Is.current,
          ws = Ds.current;
        let Gs = !1;
        const us = () => {
            ss.state.active && ss.handleEnd()
          },
          ns = ss => {
            Gs = Array.from(ss.touches).some((ss => ss.target instanceof Node && ws.contains(ss.target))), "touchcancel" !== ss.type || Gs || us()
          },
          cs = () => {
            Gs || document.hasFocus() || us()
          },
          Es = ss => {
            Gs || ss.buttons !== 1 << [0, 2, 1][ss.button] || us()
          };
        return ws.addEventListener("touchstart", ns, !0), ws.addEventListener("touchend", ns, !0), ws.addEventListener("touchcancel", ns, !0), window.addEventListener("blur", cs), document.addEventListener("mousedown", Es, !0), () => {
          ws.removeEventListener("touchstart", ns, !0), ws.removeEventListener("touchend", ns, !0), ws.removeEventListener("touchcancel", ns, !0), window.removeEventListener("blur", cs), document.removeEventListener("mousedown", Es, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && es.current()
        }
      }), []);
      const Bs = (0, us.useRef)(!1);
      return (0, Ps.d)(ys, {
        adjust: ss => {
          if (rs) return;
          const us = null !== gs && void 0 !== gs ? gs : Math.max(Es, Math.round((cs - Gs) / 20 / Es) * Es),
            ns = zs(ws + ss * us * (os ? -1 : 1));
          ns !== ws && (null === Cs || void 0 === Cs || Cs(), Ks(ns), null === ms || void 0 === ms || ms())
        },
        setFraction: ss => {
          if (rs) return;
          const us = zs(Gs + (os ? 1 - ss : ss) * (cs - Gs));
          us !== ws && (Bs.current || (Bs.current = !0, null === Cs || void 0 === Cs || Cs()), Ks(us))
        },
        endDrag: () => {
          Bs.current && (Bs.current = !1, null === ms || void 0 === ms || ms())
        }
      }), (0, xs.jsx)("div", {
        ref: Ds,
        style: {
          display: "contents"
        },
        children: (0, xs.jsx)(ns.d, {
          ref: Is,
          value: ws,
          min: Gs,
          max: cs,
          step: Es,
          onChange: (ss, ws) => {
            if ("keydown" !== ws.type) {
              if ("mousemove" === ws.type && 0 === ws.buttons) return void Is.current.handleEnd();
              if (Is.current.state.limit <= 0) return
            }
            Ks(zs(ss))
          },
          orientation: bs,
          reverse: os,
          tooltip: Us,
          labels: qs,
          handleLabel: ks,
          format: ls,
          onChangeStart: () => {
            null === Cs || void 0 === Cs || Cs(), null === Zs || void 0 === Zs || Zs(!0)
          },
          onChangeComplete: () => {
            es.current()
          }
        })
      })
    }
    async function Cs() {
      const ss = Zs.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, Us.reloadBloxd)()
    }

    function ms(ss) {
      let {
        label: ws,
        options: Gs,
        value: us,
        onChange: ns,
        circleInfoText: cs
      } = ss;
      return (0, xs.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, xs.jsxs)("div", {
          className: "SliderText",
          children: [ws, cs && (0, xs.jsx)(Es.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: cs
          })]
        }), (0, xs.jsx)(Ks.e, {
          ariaLabel: ws,
          options: Gs,
          value: us,
          onChange: ns
        })]
      })
    }
  },
  11249: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => cs,
      f: () => Es,
      h: () => bs
    });
    var us = Gs(2335);

    function ns() {
      var ss, ws;
      return null !== (ss = null === (ws = us.e.get("_spectatorHud")) || void 0 === ws ? void 0 : ws.watchingId) && void 0 !== ss ? ss : null
    }

    function cs() {
      return null !== ns()
    }

    function Es(ss) {
      return function() {
        cs() || ss(...arguments)
      }
    }

    function Ks(ss, ws) {
      if (null === ss || void 0 === ss) return !1;
      const Gs = ns();
      return null === Gs ? ws(ss) : `${ss}` === `${Gs}`
    }

    function bs(ss) {
      let ws = ns();
      return us.e.subscribe("_spectatorHud", (() => {
        const Gs = ns();
        Gs !== ws && (ws = Gs, ss(Gs))
      }))
    }
  },
  10708: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => qs,
      d: () => Es,
      g: () => ns,
      j: () => cs,
      n: () => Ps,
      q: () => Us,
      r: () => os,
      s: () => Ks,
      w: () => us,
      z: () => xs
    });
    const us = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      ns = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: us
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      cs = {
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
      Es = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Ks = ss => {
        var ws;
        return null !== (ws = Es.find((ws => ws.includes(ss)))) && void 0 !== ws ? ws : [ss]
      },
      bs = Object.fromEntries(ns.flatMap((ss => {
        let {
          group: ws,
          actions: Gs
        } = ss;
        return Gs.map((ss => [ss, ws]))
      }))),
      os = ss => bs[ss],
      Zs = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Us = ss => {
        var ws;
        return [os(ss), ...null !== (ws = Zs[ss]) && void 0 !== ws ? ws : []]
      },
      Ps = new Set(["menu", "inventory", "keyboard"]),
      xs = {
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
      qs = new Set(["forward", "backward", "left", "right"])
  },
  10702: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => Cs,
      F: () => zs,
      H: () => Zs,
      J: () => Fs,
      K: () => es,
      b: () => ls,
      e: () => gs,
      h: () => Ps,
      l: () => xs,
      p: () => Hs,
      r: () => Is,
      s: () => Os,
      t: () => ms,
      w: () => Bs,
      y: () => ys
    });
    var us = Gs(10708),
      ns = Gs(10710),
      cs = Gs(10674),
      Es = Gs(10721);
    const Ks = ss => {
        var ws, Gs;
        return null !== (ws = null === (Gs = us.d.find((ws => {
          let [Gs] = ws;
          return Gs === ss
        }))) || void 0 === Gs ? void 0 : Gs[1]) && void 0 !== ws ? ws : ss
      },
      bs = (ss, ws) => {
        var Gs;
        const ns = Ks(ws);
        return null !== (Gs = ss[ns]) && void 0 !== Gs ? Gs : us.j[ns]
      },
      os = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ss => {
        let [ws, Gs] = ss;
        return [
          [ws, Gs],
          [Gs, ws]
        ]
      }))),
      Zs = (ss, ws) => null !== ss && void 0 !== ss ? ss : "nintendo" === ws,
      Us = ss => Zs((0, ns.k)().swapConfirmBack, (0, ns.o)()) && os.get(ss) || ss,
      Ps = ss => bs((0, ns.k)().bindings, Us(ss)),
      xs = ss => us.j[Ks(Us(ss))],
      qs = Object.keys(us.j),
      ks = ss => "gameplay" === (0, us.r)(ss) ? ["gameplay"] : (0, us.q)(ss),
      Qs = (ss, ws) => {
        const Gs = ks(ws);
        return ks(ss).some((ss => Gs.includes(ss)))
      },
      Ms = (ss, ws, Gs) => {
        const ns = bs(ss, ws),
          Es = new Set((0, us.s)(ws)),
          os = [...Es];
        for (let us = os.pop(); us; us = os.pop())
          for (const ws of qs) {
            const cs = bs(ss, ws);
            Es.has(ws) || cs !== Gs && cs !== ns || !Qs(us, ws) || (Es.add(ws), os.push(ws))
          }
        const Zs = {
          ...ss
        };
        for (const Us of Es) {
          const ws = bs(ss, Us) === ns ? Gs : ns,
            Es = (0, us.q)(Us).some((ss => us.n.has(ss)));
          if ((0, cs.J)(ws) && Es) return null;
          Zs[Ks(Us)] = ws
        }
        for (const cs of Object.keys(Zs)) Zs[cs] === us.j[cs] && delete Zs[cs];
        return Zs
      },
      ls = (ss, ws) => null !== Ms((0, ns.k)().bindings, Us(ss), ws),
      Cs = (ss, ws) => {
        if (Ps(ss) === ws) return !0;
        const Gs = Ms((0, ns.k)().bindings, Us(ss), ws);
        return !!Gs && ((0, ns.q)({
          bindings: Gs
        }), !0)
      },
      ms = (ss, ws) => {
        const Gs = (0, us.s)(ws);
        return qs.filter((ws => Ks(ws) === ws && !Gs.includes(ws) && bs(ss, Us(ws)) !== Ps(ws)))
      },
      gs = ["southpaw", "triggersSwapped"],
      rs = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Ds = ss => Object.keys(rs[ss]),
      ys = (ss, ws) => "southpaw" === ss ? ws.swapSticks : Ds(ss).every((Gs => bs(ws.bindings, Gs) === rs[ss][Gs])),
      Fs = (ss, ws) => {
        const Gs = (0, ns.k)();
        let cs = Gs.bindings;
        for (const ns of Ds(ss)) {
          const Gs = ws ? rs[ss][ns] : us.j[ns];
          if (cs = Ms(cs, ns, Gs), !cs) return !1
        }
        return (0, ns.q)({
          swapSticks: "southpaw" === ss ? ws : Gs.swapSticks,
          bindings: cs
        }), !0
      },
      zs = () => {
        (0, ns.q)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Os = () => (0, ns.k)().swapSticks ? "RightStick" : "LeftStick",
      Is = () => (0, ns.k)().swapSticks ? "LeftStick" : "RightStick",
      es = ss => (0, ns.k)().swapSticks && (0, cs.J)(ss),
      Bs = ss => es(ss) ? Os() : Is(),
      Hs = ss => {
        if (us.B.has(ss)) return Os();
        const ws = us.z[ss];
        return ws && ("leaderboard" !== ws || (0, Es.d)(ss, (0, Es.b)())) ? Ps(ws) : null
      }
  },
  10660: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      ControllerCategory: () => yJ,
      ControllerGlyph: () => zn,
      ControllerRoot: () => DE,
      PadLobbyShortcuts: () => pE,
      PadSneakChip: () => BE,
      PadTooltip: () => TE,
      attachPressToContinue: () => dE,
      getBoundButton: () => Zs.h,
      getControllerSettings: () => Ps.k,
      getGlyphForNoaAction: () => Zs.p,
      getInventoryCursorState: () => zJ,
      getMenuShortcutButton: () => fG,
      getPadGlyphIconName: () => OE,
      getPadGlyphIconUrl: () => IE,
      getPadRepeatTiming: () => ks.f,
      handOverPadFocus: () => IJ,
      hasActivePad: () => FJ,
      isPadSteppingSlots: () => OJ
    });
    const us = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var ns = Gs(1389),
      cs = Gs(1690),
      Es = Gs(10667),
      Ks = Gs(81),
      bs = Gs(22),
      os = Gs(25),
      Zs = Gs(10702),
      Us = Gs(10727),
      Ps = Gs(10710),
      xs = Gs(10732),
      qs = Gs(10674),
      ks = Gs(11187),
      Qs = Gs(11191),
      Ms = Gs(2016);
    const ls = (ss, ws, Gs) => Math.max(ws, Math.min(Gs, ss)),
      Cs = ss => Math.min(ss.width, ss.height) / 720,
      ms = ss => Math.max(.15, ss);
    class gs {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ss, ws) {
        const Gs = Math.hypot(ss.x, ss.y) >= (ss => Math.max(.3, ss))(ws);
        return this.locked ? (this.locked = Gs, !1) : Gs
      }
    }
    const rs = (ss, ws) => {
        const Gs = ls(ws.dtMs, 0, 100),
          us = Gs / 1e3,
          ns = Cs(ws.viewport) * (ws.cursorSpeedPercent / 100),
          cs = (0, qs.l)(ws.stick, ms(ws.moveDeadzone)),
          Es = Math.hypot(cs.x, cs.y),
          Ks = ((ss, ws, Gs) => {
            if (ws < .3) return 0;
            const us = Gs / 350;
            return ws >= .85 ? Math.min(1, ss + us) : Math.max(0, ss - us)
          })(ss.speedRamp, Es, Gs);
        let bs = ss.x,
          os = ss.y;
        if (Es > 0) {
          const ss = .45 + .55 * Ks,
            Gs = ws.context.overInteractive ? .45 : 1,
            Zs = 1400 * (ss => {
              const ws = ls(ss, 0, 1);
              return .3 * ws + .7 * ws * ws
            })(Es) * ns * ss * Gs;
          bs += cs.x / Es * Zs * us, os += cs.y / Es * Zs * us
        }
        const Zs = Math.hypot(ws.dpad.x, ws.dpad.y);
        if (Zs > 0) {
          const ss = 500 * ns;
          bs += ws.dpad.x / Zs * ss * us, os += ws.dpad.y / Zs * ss * us
        }
        const Us = ws.context.magnetTarget;
        if (Us && Es < .3 && 0 === Zs) {
          const ss = ((ss, ws, Gs, us, ns) => {
            const cs = ws.x - ss.x,
              Es = ws.y - ss.y,
              Ks = Math.hypot(cs, Es);
            if (0 === Ks) return {
              x: 0,
              y: 0
            };
            const bs = Math.min(Ks, ns * (1 - us / .3));
            let os = cs / Ks * bs,
              Zs = Es / Ks * bs;
            if (us > 0) {
              const ss = Gs.x / us,
                ws = Gs.y / us,
                ns = os * ss + Zs * ws;
              ns < 0 && (os -= ns * ss, Zs -= ns * ws)
            }
            return {
              x: os,
              y: Zs
            }
          })({
            x: bs,
            y: os
          }, Us, cs, Es, 120 * Cs(ws.viewport) * us);
          bs += ss.x, os += ss.y
        }
        return {
          x: ls(bs, 0, Math.max(0, ws.viewport.width - 1)),
          y: ls(os, 0, Math.max(0, ws.viewport.height - 1)),
          speedRamp: Ks
        }
      },
      Ds = ss => {
        const ws = (0, qs.l)(ss, .2);
        return 0 !== ws.x || 0 !== ws.y
      },
      ys = (ss, ws) => {
        const Gs = (0, qs.l)(ss, .2),
          us = Math.hypot(Gs.x, Gs.y);
        if (0 === us) return {
          x: 0,
          y: 0
        };
        const ns = us * us * 1600,
          cs = ls(ws, 0, 100) / 1e3;
        return {
          x: Gs.x / us * ns * cs,
          y: Gs.y / us * ns * cs
        }
      },
      Fs = (ss, ws) => "y" === ws ? ss.scrollHeight > ss.clientHeight + 1 : ss.scrollWidth > ss.clientWidth + 1,
      zs = (ss, ws) => {
        if (!Fs(ss, ws)) return !1;
        const Gs = getComputedStyle(ss),
          us = "y" === ws ? Gs.overflowY : Gs.overflowX;
        return "auto" === us || "scroll" === us
      },
      Os = (ss, ws, Gs) => {
        for (let cs = ss instanceof HTMLElement ? ss : null !== (us = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== us ? us : null; cs; cs = cs.parentElement) {
          var us;
          if (zs(cs, ws)) return cs;
          if (cs === Gs) return null
        }
        if (Gs) return null;
        const ns = document.scrollingElement;
        return ns instanceof HTMLElement && Fs(ns, ws) ? ns : null
      },
      Is = new WeakMap,
      es = (ss, ws) => {
        const Gs = performance.now(),
          us = Is.get(ss);
        if (us && us.axis === ws && Gs - us.atMs < 500 && (!us.container || us.container.isConnected)) return us.container;
        const ns = Bs(ss, ws);
        return Is.set(ss, {
          axis: ws,
          atMs: Gs,
          container: ns
        }), ns
      },
      Bs = (ss, ws) => {
        let Gs = zs(ss, ws) ? ss : null,
          us = Gs ? Gs.clientWidth * Gs.clientHeight : 0;
        for (const ns of ss.querySelectorAll("*")) {
          const ss = ns.clientWidth * ns.clientHeight;
          ss > us && zs(ns, ws) && (Gs = ns, us = ss)
        }
        return Gs
      },
      Hs = (ss, ws, Gs) => "y" === ws ? Gs < 0 ? ss.scrollTop > 0 : ss.scrollTop + ss.clientHeight < ss.scrollHeight - 1 : Gs < 0 ? ss.scrollLeft > 0 : ss.scrollLeft + ss.clientWidth < ss.scrollWidth - 1,
      Ts = (ss, ws, Gs) => {
        "y" === ws ? ss.scrollBy({
          top: Gs,
          behavior: "instant"
        }) : ss.scrollBy({
          left: Gs,
          behavior: "instant"
        })
      },
      hs = ss => {
        if (!ss || ss === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const ws = ss.getBoundingClientRect(),
          Gs = Math.max(0, ws.left),
          us = Math.max(0, ws.top);
        return new DOMRect(Gs, us, Math.min(window.innerWidth, ws.right) - Gs, Math.min(window.innerHeight, ws.bottom) - us)
      },
      Ss = (ss, ws) => ss.left < ws.right && ws.left < ss.right && ss.top < ws.bottom && ws.top < ss.bottom;
    var ts = Gs(67),
      Rs = Gs(1294),
      Ws = Gs.n(Rs),
      Vs = Gs(1481);
    let Ls = 0,
      ps = !1;
    class vs {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ss) {
        this.element = ss, this.shownKey = "", this.gap = null
      }
      show(ss) {
        const ws = this.element;
        if (!ws) return;
        const Gs = ss ? this.keepOnScreen(ws, ss) : null,
          us = Gs ? `${Gs.left},${Gs.top},${Gs.width},${Gs.height}` : "";
        if (us === this.shownKey) return;
        const ns = "" === this.shownKey;
        this.shownKey = us, ws.classList.toggle("Visible", null !== Gs), Gs && (ws.classList.toggle("Snap", ns), ws.style.width = `${Gs.width}px`, ws.style.height = `${Gs.height}px`, ws.style.transform = `translate(${Gs.left}px, ${Gs.top}px)`, ns && (ws.offsetWidth, ws.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ss, ws) {
        var Gs;
        const us = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!ps){ps=!0;const ss=document.createElement("div");ss.setAttribute("aria-hidden","true"),ss.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ss),new ResizeObserver((()=>{Ls++})).observe(ss)}return String(Ls)})()}`;
        (null === (Gs = this.gap) || void 0 === Gs ? void 0 : Gs.key) !== us && (this.gap = {
          px: parseFloat(getComputedStyle(ss).paddingLeft) || 0,
          key: us
        });
        const ns = this.gap.px + 2,
          cs = Math.max(ws.left, ns),
          Es = Math.max(ws.top, ns),
          Ks = Math.min(ws.left + ws.width, window.innerWidth - ns),
          bs = Math.min(ws.top + ws.height, window.innerHeight - ns);
        return Ks <= cs || bs <= Es ? ws : {
          left: cs,
          top: Es,
          width: Ks - cs,
          height: bs - Es
        }
      }
    }
    const Ys = ss => {
      let {
        placer: ws,
        className: Gs
      } = ss;
      const us = (0, ts.useCallback)((ss => {
        ws.setElement(ss)
      }), [ws]);
      return (0, Vs.jsx)("div", {
        ref: us,
        className: Ws()("PadReticle", Gs),
        "aria-hidden": !0
      })
    };
    var as = Gs(11198);
    const fs = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Ns = new class {
      constructor() {
        this.state = fs, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ss) {
        if (ws = this.state, Gs = ss, (ws.visible || Gs.visible) && (ws.visible !== Gs.visible || ws.x !== Gs.x || ws.y !== Gs.y || ws.pressed !== Gs.pressed)) {
          var ws, Gs;
          this.state = ss;
          for (const ws of this.listeners) ws(ss)
        }
      }
      hide() {
        this.set(fs)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    };
    var Xs = Gs(11206);
    const As = (ss, ws) => {
        let {
          kind: Gs,
          holding: us,
          hasPress: ns,
          hasBack: cs,
          slotHasItem: Es
        } = ws;
        switch (ss) {
          case "primary":
            return "slot" === Gs ? "slotPrimary" : "recipe" === Gs || "button" === Gs ? ns ? "pressPrimary" : "click" : "textField" === Gs ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Gs ? "slotSecondary" : "button" !== Gs && "recipe" !== Gs || !ns ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Gs && Es ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Gs && Es && !us ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return us ? "cancel" : cs ? "pressBack" : "close"
        }
      },
      ds = ss => {
        const ws = [];
        if (ss.hotbarPicking) return ws.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), ws.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), ws;
        if (ss.holding) "slot" === ss.kind ? (ws.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), ws.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ss.kind && ws.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), ws.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), ws.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ss.openButtonCloses && ws.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Gs;
          "slot" === ss.kind && ss.slotHasItem ? (ws.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), ws.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), ws.push({
            actions: ["inventoryQuickMove"],
            labelKey: ss.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), ws.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), ws.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ss.kind && "recipe" !== ss.kind || !ss.pressHints ? "button" === ss.kind || "recipe" === ss.kind ? ws.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ss.kind && ws.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ss.pressHints.primary && ws.push({
            actions: ["inventoryPrimary"],
            labelKey: ss.pressHints.primary
          }), ss.pressHints.secondary && ws.push({
            actions: ["inventorySecondary"],
            labelKey: ss.pressHints.secondary
          }));
          const us = null === (Gs = ss.pressHints) || void 0 === Gs ? void 0 : Gs.back;
          us && ws.push({
            actions: ["inventoryClose"],
            labelKey: us
          });
          const ns = [];
          ss.openButtonCloses && ns.push("inventory"), us || ns.push("inventoryClose"), ns.length > 0 && ws.push({
            actions: ns,
            labelKey: "inventoryClose"
          })
        }
        return ws.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ss.hasCategories ? ws.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ss.hasList && ws.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), ws
      };
    var is = Gs(11212),
      sw = Gs(2785);
    class ww {
      constructor(ss) {
        this.probes = ss, this.byContainer = new Map, this.byParent = new Map
      }
      find(ss, ws) {
        const Gs = Os(ss, "y", ws);
        if (!Gs) return null;
        let us = this.byContainer.get(Gs);
        return us || (this.probes.push({
          element: Gs,
          rect: Ew(Gs.getBoundingClientRect())
        }), us = {
          container: Gs,
          box: hs(Gs),
          group: nw(Gs)
        }, this.byContainer.set(Gs, us)), us
      }
      findForParent(ss, ws) {
        let Gs = this.byParent.get(ss);
        return void 0 === Gs && (Gs = this.find(ss, ws), this.byParent.set(ss, Gs)), Gs
      }
    }
    const Gw = new WeakMap;
    let uw = 0;
    const nw = ss => {
        let ws = Gw.get(ss);
        return ws || (ws = "el:" + uw++, Gw.set(ss, ws)), ws
      },
      Ew = ss => ({
        left: ss.left,
        top: ss.top,
        width: ss.width,
        height: ss.height
      }),
      Jw = ss => ss.width > 0 && ss.height > 0,
      Kw = (ss, ws) => Jw(ss) && ss.left + ss.width > 0 && ss.top + ss.height > 0 && ss.left < ws.width && ss.top < ws.height,
      jw = (ss, ws, Gs) => {
        const us = ss.top + ss.height / 2;
        return Kw(ss, ws) && (!Gs || us >= Gs.top && us <= Gs.bottom)
      },
      bw = ss => ({
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }),
      ow = (ss, ws, Gs) => ss < 0 ? Gs >= 0 ? 0 : ws - 1 : ((ss + Gs) % ws + ws) % ws,
      Zw = ss => "Left" === ss || "Right" === ss,
      Uw = (ss, ws, Gs) => {
        const us = Zw(Gs),
          ns = us ? ss.top : ss.left,
          cs = us ? ss.height : ss.width,
          Es = us ? ws.top : ws.left,
          Ks = us ? ws.height : ws.width,
          bs = Math.max(0, Math.max(Es - (ns + cs), ns - (Es + Ks)));
        return cs > 1.5 * Ks ? {
          gap: bs,
          offset: Math.max(0, Es - ns) + .1 * Math.max(0, ns - Es)
        } : {
          gap: bs,
          offset: Math.abs(Es + Ks / 2 - (ns + cs / 2))
        }
      },
      Pw = (ss, ws, Gs) => {
        const us = ((ss, ws, Gs) => {
          const us = bw(ss),
            ns = bw(ws),
            cs = Zw(Gs) ? Math.min(ss.width, ws.width) / 4 : Math.min(ss.height, ws.height) / 4;
          switch (Gs) {
            case "Right":
              return ns.x - us.x >= cs ? Math.max(0, ws.left - (ss.left + ss.width)) : null;
            case "Left":
              return us.x - ns.x >= cs ? Math.max(0, ss.left - (ws.left + ws.width)) : null;
            case "Down":
              return ns.y - us.y >= cs ? Math.max(0, ws.top - (ss.top + ss.height)) : null;
            case "Up":
              return us.y - ns.y >= cs ? Math.max(0, ss.top - (ws.top + ws.height)) : null
          }
        })(ss, ws, Gs);
        if (null === us) return null;
        const ns = Uw(ss, ws, Gs);
        return us + 3 * ns.gap + .5 * ns.offset
      },
      xw = (ss, ws) => ws.visible || null !== ws.scrollGroup && ws.scrollGroup === ss.scrollGroup,
      qw = (ss, ws, Gs, us) => {
        let ns = null,
          cs = 1 / 0;
        for (const Es of ws) {
          if (Es.key === ss.key || !xw(ss, Es) || !us(Es)) continue;
          const ws = Pw(ss.rect, Es.rect, Gs);
          null !== ws && ws < cs && (ns = Es, cs = ws)
        }
        return ns
      },
      kw = (ss, ws, Gs) => {
        const us = qw(ss, ws, Gs, (() => !0));
        if (!us || Zw(Gs) || null === ss.scrollGroup || us.scrollGroup === ss.scrollGroup) return us;
        const ns = qw(ss, ws, Gs, (ws => 0 === Uw(ss.rect, ws.rect, Gs).gap));
        return null !== ns && void 0 !== ns ? ns : us
      },
      Qw = (ss, ws, Gs) => {
        let us = null,
          ns = 1 / 0;
        for (const cs of ws) {
          if (!cs.visible || Gs && !Gs(cs)) continue;
          const ws = bw(cs.rect),
            Es = Math.hypot(ws.x - ss.x, ws.y - ss.y);
          Es < ns && (us = cs, ns = Es)
        }
        return us
      },
      Mw = ss => {
        const {
          rect: ws,
          clip: Gs
        } = ss;
        if (!Gs) return ws;
        const us = Math.max(ws.left, Gs.left),
          ns = Math.max(ws.top, Gs.top);
        return {
          left: us,
          top: ns,
          width: Math.min(ws.left + ws.width, Gs.left + Gs.width) - us,
          height: Math.min(ws.top + ws.height, Gs.top + Gs.height) - ns
        }
      },
      lw = (ss, ws) => ws.x >= ss.left && ws.x < ss.left + ss.width && ws.y >= ss.top && ws.y < ss.top + ss.height,
      Cw = (ss, ws) => {
        let Gs = null,
          us = 1 / 0;
        for (const ns of ws) {
          const ws = Mw(ns);
          (ns.visible || ns.clip) && lw(ws, ss) && (ws.width * ws.height < us && (Gs = ns, us = ws.width * ws.height))
        }
        return Gs
      },
      mw = ss => {
        let ws = null;
        for (const Gs of ss) {
          if (!Gs.visible) continue;
          if (!ws) {
            ws = Gs;
            continue
          }
          const ss = Math.min(ws.rect.height, Gs.rect.height) / 2,
            us = Gs.rect.top - ws.rect.top;
          (us < -ss || Math.abs(us) <= ss && Gs.rect.left < ws.rect.left) && (ws = Gs)
        }
        return ws
      },
      gw = (ss, ws, Gs, us, ns) => {
        const cs = ns % ws,
          Es = Math.floor(ns / ws);
        return {
          left: ss.left + cs * Gs,
          top: ss.top + Es * us,
          width: ss.width,
          height: ss.height
        }
      },
      rw = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Dw = ".LazyLoadedItemWrapper",
      yw = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Fw = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      zw = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Ow = ss => ss.hasAttribute("data-inven-idx") ? "slot" : ss.hasAttribute("data-recipe-key") ? "recipe" : ss.hasAttribute("data-craft-ingredient") || (0, sw.q)(ss) ? "info" : (0, as.L)(ss) ? "textField" : "button",
      Iw = (ss, ws) => "slot" === ws ? Number(ss.getAttribute("data-inven-idx")) : null,
      ew = ss => ss.matches(Dw) ? ss.querySelector(yw) : ss,
      Bw = ss => {
        var ws, Gs;
        return {
          element: ss,
          recipe: null !== (ws = ss && (null === (Gs = ew(ss)) || void 0 === Gs ? void 0 : Gs.getAttribute("data-recipe-key"))) && void 0 !== ws ? ws : null
        }
      },
      Hw = ss => {
        const ws = ew(ss);
        if (!ws) return {
          kind: "pending",
          idx: null
        };
        const Gs = Ow(ws);
        return {
          kind: Gs,
          idx: Iw(ws, Gs)
        }
      },
      Tw = ss => {
        const ws = [];
        for (const [Gs, us] of Fw) {
          ss.matches(us) && ws.push([Gs, ss]);
          for (const ns of ss.querySelectorAll(us)) ws.push([Gs, ns])
        }
        return ws
      },
      hw = (ss, ws) => {
        for (const [Gs, us] of ss)
          if (us.contains(ws)) return Gs;
        return "other"
      },
      Sw = (ss, ws, Gs, us, ns, cs, Es, Ks) => {
        var bs;
        const os = ss.children,
          Zs = Ew(os[0].getBoundingClientRect()),
          Us = [{
            element: os[0],
            rect: Zs
          }];
        if (cs.push(Us[0]), 0 === Zs.width || 0 === Zs.height) return;
        let Ps = 1;
        for (; Ps < os.length && Math.abs(os[Ps].getBoundingClientRect().top - Zs.top) < 1;) Ps++;
        const xs = ss => {
            const ws = {
              element: os[ss],
              rect: Ew(os[ss].getBoundingClientRect())
            };
            return cs.push(ws), Us.push(ws), ws.rect
          },
          qs = Ps > 1 ? xs(1).left - Zs.left : Zs.width,
          ks = os.length > Ps ? xs(Ps).top - Zs.top : Zs.height,
          Qs = Es.find(ss, ws);
        let Ms = null;
        if (Qs) {
          var ls;
          const {
            container: ss,
            box: ws
          } = Qs;
          Ms = null !== (ls = Ks.get(ss)) && void 0 !== ls ? ls : null, Ms || (Ms = {
            top: ss.scrollTop,
            left: ss.scrollLeft,
            box: ws,
            viewport: us,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Ks.set(ss, Ms)), Ms.probes.push(...Us)
        }
        const Cs = ns.length;
        for (let Ds = 0; Ds < os.length; Ds++) {
          var ms, gs, rs;
          const ss = os[Ds],
            ws = gw(Zs, Ps, qs, ks, Ds),
            cs = ss.firstElementChild ? ss.querySelector(yw) : null,
            Es = cs ? Ow(cs) : "pending";
          ns.push({
            key: nw(ss),
            rect: ws,
            panel: Gs,
            scrollGroup: null !== (ms = null === Qs || void 0 === Qs ? void 0 : Qs.group) && void 0 !== ms ? ms : null,
            visible: jw(ws, us, null === Qs || void 0 === Qs ? void 0 : Qs.box),
            clip: null !== (gs = null === Qs || void 0 === Qs ? void 0 : Qs.box) && void 0 !== gs ? gs : null,
            element: ss,
            kind: Es,
            idx: cs ? Iw(cs, Es) : null,
            scrollContainer: null !== (rs = null === Qs || void 0 === Qs ? void 0 : Qs.container) && void 0 !== rs ? rs : null
          })
        }
        null === (bs = Ms) || void 0 === bs || bs.targets.push(...ns.slice(Cs))
      },
      tw = ss => ss instanceof Element && null !== ss.closest(Dw),
      Rw = ss => null !== ss.scrollContainer && tw(ss.element);
    class Ww {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ss, ws, Gs, us) {
        this.latched = {
          source: ss,
          focusKey: ws,
          sinceMs: Gs,
          hold: {
            id: ++this.presses,
            holdMs: us
          }
        }
      }
      update(ss, ws, Gs) {
        const us = this.latched;
        return us ? ss && ws === us.focusKey ? Gs - us.sinceMs < us.hold.holdMs ? null : (this.latched = null, us.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ss, ws;
        return null !== (ss = null === (ws = this.latched) || void 0 === ws ? void 0 : ws.hold) && void 0 !== ss ? ss : null
      }
      reset() {
        this.latched = null
      }
    }
    var Vw = Gs(11215);
    const Lw = {
        kind: "none"
      },
      pw = ss => ({
        x: ss.clientX,
        y: ss.clientY
      }),
      vw = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Yw {
      constructor() {
        this.hovered = Lw, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ss, ws, Gs, us, ns) {
        const cs = null !== ws ? {
            kind: "slot",
            idx: ws
          } : Gs ? {
            kind: "element",
            element: Gs
          } : Lw,
          Es = `${ns}|${Math.round(us.clientX)},${Math.round(us.clientY)}`,
          Ks = (bs = this.hovered, os = cs, "slot" === bs.kind && "slot" === os.kind ? bs.idx === os.idx : "element" === bs.kind && "element" === os.kind ? bs.element === os.element : bs.kind === os.kind);
        var bs, os;
        if (Ks && Es === this.signature) return;
        const Zs = !Ks || ns !== this.holding || "" === this.signature;
        this.signature = Es, this.holding = ns, this.lastPoint = us;
        const Us = this.hovered;
        if (this.hovered = cs, "slot" === cs.kind) return this.leaveElement(Us, null, us), void(Zs ? ss.hover(cs.idx, us) : ss.moveTo(us));
        if (Ks) return void("element" === cs.kind ? (0, as.o)(cs.element, cs.element, pw(us)) : ss.hover(null, us));
        ss.hover(null, us);
        const Ps = "element" === cs.kind ? cs.element : null;
        "element" === Us.kind ? (0, as.o)(Us.element, Ps, pw(us)) : Ps && (0, as.o)(null, Ps, pw(us))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ss) {
        const ws = this.hovered;
        this.hovered = Lw, this.signature = "", "none" !== ws.kind && (this.leaveElement(ws, null, this.lastPoint), ss && "slot" === ws.kind && ss.hover(null, this.lastPoint))
      }
      leaveElement(ss, ws, Gs) {
        "element" === ss.kind && (0, as.o)(ss.element, ws, pw(Gs))
      }
    }
    class aw {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ss, ws) {
        Ds(ss) && (this.lastTiltedMs = ws)
      }
      allowsClick(ss) {
        return ss - this.lastTiltedMs > 150
      }
    }
    class fw {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ss) {
        return 0 !== (0, qs.l)(ss, .2).y
      }
      step(ss, ws, Gs) {
        ss !== this.container && (this.container = ss, this.remainder = 0);
        const us = ys(ws, Gs).y;
        if (0 === us) return this.remainder = 0, !1;
        const ns = this.remainder + us,
          cs = Math.trunc(ns);
        if (this.remainder = ns - cs, 0 === cs) return !1;
        const Es = ss.scrollTop;
        return ss.scrollTop = Es + cs, ss.scrollTop !== Es
      }
      current() {
        var ss;
        return null !== (ss = this.container) && void 0 !== ss && ss.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Nw = Gs(11218);
    const Xw = "[data-pad-inventory-default]",
      Aw = ".HotBarGameItemsContainer .InvenItem.Selected",
      dw = {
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
      iw = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      sG = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      wG = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      GG = [...sG, ...wG],
      uG = () => {
        return ss = (0, Zs.h)("inventory"), !GG.map(Zs.h).includes(ss) && !(0, qs.J)(ss);
        var ss
      },
      nG = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      cG = (ss, ws) => {
        const Gs = !(null === ws || void 0 === ws || !ws.isHolding());
        return function(ss, ws) {
          const Gs = ss.find((ss => ss.visible && ws(ss)));
          if (Gs) return Gs;
          for (var us = arguments.length, ns = new Array(us > 2 ? us - 2 : 0), cs = 2; cs < us; cs++) ns[cs - 2] = arguments[cs];
          for (const Es of ns) {
            const ws = mw(ss.filter(Es));
            if (ws) return ws
          }
          return mw(ss)
        }(ss, (ss => {
          const {
            element: ws
          } = ss;
          return ws.matches(Xw) || null !== ws.querySelector(Xw) || ws.matches(Aw)
        }), (ss => "slot" === ss.kind ? Gs || null !== ss.idx && !(null === ws || void 0 === ws || !ws.hasItemAt(ss.idx)) : "recipe" === ss.kind || "pending" === ss.kind), (ss => "slot" === ss.kind || "button" === ss.kind))
      };
    class EG {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ss => {
          ss.some((ss => !tw(ss.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = ss => {
          this.scrolled(ss.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const ss = [],
              ws = [];
            let Gs = !1;
            const us = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              ns = new Map,
              cs = new ww(ws);
            for (const Us of document.querySelectorAll(rw)) {
              const Zs = Tw(Us);
              Gs ||= null !== Us.querySelector(".CreativeCategoryTab");
              for (const Gs of Us.querySelectorAll(`${Dw}:first-child`)) {
                const Es = Gs.parentElement;
                Sw(Es, Us, hw(Zs, Es), us, ss, ws, cs, ns)
              }
              for (const Gs of Us.querySelectorAll(yw)) {
                var Es, Ks, bs, os;
                if (Gs.closest(Dw) || Gs.closest("[data-pad-ignore]")) continue;
                const Ps = null === (Es = Gs.parentElement) || void 0 === Es ? void 0 : Es.closest(yw);
                if (Ps && Us.contains(Ps)) continue;
                const xs = Ow(Gs),
                  qs = Iw(Gs, xs);
                if (-1 === qs) continue;
                const ks = Ew(Gs.getBoundingClientRect());
                ws.push({
                  element: Gs,
                  rect: ks
                });
                const Qs = cs.findForParent(Gs.parentElement, Us),
                  Ms = Qs && !ns.has(Qs.container) ? Qs : null;
                (Ms ? Jw(ks) : Kw(ks, us)) && ss.push({
                  key: nw(Gs),
                  rect: ks,
                  panel: hw(Zs, Gs),
                  scrollGroup: null !== (Ks = null === Ms || void 0 === Ms ? void 0 : Ms.group) && void 0 !== Ks ? Ks : null,
                  visible: jw(ks, us, null === Ms || void 0 === Ms ? void 0 : Ms.box),
                  clip: null !== (bs = null === Ms || void 0 === Ms ? void 0 : Ms.box) && void 0 !== bs ? bs : null,
                  element: Gs,
                  kind: xs,
                  idx: qs,
                  scrollContainer: null !== (os = null === Ms || void 0 === Ms ? void 0 : Ms.container) && void 0 !== os ? os : null
                })
              }
            }
            for (const [Us, Ps] of ns) Ps.holdsOthers = ws.some((ss => ss.element !== Us && Us.contains(ss.element) && !ss.element.closest(Dw)));
            const Zs = new Map;
            for (const Us of ss) Zs.set(Us.element, Us);
            return {
              targets: ss,
              byElement: Zs,
              hasCategories: Gs,
              probes: ws,
              scrollers: ns
            }
          })(), this.observer.disconnect();
          for (const ss of document.querySelectorAll(rw)) this.observer.observe(ss, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ss) {
        !this.set || ss instanceof Element && ((ss, ws) => {
          const Gs = ss.scrollers.get(ws);
          if (!Gs || Gs.holdsOthers || ws.scrollLeft !== Gs.left) return !1;
          const us = ws.scrollTop - Gs.top;
          if (0 === us) return !0;
          Gs.top = ws.scrollTop;
          for (const ns of Gs.probes) ns.rect.top -= us;
          for (const ns of Gs.targets) ns.rect.top -= us, ns.visible = jw(ns.rect, Gs.viewport, Gs.box);
          return !0
        })(this.set, ss) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ss => {
          return ws = ss.rect, Gs = ss.element.getBoundingClientRect(), !(ws.left === Gs.left && ws.top === Gs.top && ws.width === Gs.width && ws.height === Gs.height);
          var ws, Gs
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const JG = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(qs.E.map((ss => [ss, (0, ks.b)(qs.H)]))), this.stickRepeat = new qs.d((0, ks.b)(qs.ib)), this.pageUpTimer = (0, ks.b)(qs.db), this.pageDownTimer = (0, ks.b)(qs.db), this.stickGate = new gs, this.pointer = null, this.activePress = null, this.dropLatch = new Ww, this.scroller = new fw, this.scrollStickClick = new aw, this.hover = new Yw, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new vs, this.targets = new EG, this.hasCategories = !1, this.wasShowing = !1, this.state = Vw.b, this.isActive = () => (0, is.g)(), this.isShowing = () => "inventory" === Us.d.getActiveConsumerName() && (0, xs.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, is.e)()), (0, is.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ss;
            this.reopenSlotIdx = null !== (ss = this.focused ? Hw(this.focused).idx : null) && void 0 !== ss ? ss : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, is.q)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ss => {
            (0, Ks.unstable_batchedUpdates)((() => {
              this.frame(ss)
            }))
          }, this.shouldBlockRealPointer = ss => ss.isTrusted && !(0, Ms.t)(ss) && this.isShowing(), this.noteRealPointer = ss => {
            ss instanceof MouseEvent && ss.isTrusted && !(0, Ms.t)(ss) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ss.clientX, this.lastRealPointer.y = ss.clientY)
          }, this.wakePressActs = ss => {
            var ws;
            return ss === (0, Zs.h)("inventoryClose") ? !(null !== (ws = (0, is.e)()) && void 0 !== ws && ws.isHolding()) : !(ss !== (0, Zs.h)("inventory") || !uG()) || ((0, qs.J)(ss) ? this.isNavButton(ss) : wG.some((ws => (0, Zs.h)(ws) === ss)))
          }
        }
        frame(ss) {
          var ws, Gs, us, ns, cs;
          const Es = (0, is.e)();
          if (!(0, xs.j)()) return void(this.wasShowing && (this.endInteraction(Es), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ss.wokeDevice && this.focusWakePointer(!(null === Es || void 0 === Es || !Es.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Ps.k)().inventoryNavigation || this.pointer || this.engagePointer();
          const Ks = performance.now();
          this.handleNavigation(ss, Ks), this.handlePanels(ss), this.handlePaging(ss, Ks), this.handleScroll(ss), this.handleButtons(ss, Ks, Es), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const bs = this.ensureFocus(),
            os = this.focusContext(Es);
          this.ring.show(bs);
          const Us = "slot" === os.kind ? os.idx : null,
            qs = null !== (ws = null === (Gs = os.actionElement) || void 0 === Gs ? void 0 : Gs.querySelector(".DoCraftItem")) && void 0 !== ws ? ws : os.actionElement;
          this.pointer ? (this.hover.sync(Es, Us, qs, ((ss, ws) => {
            const Gs = ws ? vw() : 0;
            return {
              clientX: ss.x - Gs,
              clientY: ss.y - Gs
            }
          })(this.pointer, os.holding), os.holding), Ns.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ss.isHeld((0, Zs.h)("inventoryPrimary"))
          })) : bs && this.focused && this.hover.sync(Es, Us, qs, ((ss, ws) => {
            if (!ws) return {
              clientX: ss.left + ss.width - 10,
              clientY: ss.top + ss.height / 2 - 10
            };
            const Gs = vw();
            return {
              clientX: ss.left + ss.width / 2 - Gs,
              clientY: ss.top + ss.height / 2 - Gs
            }
          })(bs, os.holding), os.holding), this.publishState({
            showing: !0,
            kind: os.kind,
            holding: os.holding,
            slotHasItem: os.slotHasItem,
            pressHints: null !== (us = null === (ns = os.press) || void 0 === ns ? void 0 : ns.hints) && void 0 !== us ? us : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Rw(this.focusTarget),
            openButtonCloses: uG(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === os.kind && !(null === (cs = os.actionElement) || void 0 === cs || !cs.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ss) {
          var ws;
          const Gs = (0, xs.e)();
          if (!Gs) return;
          this.targets.revalidate();
          const us = this.getTargets().targets;
          this.setFocus(null !== (ws = Cw(Gs, us)) && void 0 !== ws ? ws : ss ? Qw(Gs, us, (ss => {
            let {
              rect: ws
            } = ss;
            const us = Math.max(ws.left - Gs.x, 0, Gs.x - (ws.left + ws.width)),
              ns = Math.max(ws.top - Gs.y, 0, Gs.y - (ws.top + ws.height));
            return Math.hypot(us, ns) <= Math.min(ws.width, ws.height) / 2
          })) : null, !1), "cursor" === (0, Ps.k)().inventoryNavigation && (this.pointer = {
            x: Gs.x,
            y: Gs.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ss = this.lastRealPointer;
          if (!ss || "keyboardMouse" !== bs.e.get("activeInputDevice")) return;
          const ws = document.elementFromPoint(ss.x, ss.y);
          ws && (0, as.o)(null, ws, ss)
        }
        endInteraction(ss) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const ws of this.dpadTimers.values()) ws.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ss), this.ring.hide(), this.releasePointer(), this.publishState(Vw.b)
        }
        getTargets() {
          const ss = this.targets.get();
          return this.hasCategories = ss.hasCategories, ss
        }
        currentTarget() {
          var ss;
          return this.focused && null !== (ss = this.getTargets().byElement.get(this.focused)) && void 0 !== ss ? ss : null
        }
        readFocusRect() {
          const ss = this.focused;
          if (null === ss || void 0 === ss || !ss.isConnected || !ss.closest(rw)) return null;
          const ws = ss.getBoundingClientRect();
          return ws.width > 0 && ws.height > 0 ? {
            left: ws.left,
            top: ws.top,
            width: ws.width,
            height: ws.height
          } : null
        }
        ensureFocus() {
          const ss = this.readFocusRect();
          if (ss || this.pointer) return ss;
          const {
            targets: ws,
            byElement: Gs
          } = this.getTargets();
          let us = null,
            ns = !1;
          if (this.lastRect) us = Qw(bw(this.lastRect), ws);
          else {
            var cs, Es;
            const ss = ((ss, ws) => {
                const Gs = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Gs ? cG(ss.filter((ss => Gs.contains(ss.element))), ws) : null
              })(ws, (0, is.e)()),
              Ks = ws.find((ss => null !== ss.idx && ss.idx === this.reopenSlotIdx)),
              bs = document.querySelector(Aw);
            ns = null !== ss || void 0 !== Ks, us = null !== (cs = null !== (Es = null !== ss && void 0 !== ss ? ss : Ks) && void 0 !== Es ? Es : bs && Gs.get(bs)) && void 0 !== cs ? cs : mw(ws)
          }
          return this.setFocus(us, ns), this.lastRect
        }
        setFocus(ss) {
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ss && (this.focused = ss.element, this.focusTarget = ss, this.panelMemory.set(ss.panel, ss.element), ws && ss.scrollContainer && ((ss, ws) => {
            const Gs = ss.getBoundingClientRect(),
              us = hs(ws),
              ns = ws.scrollTop;
            return Gs.top < us.top ? ws.scrollTop -= us.top - Gs.top : Gs.bottom > us.bottom && (ws.scrollTop += Gs.bottom - us.bottom), ws.scrollTop !== ns
          })(ss.element, ss.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Ps.k)().inventoryNavigation) {
              if (this.lastRect) {
                const ss = bw(this.lastRect);
                this.pointer = {
                  x: ss.x,
                  y: ss.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ss = this.lastRect ? bw(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: ss.x,
            y: ss.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Ns.hide()
        }
        hoverAtPointer() {
          var ss;
          const ws = Cw(this.pointer, this.getTargets().targets);
          this.focusTarget = ws, (null === ws || void 0 === ws ? void 0 : ws.element) !== this.focused && (this.focused = null !== (ss = null === ws || void 0 === ws ? void 0 : ws.element) && void 0 !== ss ? ss : null, ws && (this.panelMemory.set(ws.panel, ws.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ss, ws) {
          const Gs = this.focusTarget,
            us = Gs && (0, Ps.k)().cursorMagnetism ? bw(Mw(Gs)) : null;
          this.pointer = rs(this.pointer, {
            stick: ss.leftStick,
            moveDeadzone: (0, Ps.k)().moveDeadzone,
            dpad: ws,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, Ps.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: us
            }
          })
        }
        move(ss) {
          this.targets.revalidate();
          const ws = this.currentTarget();
          ws && this.setFocus(kw(ws, this.getTargets().targets, ss))
        }
        step(ss) {
          const ws = this.pointer;
          if (ws && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ss, ws, Gs) => {
            var us;
            const ns = {
              key: "",
              rect: {
                left: ss.x,
                top: ss.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (us = kw(ns, ws, Gs)) && void 0 !== us ? us : Qw(ss, ws)
          })(ws, this.getTargets().targets, ss));
          this.move(ss)
        }
        isNavButton(ss) {
          return !sG.some((ws => (0, Zs.h)(ws) === ss)) && !(ss === (0, Zs.h)("inventory") && uG())
        }
        handleNavigation(ss, ws) {
          const Gs = (0, Ps.k)().inventoryNavigation,
            us = {
              x: 0,
              y: 0
            };
          let ns = null;
          for (const bs of qs.E) {
            const cs = this.isNavButton(bs) && ss.isHeld(bs);
            cs && (us.x += dw[bs].x, us.y += dw[bs].y), this.dpadTimers.get(bs).update(cs, ws) && "cursor" !== Gs && (ns ??= bs)
          }
          const cs = this.stickGate.update(ss.leftStick, (0, Ps.k)().moveDeadzone);
          if (ns && (this.step(ns), this.stickGate.lock()), "slot" !== Gs) {
            const ws = ((ss, ws, Gs, us) => "hybrid" !== ss ? "cursor" === ss : !us && (ws || Gs))(Gs, null !== this.pointer, cs, null !== ns);
            return ws && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ss, "cursor" === Gs ? us : {
              x: 0,
              y: 0
            }))
          }
          const Es = (0, qs.l)(ss.leftStick, (0, Ps.k)().moveDeadzone),
            Ks = this.stickRepeat.update(cs ? (0, qs.mb)(Es) : null, ws);
          Ks && this.move(Ks)
        }
        applyCategoryPlace() {
          const ss = this.placeAfterCategory;
          if (!ss) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const ws = Qw(bw(ss.rect), this.getTargets().targets, (ws => ws.scrollGroup === ss.scrollGroup));
          this.setFocus(ws, !1)
        }
        applyFocusRequest() {
          const ss = (0, is.q)();
          ss && (this.targets.invalidate(), this.setFocus((0, is.d)(this.getTargets().targets, ss)))
        }
        handlePanels(ss) {
          var ws, Gs, us;
          const ns = ss.wasPressed((0, Zs.h)("inventoryPanelPrevious")),
            cs = ss.wasPressed((0, Zs.h)("inventoryPanelNext"));
          if (!ns && !cs) return;
          const {
            targets: Es
          } = this.getTargets(), Ks = (bs = ((ss, ws) => {
            const Gs = [];
            for (const ns of ss) ns.visible && !Gs.includes(ns.panel) && Gs.push(ns.panel);
            const us = ss => {
              const us = ws.indexOf(ss);
              return -1 === us ? ws.length + Gs.indexOf(ss) : us
            };
            return Gs.sort(((ss, ws) => us(ss) - us(ws)))
          })(Es, zw), os = null !== (ws = null === (Gs = this.focusTarget) || void 0 === Gs ? void 0 : Gs.panel) && void 0 !== ws ? ws : null, Us = cs ? 1 : -1, 0 === bs.length ? null : bs[ow(null === os ? -1 : bs.indexOf(os), bs.length, Us)]);
          var bs, os, Us;
          if (null === Ks) return;
          const Ps = this.panelMemory.get(Ks),
            xs = Es.filter((ss => ss.panel === Ks)),
            qs = null !== (us = xs.find((ss => ss.element === Ps && ss.visible))) && void 0 !== us ? us : cG(xs, (0, is.e)());
          this.setFocus(qs)
        }
        handlePaging(ss, ws) {
          const Gs = (0, Zs.h)("menuPageUp"),
            us = (0, Zs.h)("menuPageDown"),
            ns = this.pageUpTimer.update(ss.isHeld(Gs), ws),
            cs = this.pageDownTimer.update(ss.isHeld(us), ws);
          if (!ns && !cs) return;
          const Es = cs ? 1 : -1;
          if (!ss.wasPressed(cs ? us : Gs) && this.hasCategories) return;
          if ((ss => {
              const ws = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === ws.length) return !1;
              const Gs = ws.findIndex((ss => ss.classList.contains("Selected"))),
                us = ws[ow(Gs, ws.length, ss)];
              return (0, as.m)(us, (0, as.y)(us)), !0
            })(Es)) {
            var Ks, bs;
            this.targets.invalidate();
            const ss = null !== (Ks = null === (bs = this.focusTarget) || void 0 === bs ? void 0 : bs.scrollGroup) && void 0 !== Ks ? Ks : null,
              ws = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ss && ws && !this.pointer ? {
              rect: ws,
              scrollGroup: ss
            } : null)
          }
          const {
            targets: os
          } = this.getTargets(), Us = this.currentTarget(), Ps = Us && Rw(Us) ? Us : os.find((ss => Rw(ss) && ss.visible));
          if (!Ps) return;
          const xs = ((ss, ws, Gs, us) => {
            if (null === ss.scrollGroup) return null;
            const ns = bw(ss.rect),
              cs = ns.x,
              Es = ns.y + ("Down" === Gs ? us : -us);
            let Ks = null,
              bs = 1 / 0;
            for (const os of ws) {
              if (os.scrollGroup !== ss.scrollGroup || os.key === ss.key) continue;
              const ws = bw(os.rect);
              if ("Down" === Gs ? ws.y <= ns.y : ws.y >= ns.y) continue;
              const us = Math.hypot(ws.x - cs, ws.y - Es);
              us < bs && (Ks = os, bs = us)
            }
            return Ks
          })(Ps, os, Es > 0 ? "Down" : "Up", Ps.scrollContainer.clientHeight);
          this.setFocus(null !== xs && void 0 !== xs ? xs : Ps)
        }
        handleScroll(ss) {
          var ws, Gs, us, ns, cs, Es;
          if (!this.scroller.isScrolling(ss.rightStick)) return void this.scroller.reset();
          const {
            targets: Ks
          } = this.getTargets(), bs = this.pointer, os = !bs && this.focusTarget && Rw(this.focusTarget) ? this.focusTarget.scrollContainer : null, Zs = bs && (null === (ws = Ks.find((ss => ss.clip && lw(ss.clip, bs)))) || void 0 === ws ? void 0 : ws.scrollContainer), Us = null !== (Gs = null !== (us = null !== (ns = this.scroller.current()) && void 0 !== ns ? ns : Zs) && void 0 !== us ? us : os) && void 0 !== Gs ? Gs : null === (cs = Ks.find(Rw)) || void 0 === cs ? void 0 : cs.scrollContainer;
          if (!Us || !this.scroller.step(Us, ss.rightStick, ss.dtMs)) return;
          this.targets.scrolled(Us);
          const Ps = bs || (null === (Es = this.focusTarget) || void 0 === Es ? void 0 : Es.scrollContainer) !== Us ? null : this.readFocusRect();
          if (!Ps) return;
          const xs = hs(Us),
            qs = bw(Ps);
          if (qs.y < xs.top || qs.y > xs.bottom) {
            const ss = this.focusTarget.scrollGroup,
              ws = Qw(qs, this.getTargets().targets, (ws => ws.scrollGroup === ss));
            this.setFocus(ws, !1)
          }
        }
        focusContext(ss) {
          const {
            kind: ws,
            idx: Gs
          } = this.focused ? Hw(this.focused) : {
            kind: null,
            idx: null
          }, us = this.focused ? ew(this.focused) : null, ns = us ? (0, Nw.e)(us) : null;
          return {
            kind: ws,
            idx: Gs,
            actionElement: us,
            press: ns,
            hasPress: null !== ns,
            hasBack: !(null === ns || void 0 === ns || !ns.back),
            holding: ss.isHolding(),
            slotHasItem: null !== Gs && ss.hasItemAt(Gs)
          }
        }
        handleButtons(ss, ws, Gs) {
          var us, ns;
          if (!this.activePress || ss.isHeld(this.activePress.button) && (us = this.activePress.target, ns = this.focused, null !== us.recipe ? Bw(ns).recipe === us.recipe : ns === us.element) || this.releasePress(), this.scrollStickClick.update(ss.rightStick, ws), !this.handleHotbarPick(ss, Gs)) {
            for (const [us, ns] of iw) {
              const cs = (0, Zs.h)(ns);
              if (!ss.wasPressed(cs) || "openButton" === us && !uG()) continue;
              if ("RS" === cs && !this.scrollStickClick.allowsClick(ws)) continue;
              const Es = this.focusContext(Gs),
                Ks = As(us, Es);
              Ks && this.runIntent(Ks, Es, cs, Gs)
            }
            this.handleDrop(ss, ws, Gs)
          }
        }
        handleHotbarPick(ss, ws) {
          const Gs = this.hotbarPick;
          if (!Gs) return !1;
          const us = ss.wasPressed((0, Zs.h)("inventoryPrimary")) || ss.wasPressed((0, Zs.h)("inventoryHotbarSwap"));
          if (!us && !ss.wasPressed((0, Zs.h)("inventoryClose")) && !ws.isHolding()) return !(ss.wasPressed((0, Zs.h)("inventory")) && uG());
          const ns = this.focusTarget;
          us && "hotbar" === (null === ns || void 0 === ns ? void 0 : ns.panel) && null !== ns.idx && ns.idx !== Gs.idx && (ws.swapWithHotbar(ns.idx, Gs.idx), this.afterAction()), this.hotbarPick = null;
          const cs = Gs.element.isConnected ? this.getTargets().byElement.get(Gs.element) : void 0;
          return cs && this.setFocus(cs), !0
        }
        startHotbarPick(ss) {
          var ws;
          const {
            targets: Gs,
            byElement: us
          } = this.getTargets(), ns = document.querySelector(Aw), cs = null !== (ws = ns && us.get(ns)) && void 0 !== ws ? ws : Gs.find((ss => "hotbar" === ss.panel));
          cs && this.focused && (this.hotbarPick = {
            idx: ss,
            element: this.focused
          }, this.setFocus(cs))
        }
        focusKey() {
          return this.focused ? nw(this.focused) : null
        }
        handleDrop(ss, ws, Gs) {
          const us = (0, Zs.h)("inventoryDrop");
          if (ss.wasPressed(us)) {
            const ss = (ns = this.focusContext(Gs)).holding ? {
              kind: "held"
            } : "slot" === ns.kind && ns.slotHasItem && null !== ns.idx ? {
              kind: "slot",
              idx: ns.idx
            } : null;
            return void(ss && (this.dropFrom(ss, !1, Gs), this.dropLatch.press(ss, this.focusKey(), ws, Qs.e[(0, Ps.k)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var ns;
          const cs = this.dropLatch.update(ss.isHeld(us), this.focusKey(), ws);
          cs && ((ss, ws, Gs) => "held" === ss.kind ? ws : !ws && Gs(ss.idx))(cs, Gs.isHolding(), Gs.hasItemAt) && (this.dropFrom(cs, !0, Gs), this.afterAction())
        }
        dropFrom(ss, ws, Gs) {
          "held" === ss.kind ? Gs.dropHeld(ws, this.slotPoint()) : Gs.dropSlot(ss.idx, ws)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ss => {
            const ws = bw(ss);
            return {
              clientX: ws.x,
              clientY: ws.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ss, ws, Gs, us) {
          const ns = ws.idx,
            cs = ws.actionElement;
          switch (cs && nG.has(ss) && (0, Ms.x)(cs), ss) {
            case "slotPrimary":
              us.primary(ns, this.slotPoint());
              break;
            case "slotSecondary":
              us.secondary(ns, this.slotPoint());
              break;
            case "slotQuickMove":
              us.quickMove(ns, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(ns);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(ws.press, "pressPrimary" === ss ? "primary" : "secondary", Gs);
              break;
            case "click":
              (0, as.m)(cs, (0, as.y)(cs));
              break;
            case "openKeyboard":
              (0, as.L)(cs) && (0, as.K)(cs);
              break;
            case "pressBack":
              ws.press.back();
              break;
            case "cancel":
              us.cancel();
              break;
            case "close":
              return this.releasePress(), void us.close()
          }
          this.afterAction()
        }
        startPress(ss, ws, Gs) {
          this.releasePress(), ss.press(ws) && (this.activePress = {
            handlers: ss,
            button: Gs,
            target: Bw(this.focused)
          })
        }
        releasePress() {
          var ss, ws, Gs;
          null === (ss = this.activePress) || void 0 === ss || null === (ws = (Gs = ss.handlers).release) || void 0 === ws || ws.call(Gs), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ss) {
          ((ss, ws) => {
            var Gs, us, ns, cs, Es, Ks;
            return ss.showing === ws.showing && ss.kind === ws.kind && ss.holding === ws.holding && ss.slotHasItem === ws.slotHasItem && (null === (Gs = ss.pressHints) || void 0 === Gs ? void 0 : Gs.primary) === (null === (us = ws.pressHints) || void 0 === us ? void 0 : us.primary) && (null === (ns = ss.pressHints) || void 0 === ns ? void 0 : ns.secondary) === (null === (cs = ws.pressHints) || void 0 === cs ? void 0 : cs.secondary) && (null === (Es = ss.pressHints) || void 0 === Es ? void 0 : Es.back) === (null === (Ks = ws.pressHints) || void 0 === Ks ? void 0 : Ks.back) && ss.hasCategories === ws.hasCategories && ss.hasList === ws.hasList && ss.openButtonCloses === ws.openButtonCloses && ss.steppingSlots === ws.steppingSlots && ss.hotbarPicking === ws.hotbarPicking && ss.quickMoveToHotbar === ws.quickMoveToHotbar && ss.dropStackHold === ws.dropStackHold
          })(ss, this.state) || (this.state = ss, os.j.bo(Vw.f, ss))
        }
      },
      KG = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var jG = Gs(11225),
      bG = Gs(405),
      oG = Gs(1935),
      ZG = Gs(10708);
    const UG = "[data-pad-secondary]",
      PG = ss => ss instanceof HTMLElement && (0, sw.n)(ss) && !(0, sw.q)(ss),
      xG = ss => {
        const ws = ss.querySelector(UG);
        if (ws && PG(ws)) return ws;
        for (const ns of null !== (Gs = null === (us = ss.parentElement) || void 0 === us ? void 0 : us.children) && void 0 !== Gs ? Gs : []) {
          var Gs, us;
          if (ns !== ss && ns.matches(UG) && PG(ns)) return ns
        }
        return null
      },
      qG = (ss, ws, Gs, us) => Math.max(0, Math.max(ss, Gs) - Math.min(ws, us)),
      kG = (ss, ws, Gs, us) => Math.max(0, Math.min(ws, us) - Math.max(ss, Gs)),
      QG = (ss, ws, Gs) => {
        const us = (ss.left + ss.right) / 2,
          ns = (ss.top + ss.bottom) / 2,
          cs = (ws.left + ws.right) / 2,
          Es = (ws.top + ws.bottom) / 2;
        if ("Left" === Gs || "Right" === Gs) {
          const Ks = "Right" === Gs ? 1 : -1;
          return {
            forwardGap: "Right" === Gs ? ws.left - ss.right : ss.left - ws.right,
            centreForward: (cs - us) * Ks,
            sidewaysGap: qG(ss.top, ss.bottom, ws.top, ws.bottom),
            sidewaysOverlap: kG(ss.top, ss.bottom, ws.top, ws.bottom),
            centreSideways: Math.abs(Es - ns),
            startSideways: Math.abs(ws.top - ss.top),
            fromSidewaysSize: ss.bottom - ss.top,
            toSidewaysSize: ws.bottom - ws.top,
            toLength: ws.right - ws.left
          }
        }
        const Ks = "Down" === Gs ? 1 : -1;
        return {
          forwardGap: "Down" === Gs ? ws.top - ss.bottom : ss.top - ws.bottom,
          centreForward: (Es - ns) * Ks,
          sidewaysGap: qG(ss.left, ss.right, ws.left, ws.right),
          sidewaysOverlap: kG(ss.left, ss.right, ws.left, ws.right),
          centreSideways: Math.abs(cs - us),
          startSideways: Math.abs(ws.left - ss.left),
          fromSidewaysSize: ss.right - ss.left,
          toSidewaysSize: ws.right - ws.left,
          toLength: ws.bottom - ws.top
        }
      },
      MG = ss => ss.centreForward > .5 && ss.forwardGap >= -ss.toLength / 2,
      lG = ss => {
        const ws = ss.sidewaysOverlap > 0 ? 0 : 2 * ss.fromSidewaysSize,
          Gs = ss.fromSidewaysSize > 1.5 * ss.toSidewaysSize ? ss.startSideways : ss.centreSideways;
        return Math.max(0, ss.forwardGap) + 3 * ss.sidewaysGap + ws + .1 * Gs
      },
      CG = (ss, ws) => kG(ss.top, ss.bottom, ws.top, ws.bottom) > 0 || ws.bottom - ws.top > ws.right - ws.left,
      mG = (ss, ws, Gs, us, ns, cs) => {
        const Es = ns ? rG(ss, ws, Gs, ns) : new Set,
          Ks = yG(ss, ws, Gs, Es);
        return Ks < 0 && Es.size > 0 && cs ? gG(ss, ws, Gs, cs) : us && Ks >= 0 ? DG(ss, ws, Gs, us, Ks, Es) : Ks
      },
      gG = (ss, ws, Gs, us) => {
        const ns = new Set,
          cs = yG(ss, ws, "Up", ns) >= 0,
          Es = yG(ss, ws, "Down", ns) >= 0,
          Ks = new Set;
        return ws.forEach(((ws, Gs) => {
          const ns = ws.top + ws.bottom < ss.top + ss.bottom;
          us[Gs] && !(ns ? cs : Es) || Ks.add(Gs)
        })), yG(ss, ws, Gs, Ks)
      },
      rG = (ss, ws, Gs, us) => {
        const ns = new Set;
        return "Left" !== Gs && "Right" !== Gs || ws.forEach(((ws, Gs) => {
          us[Gs] && kG(ss.top, ss.bottom, ws.top, ws.bottom) <= 0 && ns.add(Gs)
        })), ns
      },
      DG = (ss, ws, Gs, us, ns, cs) => {
        const Es = QG(ss, ws[ns], Gs).forwardGap;
        let Ks = ns,
          bs = us[ns],
          os = 1 / 0;
        return ws.forEach(((ws, Zs) => {
          const Us = us[Zs];
          if (cs.has(Zs) || Us < bs || Us === bs && Ks === ns) return;
          const Ps = QG(ss, ws, Gs);
          if (!MG(Ps) || Ps.forwardGap < 0 || Ps.forwardGap >= Es) return;
          const xs = lG(Ps);
          (Us > bs || xs < os) && (Ks = Zs, bs = Us, os = xs)
        })), Ks
      },
      yG = (ss, ws, Gs, us) => {
        let ns = -1,
          cs = 1 / 0;
        if (ws.forEach(((ws, Es) => {
            const Ks = ((ss, ws, Gs) => {
              const us = QG(ss, ws, Gs);
              if (!MG(us)) return null;
              const ns = Math.max(0, us.forwardGap);
              return us.sidewaysOverlap <= 0 && us.sidewaysGap > 2 * (ns + 1) ? null : lG(us)
            })(ss, ws, Gs);
            null !== Ks && Ks < cs && !us.has(Es) && (cs = Ks, ns = Es)
          })), ns < 0) return -1;
        const Es = ws[ns],
          Ks = QG(ss, Es, Gs).forwardGap;
        let bs = Ks,
          os = ns;
        return ws.forEach(((ws, cs) => {
          if (cs === ns || us.has(cs) || !((ss, ws, Gs) => {
              const us = "Left" === Gs || "Right" === Gs,
                ns = us ? kG(ss.top, ss.bottom, ws.top, ws.bottom) : kG(ss.left, ss.right, ws.left, ws.right),
                cs = us ? Math.min(ss.bottom - ss.top, ws.bottom - ws.top) : Math.min(ss.right - ss.left, ws.right - ws.left);
              return ns > 0 && ns >= cs / 2
            })(ws, Es, Gs)) return;
          const Zs = QG(ss, ws, Gs);
          MG(Zs) && Zs.forwardGap + Zs.toLength <= Ks + 1 && Zs.forwardGap < bs && (bs = Zs.forwardGap, os = cs)
        })), os
      },
      FG = (ss, ws) => {
        let Gs = -1,
          us = 1 / 0;
        return ws.forEach(((ws, ns) => {
          const cs = Math.max(ws.left - ss.x, 0, ss.x - ws.right),
            Es = Math.max(ws.top - ss.y, 0, ss.y - ws.bottom),
            Ks = Math.hypot(cs, Es);
          Ks < us && (us = Ks, Gs = ns)
        })), Gs
      },
      zG = (ss, ws) => {
        const Gs = Math.min(ss.bottom - ss.top, ws.bottom - ws.top) / 2;
        return Math.abs(ss.top - ws.top) > Gs ? ss.top - ws.top : ss.left - ws.left
      },
      OG = ss => {
        let ws = -1;
        for (let Gs = 0; Gs < ss.length; Gs++)(ws < 0 || zG(ss[Gs], ss[ws]) < 0) && (ws = Gs);
        return ws
      };
    var IG = Gs(2042),
      eG = Gs(11227),
      BG = Gs(11236);
    const HG = ss => {
        if ("death" !== ss || "inGame" !== bs.e.get("gameState") || "off" === (0, Ps.k)().quickChat || null === (0, IG.e)()) return !1;
        const ws = (0, Zs.h)("chat");
        return ws !== (0, Zs.h)("menuConfirm") && ws !== (0, Zs.h)("menuBack")
      },
      TG = new eG.b;
    var hG = Gs(5975),
      SG = Gs(11239),
      tG = Gs(11244);
    const RG = ss => {
        let ws = null;
        for (const Gs of ss.querySelectorAll("[data-pad-tabs]"))(0, sw.n)(Gs) && (!ws || Number(Gs.dataset.padTabs) < Number(ws.dataset.padTabs)) && (ws = Gs);
        return ws
      },
      WG = (ss, ws, Gs, us) => {
        ss.focusWhenFound((() => {
          const ns = ss.pickInitial(ws);
          if (ns && !Gs.has(ns) && (null === us || void 0 === us || !us.contains(ns))) return ns;
          const cs = ((ss, ws) => {
              const Gs = ws => ss.getEnabledCandidates(ws).filter((ss => !ss.closest("[data-pad-tabs]")));
              for (const us of (0, sw.g)(ws)) {
                const ss = Gs(us);
                if (ss.length > 0) return ss
              }
              return Gs(ws)
            })(ss, ws).filter((ss => !Gs.has(ss))),
            Es = OG(cs.map((ss => ss.getBoundingClientRect())));
          return Es >= 0 ? cs[Es] : null
        }), 3e3)
      },
      VG = (ss, ws, Gs, us) => {
        var ns;
        const cs = ((ss, ws) => {
          if (0 === ss.length) return null;
          const Gs = ss.findIndex((ss => "true" === ss.dataset.padSelected));
          return Gs < 0 ? ws > 0 ? ss[0] : ss[ss.length - 1] : ss[(Gs + ws + ss.length) % ss.length]
        })([...Gs.querySelectorAll("[data-pad-tab]")].filter((ss => (0, sw.n)(ss) && !(0, sw.q)(ss))), us);
        if (!cs) return;
        const Es = null !== (ns = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== ns ? ns : null,
          Ks = !(null === Es || void 0 === Es || !Es.isConnected) && Gs.contains(Es),
          bs = ss && !Ks ? new Set(ss.getEnabledCandidates(ws)) : null;
        (0, as.b)(cs), ss && (bs ? WG(ss, ws, bs, Gs) : ss.setFocus(cs, {
          byUser: !0
        }))
      },
      LG = ss => {
        var ws;
        const Gs = hs(null !== (ws = Os(ss, "x")) && void 0 !== ws ? ws : ss),
          us = (0, sw.e)(ss).filter((ss => !(0, sw.q)(ss))),
          ns = us.filter((ss => Ss(ss.getBoundingClientRect(), Gs)));
        return (ns.length > 0 ? ns : us).sort(((ss, ws) => zG(ss.getBoundingClientRect(), ws.getBoundingClientRect())))
      },
      pG = (ss, ws, Gs) => {
        const us = [...ws.querySelectorAll("[data-pad-row]")].filter(sw.n),
          ns = ss.getFocused(),
          cs = ns ? us.findIndex((ss => ss.contains(ns))) : -1;
        let Es = 0,
          Ks = Gs > 0 ? 0 : us.length - 1;
        if (cs >= 0 && ns) Es = Math.max(0, LG(us[cs]).indexOf(ns)), Ks = cs + Gs;
        else if (ns) {
          const ss = ns.getBoundingClientRect(),
            ws = us.map((ws => {
              const us = ws.getBoundingClientRect();
              return Gs > 0 ? us.top >= ss.top : us.bottom <= ss.bottom
            }));
          Ks = Gs > 0 ? ws.indexOf(!0) : ws.lastIndexOf(!0)
        }
        for (let bs = Ks; bs >= 0 && bs < us.length; bs += Gs) {
          const ws = LG(us[bs]);
          if (ws.length > 0) return void ss.setFocus(ws[Math.min(Es, ws.length - 1)], {
            byUser: !0
          })
        }
      },
      vG = (ss, ws, Gs) => {
        var us, ns;
        const cs = null !== (us = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== us ? us : null,
          Es = null !== cs && void 0 !== cs && cs.closest("[data-pad-row]") ? "x" : "y",
          Ks = null !== (ns = cs ? Os(cs, Es, ws) : null) && void 0 !== ns ? ns : es(ws, Es);
        if (!Ks) return;
        const bs = cs ? (0, as.y)(cs) : null;
        if (Ts(Ks, Es, Gs * ("y" === Es ? Ks.clientHeight : Ks.clientWidth) * .85), !ss || !bs) return;
        const os = hs(Ks),
          Zs = ss.getEnabledCandidates(ws).filter((ss => Ks.contains(ss) && Ss(ss.getBoundingClientRect(), os))),
          Us = FG(bs, Zs.map((ss => ss.getBoundingClientRect())));
        Us >= 0 && ss.setFocus(Zs[Us], {
          scroll: !1,
          byUser: !0
        })
      };
    let YG = null;
    const aG = (ss, ws) => {
        var Gs, us;
        const ns = ws.querySelector("[data-pad-friends-column]"),
          cs = ss.getFocused();
        if (!ns || !cs || !ns.contains(cs)) return !1;
        const Es = ss.getEnabledCandidates(ws).filter((ss => !ns.contains(ss))),
          Ks = FG((0, as.y)(cs), Es.map((ss => ss.getBoundingClientRect()))),
          bs = null === (Gs = YG) || void 0 === Gs ? void 0 : Gs.deref();
        return ss.setFocus(null !== bs && void 0 !== bs && bs.isConnected ? bs : null !== (us = Es[Ks]) && void 0 !== us ? us : null, {
          byUser: !0
        }), !0
      },
      fG = ss => {
        const ws = (0, Zs.h)(ss);
        return (0, qs.J)(ws) || ZG.w.some((ss => (0, Zs.h)(ss) === ws)) ? null : ws
      },
      NG = (ss, ws) => {
        const Gs = fG(ws);
        return null !== Gs && ss.wasPressed(Gs)
      },
      XG = function(ss, ws, Gs) {
        let us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ns = (ss => {
            var ws, Gs;
            return null !== (ws = null === (Gs = RG(ss)) || void 0 === Gs ? void 0 : Gs.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== ws ? ws : null
          })(ws),
          cs = ss && ns ? new Set(ss.getEnabledCandidates(ws)) : null;
        (0, jG.e)(), Gs === bG.u.SETTINGS && (0, oG.f)(bs.e.get("openEverythingMenuName")) ? bs.e.set({
          openEverythingMenuName: Gs
        }) : (0, oG.J)((0, tG.c)("padMenuShortcut"), Gs, us), ss && cs && ns && WG(ss, ws, cs, ns.closest("[data-pad-tabs]"))
      },
      AG = ss => null !== ss.closest(".Dropdown-root") || null !== ss.querySelector(".Dropdown-root.is-open"),
      dG = ss => null !== (0, SG.b)() && "popup" !== ss.layer.kind && !RG(ss.root) && !AG(ss.root),
      iG = (0, ks.b)(qs.db),
      su = (0, ks.b)(qs.db),
      wu = (ss, ws, Gs) => {
        if (((ss, ws) => {
            const Gs = (0, Zs.h)("chat");
            return HG(ws) && ss.isHeld(Gs) ? "hold" === TG.update(ss.wasPressed(Gs), ss.isHeld(Gs), performance.now(), Qs.e[(0, Ps.k)().tapHoldTime].wheelMs) && (Us.d.consumeButton(Gs), os.j.bo(BG.l), !0) : (TG.release(), !1)
          })(ws, Gs.layer.kind)) return !0;
        const us = Gs.root;
        for (const [Es, Ks] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (ws.wasPressed((0, Zs.h)(Es))) {
            const ws = AG(us) ? null : RG(us);
            if (ws) VG(ss, us, ws, Ks);
            else if (dG(Gs)) {
              var ns;
              const ws = ss ? new Set(ss.getEnabledCandidates(us)) : null;
              null !== (ns = (0, SG.b)()) && void 0 !== ns && ns(Ks) && ss && ws && WG(ss, us, ws, null)
            } else ss && pG(ss, us, Ks);
            return !0
          } for (const [Es, Ks, bs] of [
            ["menuPageUp", -1, iG],
            ["menuPageDown", 1, su]
          ]) {
          const Gs = (0, Zs.h)(Es);
          if (ws.wasPressed(Gs) && bs.reset(), bs.update(ws.isHeld(Gs), performance.now())) return vG(ss, us, Ks), !0
        }
        const cs = "popup" === Gs.layer.kind;
        return NG(ws, "pause") ? (cs || (0, oG.m)() && "menu" !== Gs.layer.kind || XG(ss, us, (0, oG.m)() ? bG.u.SETTINGS : (0, hG.b)()), !0) : !!NG(ws, "leaderboard") && ("home" === Gs.layer.kind ? (ss => {
          const ws = [...ss.querySelectorAll("[data-pad-notifications]")].find(sw.n);
          ws && (0, as.b)(ws)
        })(us) : cs || XG(ss, us, bG.u.LOBBY_LEADERBOARD, "inGame" === bs.e.get("gameState")), !0)
      },
      Gu = (ss, ws, Gs) => {
        if (wu(ss, ws, Gs)) return !0;
        const us = "home" === Gs.layer.kind;
        if (ws.wasPressed((0, Zs.h)("menuSecondary"))) {
          const ws = ss.getFocused(),
            ns = ws ? xG(ws) : null;
          if (ns) return (0, as.b)(ns), !0;
          if (us) {
            const ws = Gs.root.querySelector("[data-pad-search] input");
            return ws && (0, sw.p)(ws, Gs.root) ? (ss.setFocus(ws, {
              byUser: !0
            }), (0, as.b)(ws)) : bs.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!us || !NG(ws, "inventory")) && (((ss, ws) => {
          var Gs, us;
          const ns = ws.querySelector("[data-pad-friends-column]");
          if (!ns || !(0, sw.n)(ns)) return void(0, oG.J)((0, tG.c)("padMenuShortcut"), bG.u.SOCIAL);
          if (aG(ss, ws)) return;
          const cs = null !== (Gs = null === (us = ns.querySelector("[data-pad-friends-start]")) || void 0 === us ? void 0 : us.getBoundingClientRect().top) && void 0 !== Gs ? Gs : -1 / 0,
            Es = ss.getEnabledCandidates(ns),
            Ks = Es.filter((ss => ss.getBoundingClientRect().top >= cs)),
            bs = Ks.length > 0 ? Ks : Es,
            os = OG(bs.map((ss => ss.getBoundingClientRect())));
          ss.setFocus(os >= 0 ? bs[os] : null, {
            byUser: !0
          })
        })(ss, Gs.root), !0)
      },
      uu = ss => {
        var ws, Gs, us;
        const ns = (0, as.C)(ss);
        if (null !== ns) return ns;
        const cs = (null !== (ws = null !== (Gs = null !== (us = ss.getAttribute("aria-label")) && void 0 !== us ? us : ss.getAttribute("title")) && void 0 !== Gs ? Gs : ss.textContent) && void 0 !== ws ? ws : "").replace(/\s+/g, " ").trim();
        return cs ? `${ss.tagName}:${cs.slice(0,100)}` : null
      };
    class nu {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ss) {
        const ws = this.history.indexOf(ss);
        if (ws >= 0) {
          for (const ss of this.history.splice(ws + 1)) this.remembered.delete(ss);
          return !0
        }
        return this.remembered.delete(ss), this.history.push(ss), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ss) {
        this.remembered.delete(ss);
        const ws = this.history.indexOf(ss);
        ws >= 0 && this.history.splice(ws, 1)
      }
      remember(ss, ws, Gs, us) {
        const ns = uu(ws),
          cs = (0, as.C)(ws),
          Es = null !== cs && ((ss, ws) => {
            let Gs = 0;
            for (const us of ss.querySelectorAll("[data-pad-key], [href]"))
              if ((us.getAttribute("data-pad-key") === ws || us.getAttribute("href") === ws) && (Gs++, Gs > 1)) return !0;
            return !1
          })(Gs, cs) ? Math.max(0, this.twins(us(), cs).indexOf(ws)) : 0;
        this.remembered.set(ss, {
          element: new WeakRef(ws),
          identity: ns,
          ordinal: Es
        })
      }
      has(ss) {
        return this.remembered.has(ss)
      }
      recall(ss, ws) {
        var Gs, us;
        const ns = this.remembered.get(ss);
        if (!ns) return null;
        const cs = ns.element.deref();
        if (cs && ws.includes(cs)) return cs;
        if (null === ns.identity) return null;
        const Es = this.twins(ws, ns.identity);
        return null !== (Gs = null !== (us = Es[ns.ordinal]) && void 0 !== us ? us : Es[0]) && void 0 !== Gs ? Gs : null
      }
      twins(ss, ws) {
        return ss.filter((ss => uu(ss) === ws))
      }
    }
    var cu = Gs(1469);
    const Eu = ss => {
        const ws = [];
        let Gs = ss;
        for (; Gs && Gs !== document.body;) {
          const ss = getComputedStyle(Gs).zIndex;
          "auto" !== ss && ws.push(Number(ss) || 0), Gs = Gs.parentElement
        }
        return ws.reverse()
      },
      Ju = (ss, ws) => {
        const Gs = ((ss, ws) => {
          const Gs = Math.max(ss.length, ws.length);
          for (let cs = 0; cs < Gs; cs++) {
            var us, ns;
            const Gs = (null !== (us = ss[cs]) && void 0 !== us ? us : 0) - (null !== (ns = ws[cs]) && void 0 !== ns ? ns : 0);
            if (0 !== Gs) return Gs
          }
          return 0
        })(Eu(ss), Eu(ws));
        if (0 !== Gs) return Gs > 0;
        if (ss.contains(ws)) return !1;
        if (ws.contains(ss)) return !0;
        const us = ss.compareDocumentPosition(ws);
        return !!(us & Node.DOCUMENT_POSITION_PRECEDING) || !(us & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Ku = (ss, ws) => {
        var Gs;
        return null !== (Gs = Ju(ss.root, ws.root)) && void 0 !== Gs ? Gs : ss.order > ws.order
      },
      ju = (ss, ws) => ws.some((ws => !ws.contains(ss) && !ss.contains(ws) && !0 === Ju(ws, ss)));
    let bu = null,
      ou = null,
      Zu = -1;
    const Uu = () => {
        var ss;
        const ws = null === (ss = document.timeline) || void 0 === ss ? void 0 : ss.currentTime,
          Gs = "number" === typeof ws ? ws : null;
        if (null !== Gs && Gs === ou && Zu === (0, cu.b)()) return bu;
        let us = null;
        const ns = [],
          cs = [...document.querySelectorAll("[data-pad-covers]")].filter(sw.n);
        for (const Es of (0, cu.c)()) {
          const ss = Es.getRoot(),
            ws = !!ss && (0, sw.n)(ss) && !ju(ss, cs);
          if (Es.shown && !ws && ns.push(Es), Es.shown = ws, !ss || !ws) continue;
          const Gs = {
            layer: Es,
            root: ss,
            order: Es.order
          };
          us && !Ku(Gs, us) || (us = Gs)
        }
        bu = us, ou = Gs, Zu = (0, cu.b)();
        for (const Es of ns)(0, cu.d)(Es);
        return bu
      },
      Pu = () => {
        const ss = Uu();
        return !(null === ss || void 0 === ss || !ss.layer.close) && (ss.layer.close(), ou = null, !0)
      },
      xu = () => {
        var ss, ws;
        return null !== (ss = null === (ws = Uu()) || void 0 === ws ? void 0 : ws.root) && void 0 !== ss ? ss : null
      },
      qu = ss => ss ? {
        ...ss,
        root: xu()
      } : null;
    let ku = null,
      Qu = null,
      Mu = (0, Ps.k)().menuNavigation,
      lu = null;
    const Cu = new gs;
    let mu = null;
    os.j.subscribe(Ps.i, (() => {
      const ss = (0, Ps.k)().menuNavigation;
      ss !== Mu && (Mu = ss, ku = null, Qu = null)
    }));
    const gu = () => {
        var ss;
        return null !== (ss = ku) && void 0 !== ss ? ss : (0, Ps.k)().menuNavigation
      },
      ru = ss => {
        if (zu()) {
          if (lu = qu(ss), "hybrid" === gu()) return Cu.lock(), void(Qu = Qu ? null : xu());
          ku = "focus" === gu() ? "cursor" : "focus"
        }
      },
      Du = () => {
        const ss = lu;
        return lu = null, ss
      };
    let yu = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Fu = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Gs = yu.root === ss,
          us = Gs ? yu.firstSeenMs : ws,
          ns = yu.has || ws - us > 1e3;
        return (!Gs || !ns || ws - yu.atMs > 250) && (yu = {
          root: ss,
          firstSeenMs: us,
          atMs: ws,
          has: (0, sw.i)(ss)
        }), yu.has
      },
      zu = () => {
        const ss = xu();
        return null !== ss && Fu(ss)
      },
      Ou = () => {
        const ss = Uu();
        return Qu && (null === ss || void 0 === ss ? void 0 : ss.root) !== Qu && (Qu = null), (ss => {
          let {
            mode: ws,
            hasLayer: Gs,
            hasCandidates: us,
            hybridCursorEngaged: ns
          } = ss;
          return Gs ? "cursor" !== ws && us() ? "hybrid" === ws && ns ? "cursor" : "focus" : "cursor" : null
        })({
          mode: gu(),
          hasLayer: null !== ss,
          hasCandidates: () => null !== ss && Fu(ss.root),
          hybridCursorEngaged: null !== Qu
        })
      },
      Iu = () => "hybrid" === gu() && zu(),
      eu = "pad-focused";
    var Bu = Gs(6347),
      Hu = Gs(7299);
    const Tu = "[data-pad-destructive]",
      hu = `${Tu}, [data-pad-back]`,
      Su = ss => ({
        rect: ss.getBoundingClientRect(),
        destructive: ss.matches(Tu),
        closes: null !== ss.closest("[data-pad-close-button]"),
        unavailable: ss.matches("[data-pad-unavailable]")
      }),
      tu = ss => {
        let {
          destructive: ws,
          closes: Gs,
          unavailable: us
        } = ss;
        return ws ? Gs ? 2 : 3 : us ? 1 : 0
      },
      Ru = ss => {
        let ws = -1;
        for (let Gs = 0; Gs < ss.length; Gs++) {
          if (ws < 0) {
            ws = Gs;
            continue
          }
          const us = ss[Gs],
            ns = ss[ws];
          tu(us) === tu(ns) ? zG(us.rect, ns.rect) < 0 && (ws = Gs) : tu(us) < tu(ns) && (ws = Gs)
        }
        return ws
      },
      Wu = "[data-pad-tabs]",
      Vu = "[data-pad-tab]",
      Lu = (ss, ws) => {
        const Gs = ss.querySelector(`${Vu}[data-pad-selected='true']`);
        return Gs && ws.includes(Gs) ? Gs : null
      },
      pu = (ss, ws) => {
        let Gs = ws;
        for (let us = ws.parentElement; us && !us.contains(ss); us = us.parentElement) Gs = us;
        return Gs
      };
    class vu {
      constructor() {
        this.contentReturn = null
      }
      redirect(ss, ws, Gs, us) {
        var ns, cs;
        const Es = ss.closest(Wu),
          Ks = ws.closest(Wu);
        var bs;
        if (Ks && Ks !== Es) return Es || (this.contentReturn = new WeakRef(ss)), null !== (bs = Lu(Ks, Gs)) && void 0 !== bs ? bs : ws;
        if (!Es || Ks) return ws;
        const os = pu(ss, ws),
          Zs = null === (ns = this.contentReturn) || void 0 === ns ? void 0 : ns.deref();
        return Zs && os.contains(Zs) && Gs.includes(Zs) ? Zs : null !== (cs = this.pickRegionStart(os, Os(ws, "y", us), Gs)) && void 0 !== cs ? cs : ws
      }
      findTabContent(ss, ws, Gs) {
        const us = ss.closest(Wu);
        if (!us || !ss.matches(Vu) || us.contains(ws)) return null;
        const ns = ws.closest(Wu);
        if (ns && Number(ns.dataset.padTabs) <= Number(us.dataset.padTabs)) return null;
        const cs = pu(ss, ws);
        return Gs.some((ss => cs.contains(ss) && !ss.closest(hu))) || !ws.closest(hu) ? cs : null
      }
      pickContentStart(ss, ws, Gs) {
        return this.contentReturn = null, this.pickRegionStart(ss, Os(ss, "y", Gs), ws)
      }
      pickReplacedContentStart(ss, ws, Gs, us) {
        if (!ws.contains(ss)) return null;
        const ns = pu(ws, ss),
          cs = Gs.filter((ss => ws.contains(ss) && !ns.contains(ss) && !ss.closest(hu)));
        return 0 === cs.length ? null : (this.contentReturn = null, this.pickRegionStart(ws, Os(cs[0], "y", us), cs))
      }
      backToStrip(ss, ws, Gs) {
        if (ss.closest(Wu)) return null;
        const us = RG(Gs);
        for (const ns of Gs.querySelectorAll(Wu)) {
          if (Number(ns.dataset.padTabs) <= 1 || ns === us) continue;
          const cs = Lu(ns, ws),
            Es = cs ? pu(ss, ns).parentElement : null;
          if (cs && Es && Es !== Gs && Gs.contains(Es)) return this.contentReturn = new WeakRef(ss), cs
        }
        return null
      }
      pickRegionStart(ss, ws, Gs) {
        const us = hs(ws),
          ns = ss => {
            const ws = Gs.filter((ws => ss.contains(ws) && !ws.closest(Wu) && Ss(ws.getBoundingClientRect(), us))),
              ns = Ru(ws.map(Su));
            return ns >= 0 ? ws[ns] : null
          };
        for (const cs of (0, sw.g)(ss)) {
          const ss = ns(cs);
          if (ss) return ss
        }
        for (const cs of ss.querySelectorAll(Wu)) {
          const ss = Lu(cs, Gs);
          if (ss) return ss
        }
        return ns(ss)
      }
    }
    const Yu = "[data-pad-default-focus], .Dropdown-option.is-selected",
      au = ".Dropdown-root.is-open > .Dropdown-menu",
      fu = "[data-pad-no-step-in]",
      Nu = "[data-pad-tabs]",
      Xu = "[data-pad-press-area]",
      Au = ss => {
        let ws = ss;
        for (let Gs = 0; ws && Gs <= 4; Gs++, ws = ws.parentElement) {
          const Gs = ws.querySelector(".CircleInfo");
          if (Gs) return ws === ss || ws.querySelectorAll(sw.c).length <= 1 ? Gs : null;
          if (ws !== ss && ws.querySelectorAll(sw.c).length > 1) return null
        }
        return null
      },
      du = (ss, ws, Gs) => {
        (0, as.o)(ss, ws, Gs);
        const us = null !== ss && void 0 !== ss && ss.isConnected ? Au(ss) : null,
          ns = Au(ws);
        us !== ns && (0, as.o)(us, ns, ns ? (0, as.y)(ns) : Gs, {
          leaveBelow: ss,
          enterBelow: ws
        })
      },
      iu = ss => ss.getBoundingClientRect(),
      sn = (ss, ws, Gs) => {
        const us = new Set(Gs);
        for (let ns = ss; ns; ns = ns === ws ? null : ns.parentElement)
          if (us.has(ns)) return ns;
        return null
      },
      wn = (ss, ws) => !ss.root || ss.root === ws || ws.matches(au) && ss.root.contains(ws);
    const Gn = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new nu, this.tabStripNav = new vu, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, ks.b)(qs.u), this.dpadRepeats = new Map(qs.E.map((ss => [ss, (0, ks.b)(qs.H)]))), this.stickRepeat = new qs.d((0, ks.b)(qs.ib)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ss = Us.d.register({
            name: "focus",
            isActive: () => (0, xs.j)() && "focus" === Ou(),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ss => (0, Us.e)(ss) || ss === (0, Zs.h)("menuConfirm") && (0, as.I)((0, xs.e)())
          }),
          ws = (0, cu.g)((ss => {
            const ws = (0, cu.k)(ss);
            null === ss.memoryKey && this.memory.forget(ws), ws === this.layerKey && (this.layerKey = null)
          }));
        let Gs = -1 / 0;
        const us = Es.e.onFrame((ss => {
            (0, xs.j)() || ss.timestampMs - Gs < 100 || (Gs = ss.timestampMs, Uu())
          })),
          ns = ss => {
            ss.isTrusted && ss.target instanceof Element && Es.e.getActivePad() && this.noteChosenStop(ss.target)
          };
        return document.addEventListener("click", ns, !0), () => {
          ss(), ws(), us(), document.removeEventListener("click", ns, !0), this.deactivate()
        }
      }
      noteChosenStop(ss) {
        var ws, Gs;
        const us = Uu();
        if (!us || !us.root.contains(ss)) return;
        const ns = null !== (ws = null === (Gs = ss.closest(".Dropdown-root")) || void 0 === Gs ? void 0 : Gs.querySelector(".Dropdown-control")) && void 0 !== ws ? ws : ss,
          cs = sn(ns, us.root, this.getEnabledCandidates(us.root));
        if (!cs) return;
        const Es = (0, cu.k)(us.layer);
        Es === this.layerKey && us.root === this.layerRoot || this.beginLayer(us, Es), this.wasActive ? this.setFocus(cs, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = cs, this.lastFocusedCentre = (0, as.y)(cs), this.rememberFocus(cs), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
      deactivate() {
        var ss;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const ss of this.dpadRepeats.values()) ss.reset();
          this.stickRepeat.reset(), null !== (ss = this.focused) && void 0 !== ss && ss.isConnected && du(this.focused, null, (0, as.y)(this.focused)), this.notify()
        }
      }
      setFocus(ss) {
        var ws;
        let {
          scroll: Gs = !0,
          byUser: us = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (us && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ss === this.focused) return;
        const ns = null !== (ws = this.focused) && void 0 !== ws && ws.isConnected ? this.focused : null;
        if (this.focused = ss, ss) {
          Gs && (ss.classList.add(eu), ss.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), us && ((ss, ws) => {
            const Gs = ws.closest("[data-pad-friends-column]");
            Gs && ss && !Gs.contains(ss) && (YG = new WeakRef(ss))
          })(ns, ss);
          const ws = (0, as.y)(ss);
          this.lastFocusedCentre = ws, this.movedInLayer && this.rememberFocus(ss), du(ns, ss, ws), "false" === ss.getAttribute("aria-pressed") && ss.closest("[data-pad-select-on-focus]") && (0, as.b)(ss)
        } else ns && du(ns, null, (0, as.y)(ns));
        this.notify()
      }
      rememberFocus(ss) {
        const ws = this.layerRoot;
        this.layerKey && ws && this.memory.remember(this.layerKey, ss, ws, (() => this.getEnabledCandidates(ws)))
      }
      noteCursorActivation(ss) {
        const ws = Uu();
        if (!ws || !ws.root.contains(ss)) return;
        const Gs = this.getEnabledCandidates(ws.root),
          us = new Set(Gs);
        let ns = ss;
        for (; ns && !us.has(ns);) ns = ns === ws.root ? null : ns.parentElement;
        if (!(ns instanceof HTMLElement)) return;
        const cs = (0, cu.k)(ws.layer);
        this.memory.enter(cs), this.memory.remember(cs, ns, ws.root, (() => Gs))
      }
      notePageEnteredByCursor(ss) {
        return this.memory.enter(ss)
      }
      recallStop(ss, ws) {
        return this.findRemembered(ss, ws)
      }
      focusWhenFound(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ss,
          untilMs: performance.now() + ws,
          holdWhile: Gs
        }
      }
      getEnabledCandidates(ss) {
        return (0, sw.e)(ss).filter((ss => !(0, sw.q)(ss)))
      }
      onFrame(ss) {
        var ws;
        const Gs = Uu();
        if (!Gs) return;
        const us = null !== (ws = this.findOpenDropdown(Gs)) && void 0 !== ws ? ws : Gs,
          ns = performance.now(),
          cs = (0, cu.k)(us.layer);
        if (cs !== this.layerKey || us.root !== this.layerRoot) {
          const ws = this.focused;
          if (null !== this.layerKey && us.root === this.layerRoot && ws && (0, sw.p)(ws, us.root)) this.continueLayer(cs, ws), this.wasActive || this.resume(us.root, ns);
          else {
            const ws = !this.wasActive && !ss.wokeDevice,
              Es = "death" === this.layerKind || ws,
              Ks = this.enterLayer(us, cs);
            "popup" !== us.layer.kind || us !== Gs || Ks ? "menu" === us.layer.kind && Es && "inGame" === bs.e.get("gameState") && !(0, jG.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = ns + Bu.c) : (this.pressGuardExtends = ws, this.pressGuardUntilMs = ns + (ws ? Bu.c : Es ? 500 : 250))
          }
        } else this.wasActive || this.resume(us.root, ns);
        if (this.layerKind = us.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ss.wokeDevice && this.focusPointedStop(us.root), this.validateFocus(us, ns), ns < this.pressGuardUntilMs && this.pressGuardExtends && (ss.wasPressed((0, Zs.h)("menuConfirm")) || ss.wasPressed((0, Zs.h)("menuBack"))) && (this.pressGuardUntilMs = ns + Bu.c), ns >= this.pressGuardUntilMs && this.handleButtons(ss, us)) return;
        const Es = "hybrid" === gu();
        if (Es && (ss => {
            const ws = xu();
            return ws !== mu && (mu = ws, Cu.lock()), Cu.update(ss, (0, Ps.k)().moveDeadzone)
          })(ss.leftStick)) return Ks = this.getHandoff(), lu = qu(Ks), Qu = xu(), void Us.d.handOffHeldInput();
        var Ks;
        this.handleDirections(ss, us, ns, !Es), this.handleScroll(ss, us)
      }
      findOpenDropdown(ss) {
        const ws = ss.root.querySelector(au);
        if (!ws || !(0, sw.n)(ws)) return null;
        let Gs = this.dropdownLayers.get(ws);
        return Gs || (this.dropdownLayerCounter++, Gs = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ss.layer.kind,
          getRoot: () => ws,
          close: () => {
            (0, as.i)(ws)
          },
          memoryKey: null
        }, this.dropdownLayers.set(ws, Gs)), {
          layer: Gs,
          root: ws,
          order: ss.order
        }
      }
      focusPointedStop(ss) {
        const ws = (0, xs.e)(),
          Gs = ws ? document.elementFromPoint(ws.x, ws.y) : null;
        if (!Gs || !ss.contains(Gs)) return;
        const us = sn(Gs, ss, this.getEnabledCandidates(ss));
        us && this.setFocus(us, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ss, ws) {
        const Gs = this.beginLayer(ss, ws),
          us = Du();
        return us && wn(us, ss.root) ? (this.takeOver(ss.root, us, this.enteredLayerAtMs), Gs) : (this.restoreLayerFocus(ss.root, Gs), Gs)
      }
      beginLayer(ss, ws) {
        return this.layerKey = ws, this.layerRoot = ss.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(ws)
      }
      restoreLayerFocus(ss, ws) {
        const Gs = ws && this.layerKey ? this.findRemembered(ss, this.layerKey) : null;
        this.restoredFromMemory = null !== Gs, this.setFocus(null !== Gs && void 0 !== Gs ? Gs : this.pickInitial(ss, {
          waitForContent: !0
        }))
      }
      continueLayer(ss, ws) {
        this.layerKey = ss;
        const Gs = this.memory.enter(ss);
        this.restoreOnFocusLoss = Gs, this.movedInLayer && !Gs && this.rememberFocus(ws)
      }
      resume(ss, ws) {
        var Gs;
        const us = Du();
        us && wn(us, ss) ? this.takeOver(ss, us, ws) : null !== (Gs = this.focused) && void 0 !== Gs && Gs.isConnected && du(null, this.focused, (0, as.y)(this.focused))
      }
      pickPreferred(ss) {
        var ws;
        return null !== (ws = this.layerKey ? this.findRemembered(ss, this.layerKey) : null) && void 0 !== ws ? ws : this.pickInitial(ss, {
          waitForContent: !0
        })
      }
      findRemembered(ss, ws) {
        return this.memory.has(ws) ? this.memory.recall(ws, this.getEnabledCandidates(ss)) : null
      }
      getHandoff() {
        var ss, ws, Gs;
        const us = null !== (ss = this.focused) && void 0 !== ss && ss.isConnected ? this.focused : null,
          ns = null !== (ws = this.layerRoot) && void 0 !== ws && ws.isConnected ? this.layerRoot : null;
        return {
          point: us ? (0, as.y)(us) : null !== (Gs = this.lastFocusedCentre) && void 0 !== Gs ? Gs : this.getLayerStartPoint(ns),
          element: us,
          direction: null
        }
      }
      getLayerStartPoint(ss) {
        if (!ss) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const ws = this.pickInitial(ss, {
          includeDisabled: !0
        });
        return (0, as.y)(null !== ws && void 0 !== ws ? ws : ss)
      }
      takeOver(ss, ws, Gs) {
        const {
          element: us,
          direction: ns,
          point: cs
        } = ws, Es = us instanceof HTMLElement && (0, sw.p)(us, ss) ? us : null;
        if (!ns) {
          const ws = this.focused;
          return Es ? this.setFocus(Es, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ss, cs), void(this.focused && this.focused === ws && this.focused.isConnected && du(null, this.focused, (0, as.y)(this.focused)))
        }
        if (this.dpadRepeats.get(ns).update(!0, Gs), Es) return this.setFocus(Es, {
          scroll: !1,
          byUser: !0
        }), void this.move(ss, ns, Gs, !0);
        const Ks = this.getEnabledCandidates(ss),
          bs = Ks.map(iu),
          os = mG(new DOMRect(cs.x, cs.y, 0, 0), bs, ns),
          Zs = os >= 0 ? os : FG(cs, bs);
        this.setFocus(Zs >= 0 ? Ks[Zs] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      focusNearest(ss, ws) {
        const Gs = this.getEnabledCandidates(ss),
          us = FG(ws, Gs.map(iu));
        this.setFocus(us >= 0 ? Gs[us] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      pickDefault(ss) {
        let {
          includeDisabled: ws = !1,
          exclude: Gs = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const us = [...ss.querySelectorAll(Yu)].filter((us => (null === Gs || void 0 === Gs || !Gs.has(us)) && (ws ? (0, sw.s)(us, ss) : (0, sw.p)(us, ss)))),
          ns = Ru(us.map(Su));
        return ns >= 0 ? us[ns] : null
      }
      pickNewAreaStart(ss, ws) {
        const Gs = [...ss.querySelectorAll(Xu)].filter(sw.n);
        for (const us of [...(0, sw.g)(ss), ...Gs]) {
          if (ws.has(us)) continue;
          const ss = this.getEnabledCandidates(us),
            Gs = Ru(ss.map(Su));
          if (Gs >= 0) return ss[Gs]
        }
        return null
      }
      pickInitial(ss) {
        let {
          includeDisabled: ws = !1,
          waitForContent: Gs = !1,
          enteredAtMs: us = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ns = this.pickDefault(ss, {
          includeDisabled: ws
        });
        if (ns) return ns;
        const cs = ss => ws ? (0, sw.e)(ss) : this.getEnabledCandidates(ss);
        let Es = [];
        for (const Ps of (0, sw.g)(ss))
          if (Es = cs(Ps), Es.length > 0) break;
        if (0 === Es.length) {
          if (Gs && performance.now() - us < 1e4 && (0, sw.m)(ss)) return null;
          Es = cs(ss)
        }
        const Ks = Es.map(iu),
          bs = hs(null),
          os = Es.filter(((ss, ws) => Ss(Ks[ws], bs))),
          Zs = os.length > 0 ? os : Es,
          Us = Ru(Zs.map(Su));
        return Us >= 0 ? Zs[Us] : null
      }
      validateFocus(ss, ws) {
        if (this.pendingFocus) {
          var Gs, us;
          const ns = this.pendingFocus.find();
          if (ns && (0, sw.p)(ns, ss.root)) return this.pendingFocus = null, void this.setFocus(ns, {
            byUser: !0
          });
          ws > this.pendingFocus.untilMs && (null === (Gs = (us = this.pendingFocus).holdWhile) || void 0 === Gs || !Gs.call(us)) && (this.pendingFocus = null)
        }
        const ns = this.focused,
          cs = !!ns && (0, sw.p)(ns, ss.root);
        if (!(!cs && ns && ns === this.lastActivated && ws - this.lastActivatedAtMs < 5e3 && ss.root.contains(ns) && (0, sw.n)(ns) && (0, sw.q)(ns))) {
          if (!cs && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = ws, void this.restoreLayerFocus(ss.root, !0);
          if ((!cs || !this.movedInLayer && !this.scrolledInLayer) && !(ws - this.lastRefocusCheckMs < (cs ? 200 : 50)))
            if (this.lastRefocusCheckMs = ws, cs) {
              const Gs = ws - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ss.root) : null,
                us = null !== Gs && void 0 !== Gs ? Gs : this.restoredFromMemory ? null : this.pickDefault(ss.root);
              us && us !== ns && this.setFocus(us)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const ws = this.pendingFocus;
                return this.focusNearest(ss.root, this.lastFocusedCentre), void(this.pendingFocus = ws)
              }
              this.setFocus(this.pickPreferred(ss.root))
            }
        }
      }
      handleButtons(ss, ws) {
        if (ss.wasPressed((0, Zs.h)("menuToggleCursor"))) return ru(this.getHandoff()), !0;
        if (ss.wasPressed((0, Zs.h)("menuBack"))) {
          const ss = (0, as.i)(ws.root);
          return ss ? this.setFocus(ss, {
            byUser: !0
          }) : aG(this, ws.root) || ((0, as.d)(ws.root) ? this.returnToOpener(ws.root) : this.backToStrip(ws.root) || Pu()), !0
        }
        const Gs = (0, Zs.h)("menuConfirm");
        var us, ns;
        ss.wasPressed(Gs) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (us = null === (ns = this.focused) || void 0 === ns ? void 0 : ns.getAttribute("data-pad-repeat")) && void 0 !== us ? us : null, this.confirmRepeated = ss.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ss.wasReleased(Gs)) {
          const ss = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ss && !this.confirmRepeated && ss === this.focused && ss.isConnected && !(0, sw.q)(ss)) {
            const Gs = ss.matches("[data-pad-tab]") ? ss.closest(Nu) : null;
            Gs ? this.enterTab(ss, Gs, ws.root, performance.now()) : this.activate(ss)
          }
          return !0
        }
        return this.repeatConfirm(ss, Gs), Gu(this, ss, ws)
      }
      repeatConfirm(ss, ws) {
        const Gs = this.confirmPressedOn;
        Gs && null !== this.confirmRepeatKey && ss.isHeld(ws) && (Gs === this.focused && Gs.isConnected && !(0, sw.q)(Gs) && Gs.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Gs.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Gs)) : this.confirmRepeatKey = null)
      }
      backToStrip(ss) {
        const ws = this.focused;
        if (!(0, Ps.k)().menuBackToCategories) return !1;
        const Gs = null !== ws && void 0 !== ws && ws.isConnected ? this.tabStripNav.backToStrip(ws, this.getEnabledCandidates(ss), ss) : null;
        return Gs && this.setFocus(Gs, {
          byUser: !0
        }), null !== Gs
      }
      returnToOpener(ss) {
        const ws = this.lastActivatedKey;
        ws && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Gs;
          return null !== (Gs = this.getEnabledCandidates(ss).find((ss => (0, as.C)(ss) === ws))) && void 0 !== Gs ? Gs : null
        })))
      }
      activate(ss) {
        var ws;
        if ((0, Hu.c)(ss) || (0, as.E)(ss)) return;
        this.lastActivatedKey = null !== (ws = (0, as.C)(ss)) && void 0 !== ws ? ws : this.lastActivatedKey, this.lastActivated = ss, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ss);
        const Gs = this.layerRoot;
        if (Gs) {
          const ws = new Set(Gs.querySelectorAll(Yu)),
            us = new Set(Gs.querySelectorAll(`[data-pad-initial-area], ${Xu}`)),
            ns = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var ns;
            return (0, sw.p)(ss, Gs) ? null : null !== (ns = this.pickDefault(Gs, {
              exclude: ws
            })) && void 0 !== ns ? ns : this.pickNewAreaStart(Gs, us)
          }), 5e3, (() => ss.isConnected && (0, sw.q)(ss) && performance.now() - ns < 6e4))
        }(0, as.b)(ss), (0, as.e)(ss)
      }
      handleDirections(ss, ws, Gs, us) {
        const ns = HG(ws.layer.kind) ? (0, Zs.h)("chat") : null;
        for (const Ks of qs.E) {
          this.dpadRepeats.get(Ks).update(ss.isHeld(Ks), Gs) && (Ks !== ns || ss.wasPressed(Ks)) && this.move(ws.root, Ks, Gs, !0)
        }
        const cs = us ? (0, qs.l)(ss.leftStick, (0, Ps.k)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Es = this.stickRepeat.update((0, qs.mb)(cs), Gs);
        if (Es && this.move(ws.root, Es, Gs, !0), this.retryMove && Gs >= this.retryMove.atMs) {
          const {
            direction: ss
          } = this.retryMove;
          this.retryMove = null, this.move(ws.root, ss, Gs, !1)
        }
      }
      move(ss, ws, Gs, us) {
        var ns;
        let cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (ns = this.tabOpenWait) || void 0 === ns ? void 0 : ns.wait) && ws === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Es = this.focused;
        if (!Es || !Es.isConnected) {
          const ws = this.pickInitial(ss);
          return void(ws && this.setFocus(ws, {
            byUser: !0
          }))
        }
        const Ks = "Left" === ws || "Right" === ws,
          bs = Ks ? (0, Hu.c)(Es) : null;
        if (bs) return void bs.adjust("Left" === ws ? -1 : 1);
        const os = ss => null !== ss.closest("[data-pad-friends-column]"),
          Zs = os(Es),
          Us = iu(Es),
          Ps = Ks || Es.closest(Nu) ? null : (ss => {
            const ws = new Map;
            return Gs => {
              const us = Gs.closest(Nu);
              if (!us) return !1;
              let ns = ws.get(us);
              if (void 0 === ns) {
                const Gs = iu(us);
                ns = CG(ss, Gs) && (Gs.right <= ss.left || Gs.left >= ss.right), ws.set(us, ns)
              }
              return ns
            }
          })(Us),
          xs = null !== Es.closest(fu),
          qs = this.getEnabledCandidates(ss).filter((ss => ss !== Es && (Ks || os(ss) === Zs) && !(null !== Ps && void 0 !== Ps && Ps(ss)) && (xs || !ss.closest(fu)))),
          ks = qs.map(iu),
          Qs = Os(Es, "y", ss),
          Ms = hs(Qs);
        if (!cs && !Ss(Us, Ms)) {
          const ss = qs.filter(((ss, ws) => Ss(ks[ws], Ms)));
          if (ss.length > 0) {
            const ws = {
              x: Ms.left + Ms.width / 2,
              y: Ms.top + Ms.height / 2
            };
            return void this.setFocus(ss[FG(ws, ss.map(iu))], {
              byUser: !0
            })
          }
        }
        const ls = Ks ? ((ss, ws, Gs) => {
            const us = iu(ss),
              ns = ss.closest(Nu),
              cs = ns ? iu(ns) : null;
            return ws.map(((ws, Es) => {
              const Ks = Gs[Es];
              if (Ks.bottom > us.top && Ks.top < us.bottom) return !0;
              const bs = ws.closest(Nu);
              if (ns && cs) return bs !== ns && (null !== bs || Ks.bottom <= cs.top || Ks.top >= cs.bottom);
              if (bs) return !CG(us, iu(bs));
              let os = ss;
              for (let Gs = ss.parentElement; Gs && !Gs.contains(ws); Gs = Gs.parentElement) os = Gs;
              const Zs = iu(os);
              return Ks.right > Zs.left && Ks.left < Zs.right
            }))
          })(Es, qs, ks) : void 0,
          Cs = Ks && !Es.closest(Nu) ? (ss => ss.map((ss => !ss.closest(hu))))(qs) : void 0,
          ms = ((ss, ws) => {
            const Gs = [];
            for (let ns = ss; ns; ns = ns.parentElement) Gs.push(ns);
            const us = new Map;
            return Gs.forEach(((ss, ws) => {
              us.set(ss, Gs.length - 1 - ws)
            })), ws.map((ss => {
              for (let ws = ss; ws; ws = ws.parentElement) {
                const ss = us.get(ws);
                if (void 0 !== ss) return ss
              }
              return -1
            }))
          })(Es, qs),
          gs = Ks ? "x" : "y",
          rs = Os(Es, gs, ss);
        let Ds = mG(Us, ks, ws, ms, ls, Cs);
        if (Ds >= 0 && rs && !rs.contains(qs[Ds])) {
          const ss = qs.flatMap(((ss, ws) => rs.contains(ss) ? [ws] : [])),
            Gs = ws => ws && ss.map((ss => ws[ss])),
            us = mG(Us, ss.map((ss => ks[ss])), ws, ss.map((ss => ms[ss])), Gs(ls), Gs(Cs));
          Ds = us >= 0 ? ss[us] : Ds
        }
        if (Ds >= 0) return void this.moveTo(Es, qs[Ds], qs, ss, ws, cs);
        if (!us) return;
        const ys = "Right" === ws || "Down" === ws ? 1 : -1;
        if (rs && Hs(rs, gs, ys)) {
          const ss = "y" === gs ? rs.clientHeight : rs.clientWidth;
          Ts(rs, gs, ys * ss * .5), this.retryMove = {
            direction: ws,
            atMs: Gs + 80
          }
        }
      }
      moveTo(ss, ws, Gs, us, ns, cs) {
        const Es = this.tabStripNav.findTabContent(ss, ws, Gs);
        Es && "true" !== ss.dataset.padSelected ? this.openTab(ss, Es, us, ns) : cs && !Es || this.setFocus(this.tabStripNav.redirect(ss, ws, Gs, us), {
          byUser: !0
        })
      }
      openTab(ss, ws, Gs, us) {
        const ns = ws.parentElement;
        (0, as.b)(ss), this.focusWhenFound((() => "true" !== ss.dataset.padSelected ? null : ws.isConnected ? this.tabStripNav.pickContentStart(ws, this.getEnabledCandidates(Gs), Gs) : ns ? this.tabStripNav.pickReplacedContentStart(ss, ns, this.getEnabledCandidates(Gs), Gs) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: us
        }
      }
      enterTab(ss, ws, Gs, us) {
        this.move(Gs, (ss => {
          const ws = [...ss.querySelectorAll(Vu)].filter((ws => ws.closest(Wu) === ss));
          if (ws.length >= 2) {
            const ss = ws[0].getBoundingClientRect(),
              Gs = ws[1].getBoundingClientRect();
            return Math.abs(Gs.top - ss.top) > Math.abs(Gs.left - ss.left) ? "Right" : "Down"
          }
          const Gs = ss.getBoundingClientRect();
          return Gs.height > Gs.width ? "Right" : "Down"
        })(ws), us, !1, !0), this.focused !== ss || this.pendingFocus || this.activate(ss)
      }
      handleScroll(ss, ws) {
        const Gs = (0, qs.l)(ss.rightStick, .2);
        if (0 === Gs.x && 0 === Gs.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const us = ss.dtMs / 1e3;
        for (const cs of ["x", "y"]) {
          var ns;
          const ss = Gs[cs];
          if (0 === ss) continue;
          const Es = null !== (ns = Os(this.focused, cs, ws.root)) && void 0 !== ns ? ns : es(ws.root, cs);
          if (!Es) continue;
          const Ks = Math.sign(ss) * ss * ss * 1500 * us + this.scrollRemainder[cs],
            bs = Math.trunc(Ks);
          this.scrollRemainder[cs] = Ks - bs, 0 !== bs && (Ts(Es, cs, bs), this.scrolledInLayer = !0)
        }
      }
    };
    var un = Gs(10739);
    var nn = Gs(11249),
      cn = Gs(11254);
    const En = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Jn = {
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
          ...En,
          minIntervalMs: 1e3
        },
        preview: {
          ...En,
          minIntervalMs: 0
        }
      };
    const Kn = new class {
        constructor(ss) {
          this.deps = ss, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ss => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ss))
          }
        }
        play(ss, ws) {
          const Gs = Jn[ss];
          if (!this.deps.isVibrationOn() || Gs.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const us = this.lastPlayedMs[ss];
          if (void 0 !== us && ws - us < Gs.minIntervalMs) return !1;
          const ns = this.deps.getActuator();
          if (!ns) return !1;
          this.lastPlayedMs[ss] = ws;
          const {
            duration: cs,
            strongMagnitude: Es,
            weakMagnitude: Ks
          } = Gs;
          try {
            ns.playEffect("dual-rumble", {
              duration: cs,
              strongMagnitude: Es,
              weakMagnitude: Ks
            }).catch(this.logFailure)
          } catch (bs) {
            this.logFailure(bs)
          }
          return !0
        }
      }({
        getActuator: () => (ss => {
          const ws = null === ss || void 0 === ss ? void 0 : ss.vibrationActuator;
          return "function" === typeof(null === ws || void 0 === ws ? void 0 : ws.playEffect) ? ws : null
        })(Es.e.getActiveGamepad()),
        isVibrationOn: () => (0, Ps.k)().vibration,
        isPadInUse: xs.j
      }),
      jn = ss => {
        Kn.play(ss, performance.now())
      };
    var bn = Gs(10748),
      Zn = Gs(5306),
      Un = Gs(750),
      Pn = Gs(41),
      xn = Gs(1005);
    class qn {
      constructor(ss) {
        this.deps = ss
      }
      check() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const ws = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!ws) return "skipped";
        const Gs = ss ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Gs || this.deps.readReportedVisitId() === Gs ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Gs), this.deps.Qo(ws, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const kn = "controllerUsageReportedVisit";
    var Qn = Gs(1618),
      Mn = Gs(2090),
      Cn = Gs(987),
      mn = Gs(1730),
      gn = Gs(1436);
    const rn = ss => ({
        translationKey: `controller:${ss}`
      }),
      Dn = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: rn("padButtonView"),
        Menu: rn("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: rn("padButtonDpadUp"),
        Down: rn("padButtonDpadDown"),
        Left: rn("padButtonDpadLeft"),
        Right: rn("padButtonDpadRight"),
        Home: rn("padButtonHome"),
        LeftStick: rn("padButtonLeftStick"),
        RightStick: rn("padButtonRightStick")
      },
      yn = {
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
          View: rn("padButtonCreate"),
          Menu: rn("padButtonOptions")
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
      Fn = (ss, ws) => {
        var Gs;
        const us = null !== (Gs = yn[ss][ws]) && void 0 !== Gs ? Gs : Dn[ws];
        return "string" === typeof us ? us : (0, ns.z)(gn.f.get().getCurrentLanguageCode(), us.translationKey)
      },
      zn = ss => {
        let {
          glyph: ws,
          family: Gs,
          className: us
        } = ss;
        const ns = (0, xs.C)(),
          cs = null !== Gs && void 0 !== Gs ? Gs : ns,
          Es = (0, bn.h)(cs, ws);
        return (0, Vs.jsx)("span", {
          className: Ws()("ControllerGlyph", us),
          role: "img",
          "aria-label": Fn(cs, ws),
          style: {
            "--pad-glyph-mask": `url(${Es})`,
            "--pad-glyph-aspect": (0, bn.e)(cs, ws)
          }
        })
      };
    var On = Gs(2277);
    const In = ss => {
      let {
        action: ws
      } = ss;
      const {
        t: Gs
      } = (0, ns.B)();
      switch (ws.kind) {
        case "reload":
          return (0, Vs.jsx)("span", {
            children: Gs("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Vs.jsx)(On.b, {
            text: ws.description ? [{
              icon: ws.icon
            }, ` ${ws.description}`] : [{
              icon: ws.icon
            }]
          });
        case "touchButton":
          return (0, Vs.jsx)(On.b, {
            text: ws.label
          })
      }
    };
    var en = Gs(11259);
    const Bn = ss => {
      let {
        hold: ws
      } = ss;
      return (0, Vs.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${ws.holdMs}ms`
        },
        children: (0, Vs.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, ws.id)
    };
    var Hn = Gs(11287),
      Tn = Gs(11296),
      hn = Gs(11305),
      Sn = Gs(11282);
    const tn = () => {
        const {
          gameState: ss
        } = (0, bs.t)(["gameState"]), ws = (0, xs.B)(), [us, ns] = (0, ts.useState)(!1), [cs, Es] = (0, ts.useState)(!1);
        return (0, ts.useEffect)((() => {
          "inGame" === ss && ns(!0)
        }), [ss]), (0, ts.useEffect)((() => {
          if (!us) return;
          let ss = null,
            ws = !1;
          return (Cn.B ? Promise.all([Gs.e(94), Gs.e(120), Gs.e(346), Gs.e(347), Gs.e(298), Gs.e(282), Gs.e(119), Gs.e(145)]).then((() => Gs(45046))).then((ss => ss.startWasmPadGameplay)) : Promise.all([Gs.e(94), Gs.e(127), Gs.e(305), Gs.e(304), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(96), Gs.e(97), Gs.e(225), Gs.e(301), Gs.e(319), Gs.e(101), Gs.e(120), Gs.e(289), Gs.e(292), Gs.e(125), Gs.e(229), Gs.e(148), Gs.e(146), Gs.e(100), Gs.e(116), Gs.e(194), Gs.e(195), Gs.e(298), Gs.e(228)]).then((() => Gs(45150))).then((ss => ss.startPadGameplay))).then((Gs => {
            ws || (ss = Gs())
          })).catch((ss => {
            console.error("Pad gameplay failed to load", ss), ws || Es(!0)
          })), () => {
            var Gs;
            ws = !0, null === (Gs = ss) || void 0 === Gs || Gs()
          }
        }), [us]), (0, ts.useEffect)((() => {
          cs && ws && (Es(!1), Qn.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ss => {
            !0 === ss && (0, Mn.reloadBloxd)()
          })))
        }), [cs, ws]), (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)(Rn, {}), (0, Vs.jsx)(Wn, {}), (0, Vs.jsx)(Vn, {})]
        })
      },
      Rn = () => {
        const {
          t: ss
        } = (0, ns.B)(), ws = (0, xs.B)(), {
          gameState: Gs,
          isUiHidden: us
        } = (0, bs.t)(["gameState", "isUiHidden"]), {
          hideButtonHints: cs
        } = (0, Ps.u)(), Es = (0, en.i)(), Ks = (0, en.l)(), [os, Us] = (0, ts.useState)(hn.c);
        return (0, mn.i)(Sn.k, Us), !ws || cs || us || "inGame" !== Gs || !Es && !os ? null : (0, Vs.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Es && (0, Vs.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Vs.jsx)(zn, {
              glyph: (0, Zs.h)("actionButton")
            }), (0, Vs.jsx)(In, {
              action: Es
            }), Ks && (0, Vs.jsx)("span", {
              className: "PadActionHintMore",
              children: ss("controller:gameplayActionWheelHint")
            })]
          }), os && (0, Vs.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Vs.jsx)(zn, {
              glyph: (0, Zs.h)("pickBlock")
            }), (0, Vs.jsx)("span", {
              children: ss("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Wn = () => {
        const {
          t: ss
        } = (0, ns.B)(), ws = (0, xs.B)(), {
          gameState: Gs,
          isUiHidden: us
        } = (0, bs.t)(["gameState", "isUiHidden"]), [cs, Es] = (0, ts.useState)(Hn.b);
        return (0, mn.i)(Sn.h, Es), ws && !us && "inGame" === Gs && cs ? (0, Vs.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Vs.jsx)("span", {
            children: ss("controller:gameplayDropStack")
          }), (0, Vs.jsx)(Bn, {
            hold: cs
          })]
        }) : null
      },
      Vn = () => {
        const {
          t: ss
        } = (0, ns.B)(), ws = (0, xs.B)(), {
          gameState: Gs,
          isUiHidden: us
        } = (0, bs.t)(["gameState", "isUiHidden"]), {
          hideButtonHints: cs
        } = (0, Ps.u)(), [Es, Ks] = (0, ts.useState)(Tn.c);
        return (0, mn.i)(Sn.g, Ks), ws && !us && "inGame" === Gs && Es ? (0, Vs.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!cs && (0, Vs.jsx)(zn, {
            glyph: (0, Zs.h)("attack")
          }), (0, Vs.jsx)("span", {
            children: ss("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Ln = Gs(11309),
      pn = Gs(2335),
      vn = Gs(3882),
      Yn = Gs(10721);
    const an = ss => ss && !(0, Ln.c)(pn.e.get("shopInfo")),
      fn = () => {
        const ss = "inGame" === (0, bs.t)(["gameState"]).gameState;
        return (0, vn.g)("shopInfo", (() => {
          (0, Yn.g)(an(ss))
        })), (0, ts.useEffect)((() => {
          (0, Yn.g)(an(ss))
        }), [ss]), null
      },
      Nn = () => {
        const {
          t: ss
        } = (0, ns.B)(), {
          hideButtonHints: ws
        } = (0, Ps.u)();
        (0, xs.C)();
        const Gs = (0, Vw.l)();
        return (0, ts.useEffect)((() => (() => {
          const ss = Us.d.register({
              name: "inventory",
              isActive: JG.isActive,
              onFrame: JG.onFrame,
              onDeactivate: JG.onDeactivate,
              wakePressActs: JG.wakePressActs
            }),
            ws = ss => {
              JG.noteRealPointer(ss), JG.shouldBlockRealPointer(ss) && ss.stopPropagation()
            };
          for (const Es of KG) window.addEventListener(Es, ws, !0);
          const Gs = (0, is.h)((() => {
              "inventory" !== Us.d.getActiveConsumerName() && JG.forgetSurface()
            })),
            us = ss => {
              const ws = ss.target;
              (0, xs.j)() && (0, Xs.j)(ws) && ws.closest(rw) && (0, is.g)() && (0, is.o)(ws)
            };
          document.addEventListener("focusout", us, !0);
          const {
            invalidate: ns,
            onScroll: cs
          } = JG.targets;
          return document.addEventListener("scroll", cs, !0), window.addEventListener("resize", ns), () => {
            ss(), Gs();
            for (const ss of KG) window.removeEventListener(ss, ws, !0);
            document.removeEventListener("scroll", cs, !0), document.removeEventListener("focusout", us, !0), window.removeEventListener("resize", ns), JG.targets.disconnect()
          }
        })()), []), (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)(Ys, {
            placer: JG.ring,
            className: "InventorySlotCursorRing"
          }), Gs.showing && !ws && (0, Vs.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: ds(Gs).map((ws => {
              let {
                actions: us,
                labelKey: ns
              } = ws;
              return (0, Vs.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [us.map((ss => (0, Vs.jsx)(zn, {
                  glyph: (0, Zs.h)(ss)
                }, ss))), (0, Vs.jsx)("span", {
                  children: ss(`controller:${ns}`)
                }), "inventoryDrop" === ns && Gs.dropStackHold && (0, Vs.jsx)(Bn, {
                  hold: Gs.dropStackHold
                })]
              }, ns)
            }))
          })]
        })
      },
      Xn = [{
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
      An = ss => Array.from(ss).map((ss => ({
        type: "char",
        char: ss,
        width: 1
      }))),
      dn = function(ss) {
        return {
          type: "command",
          command: ss,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      sc = [dn("page", 2), dn("otherPage"), dn("caretLeft"), dn("space", 3), dn("caretRight"), dn("close", 1.5), dn("submit", 1.5)],
      wc = [dn("page", 2), dn("otherPage"), dn("caretLeft"), dn("space", 2), dn("caretRight"), dn("newline"), dn("close", 1.5), dn("submit", 1.5)],
      Gc = [
        [...An("1234567890"), dn("backspace")], An("qwertyuiop/"), An("asdfghjkl'?"), [dn("shift", 2), ...An("zxcvbnm,.")]
      ],
      uc = [
        [...An("1234567890"), dn("backspace")], An("!@#$%^&*()/"), An('-_=+[]{};:"'), An("~`|\\<>'\u20ac\xa3,.")
      ],
      nc = {
        letters: Gc,
        accents: [
          [...An("1234567890"), dn("backspace")], An("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), An("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [dn("shift", 2), ...An("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: uc
      },
      cc = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Ec = (ss, ws) => "letters" === ss ? ws ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ss ? "symbols" : "accents"
      },
      Jc = function(ss, ws) {
        const Gs = ((ss, ws) => [...nc[ss], ws ? wc : sc])(ss, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === ws) return Gs;
        const us = Math.min(2, Kc(Gs[0]) / ws);
        return [Array.from({
          length: ws
        }, ((ss, ws) => ({
          type: "phrase",
          phraseIndex: ws,
          width: us
        }))), ...Gs]
      },
      Kc = ss => ss.reduce(((ss, ws) => ss + ws.width), 0),
      jc = ss => Math.max(...ss.map(Kc)),
      bc = (ss, ws) => {
        const Gs = ss[ws.row];
        let us = (jc(ss) - Kc(Gs)) / 2;
        for (let ns = 0; ns < ws.col; ns++) us += Gs[ns].width;
        return us + Gs[ws.col].width / 2
      },
      oc = (ss, ws, Gs) => {
        let us = 0,
          ns = 1 / 0;
        for (let cs = 0; cs < ss[ws].length; cs++) {
          const Es = Math.abs(bc(ss, {
            row: ws,
            col: cs
          }) - Gs);
          Es < ns - 1e-9 && (us = cs, ns = Es)
        }
        return us
      },
      Zc = (ss, ws) => {
        const Gs = Math.max(0, Math.min(ss.length - 1, ws.row));
        return {
          row: Gs,
          col: Math.max(0, Math.min(ss[Gs].length - 1, ws.col))
        }
      },
      Uc = (ss, ws, Gs) => "once" === ss && ws - Gs <= 400 ? "caps" : "off" === ss ? "once" : "off",
      Pc = (ss, ws) => "once" === ss && (ss => ss.toLowerCase() !== ss.toUpperCase())(ws) ? "off" : ss,
      xc = (ss, ws, Gs) => {
        if ("symbols" === ws || "off" === Gs) return ss;
        const us = ss.toUpperCase();
        return 1 === us.length ? us : ss
      };
    var qc = Gs(11181),
      kc = Gs(11314);
    const Qc = {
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
      Mc = ["eE", "nameTag"],
      lc = ss => {
        const ws = ss.target instanceof HTMLTextAreaElement && !Mc.includes(ss.kind);
        return Jc(ss.page, "chat" === ss.kind ? kc.d.length : 0, ws)
      },
      Cc = ss => {
        const ws = ss.getBoundingClientRect(),
          Gs = window.innerHeight,
          us = ws.top + ws.height / 2 < Gs / 2 ? "bottom" : "top",
          ns = "bottom" === us ? Gs - ws.bottom - 6 : ws.top - 6;
        return {
          placement: us,
          maxHeightPx: Math.min(.46 * Gs, Math.max(.3 * Gs, ns))
        }
      },
      mc = ss => {
        (0, IG.k)(ss) ? (0, IG.e)().close(): (Gn.noteChosenStop(ss), ss.blur())
      };
    class gc {
      constructor(ss) {
        this.host = ss, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ss, ws) {
        this.phraseTexts = ss, this.phrasesFill = ws
      }
      pressKey(ss) {
        const ws = this.host.getState(),
          Gs = lc(ws),
          us = Gs[ss.row][ss.col];
        this.host.setState({
          ...ws,
          focus: ss,
          preferredX: bc(Gs, ss)
        }), "char" === us.type ? this.typeChar(us.char) : "command" === us.type ? this.runCommand(us.command) : this.sendPhrase(us.phraseIndex)
      }
      runCommand(ss) {
        const ws = this.host.getState();
        switch (ss) {
          case "backspace":
            (0, Xs.e)(ws.target);
            break;
          case "space":
            (0, Xs.h)(ws.target, " ");
            break;
          case "newline":
            (0, Xs.h)(ws.target, "\n");
            break;
          case "caretLeft":
            (0, Xs.k)(ws.target, -1);
            break;
          case "caretRight":
            (0, Xs.k)(ws.target, 1);
            break;
          case "shift": {
            const ss = performance.now();
            this.host.setState({
              ...ws,
              shift: Uc(ws.shift, ss, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ss;
            break
          }
          case "page":
          case "otherPage": {
            const Gs = Ec(ws.page, ws.accentsFirst)[ss];
            this.host.setState({
              ...ws,
              page: Gs,
              focus: Zc(lc({
                ...ws,
                page: Gs
              }), ws.focus)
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
            (0, IG.k)(ws.target) && (0, IG.e)().selectNextChannel()
        }
      }
      submit() {
        var ss, ws;
        const {
          target: Gs
        } = this.host.getState();
        this.host.hide(), (0, IG.k)(Gs) ? (0, IG.e)().submit() : (Gn.noteChosenStop(Gs), null === (ss = (ws = (0, IG.i)(Gs)).submit) || void 0 === ss || ss.call(ws), document.activeElement === Gs && Gs.blur())
      }
      close() {
        const {
          target: ss
        } = this.host.getState();
        this.host.hide(), mc(ss)
      }
      typeChar(ss) {
        const {
          target: ws,
          page: Gs,
          shift: us
        } = this.host.getState();
        (0, Xs.h)(ws, xc(ss, Gs, us)), this.host.setState({
          ...this.host.getState(),
          shift: Pc(us, ss)
        })
      }
      sendPhrase(ss) {
        if (this.phrasesFill) {
          const {
            target: ws
          } = this.host.getState(), Gs = this.phraseTexts[ss];
          Gs && (ws.setSelectionRange(0, ws.value.length), (0, Xs.h)(ws, Gs))
        } else kc.h.claim(performance.now()) && (this.host.hide(), (0, IG.e)().sendLine(this.phraseTexts[ss]))
      }
    }
    var rc = Gs(11204);
    const Dc = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      yc = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Fc {
      constructor(ss, ws) {
        this.host = ss, this.editor = ws, this.lastDirection = null, this.navRepeat = new qs.d((0, ks.b)(Dc)), this.commandRepeats = new Map(Xn.filter((ss => {
          let {
            repeats: ws
          } = ss;
          return ws
        })).map((ss => {
          let {
            command: ws
          } = ss;
          return [ws, (0, ks.b)(yc)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ss of this.commandRepeats.values()) ss.reset()
      }
      onVisibleFrame(ss) {
        const ws = performance.now();
        for (const {
            command: ns,
            action: cs
          }
          of Xn) {
          const Gs = (0, Zs.h)(cs),
            us = this.commandRepeats.get(ns);
          if ((us ? us.update(ss.isHeld(Gs), ws) : ss.wasPressed(Gs)) && (this.editor.runCommand(ns), !this.host.getState().visible)) return
        }
        if (ss.wasPressed((0, Zs.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Gs = this.readNavDirection(ss);
        this.lastDirection = Gs;
        const us = this.navRepeat.update(Gs, ws);
        us && this.navigate(us)
      }
      onHiddenFrame(ss, ws) {
        var Gs;
        if (ss.wasPressed((0, Zs.h)("keyboardClose"))) return void mc(ws);
        const us = (0, Zs.h)("keyboardType");
        if (ss.wasPressed(us)) return Us.d.consumeButton(us), void this.host.open(ws);
        const ns = this.readNavDirection(ss),
          cs = null !== ns && ns !== this.lastDirection;
        if (this.lastDirection = ns, !cs || (0, IG.k)(ws)) return;
        const Es = (null === (Gs = Uu()) || void 0 === Gs ? void 0 : Gs.root.contains(ws)) || null !== ws.closest(".EntireInventoryWrapper");
        mc(ws), Es && Us.d.handOffHeldInput()
      }
      navigate(ss) {
        const ws = this.host.getState();
        if ("Up" === ss && 0 === ws.focus.row && "chat" === ws.kind) return (0, IG.e)().stepHistory(), void this.host.setState({
          ...ws
        });
        const Gs = ((ss, ws, Gs, us) => {
          if ("Left" === Gs || "Right" === Gs) {
            const us = ss[ws.row].length,
              ns = (ws.col + ("Right" === Gs ? 1 : -1) + us) % us,
              cs = {
                row: ws.row,
                col: ns
              };
            return {
              pos: cs,
              preferredX: bc(ss, cs)
            }
          }
          const ns = (ws.row + ("Down" === Gs ? 1 : -1) + ss.length) % ss.length;
          return {
            pos: {
              row: ns,
              col: oc(ss, ns, us)
            },
            preferredX: us
          }
        })(lc(ws), ws.focus, ss, ws.preferredX);
        this.host.setState({
          ...ws,
          focus: Gs.pos,
          preferredX: Gs.preferredX
        })
      }
      readNavDirection(ss) {
        for (const ws of qs.E)
          if (ss.isHeld(ws)) return ws;
        return (0, qs.mb)((0, qs.l)(ss.leftStick, (0, Ps.k)().moveDeadzone))
      }
    }
    const zc = ["Up", "Down", "Left", "Right"],
      Oc = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Ic = new class {
      constructor() {
        this.state = Qc, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new gc(this), this.padInput = new Fc(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ss) {
        const ws = ss.visible !== this.state.visible;
        this.state = ss;
        for (const Gs of this.listeners) Gs();
        ws && os.j.bo(rc.b, ss.visible)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      install() {
        const ss = Us.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Xs.j)(document.activeElement),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ss => zc.includes(ss) || !this.state.visible && ss === (0, Zs.h)("keyboardType")
          }),
          ws = ss => {
            const ws = ss.target;
            (0, Xs.j)(ws) && (ws === this.pendingChatInput || (0, xs.j)() ? this.open(ws) : this.state.visible && ws !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Gs = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          us = ss => {
            ss.isTrusted && this.state.visible && (ss => !ss.repeat && !Oc.has(ss.key) && !(0, qc.e)(ss.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ss.key))(ss) && this.hide()
          },
          ns = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Cc(this.state.target)
            })
          };
        document.addEventListener("focusin", ws, !0), document.addEventListener("focusout", Gs, !0), window.addEventListener("keydown", us, !0), window.addEventListener("resize", ns);
        const cs = os.j.subscribe(Sn.b, (() => {
            this.openChat()
          })),
          Es = os.j.subscribe(rc.c, (ss => {
            this.openForField(ss)
          }));
        return () => {
          ss(), document.removeEventListener("focusin", ws, !0), document.removeEventListener("focusout", Gs, !0), window.removeEventListener("keydown", us, !0), window.removeEventListener("resize", ns), os.j.unsubscribe(cs), os.j.unsubscribe(Es), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ss = (0, IG.e)();
        ss ? document.activeElement !== ss.input ? (this.clearPendingChat(), this.pendingChatInput = ss.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ss.open()) : this.open(ss.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ss) {
        (0, Xs.j)(ss) ? (document.activeElement !== ss && ss.focus(), document.activeElement === ss && this.open(ss)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ss)
      }
      open(ss) {
        var ws;
        if (this.clearPendingChat(), this.ownedField = ss, this.state.visible && this.state.target === ss) return;
        this.restoreInputMode(), (0, Xs.m)(ss), this.savedInputMode = ss.getAttribute("inputmode"), ss.setAttribute("inputmode", "none");
        const Gs = {
          ...Qc,
          visible: !0,
          target: ss,
          kind: (0, IG.k)(ss) ? "chat" : null !== (ws = (0, IG.i)(ss).kind) && void 0 !== ws ? ws : null,
          accentsFirst: (us = gn.f.get().getCurrentLanguageCode(), cc.has(us)),
          ...Cc(ss)
        };
        var us;
        const ns = lc(Gs),
          cs = ((ss, ws) => {
            for (let Gs = 0; Gs < ss.length; Gs++) {
              const us = ss[Gs].findIndex((ss => "char" === ss.type && ss.char === ws));
              if (-1 !== us) return {
                row: Gs,
                col: us
              }
            }
            return null
          })(ns, "q");
        this.padInput.reset(), this.setState({
          ...Gs,
          focus: cs,
          preferredX: bc(ns, cs)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Qc))
      }
      onFrame(ss) {
        if (this.releaseLostField()) return;
        const ws = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ss) : (0, Xs.j)(ws) && this.padInput.onHiddenFrame(ss, ws)
      }
      releaseLostField() {
        const ss = this.ownedField;
        return !(null === ss || ss.isConnected && document.activeElement === ss) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: ss
        } = this.state;
        ss && (null === this.savedInputMode ? ss.removeAttribute("inputmode") : ss.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var ec = Gs(11317),
      Bc = Gs(5026);
    const Hc = new Map(Xn.map((ss => {
        let {
          command: ws,
          action: Gs
        } = ss;
        return [ws, Gs]
      }))),
      Tc = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      hc = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        eE: "controller:keyboardTargetBookTitle"
      },
      Sc = ss => {
        const ws = (() => {
          const [, ss] = (0, ts.useReducer)((ss => ss + 1), 0);
          return ss
        })();
        (0, ts.useEffect)((() => {
          if (!ss) return;
          const Gs = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const ns of Gs) ss.addEventListener(ns, ws);
          document.addEventListener("selectionchange", ws);
          const us = new MutationObserver(ws);
          return us.observe(ss, {
            attributeFilter: ["placeholder"]
          }), () => {
            us.disconnect();
            for (const us of Gs) ss.removeEventListener(us, ws);
            document.removeEventListener("selectionchange", ws)
          }
        }), [ss, ws])
      },
      tc = ss => {
        ss.preventDefault()
      },
      Rc = ss => {
        "mouse" !== ss.pointerType && ss.preventDefault()
      },
      Wc = () => {
        var ss;
        const {
          t: ws
        } = (0, ns.B)(), Gs = (() => {
          const [ss, ws] = (0, ts.useState)(Ic.getState());
          return (0, ts.useEffect)((() => Ic.subscribe((() => {
            ws(Ic.getState())
          }))), []), ss
        })(), us = (0, xs.B)(), cs = (0, ts.useRef)(null);
        (0, Ps.u)(), (0, xs.C)(), (0, ts.useEffect)((() => {
          const ss = Ic.install(),
            ws = null;
          return () => {
            ss(), null === ws || void 0 === ws || ws()
          }
        }), []);
        const Es = (0, ec.t)(),
          Ks = Gs.visible && "chat" === Gs.kind ? Gs.target : null;
        Sc(Ks);
        const bs = null !== (ss = null === Ks || void 0 === Ks ? void 0 : Ks.value) && void 0 !== ss ? ss : "",
          os = (0, kc.c)(bs, bs.startsWith("/") ? (0, Bc.c)() : [], kc.d.length),
          Us = bs.startsWith("/"),
          qs = Us ? kc.d.map(((ss, ws) => {
            var Gs;
            return null !== (Gs = os[ws]) && void 0 !== Gs ? Gs : ""
          })) : Es;
        if ((0, ts.useEffect)((() => {
            Ic.editor.setPhraseRow(qs, Us)
          })), (0, ts.useEffect)((() => {
            const ss = cs.current;
            if (ss) return ss.addEventListener("touchstart", tc, {
              passive: !1
            }), () => {
              ss.removeEventListener("touchstart", tc)
            }
          }), [Gs.visible]), !Gs.visible) return null;
        const ks = lc(Gs),
          Qs = jc(ks),
          Ms = ss => "char" === ss.type ? xc(ss.char, Gs.page, Gs.shift) : "phrase" === ss.type ? qs[ss.phraseIndex] : (ss => {
            switch (ss) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Gs.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Tc[Ec(Gs.page, Gs.accentsFirst)[ss]];
              case "space":
                return ws("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return ws("chat" === Gs.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ss.command),
          ls = ss => {
            Ic.editor.pressKey(ss)
          };
        return (0, Vs.jsxs)("div", {
          ref: cs,
          className: Ws()(IG.o, "top" === Gs.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Gs.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": ks.length,
            "--pad-keyboard-height": `${Gs.maxHeightPx}px`
          },
          onPointerDown: Rc,
          onMouseDown: tc,
          children: [(0, Vs.jsx)(Vc, {
            target: Gs.target,
            label: Gs.kind ? ws(hc[Gs.kind]) : Gs.target.placeholder || ws("controller:keyboardTargetText")
          }), (0, Vs.jsx)("div", {
            className: "PadKeyboardRows",
            children: ks.map(((ss, ws) => (0, Vs.jsx)("div", {
              className: Ws()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ss[0].type
              }),
              children: ss.map(((ss, ns) => {
                const cs = us && Gs.focus.row === ws && Gs.focus.col === ns,
                  Es = "command" === ss.type ? Hc.get(ss.command) : void 0;
                return (0, Vs.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ss.width / Qs * 100 + "%"
                  },
                  children: (0, Vs.jsxs)("div", {
                    className: Ws()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: cs,
                      PadKeyboardKeyCommand: "command" === ss.type,
                      PadKeyboardKeyPhrase: "phrase" === ss.type,
                      PadKeyboardKeyActive: "command" === ss.type && "shift" === ss.command && "off" !== Gs.shift,
                      PadKeyboardKeySubmit: "command" === ss.type && "submit" === ss.command
                    }),
                    role: "button",
                    onClick: () => {
                      ls({
                        row: ws,
                        col: ns
                      })
                    },
                    onTouchEnd: ss => {
                      var Gs, us;
                      ss.preventDefault(), Gs = ss.changedTouches[0], us = ss.currentTarget.getBoundingClientRect(), Gs && Gs.clientX >= us.left && Gs.clientX <= us.right && Gs.clientY >= us.top && Gs.clientY <= us.bottom && ls({
                        row: ws,
                        col: ns
                      })
                    },
                    children: [(0, Vs.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Ms(ss)
                    }), us && Es && (0, Vs.jsx)(zn, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Zs.h)(Es)
                    })]
                  })
                }, ns)
              }))
            }, ws)))
          })]
        })
      },
      Vc = ss => {
        let {
          target: ws,
          label: Gs
        } = ss;
        Sc(ws);
        const us = (0, ts.useRef)(null),
          ns = (0, ts.useRef)(null),
          cs = ws instanceof HTMLTextAreaElement;
        (0, ts.useLayoutEffect)((() => {
          const ss = us.current,
            ws = ns.current;
          cs ? ss.scrollTop = ws.offsetTop - ss.clientHeight / 2 : ss.scrollLeft = ws.offsetLeft - ss.clientWidth / 2
        }));
        const {
          value: Es,
          start: Ks,
          end: bs
        } = (0, Xs.n)(ws), os = "password" === ws.type ? "\u2022".repeat(Es.length) : Es;
        return (0, Vs.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, Vs.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Gs
          }), (0, Vs.jsxs)("div", {
            ref: us,
            className: Ws()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: cs
            }),
            children: [(0, Vs.jsx)("span", {
              children: os.slice(0, Ks)
            }), (0, Vs.jsx)("span", {
              ref: ns,
              className: "PadKeyboardCaret"
            }), Ks !== bs && (0, Vs.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: os.slice(Ks, bs)
            }), (0, Vs.jsx)("span", {
              children: os.slice(bs)
            }), 0 === os.length && ws.placeholder && ws.placeholder !== Gs && (0, Vs.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: ws.placeholder
            })]
          })]
        })
      };
    var Lc = Gs(1675),
      pc = Gs(5744);
    const vc = function() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        return ws.map(Zs.h)
      },
      Yc = (ss, ws) => {
        const Gs = fG(ss);
        return Gs ? [{
          glyphs: [Gs],
          labelKey: ws
        }] : []
      },
      ac = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      fc = "--pad-hint-bar-clearance",
      Nc = "[data-pad-hint-bar-avoid]",
      Xc = ss => {
        const ws = [];
        for (const Gs of ss)(0, sw.n)(Gs) && ws.push(Gs.getBoundingClientRect());
        return ws
      },
      Ac = ss => {
        if (!ss) return null;
        const ws = Uu(),
          Gs = ws ? Xc(((ss, ws) => {
            const Gs = ss.closest(Nc);
            return Gs ? [Gs] : ("popup" === ws ? document : ss).querySelectorAll(Nc)
          })(ws.root, ws.layer.kind)) : [],
          us = !ws || ws.root.hasAttribute("data-pad-shows-hud");
        if (((0, pc.i)(null === ws || void 0 === ws ? void 0 : ws.layer.kind, (0, pc.k)()) || us) && Gs.push(...Xc(document.querySelectorAll(ac.join(",")))), 0 === Gs.length) return null;
        const {
          width: ns,
          height: cs
        } = ss.getBoundingClientRect(), Es = window.innerHeight - 8, Ks = (0, pc.o)(Es, {
          width: ns,
          height: cs
        }, window.innerWidth / 2, Gs, 8);
        return Ks === Es ? null : Math.round(window.innerHeight - Ks)
      },
      dc = ss => {
        const ws = document.documentElement.style,
          Gs = ss ? `${Math.round(window.innerHeight-ss.getBoundingClientRect().top)}px` : "";
        ws.getPropertyValue(fc) !== Gs && (Gs ? ws.setProperty(fc, Gs) : ws.removeProperty(fc))
      },
      ic = () => {
        const {
          t: ss
        } = (0, ns.B)(), {
          hideButtonHints: ws
        } = (0, Ps.u)(), Gs = (0, xs.B)(), [us, cs] = (0, ts.useState)(!1), [Es, os] = (0, ts.useState)([]), [ks, Qs] = (0, ts.useState)(null), Ms = (0, ts.useRef)(null), ls = (0, ts.useRef)(null);
        (0, mn.i)(rc.b, (ss => {
          cs(ss)
        })), (0, mn.i)(pc.n, (() => {
          var ss;
          null === (ss = ls.current) || void 0 === ss || ss.call(ls)
        }));
        const Cs = Gs && !ws && !us;
        return (0, ts.useEffect)((() => {
          if (!Cs) return;
          let ss = null;
          const ws = () => {
            const ws = (() => {
                var ss;
                const ws = Us.d.getActiveConsumerName(),
                  Gs = (0, pc.f)();
                if (Gs) {
                  const ss = (0, Zs.h)(Gs),
                    ws = "emoteWheel" === Gs && "wheel" === (0, Ps.k)().emoteButton || !(0, qs.L)(Us.d.getLastFrame().values, ss) ? {
                      glyphs: vc("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ss],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Zs.w)(ss)],
                    labelKey: "controller:wheelChoose"
                  }, ws, {
                    glyphs: vc("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const us = Uu();
                if (!us || "focus" !== ws && "cursor" !== ws) return (0, pc.e)(Zs.h);
                const ns = [],
                  cs = {
                    glyphs: vc("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Es = (0, as.x)(us.root),
                  Ks = Es ? !(0, sw.q)(Es) : Boolean(us.layer.close),
                  os = !Es && us.layer.closeLabelKey ? us.layer.closeLabelKey : cs.labelKey,
                  xs = Ks ? [{
                    ...cs,
                    labelKey: os
                  }] : [],
                  ks = HG(us.layer.kind) ? [{
                    glyphs: vc("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === ws) return ns.push({
                  glyphs: vc("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), ns.push({
                  glyphs: vc("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), ns.push(...xs), ns.push(...ks), ns.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), zu() && ns.push({
                  glyphs: vc("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), ns;
                const Qs = Gn.getFocused();
                Qs && (0, Hu.c)(Qs) ? ns.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Qs && (0, as.E)(Qs) ? ns.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : ns.push({
                  glyphs: vc("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Ms = Qs ? null === (ss = xG(Qs)) || void 0 === ss ? void 0 : ss.dataset.padSecondary : void 0;
                Ms && ns.push({
                  glyphs: vc("menuSecondary"),
                  labelKey: Ms
                }), ns.push(...null !== Qs && void 0 !== Qs && Qs.closest("[data-pad-friends-column]") ? [cs] : xs), ns.push(...ks);
                const ls = "home" === us.layer.kind;
                AG(us.root) || !RG(us.root) && !dG(us) ? ls && ns.push({
                  glyphs: vc("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : ns.push({
                  glyphs: vc("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), ls && (ns.push(...Yc("inventory", "controller:menusFriends")), Ms || ns.push({
                  glyphs: vc("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), ns.push(...Yc("pause", "controller:menusSettings")), ns.push(...Yc("leaderboard", "controller:menusNotifications")));
                const Cs = bs.e.get("openEverythingMenuName");
                return "inGame" === bs.e.get("gameState") && "popup" !== us.layer.kind && null !== Cs && ((0, oG.f)(Cs) ? ns.push(...Yc("leaderboard", "controller:menusClose")) : Cs !== bG.u.LOBBY_LEADERBOARD && ns.push(...Yc("leaderboard", "controller:menusLobby"))), ns.push({
                  glyphs: vc("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), ns
              })(),
              Gs = Ac(Ms.current),
              us = ((ss, ws) => `${ss.map((ss=>`${ss.glyphs.join("+")}:${ss.labelKey}`)).join("|")}@${ws}`)(ws, Gs);
            us !== ss && (ss = us, (0, Ks.unstable_batchedUpdates)((() => {
              os(ws), Qs(Gs)
            }))), dc(Ms.current)
          };
          ws(), ls.current = ws;
          const Gs = requestAnimationFrame(ws),
            us = setInterval(ws, 150);
          return () => {
            ls.current = null, cancelAnimationFrame(Gs), clearInterval(us), dc(null)
          }
        }), [Cs]), (0, ts.useLayoutEffect)((() => {
          if (!Cs) return;
          if (0 === Es.length) return void dc(null);
          const ss = Ac(Ms.current);
          ss === ks ? dc(Ms.current) : Qs(ss)
        }), [Cs, Es, ks]), Cs && 0 !== Es.length ? (0, Vs.jsx)("div", {
          ref: Ms,
          className: "PadButtonHintBar SmallTextBold",
          style: null === ks ? void 0 : {
            bottom: ks
          },
          "aria-hidden": !0,
          children: Es.map((ws => (0, Vs.jsxs)("div", {
            className: "PadButtonHint",
            children: [ws.glyphs.map((ss => (0, Vs.jsx)(zn, {
              glyph: ss,
              className: "PadButtonHintGlyph"
            }, ss))), (0, Vs.jsx)("span", {
              children: ss(ws.labelKey)
            })]
          }, ws.labelKey)))
        }) : null
      };
    var sE = Gs(2099);
    const wE = [sw.c, "label", "[data-pad-slider]"].join(","),
      GE = "data-pad-cursor-probe",
      uE = ss => {
        var ws;
        const Gs = (ss => {
          const ws = [];
          for (let us = ss; us && us !== document.body && us !== document.documentElement && (ws.push(us), !(ws.length > 8)); us = us.parentElement);
          const Gs = document.documentElement.classList.contains(xs.r) ? ws[ws.length - 1] : void 0;
          null === Gs || void 0 === Gs || Gs.setAttribute(GE, "");
          try {
            return ws.map((ss => ({
              element: ss,
              cursor: getComputedStyle(ss).cursor
            })))
          } finally {
            null === Gs || void 0 === Gs || Gs.removeAttribute(GE)
          }
        })(ss);
        if ("pointer" !== (null === (ws = Gs[0]) || void 0 === ws ? void 0 : ws.cursor)) return null;
        let us = 0;
        for (; us + 1 < Gs.length && "pointer" === Gs[us + 1].cursor;) us++;
        return Gs[us].element
      },
      nE = (ss, ws, Gs, us) => {
        const ns = us.root.contains(ss) ? us.root : null;
        for (let cs = ss; cs && cs !== document.body && cs !== document.documentElement; cs = cs.parentElement) {
          if (cs instanceof HTMLElement && zs(cs, ws) && Hs(cs, ws, Gs)) return cs;
          if (cs === ns) break
        }
        return "home" === us.layer.kind || "gamePage" === us.layer.kind ? ((ss, ws) => {
          const Gs = document.scrollingElement;
          return Gs instanceof HTMLElement && ![document.documentElement, document.body].some((ws => {
            const Gs = getComputedStyle(ws),
              us = "y" === ss ? Gs.overflowY : Gs.overflowX;
            return "hidden" === us || "clip" === us
          })) && Hs(Gs, ss, ws) ? Gs : null
        })(ws, Gs) : null
      };
    const cE = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, ks.b)(qs.u), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ss = Us.d.register({
              name: "cursor",
              isActive: () => "cursor" === Ou(),
              onFrame: ss => {
                this.onFrame(ss)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ss => (0, Us.e)(ss) || ss === (0, Zs.h)("menuConfirm") && (0, as.I)((0, xs.e)())
            }),
            ws = (0, cu.g)((ss => {
              const ws = ss.getRoot();
              ws && this.layerPoints.delete(ws), ws === this.layerRoot && (this.layerRoot = null)
            })),
            Gs = os.j.subscribe("appManagerUpdated|activeInputDevice", (ss => {
              "gamepad" !== ss && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ss(), ws(), os.j.unsubscribe(Gs), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, xs.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.bo()
        }
        activate(ss) {
          this.active = !0, this.hidden = !1;
          const ws = Du();
          !ws || ws.root && ws.root !== ss.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ss), this.jumpTo(ws.point))
        }
        jumpTo(ss) {
          this.state = {
            x: ss.x,
            y: ss.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.bo())
        }
        onFrame(ss) {
          const ws = Uu();
          if (!ws) return;
          if (this.active || this.activate(ws), this.followPage(ws)) return;
          this.followLayer(ws);
          const Gs = ss.wokeDevice ? (0, xs.e)() : null;
          if (Gs && this.jumpTo(Gs), !(0, xs.j)()) return void this.hide();
          const us = (0, Zs.h)("menuToggleCursor");
          if (ss.wasPressed(us)) return Us.d.consumeButton(us), void ru(this.getHandoff(null));
          if (this.handBackToFocus(ss)) return;
          const ns = (0, Zs.h)("menuConfirm"),
            cs = (0, Zs.h)("menuSecondary");
          if (ss.wasPressed((0, Zs.h)("menuBack"))) return (0, as.i)(ws.root) || (0, as.d)(ws.root) || Pu(), void this.bo();
          if (wu(null, ss, ws)) return ss.wasReleased(ns) && this.press && (this.updateHit(!1), this.updateConfirm(ss, ns)), void this.bo();
          if (document.pointerLockElement) return void this.hide();
          const Es = Iu() ? {
              x: 0,
              y: 0
            } : (ss => {
              const ws = (ss, ws) => (ss ? 1 : 0) - (ws ? 1 : 0);
              return {
                x: ws(ss.isHeld("Right"), ss.isHeld("Left")),
                y: ws(ss.isHeld("Down"), ss.isHeld("Up"))
              }
            })(ss),
            Ks = (0, Ps.k)().moveDeadzone,
            bs = ((ss, ws) => {
              const Gs = (0, qs.l)(ss, ms(ws));
              return Math.hypot(Gs.x, Gs.y)
            })(ss.leftStick, Ks) > 0 || 0 !== Es.x || 0 !== Es.y;
          if (this.hidden) {
            const ws = ss.wasPressed(ns),
              Gs = ss.wasPressed(cs);
            if (!bs && !Ds(ss.rightStick) && !ws && !Gs && !ss.wokeDevice) return void this.bo();
            if (this.hidden = !1, this.updateHit(!1), ws || Gs) return ws && (this.press = {
              kind: "ignored"
            }, ss.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.bo()
          }
          this.movePendingPageStart(bs);
          const os = this.getPoint();
          this.state = rs(this.state, {
            stick: ss.leftStick,
            moveDeadzone: Ks,
            dpad: Es,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, Ps.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const ks = this.state.x !== os.x || this.state.y !== os.y,
            Qs = [ns, cs].some((ws => ss.wasPressed(ws) || ss.wasReleased(ws)));
          (ks || Qs || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(ks), this.updateConfirm(ss, ns), this.updateSecondary(ss, cs), this.updateScroll(ss, ws), this.bo()
        }
        followPage(ss) {
          const ws = "home" === ss.layer.kind || "gamePage" === ss.layer.kind,
            Gs = this.page;
          if (this.page = ws ? {
              key: (0, cu.k)(ss.layer),
              root: ss.root
            } : null, !this.page || !Gs || Gs.root !== ss.root || Gs.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ss), "hybrid" === gu()) return lu = null, Qu = null, Cu.lock(), !0;
          const {
            key: us
          } = this.page;
          return this.pendingPageStart = {
            root: ss.root,
            key: us,
            returning: Gn.notePageEnteredByCursor(us),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ss) {
          const ws = this.pendingPageStart;
          if (!ws) return;
          if (ss || ws.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Gs = ws.returning ? Gn.recallStop(ws.root, ws.key) : null;
          if (!Gs && ws.returning && performance.now() - ws.enteredAtMs < 1e3) return;
          const us = null !== Gs && void 0 !== Gs ? Gs : Gn.pickInitial(ws.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: ws.enteredAtMs
          });
          us && (this.pendingPageStart = null, this.jumpTo((0, as.y)(us)))
        }
        setLayer(ss) {
          this.layerRoot = ss.root, this.layerOrder = ss.order
        }
        followLayer(ss) {
          var ws;
          if (ss.root === this.layerRoot) return;
          null !== (ws = this.layerRoot) && void 0 !== ws && ws.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Gs = this.layerPoints.get(ss.root),
            us = Gs && ss.order <= this.layerOrder ? Gs : Gn.getLayerStartPoint(ss.root);
          this.setLayer(ss), this.jumpTo(us)
        }
        getHandoff(ss) {
          var ws;
          return {
            point: this.getPoint(),
            element: null !== (ws = this.interactive) && void 0 !== ws ? ws : this.findDraggedSliderNearby(),
            direction: ss
          }
        }
        findDraggedSliderNearby() {
          const ss = this.draggedSlider;
          if (null === ss || void 0 === ss || !ss.isConnected) return null;
          const ws = ss.getBoundingClientRect(),
            {
              y: Gs
            } = this.getPoint();
          return Gs >= ws.top - 40 && Gs <= ws.bottom + 40 ? ss : null
        }
        handBackToFocus(ss) {
          if (!Iu()) return !1;
          const ws = qs.E.find((ws => ss.wasPressed(ws)));
          return !!ws && (Gs = this.getHandoff(ws), lu = qu(Gs), Qu = null, Cu.lock(), Us.d.handOffHeldInput(), !0);
          var Gs
        }
        getAssistContext() {
          const ss = this.interactive;
          if (null === ss || void 0 === ss || !ss.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const ws = ss.getBoundingClientRect();
          if (ws.width > .4 * window.innerWidth || ws.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Gs = (0, Ps.k)().cursorMagnetism && !(0, sE.e)(ss) && !ss.closest("[data-pad-slider]"),
            us = this.magnet && this.magnet !== ss && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : ws;
          return {
            overInteractive: !0,
            magnetTarget: Gs ? {
              x: us.left + us.width / 2,
              y: us.top + us.height / 2
            } : null
          }
        }
        updateHit(ss) {
          this.lastHitTestMs = performance.now();
          const ws = this.getPoint(),
            Gs = document.elementFromPoint(ws.x, ws.y),
            us = Gs && !(0, Ms.p)(Gs) && (ss => {
              var ws;
              const Gs = Uu();
              return !(Gs && !Gs.root.contains(ss) && !ss.closest(".tooltip-container")) || !(null !== (ws = document.getElementById("root")) && void 0 !== ws && ws.contains(ss))
            })(Gs) ? Gs : null;
          if (us !== this.hit) return (0, as.o)(this.hit, us, ws), this.hit = us, void this.setInteractive(us ? (ss => {
            const ws = ss.closest(wE);
            if (ws) {
              var Gs, us;
              const ss = null !== (Gs = null === (us = ws.parentElement) || void 0 === us ? void 0 : us.closest("[data-pad-focusable]")) && void 0 !== Gs ? Gs : ws;
              return (0, sw.q)(ss) ? {
                element: null,
                magnet: null
              } : {
                element: ss,
                magnet: ws
              }
            }
            const ns = uE(ss);
            return {
              element: ns,
              magnet: ns
            }
          })(us) : {
            element: null,
            magnet: null
          });
          ss && us && (0, as.o)(us, us, ws)
        }
        setInteractive(ss) {
          let {
            element: ws,
            magnet: Gs
          } = ss;
          this.interactive = ws, this.magnet = Gs
        }
        clearHover() {
          this.hit && (0, as.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ss = this.hit;
          if (!ss || (0, as.E)(ss)) return {
            kind: "ignored"
          };
          const ws = (0, Hu.c)(ss),
            Gs = ss.closest("[data-pad-slider]");
          return ws && Gs ? {
            kind: "slider",
            slider: Gs,
            adjuster: ws
          } : ((0, as.r)(ss, this.getPoint()), {
            kind: "pointer",
            target: ss
          })
        }
        applySliderFraction(ss) {
          var ws;
          const Gs = ss.slider.getBoundingClientRect(),
            us = Gs.height > Gs.width,
            ns = null === (ws = ss.slider.querySelector("[data-pad-slider-handle]")) || void 0 === ws ? void 0 : ws.getBoundingClientRect(),
            cs = ns ? us ? ns.height : ns.width : 0,
            Es = (us ? Gs.height : Gs.width) - cs;
          if (Es <= 0) return;
          const Ks = us ? Gs.bottom - cs / 2 - this.state.y : this.state.x - Gs.left - cs / 2;
          ss.adjuster.setFraction(Math.max(0, Math.min(1, Ks / Es)))
        }
        updateConfirm(ss, ws) {
          ss.wasPressed(ws) && (this.press = ss.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Gs = this.press;
          if (!Gs) return;
          if (ss.isHeld(ws)) return "slider" === Gs.kind && this.applySliderFraction(Gs), void this.updateRepeat();
          this.press = null;
          const us = this.repeated;
          if (this.endRepeat(), !ss.wasReleased(ws)) return void this.endPressWithoutClick(Gs);
          const ns = this.getPoint(),
            cs = this.hit;
          if ("slider" === Gs.kind && Gs.adjuster.endDrag(), "pointer" === Gs.kind) {
            const ss = null !== cs && void 0 !== cs ? cs : Gs.target.isConnected ? Gs.target : null;
            ss && (0, as.t)(ss, ns);
            const ws = cs && Gs.target.isConnected && !us ? ((ss, ws) => {
              for (let Gs = ss; Gs; Gs = Gs.parentElement)
                if (Gs.contains(ws)) return Gs;
              return null
            })(Gs.target, cs) : null;
            ws && (Gn.noteCursorActivation(ws), (0, Ms.f)(ws, new MouseEvent("click", (0, as.P)(ns, 0, 0))), (0, as.e)(ws), (0, as.L)(ws) && (0, as.K)(ws))
          }
        }
        beginRepeat() {
          var ss, ws, Gs;
          const us = null !== (ss = null === (ws = this.hit) || void 0 === ws ? void 0 : ws.closest("[data-pad-repeat]")) && void 0 !== ss ? ss : null;
          this.repeatStop = us, this.repeatKey = null !== (Gs = null === us || void 0 === us ? void 0 : us.getAttribute("data-pad-repeat")) && void 0 !== Gs ? Gs : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ss = this.repeatStop;
          if (!ss) return;
          const ws = this.hit;
          ss.isConnected && !(0, sw.q)(ss) && ss.getAttribute("data-pad-repeat") === this.repeatKey && ws && ss.contains(ws) ? ss.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Gn.noteCursorActivation(ss), (0, Ms.f)(ss, new MouseEvent("click", (0, as.P)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ss) {
          "slider" === ss.kind && ss.adjuster.endDrag(), "pointer" === ss.kind && ss.target.isConnected && (0, as.t)(ss.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ss, ws) {
          ss.wasPressed(ws) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ss.isHeld(ws) && (this.secondaryArmed = !1, ss.wasReleased(ws) && this.hit && (0, as.m)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ss, ws) {
          const Gs = ys(ss.rightStick, ss.dtMs);
          if (0 === Gs.x && 0 === Gs.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Gs.x,
            y: this.scrollRemainder.y + Gs.y
          };
          const us = Math.trunc(this.scrollRemainder.x),
            ns = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - us,
            y: this.scrollRemainder.y - ns
          };
          const cs = this.hit;
          if (!cs) return;
          let Es = !1;
          if (0 !== ns) {
            const ss = nE(cs, "y", ns > 0 ? 1 : -1, ws);
            ss && (ss.scrollBy({
              top: ns,
              behavior: "instant"
            }), Es = !0)
          }
          if (0 !== us) {
            const ss = nE(cs, "x", us > 0 ? 1 : -1, ws);
            ss && (ss.scrollBy({
              left: us,
              behavior: "instant"
            }), Es = !0)
          }
          Es && (this.lastHitTestMs = -1 / 0)
        }
        bo() {
          Ns.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      EE = () => {
        const ss = (0, ts.useMemo)((() => new vs), []),
          ws = (0, xs.B)();
        return (0, ts.useEffect)((() => {
          if (!ws) return;
          let Gs = 0,
            us = {
              of: null,
              atMs: 0,
              list: []
            };
          const ns = document.getElementsByClassName(eu),
            cs = ss => {
              for (const ws of [...ns]) ws !== ss && ws.classList.remove(eu)
            },
            Es = () => {
              var ws;
              Gs = requestAnimationFrame(Es);
              const ns = (() => {
                const ss = Gn.getFocused();
                if (Gn.isActive() && null !== ss && void 0 !== ss && ss.isConnected) return ss;
                const ws = cE.getHighlighted();
                return null !== ws && void 0 !== ws && ws.isConnected ? ws : null
              })();
              cs(ns), ns && !ns.classList.contains(eu) && ns.classList.add(eu);
              const Ks = null !== (ws = null === ns || void 0 === ns ? void 0 : ns.closest("[data-pad-reticle-box]")) && void 0 !== ws ? ws : ns;
              ss.show(Ks ? ((ss, ws) => {
                let Gs = ss.left,
                  us = ss.top,
                  ns = ss.right,
                  cs = ss.bottom;
                for (const Es of ws) {
                  if (!Es) continue;
                  const ss = hs(Es);
                  Gs = Math.max(Gs, ss.left), us = Math.max(us, ss.top), ns = Math.min(ns, ss.right), cs = Math.min(cs, ss.bottom)
                }
                return ns <= Gs || cs <= us ? null : {
                  left: Gs,
                  top: us,
                  width: ns - Gs,
                  height: cs - us
                }
              })(Ks.getBoundingClientRect(), (ss => {
                const ws = performance.now();
                return (us.of !== ss || ws - us.atMs > 500) && (us = {
                  of: ss,
                  atMs: ws,
                  list: [Os(ss, "y"), Os(ss, "x")]
                }), us.list
              })(Ks)) : null)
            };
          return Gs = requestAnimationFrame(Es), () => {
            cancelAnimationFrame(Gs), cs(null), ss.hide()
          }
        }), [ws, ss]), (0, Vs.jsx)(Ys, {
          placer: ss,
          className: "PadFocusRing"
        })
      },
      JE = (ss, ws) => {
        ss.style.transform = `translate3d(${ws.x}px, ${ws.y}px, 0)`, ss.classList.toggle("Visible", ws.visible), ss.classList.toggle("Pressed", ws.pressed)
      },
      KE = () => {
        const ss = (0, ts.useRef)(null);
        return (0, ts.useEffect)((() => {
          const ws = Ns.subscribe((ws => {
            ss.current && JE(ss.current, ws)
          }));
          return ss.current && JE(ss.current, Ns.get()), ws
        }), []), (0, Vs.jsx)("div", {
          ref: ss,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Vs.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      jE = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      bE = "PadOverThirdParty",
      oE = new Set(jE.map((ss => ss.id))),
      ZE = () => {
        const ss = jE.map((ss => {
            let {
              id: ws,
              find: Gs,
              startSelectors: us
            } = ss;
            return (0, cu.h)({
              id: ws,
              kind: "popup",
              getRoot: () => {
                const ss = Gs(),
                  ws = ss ? ((ss, ws) => {
                    var Gs;
                    for (const us of ws) {
                      const ws = ss.querySelector(us);
                      if (ws) return ws
                    }
                    return null !== (Gs = [...ss.querySelectorAll("button")].find((ss => !ss.matches(".fc-cta-consent")))) && void 0 !== Gs ? Gs : null
                  })(ss, us) : null;
                if (ss && ws && !ws.hasAttribute("data-pad-default-focus")) {
                  for (const ws of ss.querySelectorAll("[data-pad-default-focus]")) ws.removeAttribute("data-pad-default-focus");
                  for (const ws of ss.querySelectorAll("[data-pad-hint-bar-avoid]")) ws.removeAttribute("data-pad-hint-bar-avoid");
                  ws.setAttribute("data-pad-default-focus", ""), ((ss, ws) => {
                    let Gs = ss;
                    for (let us = ss.parentElement; us && ws.contains(us) && !(us.getBoundingClientRect().height >= window.innerHeight / 2); us = us.parentElement) Gs = us;
                    return Gs
                  })(ws, ss).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ss
              },
              close: null,
              memoryKey: null
            })
          })),
          ws = document.documentElement,
          Gs = Es.e.onFrame((() => {
            const ss = (0, xs.j)() ? Uu() : null,
              Gs = !!ss && (us = ss.layer, oE.has(us.id));
            var us;
            ws.classList.contains(bE) !== Gs && ws.classList.toggle(bE, Gs)
          }));
        return () => {
          for (const ws of ss) ws();
          Gs(), ws.classList.remove(bE)
        }
      },
      UE = "PadLargePointer",
      PE = () => {
        (0, ts.useEffect)((() => {
          const ss = (0, Ms.l)(document.body),
            ws = Gn.install(),
            Gs = cE.install(),
            us = ZE();
          return () => {
            ss(), ws(), Gs(), us()
          }
        }), []);
        const {
          largePointer: ss
        } = (0, Ps.u)(), ws = (0, Lc.E)() && ss;
        return (0, ts.useEffect)((() => {
          if (ws) return document.documentElement.classList.add(UE), () => {
            document.documentElement.classList.remove(UE)
          }
        }), [ws]), (0, Ks.createPortal)((0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)(ic, {}), (0, Vs.jsx)(EE, {}), (0, Vs.jsx)(KE, {})]
        }), document.body)
      };
    var xE = Gs(11320),
      qE = Gs(11346),
      kE = Gs(11324);
    Gs(11371);
    const QE = (ss, ws) => {
        const [Gs, us] = (0, ts.useState)(!1), [ns, cs] = (0, ts.useState)(null), Es = (0, ts.useRef)(null), Ks = (0, ts.useCallback)((ss => {
          Es.current = ss, cs(ss)
        }), []), bs = (0, ts.useCallback)((() => {
          us(!1), Ks(null)
        }), [Ks]), Zs = (0, ts.useCallback)((() => {
          us(!0)
        }), []), Us = (0, ts.useCallback)(((ss, ws) => {
          Ks((0, kE.K)(ss, ws, Es.current))
        }), [Ks]);
        (0, ts.useLayoutEffect)((() => (ws(Gs), (0, pc.s)(ss, Gs), os.j.bo(pc.n), () => {
          ws(!1), (0, pc.s)(ss, !1), os.j.bo(pc.n)
        })), [Gs, ss, ws]), (0, mn.i)("appManagerUpdated|activeInputDevice", (ss => {
          "gamepad" !== ss && bs()
        })), (0, mn.i)("appManagerUpdated|gameState", (ss => {
          "inGame" !== ss && bs()
        }));
        const Ps = () => {
          (0, oG.j)() && bs()
        };
        return (0, mn.i)("appManagerUpdated|openEverythingMenuName", Ps), (0, mn.i)("appManagerUpdated|openInGameMenuName", Ps), {
          open: Gs,
          picked: ns,
          pickedRef: Es,
          show: Zs,
          aim: Us,
          close: bs
        }
      },
      ME = ss => {
        let {
          className: ws,
          slotCount: Gs,
          picked: us,
          slotLabel: ns,
          renderSlot: cs,
          centre: Es
        } = ss;
        const Ks = Array.from({
          length: Gs
        }, ((ss, ws) => ws));
        return (0, Vs.jsx)("div", {
          className: Ws()("EmoteWheelOverlay PadRadialWheel", ws),
          children: (0, Vs.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * kE.v + "rem",
              height: 2 * kE.v + "rem"
            },
            children: [(0, Vs.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${kE.p} ${kE.p}`,
              children: [Ks.map((ss => (0, Vs.jsx)("path", {
                d: (0, kE.x)(ss, Gs, kE.h, kE.k, kE.o),
                className: Ws()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ss === us
                }),
                "aria-label": ns(ss)
              }, ss))), (0, Vs.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: kE.h,
                cy: kE.h,
                r: kE.o
              }), (0, Vs.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: kE.h,
                cy: kE.h,
                r: kE.k
              }), null !== us && (0, Vs.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, kE.x)(us, Gs, kE.h, kE.k, kE.o)
              })]
            }), Ks.map((ss => {
              const ws = (0, kE.D)(ss, Gs);
              return (0, Vs.jsx)("div", {
                className: Ws()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ss === us
                }),
                style: {
                  left: `calc(50% + ${kE.e*Math.cos(ws)}rem)`,
                  top: `calc(50% + ${kE.e*Math.sin(ws)}rem)`
                },
                "aria-hidden": !0,
                children: cs(ss)
              }, ss)
            })), (0, Vs.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Es
            })]
          })
        })
      },
      lE = kc.d.length,
      CE = () => {
        const {
          t: ss
        } = (0, ns.B)(), ws = QE("chat", BG.n), Gs = (0, ec.t)();
        return (0, mn.i)(BG.l, (() => {
          ws.open || (0, xE.f)() || (0, qE.p)() || "inGame" !== bs.e.get("gameState") || (0, oG.j)() || !(0, IG.e)() || ws.show()
        })), (0, mn.i)(BG.f, (ss => {
          ws.open && ws.aim(ss, lE)
        })), (0, mn.i)(BG.i, (() => {
          var ss;
          if (!ws.open) return;
          const us = ws.pickedRef.current;
          null !== us ? kc.h.claim(performance.now()) && (ws.close(), null === (ss = (0, IG.e)()) || void 0 === ss || ss.sendLine(Gs[us])) : ws.close()
        })), (0, mn.i)(BG.g, ws.close), ws.open ? (0, Vs.jsx)(ME, {
          className: "QuickChatWheel",
          slotCount: lE,
          picked: ws.picked,
          slotLabel: ss => Gs[ss],
          renderSlot: ss => Gs[ss],
          centre: null !== ws.picked ? Gs[ws.picked] : ss("controller:quickChatPick")
        }) : null
      },
      mE = () => {
        const {
          t: ss
        } = (0, ns.B)(), ws = QE("actionButton", qE.r), [Gs, us] = (0, ts.useState)([]);
        if ((0, mn.i)(qE.k, (ss => {
            ws.open || (0, xE.f)() || (0, BG.e)() || "inGame" !== bs.e.get("gameState") || (0, oG.j)() || (us(ss), ws.show())
          })), (0, mn.i)(qE.e, (ss => {
            ws.open && ws.aim(ss, Gs.length)
          })), (0, mn.i)(qE.i, (() => {
            if (!ws.open) return;
            const ss = ws.pickedRef.current;
            ws.close(), null !== ss && os.j.bo(qE.n, Gs[ss])
          })), (0, mn.i)(qE.h, ws.close), !ws.open) return null;
        const cs = null !== ws.picked ? Gs[ws.picked] : null;
        return (0, Vs.jsx)(ME, {
          className: "ActionWheel",
          slotCount: Gs.length,
          picked: ws.picked,
          slotLabel: ws => {
            const us = Gs[ws];
            return "reload" === us.kind ? ss("controller:gameplayReload") : "customButton" === us.kind ? us.description || us.icon : "touchButton" === us.kind && "string" === typeof us.label ? us.label : ""
          },
          renderSlot: ss => (0, Vs.jsx)(In, {
            action: Gs[ss]
          }),
          centre: cs ? (0, Vs.jsx)(In, {
            action: cs
          }) : ss("controller:actionWheelPick")
        })
      };
    var gE = Gs(100);
    const rE = () => ((0, ts.useEffect)((() => {
        var ss, ws;
        const Gs = (0, Ms.l)(document.getElementById("root")),
          us = (0, xs.g)(),
          ns = (() => {
            const ss = [os.j.subscribe(cn.g, (() => {
                jn("blockBreak")
              })), os.j.subscribe("damagedByOtherPlayer", (0, nn.f)((() => {
                jn("damage")
              }))), os.j.subscribe("yourAttackHit", (0, nn.f)((ss => {
                let {
                  hitSelf: ws
                } = ss;
                ws || jn("hit")
              })))],
              ws = Es.e.onActivePadChanged((ss => {
                ss && jn("connect")
              }));
            return () => {
              for (const ws of ss) os.j.unsubscribe(ws);
              ws()
            }
          })(),
          cs = (() => {
            const ss = new qn({
              getVisitId: xn.getVisitSessionId,
              peekVisitId: xn.peekVisitSessionId,
              readReportedVisitId: () => {
                const ss = Pn.h.getItem(kn);
                return "string" === typeof ss ? ss : null
              },
              writeReportedVisitId: ss => {
                Pn.h.setItem(kn, ss)
              },
              isPadActive: xs.j,
              getPadFamily: () => {
                var ss, ws;
                return null !== (ss = null === (ws = Es.e.getActivePad()) || void 0 === ws ? void 0 : ws.family) && void 0 !== ss ? ss : null
              },
              canReport: Zn.isBloxdGa4Ready,
              getInputType: Un.b,
              Qo: Zn.logControllerUsedToGtag
            });
            let ws = 0,
              Gs = null;
            const us = ns => {
                null === Gs && ("notReady" !== ss.check(ns) || null !== Gs || ws >= 20 || (ws++, Gs = setTimeout((() => {
                  Gs = null, us(!1)
                }), 3e3)))
              },
              ns = os.j.subscribe("appManagerUpdated|activeInputDevice", (() => {
                us(!0)
              })),
              cs = (0, xn.onVisitStarted)((() => {
                ws = 0, us(!0)
              }));
            return () => {
              os.j.unsubscribe(ns), cs(), null !== Gs && clearTimeout(Gs)
            }
          })(),
          Ks = Es.e.onFrame(((ss, ws, Gs) => {
            const us = (0, xs.o)(ss, Gs);
            Us.d.dispatch(ss, ws, us)
          }));
        let Zs = null !== (ss = null === (ws = Es.e.getActivePad()) || void 0 === ws ? void 0 : ws.family) && void 0 !== ss ? ss : null;
        const qs = Es.e.onActivePadChanged((ss => {
            var ws, Gs;
            (Us.d.reset(), (0, xs.v)(), os.j.bo(Es.c, ss), (null !== (ws = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== ws ? ws : null) !== Zs) && (Zs = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== Gs ? Gs : null, os.j.bo(Ps.e, (0, Ps.k)()));
            !ss && (0, xs.j)() && (0, xs.x)(bs.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          ks = () => {
            "visible" !== document.visibilityState && Us.d.clear()
          },
          Qs = () => {
            Us.d.clear()
          };
        document.addEventListener("visibilitychange", ks), window.addEventListener("blur", Qs), Es.e.start(), (0, bn.n)();
        const ls = null;
        return () => {
          Gs(), us(), ns(), cs(), Ks(), qs(), document.removeEventListener("visibilitychange", ks), window.removeEventListener("blur", Qs), Es.e.stop(), null === ls || void 0 === ls || ls()
        }
      }), []), (0, Vs.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Vs.jsx)(tn, {}), (0, Vs.jsx)(fn, {}), (0, Vs.jsx)(Nn, {}), (0, Vs.jsx)(Wc, {}), (0, Vs.jsx)(PE, {}), (0, Vs.jsx)(CE, {}), (0, Vs.jsx)(mE, {})]
      })),
      DE = () => gE.featureFlags.useControllerSupport ? (0, Vs.jsx)(rE, {}) : null;
    var yE = Gs(10713),
      FE = Gs(11374);
    const zE = new Set(bn.k),
      OE = ss => `${FE.p}${(0,Ps.o)()}/${ss}`,
      IE = ss => {
        if (!(0, FE.l)(ss)) return null;
        const [ws, Gs] = ss.slice(FE.p.length).split("/");
        return (0, yE.h)(ws) && zE.has(Gs) ? (0, bn.h)(ws, Gs) : null
      };
    var eE = Gs(11383);
    const BE = () => {
        const {
          t: ss
        } = (0, ns.B)(), ws = (0, xs.B)(), {
          gameState: Gs,
          isUiHidden: us
        } = (0, bs.t)(["gameState", "isUiHidden"]), {
          hideButtonHints: cs,
          sneakMode: Es
        } = (0, Ps.u)(), [Ks, os] = (0, ts.useState)(eE.e);
        return (0, mn.i)(Sn.m, os), ws && !us && "inGame" === Gs && Ks ? (0, Vs.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!cs && (0, Vs.jsx)(zn, {
            glyph: (0, Zs.h)("toggle" === Es ? "sneak" : "sneakToggle")
          }), (0, Vs.jsx)("span", {
            children: ss("controller:gameplaySneaking")
          })]
        }) : null
      },
      HE = 12,
      TE = ss => {
        let {
          trigger: ws,
          className: Gs,
          children: us
        } = ss;
        const ns = (0, ts.useRef)(null);
        return (0, ts.useEffect)((() => {
          let ss = 0;
          const Gs = Os(ws, "y"),
            us = () => {
              ss = requestAnimationFrame(us);
              const cs = ns.current;
              if (!cs || null === ws || void 0 === ws || !ws.isConnected) return;
              const {
                left: Es,
                top: Ks
              } = function(ss, ws, Gs) {
                let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const cs = ss.left + ss.width / 2,
                  Es = Math.max(HE, Gs.width - HE - ws.width),
                  Ks = Math.min(Math.max(cs - ws.width / 2, HE), Es),
                  bs = Gs.height - us;
                let os = 0,
                  Zs = bs;
                if (ns) {
                  const ss = Math.max(0, ns.top),
                    us = Math.min(bs, ns.bottom);
                  us - ss >= Math.max(Gs.height / 2, ws.height + 24) && (os = ss, Zs = us)
                }
                const Us = ss.top + ss.height / 2 < (os + Zs) / 2 ? Zs - HE - ws.height : os + HE;
                return {
                  left: Ks,
                  top: Math.max(HE, Us)
                }
              }(ws.getBoundingClientRect(), {
                width: cs.offsetWidth,
                height: cs.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(fc)) || 0, null !== Gs && void 0 !== Gs && Gs.isConnected ? Gs.getBoundingClientRect() : null);
              cs.style.transform = `translate3d(${Math.round(Es)}px, ${Math.round(Ks)}px, 0)`, cs.style.visibility = "visible"
            };
          return us(), () => {
            cancelAnimationFrame(ss)
          }
        }), [ws]), (0, Vs.jsx)("div", {
          ref: ns,
          className: Gs,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: us
        })
      };
    var hE = Gs(1656),
      SE = Gs(11387),
      tE = Gs(1733),
      RE = Gs(3935),
      WE = Gs(11395),
      VE = Gs(11399);
    const LE = {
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
      pE = () => {
        const {
          t: ss
        } = (0, ns.B)(), ws = (0, xs.B)(), Gs = (0, SE.d)(), us = (0, vn.i)("_tasks"), cs = (0, vn.i)("_availableLeaderboards");
        if (!ws) return null;
        const Es = (ss => {
          let {
            hasShop: ws,
            hasTasksOrLeaderboards: Gs,
            canInvite: us
          } = ss;
          const ns = [];
          return ws && ns.push("shop"), Gs && ns.push("tasks"), us && ns.push("invite"), ns.push("leave"), ns
        })({
          hasShop: Gs,
          hasTasksOrLeaderboards: !(!us && !cs),
          canInvite: (0, RE.c)()
        });
        return (0, Vs.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Es.map((ws => {
            const {
              icon: Gs,
              labelKey: us
            } = LE[ws], ns = "leave" === ws ? tE.X : tE.h;
            return (0, Vs.jsx)(ns, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ss => {
                  switch (ss) {
                    case "shop":
                      return os.j.bo(VE.i), void bs.e.set({
                        openEverythingMenuName: bG.u.SHOP
                      });
                    case "tasks":
                      return void os.j.bo("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, RE.f)();
                    case "leave":
                      (0, WE.b)()
                  }
                })(ws)
              },
              children: (0, Vs.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Vs.jsx)(hE.e, {
                  name: Gs
                }), (0, Vs.jsx)("span", {
                  children: ss(us)
                })]
              })
            }, ws)
          }))
        })
      };
    var vE = Gs(2287);
    const YE = qs.A,
      aE = ["forward", "backward", "left", "right", "sprint"],
      fE = ss => ss.ctrlKey || ss.altKey || "Alt" === ss.key || "ArrowUp" === ss.key || "ArrowDown" === ss.key || "Tab" === ss.code || "/" === ss.key || "Slash" === ss.code;
    class NE {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(qs.$).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ss) {
        this.armed = ss
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || ws ? !ss.repeat && this.swallowedKeys.delete(ss.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ss.code),
          continues: !1
        } : "Escape" === ss.key || ss.repeat && !this.swallowedKeys.has(ss.code) ? {
          swallow: !1,
          continues: !1
        } : Gs ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ss.code), {
          swallow: !0,
          continues: (0, xs.h)(ss)
        })
      }
      onKeyUp(ss) {
        return this.swallowedKeys.delete(ss.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ns = (0, qs.s)(ss.values, this.previousHeld),
          cs = null === Gs ? -1 : (0, qs.o)(Gs),
          Es = cs >= 0 && ns[cs] && !this.previousHeld[cs],
          Ks = ns.some(((ss, ws) => ss && !this.previousHeld[ws] && ws !== cs)),
          bs = Math.hypot(ss.leftStick.x, ss.leftStick.y) >= YE,
          os = Math.hypot(ss.rightStick.x, ss.rightStick.y) >= YE,
          Zs = bs && !this.leftStickWasPressed || os && !this.rightStickWasPressed;
        this.previousHeld = ns, this.leftStickWasPressed = bs, this.rightStickWasPressed = os;
        let Us = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Us = !0);
        const Ps = !ws && Es && !us,
          xs = !Ps && this.armed && !ws && (Ks || Zs);
        return (Ps || xs) && (this.consumeNextFrame = !0, this.consumeAfterContinue = xs, Us = !0), {
          continues: xs,
          back: Ps,
          consumeHeld: Us
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const XE = new Set([...vE.j, ...vE.z]),
      AE = ss => ((ss, ws, Gs) => {
        const us = Object.keys(ws).filter((us => !Gs.has(us) && ws[us].includes(ss)));
        return us.length > 0 && us.every((ss => aE.includes(ss)))
      })(ss, vE.q, XE),
      dE = (ss, ws, Gs) => {
        const us = new NE,
          ns = ss => {
            if (!ss.isTrusted) return;
            const {
              swallow: Gs,
              continues: ns
            } = us.onKeyDown(ss, !(0, xs.G)(ss) || (0, un.g)() || (0, oG.j)(), AE(ss.code));
            Gs && (ss.stopImmediatePropagation(), fE(ss) && ss.preventDefault()), ns && ((0, xs.x)("keyboardMouse"), ws())
          },
          cs = ss => {
            ss.isTrusted && us.onKeyUp(ss) && (ss.stopImmediatePropagation(), fE(ss) && ss.preventDefault())
          },
          Ks = () => {
            us.forgetKeys()
          };
        window.addEventListener("keydown", ns, !0), window.addEventListener("keyup", cs, !0), window.addEventListener("blur", Ks);
        const bs = Es.e.onFrame((ss => {
            const ns = Us.d.getActiveConsumerName(),
              cs = Gs(),
              Es = cs ? (0, Zs.h)("menuBack") : null,
              Ks = null !== ns && "gameplay" !== ns,
              {
                continues: bs,
                back: os,
                consumeHeld: qs
              } = us.onPadFrame(ss, Ks, Es, (0, xs.n)(ss));
            if (qs) {
              const ss = (0, Ps.k)().swapSticks ? "right" : "left";
              Us.d.consumeAllHeld(us.consumeLeavesMoveStick() ? ss : null)
            }
            os ? null === cs || void 0 === cs || cs() : bs && ws()
          })),
          os = (0, un.i)(`pressToContinue:${ss}`, (() => us.blocksGameplay()));
        return {
          setArmed: ss => {
            us.setArmed(ss)
          },
          dispose: () => {
            window.removeEventListener("keydown", ns, !0), window.removeEventListener("keyup", cs, !0), window.removeEventListener("blur", Ks), bs(), os()
          }
        }
      };
    var iE = Gs(7275),
      sJ = Gs(5750),
      wJ = Gs(5450),
      GJ = Gs(10719);
    const uJ = ss => {
        let {
          text: ws
        } = ss;
        return (0, Vs.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: ws
        })
      },
      nJ = ss => {
        let {
          label: ws,
          hint: Gs,
          options: us,
          value: cs,
          onChange: Es
        } = ss;
        const {
          t: Ks
        } = (0, ns.B)();
        return (0, Vs.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Vs.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Vs.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Vs.jsx)("div", {
                className: "SliderText",
                children: ws
              }), Gs && (0, Vs.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Gs
              })]
            }), (0, Vs.jsx)(wJ.b, {
              options: us.map((ss => ({
                label: "label" in ss ? ss.label : Ks(ss.labelKey),
                value: ss.value
              }))),
              value: cs,
              onChange: ss => {
                Es(ss.value)
              }
            })]
          })
        })
      },
      cJ = ss => {
        let {
          settingKey: ws,
          label: Gs,
          range: us,
          format: ns
        } = ss;
        const cs = (0, Ps.u)();
        return (0, Vs.jsx)(iE.k, {
          name: Gs,
          min: us.min,
          max: us.max,
          step: us.step,
          padStep: us.step,
          initValue: cs[ws],
          format: ns,
          onChange: ss => {
            (0, Ps.q)({
              [ws]: (0, GJ.u)(ss, us)
            })
          }
        })
      };
    var EJ = Gs(11403),
      JJ = Gs(11411);
    const KJ = ss => ss instanceof DOMException && ("SecurityError" === ss.name || "NotAllowedError" === ss.name),
      jJ = ss => {
        const [ws] = [...ss.controllers].sort(((ss, ws) => JJ.t[ss] - JJ.t[ws]));
        return JJ.p[ws]
      },
      bJ = ss => {
        (0, EJ.c)().allowPhoneMotion().catch((ws => {
          ss && KJ(ws) ? ss() : console.warn("Could not enable the motion sensor", ws)
        }))
      },
      oJ = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      ZJ = ss => {
        let {
          status: ws
        } = ss;
        const {
          t: Gs
        } = (0, ns.B)(), [us, cs] = (0, ts.useState)(null), Es = `${ws.controllers.join(",")}|${ws.phoneMotion}`;
        (0, ts.useEffect)((() => {
          cs(null)
        }), [Es]);
        const Ks = () => {
          (0, EJ.c)().connectController().then((ss => {
            cs(ss > 0 ? "openFailed" : null)
          })).catch((ss => {
            KJ(ss) ? cs("needsClick") : console.warn("Could not connect motion controller", ss)
          }))
        };
        if (ws.hidSupported) {
          let ss = Gs("controller:settingsGyroConnectHint");
          return "needsClick" === us ? ss = Gs("controller:settingsGyroConnectNeedsClick") : "openFailed" === us ? ss = Gs("controller:settingsGyroOpenFailed") : ws.controllers.length > 0 && (ss = Gs("controller:settingsGyroConnected", {
            name: jJ(ws)
          })), (0, Vs.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Vs.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Vs.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ss
              }), (0, Vs.jsx)(tE.h, {
                onClick: Ks,
                children: Gs("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === ws.phoneMotion) return (0, Vs.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Vs.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === us && (0, Vs.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Gs("controller:settingsGyroAllowNeedsTap")
            }), (0, Vs.jsx)(tE.h, {
              onClick: () => {
                bJ((() => {
                  cs("needsTap")
                }))
              },
              children: Gs("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const bs = oJ[ws.phoneMotion];
        return bs ? (0, Vs.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Gs(bs)
        }) : null
      },
      UJ = () => {
        const {
          t: ss
        } = (0, ns.B)(), ws = (0, Ps.u)(), Gs = (0, EJ.f)(), us = (0, xs.C)(), cs = !Gs.hidSupported && Gs.phoneSupported && !Gs.padConnected, Es = (Gs.hidSupported || Gs.phoneSupported) && !cs, Ks = (0, Zs.h)("pause");
        return (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)(uJ, {
            text: ss("controller:settingsGyro")
          }), cs && (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroPhoneNeedsController")
          }), !Es && !cs && (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss(Gs.hidBlocked || Gs.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Es && (0, Vs.jsx)(iE.d, {
            label: ss(Gs.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: ws.gyroAiming,
            onClick: ss => {
              var ws, Gs;
              (0, Ps.q)({
                gyroAiming: ss
              });
              const us = null === (ws = null === (Gs = navigator.userActivation) || void 0 === Gs ? void 0 : Gs.isActive) || void 0 === ws || ws;
              if (!ss || !us) return;
              const ns = (0, EJ.c)(),
                cs = ns.getStatus();
              cs.hidSupported ? ns.connectControllerIfNoneGranted().catch((ss => {
                console.warn("Motion controller picker unavailable", ss)
              })) : "needsPermission" === cs.phoneMotion && bJ()
            },
            circleInfoText: ss(Gs.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Es && Gs.hidSupported && (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroSteamHint")
          }), Es && ws.gyroAiming && (0, Vs.jsxs)(Vs.Fragment, {
            children: [(0, Vs.jsx)(ZJ, {
              status: Gs
            }), (0, Vs.jsx)(cJ, {
              settingKey: "gyroSensitivity",
              label: ss("controller:settingsGyroSensitivity"),
              range: GJ.J,
              format: GJ.E
            }), (0, Vs.jsx)(nJ, {
              label: ss("controller:settingsGyroActivation"),
              hint: "aiming" === ws.gyroActivation && (0, Vs.jsx)(sJ.e, {
                text: ss("controller:settingsGyroAimingHint", {
                  button: sJ.f
                }),
                glyph: (0, Zs.h)("use")
              }),
              options: GJ.I,
              value: ws.gyroActivation,
              onChange: ss => {
                (0, Ps.q)({
                  gyroActivation: ss
                })
              }
            }), "button" === ws.gyroActivation && (0, Vs.jsx)(nJ, {
              label: ss("controller:settingsGyroButton"),
              hint: ss("controller:settingsGyroButtonHint"),
              options: GJ.p.filter((ss => ss !== Ks || ss === ws.gyroButton)).map((ss => ({
                label: Fn(us, ss),
                value: ss
              }))),
              value: ws.gyroButton,
              onChange: ss => {
                (0, Ps.q)({
                  gyroButton: ss
                })
              }
            })]
          })]
        })
      };
    var PJ = Gs(1945);
    const xJ = () => {
      const {
        t: ss
      } = (0, ns.B)(), ws = (0, Ps.u)(), Gs = (0, xs.C)();
      return (0, Vs.jsxs)(Vs.Fragment, {
        children: [(0, Vs.jsx)(uJ, {
          text: ss("controller:settingsAccessibility")
        }), (0, Vs.jsx)(iE.d, {
          label: ss("controller:settingsSwapConfirmBack"),
          checked: (0, Zs.H)(ws.swapConfirmBack, Gs),
          onClick: ss => {
            (0, Ps.q)({
              swapConfirmBack: ss === (0, Zs.H)(null, Gs) ? null : ss
            }), PJ.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ss("controller:settingsSwapConfirmBackInfo")
        }), (0, Vs.jsx)(nJ, {
          label: ss("controller:settingsButtonRepeat"),
          hint: ss("controller:settingsButtonRepeatHint"),
          options: GJ.m,
          value: ws.buttonRepeat,
          onChange: ss => {
            (0, Ps.q)({
              buttonRepeat: ss
            })
          }
        }), (0, Vs.jsx)(nJ, {
          label: ss("controller:settingsTapHoldTime"),
          hint: ss("controller:settingsTapHoldTimeHint"),
          options: GJ.ob,
          value: ws.tapHoldTime,
          onChange: ss => {
            (0, Ps.q)({
              tapHoldTime: ss
            })
          }
        }), (0, Vs.jsx)(nJ, {
          label: ss("controller:settingsEmoteButton"),
          hint: ss("wheel" === ws.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: GJ.z,
          value: ws.emoteButton,
          onChange: ss => {
            (0, Ps.q)({
              emoteButton: ss
            })
          }
        }), (0, Vs.jsx)(nJ, {
          label: ss("controller:settingsAttackMode"),
          hint: ss("toggle" === ws.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: GJ.j,
          value: ws.attackMode,
          onChange: ss => {
            (0, Ps.q)({
              attackMode: ss
            })
          }
        }), (0, Vs.jsx)(iE.d, {
          label: ss("controller:settingsLargePointer"),
          checked: ws.largePointer,
          onClick: ss => {
            (0, Ps.q)({
              largePointer: ss
            })
          },
          circleInfoText: ss("controller:settingsLargePointerInfo")
        })]
      })
    };
    var qJ = Gs(11414);
    const kJ = new class {
        constructor(ss) {
          this.router = ss, this.current = null
        }
        claim(ss, ws) {
          const Gs = this.current;
          Gs && (this.current = null, Gs.release(), Gs.onTakenOver());
          const us = this.router.register({
              ...ss,
              name: "capture"
            }),
            ns = {
              release: us,
              onTakenOver: ws
            };
          return this.current = ns, () => {
            this.current === ns && (this.current = null), us()
          }
        }
      }(Us.d),
      QJ = ss => {
        (0, ts.useEffect)((() => {
          if (!ss) return;
          const ws = ss();
          let Gs = !1;
          const us = () => {
              Gs || (Gs = !0, ws.onEnd())
            },
            ns = kJ.claim({
              isActive: () => !Gs,
              onFrame: ss => {
                ws.onFrame(ss, us)
              }
            }, us),
            cs = void 0 === ws.timeoutMs ? void 0 : window.setTimeout(us, ws.timeoutMs),
            Es = ss => {
              "Escape" === ss.key && (ss.preventDefault(), ss.stopPropagation(), us())
            };
          return window.addEventListener("keydown", Es, !0), () => {
            Gs = !0, ns(), window.clearTimeout(cs), window.removeEventListener("keydown", Es, !0)
          }
        }), [ss])
      },
      MJ = ss => {
        let {
          row: ws,
          capturing: Gs,
          onCapture: us,
          holdFillRef: cs,
          onRebind: Es,
          swapped: Ks
        } = ss;
        const {
          t: bs
        } = (0, ns.B)();
        if ("fixed" === ws.kind) return (0, Vs.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Vs.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Vs.jsx)("div", {
              className: "ControlName",
              children: bs(ws.labelKey)
            }), (0, Vs.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Vs.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Vs.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Vs.jsx)(zn, {
                    glyph: "move" === ws.stick ? (0, Zs.s)() : (0, Zs.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: os
        } = ws, Us = (0, Zs.h)(os), Ps = (0, Zs.l)(os), xs = Us !== Ps && (0, Zs.b)(os, Ps);
        return (0, Vs.jsxs)("div", {
          className: Ws()("ControlRow PadControlRow", {
            Capturing: Gs
          }),
          children: [(0, Vs.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Vs.jsx)("div", {
              className: "ControlName",
              children: bs(GJ.f[os])
            }), (0, Vs.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Gs && (0, Vs.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Vs.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    us(os)
                  },
                  children: (0, Vs.jsx)(zn, {
                    glyph: Us
                  })
                }), xs && (0, Vs.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: bs("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Es(os, Ps)
                  },
                  children: (0, Vs.jsx)(hE.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), Gs && (0, Vs.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Vs.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Vs.jsx)("span", {
                    children: bs("controller:settingsCapturePrompt")
                  }), (0, Vs.jsx)("div", {
                    ref: cs,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Vs.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    us(null)
                  },
                  children: "\xd7"
                })]
              }), Gs && (0, Vs.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Vs.jsx)(sJ.e, {
                  text: bs((0, Zs.b)(os, (0, Zs.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: sJ.f
                  }),
                  glyph: (0, Zs.h)("menuBack")
                })
              })]
            })]
          }), Ks.map((ss => (0, Vs.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Vs.jsx)(sJ.e, {
              text: bs("controller:settingsSwapNotice", {
                action: bs(GJ.f[ss]),
                button: sJ.f
              }),
              glyph: (0, Zs.h)(ss)
            })
          }, ss))), Gs && (0, Vs.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${GJ.r}ms`
            }
          })]
        })
      },
      lJ = [],
      CJ = ss => {
        let {
          layoutSetting: ws
        } = ss;
        const {
          t: Gs
        } = (0, ns.B)(), us = (0, Ps.u)();
        (0, xs.C)();
        const cs = (0, ts.useRef)(null),
          [Es, Ks] = (0, ts.useState)(null),
          bs = (0, ts.useCallback)(((ss, ws) => {
            const Gs = (0, Ps.k)().bindings;
            (0, Zs.B)(ss, ws);
            const us = (0, Zs.t)(Gs, ss);
            Ks(us.length > 0 ? {
              action: ss,
              swapped: us
            } : null)
          }), []),
          [os, ks] = ((ss, ws) => {
            const [Gs, us] = (0, ts.useState)(null), ns = (0, ts.useMemo)((() => Gs ? () => {
              const ns = (0, Zs.h)("menuBack"),
                cs = new GJ.d(ns, (0, Zs.h)("menuConfirm"), (ss => (0, Zs.b)(Gs, ss)));
              return {
                onFrame: (us, Es) => {
                  var Ks;
                  const bs = us.frame.timestampMs,
                    os = cs.update({
                      ...us,
                      isDown: ss => (0, qs.L)(us.frame.values, ss)
                    }, bs);
                  null === (Ks = ss.current) || void 0 === Ks || Ks.style.setProperty("width", 100 * cs.getBindHoldProgress(bs) + "%"), os && ("bind" === os.kind ? (Us.d.consumeButton(os.button), ws(Gs, os.button)) : Us.d.consumeButton(ns), Es())
                },
                onEnd: () => {
                  us(null)
                },
                timeoutMs: GJ.r
              }
            } : null), [Gs, ss, ws]);
            return QJ(ns), [Gs, us]
          })(cs, bs),
          Qs = ss => {
            ss && Ks(null), ks(ss)
          };
        (0, ts.useEffect)((() => {
          if (!Es) return;
          const ss = window.setTimeout((() => {
            Ks(null)
          }), GJ.kb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [Es]);
        const Ms = !us.swapSticks && 0 === Object.keys(us.bindings).length;
        return (0, Vs.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Vs.jsx)("div", {
            className: "SliderText",
            children: Gs("controller:settingsRemap")
          }), (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Gs("controller:settingsRemapHint")
          }), (0, Vs.jsx)(tE.X, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Ms,
            onClick: () => {
              Qs(null), Ks(null), (0, Zs.F)()
            },
            children: Gs("controller:settingsResetAll")
          }), ws, GJ.gb.map(((ss, ws) => (0, Vs.jsx)(qJ.c, {
            title: Gs(ss.titleKey),
            defaultOpen: 0 === ws,
            children: ss.rows.map((ss => (0, Vs.jsx)(MJ, {
              row: ss,
              capturing: "action" === ss.kind && ss.action === os,
              onCapture: Qs,
              holdFillRef: cs,
              onRebind: bs,
              swapped: "action" === ss.kind && (null === Es || void 0 === Es ? void 0 : Es.action) === ss.action ? Es.swapped : lJ
            }, "action" === ss.kind ? ss.action : ss.labelKey)))
          }, ss.titleKey)))]
        })
      },
      mJ = ss => {
        let {
          deadzone: ws,
          dotRef: Gs,
          labelKey: us
        } = ss;
        const {
          t: cs
        } = (0, ns.B)();
        return (0, Vs.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Vs.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Vs.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * ws + "%",
                height: 100 * ws + "%"
              }
            }), (0, Vs.jsx)("div", {
              ref: Gs,
              className: "ControllerTesterDot"
            })]
          }), (0, Vs.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: cs(us)
          })]
        })
      },
      gJ = (ss, ws, Gs, us) => {
        var ns;
        ss && (ss.style.left = 50 + 50 * Math.max(-1, Math.min(1, ws.x)) + "%", ss.style.top = 50 + 50 * Math.max(-1, Math.min(1, ws.y)) + "%", null === (ns = ss.parentElement) || void 0 === ns || ns.classList.toggle("Active", us || Math.hypot(ws.x, ws.y) > Gs))
      },
      rJ = ss => {
        const ws = {
            deadzone: ss.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Gs = {
            deadzone: ss.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ss.swapSticks ? {
          left: Gs,
          right: ws
        } : {
          left: ws,
          right: Gs
        }
      },
      DJ = () => {
        const {
          t: ss
        } = (0, ns.B)(), ws = (() => {
          const [ss, ws] = (0, ts.useState)((() => Es.e.getActivePad()));
          return (0, mn.i)(Es.c, (() => {
            ws(Es.e.getActivePad())
          })), ss
        })(), Gs = rJ((0, Ps.u)()), us = (0, ts.useRef)(null), cs = (0, ts.useRef)(null), Ks = (0, ts.useRef)([]), bs = (0, ts.useRef)(null), os = (0, ts.useRef)(null), [xs, ks] = (ss => {
          const [ws, Gs] = (0, ts.useState)(!1), us = (0, ts.useMemo)((() => ws ? () => {
            const ws = (0, Zs.h)("menuBack"),
              us = new GJ.e;
            return {
              onFrame: (Gs, ns) => {
                var cs;
                const Es = us.update({
                  pressed: Gs.wasPressed(ws),
                  held: Gs.isHeld(ws)
                }, Gs.frame.timestampMs);
                null === (cs = ss.current) || void 0 === cs || cs.style.setProperty("width", 100 * Es + "%"), Es >= 1 && (Us.d.consumeButton(ws), ns())
              },
              onEnd: () => {
                Gs(!1)
              }
            }
          } : null), [ws, ss]);
          return QJ(us), [ws, Gs]
        })(cs);
        (0, ts.useEffect)((() => {
          const ss = ss => {
            for (const Gs of qs.ab) {
              const ws = (0, qs.o)(Gs),
                us = Ks.current[ws];
              if (!us) continue;
              const ns = ss.values[ws];
              us.classList.toggle("Pressed", ns >= qs.A), (0, qs.P)(ws) && us.style.setProperty("--trigger-fill", `${Math.round(100*ns)}%`)
            }
            const ws = rJ((0, Ps.k)());
            gJ(bs.current, ss.leftStick, ws.left.deadzone, ss.values[(0, qs.o)("LS")] >= qs.A), gJ(os.current, ss.rightStick, ws.right.deadzone, ss.values[(0, qs.o)("RS")] >= qs.A)
          };
          return ws || ss((0, qs.y)()), Es.e.onFrame(ss)
        }), [ws]), (0, ts.useEffect)((() => {
          ws || ks(!1)
        }), [ws, ks]), (0, ts.useEffect)((() => {
          var ss;
          xs && (null === (ss = us.current) || void 0 === ss || ss.scrollIntoView({
            block: "nearest"
          }))
        }), [xs]);
        const Qs = GJ.bb.find((ss => ss.value === (null === ws || void 0 === ws ? void 0 : ws.family)));
        return (0, Vs.jsxs)("div", {
          ref: us,
          className: Ws()("SettingBox ControllerTester", {
            Testing: xs
          }),
          children: [(0, Vs.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Vs.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [ws && (0, Vs.jsx)("div", {
                children: ss("controller:settingsTesterFamily", {
                  family: Qs ? ss(Qs.labelKey) : ws.family
                })
              }), ws && (0, Vs.jsx)("div", {
                className: "ControllerTesterPadId",
                children: ws.id
              }), !ws && (0, Vs.jsx)("div", {
                children: ss("controller:settingsTesterNoPad")
              })]
            }), (ws || xs) && (0, Vs.jsx)(tE.h, {
              className: "ControllerTesterToggle",
              onClick: () => {
                ks(!xs)
              },
              children: ss(xs ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), ws && !xs && (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsTesterHint")
          }), xs && (0, Vs.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Vs.jsx)(sJ.e, {
              text: ss("controller:settingsTesterTesting", {
                button: sJ.f
              }),
              glyph: (0, Zs.h)("menuBack")
            }), (0, Vs.jsx)("div", {
              ref: cs,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Vs.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Vs.jsx)(mJ, {
              deadzone: Gs.left.deadzone,
              dotRef: bs,
              labelKey: Gs.left.labelKey
            }), (0, Vs.jsx)("div", {
              className: "ControllerTesterButtons",
              children: qs.ab.map((ss => {
                const Gs = (0, qs.o)(ss);
                return (0, Vs.jsx)("div", {
                  ref: ss => {
                    Ks.current[Gs] = ss
                  },
                  className: (0, qs.P)(Gs) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Vs.jsx)(zn, {
                    glyph: ss,
                    family: null === ws || void 0 === ws ? void 0 : ws.family
                  })
                }, ss)
              }))
            }), (0, Vs.jsx)(mJ, {
              deadzone: Gs.right.deadzone,
              dotRef: os,
              labelKey: Gs.right.labelKey
            })]
          })]
        })
      },
      yJ = (0, ts.memo)((function() {
        const {
          t: ss
        } = (0, ns.B)(), ws = (0, Ps.u)(), [Gs, us] = (0, ts.useState)(!1);
        return (0, ts.useEffect)((() => {
          if (!Gs) return;
          const ss = window.setTimeout((() => {
            us(!1)
          }), GJ.kb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [Gs]), (0, Vs.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Vs.jsx)(uJ, {
            text: ss("controller:settingsLook")
          }), (0, Vs.jsx)(cJ, {
            settingKey: "lookSensitivityX",
            label: ss("controller:settingsLookSensitivityX"),
            range: GJ.ib,
            format: GJ.G
          }), (0, Vs.jsx)(cJ, {
            settingKey: "lookSensitivityY",
            label: ss("controller:settingsLookSensitivityY"),
            range: GJ.ib,
            format: GJ.G
          }), (0, Vs.jsx)(cJ, {
            settingKey: "aimLookSensitivity",
            label: ss("controller:settingsAimLookSensitivity"),
            range: GJ.i,
            format: GJ.G
          }), (0, Vs.jsx)(nJ, {
            label: ss("controller:settingsLookCurve"),
            hint: ss("controller:settingsLookCurveHint"),
            options: GJ.W,
            value: ws.lookCurve,
            onChange: ss => {
              (0, Ps.q)({
                lookCurve: ss
              })
            }
          }), (0, Vs.jsx)(iE.d, {
            label: ss("controller:settingsInvertLookX"),
            checked: ws.invertLookX,
            onClick: ss => {
              (0, Ps.q)({
                invertLookX: ss
              })
            }
          }), (0, Vs.jsx)(iE.d, {
            label: ss("controller:settingsInvertLookY"),
            checked: ws.invertLookY,
            onClick: ss => {
              (0, Ps.q)({
                invertLookY: ss
              })
            }
          }), (0, Vs.jsx)(cJ, {
            settingKey: "lookDeadzone",
            label: ss("controller:settingsLookDeadzone"),
            range: GJ.y,
            format: GJ.D
          }), (0, Vs.jsx)(UJ, {}), (0, Vs.jsx)(uJ, {
            text: ss("controller:settingsMovement")
          }), (0, Vs.jsx)(cJ, {
            settingKey: "moveDeadzone",
            label: ss("controller:settingsMoveDeadzone"),
            range: GJ.y,
            format: GJ.D
          }), (0, Vs.jsx)(iE.d, {
            label: ss("controller:settingsAutoSprint"),
            checked: ws.autoSprint,
            onClick: ss => {
              (0, Ps.q)({
                autoSprint: ss
              })
            },
            circleInfoText: ss("controller:settingsAutoSprintInfo")
          }), (0, Vs.jsx)(nJ, {
            label: ss("controller:settingsSneak"),
            options: GJ.jb,
            value: ws.sneakMode,
            onChange: ss => {
              (0, Ps.q)({
                sneakMode: ss
              })
            }
          }), (0, Vs.jsx)(uJ, {
            text: ss("controller:settingsButtons")
          }), (0, Vs.jsx)(nJ, {
            label: ss("controller:settingsPromptFamily"),
            options: GJ.bb,
            value: ws.promptFamily,
            onChange: ss => {
              (0, Ps.q)({
                promptFamily: ss
              })
            }
          }), (0, Vs.jsx)(iE.d, {
            label: ss("controller:settingsHideButtonHints"),
            checked: ws.hideButtonHints,
            onClick: ss => {
              (0, Ps.q)({
                hideButtonHints: ss
              })
            }
          }), (0, Vs.jsx)(iE.d, {
            label: ss("controller:settingsVibration"),
            checked: ws.vibration,
            onClick: ss => {
              (0, Ps.q)({
                vibration: ss
              }), ss && jn("preview")
            }
          }), (0, Vs.jsx)(cJ, {
            settingKey: "cursorSpeed",
            label: ss("controller:settingsCursorSpeed"),
            range: GJ.v,
            format: GJ.G
          }), (0, Vs.jsx)(iE.d, {
            label: ss("controller:settingsCursorMagnetism"),
            checked: ws.cursorMagnetism,
            onClick: ss => {
              (0, Ps.q)({
                cursorMagnetism: ss
              })
            }
          }), (0, Vs.jsx)(iE.d, {
            label: ss("controller:settingsMenuBackToCategories"),
            checked: ws.menuBackToCategories,
            onClick: ss => {
              (0, Ps.q)({
                menuBackToCategories: ss
              })
            }
          }), (0, Vs.jsx)(CJ, {
            layoutSetting: (0, Vs.jsxs)(Vs.Fragment, {
              children: [Zs.e.map((Gs => (0, Vs.jsx)(iE.d, {
                label: ss(GJ.O[Gs]),
                checked: (0, Zs.y)(Gs, ws),
                onClick: ss => {
                  us(!(0, Zs.J)(Gs, ss))
                }
              }, Gs))), Gs && (0, Vs.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ss("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Vs.jsx)(xJ, {}), (0, Vs.jsx)(uJ, {
            text: ss("controller:settingsAlternatives")
          }), (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsAlternativesHint")
          }), (0, Vs.jsx)(nJ, {
            label: ss("controller:settingsMenuNavigation"),
            hint: ss("controller:settingsMenuNavigationHint"),
            options: GJ._,
            value: ws.menuNavigation,
            onChange: ss => {
              (0, Ps.q)({
                menuNavigation: ss
              })
            }
          }), (0, Vs.jsx)(nJ, {
            label: ss("controller:settingsInventoryNavigation"),
            hint: ss("controller:settingsInventoryNavigationHint"),
            options: GJ.K,
            value: ws.inventoryNavigation,
            onChange: ss => {
              (0, Ps.q)({
                inventoryNavigation: ss
              })
            }
          }), (0, Vs.jsx)(nJ, {
            label: ss("controller:settingsQuickChat"),
            hint: ss("controller:settingsQuickChatHint"),
            options: GJ.fb,
            value: ws.quickChat,
            onChange: ss => {
              (0, Ps.q)({
                quickChat: ss
              })
            }
          }), (0, Vs.jsx)(nJ, {
            label: ss("controller:settingsLeaderboardButton"),
            hint: ss("controller:settingsLeaderboardButtonHint"),
            options: GJ.S,
            value: ws.leaderboardButton,
            onChange: ss => {
              (0, Ps.q)({
                leaderboardButton: ss
              })
            }
          }), (0, Vs.jsx)(uJ, {
            text: ss("controller:settingsTester")
          }), (0, Vs.jsx)(DJ, {})]
        })
      }));
    (0, ns.e)(us);
    for (const eJ of (0, cs.n)()) eJ.connected ? Es.e.handleConnectionEvent(eJ) : Es.e.handleDisconnectionEvent(eJ);
    const FJ = () => null !== Es.e.getActivePad(),
      zJ = () => JG.getState(),
      OJ = () => JG.isSteppingSlots(),
      IJ = (ss, ws) => {
        const Gs = Gn.getFocused();
        Gn.isActive() && Gs && ss.contains(Gs) && Gn.setFocus(ws, {
          scroll: !1
        })
      }
  },
  10680: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      e: () => os
    });
    var us = Gs(1707),
      ns = Gs(1702);
    const cs = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Es = "28de",
      Ks = new Set(["1205"]),
      bs = (ss, ws) => {
        const Gs = (0, us.d)(ss);
        if ((null === Gs || void 0 === Gs ? void 0 : Gs.vendor) === Es) return Ks.has(Gs.product) ? "steamdeck" : "xbox";
        if (Gs && cs[Gs.vendor]) return cs[Gs.vendor];
        if ((0, ns.d)(ss)) return "nintendo";
        const bs = `${ss} ${null!==ws&&void 0!==ws?ws:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(bs) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(bs) ? "nintendo" : /steam deck/.test(bs) ? "steamdeck" : "xbox"
      },
      os = ss => {
        var ws;
        return (null === (ws = (0, us.d)(ss)) || void 0 === ws ? void 0 : ws.vendor) === Es
      }
  },
  10727: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os,
      e: () => Ks
    });
    var us = Gs(10674);
    const ns = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      cs = new Set(["capture", "gameplay"]),
      Es = ["Up", "Down", "Left", "Right"],
      Ks = ss => Es.includes(ss),
      bs = .25;
    const os = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(us.$).fill(!1), this.previousHeld = new Array(us.$).fill(!1), this.consumedButtons = new Array(us.$).fill(!1), this.suppressedReleases = new Array(us.$).fill(!1), this.wakeOwned = new Array(us.$).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, us.y)()
      }
      register(ss) {
        return this.consumers.has(ss.name) && console.warn(`Controller consumer "${ss.name}" registered twice; the newer one replaces it.`), this.consumers.set(ss.name, ss), () => {
          var ws;
          this.consumers.get(ss.name) === ss && (this.activeName === ss.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (ws = this.peek) || void 0 === ws ? void 0 : ws.over) === ss.name && (this.peek = null), this.consumers.delete(ss.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ss) {
        return this.held[(0, us.o)(ss)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(us.$).fill(!1), this.previousHeld = new Array(us.$).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, us.y)()
      }
      dispatch(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ss, this.previousHeld = this.held, this.held = (0, us.s)(ss.values, this.previousHeld);
        for (let cs = 0; cs < us.$; cs++) this.suppressedReleases[cs] = !this.held[cs] && this.consumedButtons[cs], this.held[cs] || (this.consumedButtons[cs] = !1), this.wakeOwned[cs] && (this.held[cs] ? (this.consumedButtons[cs] = !0, this.wakeOwned[cs] = !1) : ss.values[cs] < us.X && (this.wakeOwned[cs] = !1));
        Math.hypot(ss.leftStick.x, ss.leftStick.y) < bs && (this.leftStickConsumed = !1), Math.hypot(ss.rightStick.x, ss.rightStick.y) < bs && (this.rightStickConsumed = !1);
        const ns = this.pickActive();
        if ((null === ns || void 0 === ns ? void 0 : ns.name) !== this.activeName) {
          var Es, Ks, os, Zs, Us, Ps;
          const ss = this.activeName,
            ws = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Gs = null !== (Es = null === ns || void 0 === ns || null === (Ks = ns.peek) || void 0 === Ks ? void 0 : Ks.call(ns)) && void 0 !== Es ? Es : null,
            cs = null === ss && !!Gs && !(null === (os = this.consumers.get(Gs.over)) || void 0 === os || !os.onPeekFrame),
            bs = Gs && (Gs.over === ss || cs) ? Gs : null,
            xs = null !== this.peek && this.peek.over === (null === ns || void 0 === ns ? void 0 : ns.name) ? this.peek : null;
          this.deactivateCurrent(null !== bs, null !== xs), this.activeName = null !== (Zs = null === ns || void 0 === ns ? void 0 : ns.name) && void 0 !== Zs ? Zs : null, null === ss || this.handOffPending || this.consumeAllHeld();
          const qs = null === (Us = null !== bs && void 0 !== bs ? bs : xs) || void 0 === Us ? void 0 : Us.stick;
          "left" === qs && ws.left ? this.leftStickConsumed = !1 : "right" === qs && ws.right && (this.rightStickConsumed = !1), this.peek = bs, ns || null === ss ? ns && (null === (Ps = this.idleResume) || void 0 === Ps ? void 0 : Ps.name) === ns.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ss,
            left: ws.left && this.leftStickConsumed,
            right: ws.right && this.rightStickConsumed
          }, ns && (this.idleResume = null);
          for (let ns = 0; ns < us.$; ns++) this.previousHeld[ns] && !this.held[ns] && (this.suppressedReleases[ns] = !0)
        }
        var xs, qs;
        (this.handOffPending = !1, ns) && (Gs && !cs.has(ns.name) && this.consumeWakePress(ns), ns.onFrame(this.buildInput(ss, ws, Gs)), this.peek && (null === (xs = this.consumers.get(this.peek.over)) || void 0 === xs || null === (qs = xs.onPeekFrame) || void 0 === qs || qs.call(xs, this.buildInput(ss, ws, !1, this.peek.stick))))
      }
      consumeWakePress(ss) {
        for (let ns = 0; ns < us.$; ns++) {
          var ws, Gs;
          const cs = us.ab[ns];
          (null !== (ws = null === (Gs = ss.wakePressActs) || void 0 === Gs ? void 0 : Gs.call(ss, cs)) && void 0 !== ws ? ws : Es.includes(cs)) || (this.held[ns] ? this.consumedButtons[ns] = !0 : this.lastFrame.values[ns] >= us.T && (this.wakeOwned[ns] = !0))
        }
      }
      pickActive() {
        for (const ss of ns) {
          const ws = this.consumers.get(ss);
          if (ws && ws.isActive()) return ws
        }
        return null
      }
      deactivateCurrent() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Gs, us, ns, cs;
        this.activeName && (null === (Gs = this.consumers.get(this.activeName)) || void 0 === Gs || null === (us = Gs.onDeactivate) || void 0 === us || us.call(Gs, ss));
        this.peek && !ws && (null === (ns = this.consumers.get(this.peek.over)) || void 0 === ns || null === (cs = ns.onDeactivate) || void 0 === cs || cs.call(ns, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let ns = 0; ns < us.$; ns++) this.held[ns] && (this.consumedButtons[ns] = !0);
        const {
          leftStick: ws,
          rightStick: Gs
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ss && (this.leftStickConsumed || Math.hypot(ws.x, ws.y) >= bs), this.rightStickConsumed = "right" !== ss && (this.rightStickConsumed || Math.hypot(Gs.x, Gs.y) >= bs)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ss) {
        const ws = (0, us.o)(ss);
        this.held[ws] && (this.consumedButtons[ws] = !0)
      }
      buildInput(ss, ws, Gs, ns) {
        const cs = this.held,
          Es = this.previousHeld,
          Ks = ns ? new Array(us.$).fill(!0) : [...this.consumedButtons],
          bs = ns ? Ks : [...this.suppressedReleases],
          os = !this.leftStickConsumed && (!ns || "left" === ns),
          Zs = !this.rightStickConsumed && (!ns || "right" === ns);
        return {
          frame: ss,
          dtMs: ws,
          isHeld: ss => {
            const ws = (0, us.o)(ss);
            return cs[ws] && !Ks[ws]
          },
          wasPressed: ss => {
            const ws = (0, us.o)(ss);
            return cs[ws] && !Es[ws] && !Ks[ws]
          },
          wasReleased: ss => {
            const ws = (0, us.o)(ss);
            return !cs[ws] && Es[ws] && !bs[ws]
          },
          value: ws => {
            const Gs = (0, us.o)(ws);
            return Ks[Gs] ? 0 : ss.values[Gs]
          },
          leftStick: os ? ss.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Zs ? ss.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Gs
        }
      }
    }
  },
  10710: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps.h,
      i: () => Ps.l,
      k: () => Os,
      o: () => Is,
      q: () => es,
      u: () => Bs
    });
    var us = Gs(67),
      ns = Gs(1048),
      cs = Gs(25),
      Es = Gs(1730),
      Ks = Gs(41),
      bs = Gs(10713),
      os = Gs(10674),
      Zs = Gs(10708),
      Us = Gs(10667),
      Ps = Gs(2307),
      xs = Gs(10719);
    const qs = {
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
      ks = "controllerSettings",
      Qs = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Ms = ["auto", ...bs.e],
      ls = ss => ws => "number" === typeof ws && Number.isFinite(ws) ? (0, xs.u)(ws, ss) : void 0,
      Cs = ss => "boolean" === typeof ss ? ss : void 0,
      ms = ss => ws => (0, ns.j)(ss, ws) ? ws : void 0,
      gs = {
        lookSensitivityX: ls(xs.ib),
        lookSensitivityY: ls(xs.ib),
        aimLookSensitivity: ls(xs.i),
        invertLookX: Cs,
        invertLookY: Cs,
        lookCurve: ms(os.S),
        lookDeadzone: ls(xs.y),
        moveDeadzone: ls(xs.y),
        swapSticks: Cs,
        autoSprint: Cs,
        sneakMode: ms(["toggle", "hold"]),
        tapHoldTime: ms(["short", "medium", "long"]),
        attackMode: ms(["hold", "toggle"]),
        promptFamily: ms(Ms),
        hideButtonHints: Cs,
        vibration: Cs,
        cursorSpeed: ls(xs.v),
        cursorMagnetism: Cs,
        buttonRepeat: ms(os.r),
        largePointer: Cs,
        menuBackToCategories: Cs,
        swapConfirmBack: Cs,
        menuNavigation: ms(["hybrid", "focus", "cursor"]),
        inventoryNavigation: ms(["hybrid", "slot", "cursor"]),
        quickChat: ms(["wheel", "off"]),
        leaderboardButton: ms(["shop", "leaderboard"]),
        gyroAiming: Cs,
        gyroSensitivity: ls(xs.J),
        gyroActivation: ms(["always", "aiming", "button"]),
        gyroButton: ms(os.ab),
        emoteButton: ms(["tapHold", "wheel"])
      },
      rs = [{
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
      Ds = ss => {
        const ws = {};
        if ("object" !== typeof ss || null === ss) return ws;
        for (const [Gs, us] of Object.entries(ss)) Object.prototype.hasOwnProperty.call(Zs.j, Gs) && (0, ns.j)(os.ab, us) && (ws[Gs] = us);
        return ws
      },
      ys = ss => {
        const ws = {};
        for (const Gs of Object.keys(qs))("bindings" === Gs ? Object.keys(ss.bindings).length > 0 : ss[Gs] !== qs[Gs]) && (ws[Gs] = ss[Gs]);
        0 !== Object.keys(ws).length ? Ks.f.setItem(ks, ws) : Ks.f.removeItem(ks)
      };
    let Fs = (() => {
        const ss = Ks.f.getItem(ks),
          ws = (ss => {
            const ws = "object" === typeof ss && null !== ss ? ss : {},
              Gs = {
                ...qs,
                bindings: Ds(ws.bindings)
              };
            for (const ns of Object.keys(gs)) {
              const ss = gs[ns](ws[ns]);
              void 0 !== ss && (Gs[ns] = ss)
            }
            const us = Object.keys(ws).filter((ss => !!Object.prototype.hasOwnProperty.call(qs, ss) && ("bindings" === ss ? "object" !== typeof ws.bindings || null === ws.bindings || Object.keys(ws.bindings).length !== Object.keys(Gs.bindings).length : Gs[ss] !== ws[ss])));
            return us.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${us.join(", ")}`), Gs
          })(ss);
        return null !== ss && void 0 !== ss && ys(ws), ws
      })(),
      zs = {
        ...Fs,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ss = {},
            ws = new URLSearchParams(window.location.search);
          for (const {
              param: Gs,
              key: us
            }
            of rs) {
            const ns = gs[us](ws.get(Gs));
            void 0 !== ns && (ss[us] = ns)
          }
          return ss
        })()
      };
    const Os = () => zs,
      Is = () => {
        var ss, ws;
        const Gs = Os().promptFamily;
        return "auto" !== Gs ? Gs : null !== (ss = null === (ws = Us.e.getActivePad()) || void 0 === ws ? void 0 : ws.family) && void 0 !== ss ? ss : "xbox"
      },
      es = ss => {
        const ws = zs;
        Fs = {
          ...Fs,
          ...ss
        }, ys(Fs), zs = {
          ...zs,
          ...ss
        }, (ss => {
          cs.j.bo(Ps.l, zs), Qs.some((ws => ss[ws] !== zs[ws])) && cs.j.bo(Ps.h, zs)
        })(ws)
      },
      Bs = () => {
        const [ss, ws] = (0, us.useState)(zs);
        return (0, Es.i)(Ps.l, ws), ss
      }
  },
  11181: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    const us = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      ns = ss => us.has(ss)
  },
  10667: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps.e,
      e: () => Qs
    });
    var us = Gs(10674),
      ns = Gs(10680);
    const cs = .1,
      Es = .3;
    class Ks {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ss, ws) {
        const Gs = null === this.lastMs ? 0 : Math.min(Math.max(0, ws - this.lastMs), 100);
        this.lastMs = ws;
        const us = Math.hypot(ss.x, ss.y);
        if (us >= Es) return this.anchor = null, void(this.returning = !0);
        us >= cs || (this.returning = !1);
        const ns = this.anchor;
        if (!ns || Math.hypot(ss.x - ns.x, ss.y - ns.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ss.x,
          y: ss.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Gs, this.steadyMs < 1e3) return;
        const Ks = Math.max(us, Math.hypot(ns.x, ns.y));
        Ks < cs ? this.deadzone = 0 : this.returning && (this.deadzone = Ks + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(ss) {
        return Math.hypot(ss.x, ss.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : ss
      }
    }
    var bs = Gs(10689),
      os = Gs(1695),
      Zs = Gs(1702),
      Us = Gs(10697),
      Ps = Gs(2307);
    const xs = Es,
      qs = ss => {
        const ws = new Array(us.$).fill(0);
        for (let Gs = 0; Gs < us.$ && Gs < ss.buttons.length; Gs++) {
          const ns = ss.buttons[Gs];
          ws[Gs] = ns.pressed && !(0, us.P)(Gs) ? Math.max(ns.value, us.A) : ns.value
        }
        return ws
      },
      ks = (ss, ws) => {
        var Gs, us;
        return {
          x: null !== (Gs = ss.axes[ws]) && void 0 !== Gs ? Gs : 0,
          y: null !== (us = ss.axes[ws + 1]) && void 0 !== us ? us : 0
        }
      };
    const Qs = new class {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bs.e;
        this.readGamepads = ss, this.requireTrustedPads = ws, this.nativeReader = Gs, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ss => {
          ss.isTrusted && this.trustedIndices.add(ss.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ss => {
          this.trustedIndices.delete(ss.gamepad.index)
        }, this.vo = ss => {
          if (this.rafId = 0, !this.running) return;
          const ws = 0 === this.lastTimestampMs ? 16 : Math.min(100, ss - this.lastTimestampMs);
          this.lastTimestampMs = ss;
          try {
            this.poll(ss, ws)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.vo))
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
      onFrame(ss) {
        return this.frameListeners.add(ss), () => {
          this.frameListeners.delete(ss)
        }
      }
      onActivePadChanged(ss) {
        return this.connectionListeners.add(ss), () => {
          this.connectionListeners.delete(ss)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(ss) {
        return this.connectedListeners.add(ss), () => {
          this.connectedListeners.delete(ss)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const ss = this.readPads()[this.activeInfo.index],
          ws = ss ? this.readPad(ss) : null;
        return ws && ws.id === this.activeInfo.id ? ss : null
      }
      poll(ss, ws) {
        var Gs, ns;
        const cs = this.readPads();
        let Es = null,
          bs = !1;
        const os = [],
          Zs = Math.max(cs.length, this.slots.length);
        for (let Cs = 0; Cs < Zs; Cs++) {
          var Us;
          const ws = Cs < cs.length ? cs[Cs] : null,
            Gs = ws ? this.readPad(ws) : null;
          if (!Gs || !Gs.connected || !this.isUsable(Gs)) {
            this.slots[Cs] = null;
            continue
          }
          let ns = this.slots[Cs];
          ns && ns.id === Gs.id || (ns = {
            id: Gs.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Ks,
            rightRest: new Ks
          }, this.slots[Cs] = ns);
          const Zs = ks(Gs, 0),
            Ps = ks(Gs, 2);
          !ns.leftSettled && Math.hypot(Zs.x, Zs.y) < xs && (ns.leftSettled = !0), !ns.rightSettled && Math.hypot(Ps.x, Ps.y) < xs && (ns.rightSettled = !0), ns.leftRest.observe(Zs, ss), ns.rightRest.observe(Ps, ss);
          const Qs = qs(Gs),
            Ms = (0, us.s)(Qs, ns.held),
            ls = ns.held,
            ms = Ms.map(((ss, ws) => ss && !ls[ws]));
          ns.held = Ms;
          const gs = {
            pad: Gs,
            slot: ns,
            values: Qs
          };
          Cs === (null === (Us = this.activeInfo) || void 0 === Us ? void 0 : Us.index) && Gs.id === this.activeInfo.id ? (Es = gs, bs = ms.includes(!0)) : ms.includes(!0) && os.push({
            polled: gs,
            rose: ms
          })
        }
        const Ps = this.slots.some((ss => null !== ss));
        if (Ps !== this.anyPadConnected) {
          this.anyPadConnected = Ps;
          for (const ss of this.connectedListeners) ss()
        }
        const Qs = null !== (Gs = null === (ns = Es) || void 0 === ns ? void 0 : ns.slot.held) && void 0 !== Gs ? Gs : [],
          Ms = bs ? void 0 : os.find((ss => {
            let {
              rose: ws
            } = ss;
            return ws.some(((ss, ws) => ss && !Qs[ws]))
          }));
        if (Ms ? (Es = Ms.polled, this.setActive(Ms.polled.pad)) : this.activeInfo && !Es && this.setActive(null), !Es || !this.activeInfo) return;
        const ls = ((ss, ws) => {
          let {
            pad: Gs,
            slot: ns,
            values: cs
          } = ss;
          const Es = (0, us.y)(ws);
          return Es.values = cs, ns.leftSettled && (Es.leftStick = ns.leftRest.apply(ks(Gs, 0))), ns.rightSettled && (Es.rightStick = ns.rightRest.apply(ks(Gs, 2))), Es
        })(Es, ss);
        for (const us of this.frameListeners) us(ls, ws, this.activeInfo)
      }
      readPad(ss) {
        const ws = this.readSnapshot(ss);
        return ws && (0, Zs.e)(ws) ? (0, Us.c)(ws) : ws
      }
      readSnapshot(ss) {
        if (this.nativeReader) try {
          return this.nativeReader(ss)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, bs.i)(ss)
      }
      isUsable(ss) {
        return !(0, os.g)(ss.id) && ("standard" !== ss.mapping ? (this.warnedNonStandardIds.has(ss.id) || (this.warnedNonStandardIds.add(ss.id), console.warn(`Controller "${ss.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(ss.index))
      }
      setActive(ss) {
        this.activeInfo = ss ? {
          index: ss.index,
          id: ss.id,
          family: (0, ns.d)(ss.id, ss.vendorName)
        } : null;
        for (const ws of this.connectionListeners) ws(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ss) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ss)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.vo))
      }
    }(bs.g, !0);
    Qs.listenForConnections()
  },
  11191: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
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
  11296: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => Ks
    });
    var us = Gs(25),
      ns = Gs(11282);
    let cs = !1;
    const Es = () => cs,
      Ks = ss => {
        ss !== cs && (cs = ss, us.j.bo(ns.g, cs))
      }
  },
  11287: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      f: () => bs
    });
    var us = Gs(25),
      ns = Gs(11282);
    let cs = null,
      Es = 0;
    const Ks = () => cs,
      bs = ss => {
        null === ss && null === cs || (cs = null === ss ? null : {
          id: ++Es,
          holdMs: ss
        }, us.j.bo(ns.h, cs))
      }
  },
  11305: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      d: () => Ks
    });
    var us = Gs(25),
      ns = Gs(11282);
    let cs = !1;
    const Es = () => cs,
      Ks = ss => {
        ss !== cs && (cs = ss, us.j.bo(ns.k, cs))
      }
  },
  11383: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      i: () => Ks
    });
    var us = Gs(25),
      ns = Gs(11282);
    let cs = !1;
    const Es = () => cs,
      Ks = ss => {
        ss !== cs && (cs = ss, us.j.bo(ns.m, cs))
      }
  },
  11227: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    class us {
      constructor() {
        this.downAtMs = null
      }
      update(ss, ws, Gs, us) {
        if (ss) return this.downAtMs = Gs, null;
        if (null === this.downAtMs) return null;
        const ns = Gs - this.downAtMs >= us;
        return ws ? ns ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, ns ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10748: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Us,
      h: () => Ps,
      k: () => Ks,
      n: () => Cs,
      o: () => ls
    });
    var us = Gs(41),
      ns = Gs(10713),
      cs = Gs(10674);
    const Es = (() => {
        try {
          return Gs(10755)
        } catch {
          return null
        }
      })(),
      Ks = [...cs.ab, "LeftStick", "RightStick"],
      bs = new Map,
      os = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Zs = (new Set(Object.values(os)), {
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
      Us = (ss, ws) => {
        var Gs, us;
        return null !== (Gs = null === (us = Zs[os[ss]]) || void 0 === us ? void 0 : us[ws]) && void 0 !== Gs ? Gs : 1
      },
      Ps = (ss, ws) => {
        const Gs = `./${os[ss]}/${ws}.svg`;
        let us = bs.get(Gs);
        return void 0 === us && (us = Es ? Es(Gs) : "", bs.set(Gs, us)), us
      },
      xs = new Set,
      qs = [],
      ks = ss => {
        if (!xs.has(ss)) {
          xs.add(ss);
          for (const ws of Ks) {
            const Gs = Ps(ss, ws);
            if (Gs) {
              const ss = new Image;
              ss.crossOrigin = "anonymous", ss.src = Gs, qs.push(ss)
            }
          }
        }
      },
      Qs = "controllerGlyphFamily";
    let Ms = null;
    const ls = ss => {
        ss !== Ms && (Ms = ss, us.f.setItem(Qs, ss), ks(ss))
      },
      Cs = () => {
        const ss = us.f.getItem(Qs);
        (0, ns.h)(ss) && ss !== Ms && (Ms = ss, ks(ss))
      }
  },
  11403: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ws,
      f: () => Vs
    });
    var us = Gs(67),
      ns = Gs(25),
      cs = Gs(1730),
      Es = Gs(10702),
      Ks = Gs(10667),
      bs = Gs(10727),
      os = Gs(10710);
    const Zs = {
        x: 0,
        y: 0,
        z: 0
      },
      Us = Math.PI / 180,
      Ps = ss => Math.hypot(ss.x, ss.y, ss.z),
      xs = (ss, ws) => ({
        x: ss.x * ws,
        y: ss.y * ws,
        z: ss.z * ws
      }),
      qs = (ss, ws) => ({
        x: ss.x + ws.x,
        y: ss.y + ws.y,
        z: ss.z + ws.z
      }),
      ks = (ss, ws) => ({
        x: ss.x - ws.x,
        y: ss.y - ws.y,
        z: ss.z - ws.z
      }),
      Qs = ss => {
        const ws = Ps(ss);
        return 0 === ws ? Zs : xs(ss, 1 / ws)
      },
      Ms = ss => ({
        min: {
          ...ss
        },
        max: {
          ...ss
        }
      }),
      ls = (ss, ws) => ({
        min: {
          x: Math.min(ss.min.x, ws.x),
          y: Math.min(ss.min.y, ws.y),
          z: Math.min(ss.min.z, ws.z)
        },
        max: {
          x: Math.max(ss.max.x, ws.x),
          y: Math.max(ss.max.y, ws.y),
          z: Math.max(ss.max.z, ws.z)
        }
      }),
      Cs = (ss, ws) => ss.max.x - ss.min.x <= ws && ss.max.y - ss.min.y <= ws && ss.max.z - ss.min.z <= ws;
    class ms {
      constructor() {
        this.bias = Zs, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Zs, this.windowSec = 0
      }
      update(ss) {
        const ws = this.gyroRange ? ls(this.gyroRange, ss.gyro) : Ms(ss.gyro),
          Gs = ss.accel ? this.accelRange ? ls(this.accelRange, ss.accel) : Ms(ss.accel) : null;
        if (!Cs(ws, 1) || Gs && !Cs(Gs, .01)) return void this.restartWindow(ss);
        if (this.gyroRange = ws, this.accelRange = Gs, this.sum = qs(this.sum, xs(ss.gyro, ss.dtSec)), this.windowSec += ss.dtSec, this.windowSec < 1) return;
        const us = xs(this.sum, 1 / this.windowSec);
        if (Ps(us) > 5) return;
        const ns = ks(us, this.bias);
        let cs = 0;
        !this.calibrated || this.windowSec >= 3 ? cs = 1 : Ps(ns) <= 1 && (cs = Math.min(1, ss.dtSec / 1)), this.bias = qs(this.bias, xs(ns, cs)), this.calibrated = this.calibrated || cs > 0
      }
      correct(ss) {
        return ks(ss, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Zs, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Zs, this.windowSec = 0
      }
      restartWindow(ss) {
        this.gyroRange = Ms(ss.gyro), this.accelRange = ss.accel ? Ms(ss.accel) : null, this.sum = Zs, this.windowSec = 0
      }
    }
    class gs {
      constructor() {
        this.down = null
      }
      update(ss, ws, Gs) {
        const us = Qs(xs(ws, -1));
        if (!this.down) return this.down = us, us;
        const ns = xs(ss, Us * Gs),
          cs = this.down,
          Es = {
            x: cs.x - (ns.y * cs.z - ns.z * cs.y),
            y: cs.y - (ns.z * cs.x - ns.x * cs.z),
            z: cs.z - (ns.x * cs.y - ns.y * cs.x)
          },
          Ks = 0 === Ps(us) ? 0 : Math.min(1, Gs / .25);
        var bs, os;
        return this.down = Qs((os = Ks, qs(bs = Es, xs(ks(us, bs), os)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class rs {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ss, ws, Gs) {
        const us = Math.hypot(ss, ws),
          ns = Math.max(0, Math.min(1, (us - 2) / 2)),
          cs = {
            yaw: ss * (1 - ns),
            pitch: ws * (1 - ns),
            dtSec: Gs
          };
        for (this.entries.push(cs), this.windowSec += Gs; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Es = 0,
          Ks = 0;
        for (const os of this.entries) Es += os.yaw * os.dtSec, Ks += os.pitch * os.dtSec;
        const bs = this.windowSec > 0 ? {
          yaw: Es / this.windowSec,
          pitch: Ks / this.windowSec
        } : {
          yaw: cs.yaw,
          pitch: cs.pitch
        };
        return {
          yaw: ss * ns + bs.yaw,
          pitch: ws * ns + bs.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Ds {
      constructor() {
        this.calibrator = new ms, this.gravity = new gs, this.smoother = new rs
      }
      process(ss, ws, Gs) {
        const us = Math.max(0, Math.min(.05, ws));
        this.calibrator.update({
          ...ss,
          dtSec: us
        });
        const ns = this.calibrator.correct(ss.gyro);
        let cs = ns.y;
        "player" === Gs && ss.accel && (cs = ((ss, ws) => {
          const Gs = ss.y * ws.y + ss.z * ws.z;
          return -Math.sign(Gs) * Math.min(1.41 * Math.abs(Gs), Math.hypot(ss.y, ss.z))
        })(ns, this.gravity.update(ns, ss.accel, us)));
        const Es = this.smoother.apply(cs, ns.x, us),
          Ks = ((ss, ws) => {
            const Gs = Math.hypot(ss, ws);
            if (Gs >= 1) return {
              yaw: ss,
              pitch: ws
            };
            const us = Gs / 1;
            return {
              yaw: ss * us,
              pitch: ws * us
            }
          })(Es.yaw, Es.pitch);
        return {
          yawDeg: Ks.yaw * us,
          pitchDeg: Ks.pitch * us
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
    const ys = (ss, ws) => {
      var Gs, us, ns;
      const cs = ws * Us,
        Es = null !== (Gs = ss.beta) && void 0 !== Gs ? Gs : 0,
        Ks = null !== (us = ss.gamma) && void 0 !== us ? us : 0;
      return {
        x: Es * Math.cos(cs) - Ks * Math.sin(cs),
        y: Es * Math.sin(cs) + Ks * Math.cos(cs),
        z: null !== (ns = ss.alpha) && void 0 !== ns ? ns : 0
      }
    };
    var Fs = Gs(11411);
    class zs {
      constructor(ss, ws, Gs) {
        this.hid = ss, this.sink = ws, this.onControllersChanged = Gs, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ss => {
          this.openController(ss.device).catch((ss => {
            console.warn("Could not open motion controller", ss)
          }))
        }, this.onDisconnect = ss => {
          this.opening.has(ss.device) && this.disconnectedWhileOpening.add(ss.device);
          const ws = this.controllers.get(ss.device);
          ws && (this.forget(ws), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ss = await this.hid.getDevices();
        for (const ws of ss) await this.openController(ws).catch((ss => {
          console.warn("Could not open motion controller", ss)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const ss of [...this.controllers.values()]) this.forget(ss);
        this.onControllersChanged()
      }
      async request() {
        const ss = await this.hid.requestDevice({
          filters: Fs.m
        });
        let ws = 0;
        for (const Gs of ss) await this.openController(Gs).catch((ss => {
          console.warn("Could not open motion controller", ss), ws++
        }));
        return ws
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ss => null !== (0, Fs.f)(ss.vendorId, ss.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ss => ss.kind))
      }
      forget(ss) {
        ss.device.removeEventListener("inputreport", ss.onReport), this.controllers.get(ss.device) === ss && this.controllers.delete(ss.device)
      }
      async openController(ss) {
        const ws = (0, Fs.f)(ss.vendorId, ss.productId);
        if (!ws || !this.running || this.controllers.has(ss) || this.opening.has(ss)) return;
        this.opening.add(ss);
        let Gs = !1;
        try {
          ss.opened || await ss.open()
        } finally {
          this.opening.delete(ss), Gs = this.disconnectedWhileOpening.delete(ss)
        }
        if (Gs) return void ss.close().catch((ss => {
          console.debug("Could not close an unplugged motion controller", ss)
        }));
        if (!this.running) return;
        const us = {
          device: ss,
          kind: ws,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ss => {
            this.onReport(us, ss)
          }
        };
        this.controllers.set(ss, us), ss.addEventListener("inputreport", us.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(us)
        } catch (ns) {
          console.warn(`Could not turn on motion for ${ws}`, ns), this.controllers.get(ss) === us && (this.forget(us), this.onControllersChanged())
        }
      }
      async enableMotion(ss) {
        let {
          device: ws,
          kind: Gs
        } = ss;
        if ((0, Fs.i)(Gs))
          for (const us of Fs.y[Gs]) await ws.receiveFeatureReport(us).catch((ss => {
            console.debug(`Motion controller feature report ${us} unavailable`, ss)
          }));
        else
          for (let us = 0; us < 2; us++)
            for (const {
                subcommand: ss,
                args: Gs
              }
              of Fs.A) await ws.sendReport(Fs.D, (0, Fs.e)(this.switchPacketCounter++, ss, Gs)), await new Promise((ss => {
              setTimeout(ss, 60)
            }))
      }
      onReport(ss, ws) {
        const Gs = (0, Fs.v)(ss.kind, ws.reportId, ws.data, ss.device.productId);
        if (!Gs) return;
        const us = null === ss.lastEventMs ? 0 : (ws.timeStamp - ss.lastEventMs) / 1e3;
        ss.lastEventMs = ws.timeStamp;
        let ns = Gs.dtSec;
        if (null !== ns && us > 0 && (ns = Math.max(.001, Math.min(.017, us / Gs.readings.length))), null === ns && null !== Gs.sensorClock && (0, Fs.i)(ss.kind)) {
          const ws = (0, Fs.w)(ss.kind, ss.lastClock, Gs.sensorClock);
          ss.lastClock = Gs.sensorClock, ns = 0 === ws ? null : ws
        }
        if (ss.lastReadingMs = ws.timeStamp, this.isPreferred(ss, ws.timeStamp))
          for (const Es of Gs.readings) {
            var cs;
            this.sink(Es, null !== (cs = ns) && void 0 !== cs ? cs : us, `hid${ss.openedOrder}`)
          }
      }
      isPreferred(ss, ws) {
        const Gs = ss => 1e6 * Fs.t[ss.kind] + ss.openedOrder;
        for (const us of this.controllers.values())
          if (us !== ss && ws - us.lastReadingMs < 500 && Gs(us) < Gs(ss)) return !1;
        return !0
      }
    }
    var Os = Gs(100);
    const Is = () => DeviceMotionEvent,
      es = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Os.isMobile)(),
      Bs = () => {
        var ss;
        const ws = null === (ss = window.screen.orientation) || void 0 === ss ? void 0 : ss.angle;
        return "number" === typeof ws ? ws : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Hs {
      constructor(ss, ws) {
        this.sink = ss, this.onStateChanged = ws, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ss => {
            console.warn("Could not enable the motion sensor", ss)
          }))
        }, this.onMotion = ss => {
          const ws = ss.rotationRate;
          if (!ws || null === ws.alpha && null === ws.beta && null === ws.gamma) return;
          const Gs = null === this.lastEventMs ? 0 : (ss.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ss.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: ys(ws, Bs()),
            accel: null
          }, Gs, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Is().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ss = Is().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ss) return void this.listen();
        let ws;
        this.disarmGestureRequest();
        try {
          ws = await ss.call(DeviceMotionEvent)
        } catch (Gs) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Gs
        }
        this.wanted && ("granted" === ws ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(ss) {
        this.state !== ss && (this.state = ss, this.onStateChanged())
      }
    }
    const Ts = "controllerGyroStatusChanged",
      hs = {
        qL: 0,
        lL: 0
      },
      Ss = ss => {
        var ws, Gs;
        return "undefined" === typeof document || (null === (ws = null === (Gs = document.featurePolicy) || void 0 === Gs ? void 0 : Gs.allowsFeature(ss)) || void 0 === ws || ws)
      };
    class ts {
      constructor() {
        this.processor = new Ds, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ss => {
          const ws = ss.gyroAiming && Ks.e.hasConnectedPad();
          var Gs, us;
          ws !== this.phoneRunning && (this.phoneRunning = ws, ws ? null === (Gs = this.phone) || void 0 === Gs || Gs.start() : null === (us = this.phone) || void 0 === us || us.stop());
          if (ss.gyroAiming !== this.running) {
            var ns, cs;
            if (this.running = ss.gyroAiming, this.running) null === (ns = this.hid) || void 0 === ns || ns.start().catch((ss => {
              console.warn("Could not open motion controllers", ss)
            }));
            else null === (cs = this.hid) || void 0 === cs || cs.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          ns.j.bo(Ts, this.getStatus())
        };
        const ss = (() => {
            var ss;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ss = navigator.hid) && void 0 !== ss ? ss : null
          })(),
          ws = Ss("hid");
        this.hidBlocked = null !== ss && !ws, this.hid = ss && ws ? new zs(ss, ((ss, ws, Gs) => {
          this.lastHidReadingMs = performance.now(), this.feed(ss, ws, "player", Gs)
        }), this.publishStatus) : null;
        const Gs = Ss("accelerometer") && Ss("gyroscope");
        this.phoneBlocked = es() && !Gs, this.phone = es() && Gs ? new Hs(((ss, ws, Gs) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ss, ws, "local", Gs)
        }), this.publishStatus) : null, ns.j.subscribe(os.i, this.syncWithSettings), Ks.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, os.k)()), this.publishStatus()
        })), this.syncWithSettings((0, os.k)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ss, ws, Gs, us;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ss = null === (ws = this.hid) || void 0 === ws ? void 0 : ws.getConnectedKinds()) && void 0 !== ss ? ss : [],
          phoneMotion: null !== (Gs = null === (us = this.phone) || void 0 === us ? void 0 : us.getState()) && void 0 !== Gs ? Gs : "off",
          padConnected: Ks.e.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var ss;
        await (null === (ss = this.phone) || void 0 === ss ? void 0 : ss.requestPermission())
      }
      drainLookDelta() {
        const ss = performance.now();
        ss - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = ss;
        const ws = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Gs = (0, os.k)();
        return Gs.gyroAiming && (ss => {
          let {
            activation: ws,
            isHeld: Gs,
            useButton: us,
            gyroButton: ns
          } = ss;
          return "always" === ws || Gs("aiming" === ws ? us : ns)
        })({
          activation: Gs.gyroActivation,
          isHeld: ss => bs.d.isButtonHeld(ss),
          useButton: (0, Es.h)("use"),
          gyroButton: Gs.gyroButton
        }) ? ((ss, ws) => ({
          qL: -ss.yawDeg * ws * Us,
          lL: -ss.pitchDeg * ws * Us
        }))(ws, Gs.gyroSensitivity) : hs
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ss, ws) {
        this.feed(ss, ws, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ss, ws, Gs, us) {
        this.source !== us && (this.processor.reset(), this.source = us);
        const ns = this.processor.process(ss, ws, Gs);
        this.pendingYawDeg += ns.yawDeg, this.pendingPitchDeg += ns.pitchDeg
      }
    }
    let Rs = null;
    const Ws = () => (Rs || (Rs = new ts), Rs),
      Vs = () => {
        const [ss, ws] = (0, us.useState)((() => Ws().getStatus()));
        return (0, cs.i)(Ts, ws), (0, us.useEffect)((() => {
          ws(Ws().getStatus())
        }), []), ss
      }
  },
  11411: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => rs,
      D: () => Cs,
      e: () => gs,
      f: () => bs,
      i: () => us,
      m: () => Ks,
      p: () => os,
      t: () => Zs,
      v: () => ls,
      w: () => Qs,
      y: () => Ds
    });
    const us = ss => "dualShock4" === ss || "dualSense" === ss,
      ns = 1356,
      cs = 1406,
      Es = [{
        vendorId: ns,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: ns,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: ns,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: ns,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: ns,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: cs,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: cs,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: cs,
        productId: 8199,
        kind: "joyConRight"
      }],
      Ks = Es.map((ss => {
        let {
          vendorId: ws,
          productId: Gs
        } = ss;
        return {
          vendorId: ws,
          productId: Gs
        }
      })),
      bs = (ss, ws) => {
        var Gs, us;
        return null !== (Gs = null === (us = Es.find((Gs => Gs.vendorId === ss && Gs.productId === ws))) || void 0 === us ? void 0 : us.kind) && void 0 !== Gs ? Gs : null
      },
      os = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Zs = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Us = 2e3 / 32767,
      Ps = 1 / 8192,
      xs = 936 / 13371,
      qs = (ss, ws, Gs) => ({
        x: ss.getInt16(ws, !0) * Gs,
        y: ss.getInt16(ws + 2, !0) * Gs,
        z: ss.getInt16(ws + 4, !0) * Gs
      }),
      ks = ss => 0 === ss.x && 0 === ss.y && 0 === ss.z,
      Qs = (ss, ws, Gs) => null === ws ? null : "dualShock4" === ss ? 16 * (Gs - ws & 65535) / 3 / 1e6 : (Gs - ws >>> 0) / 3 / 1e6,
      Ms = (ss, ws) => "joyConRight" === ws ? {
        x: ss.y,
        y: -ss.z,
        z: -ss.x
      } : {
        x: -ss.y,
        y: ss.z,
        z: -ss.x
      },
      ls = (ss, ws, Gs, ns) => us(ss) ? ((ss, ws, Gs, us) => {
        const ns = ((ss, ws, Gs) => "dualShock4" === ss ? 1 === ws && Gs >= 63 ? 0 : 17 === ws && Gs >= 65 ? 2 : null : 1 === ws && Gs >= 62 ? 0 : 49 === ws && Gs >= 63 ? 1 : null)(ss, ws, Gs.byteLength);
        if (null === ns) return null;
        if (2976 === us && 1 === ws && 0 !== (4 & Gs.getUint8(30))) return null;
        const cs = ns + ("dualShock4" === ss ? 12 : 15),
          Es = qs(Gs, cs, Us),
          Ks = qs(Gs, cs + 6, Ps);
        return ks(Es) && ks(Ks) ? null : {
          readings: [{
            gyro: Es,
            accel: Ks
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ss ? Gs.getUint16(ns + 9, !0) : Gs.getUint32(ns + 27, !0)
        }
      })(ss, ws, Gs, ns) : ((ss, ws, Gs) => {
        if (48 !== ws && 49 !== ws || Gs.byteLength < 48) return null;
        const us = [];
        for (let ns = 0; ns < 3; ns++) {
          const ws = qs(Gs, 12 + 12 * ns, 244e-6),
            cs = qs(Gs, 18 + 12 * ns, xs);
          if (ks(cs) && ks(ws)) return null;
          us.push({
            gyro: Ms(cs, ss),
            accel: Ms(ws, ss)
          })
        }
        return {
          readings: us,
          dtSec: .005,
          sensorClock: null
        }
      })(ss, ws, Gs),
      Cs = 1,
      ms = [0, 1, 64, 64, 0, 1, 64, 64],
      gs = (ss, ws, Gs) => new Uint8Array([15 & ss, ...ms, ws, ...Gs]),
      rs = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Ds = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10732: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ts,
      g: () => Ys,
      h: () => rs,
      j: () => xs.n,
      n: () => Vs,
      o: () => Ws,
      r: () => Ds,
      v: () => Ls,
      x: () => xs.z,
      B: () => xs.E,
      C: () => as,
      G: () => xs.J,
      H: () => Hs
    });
    var us = Gs(67),
      ns = Gs(22),
      cs = Gs(25),
      Es = Gs(1730),
      Ks = Gs(1490),
      bs = Gs(10710),
      os = Gs(10739),
      Zs = Gs(10680),
      Us = Gs(10667),
      Ps = Gs(10748),
      xs = Gs(1675),
      qs = Gs(10674),
      ks = Gs(11181),
      Qs = Gs(6113),
      Ms = Gs(750);
    class ls {
      constructor(ss) {
        this.deps = ss, this.pads = new Map
      }
      observe(ss, ws, Gs) {
        if (!this.deps.touchOnly) return;
        const us = this.pads.get(ws.id);
        "proven" !== us && Gs ? (this.pads.set(ws.id, "proven"), void 0 !== us && this.deps.onReleased(ws, ss, ss.timestampMs - us)) : void 0 === us && (this.pads.set(ws.id, ss.timestampMs), this.deps.onHeld(ws, ss)), this.deps.setMayHide("proven" === this.pads.get(ws.id))
      }
    }
    const Cs = ss => ss.values.flatMap(((ss, ws) => ss >= qs.T ? [String(ws)] : [])).join(",") || "none",
      ms = (ss, ws, us, ns, cs) => {
        const Es = (0, xs.i)(),
          Ks = document.visibilityState,
          bs = document.hasFocus(),
          os = "held" === ss ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Gs(5306))), Promise.resolve().then((() => Gs(1510))), Promise.resolve().then((() => Gs(763)))]).then((Gs => {
          let [{
            logControllerHudHoldToGtag: Zs
          }, {
            logClientLineFromEveryPage: Us
          }, {
            siteUsed: Ps
          }] = Gs;
          Zs(ss, ws.family, null === cs ? void 0 : Math.round(cs / 1e3)), Us(os, gs(ws, us, ns, cs, Es, Ks, bs, Ps))
        }), (() => {}))
      },
      gs = (ss, ws, Gs, us, ns, cs, Es, Ks) => {
        var bs;
        const os = {
          pad_id: ss.id.slice(0, 120),
          pad_family: ss.family,
          pad_mapping: null !== (bs = null === Gs || void 0 === Gs ? void 0 : Gs.mapping) && void 0 !== bs ? bs : "unread",
          pad_axes: Gs ? String(Gs.axes.length) : "unread",
          pad_buttons: Gs ? String(Gs.buttons.length) : "unread",
          pressed: Cs(ws),
          ms_since_touch: null === ns ? "none" : String(Math.round(ws.timestampMs - ns)),
          visibility: cs,
          focused: String(Es),
          site: Ks
        };
        return null !== us && (os.held_ms = String(Math.round(us))), os
      };
    const rs = ss => !ss.repeat && !(0, ks.e)(ss.key),
      Ds = "PadHidesCursor";
    let ys = !1;
    const Fs = ss => {
        ss !== ys && (ys = ss, document.documentElement.classList.toggle(Ds, ss))
      },
      zs = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ss) {
          let ws = !1,
            Gs = !1;
          ss.values.forEach(((ss, us) => {
            const ns = ss >= (this.buttonsDown[us] ? qs.X : qs.T);
            ns && !this.buttonsDown[us] && (ws = !0, Gs = !0), this.buttonsDown[us] = ns
          }));
          return [ss.leftStick, ss.rightStick].forEach(((ss, us) => {
            const ns = this.stickAnchors[us];
            Math.hypot(ss.x, ss.y) < (ns ? qs.X : .3) ? this.stickAnchors[us] = null : (!ns || Math.hypot(ss.x - ns.x, ss.y - ns.y) >= .3) && (this.stickAnchors[us] = {
              x: ss.x,
              y: ss.y
            }, ws = !0, Gs ||= !ns)
          })), ws && (this.lastActivityMs = ss.timestampMs), this.onlyMovedOn = ws && !Gs, ws
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(ss) {
          return !(ss - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((ss => ss)) || this.stickAnchors.some((ss => null !== ss)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((ss => null !== ss))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      Os = (Is = () => Us.e.getActiveGamepad(), new ls({
        touchOnly: "touchOnly" === (0, Ms.b)(),
        setMayHide: xs.D,
        onHeld: (ss, ws) => {
          ms("held", ss, ws, Is(), null)
        },
        onReleased: (ss, ws, Gs) => {
          ms("released", ss, ws, Is(), Gs)
        }
      }));
    var Is;
    let es = null,
      Bs = !1;
    const Hs = () => Bs;
    let Ts = null,
      hs = !1,
      Ss = null;
    const ts = () => Ss;
    let Rs = !1;
    const Ws = (ss, ws) => {
        if (!zs.observe(ss)) return !1;
        if (Os.observe(ss, ws, zs.isStickOffRest()), Rs && zs.wasOnlyMoveOn() && !(0, xs.n)()) return !1;
        Rs = !1, Bs = !1;
        const Gs = !(0, xs.n)();
        return Gs && (es = ss, Ss = !ys && hs && Ts ? {
          ...Ts
        } : null), hs = !1, (0, xs.z)("gamepad"), Fs(!0), (0, Ps.o)((0, bs.o)()), Gs
      },
      Vs = ss => !(0, xs.n)() || ss === es,
      Ls = () => {
        zs.reset()
      },
      ps = () => {
        const ss = ns.e.get("activeInputDevice"),
          ws = "gamepad" === ss ? Us.e.getActivePad() : null;
        return {
          device: ss,
          inGame: (0, Ks.y)(),
          padMovesMouse: null !== ws && (0, Zs.e)(ws.id)
        }
      },
      vs = ss => {
        document.pointerLockElement ? Ts = null : (Ts ??= {
          x: 0,
          y: 0
        }, Ts.x = ss.clientX, Ts.y = ss.clientY)
      },
      Ys = () => {
        const ss = new Qs.d,
          ws = ws => {
            ss.reset(), Rs = !1, (0, xs.z)(ws)
          },
          Gs = ss => {
            if (ss.isTrusted) {
              if (ss instanceof KeyboardEvent) {
                if ((0, xs.v)(ss), !rs(ss)) return;
                Bs = !0
              }
              if (ss instanceof PointerEvent && "touch" === ss.pointerType) return Ts = null, void ws("touch");
              ss instanceof PointerEvent && (vs(ss), hs = !0), ("pointerdown" !== ss.type || (ss => {
                let {
                  device: ws,
                  inGame: Gs,
                  padMovesMouse: us
                } = ss;
                return !("gamepad" === ws && us && Gs)
              })(ps())) && ws("keyboardMouse")
            }
          },
          us = ss => {
            ss.isTrusted && (Ts = null, ws("touch"))
          },
          Es = ss => {
            ss.isTrusted && "touch" !== ss.pointerType && !ss.relatedTarget && (Ts = null)
          },
          Ks = Gs => {
            if (!Gs.isTrusted || "touch" === Gs.pointerType) return;
            vs(Gs);
            const us = Gs.movementX || 0,
              cs = Gs.movementY || 0;
            if (0 === us && 0 === cs) return;
            if (hs = !0, Fs(!1), "keyboardMouse" === ns.e.get("activeInputDevice")) return;
            const Es = zs.isHolding(Gs.timeStamp),
              Ks = ps(),
              bs = (ss => {
                let {
                  device: ws,
                  inGame: Gs,
                  padMovesMouse: us,
                  padHolding: ns
                } = ss;
                return ("gamepad" !== ws || !us) && "keyboardMouse" !== ws && (Gs || !ns)
              })({
                ...Ks,
                inGame: Ks.inGame && (0, os.f)(),
                padHolding: Es
              });
            bs && ss.add(us, cs, Gs.timeStamp) && (ws("keyboardMouse"), Rs = zs.isStickOffRest())
          },
          bs = ss => {
            Fs("gamepad" === ss)
          },
          Zs = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Gs, Zs), window.addEventListener("pointerdown", Gs, Zs), window.addEventListener("wheel", Gs, Zs), window.addEventListener("touchstart", us, Zs), window.addEventListener("pointermove", Ks, Zs), window.addEventListener("pointerout", Es, Zs);
        const Us = cs.j.subscribe("appManagerUpdated|activeInputDevice", bs);
        return bs(ns.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Gs, Zs), window.removeEventListener("pointerdown", Gs, Zs), window.removeEventListener("wheel", Gs, Zs), window.removeEventListener("touchstart", us, Zs), window.removeEventListener("pointermove", Ks, Zs), window.removeEventListener("pointerout", Es, Zs), Ts = null, cs.j.unsubscribe(Us), Fs(!1)
        }
      },
      as = () => {
        const [ss, ws] = (0, us.useState)(bs.o);
        return (0, Es.i)(bs.e, (() => {
          ws((0, bs.o)())
        })), (0, Es.i)(Us.c, (() => {
          ws((0, bs.o)())
        })), ss
      }
  },
  10713: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      h: () => ns
    });
    const us = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      ns = ss => us.includes(ss)
  },
  10739: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os,
      f: () => Zs,
      g: () => bs,
      i: () => Ks
    });
    var us = Gs(22),
      ns = Gs(1935),
      cs = Gs(2099);
    const Es = new Map,
      Ks = (ss, ws) => (Es.has(ss) && console.warn(`Gameplay blocker "${ss}" registered twice; the newer one replaces it.`), Es.set(ss, ws), () => {
        Es.get(ss) === ws && Es.delete(ss)
      }),
      bs = () => (0, cs.e)(document.activeElement),
      os = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [ws, Gs] of Es)
          if (!ss.includes(ws) && Gs()) return ws;
        return null
      },
      Zs = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === us.e.get("gameState") && (!(0, ns.j)() && (!bs() && null === os(ss)))
      }
  },
  10674: (ss, ws, Gs) => {
    Gs.d(ws, {
      $: () => ns,
      A: () => Us,
      E: () => Cs,
      H: () => es,
      J: () => ms,
      L: () => Ms,
      P: () => Qs,
      S: () => os,
      T: () => Ps,
      X: () => xs,
      ab: () => us,
      d: () => Hs,
      db: () => rs,
      f: () => Is,
      fb: () => Os,
      h: () => Zs,
      ib: () => Bs,
      l: () => bs,
      mb: () => gs,
      o: () => Ks,
      r: () => ys,
      s: () => ls,
      u: () => Ds,
      y: () => cs
    });
    const us = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      ns = us.length,
      cs = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(ns).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: ss
        }
      },
      Es = Object.fromEntries(us.map(((ss, ws) => [ss, ws]))),
      Ks = ss => Es[ss],
      bs = function(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const us = Math.hypot(ss.x, ss.y);
        if (us <= ws) return {
          x: 0,
          y: 0
        };
        const ns = Math.min(1, (us - ws) / Math.max(1e-4, Gs - ws));
        return {
          x: ss.x / us * ns,
          y: ss.y / us * ns
        }
      },
      os = ["exponential", "linear", "boost"],
      Zs = (ss, ws) => {
        const Gs = Math.hypot(ss.x, ss.y);
        if (0 === Gs) return {
          x: 0,
          y: 0
        };
        const us = ((ss, ws) => {
          const Gs = Math.max(0, Math.min(1, ss));
          return "linear" === ws ? Gs : Gs * Gs
        })(Gs, ws);
        return {
          x: ss.x / Gs * us,
          y: ss.y / Gs * us
        }
      },
      Us = .5,
      Ps = .3,
      xs = .2,
      qs = Ks("LT"),
      ks = Ks("RT"),
      Qs = ss => ss === qs || ss === ks,
      Ms = (ss, ws) => {
        const Gs = Ks(ws);
        return Qs(Gs) ? ss[Gs] > .35 : ss[Gs] >= Us
      },
      ls = (ss, ws) => ss.map(((ss, Gs) => Qs(Gs) ? ws[Gs] ? ss > .35 : ss >= .55 : ss >= Us)),
      Cs = ["Up", "Down", "Left", "Right"],
      ms = ss => Cs.includes(ss),
      gs = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ss.x, ss.y) < ws ? null : Math.abs(ss.x) > Math.abs(ss.y) ? ss.x > 0 ? "Right" : "Left" : ss.y > 0 ? "Down" : "Up"
      },
      rs = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Ds = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      ys = ["default", "slow", "off"],
      Fs = 800,
      zs = 250,
      Os = (ss, ws) => "off" === ws ? null : "slow" === ws ? {
        initialDelayMs: Math.max(ss.initialDelayMs, Fs),
        intervalMs: Math.max(ss.intervalMs, zs)
      } : ss;
    class Is {
      constructor(ss) {
        this.readTiming = ss, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ss, ws) {
        return ss ? this.held ? !!(this.timing && ws >= this.nextFireMs) && (this.nextFireMs = ws + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = ws + (null !== (Gs = null === (us = this.timing) || void 0 === us ? void 0 : us.initialDelayMs) && void 0 !== Gs ? Gs : 0), !0) : (this.held = !1, !1);
        var Gs, us
      }
      reset() {
        this.held = !1
      }
    }
    const es = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Bs = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Hs {
      constructor(ss) {
        this.timer = ss, this.direction = null
      }
      update(ss, ws) {
        return ss !== this.direction && (this.timer.reset(), this.direction = ss), this.timer.update(null !== ss, ws) ? ss : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11225: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      g: () => cs
    });
    let us = -1 / 0;
    const ns = () => {
        us = performance.now()
      },
      cs = ss => performance.now() - us < ss
  },
  11187: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      f: () => cs
    });
    var us = Gs(10710),
      ns = Gs(10674);
    const cs = ss => (0, ns.fb)(ss, (0, us.k)().buttonRepeat),
      Es = ss => new ns.f((() => cs(ss)))
  },
  10721: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      d: () => cs,
      g: () => Ks
    });
    var us = Gs(25),
      ns = Gs(10710);
    const cs = (ss, ws) => "OpenShop" === ss ? "shop" === ws : "OpenLobbyLeaderboard" !== ss || "leaderboard" === ws;
    let Es = !1;
    const Ks = ss => {
        ss !== Es && (Es = ss, us.j.bo(ns.e, (0, ns.k)()))
      },
      bs = () => ((ss, ws) => "shop" === ss && ws ? "shop" : "leaderboard")((0, ns.k)().leaderboardButton, Es)
  },
  10719: (ss, ws, Gs) => {
    Gs.d(ws, {
      D: () => Ps,
      E: () => xs,
      G: () => Us,
      I: () => ms,
      J: () => os,
      K: () => Ms,
      O: () => zs,
      S: () => Cs,
      W: () => ks,
      _: () => Qs,
      bb: () => qs,
      d: () => hs,
      e: () => ts,
      f: () => Os,
      fb: () => ls,
      gb: () => Bs,
      i: () => Es,
      ib: () => cs,
      j: () => Fs,
      jb: () => rs,
      kb: () => Ss,
      m: () => Ds,
      ob: () => ys,
      p: () => Hs,
      r: () => Ts,
      u: () => Zs,
      v: () => bs,
      y: () => Ks,
      z: () => gs
    });
    var us = Gs(10708),
      ns = Gs(10674);
    const cs = {
        min: 25,
        max: 500,
        step: 5
      },
      Es = {
        min: 25,
        max: 100,
        step: 5
      },
      Ks = {
        min: 0,
        max: .4,
        step: .01
      },
      bs = {
        min: 25,
        max: 300,
        step: 5
      },
      os = {
        min: .5,
        max: 6,
        step: .1
      },
      Zs = (ss, ws) => {
        if (!Number.isFinite(ss)) return ws.min;
        const Gs = ws.min + Math.round((ss - ws.min) / ws.step) * ws.step,
          us = Math.min(ws.max, Math.max(ws.min, Gs));
        return Math.round(1e3 * us) / 1e3
      },
      Us = ss => `${Math.round(ss)}%`,
      Ps = ss => Us(100 * ss),
      xs = ss => `${ss.toFixed(1)}\xd7`,
      qs = [{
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
      ks = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Qs = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Ms = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ls = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Cs = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      ms = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      gs = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      rs = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Ds = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      ys = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Fs = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      zs = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Os = {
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
      Is = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      es = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Bs = us.g.map((ss => {
        let {
          group: ws,
          actions: Gs
        } = ss;
        const us = Gs.map((ss => ({
          kind: "action",
          action: ss
        })));
        return {
          titleKey: Is[ws],
          rows: "gameplay" === ws ? [...es, ...us] : us
        }
      })),
      Hs = ns.ab.filter((ss => "Home" !== ss)),
      Ts = 1e4;
    class hs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ss, this.openButton = ws, this.accepts = Gs, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ss, ws) {
        var Gs;
        this.updateIgnored(ss, ws);
        const us = ws - (null !== (Gs = this.startMs) && void 0 !== Gs ? Gs : ws) >= 250;
        for (const ns of Hs)
          if (ns !== this.cancelButton && us && !this.ignoredUntilMs.has(ns) && ss.wasPressed(ns) && this.accepts(ns)) return {
            kind: "bind",
            button: ns
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ss.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = ws
        }
        return null === this.cancelDownAtMs ? null : ss.isHeld(this.cancelButton) && ws - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ss.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ss) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ss - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ss, ws) {
        if (null === this.startMs) {
          this.startMs = ws;
          for (const ws of Hs) ss.isDown(ws) && this.ignoredUntilMs.set(ws, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, ws + 250)
        }
        for (const [Gs, us] of this.ignoredUntilMs) {
          const ns = ss.isDown(Gs);
          us === 1 / 0 ? ns || Gs !== this.openButton ? ns || this.ignoredUntilMs.delete(Gs) : this.ignoredUntilMs.set(Gs, ws + 250) : ws >= us ? this.ignoredUntilMs.delete(Gs) : ns && this.ignoredUntilMs.set(Gs, 1 / 0)
        }
      }
    }
    const Ss = 6e3;
    class ts {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ss, ws) {
        let {
          pressed: Gs,
          held: us
        } = ss;
        if (Gs) {
          const ss = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ss && ws - ss < 1500 ? [...this.pressesAtMs, ws] : [ws], this.pressesAtMs.length >= 3) return 1
        }
        return us ? (this.downAtMs ??= ws, Math.min(1, (ws - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11239: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    let us = null;
    const ns = function(ss) {
        const ws = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return us = ws, () => {
          us === ws && (us = null)
        }
      },
      cs = () => {
        var ss;
        return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
      }
  },
  7299: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => Es
    });
    var us = Gs(67);
    const ns = new WeakMap,
      cs = ss => {
        var ws;
        const Gs = ss.closest("[data-pad-slider]");
        return Gs && null !== (ws = ns.get(Gs)) && void 0 !== ws ? ws : null
      },
      Es = (ss, ws) => {
        const Gs = (0, us.useRef)(ws);
        Gs.current = ws, (0, us.useEffect)((() => {
          if (ss.current) return ((ss, ws) => (ns.set(ss, ws), () => {
            ns.get(ss) === ws && ns.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              Gs.current.adjust(ss)
            },
            setFraction: ss => {
              Gs.current.setFraction(ss)
            },
            endDrag: () => {
              Gs.current.endDrag()
            }
          })
        }), [ss])
      }
  },
  11254: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      g: () => ns
    });
    var us = Gs(25);
    const ns = "localBlockBroken";

    function cs() {
      return {
        onPlayerChangeBlock(ss, ws, Gs, cs, Es, Ks) {
          "Air" === Ks && us.j.bo(ns)
        }
      }
    }
  },
  11244: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(1442);

    function ns(ss, ws) {
      var Gs, ns;
      try {
        const Gs = (0, us.d)();
        if ("function" === typeof Gs) {
          const us = new Gs(ss, ws);
          if (us.type === ss) return us
        }
      } catch {}
      const cs = document.createEvent("Event");
      return cs.initEvent(ss, null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.bubbles) && void 0 !== Gs && Gs, null !== (ns = null === ws || void 0 === ws ? void 0 : ws.cancelable) && void 0 !== ns && ns), cs
    }
  },
  10759: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10766: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10774: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10782: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10786: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10795: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10798: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10803: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10809: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10814: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10819: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10827: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10829: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10836: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10840: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10844: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10851: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10855: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10857: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10866: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10869: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10871: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10875: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10882: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10885: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10890: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10896: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10898: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10900: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10903: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10909: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10918: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10926: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10930: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10933: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10935: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10939: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10941: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10947: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10954: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10962: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10971: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10980: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10984: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10990: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10993: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11002: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11008: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11017: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11019: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11028: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11035: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11037: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11045: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11050: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11053: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11060: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11064: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11073: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11080: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11089: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11093: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11101: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11109: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11118: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11120: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11127: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11135: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11138: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11143: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11152: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11154: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11159: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11163: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11172: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11174: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);