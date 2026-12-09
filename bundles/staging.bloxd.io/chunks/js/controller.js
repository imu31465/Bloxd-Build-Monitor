export const id = 37;
export const ids = [37];
export const modules = {
  10841: (tt, pt, ht) => {
    var Lt = {
      "./nintendo/A.svg": 10848,
      "./nintendo/B.svg": 10856,
      "./nintendo/Down.svg": 10860,
      "./nintendo/Home.svg": 10866,
      "./nintendo/LB.svg": 10870,
      "./nintendo/LS.svg": 10878,
      "./nintendo/LT.svg": 10884,
      "./nintendo/Left.svg": 10892,
      "./nintendo/LeftStick.svg": 10894,
      "./nintendo/Menu.svg": 10899,
      "./nintendo/RB.svg": 10905,
      "./nintendo/RS.svg": 10907,
      "./nintendo/RT.svg": 10912,
      "./nintendo/Right.svg": 10915,
      "./nintendo/RightStick.svg": 10918,
      "./nintendo/Up.svg": 10927,
      "./nintendo/View.svg": 10935,
      "./nintendo/X.svg": 10939,
      "./nintendo/Y.svg": 10942,
      "./playstation/A.svg": 10950,
      "./playstation/B.svg": 10957,
      "./playstation/Down.svg": 10964,
      "./playstation/Home.svg": 10968,
      "./playstation/LB.svg": 10973,
      "./playstation/LS.svg": 10982,
      "./playstation/LT.svg": 10989,
      "./playstation/Left.svg": 10994,
      "./playstation/LeftStick.svg": 10999,
      "./playstation/Menu.svg": 11006,
      "./playstation/RB.svg": 11008,
      "./playstation/RS.svg": 11017,
      "./playstation/RT.svg": 11021,
      "./playstation/Right.svg": 11024,
      "./playstation/RightStick.svg": 11028,
      "./playstation/Up.svg": 11036,
      "./playstation/View.svg": 11043,
      "./playstation/X.svg": 11045,
      "./playstation/Y.svg": 11048,
      "./steamdeck/A.svg": 11053,
      "./steamdeck/B.svg": 11059,
      "./steamdeck/Down.svg": 11066,
      "./steamdeck/Home.svg": 11070,
      "./steamdeck/LB.svg": 11076,
      "./steamdeck/LS.svg": 11085,
      "./steamdeck/LT.svg": 11091,
      "./steamdeck/Left.svg": 11099,
      "./steamdeck/LeftStick.svg": 11106,
      "./steamdeck/Menu.svg": 11114,
      "./steamdeck/RB.svg": 11122,
      "./steamdeck/RS.svg": 11125,
      "./steamdeck/RT.svg": 11133,
      "./steamdeck/Right.svg": 11136,
      "./steamdeck/RightStick.svg": 11144,
      "./steamdeck/Up.svg": 11152,
      "./steamdeck/View.svg": 11158,
      "./steamdeck/X.svg": 11160,
      "./steamdeck/Y.svg": 11162,
      "./xbox/A.svg": 11168,
      "./xbox/B.svg": 11170,
      "./xbox/Down.svg": 11172,
      "./xbox/Home.svg": 11175,
      "./xbox/LB.svg": 11181,
      "./xbox/LS.svg": 11188,
      "./xbox/LT.svg": 11190,
      "./xbox/Left.svg": 11198,
      "./xbox/LeftStick.svg": 11202,
      "./xbox/Menu.svg": 11211,
      "./xbox/RB.svg": 11213,
      "./xbox/RS.svg": 11216,
      "./xbox/RT.svg": 11225,
      "./xbox/Right.svg": 11233,
      "./xbox/RightStick.svg": 11237,
      "./xbox/Up.svg": 11240,
      "./xbox/View.svg": 11245,
      "./xbox/X.svg": 11247,
      "./xbox/Y.svg": 11254
    };

    function Rt(tt) {
      var pt = At(tt);
      return ht(pt)
    }

    function At(tt) {
      if (!ht.o(Lt, tt)) {
        var pt = new Error("Cannot find module '" + tt + "'");
        throw pt.code = "MODULE_NOT_FOUND", pt
      }
      return Lt[tt]
    }
    Rt.keys = function() {
      return Object.keys(Lt)
    }, Rt.resolve = At, tt.exports = Rt, Rt.id = 10841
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
  11334: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      f: () => At,
      j: () => bt,
      n: () => Gt
    });
    var Lt = ht(2419);

    function Rt() {
      var tt, pt;
      return null !== (tt = null === (pt = Lt.d.get("_spectatorHud")) || void 0 === pt ? void 0 : pt.watchingId) && void 0 !== tt ? tt : null
    }

    function At() {
      return null !== Rt()
    }

    function bt(tt) {
      return function() {
        At() || tt(...arguments)
      }
    }

    function Ut(tt, pt) {
      if (null === tt || void 0 === tt) return !1;
      const ht = Rt();
      return null === ht ? pt(tt) : `${tt}` === `${ht}`
    }

    function Gt(tt) {
      let pt = Rt();
      return Lt.d.subscribe("_spectatorHud", (() => {
        const ht = Rt();
        ht !== pt && (pt = ht, tt(ht))
      }))
    }
  },
  10801: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Ot,
      C: () => rt,
      b: () => bt,
      e: () => Rt,
      g: () => At,
      j: () => Tt,
      n: () => mt,
      r: () => et,
      v: () => Ut,
      y: () => Lt
    });
    const Lt = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Rt = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Lt
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      At = {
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
      bt = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Ut = tt => {
        var pt;
        return null !== (pt = bt.find((pt => pt.includes(tt)))) && void 0 !== pt ? pt : [tt]
      },
      Gt = Object.fromEntries(Rt.flatMap((tt => {
        let {
          group: pt,
          actions: ht
        } = tt;
        return ht.map((tt => [tt, pt]))
      }))),
      et = tt => Gt[tt],
      kt = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      mt = tt => {
        var pt;
        return [et(tt), ...null !== (pt = kt[tt]) && void 0 !== pt ? pt : []]
      },
      Tt = new Set(["menu", "inventory", "keyboard"]),
      Ot = {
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
      rt = new Set(["forward", "backward", "left", "right"])
  },
  10799: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Ct,
      E: () => kt,
      F: () => Mt,
      G: () => Xt,
      b: () => qt,
      d: () => Qt,
      e: () => Tt,
      h: () => Ot,
      k: () => dt,
      o: () => lt,
      s: () => jt,
      t: () => It,
      u: () => st,
      x: () => Dt,
      y: () => ot
    });
    var Lt = ht(10801),
      Rt = ht(10804),
      At = ht(10775),
      bt = ht(10815);
    const Ut = tt => {
        var pt, ht;
        return null !== (pt = null === (ht = Lt.b.find((pt => {
          let [ht] = pt;
          return ht === tt
        }))) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : tt
      },
      Gt = (tt, pt) => {
        var ht;
        const Rt = Ut(pt);
        return null !== (ht = tt[Rt]) && void 0 !== ht ? ht : Lt.g[Rt]
      },
      et = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((tt => {
        let [pt, ht] = tt;
        return [
          [pt, ht],
          [ht, pt]
        ]
      }))),
      kt = (tt, pt) => null !== tt && void 0 !== tt ? tt : "nintendo" === pt,
      mt = tt => kt((0, Rt.i)().swapConfirmBack, (0, Rt.l)()) && et.get(tt) || tt,
      Tt = tt => Gt((0, Rt.i)().bindings, mt(tt)),
      Ot = tt => Lt.g[Ut(mt(tt))],
      rt = Object.keys(Lt.g),
      ft = tt => "gameplay" === (0, Lt.r)(tt) ? ["gameplay"] : (0, Lt.n)(tt),
      Kt = (tt, pt) => {
        const ht = ft(pt);
        return ft(tt).some((tt => ht.includes(tt)))
      },
      it = (tt, pt, ht) => {
        const Rt = Gt(tt, pt),
          bt = new Set((0, Lt.v)(pt)),
          et = [...bt];
        for (let Lt = et.pop(); Lt; Lt = et.pop())
          for (const pt of rt) {
            const At = Gt(tt, pt);
            bt.has(pt) || At !== ht && At !== Rt || !Kt(Lt, pt) || (bt.add(pt), et.push(pt))
          }
        const kt = {
          ...tt
        };
        for (const mt of bt) {
          const pt = Gt(tt, mt) === Rt ? ht : Rt,
            bt = (0, Lt.n)(mt).some((tt => Lt.j.has(tt)));
          if ((0, At.O)(pt) && bt) return null;
          kt[Ut(mt)] = pt
        }
        for (const At of Object.keys(kt)) kt[At] === Lt.g[At] && delete kt[At];
        return kt
      },
      qt = (tt, pt) => null !== it((0, Rt.i)().bindings, mt(tt), pt),
      ot = (tt, pt) => {
        if (Tt(tt) === pt) return !0;
        const ht = it((0, Rt.i)().bindings, mt(tt), pt);
        return !!ht && ((0, Rt.n)({
          bindings: ht
        }), !0)
      },
      It = (tt, pt) => {
        const ht = (0, Lt.v)(pt);
        return rt.filter((pt => Ut(pt) === pt && !ht.includes(pt) && Gt(tt, mt(pt)) !== Tt(pt)))
      },
      Qt = ["southpaw", "triggersSwapped"],
      Yt = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Bt = tt => Object.keys(Yt[tt]),
      Dt = (tt, pt) => "southpaw" === tt ? pt.swapSticks : Bt(tt).every((ht => Gt(pt.bindings, ht) === Yt[tt][ht])),
      Mt = (tt, pt) => {
        const ht = (0, Rt.i)();
        let At = ht.bindings;
        for (const Rt of Bt(tt)) {
          const ht = pt ? Yt[tt][Rt] : Lt.g[Rt];
          if (At = it(At, Rt, ht), !At) return !1
        }
        return (0, Rt.n)({
          swapSticks: "southpaw" === tt ? pt : ht.swapSticks,
          bindings: At
        }), !0
      },
      Ct = () => {
        (0, Rt.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      jt = () => (0, Rt.i)().swapSticks ? "RightStick" : "LeftStick",
      lt = () => (0, Rt.i)().swapSticks ? "LeftStick" : "RightStick",
      Xt = tt => (0, Rt.i)().swapSticks && (0, At.O)(tt),
      st = tt => Xt(tt) ? jt() : lt(),
      dt = tt => {
        if (Lt.C.has(tt)) return jt();
        const pt = Lt.A[tt];
        return pt && ("leaderboard" !== pt || (0, bt.e)(tt, (0, bt.d)())) ? Tt(pt) : null
      }
  },
  10765: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      ControllerCategory: () => YU,
      ControllerGlyph: () => MR,
      ControllerRoot: () => Qb,
      PadLobbyShortcuts: () => vb,
      PadSneakChip: () => lb,
      PadTooltip: () => sb,
      attachPressToContinue: () => cb,
      getBoundButton: () => kt.e,
      getControllerSettings: () => Tt.i,
      getGlyphForNoaAction: () => kt.k,
      getInventoryCursorState: () => DU,
      getMenuShortcutButton: () => Vh,
      getPadGlyphIconName: () => Mb,
      getPadGlyphIconUrl: () => Cb,
      getPadRepeatTiming: () => ft.f,
      handOverPadFocus: () => CU,
      hasActivePad: () => BU,
      isPadSteppingSlots: () => MU
    });
    const Lt = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Rt = ht(1418),
      At = ht(1716),
      bt = ht(10769),
      Ut = ht(77),
      Gt = ht(22),
      et = ht(26),
      kt = ht(10799),
      mt = ht(10817),
      Tt = ht(10804),
      Ot = ht(10821),
      rt = ht(10775),
      ft = ht(11267),
      Kt = ht(11270),
      it = ht(2071);
    const qt = (tt, pt, ht) => Math.max(pt, Math.min(ht, tt)),
      ot = tt => Math.min(tt.width, tt.height) / 720,
      It = tt => Math.max(.15, tt);
    class Qt {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(tt, pt) {
        const ht = Math.hypot(tt.x, tt.y) >= (tt => Math.max(.3, tt))(pt);
        return this.locked ? (this.locked = ht, !1) : ht
      }
    }
    const Yt = (tt, pt) => {
        const ht = qt(pt.dtMs, 0, 100),
          Lt = ht / 1e3,
          Rt = ot(pt.viewport) * (pt.cursorSpeedPercent / 100),
          At = (0, rt.l)(pt.stick, It(pt.moveDeadzone)),
          bt = Math.hypot(At.x, At.y),
          Ut = ((tt, pt, ht) => {
            if (pt < .3) return 0;
            const Lt = ht / 350;
            return pt >= .85 ? Math.min(1, tt + Lt) : Math.max(0, tt - Lt)
          })(tt.speedRamp, bt, ht);
        let Gt = tt.x,
          et = tt.y;
        if (bt > 0) {
          const tt = .45 + .55 * Ut,
            ht = pt.context.overInteractive ? .45 : 1,
            kt = 1400 * (tt => {
              const pt = qt(tt, 0, 1);
              return .3 * pt + .7 * pt * pt
            })(bt) * Rt * tt * ht;
          Gt += At.x / bt * kt * Lt, et += At.y / bt * kt * Lt
        }
        const kt = Math.hypot(pt.dpad.x, pt.dpad.y);
        if (kt > 0) {
          const tt = 500 * Rt;
          Gt += pt.dpad.x / kt * tt * Lt, et += pt.dpad.y / kt * tt * Lt
        }
        const mt = pt.context.magnetTarget;
        if (mt && bt < .3 && 0 === kt) {
          const tt = ((tt, pt, ht, Lt, Rt) => {
            const At = pt.x - tt.x,
              bt = pt.y - tt.y,
              Ut = Math.hypot(At, bt);
            if (0 === Ut) return {
              x: 0,
              y: 0
            };
            const Gt = Math.min(Ut, Rt * (1 - Lt / .3));
            let et = At / Ut * Gt,
              kt = bt / Ut * Gt;
            if (Lt > 0) {
              const tt = ht.x / Lt,
                pt = ht.y / Lt,
                Rt = et * tt + kt * pt;
              Rt < 0 && (et -= Rt * tt, kt -= Rt * pt)
            }
            return {
              x: et,
              y: kt
            }
          })({
            x: Gt,
            y: et
          }, mt, At, bt, 120 * ot(pt.viewport) * Lt);
          Gt += tt.x, et += tt.y
        }
        return {
          x: qt(Gt, 0, Math.max(0, pt.viewport.width - 1)),
          y: qt(et, 0, Math.max(0, pt.viewport.height - 1)),
          speedRamp: Ut
        }
      },
      Bt = tt => {
        const pt = (0, rt.l)(tt, .2);
        return 0 !== pt.x || 0 !== pt.y
      },
      Dt = (tt, pt) => {
        const ht = (0, rt.l)(tt, .2),
          Lt = Math.hypot(ht.x, ht.y);
        if (0 === Lt) return {
          x: 0,
          y: 0
        };
        const Rt = Lt * Lt * 1600,
          At = qt(pt, 0, 100) / 1e3;
        return {
          x: ht.x / Lt * Rt * At,
          y: ht.y / Lt * Rt * At
        }
      },
      Mt = (tt, pt) => "y" === pt ? tt.scrollHeight > tt.clientHeight + 1 : tt.scrollWidth > tt.clientWidth + 1,
      Ct = (tt, pt) => {
        if (!Mt(tt, pt)) return !1;
        const ht = getComputedStyle(tt),
          Lt = "y" === pt ? ht.overflowY : ht.overflowX;
        return "auto" === Lt || "scroll" === Lt
      },
      jt = (tt, pt, ht) => {
        for (let At = tt instanceof HTMLElement ? tt : null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.parentElement) && void 0 !== Lt ? Lt : null; At; At = At.parentElement) {
          var Lt;
          if (Ct(At, pt)) return At;
          if (At === ht) return null
        }
        if (ht) return null;
        const Rt = document.scrollingElement;
        return Rt instanceof HTMLElement && Mt(Rt, pt) ? Rt : null
      },
      lt = new WeakMap,
      Xt = (tt, pt) => {
        const ht = performance.now(),
          Lt = lt.get(tt);
        if (Lt && Lt.axis === pt && ht - Lt.atMs < 500 && (!Lt.container || Lt.container.isConnected)) return Lt.container;
        const Rt = st(tt, pt);
        return lt.set(tt, {
          axis: pt,
          atMs: ht,
          container: Rt
        }), Rt
      },
      st = (tt, pt) => {
        let ht = Ct(tt, pt) ? tt : null,
          Lt = ht ? ht.clientWidth * ht.clientHeight : 0;
        for (const Rt of tt.querySelectorAll("*")) {
          const tt = Rt.clientWidth * Rt.clientHeight;
          tt > Lt && Ct(Rt, pt) && (ht = Rt, Lt = tt)
        }
        return ht
      },
      dt = (tt, pt, ht) => "y" === pt ? ht < 0 ? tt.scrollTop > 0 : tt.scrollTop + tt.clientHeight < tt.scrollHeight - 1 : ht < 0 ? tt.scrollLeft > 0 : tt.scrollLeft + tt.clientWidth < tt.scrollWidth - 1,
      Wt = (tt, pt, ht) => {
        "y" === pt ? tt.scrollBy({
          top: ht,
          behavior: "instant"
        }) : tt.scrollBy({
          left: ht,
          behavior: "instant"
        })
      },
      ut = tt => {
        if (!tt || tt === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const pt = tt.getBoundingClientRect(),
          ht = Math.max(0, pt.left),
          Lt = Math.max(0, pt.top);
        return new DOMRect(ht, Lt, Math.min(window.innerWidth, pt.right) - ht, Math.min(window.innerHeight, pt.bottom) - Lt)
      },
      Pt = (tt, pt) => tt.left < pt.right && pt.left < tt.right && tt.top < pt.bottom && pt.top < tt.bottom;
    var gt = ht(64),
      Ft = ht(1330),
      nt = ht.n(Ft),
      vt = ht(1504);
    let Zt = 0,
      yt = !1;
    class Nt {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(tt) {
        this.element = tt, this.shownKey = "", this.gap = null
      }
      show(tt) {
        const pt = this.element;
        if (!pt) return;
        const ht = tt ? this.keepOnScreen(pt, tt) : null,
          Lt = ht ? `${ht.left},${ht.top},${ht.width},${ht.height}` : "";
        if (Lt === this.shownKey) return;
        const Rt = "" === this.shownKey;
        this.shownKey = Lt, pt.classList.toggle("Visible", null !== ht), ht && (pt.classList.toggle("Snap", Rt), pt.style.width = `${ht.width}px`, pt.style.height = `${ht.height}px`, pt.style.transform = `translate(${ht.left}px, ${ht.top}px)`, Rt && (pt.offsetWidth, pt.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(tt, pt) {
        var ht;
        const Lt = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!yt){yt=!0;const tt=document.createElement("div");tt.setAttribute("aria-hidden","true"),tt.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(tt),new ResizeObserver((()=>{Zt++})).observe(tt)}return String(Zt)})()}`;
        (null === (ht = this.gap) || void 0 === ht ? void 0 : ht.key) !== Lt && (this.gap = {
          px: parseFloat(getComputedStyle(tt).paddingLeft) || 0,
          key: Lt
        });
        const Rt = this.gap.px + 2,
          At = Math.max(pt.left, Rt),
          bt = Math.max(pt.top, Rt),
          Ut = Math.min(pt.left + pt.width, window.innerWidth - Rt),
          Gt = Math.min(pt.top + pt.height, window.innerHeight - Rt);
        return Ut <= At || Gt <= bt ? pt : {
          left: At,
          top: bt,
          width: Ut - At,
          height: Gt - bt
        }
      }
    }
    const wt = tt => {
      let {
        placer: pt,
        className: ht
      } = tt;
      const Lt = (0, gt.useCallback)((tt => {
        pt.setElement(tt)
      }), [pt]);
      return (0, vt.jsx)("div", {
        ref: Lt,
        className: nt()("PadReticle", ht),
        "aria-hidden": !0
      })
    };
    var xt = ht(11276);
    const Ht = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Vt = new class {
      constructor() {
        this.state = Ht, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(tt) {
        if (pt = this.state, ht = tt, (pt.visible || ht.visible) && (pt.visible !== ht.visible || pt.x !== ht.x || pt.y !== ht.y || pt.pressed !== ht.pressed)) {
          var pt, ht;
          this.state = tt;
          for (const pt of this.listeners) pt(tt)
        }
      }
      hide() {
        this.set(Ht)
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    };
    var ct = ht(11283);
    const zt = (tt, pt) => {
        let {
          kind: ht,
          holding: Lt,
          hasPress: Rt,
          hasBack: At,
          slotHasItem: bt
        } = pt;
        switch (tt) {
          case "primary":
            return "slot" === ht ? "slotPrimary" : "recipe" === ht || "button" === ht ? Rt ? "pressPrimary" : "click" : "textField" === ht ? "openKeyboard" : null;
          case "secondary":
            return "slot" === ht ? "slotSecondary" : "button" !== ht && "recipe" !== ht || !Rt ? null : "pressSecondary";
          case "quickMove":
            return "slot" === ht && bt ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === ht && bt && !Lt ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Lt ? "cancel" : At ? "pressBack" : "close"
        }
      },
      Et = tt => {
        const pt = [];
        if (tt.hotbarPicking) return pt.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), pt.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), pt;
        if (tt.holding) "slot" === tt.kind ? (pt.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), pt.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === tt.kind && pt.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), pt.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), pt.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), tt.openButtonCloses && pt.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var ht;
          "slot" === tt.kind && tt.slotHasItem ? (pt.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), pt.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), pt.push({
            actions: ["inventoryQuickMove"],
            labelKey: tt.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), pt.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), pt.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== tt.kind && "recipe" !== tt.kind || !tt.pressHints ? "button" === tt.kind || "recipe" === tt.kind ? pt.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === tt.kind && pt.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (tt.pressHints.primary && pt.push({
            actions: ["inventoryPrimary"],
            labelKey: tt.pressHints.primary
          }), tt.pressHints.secondary && pt.push({
            actions: ["inventorySecondary"],
            labelKey: tt.pressHints.secondary
          }));
          const Lt = null === (ht = tt.pressHints) || void 0 === ht ? void 0 : ht.back;
          Lt && pt.push({
            actions: ["inventoryClose"],
            labelKey: Lt
          });
          const Rt = [];
          tt.openButtonCloses && Rt.push("inventory"), Lt || Rt.push("inventoryClose"), Rt.length > 0 && pt.push({
            actions: Rt,
            labelKey: "inventoryClose"
          })
        }
        return pt.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), tt.hasCategories ? pt.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : tt.hasList && pt.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), pt
      };
    var St = ht(11286),
      Jt = ht(2828);
    class tp {
      constructor(tt) {
        this.probes = tt, this.byContainer = new Map, this.byParent = new Map
      }
      find(tt, pt) {
        const ht = jt(tt, "y", pt);
        if (!ht) return null;
        let Lt = this.byContainer.get(ht);
        return Lt || (this.probes.push({
          element: ht,
          rect: Rp(ht.getBoundingClientRect())
        }), Lt = {
          container: ht,
          box: ut(ht),
          group: Lp(ht)
        }, this.byContainer.set(ht, Lt)), Lt
      }
      findForParent(tt, pt) {
        let ht = this.byParent.get(tt);
        return void 0 === ht && (ht = this.find(tt, pt), this.byParent.set(tt, ht)), ht
      }
    }
    const pp = new WeakMap;
    let hp = 0;
    const Lp = tt => {
        let pt = pp.get(tt);
        return pt || (pt = "el:" + hp++, pp.set(tt, pt)), pt
      },
      Rp = tt => ({
        left: tt.left,
        top: tt.top,
        width: tt.width,
        height: tt.height
      }),
      Ap = tt => tt.width > 0 && tt.height > 0,
      bp = (tt, pt) => Ap(tt) && tt.left + tt.width > 0 && tt.top + tt.height > 0 && tt.left < pt.width && tt.top < pt.height,
      Up = (tt, pt, ht) => {
        const Lt = tt.top + tt.height / 2;
        return bp(tt, pt) && (!ht || Lt >= ht.top && Lt <= ht.bottom)
      },
      Gp = tt => ({
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2
      }),
      ep = (tt, pt, ht) => tt < 0 ? ht >= 0 ? 0 : pt - 1 : ((tt + ht) % pt + pt) % pt,
      kp = tt => "Left" === tt || "Right" === tt,
      mp = (tt, pt, ht) => {
        const Lt = kp(ht),
          Rt = Lt ? tt.top : tt.left,
          At = Lt ? tt.height : tt.width,
          bt = Lt ? pt.top : pt.left,
          Ut = Lt ? pt.height : pt.width,
          Gt = Math.max(0, Math.max(bt - (Rt + At), Rt - (bt + Ut)));
        return At > 1.5 * Ut ? {
          gap: Gt,
          offset: Math.max(0, bt - Rt) + .1 * Math.max(0, Rt - bt)
        } : {
          gap: Gt,
          offset: Math.abs(bt + Ut / 2 - (Rt + At / 2))
        }
      },
      Tp = (tt, pt, ht) => {
        const Lt = ((tt, pt, ht) => {
          const Lt = Gp(tt),
            Rt = Gp(pt),
            At = kp(ht) ? Math.min(tt.width, pt.width) / 4 : Math.min(tt.height, pt.height) / 4;
          switch (ht) {
            case "Right":
              return Rt.x - Lt.x >= At ? Math.max(0, pt.left - (tt.left + tt.width)) : null;
            case "Left":
              return Lt.x - Rt.x >= At ? Math.max(0, tt.left - (pt.left + pt.width)) : null;
            case "Down":
              return Rt.y - Lt.y >= At ? Math.max(0, pt.top - (tt.top + tt.height)) : null;
            case "Up":
              return Lt.y - Rt.y >= At ? Math.max(0, tt.top - (pt.top + pt.height)) : null
          }
        })(tt, pt, ht);
        if (null === Lt) return null;
        const Rt = mp(tt, pt, ht);
        return Lt + 3 * Rt.gap + .5 * Rt.offset
      },
      Op = (tt, pt) => pt.visible || null !== pt.scrollGroup && pt.scrollGroup === tt.scrollGroup,
      rp = (tt, pt, ht, Lt) => {
        let Rt = null,
          At = 1 / 0;
        for (const bt of pt) {
          if (bt.key === tt.key || !Op(tt, bt) || !Lt(bt)) continue;
          const pt = Tp(tt.rect, bt.rect, ht);
          null !== pt && pt < At && (Rt = bt, At = pt)
        }
        return Rt
      },
      fp = (tt, pt, ht) => {
        const Lt = rp(tt, pt, ht, (() => !0));
        if (!Lt || kp(ht) || null === tt.scrollGroup || Lt.scrollGroup === tt.scrollGroup) return Lt;
        const Rt = rp(tt, pt, ht, (pt => 0 === mp(tt.rect, pt.rect, ht).gap));
        return null !== Rt && void 0 !== Rt ? Rt : Lt
      },
      Kp = (tt, pt, ht) => {
        let Lt = null,
          Rt = 1 / 0;
        for (const At of pt) {
          if (!At.visible || ht && !ht(At)) continue;
          const pt = Gp(At.rect),
            bt = Math.hypot(pt.x - tt.x, pt.y - tt.y);
          bt < Rt && (Lt = At, Rt = bt)
        }
        return Lt
      },
      ip = tt => {
        const {
          rect: pt,
          clip: ht
        } = tt;
        if (!ht) return pt;
        const Lt = Math.max(pt.left, ht.left),
          Rt = Math.max(pt.top, ht.top);
        return {
          left: Lt,
          top: Rt,
          width: Math.min(pt.left + pt.width, ht.left + ht.width) - Lt,
          height: Math.min(pt.top + pt.height, ht.top + ht.height) - Rt
        }
      },
      qp = (tt, pt) => pt.x >= tt.left && pt.x < tt.left + tt.width && pt.y >= tt.top && pt.y < tt.top + tt.height,
      op = (tt, pt) => {
        let ht = null,
          Lt = 1 / 0;
        for (const Rt of pt) {
          const pt = ip(Rt);
          (Rt.visible || Rt.clip) && qp(pt, tt) && (pt.width * pt.height < Lt && (ht = Rt, Lt = pt.width * pt.height))
        }
        return ht
      },
      Ip = tt => {
        let pt = null;
        for (const ht of tt) {
          if (!ht.visible) continue;
          if (!pt) {
            pt = ht;
            continue
          }
          const tt = Math.min(pt.rect.height, ht.rect.height) / 2,
            Lt = ht.rect.top - pt.rect.top;
          (Lt < -tt || Math.abs(Lt) <= tt && ht.rect.left < pt.rect.left) && (pt = ht)
        }
        return pt
      },
      Qp = (tt, pt, ht, Lt, Rt) => {
        const At = Rt % pt,
          bt = Math.floor(Rt / pt);
        return {
          left: tt.left + At * ht,
          top: tt.top + bt * Lt,
          width: tt.width,
          height: tt.height
        }
      },
      Yp = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Bp = ".LazyLoadedItemWrapper",
      Dp = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Mp = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Cp = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      jp = tt => tt.hasAttribute("data-inven-idx") ? "slot" : tt.hasAttribute("data-recipe-key") ? "recipe" : tt.hasAttribute("data-craft-ingredient") || (0, Jt.v)(tt) ? "info" : (0, xt.Q)(tt) ? "textField" : "button",
      lp = (tt, pt) => "slot" === pt ? Number(tt.getAttribute("data-inven-idx")) : null,
      Xp = tt => tt.matches(Bp) ? tt.querySelector(Dp) : tt,
      sp = tt => {
        var pt, ht;
        return {
          element: tt,
          recipe: null !== (pt = tt && (null === (ht = Xp(tt)) || void 0 === ht ? void 0 : ht.getAttribute("data-recipe-key"))) && void 0 !== pt ? pt : null
        }
      },
      dp = tt => {
        const pt = Xp(tt);
        if (!pt) return {
          kind: "pending",
          idx: null
        };
        const ht = jp(pt);
        return {
          kind: ht,
          idx: lp(pt, ht)
        }
      },
      Wp = tt => {
        const pt = [];
        for (const [ht, Lt] of Mp) {
          tt.matches(Lt) && pt.push([ht, tt]);
          for (const Rt of tt.querySelectorAll(Lt)) pt.push([ht, Rt])
        }
        return pt
      },
      Pp = (tt, pt) => {
        for (const [ht, Lt] of tt)
          if (Lt.contains(pt)) return ht;
        return "other"
      },
      gp = (tt, pt, ht, Lt, Rt, At, bt, Ut) => {
        var Gt;
        const et = tt.children,
          kt = Rp(et[0].getBoundingClientRect()),
          mt = [{
            element: et[0],
            rect: kt
          }];
        if (At.push(mt[0]), 0 === kt.width || 0 === kt.height) return;
        let Tt = 1;
        for (; Tt < et.length && Math.abs(et[Tt].getBoundingClientRect().top - kt.top) < 1;) Tt++;
        const Ot = tt => {
            const pt = {
              element: et[tt],
              rect: Rp(et[tt].getBoundingClientRect())
            };
            return At.push(pt), mt.push(pt), pt.rect
          },
          rt = Tt > 1 ? Ot(1).left - kt.left : kt.width,
          ft = et.length > Tt ? Ot(Tt).top - kt.top : kt.height,
          Kt = bt.find(tt, pt);
        let it = null;
        if (Kt) {
          var qt;
          const {
            container: tt,
            box: pt
          } = Kt;
          it = null !== (qt = Ut.get(tt)) && void 0 !== qt ? qt : null, it || (it = {
            top: tt.scrollTop,
            left: tt.scrollLeft,
            box: pt,
            viewport: Lt,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Ut.set(tt, it)), it.probes.push(...mt)
        }
        const ot = Rt.length;
        for (let Bt = 0; Bt < et.length; Bt++) {
          var It, Qt, Yt;
          const tt = et[Bt],
            pt = Qp(kt, Tt, rt, ft, Bt),
            At = tt.firstElementChild ? tt.querySelector(Dp) : null,
            bt = At ? jp(At) : "pending";
          Rt.push({
            key: Lp(tt),
            rect: pt,
            panel: ht,
            scrollGroup: null !== (It = null === Kt || void 0 === Kt ? void 0 : Kt.group) && void 0 !== It ? It : null,
            visible: Up(pt, Lt, null === Kt || void 0 === Kt ? void 0 : Kt.box),
            clip: null !== (Qt = null === Kt || void 0 === Kt ? void 0 : Kt.box) && void 0 !== Qt ? Qt : null,
            element: tt,
            kind: bt,
            idx: At ? lp(At, bt) : null,
            scrollContainer: null !== (Yt = null === Kt || void 0 === Kt ? void 0 : Kt.container) && void 0 !== Yt ? Yt : null
          })
        }
        null === (Gt = it) || void 0 === Gt || Gt.targets.push(...Rt.slice(ot))
      },
      Fp = tt => tt instanceof Element && null !== tt.closest(Bp),
      np = tt => null !== tt.scrollContainer && Fp(tt.element);
    class vp {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(tt, pt, ht, Lt) {
        this.latched = {
          source: tt,
          focusKey: pt,
          sinceMs: ht,
          hold: {
            id: ++this.presses,
            holdMs: Lt
          }
        }
      }
      update(tt, pt, ht) {
        const Lt = this.latched;
        return Lt ? tt && pt === Lt.focusKey ? ht - Lt.sinceMs < Lt.hold.holdMs ? null : (this.latched = null, Lt.source) : (this.latched = null, null) : null
      }
      getHold() {
        var tt, pt;
        return null !== (tt = null === (pt = this.latched) || void 0 === pt ? void 0 : pt.hold) && void 0 !== tt ? tt : null
      }
      reset() {
        this.latched = null
      }
    }
    var Zp = ht(11291);
    const yp = {
        kind: "none"
      },
      Np = tt => ({
        x: tt.clientX,
        y: tt.clientY
      }),
      wp = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class xp {
      constructor() {
        this.hovered = yp, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(tt, pt, ht, Lt, Rt) {
        const At = null !== pt ? {
            kind: "slot",
            idx: pt
          } : ht ? {
            kind: "element",
            element: ht
          } : yp,
          bt = `${Rt}|${Math.round(Lt.clientX)},${Math.round(Lt.clientY)}`,
          Ut = (Gt = this.hovered, et = At, "slot" === Gt.kind && "slot" === et.kind ? Gt.idx === et.idx : "element" === Gt.kind && "element" === et.kind ? Gt.element === et.element : Gt.kind === et.kind);
        var Gt, et;
        if (Ut && bt === this.signature) return;
        const kt = !Ut || Rt !== this.holding || "" === this.signature;
        this.signature = bt, this.holding = Rt, this.lastPoint = Lt;
        const mt = this.hovered;
        if (this.hovered = At, "slot" === At.kind) return this.leaveElement(mt, null, Lt), void(kt ? tt.hover(At.idx, Lt) : tt.moveTo(Lt));
        if (Ut) return void("element" === At.kind ? (0, xt.q)(At.element, At.element, Np(Lt)) : tt.hover(null, Lt));
        tt.hover(null, Lt);
        const Tt = "element" === At.kind ? At.element : null;
        "element" === mt.kind ? (0, xt.q)(mt.element, Tt, Np(Lt)) : Tt && (0, xt.q)(null, Tt, Np(Lt))
      }
      invalidate() {
        this.signature = ""
      }
      clear(tt) {
        const pt = this.hovered;
        this.hovered = yp, this.signature = "", "none" !== pt.kind && (this.leaveElement(pt, null, this.lastPoint), tt && "slot" === pt.kind && tt.hover(null, this.lastPoint))
      }
      leaveElement(tt, pt, ht) {
        "element" === tt.kind && (0, xt.q)(tt.element, pt, Np(ht))
      }
    }
    class Hp {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(tt, pt) {
        Bt(tt) && (this.lastTiltedMs = pt)
      }
      allowsClick(tt) {
        return tt - this.lastTiltedMs > 150
      }
    }
    class Vp {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(tt) {
        return 0 !== (0, rt.l)(tt, .2).y
      }
      step(tt, pt, ht) {
        tt !== this.container && (this.container = tt, this.remainder = 0);
        const Lt = Dt(pt, ht).y;
        if (0 === Lt) return this.remainder = 0, !1;
        const Rt = this.remainder + Lt,
          At = Math.trunc(Rt);
        if (this.remainder = Rt - At, 0 === At) return !1;
        const bt = tt.scrollTop;
        return tt.scrollTop = bt + At, tt.scrollTop !== bt
      }
      current() {
        var tt;
        return null !== (tt = this.container) && void 0 !== tt && tt.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var cp = ht(11300);
    const zp = "[data-pad-inventory-default]",
      ap = ".HotBarGameItemsContainer .InvenItem.Selected",
      Ep = {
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
      Sp = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      Jp = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      th = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      ph = [...Jp, ...th],
      hh = () => {
        return tt = (0, kt.e)("inventory"), !ph.map(kt.e).includes(tt) && !(0, rt.O)(tt);
        var tt
      },
      Lh = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      Rh = (tt, pt) => {
        const ht = !(null === pt || void 0 === pt || !pt.isHolding());
        return function(tt, pt) {
          const ht = tt.find((tt => tt.visible && pt(tt)));
          if (ht) return ht;
          for (var Lt = arguments.length, Rt = new Array(Lt > 2 ? Lt - 2 : 0), At = 2; At < Lt; At++) Rt[At - 2] = arguments[At];
          for (const bt of Rt) {
            const pt = Ip(tt.filter(bt));
            if (pt) return pt
          }
          return Ip(tt)
        }(tt, (tt => {
          const {
            element: pt
          } = tt;
          return pt.matches(zp) || null !== pt.querySelector(zp) || pt.matches(ap)
        }), (tt => "slot" === tt.kind ? ht || null !== tt.idx && !(null === pt || void 0 === pt || !pt.hasItemAt(tt.idx)) : "recipe" === tt.kind || "pending" === tt.kind), (tt => "slot" === tt.kind || "button" === tt.kind))
      };
    class Ah {
      constructor() {
        this.set = null, this.observer = new MutationObserver((tt => {
          tt.some((tt => !Fp(tt.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = tt => {
          this.scrolled(tt.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const tt = [],
              pt = [];
            let ht = !1;
            const Lt = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Rt = new Map,
              At = new tp(pt);
            for (const mt of document.querySelectorAll(Yp)) {
              const kt = Wp(mt);
              ht ||= null !== mt.querySelector(".CreativeCategoryTab");
              for (const ht of mt.querySelectorAll(`${Bp}:first-child`)) {
                const bt = ht.parentElement;
                gp(bt, mt, Pp(kt, bt), Lt, tt, pt, At, Rt)
              }
              for (const ht of mt.querySelectorAll(Dp)) {
                var bt, Ut, Gt, et;
                if (ht.closest(Bp) || ht.closest("[data-pad-ignore]")) continue;
                const Tt = null === (bt = ht.parentElement) || void 0 === bt ? void 0 : bt.closest(Dp);
                if (Tt && mt.contains(Tt)) continue;
                const Ot = jp(ht),
                  rt = lp(ht, Ot);
                if (-1 === rt) continue;
                const ft = Rp(ht.getBoundingClientRect());
                pt.push({
                  element: ht,
                  rect: ft
                });
                const Kt = At.findForParent(ht.parentElement, mt),
                  it = Kt && !Rt.has(Kt.container) ? Kt : null;
                (it ? Ap(ft) : bp(ft, Lt)) && tt.push({
                  key: Lp(ht),
                  rect: ft,
                  panel: Pp(kt, ht),
                  scrollGroup: null !== (Ut = null === it || void 0 === it ? void 0 : it.group) && void 0 !== Ut ? Ut : null,
                  visible: Up(ft, Lt, null === it || void 0 === it ? void 0 : it.box),
                  clip: null !== (Gt = null === it || void 0 === it ? void 0 : it.box) && void 0 !== Gt ? Gt : null,
                  element: ht,
                  kind: Ot,
                  idx: rt,
                  scrollContainer: null !== (et = null === it || void 0 === it ? void 0 : it.container) && void 0 !== et ? et : null
                })
              }
            }
            for (const [mt, Tt] of Rt) Tt.holdsOthers = pt.some((tt => tt.element !== mt && mt.contains(tt.element) && !tt.element.closest(Bp)));
            const kt = new Map;
            for (const mt of tt) kt.set(mt.element, mt);
            return {
              targets: tt,
              byElement: kt,
              hasCategories: ht,
              probes: pt,
              scrollers: Rt
            }
          })(), this.observer.disconnect();
          for (const tt of document.querySelectorAll(Yp)) this.observer.observe(tt, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(tt) {
        !this.set || tt instanceof Element && ((tt, pt) => {
          const ht = tt.scrollers.get(pt);
          if (!ht || ht.holdsOthers || pt.scrollLeft !== ht.left) return !1;
          const Lt = pt.scrollTop - ht.top;
          if (0 === Lt) return !0;
          ht.top = pt.scrollTop;
          for (const Rt of ht.probes) Rt.rect.top -= Lt;
          for (const Rt of ht.targets) Rt.rect.top -= Lt, Rt.visible = Up(Rt.rect, ht.viewport, ht.box);
          return !0
        })(this.set, tt) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((tt => {
          return pt = tt.rect, ht = tt.element.getBoundingClientRect(), !(pt.left === ht.left && pt.top === ht.top && pt.width === ht.width && pt.height === ht.height);
          var pt, ht
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const bh = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(rt.I.map((tt => [tt, (0, ft.e)(rt.L)]))), this.stickRepeat = new rt.d((0, ft.e)(rt.hb)), this.pageUpTimer = (0, ft.e)(rt.cb), this.pageDownTimer = (0, ft.e)(rt.cb), this.stickGate = new Qt, this.pointer = null, this.activePress = null, this.dropLatch = new vp, this.scroller = new Vp, this.scrollStickClick = new Hp, this.hover = new xp, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Nt, this.targets = new Ah, this.hasCategories = !1, this.wasShowing = !1, this.state = Zp.b, this.isActive = () => (0, St.g)(), this.isShowing = () => "inventory" === mt.d.getActiveConsumerName() && (0, Ot.g)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, St.f)()), (0, St.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var tt;
            this.reopenSlotIdx = null !== (tt = this.focused ? dp(this.focused).idx : null) && void 0 !== tt ? tt : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, St.s)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = tt => {
            (0, Ut.unstable_batchedUpdates)((() => {
              this.frame(tt)
            }))
          }, this.shouldBlockRealPointer = tt => tt.isTrusted && !(0, it.o)(tt) && this.isShowing(), this.noteRealPointer = tt => {
            tt instanceof MouseEvent && tt.isTrusted && !(0, it.o)(tt) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = tt.clientX, this.lastRealPointer.y = tt.clientY)
          }, this.wakePressActs = tt => {
            var pt;
            return tt === (0, kt.e)("inventoryClose") ? !(null !== (pt = (0, St.f)()) && void 0 !== pt && pt.isHolding()) : !(tt !== (0, kt.e)("inventory") || !hh()) || ((0, rt.O)(tt) ? this.isNavButton(tt) : th.some((pt => (0, kt.e)(pt) === tt)))
          }
        }
        frame(tt) {
          var pt, ht, Lt, Rt, At;
          const bt = (0, St.f)();
          if (!(0, Ot.g)()) return void(this.wasShowing && (this.endInteraction(bt), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), tt.wokeDevice && this.focusWakePointer(!(null === bt || void 0 === bt || !bt.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Tt.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const Ut = performance.now();
          this.handleNavigation(tt, Ut), this.handlePanels(tt), this.handlePaging(tt, Ut), this.handleScroll(tt), this.handleButtons(tt, Ut, bt), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Gt = this.ensureFocus(),
            et = this.focusContext(bt);
          this.ring.show(Gt);
          const mt = "slot" === et.kind ? et.idx : null,
            rt = null !== (pt = null === (ht = et.actionElement) || void 0 === ht ? void 0 : ht.querySelector(".DoCraftItem")) && void 0 !== pt ? pt : et.actionElement;
          this.pointer ? (this.hover.sync(bt, mt, rt, ((tt, pt) => {
            const ht = pt ? wp() : 0;
            return {
              clientX: tt.x - ht,
              clientY: tt.y - ht
            }
          })(this.pointer, et.holding), et.holding), Vt.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: tt.isHeld((0, kt.e)("inventoryPrimary"))
          })) : Gt && this.focused && this.hover.sync(bt, mt, rt, ((tt, pt) => {
            if (!pt) return {
              clientX: tt.left + tt.width - 10,
              clientY: tt.top + tt.height / 2 - 10
            };
            const ht = wp();
            return {
              clientX: tt.left + tt.width / 2 - ht,
              clientY: tt.top + tt.height / 2 - ht
            }
          })(Gt, et.holding), et.holding), this.publishState({
            showing: !0,
            kind: et.kind,
            holding: et.holding,
            slotHasItem: et.slotHasItem,
            pressHints: null !== (Lt = null === (Rt = et.press) || void 0 === Rt ? void 0 : Rt.hints) && void 0 !== Lt ? Lt : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && np(this.focusTarget),
            openButtonCloses: hh(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === et.kind && !(null === (At = et.actionElement) || void 0 === At || !At.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(tt) {
          var pt;
          const ht = (0, Ot.b)();
          if (!ht) return;
          this.targets.revalidate();
          const Lt = this.getTargets().targets;
          this.setFocus(null !== (pt = op(ht, Lt)) && void 0 !== pt ? pt : tt ? Kp(ht, Lt, (tt => {
            let {
              rect: pt
            } = tt;
            const Lt = Math.max(pt.left - ht.x, 0, ht.x - (pt.left + pt.width)),
              Rt = Math.max(pt.top - ht.y, 0, ht.y - (pt.top + pt.height));
            return Math.hypot(Lt, Rt) <= Math.min(pt.width, pt.height) / 2
          })) : null, !1), "cursor" === (0, Tt.i)().inventoryNavigation && (this.pointer = {
            x: ht.x,
            y: ht.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const tt = this.lastRealPointer;
          if (!tt || "keyboardMouse" !== Gt.b.get("activeInputDevice")) return;
          const pt = document.elementFromPoint(tt.x, tt.y);
          pt && (0, xt.q)(null, pt, tt)
        }
        endInteraction(tt) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const pt of this.dpadTimers.values()) pt.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(tt), this.ring.hide(), this.releasePointer(), this.publishState(Zp.b)
        }
        getTargets() {
          const tt = this.targets.get();
          return this.hasCategories = tt.hasCategories, tt
        }
        currentTarget() {
          var tt;
          return this.focused && null !== (tt = this.getTargets().byElement.get(this.focused)) && void 0 !== tt ? tt : null
        }
        readFocusRect() {
          const tt = this.focused;
          if (null === tt || void 0 === tt || !tt.isConnected || !tt.closest(Yp)) return null;
          const pt = tt.getBoundingClientRect();
          return pt.width > 0 && pt.height > 0 ? {
            left: pt.left,
            top: pt.top,
            width: pt.width,
            height: pt.height
          } : null
        }
        ensureFocus() {
          const tt = this.readFocusRect();
          if (tt || this.pointer) return tt;
          const {
            targets: pt,
            byElement: ht
          } = this.getTargets();
          let Lt = null,
            Rt = !1;
          if (this.lastRect) Lt = Kp(Gp(this.lastRect), pt);
          else {
            var At, bt;
            const tt = ((tt, pt) => {
                const ht = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return ht ? Rh(tt.filter((tt => ht.contains(tt.element))), pt) : null
              })(pt, (0, St.f)()),
              Ut = pt.find((tt => null !== tt.idx && tt.idx === this.reopenSlotIdx)),
              Gt = document.querySelector(ap);
            Rt = null !== tt || void 0 !== Ut, Lt = null !== (At = null !== (bt = null !== tt && void 0 !== tt ? tt : Ut) && void 0 !== bt ? bt : Gt && ht.get(Gt)) && void 0 !== At ? At : Ip(pt)
          }
          return this.setFocus(Lt, Rt), this.lastRect
        }
        setFocus(tt) {
          let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          tt && (this.focused = tt.element, this.focusTarget = tt, this.panelMemory.set(tt.panel, tt.element), pt && tt.scrollContainer && ((tt, pt) => {
            const ht = tt.getBoundingClientRect(),
              Lt = ut(pt),
              Rt = pt.scrollTop;
            return ht.top < Lt.top ? pt.scrollTop -= Lt.top - ht.top : ht.bottom > Lt.bottom && (pt.scrollTop += ht.bottom - Lt.bottom), pt.scrollTop !== Rt
          })(tt.element, tt.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Tt.i)().inventoryNavigation) {
              if (this.lastRect) {
                const tt = Gp(this.lastRect);
                this.pointer = {
                  x: tt.x,
                  y: tt.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const tt = this.lastRect ? Gp(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: tt.x,
            y: tt.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Vt.hide()
        }
        hoverAtPointer() {
          var tt;
          const pt = op(this.pointer, this.getTargets().targets);
          this.focusTarget = pt, (null === pt || void 0 === pt ? void 0 : pt.element) !== this.focused && (this.focused = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.element) && void 0 !== tt ? tt : null, pt && (this.panelMemory.set(pt.panel, pt.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(tt, pt) {
          const ht = this.focusTarget,
            Lt = ht && (0, Tt.i)().cursorMagnetism ? Gp(ip(ht)) : null;
          this.pointer = Yt(this.pointer, {
            stick: tt.leftStick,
            moveDeadzone: (0, Tt.i)().moveDeadzone,
            dpad: pt,
            dtMs: tt.dtMs,
            cursorSpeedPercent: (0, Tt.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Lt
            }
          })
        }
        move(tt) {
          this.targets.revalidate();
          const pt = this.currentTarget();
          pt && this.setFocus(fp(pt, this.getTargets().targets, tt))
        }
        step(tt) {
          const pt = this.pointer;
          if (pt && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((tt, pt, ht) => {
            var Lt;
            const Rt = {
              key: "",
              rect: {
                left: tt.x,
                top: tt.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (Lt = fp(Rt, pt, ht)) && void 0 !== Lt ? Lt : Kp(tt, pt)
          })(pt, this.getTargets().targets, tt));
          this.move(tt)
        }
        isNavButton(tt) {
          return !Jp.some((pt => (0, kt.e)(pt) === tt)) && !(tt === (0, kt.e)("inventory") && hh())
        }
        handleNavigation(tt, pt) {
          const ht = (0, Tt.i)().inventoryNavigation,
            Lt = {
              x: 0,
              y: 0
            };
          let Rt = null;
          for (const Gt of rt.I) {
            const At = this.isNavButton(Gt) && tt.isHeld(Gt);
            At && (Lt.x += Ep[Gt].x, Lt.y += Ep[Gt].y), this.dpadTimers.get(Gt).update(At, pt) && "cursor" !== ht && (Rt ??= Gt)
          }
          const At = this.stickGate.update(tt.leftStick, (0, Tt.i)().moveDeadzone);
          if (Rt && (this.step(Rt), this.stickGate.lock()), "slot" !== ht) {
            const pt = ((tt, pt, ht, Lt) => "hybrid" !== tt ? "cursor" === tt : !Lt && (pt || ht))(ht, null !== this.pointer, At, null !== Rt);
            return pt && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(tt, "cursor" === ht ? Lt : {
              x: 0,
              y: 0
            }))
          }
          const bt = (0, rt.l)(tt.leftStick, (0, Tt.i)().moveDeadzone),
            Ut = this.stickRepeat.update(At ? (0, rt.ib)(bt) : null, pt);
          Ut && this.move(Ut)
        }
        applyCategoryPlace() {
          const tt = this.placeAfterCategory;
          if (!tt) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const pt = Kp(Gp(tt.rect), this.getTargets().targets, (pt => pt.scrollGroup === tt.scrollGroup));
          this.setFocus(pt, !1)
        }
        applyFocusRequest() {
          const tt = (0, St.s)();
          tt && (this.targets.invalidate(), this.setFocus((0, St.c)(this.getTargets().targets, tt)))
        }
        handlePanels(tt) {
          var pt, ht, Lt;
          const Rt = tt.wasPressed((0, kt.e)("inventoryPanelPrevious")),
            At = tt.wasPressed((0, kt.e)("inventoryPanelNext"));
          if (!Rt && !At) return;
          const {
            targets: bt
          } = this.getTargets(), Ut = (Gt = ((tt, pt) => {
            const ht = [];
            for (const Rt of tt) Rt.visible && !ht.includes(Rt.panel) && ht.push(Rt.panel);
            const Lt = tt => {
              const Lt = pt.indexOf(tt);
              return -1 === Lt ? pt.length + ht.indexOf(tt) : Lt
            };
            return ht.sort(((tt, pt) => Lt(tt) - Lt(pt)))
          })(bt, Cp), et = null !== (pt = null === (ht = this.focusTarget) || void 0 === ht ? void 0 : ht.panel) && void 0 !== pt ? pt : null, mt = At ? 1 : -1, 0 === Gt.length ? null : Gt[ep(null === et ? -1 : Gt.indexOf(et), Gt.length, mt)]);
          var Gt, et, mt;
          if (null === Ut) return;
          const Tt = this.panelMemory.get(Ut),
            Ot = bt.filter((tt => tt.panel === Ut)),
            rt = null !== (Lt = Ot.find((tt => tt.element === Tt && tt.visible))) && void 0 !== Lt ? Lt : Rh(Ot, (0, St.f)());
          this.setFocus(rt)
        }
        handlePaging(tt, pt) {
          const ht = (0, kt.e)("menuPageUp"),
            Lt = (0, kt.e)("menuPageDown"),
            Rt = this.pageUpTimer.update(tt.isHeld(ht), pt),
            At = this.pageDownTimer.update(tt.isHeld(Lt), pt);
          if (!Rt && !At) return;
          const bt = At ? 1 : -1;
          if (!tt.wasPressed(At ? Lt : ht) && this.hasCategories) return;
          if ((tt => {
              const pt = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === pt.length) return !1;
              const ht = pt.findIndex((tt => tt.classList.contains("Selected"))),
                Lt = pt[ep(ht, pt.length, tt)];
              return (0, xt.p)(Lt, (0, xt.E)(Lt)), !0
            })(bt)) {
            var Ut, Gt;
            this.targets.invalidate();
            const tt = null !== (Ut = null === (Gt = this.focusTarget) || void 0 === Gt ? void 0 : Gt.scrollGroup) && void 0 !== Ut ? Ut : null,
              pt = this.readFocusRect();
            return void(this.placeAfterCategory = null !== tt && pt && !this.pointer ? {
              rect: pt,
              scrollGroup: tt
            } : null)
          }
          const {
            targets: et
          } = this.getTargets(), mt = this.currentTarget(), Tt = mt && np(mt) ? mt : et.find((tt => np(tt) && tt.visible));
          if (!Tt) return;
          const Ot = ((tt, pt, ht, Lt) => {
            if (null === tt.scrollGroup) return null;
            const Rt = Gp(tt.rect),
              At = Rt.x,
              bt = Rt.y + ("Down" === ht ? Lt : -Lt);
            let Ut = null,
              Gt = 1 / 0;
            for (const et of pt) {
              if (et.scrollGroup !== tt.scrollGroup || et.key === tt.key) continue;
              const pt = Gp(et.rect);
              if ("Down" === ht ? pt.y <= Rt.y : pt.y >= Rt.y) continue;
              const Lt = Math.hypot(pt.x - At, pt.y - bt);
              Lt < Gt && (Ut = et, Gt = Lt)
            }
            return Ut
          })(Tt, et, bt > 0 ? "Down" : "Up", Tt.scrollContainer.clientHeight);
          this.setFocus(null !== Ot && void 0 !== Ot ? Ot : Tt)
        }
        handleScroll(tt) {
          var pt, ht, Lt, Rt, At, bt;
          if (!this.scroller.isScrolling(tt.rightStick)) return void this.scroller.reset();
          const {
            targets: Ut
          } = this.getTargets(), Gt = this.pointer, et = !Gt && this.focusTarget && np(this.focusTarget) ? this.focusTarget.scrollContainer : null, kt = Gt && (null === (pt = Ut.find((tt => tt.clip && qp(tt.clip, Gt)))) || void 0 === pt ? void 0 : pt.scrollContainer), mt = null !== (ht = null !== (Lt = null !== (Rt = this.scroller.current()) && void 0 !== Rt ? Rt : kt) && void 0 !== Lt ? Lt : et) && void 0 !== ht ? ht : null === (At = Ut.find(np)) || void 0 === At ? void 0 : At.scrollContainer;
          if (!mt || !this.scroller.step(mt, tt.rightStick, tt.dtMs)) return;
          this.targets.scrolled(mt);
          const Tt = Gt || (null === (bt = this.focusTarget) || void 0 === bt ? void 0 : bt.scrollContainer) !== mt ? null : this.readFocusRect();
          if (!Tt) return;
          const Ot = ut(mt),
            rt = Gp(Tt);
          if (rt.y < Ot.top || rt.y > Ot.bottom) {
            const tt = this.focusTarget.scrollGroup,
              pt = Kp(rt, this.getTargets().targets, (pt => pt.scrollGroup === tt));
            this.setFocus(pt, !1)
          }
        }
        focusContext(tt) {
          const {
            kind: pt,
            idx: ht
          } = this.focused ? dp(this.focused) : {
            kind: null,
            idx: null
          }, Lt = this.focused ? Xp(this.focused) : null, Rt = Lt ? (0, cp.b)(Lt) : null;
          return {
            kind: pt,
            idx: ht,
            actionElement: Lt,
            press: Rt,
            hasPress: null !== Rt,
            hasBack: !(null === Rt || void 0 === Rt || !Rt.back),
            holding: tt.isHolding(),
            slotHasItem: null !== ht && tt.hasItemAt(ht)
          }
        }
        handleButtons(tt, pt, ht) {
          var Lt, Rt;
          if (!this.activePress || tt.isHeld(this.activePress.button) && (Lt = this.activePress.target, Rt = this.focused, null !== Lt.recipe ? sp(Rt).recipe === Lt.recipe : Rt === Lt.element) || this.releasePress(), this.scrollStickClick.update(tt.rightStick, pt), !this.handleHotbarPick(tt, ht)) {
            for (const [Lt, Rt] of Sp) {
              const At = (0, kt.e)(Rt);
              if (!tt.wasPressed(At) || "openButton" === Lt && !hh()) continue;
              if ("RS" === At && !this.scrollStickClick.allowsClick(pt)) continue;
              const bt = this.focusContext(ht),
                Ut = zt(Lt, bt);
              Ut && this.runIntent(Ut, bt, At, ht)
            }
            this.handleDrop(tt, pt, ht)
          }
        }
        handleHotbarPick(tt, pt) {
          const ht = this.hotbarPick;
          if (!ht) return !1;
          const Lt = tt.wasPressed((0, kt.e)("inventoryPrimary")) || tt.wasPressed((0, kt.e)("inventoryHotbarSwap"));
          if (!Lt && !tt.wasPressed((0, kt.e)("inventoryClose")) && !pt.isHolding()) return !(tt.wasPressed((0, kt.e)("inventory")) && hh());
          const Rt = this.focusTarget;
          Lt && "hotbar" === (null === Rt || void 0 === Rt ? void 0 : Rt.panel) && null !== Rt.idx && Rt.idx !== ht.idx && (pt.swapWithHotbar(Rt.idx, ht.idx), this.afterAction()), this.hotbarPick = null;
          const At = ht.element.isConnected ? this.getTargets().byElement.get(ht.element) : void 0;
          return At && this.setFocus(At), !0
        }
        startHotbarPick(tt) {
          var pt;
          const {
            targets: ht,
            byElement: Lt
          } = this.getTargets(), Rt = document.querySelector(ap), At = null !== (pt = Rt && Lt.get(Rt)) && void 0 !== pt ? pt : ht.find((tt => "hotbar" === tt.panel));
          At && this.focused && (this.hotbarPick = {
            idx: tt,
            element: this.focused
          }, this.setFocus(At))
        }
        focusKey() {
          return this.focused ? Lp(this.focused) : null
        }
        handleDrop(tt, pt, ht) {
          const Lt = (0, kt.e)("inventoryDrop");
          if (tt.wasPressed(Lt)) {
            const tt = (Rt = this.focusContext(ht)).holding ? {
              kind: "held"
            } : "slot" === Rt.kind && Rt.slotHasItem && null !== Rt.idx ? {
              kind: "slot",
              idx: Rt.idx
            } : null;
            return void(tt && (this.dropFrom(tt, !1, ht), this.dropLatch.press(tt, this.focusKey(), pt, Kt.b[(0, Tt.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Rt;
          const At = this.dropLatch.update(tt.isHeld(Lt), this.focusKey(), pt);
          At && ((tt, pt, ht) => "held" === tt.kind ? pt : !pt && ht(tt.idx))(At, ht.isHolding(), ht.hasItemAt) && (this.dropFrom(At, !0, ht), this.afterAction())
        }
        dropFrom(tt, pt, ht) {
          "held" === tt.kind ? ht.dropHeld(pt, this.slotPoint()) : ht.dropSlot(tt.idx, pt)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (tt => {
            const pt = Gp(tt);
            return {
              clientX: pt.x,
              clientY: pt.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(tt, pt, ht, Lt) {
          const Rt = pt.idx,
            At = pt.actionElement;
          switch (At && Lh.has(tt) && (0, it.v)(At), tt) {
            case "slotPrimary":
              Lt.primary(Rt, this.slotPoint());
              break;
            case "slotSecondary":
              Lt.secondary(Rt, this.slotPoint());
              break;
            case "slotQuickMove":
              Lt.quickMove(Rt, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Rt);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(pt.press, "pressPrimary" === tt ? "primary" : "secondary", ht);
              break;
            case "click":
              (0, xt.p)(At, (0, xt.E)(At));
              break;
            case "openKeyboard":
              (0, xt.Q)(At) && (0, xt.N)(At);
              break;
            case "pressBack":
              pt.press.back();
              break;
            case "cancel":
              Lt.cancel();
              break;
            case "close":
              return this.releasePress(), void Lt.close()
          }
          this.afterAction()
        }
        startPress(tt, pt, ht) {
          this.releasePress(), tt.press(pt) && (this.activePress = {
            handlers: tt,
            button: ht,
            target: sp(this.focused)
          })
        }
        releasePress() {
          var tt, pt, ht;
          null === (tt = this.activePress) || void 0 === tt || null === (pt = (ht = tt.handlers).release) || void 0 === pt || pt.call(ht), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(tt) {
          ((tt, pt) => {
            var ht, Lt, Rt, At, bt, Ut;
            return tt.showing === pt.showing && tt.kind === pt.kind && tt.holding === pt.holding && tt.slotHasItem === pt.slotHasItem && (null === (ht = tt.pressHints) || void 0 === ht ? void 0 : ht.primary) === (null === (Lt = pt.pressHints) || void 0 === Lt ? void 0 : Lt.primary) && (null === (Rt = tt.pressHints) || void 0 === Rt ? void 0 : Rt.secondary) === (null === (At = pt.pressHints) || void 0 === At ? void 0 : At.secondary) && (null === (bt = tt.pressHints) || void 0 === bt ? void 0 : bt.back) === (null === (Ut = pt.pressHints) || void 0 === Ut ? void 0 : Ut.back) && tt.hasCategories === pt.hasCategories && tt.hasList === pt.hasList && tt.openButtonCloses === pt.openButtonCloses && tt.steppingSlots === pt.steppingSlots && tt.hotbarPicking === pt.hotbarPicking && tt.quickMoveToHotbar === pt.quickMoveToHotbar && tt.dropStackHold === pt.dropStackHold
          })(tt, this.state) || (this.state = tt, et.m.bm(Zp.e, tt))
        }
      },
      Uh = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Gh = ht(11302),
      eh = ht(424),
      kh = ht(1982),
      mh = ht(10801);
    const Th = "[data-pad-secondary]",
      Oh = tt => tt instanceof HTMLElement && (0, Jt.p)(tt) && !(0, Jt.v)(tt),
      rh = tt => {
        const pt = tt.querySelector(Th);
        if (pt && Oh(pt)) return pt;
        for (const Rt of null !== (ht = null === (Lt = tt.parentElement) || void 0 === Lt ? void 0 : Lt.children) && void 0 !== ht ? ht : []) {
          var ht, Lt;
          if (Rt !== tt && Rt.matches(Th) && Oh(Rt)) return Rt
        }
        return null
      },
      fh = (tt, pt, ht, Lt) => Math.max(0, Math.max(tt, ht) - Math.min(pt, Lt)),
      Kh = (tt, pt, ht, Lt) => Math.max(0, Math.min(pt, Lt) - Math.max(tt, ht)),
      ih = (tt, pt, ht) => {
        const Lt = (tt.left + tt.right) / 2,
          Rt = (tt.top + tt.bottom) / 2,
          At = (pt.left + pt.right) / 2,
          bt = (pt.top + pt.bottom) / 2;
        if ("Left" === ht || "Right" === ht) {
          const Ut = "Right" === ht ? 1 : -1;
          return {
            forwardGap: "Right" === ht ? pt.left - tt.right : tt.left - pt.right,
            centreForward: (At - Lt) * Ut,
            sidewaysGap: fh(tt.top, tt.bottom, pt.top, pt.bottom),
            sidewaysOverlap: Kh(tt.top, tt.bottom, pt.top, pt.bottom),
            centreSideways: Math.abs(bt - Rt),
            startSideways: Math.abs(pt.top - tt.top),
            fromSidewaysSize: tt.bottom - tt.top,
            toSidewaysSize: pt.bottom - pt.top,
            toLength: pt.right - pt.left
          }
        }
        const Ut = "Down" === ht ? 1 : -1;
        return {
          forwardGap: "Down" === ht ? pt.top - tt.bottom : tt.top - pt.bottom,
          centreForward: (bt - Rt) * Ut,
          sidewaysGap: fh(tt.left, tt.right, pt.left, pt.right),
          sidewaysOverlap: Kh(tt.left, tt.right, pt.left, pt.right),
          centreSideways: Math.abs(At - Lt),
          startSideways: Math.abs(pt.left - tt.left),
          fromSidewaysSize: tt.right - tt.left,
          toSidewaysSize: pt.right - pt.left,
          toLength: pt.bottom - pt.top
        }
      },
      qh = tt => tt.centreForward > .5 && tt.forwardGap >= -tt.toLength / 2,
      oh = tt => {
        const pt = tt.sidewaysOverlap > 0 ? 0 : 2 * tt.fromSidewaysSize,
          ht = tt.fromSidewaysSize > 1.5 * tt.toSidewaysSize ? tt.startSideways : tt.centreSideways;
        return Math.max(0, tt.forwardGap) + 3 * tt.sidewaysGap + pt + .1 * ht
      },
      Ih = (tt, pt) => Kh(tt.top, tt.bottom, pt.top, pt.bottom) > 0 || pt.bottom - pt.top > pt.right - pt.left,
      Qh = (tt, pt, ht, Lt, Rt, At) => {
        const bt = Rt ? Bh(tt, pt, ht, Rt) : new Set,
          Ut = Mh(tt, pt, ht, bt);
        return Ut < 0 && bt.size > 0 && At ? Yh(tt, pt, ht, At) : Lt && Ut >= 0 ? Dh(tt, pt, ht, Lt, Ut, bt) : Ut
      },
      Yh = (tt, pt, ht, Lt) => {
        const Rt = new Set,
          At = Mh(tt, pt, "Up", Rt) >= 0,
          bt = Mh(tt, pt, "Down", Rt) >= 0,
          Ut = new Set;
        return pt.forEach(((pt, ht) => {
          const Rt = pt.top + pt.bottom < tt.top + tt.bottom;
          Lt[ht] && !(Rt ? At : bt) || Ut.add(ht)
        })), Mh(tt, pt, ht, Ut)
      },
      Bh = (tt, pt, ht, Lt) => {
        const Rt = new Set;
        return "Left" !== ht && "Right" !== ht || pt.forEach(((pt, ht) => {
          Lt[ht] && Kh(tt.top, tt.bottom, pt.top, pt.bottom) <= 0 && Rt.add(ht)
        })), Rt
      },
      Dh = (tt, pt, ht, Lt, Rt, At) => {
        const bt = ih(tt, pt[Rt], ht).forwardGap;
        let Ut = Rt,
          Gt = Lt[Rt],
          et = 1 / 0;
        return pt.forEach(((pt, kt) => {
          const mt = Lt[kt];
          if (At.has(kt) || mt < Gt || mt === Gt && Ut === Rt) return;
          const Tt = ih(tt, pt, ht);
          if (!qh(Tt) || Tt.forwardGap < 0 || Tt.forwardGap >= bt) return;
          const Ot = oh(Tt);
          (mt > Gt || Ot < et) && (Ut = kt, Gt = mt, et = Ot)
        })), Ut
      },
      Mh = (tt, pt, ht, Lt) => {
        let Rt = -1,
          At = 1 / 0;
        if (pt.forEach(((pt, bt) => {
            const Ut = ((tt, pt, ht) => {
              const Lt = ih(tt, pt, ht);
              if (!qh(Lt)) return null;
              const Rt = Math.max(0, Lt.forwardGap);
              return Lt.sidewaysOverlap <= 0 && Lt.sidewaysGap > 2 * (Rt + 1) ? null : oh(Lt)
            })(tt, pt, ht);
            null !== Ut && Ut < At && !Lt.has(bt) && (At = Ut, Rt = bt)
          })), Rt < 0) return -1;
        const bt = pt[Rt],
          Ut = ih(tt, bt, ht).forwardGap;
        let Gt = Ut,
          et = Rt;
        return pt.forEach(((pt, At) => {
          if (At === Rt || Lt.has(At) || !((tt, pt, ht) => {
              const Lt = "Left" === ht || "Right" === ht,
                Rt = Lt ? Kh(tt.top, tt.bottom, pt.top, pt.bottom) : Kh(tt.left, tt.right, pt.left, pt.right),
                At = Lt ? Math.min(tt.bottom - tt.top, pt.bottom - pt.top) : Math.min(tt.right - tt.left, pt.right - pt.left);
              return Rt > 0 && Rt >= At / 2
            })(pt, bt, ht)) return;
          const kt = ih(tt, pt, ht);
          qh(kt) && kt.forwardGap + kt.toLength <= Ut + 1 && kt.forwardGap < Gt && (Gt = kt.forwardGap, et = At)
        })), et
      },
      Ch = (tt, pt) => {
        let ht = -1,
          Lt = 1 / 0;
        return pt.forEach(((pt, Rt) => {
          const At = Math.max(pt.left - tt.x, 0, tt.x - pt.right),
            bt = Math.max(pt.top - tt.y, 0, tt.y - pt.bottom),
            Ut = Math.hypot(At, bt);
          Ut < Lt && (Lt = Ut, ht = Rt)
        })), ht
      },
      jh = (tt, pt) => {
        const ht = Math.min(tt.bottom - tt.top, pt.bottom - pt.top) / 2;
        return Math.abs(tt.top - pt.top) > ht ? tt.top - pt.top : tt.left - pt.left
      },
      lh = tt => {
        let pt = -1;
        for (let ht = 0; ht < tt.length; ht++)(pt < 0 || jh(tt[ht], tt[pt]) < 0) && (pt = ht);
        return pt
      };
    var Xh = ht(2093),
      sh = ht(11308),
      dh = ht(11316);
    const Wh = tt => {
        if ("death" !== tt || "inGame" !== Gt.b.get("gameState") || "off" === (0, Tt.i)().quickChat || null === (0, Xh.d)()) return !1;
        const pt = (0, kt.e)("chat");
        return pt !== (0, kt.e)("menuConfirm") && pt !== (0, kt.e)("menuBack")
      },
      uh = new sh.e;
    var Ph = ht(6042),
      gh = ht(11320),
      Fh = ht(11327);
    const nh = tt => {
        let pt = null;
        for (const ht of tt.querySelectorAll("[data-pad-tabs]"))(0, Jt.p)(ht) && (!pt || Number(ht.dataset.padTabs) < Number(pt.dataset.padTabs)) && (pt = ht);
        return pt
      },
      vh = (tt, pt, ht, Lt) => {
        tt.focusWhenFound((() => {
          const Rt = tt.pickInitial(pt);
          if (Rt && !ht.has(Rt) && (null === Lt || void 0 === Lt || !Lt.contains(Rt))) return Rt;
          const At = ((tt, pt) => {
              const ht = pt => tt.getEnabledCandidates(pt).filter((tt => !tt.closest("[data-pad-tabs]")));
              for (const Lt of (0, Jt.i)(pt)) {
                const tt = ht(Lt);
                if (tt.length > 0) return tt
              }
              return ht(pt)
            })(tt, pt).filter((tt => !ht.has(tt))),
            bt = lh(At.map((tt => tt.getBoundingClientRect())));
          return bt >= 0 ? At[bt] : null
        }), 3e3)
      },
      Zh = (tt, pt, ht, Lt) => {
        var Rt;
        const At = ((tt, pt) => {
          if (0 === tt.length) return null;
          const ht = tt.findIndex((tt => "true" === tt.dataset.padSelected));
          return ht < 0 ? pt > 0 ? tt[0] : tt[tt.length - 1] : tt[(ht + pt + tt.length) % tt.length]
        })([...ht.querySelectorAll("[data-pad-tab]")].filter((tt => (0, Jt.p)(tt) && !(0, Jt.v)(tt))), Lt);
        if (!At) return;
        const bt = null !== (Rt = null === tt || void 0 === tt ? void 0 : tt.getFocused()) && void 0 !== Rt ? Rt : null,
          Ut = !(null === bt || void 0 === bt || !bt.isConnected) && ht.contains(bt),
          Gt = tt && !Ut ? new Set(tt.getEnabledCandidates(pt)) : null;
        (0, xt.c)(At), tt && (Gt ? vh(tt, pt, Gt, ht) : tt.setFocus(At, {
          byUser: !0
        }))
      },
      yh = tt => {
        var pt;
        const ht = ut(null !== (pt = jt(tt, "x")) && void 0 !== pt ? pt : tt),
          Lt = (0, Jt.f)(tt).filter((tt => !(0, Jt.v)(tt))),
          Rt = Lt.filter((tt => Pt(tt.getBoundingClientRect(), ht)));
        return (Rt.length > 0 ? Rt : Lt).sort(((tt, pt) => jh(tt.getBoundingClientRect(), pt.getBoundingClientRect())))
      },
      Nh = (tt, pt, ht) => {
        const Lt = [...pt.querySelectorAll("[data-pad-row]")].filter(Jt.p),
          Rt = tt.getFocused(),
          At = Rt ? Lt.findIndex((tt => tt.contains(Rt))) : -1;
        let bt = 0,
          Ut = ht > 0 ? 0 : Lt.length - 1;
        if (At >= 0 && Rt) bt = Math.max(0, yh(Lt[At]).indexOf(Rt)), Ut = At + ht;
        else if (Rt) {
          const tt = Rt.getBoundingClientRect(),
            pt = Lt.map((pt => {
              const Lt = pt.getBoundingClientRect();
              return ht > 0 ? Lt.top >= tt.top : Lt.bottom <= tt.bottom
            }));
          Ut = ht > 0 ? pt.indexOf(!0) : pt.lastIndexOf(!0)
        }
        for (let Gt = Ut; Gt >= 0 && Gt < Lt.length; Gt += ht) {
          const pt = yh(Lt[Gt]);
          if (pt.length > 0) return void tt.setFocus(pt[Math.min(bt, pt.length - 1)], {
            byUser: !0
          })
        }
      },
      wh = (tt, pt, ht) => {
        var Lt, Rt;
        const At = null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.getFocused()) && void 0 !== Lt ? Lt : null,
          bt = null !== At && void 0 !== At && At.closest("[data-pad-row]") ? "x" : "y",
          Ut = null !== (Rt = At ? jt(At, bt, pt) : null) && void 0 !== Rt ? Rt : Xt(pt, bt);
        if (!Ut) return;
        const Gt = At ? (0, xt.E)(At) : null;
        if (Wt(Ut, bt, ht * ("y" === bt ? Ut.clientHeight : Ut.clientWidth) * .85), !tt || !Gt) return;
        const et = ut(Ut),
          kt = tt.getEnabledCandidates(pt).filter((tt => Ut.contains(tt) && Pt(tt.getBoundingClientRect(), et))),
          mt = Ch(Gt, kt.map((tt => tt.getBoundingClientRect())));
        mt >= 0 && tt.setFocus(kt[mt], {
          scroll: !1,
          byUser: !0
        })
      };
    let xh = null;
    const Hh = (tt, pt) => {
        var ht, Lt;
        const Rt = pt.querySelector("[data-pad-friends-column]"),
          At = tt.getFocused();
        if (!Rt || !At || !Rt.contains(At)) return !1;
        const bt = tt.getEnabledCandidates(pt).filter((tt => !Rt.contains(tt))),
          Ut = Ch((0, xt.E)(At), bt.map((tt => tt.getBoundingClientRect()))),
          Gt = null === (ht = xh) || void 0 === ht ? void 0 : ht.deref();
        return tt.setFocus(null !== Gt && void 0 !== Gt && Gt.isConnected ? Gt : null !== (Lt = bt[Ut]) && void 0 !== Lt ? Lt : null, {
          byUser: !0
        }), !0
      },
      Vh = tt => {
        const pt = (0, kt.e)(tt);
        return (0, rt.O)(pt) || mh.y.some((tt => (0, kt.e)(tt) === pt)) ? null : pt
      },
      ch = (tt, pt) => {
        const ht = Vh(pt);
        return null !== ht && tt.wasPressed(ht)
      },
      zh = function(tt, pt, ht) {
        let Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Rt = (tt => {
            var pt, ht;
            return null !== (pt = null === (ht = nh(tt)) || void 0 === ht ? void 0 : ht.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== pt ? pt : null
          })(pt),
          At = tt && Rt ? new Set(tt.getEnabledCandidates(pt)) : null;
        (0, Gh.b)(), ht === eh.q.SETTINGS && (0, kh.i)(Gt.b.get("openEverythingMenuName")) ? Gt.b.set({
          openEverythingMenuName: ht
        }) : (0, kh.I)((0, Fh.d)("padMenuShortcut"), ht, Lt), tt && At && Rt && vh(tt, pt, At, Rt.closest("[data-pad-tabs]"))
      },
      ah = tt => null !== tt.closest(".Dropdown-root") || null !== tt.querySelector(".Dropdown-root.is-open"),
      Eh = tt => null !== (0, gh.b)() && "popup" !== tt.layer.kind && !nh(tt.root) && !ah(tt.root),
      Sh = (0, ft.e)(rt.cb),
      Jh = (0, ft.e)(rt.cb),
      tL = (tt, pt, ht) => {
        if (((tt, pt) => {
            const ht = (0, kt.e)("chat");
            return Wh(pt) && tt.isHeld(ht) ? "hold" === uh.update(tt.wasPressed(ht), tt.isHeld(ht), performance.now(), Kt.b[(0, Tt.i)().tapHoldTime].wheelMs) && (mt.d.consumeButton(ht), et.m.bm(dh.q), !0) : (uh.release(), !1)
          })(pt, ht.layer.kind)) return !0;
        const Lt = ht.root;
        for (const [bt, Ut] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (pt.wasPressed((0, kt.e)(bt))) {
            const pt = ah(Lt) ? null : nh(Lt);
            if (pt) Zh(tt, Lt, pt, Ut);
            else if (Eh(ht)) {
              var Rt;
              const pt = tt ? new Set(tt.getEnabledCandidates(Lt)) : null;
              null !== (Rt = (0, gh.b)()) && void 0 !== Rt && Rt(Ut) && tt && pt && vh(tt, Lt, pt, null)
            } else tt && Nh(tt, Lt, Ut);
            return !0
          } for (const [bt, Ut, Gt] of [
            ["menuPageUp", -1, Sh],
            ["menuPageDown", 1, Jh]
          ]) {
          const ht = (0, kt.e)(bt);
          if (pt.wasPressed(ht) && Gt.reset(), Gt.update(pt.isHeld(ht), performance.now())) return wh(tt, Lt, Ut), !0
        }
        const At = "popup" === ht.layer.kind;
        return ch(pt, "pause") ? (At || (0, kh.s)() && "menu" !== ht.layer.kind || zh(tt, Lt, (0, kh.s)() ? eh.q.SETTINGS : (0, Ph.c)()), !0) : !!ch(pt, "leaderboard") && ("home" === ht.layer.kind ? (tt => {
          const pt = [...tt.querySelectorAll("[data-pad-notifications]")].find(Jt.p);
          pt && (0, xt.c)(pt)
        })(Lt) : At || zh(tt, Lt, eh.q.LOBBY_LEADERBOARD, "inGame" === Gt.b.get("gameState")), !0)
      },
      pL = (tt, pt, ht) => {
        if (tL(tt, pt, ht)) return !0;
        const Lt = "home" === ht.layer.kind;
        if (pt.wasPressed((0, kt.e)("menuSecondary"))) {
          const pt = tt.getFocused(),
            Rt = pt ? rh(pt) : null;
          if (Rt) return (0, xt.c)(Rt), !0;
          if (Lt) {
            const pt = ht.root.querySelector("[data-pad-search] input");
            return pt && (0, Jt.r)(pt, ht.root) ? (tt.setFocus(pt, {
              byUser: !0
            }), (0, xt.c)(pt)) : Gt.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Lt || !ch(pt, "inventory")) && (((tt, pt) => {
          var ht, Lt;
          const Rt = pt.querySelector("[data-pad-friends-column]");
          if (!Rt || !(0, Jt.p)(Rt)) return void(0, kh.I)((0, Fh.d)("padMenuShortcut"), eh.q.SOCIAL);
          if (Hh(tt, pt)) return;
          const At = null !== (ht = null === (Lt = Rt.querySelector("[data-pad-friends-start]")) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : -1 / 0,
            bt = tt.getEnabledCandidates(Rt),
            Ut = bt.filter((tt => tt.getBoundingClientRect().top >= At)),
            Gt = Ut.length > 0 ? Ut : bt,
            et = lh(Gt.map((tt => tt.getBoundingClientRect())));
          tt.setFocus(et >= 0 ? Gt[et] : null, {
            byUser: !0
          })
        })(tt, ht.root), !0)
      },
      hL = tt => {
        var pt, ht, Lt;
        const Rt = (0, xt.I)(tt);
        if (null !== Rt) return Rt;
        const At = (null !== (pt = null !== (ht = null !== (Lt = tt.getAttribute("aria-label")) && void 0 !== Lt ? Lt : tt.getAttribute("title")) && void 0 !== ht ? ht : tt.textContent) && void 0 !== pt ? pt : "").replace(/\s+/g, " ").trim();
        return At ? `${tt.tagName}:${At.slice(0,100)}` : null
      };
    class LL {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(tt) {
        const pt = this.history.indexOf(tt);
        if (pt >= 0) {
          for (const tt of this.history.splice(pt + 1)) this.remembered.delete(tt);
          return !0
        }
        return this.remembered.delete(tt), this.history.push(tt), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(tt) {
        this.remembered.delete(tt);
        const pt = this.history.indexOf(tt);
        pt >= 0 && this.history.splice(pt, 1)
      }
      remember(tt, pt, ht, Lt) {
        const Rt = hL(pt),
          At = (0, xt.I)(pt),
          bt = null !== At && ((tt, pt) => {
            let ht = 0;
            for (const Lt of tt.querySelectorAll("[data-pad-key], [href]"))
              if ((Lt.getAttribute("data-pad-key") === pt || Lt.getAttribute("href") === pt) && (ht++, ht > 1)) return !0;
            return !1
          })(ht, At) ? Math.max(0, this.twins(Lt(), At).indexOf(pt)) : 0;
        this.remembered.set(tt, {
          element: new WeakRef(pt),
          identity: Rt,
          ordinal: bt
        })
      }
      has(tt) {
        return this.remembered.has(tt)
      }
      recall(tt, pt) {
        var ht, Lt;
        const Rt = this.remembered.get(tt);
        if (!Rt) return null;
        const At = Rt.element.deref();
        if (At && pt.includes(At)) return At;
        if (null === Rt.identity) return null;
        const bt = this.twins(pt, Rt.identity);
        return null !== (ht = null !== (Lt = bt[Rt.ordinal]) && void 0 !== Lt ? Lt : bt[0]) && void 0 !== ht ? ht : null
      }
      twins(tt, pt) {
        return tt.filter((tt => hL(tt) === pt))
      }
    }
    var RL = ht(1490);
    const AL = tt => {
        const pt = [];
        let ht = tt;
        for (; ht && ht !== document.body;) {
          const tt = getComputedStyle(ht).zIndex;
          "auto" !== tt && pt.push(Number(tt) || 0), ht = ht.parentElement
        }
        return pt.reverse()
      },
      bL = (tt, pt) => {
        const ht = ((tt, pt) => {
          const ht = Math.max(tt.length, pt.length);
          for (let At = 0; At < ht; At++) {
            var Lt, Rt;
            const ht = (null !== (Lt = tt[At]) && void 0 !== Lt ? Lt : 0) - (null !== (Rt = pt[At]) && void 0 !== Rt ? Rt : 0);
            if (0 !== ht) return ht
          }
          return 0
        })(AL(tt), AL(pt));
        if (0 !== ht) return ht > 0;
        if (tt.contains(pt)) return !1;
        if (pt.contains(tt)) return !0;
        const Lt = tt.compareDocumentPosition(pt);
        return !!(Lt & Node.DOCUMENT_POSITION_PRECEDING) || !(Lt & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      UL = (tt, pt) => {
        var ht;
        return null !== (ht = bL(tt.root, pt.root)) && void 0 !== ht ? ht : tt.order > pt.order
      },
      GL = (tt, pt) => pt.some((pt => !pt.contains(tt) && !tt.contains(pt) && !0 === bL(pt, tt)));
    let eL = null,
      kL = null,
      mL = -1;
    const TL = () => {
        var tt;
        const pt = null === (tt = document.timeline) || void 0 === tt ? void 0 : tt.currentTime,
          ht = "number" === typeof pt ? pt : null;
        if (null !== ht && ht === kL && mL === (0, RL.c)()) return eL;
        let Lt = null;
        const Rt = [],
          At = [...document.querySelectorAll("[data-pad-covers]")].filter(Jt.p);
        for (const bt of (0, RL.e)()) {
          const tt = bt.getRoot(),
            pt = !!tt && (0, Jt.p)(tt) && !GL(tt, At);
          if (bt.shown && !pt && Rt.push(bt), bt.shown = pt, !tt || !pt) continue;
          const ht = {
            layer: bt,
            root: tt,
            order: bt.order
          };
          Lt && !UL(ht, Lt) || (Lt = ht)
        }
        eL = Lt, kL = ht, mL = (0, RL.c)();
        for (const bt of Rt)(0, RL.h)(bt);
        return eL
      },
      OL = () => {
        const tt = TL();
        return !(null === tt || void 0 === tt || !tt.layer.close) && (tt.layer.close(), kL = null, !0)
      },
      rL = () => {
        var tt, pt;
        return null !== (tt = null === (pt = TL()) || void 0 === pt ? void 0 : pt.root) && void 0 !== tt ? tt : null
      },
      fL = tt => tt ? {
        ...tt,
        root: rL()
      } : null;
    let KL = null,
      iL = null,
      qL = (0, Tt.i)().menuNavigation,
      oL = null;
    const IL = new Qt;
    let QL = null;
    et.m.subscribe(Tt.e, (() => {
      const tt = (0, Tt.i)().menuNavigation;
      tt !== qL && (qL = tt, KL = null, iL = null)
    }));
    const YL = () => {
        var tt;
        return null !== (tt = KL) && void 0 !== tt ? tt : (0, Tt.i)().menuNavigation
      },
      BL = tt => {
        if (jL()) {
          if (oL = fL(tt), "hybrid" === YL()) return IL.lock(), void(iL = iL ? null : rL());
          KL = "focus" === YL() ? "cursor" : "focus"
        }
      },
      DL = () => {
        const tt = oL;
        return oL = null, tt
      };
    let ML = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const CL = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const ht = ML.root === tt,
          Lt = ht ? ML.firstSeenMs : pt,
          Rt = ML.has || pt - Lt > 1e3;
        return (!ht || !Rt || pt - ML.atMs > 250) && (ML = {
          root: tt,
          firstSeenMs: Lt,
          atMs: pt,
          has: (0, Jt.m)(tt)
        }), ML.has
      },
      jL = () => {
        const tt = rL();
        return null !== tt && CL(tt)
      },
      lL = () => {
        const tt = TL();
        return iL && (null === tt || void 0 === tt ? void 0 : tt.root) !== iL && (iL = null), (tt => {
          let {
            mode: pt,
            hasLayer: ht,
            hasCandidates: Lt,
            hybridCursorEngaged: Rt
          } = tt;
          return ht ? "cursor" !== pt && Lt() ? "hybrid" === pt && Rt ? "cursor" : "focus" : "cursor" : null
        })({
          mode: YL(),
          hasLayer: null !== tt,
          hasCandidates: () => null !== tt && CL(tt.root),
          hybridCursorEngaged: null !== iL
        })
      },
      XL = () => "hybrid" === YL() && jL(),
      sL = "pad-focused";
    var dL = ht(6459),
      WL = ht(7347);
    const uL = "[data-pad-destructive]",
      PL = `${uL}, [data-pad-back]`,
      gL = tt => ({
        rect: tt.getBoundingClientRect(),
        destructive: tt.matches(uL),
        closes: null !== tt.closest("[data-pad-close-button]"),
        unavailable: tt.matches("[data-pad-unavailable]")
      }),
      FL = tt => {
        let {
          destructive: pt,
          closes: ht,
          unavailable: Lt
        } = tt;
        return pt ? ht ? 2 : 3 : Lt ? 1 : 0
      },
      nL = tt => {
        let pt = -1;
        for (let ht = 0; ht < tt.length; ht++) {
          if (pt < 0) {
            pt = ht;
            continue
          }
          const Lt = tt[ht],
            Rt = tt[pt];
          FL(Lt) === FL(Rt) ? jh(Lt.rect, Rt.rect) < 0 && (pt = ht) : FL(Lt) < FL(Rt) && (pt = ht)
        }
        return pt
      },
      vL = "[data-pad-tabs]",
      ZL = "[data-pad-tab]",
      yL = (tt, pt) => {
        const ht = tt.querySelector(`${ZL}[data-pad-selected='true']`);
        return ht && pt.includes(ht) ? ht : null
      },
      NL = (tt, pt) => {
        let ht = pt;
        for (let Lt = pt.parentElement; Lt && !Lt.contains(tt); Lt = Lt.parentElement) ht = Lt;
        return ht
      };
    class wL {
      constructor() {
        this.contentReturn = null
      }
      redirect(tt, pt, ht, Lt) {
        var Rt, At;
        const bt = tt.closest(vL),
          Ut = pt.closest(vL);
        var Gt;
        if (Ut && Ut !== bt) return bt || (this.contentReturn = new WeakRef(tt)), null !== (Gt = yL(Ut, ht)) && void 0 !== Gt ? Gt : pt;
        if (!bt || Ut) return pt;
        const et = NL(tt, pt),
          kt = null === (Rt = this.contentReturn) || void 0 === Rt ? void 0 : Rt.deref();
        return kt && et.contains(kt) && ht.includes(kt) ? kt : null !== (At = this.pickRegionStart(et, jt(pt, "y", Lt), ht)) && void 0 !== At ? At : pt
      }
      findTabContent(tt, pt, ht) {
        const Lt = tt.closest(vL);
        if (!Lt || !tt.matches(ZL) || Lt.contains(pt)) return null;
        const Rt = pt.closest(vL);
        if (Rt && Number(Rt.dataset.padTabs) <= Number(Lt.dataset.padTabs)) return null;
        const At = NL(tt, pt);
        return ht.some((tt => At.contains(tt) && !tt.closest(PL))) || !pt.closest(PL) ? At : null
      }
      pickContentStart(tt, pt, ht) {
        return this.contentReturn = null, this.pickRegionStart(tt, jt(tt, "y", ht), pt)
      }
      pickReplacedContentStart(tt, pt, ht, Lt) {
        if (!pt.contains(tt)) return null;
        const Rt = NL(pt, tt),
          At = ht.filter((tt => pt.contains(tt) && !Rt.contains(tt) && !tt.closest(PL)));
        return 0 === At.length ? null : (this.contentReturn = null, this.pickRegionStart(pt, jt(At[0], "y", Lt), At))
      }
      backToStrip(tt, pt, ht) {
        if (tt.closest(vL)) return null;
        const Lt = nh(ht);
        for (const Rt of ht.querySelectorAll(vL)) {
          if (Number(Rt.dataset.padTabs) <= 1 || Rt === Lt) continue;
          const At = yL(Rt, pt),
            bt = At ? NL(tt, Rt).parentElement : null;
          if (At && bt && bt !== ht && ht.contains(bt)) return this.contentReturn = new WeakRef(tt), At
        }
        return null
      }
      pickRegionStart(tt, pt, ht) {
        const Lt = ut(pt),
          Rt = tt => {
            const pt = ht.filter((pt => tt.contains(pt) && !pt.closest(vL) && Pt(pt.getBoundingClientRect(), Lt))),
              Rt = nL(pt.map(gL));
            return Rt >= 0 ? pt[Rt] : null
          };
        for (const At of (0, Jt.i)(tt)) {
          const tt = Rt(At);
          if (tt) return tt
        }
        for (const At of tt.querySelectorAll(vL)) {
          const tt = yL(At, ht);
          if (tt) return tt
        }
        return Rt(tt)
      }
    }
    const xL = "[data-pad-default-focus], .Dropdown-option.is-selected",
      HL = ".Dropdown-root.is-open > .Dropdown-menu",
      VL = "[data-pad-no-step-in]",
      cL = "[data-pad-tabs]",
      zL = "[data-pad-press-area]",
      aL = tt => {
        let pt = tt;
        for (let ht = 0; pt && ht <= 4; ht++, pt = pt.parentElement) {
          const ht = pt.querySelector(".CircleInfo");
          if (ht) return pt === tt || pt.querySelectorAll(Jt.e).length <= 1 ? ht : null;
          if (pt !== tt && pt.querySelectorAll(Jt.e).length > 1) return null
        }
        return null
      },
      EL = (tt, pt, ht) => {
        (0, xt.q)(tt, pt, ht);
        const Lt = null !== tt && void 0 !== tt && tt.isConnected ? aL(tt) : null,
          Rt = aL(pt);
        Lt !== Rt && (0, xt.q)(Lt, Rt, Rt ? (0, xt.E)(Rt) : ht, {
          leaveBelow: tt,
          enterBelow: pt
        })
      },
      SL = tt => tt.getBoundingClientRect(),
      JL = (tt, pt, ht) => {
        const Lt = new Set(ht);
        for (let Rt = tt; Rt; Rt = Rt === pt ? null : Rt.parentElement)
          if (Lt.has(Rt)) return Rt;
        return null
      },
      tR = (tt, pt) => !tt.root || tt.root === pt || pt.matches(HL) && tt.root.contains(pt);
    const pR = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new LL, this.tabStripNav = new wL, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, ft.e)(rt.y), this.dpadRepeats = new Map(rt.I.map((tt => [tt, (0, ft.e)(rt.L)]))), this.stickRepeat = new rt.d((0, ft.e)(rt.hb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const tt = mt.d.register({
            name: "focus",
            isActive: () => (0, Ot.g)() && "focus" === lL(),
            onFrame: tt => {
              this.onFrame(tt)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: tt => (0, mt.h)(tt) || tt === (0, kt.e)("menuConfirm") && (0, xt.M)((0, Ot.b)())
          }),
          pt = (0, RL.l)((tt => {
            const pt = (0, RL.o)(tt);
            null === tt.memoryKey && this.memory.forget(pt), pt === this.layerKey && (this.layerKey = null)
          }));
        let ht = -1 / 0;
        const Lt = bt.h.onFrame((tt => {
            (0, Ot.g)() || tt.timestampMs - ht < 100 || (ht = tt.timestampMs, TL())
          })),
          Rt = tt => {
            tt.isTrusted && tt.target instanceof Element && bt.h.getActivePad() && this.noteChosenStop(tt.target)
          };
        return document.addEventListener("click", Rt, !0), () => {
          tt(), pt(), Lt(), document.removeEventListener("click", Rt, !0), this.deactivate()
        }
      }
      noteChosenStop(tt) {
        var pt, ht;
        const Lt = TL();
        if (!Lt || !Lt.root.contains(tt)) return;
        const Rt = null !== (pt = null === (ht = tt.closest(".Dropdown-root")) || void 0 === ht ? void 0 : ht.querySelector(".Dropdown-control")) && void 0 !== pt ? pt : tt,
          At = JL(Rt, Lt.root, this.getEnabledCandidates(Lt.root));
        if (!At) return;
        const bt = (0, RL.o)(Lt.layer);
        bt === this.layerKey && Lt.root === this.layerRoot || this.beginLayer(Lt, bt), this.wasActive ? this.setFocus(At, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = At, this.lastFocusedCentre = (0, xt.E)(At), this.rememberFocus(At), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
      deactivate() {
        var tt;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const tt of this.dpadRepeats.values()) tt.reset();
          this.stickRepeat.reset(), null !== (tt = this.focused) && void 0 !== tt && tt.isConnected && EL(this.focused, null, (0, xt.E)(this.focused)), this.notify()
        }
      }
      setFocus(tt) {
        var pt;
        let {
          scroll: ht = !0,
          byUser: Lt = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Lt && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), tt === this.focused) return;
        const Rt = null !== (pt = this.focused) && void 0 !== pt && pt.isConnected ? this.focused : null;
        if (this.focused = tt, tt) {
          ht && (tt.classList.add(sL), tt.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Lt && ((tt, pt) => {
            const ht = pt.closest("[data-pad-friends-column]");
            ht && tt && !ht.contains(tt) && (xh = new WeakRef(tt))
          })(Rt, tt);
          const pt = (0, xt.E)(tt);
          this.lastFocusedCentre = pt, this.movedInLayer && this.rememberFocus(tt), EL(Rt, tt, pt), "false" === tt.getAttribute("aria-pressed") && tt.closest("[data-pad-select-on-focus]") && (0, xt.c)(tt)
        } else Rt && EL(Rt, null, (0, xt.E)(Rt));
        this.notify()
      }
      rememberFocus(tt) {
        const pt = this.layerRoot;
        this.layerKey && pt && this.memory.remember(this.layerKey, tt, pt, (() => this.getEnabledCandidates(pt)))
      }
      noteCursorActivation(tt) {
        const pt = TL();
        if (!pt || !pt.root.contains(tt)) return;
        const ht = this.getEnabledCandidates(pt.root),
          Lt = new Set(ht);
        let Rt = tt;
        for (; Rt && !Lt.has(Rt);) Rt = Rt === pt.root ? null : Rt.parentElement;
        if (!(Rt instanceof HTMLElement)) return;
        const At = (0, RL.o)(pt.layer);
        this.memory.enter(At), this.memory.remember(At, Rt, pt.root, (() => ht))
      }
      notePageEnteredByCursor(tt) {
        return this.memory.enter(tt)
      }
      recallStop(tt, pt) {
        return this.findRemembered(tt, pt)
      }
      focusWhenFound(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: tt,
          untilMs: performance.now() + pt,
          holdWhile: ht
        }
      }
      getEnabledCandidates(tt) {
        return (0, Jt.f)(tt).filter((tt => !(0, Jt.v)(tt)))
      }
      onFrame(tt) {
        var pt;
        const ht = TL();
        if (!ht) return;
        const Lt = null !== (pt = this.findOpenDropdown(ht)) && void 0 !== pt ? pt : ht,
          Rt = performance.now(),
          At = (0, RL.o)(Lt.layer);
        if (At !== this.layerKey || Lt.root !== this.layerRoot) {
          const pt = this.focused;
          if (null !== this.layerKey && Lt.root === this.layerRoot && pt && (0, Jt.r)(pt, Lt.root)) this.continueLayer(At, pt), this.wasActive || this.resume(Lt.root, Rt);
          else {
            const pt = !this.wasActive && !tt.wokeDevice,
              bt = "death" === this.layerKind || pt,
              Ut = this.enterLayer(Lt, At);
            "popup" !== Lt.layer.kind || Lt !== ht || Ut ? "menu" === Lt.layer.kind && bt && "inGame" === Gt.b.get("gameState") && !(0, Gh.c)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Rt + dL.b) : (this.pressGuardExtends = pt, this.pressGuardUntilMs = Rt + (pt ? dL.b : bt ? 500 : 250))
          }
        } else this.wasActive || this.resume(Lt.root, Rt);
        if (this.layerKind = Lt.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), tt.wokeDevice && this.focusPointedStop(Lt.root), this.validateFocus(Lt, Rt), Rt < this.pressGuardUntilMs && this.pressGuardExtends && (tt.wasPressed((0, kt.e)("menuConfirm")) || tt.wasPressed((0, kt.e)("menuBack"))) && (this.pressGuardUntilMs = Rt + dL.b), Rt >= this.pressGuardUntilMs && this.handleButtons(tt, Lt)) return;
        const bt = "hybrid" === YL();
        if (bt && (tt => {
            const pt = rL();
            return pt !== QL && (QL = pt, IL.lock()), IL.update(tt, (0, Tt.i)().moveDeadzone)
          })(tt.leftStick)) return Ut = this.getHandoff(), oL = fL(Ut), iL = rL(), void mt.d.handOffHeldInput();
        var Ut;
        this.handleDirections(tt, Lt, Rt, !bt), this.handleScroll(tt, Lt)
      }
      findOpenDropdown(tt) {
        const pt = tt.root.querySelector(HL);
        if (!pt || !(0, Jt.p)(pt)) return null;
        let ht = this.dropdownLayers.get(pt);
        return ht || (this.dropdownLayerCounter++, ht = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: tt.layer.kind,
          getRoot: () => pt,
          close: () => {
            (0, xt.l)(pt)
          },
          memoryKey: null
        }, this.dropdownLayers.set(pt, ht)), {
          layer: ht,
          root: pt,
          order: tt.order
        }
      }
      focusPointedStop(tt) {
        const pt = (0, Ot.b)(),
          ht = pt ? document.elementFromPoint(pt.x, pt.y) : null;
        if (!ht || !tt.contains(ht)) return;
        const Lt = JL(ht, tt, this.getEnabledCandidates(tt));
        Lt && this.setFocus(Lt, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(tt, pt) {
        const ht = this.beginLayer(tt, pt),
          Lt = DL();
        return Lt && tR(Lt, tt.root) ? (this.takeOver(tt.root, Lt, this.enteredLayerAtMs), ht) : (this.restoreLayerFocus(tt.root, ht), ht)
      }
      beginLayer(tt, pt) {
        return this.layerKey = pt, this.layerRoot = tt.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(pt)
      }
      restoreLayerFocus(tt, pt) {
        const ht = pt && this.layerKey ? this.findRemembered(tt, this.layerKey) : null;
        this.restoredFromMemory = null !== ht, this.setFocus(null !== ht && void 0 !== ht ? ht : this.pickInitial(tt, {
          waitForContent: !0
        }))
      }
      continueLayer(tt, pt) {
        this.layerKey = tt;
        const ht = this.memory.enter(tt);
        this.restoreOnFocusLoss = ht, this.movedInLayer && !ht && this.rememberFocus(pt)
      }
      resume(tt, pt) {
        var ht;
        const Lt = DL();
        Lt && tR(Lt, tt) ? this.takeOver(tt, Lt, pt) : null !== (ht = this.focused) && void 0 !== ht && ht.isConnected && EL(null, this.focused, (0, xt.E)(this.focused))
      }
      pickPreferred(tt) {
        var pt;
        return null !== (pt = this.layerKey ? this.findRemembered(tt, this.layerKey) : null) && void 0 !== pt ? pt : this.pickInitial(tt, {
          waitForContent: !0
        })
      }
      findRemembered(tt, pt) {
        return this.memory.has(pt) ? this.memory.recall(pt, this.getEnabledCandidates(tt)) : null
      }
      getHandoff() {
        var tt, pt, ht;
        const Lt = null !== (tt = this.focused) && void 0 !== tt && tt.isConnected ? this.focused : null,
          Rt = null !== (pt = this.layerRoot) && void 0 !== pt && pt.isConnected ? this.layerRoot : null;
        return {
          point: Lt ? (0, xt.E)(Lt) : null !== (ht = this.lastFocusedCentre) && void 0 !== ht ? ht : this.getLayerStartPoint(Rt),
          element: Lt,
          direction: null
        }
      }
      getLayerStartPoint(tt) {
        if (!tt) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const pt = this.pickInitial(tt, {
          includeDisabled: !0
        });
        return (0, xt.E)(null !== pt && void 0 !== pt ? pt : tt)
      }
      takeOver(tt, pt, ht) {
        const {
          element: Lt,
          direction: Rt,
          point: At
        } = pt, bt = Lt instanceof HTMLElement && (0, Jt.r)(Lt, tt) ? Lt : null;
        if (!Rt) {
          const pt = this.focused;
          return bt ? this.setFocus(bt, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(tt, At), void(this.focused && this.focused === pt && this.focused.isConnected && EL(null, this.focused, (0, xt.E)(this.focused)))
        }
        if (this.dpadRepeats.get(Rt).update(!0, ht), bt) return this.setFocus(bt, {
          scroll: !1,
          byUser: !0
        }), void this.move(tt, Rt, ht, !0);
        const Ut = this.getEnabledCandidates(tt),
          Gt = Ut.map(SL),
          et = Qh(new DOMRect(At.x, At.y, 0, 0), Gt, Rt),
          kt = et >= 0 ? et : Ch(At, Gt);
        this.setFocus(kt >= 0 ? Ut[kt] : this.pickInitial(tt), {
          byUser: !0
        })
      }
      focusNearest(tt, pt) {
        const ht = this.getEnabledCandidates(tt),
          Lt = Ch(pt, ht.map(SL));
        this.setFocus(Lt >= 0 ? ht[Lt] : this.pickInitial(tt), {
          byUser: !0
        })
      }
      pickDefault(tt) {
        let {
          includeDisabled: pt = !1,
          exclude: ht = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Lt = [...tt.querySelectorAll(xL)].filter((Lt => (null === ht || void 0 === ht || !ht.has(Lt)) && (pt ? (0, Jt.w)(Lt, tt) : (0, Jt.r)(Lt, tt)))),
          Rt = nL(Lt.map(gL));
        return Rt >= 0 ? Lt[Rt] : null
      }
      pickNewAreaStart(tt, pt) {
        const ht = [...tt.querySelectorAll(zL)].filter(Jt.p);
        for (const Lt of [...(0, Jt.i)(tt), ...ht]) {
          if (pt.has(Lt)) continue;
          const tt = this.getEnabledCandidates(Lt),
            ht = nL(tt.map(gL));
          if (ht >= 0) return tt[ht]
        }
        return null
      }
      pickInitial(tt) {
        let {
          includeDisabled: pt = !1,
          waitForContent: ht = !1,
          enteredAtMs: Lt = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Rt = this.pickDefault(tt, {
          includeDisabled: pt
        });
        if (Rt) return Rt;
        const At = tt => pt ? (0, Jt.f)(tt) : this.getEnabledCandidates(tt);
        let bt = [];
        for (const Tt of (0, Jt.i)(tt))
          if (bt = At(Tt), bt.length > 0) break;
        if (0 === bt.length) {
          if (ht && performance.now() - Lt < 1e4 && (0, Jt.n)(tt)) return null;
          bt = At(tt)
        }
        const Ut = bt.map(SL),
          Gt = ut(null),
          et = bt.filter(((tt, pt) => Pt(Ut[pt], Gt))),
          kt = et.length > 0 ? et : bt,
          mt = nL(kt.map(gL));
        return mt >= 0 ? kt[mt] : null
      }
      validateFocus(tt, pt) {
        if (this.pendingFocus) {
          var ht, Lt;
          const Rt = this.pendingFocus.find();
          if (Rt && (0, Jt.r)(Rt, tt.root)) return this.pendingFocus = null, void this.setFocus(Rt, {
            byUser: !0
          });
          pt > this.pendingFocus.untilMs && (null === (ht = (Lt = this.pendingFocus).holdWhile) || void 0 === ht || !ht.call(Lt)) && (this.pendingFocus = null)
        }
        const Rt = this.focused,
          At = !!Rt && (0, Jt.r)(Rt, tt.root);
        if (!(!At && Rt && Rt === this.lastActivated && pt - this.lastActivatedAtMs < 5e3 && tt.root.contains(Rt) && (0, Jt.p)(Rt) && (0, Jt.v)(Rt))) {
          if (!At && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = pt, void this.restoreLayerFocus(tt.root, !0);
          if ((!At || !this.movedInLayer && !this.scrolledInLayer) && !(pt - this.lastRefocusCheckMs < (At ? 200 : 50)))
            if (this.lastRefocusCheckMs = pt, At) {
              const ht = pt - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(tt.root) : null,
                Lt = null !== ht && void 0 !== ht ? ht : this.restoredFromMemory ? null : this.pickDefault(tt.root);
              Lt && Lt !== Rt && this.setFocus(Lt)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const pt = this.pendingFocus;
                return this.focusNearest(tt.root, this.lastFocusedCentre), void(this.pendingFocus = pt)
              }
              this.setFocus(this.pickPreferred(tt.root))
            }
        }
      }
      handleButtons(tt, pt) {
        if (tt.wasPressed((0, kt.e)("menuToggleCursor"))) return BL(this.getHandoff()), !0;
        if (tt.wasPressed((0, kt.e)("menuBack"))) {
          const tt = (0, xt.l)(pt.root);
          return tt ? this.setFocus(tt, {
            byUser: !0
          }) : Hh(this, pt.root) || ((0, xt.g)(pt.root) ? this.returnToOpener(pt.root) : this.backToStrip(pt.root) || OL()), !0
        }
        const ht = (0, kt.e)("menuConfirm");
        var Lt, Rt;
        tt.wasPressed(ht) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Lt = null === (Rt = this.focused) || void 0 === Rt ? void 0 : Rt.getAttribute("data-pad-repeat")) && void 0 !== Lt ? Lt : null, this.confirmRepeated = tt.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (tt.wasReleased(ht)) {
          const tt = this.confirmPressedOn;
          if (this.confirmPressedOn = null, tt && !this.confirmRepeated && tt === this.focused && tt.isConnected && !(0, Jt.v)(tt)) {
            const ht = tt.matches("[data-pad-tab]") ? tt.closest(cL) : null;
            ht ? this.enterTab(tt, ht, pt.root, performance.now()) : this.activate(tt)
          }
          return !0
        }
        return this.repeatConfirm(tt, ht), pL(this, tt, pt)
      }
      repeatConfirm(tt, pt) {
        const ht = this.confirmPressedOn;
        ht && null !== this.confirmRepeatKey && tt.isHeld(pt) && (ht === this.focused && ht.isConnected && !(0, Jt.v)(ht) && ht.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? ht.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(ht)) : this.confirmRepeatKey = null)
      }
      backToStrip(tt) {
        const pt = this.focused;
        if (!(0, Tt.i)().menuBackToCategories) return !1;
        const ht = null !== pt && void 0 !== pt && pt.isConnected ? this.tabStripNav.backToStrip(pt, this.getEnabledCandidates(tt), tt) : null;
        return ht && this.setFocus(ht, {
          byUser: !0
        }), null !== ht
      }
      returnToOpener(tt) {
        const pt = this.lastActivatedKey;
        pt && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var ht;
          return null !== (ht = this.getEnabledCandidates(tt).find((tt => (0, xt.I)(tt) === pt))) && void 0 !== ht ? ht : null
        })))
      }
      activate(tt) {
        var pt;
        if ((0, WL.d)(tt) || (0, xt.J)(tt)) return;
        this.lastActivatedKey = null !== (pt = (0, xt.I)(tt)) && void 0 !== pt ? pt : this.lastActivatedKey, this.lastActivated = tt, this.lastActivatedAtMs = performance.now(), this.rememberFocus(tt);
        const ht = this.layerRoot;
        if (ht) {
          const pt = new Set(ht.querySelectorAll(xL)),
            Lt = new Set(ht.querySelectorAll(`[data-pad-initial-area], ${zL}`)),
            Rt = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Rt;
            return (0, Jt.r)(tt, ht) ? null : null !== (Rt = this.pickDefault(ht, {
              exclude: pt
            })) && void 0 !== Rt ? Rt : this.pickNewAreaStart(ht, Lt)
          }), 5e3, (() => tt.isConnected && (0, Jt.v)(tt) && performance.now() - Rt < 6e4))
        }(0, xt.c)(tt), (0, xt.h)(tt)
      }
      handleDirections(tt, pt, ht, Lt) {
        const Rt = Wh(pt.layer.kind) ? (0, kt.e)("chat") : null;
        for (const Ut of rt.I) {
          this.dpadRepeats.get(Ut).update(tt.isHeld(Ut), ht) && (Ut !== Rt || tt.wasPressed(Ut)) && this.move(pt.root, Ut, ht, !0)
        }
        const At = Lt ? (0, rt.l)(tt.leftStick, (0, Tt.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          bt = this.stickRepeat.update((0, rt.ib)(At), ht);
        if (bt && this.move(pt.root, bt, ht, !0), this.retryMove && ht >= this.retryMove.atMs) {
          const {
            direction: tt
          } = this.retryMove;
          this.retryMove = null, this.move(pt.root, tt, ht, !1)
        }
      }
      move(tt, pt, ht, Lt) {
        var Rt;
        let At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Rt = this.tabOpenWait) || void 0 === Rt ? void 0 : Rt.wait) && pt === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const bt = this.focused;
        if (!bt || !bt.isConnected) {
          const pt = this.pickInitial(tt);
          return void(pt && this.setFocus(pt, {
            byUser: !0
          }))
        }
        const Ut = "Left" === pt || "Right" === pt,
          Gt = Ut ? (0, WL.d)(bt) : null;
        if (Gt) return void Gt.adjust("Left" === pt ? -1 : 1);
        const et = tt => null !== tt.closest("[data-pad-friends-column]"),
          kt = et(bt),
          mt = SL(bt),
          Tt = Ut || bt.closest(cL) ? null : (tt => {
            const pt = new Map;
            return ht => {
              const Lt = ht.closest(cL);
              if (!Lt) return !1;
              let Rt = pt.get(Lt);
              if (void 0 === Rt) {
                const ht = SL(Lt);
                Rt = Ih(tt, ht) && (ht.right <= tt.left || ht.left >= tt.right), pt.set(Lt, Rt)
              }
              return Rt
            }
          })(mt),
          Ot = null !== bt.closest(VL),
          rt = this.getEnabledCandidates(tt).filter((tt => tt !== bt && (Ut || et(tt) === kt) && !(null !== Tt && void 0 !== Tt && Tt(tt)) && (Ot || !tt.closest(VL)))),
          ft = rt.map(SL),
          Kt = jt(bt, "y", tt),
          it = ut(Kt);
        if (!At && !Pt(mt, it)) {
          const tt = rt.filter(((tt, pt) => Pt(ft[pt], it)));
          if (tt.length > 0) {
            const pt = {
              x: it.left + it.width / 2,
              y: it.top + it.height / 2
            };
            return void this.setFocus(tt[Ch(pt, tt.map(SL))], {
              byUser: !0
            })
          }
        }
        const qt = Ut ? ((tt, pt, ht) => {
            const Lt = SL(tt),
              Rt = tt.closest(cL),
              At = Rt ? SL(Rt) : null;
            return pt.map(((pt, bt) => {
              const Ut = ht[bt];
              if (Ut.bottom > Lt.top && Ut.top < Lt.bottom) return !0;
              const Gt = pt.closest(cL);
              if (Rt && At) return Gt !== Rt && (null !== Gt || Ut.bottom <= At.top || Ut.top >= At.bottom);
              if (Gt) return !Ih(Lt, SL(Gt));
              let et = tt;
              for (let ht = tt.parentElement; ht && !ht.contains(pt); ht = ht.parentElement) et = ht;
              const kt = SL(et);
              return Ut.right > kt.left && Ut.left < kt.right
            }))
          })(bt, rt, ft) : void 0,
          ot = Ut && !bt.closest(cL) ? (tt => tt.map((tt => !tt.closest(PL))))(rt) : void 0,
          It = ((tt, pt) => {
            const ht = [];
            for (let Rt = tt; Rt; Rt = Rt.parentElement) ht.push(Rt);
            const Lt = new Map;
            return ht.forEach(((tt, pt) => {
              Lt.set(tt, ht.length - 1 - pt)
            })), pt.map((tt => {
              for (let pt = tt; pt; pt = pt.parentElement) {
                const tt = Lt.get(pt);
                if (void 0 !== tt) return tt
              }
              return -1
            }))
          })(bt, rt),
          Qt = Ut ? "x" : "y",
          Yt = jt(bt, Qt, tt);
        let Bt = Qh(mt, ft, pt, It, qt, ot);
        if (Bt >= 0 && Yt && !Yt.contains(rt[Bt])) {
          const tt = rt.flatMap(((tt, pt) => Yt.contains(tt) ? [pt] : [])),
            ht = pt => pt && tt.map((tt => pt[tt])),
            Lt = Qh(mt, tt.map((tt => ft[tt])), pt, tt.map((tt => It[tt])), ht(qt), ht(ot));
          Bt = Lt >= 0 ? tt[Lt] : Bt
        }
        if (Bt >= 0) return void this.moveTo(bt, rt[Bt], rt, tt, pt, At);
        if (!Lt) return;
        const Dt = "Right" === pt || "Down" === pt ? 1 : -1;
        if (Yt && dt(Yt, Qt, Dt)) {
          const tt = "y" === Qt ? Yt.clientHeight : Yt.clientWidth;
          Wt(Yt, Qt, Dt * tt * .5), this.retryMove = {
            direction: pt,
            atMs: ht + 80
          }
        }
      }
      moveTo(tt, pt, ht, Lt, Rt, At) {
        const bt = this.tabStripNav.findTabContent(tt, pt, ht);
        bt && "true" !== tt.dataset.padSelected ? this.openTab(tt, bt, Lt, Rt) : At && !bt || this.setFocus(this.tabStripNav.redirect(tt, pt, ht, Lt), {
          byUser: !0
        })
      }
      openTab(tt, pt, ht, Lt) {
        const Rt = pt.parentElement;
        (0, xt.c)(tt), this.focusWhenFound((() => "true" !== tt.dataset.padSelected ? null : pt.isConnected ? this.tabStripNav.pickContentStart(pt, this.getEnabledCandidates(ht), ht) : Rt ? this.tabStripNav.pickReplacedContentStart(tt, Rt, this.getEnabledCandidates(ht), ht) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Lt
        }
      }
      enterTab(tt, pt, ht, Lt) {
        this.move(ht, (tt => {
          const pt = [...tt.querySelectorAll(ZL)].filter((pt => pt.closest(vL) === tt));
          if (pt.length >= 2) {
            const tt = pt[0].getBoundingClientRect(),
              ht = pt[1].getBoundingClientRect();
            return Math.abs(ht.top - tt.top) > Math.abs(ht.left - tt.left) ? "Right" : "Down"
          }
          const ht = tt.getBoundingClientRect();
          return ht.height > ht.width ? "Right" : "Down"
        })(pt), Lt, !1, !0), this.focused !== tt || this.pendingFocus || this.activate(tt)
      }
      handleScroll(tt, pt) {
        const ht = (0, rt.l)(tt.rightStick, .2);
        if (0 === ht.x && 0 === ht.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Lt = tt.dtMs / 1e3;
        for (const At of ["x", "y"]) {
          var Rt;
          const tt = ht[At];
          if (0 === tt) continue;
          const bt = null !== (Rt = jt(this.focused, At, pt.root)) && void 0 !== Rt ? Rt : Xt(pt.root, At);
          if (!bt) continue;
          const Ut = Math.sign(tt) * tt * tt * 1500 * Lt + this.scrollRemainder[At],
            Gt = Math.trunc(Ut);
          this.scrollRemainder[At] = Ut - Gt, 0 !== Gt && (Wt(bt, At, Gt), this.scrolledInLayer = !0)
        }
      }
    };
    var hR = ht(10826);
    var LR = ht(11334),
      RR = ht(11341);
    const AR = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      bR = {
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
          ...AR,
          minIntervalMs: 1e3
        },
        preview: {
          ...AR,
          minIntervalMs: 0
        }
      };
    const UR = new class {
        constructor(tt) {
          this.deps = tt, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = tt => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", tt))
          }
        }
        play(tt, pt) {
          const ht = bR[tt];
          if (!this.deps.isVibrationOn() || ht.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Lt = this.lastPlayedMs[tt];
          if (void 0 !== Lt && pt - Lt < ht.minIntervalMs) return !1;
          const Rt = this.deps.getActuator();
          if (!Rt) return !1;
          this.lastPlayedMs[tt] = pt;
          const {
            duration: At,
            strongMagnitude: bt,
            weakMagnitude: Ut
          } = ht;
          try {
            Rt.playEffect("dual-rumble", {
              duration: At,
              strongMagnitude: bt,
              weakMagnitude: Ut
            }).catch(this.logFailure)
          } catch (Gt) {
            this.logFailure(Gt)
          }
          return !0
        }
      }({
        getActuator: () => (tt => {
          const pt = null === tt || void 0 === tt ? void 0 : tt.vibrationActuator;
          return "function" === typeof(null === pt || void 0 === pt ? void 0 : pt.playEffect) ? pt : null
        })(bt.h.getActiveGamepad()),
        isVibrationOn: () => (0, Tt.i)().vibration,
        isPadInUse: Ot.g
      }),
      GR = tt => {
        UR.play(tt, performance.now())
      };
    var eR = ht(10833),
      kR = ht(5349),
      mR = ht(764),
      TR = ht(39),
      OR = ht(1036);
    class rR {
      constructor(tt) {
        this.deps = tt
      }
      check() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const pt = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!pt) return "skipped";
        const ht = tt ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === ht || this.deps.readReportedVisitId() === ht ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(ht), this.deps.Km(pt, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const fR = "controllerUsageReportedVisit";
    var KR = ht(1631),
      iR = ht(2169),
      qR = ht(1026),
      oR = ht(1760),
      IR = ht(1460);
    const QR = tt => ({
        translationKey: `controller:${tt}`
      }),
      YR = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: QR("padButtonView"),
        Menu: QR("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: QR("padButtonDpadUp"),
        Down: QR("padButtonDpadDown"),
        Left: QR("padButtonDpadLeft"),
        Right: QR("padButtonDpadRight"),
        Home: QR("padButtonHome"),
        LeftStick: QR("padButtonLeftStick"),
        RightStick: QR("padButtonRightStick")
      },
      BR = {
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
          View: QR("padButtonCreate"),
          Menu: QR("padButtonOptions")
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
      DR = (tt, pt) => {
        var ht;
        const Lt = null !== (ht = BR[tt][pt]) && void 0 !== ht ? ht : YR[pt];
        return "string" === typeof Lt ? Lt : (0, Rt.w)(IR.f.get().getCurrentLanguageCode(), Lt.translationKey)
      },
      MR = tt => {
        let {
          glyph: pt,
          family: ht,
          className: Lt
        } = tt;
        const Rt = (0, Ot.v)(),
          At = null !== ht && void 0 !== ht ? ht : Rt,
          bt = (0, eR.f)(At, pt);
        return (0, vt.jsx)("span", {
          className: nt()("ControllerGlyph", Lt),
          role: "img",
          "aria-label": DR(At, pt),
          style: {
            "--pad-glyph-mask": `url(${bt})`,
            "--pad-glyph-aspect": (0, eR.b)(At, pt)
          }
        })
      };
    var CR = ht(2353);
    const jR = tt => {
      let {
        action: pt
      } = tt;
      const {
        t: ht
      } = (0, Rt.A)();
      switch (pt.kind) {
        case "reload":
          return (0, vt.jsx)("span", {
            children: ht("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, vt.jsx)(CR.c, {
            text: pt.description ? [{
              icon: pt.icon
            }, ` ${pt.description}`] : [{
              icon: pt.icon
            }]
          });
        case "touchButton":
          return (0, vt.jsx)(CR.c, {
            text: pt.label
          })
      }
    };
    var lR = ht(11345);
    const XR = tt => {
      let {
        hold: pt
      } = tt;
      return (0, vt.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${pt.holdMs}ms`
        },
        children: (0, vt.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, pt.id)
    };
    var sR = ht(11363),
      dR = ht(11371),
      WR = ht(11378),
      uR = ht(11360);
    const PR = () => {
        const {
          gameState: tt
        } = (0, Gt.l)(["gameState"]), pt = (0, Ot.r)(), [Lt, Rt] = (0, gt.useState)(!1), [At, bt] = (0, gt.useState)(!1);
        return (0, gt.useEffect)((() => {
          "inGame" === tt && Rt(!0)
        }), [tt]), (0, gt.useEffect)((() => {
          if (!Lt) return;
          let tt = null,
            pt = !1;
          return (qR.A ? Promise.all([ht.e(94), ht.e(120), ht.e(346), ht.e(347), ht.e(298), ht.e(282), ht.e(119), ht.e(145)]).then((() => ht(45388))).then((tt => tt.startWasmPadGameplay)) : Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(98), ht.e(95), ht.e(99), ht.e(96), ht.e(97), ht.e(225), ht.e(301), ht.e(319), ht.e(101), ht.e(120), ht.e(289), ht.e(292), ht.e(125), ht.e(229), ht.e(148), ht.e(146), ht.e(100), ht.e(116), ht.e(194), ht.e(195), ht.e(298), ht.e(228)]).then((() => ht(45484))).then((tt => tt.startPadGameplay))).then((ht => {
            pt || (tt = ht())
          })).catch((tt => {
            console.error("Pad gameplay failed to load", tt), pt || bt(!0)
          })), () => {
            var ht;
            pt = !0, null === (ht = tt) || void 0 === ht || ht()
          }
        }), [Lt]), (0, gt.useEffect)((() => {
          At && pt && (bt(!1), KR.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((tt => {
            !0 === tt && (0, iR.reloadBloxd)()
          })))
        }), [At, pt]), (0, vt.jsxs)(vt.Fragment, {
          children: [(0, vt.jsx)(gR, {}), (0, vt.jsx)(FR, {}), (0, vt.jsx)(nR, {})]
        })
      },
      gR = () => {
        const {
          t: tt
        } = (0, Rt.A)(), pt = (0, Ot.r)(), {
          gameState: ht,
          isUiHidden: Lt
        } = (0, Gt.l)(["gameState", "isUiHidden"]), {
          hideButtonHints: At
        } = (0, Tt.q)(), bt = (0, lR.f)(), Ut = (0, lR.g)(), [et, mt] = (0, gt.useState)(WR.b);
        return (0, oR.e)(uR.m, mt), !pt || At || Lt || "inGame" !== ht || !bt && !et ? null : (0, vt.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [bt && (0, vt.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, vt.jsx)(MR, {
              glyph: (0, kt.e)("actionButton")
            }), (0, vt.jsx)(jR, {
              action: bt
            }), Ut && (0, vt.jsx)("span", {
              className: "PadActionHintMore",
              children: tt("controller:gameplayActionWheelHint")
            })]
          }), et && (0, vt.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, vt.jsx)(MR, {
              glyph: (0, kt.e)("pickBlock")
            }), (0, vt.jsx)("span", {
              children: tt("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      FR = () => {
        const {
          t: tt
        } = (0, Rt.A)(), pt = (0, Ot.r)(), {
          gameState: ht,
          isUiHidden: Lt
        } = (0, Gt.l)(["gameState", "isUiHidden"]), [At, bt] = (0, gt.useState)(sR.b);
        return (0, oR.e)(uR.l, bt), pt && !Lt && "inGame" === ht && At ? (0, vt.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, vt.jsx)("span", {
            children: tt("controller:gameplayDropStack")
          }), (0, vt.jsx)(XR, {
            hold: At
          })]
        }) : null
      },
      nR = () => {
        const {
          t: tt
        } = (0, Rt.A)(), pt = (0, Ot.r)(), {
          gameState: ht,
          isUiHidden: Lt
        } = (0, Gt.l)(["gameState", "isUiHidden"]), {
          hideButtonHints: At
        } = (0, Tt.q)(), [bt, Ut] = (0, gt.useState)(dR.c);
        return (0, oR.e)(uR.k, Ut), pt && !Lt && "inGame" === ht && bt ? (0, vt.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!At && (0, vt.jsx)(MR, {
            glyph: (0, kt.e)("attack")
          }), (0, vt.jsx)("span", {
            children: tt("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var vR = ht(11387),
      ZR = ht(2419),
      yR = ht(3941),
      NR = ht(10815);
    const wR = tt => tt && !(0, vR.e)(ZR.d.get("shopInfo")),
      xR = () => {
        const tt = "inGame" === (0, Gt.l)(["gameState"]).gameState;
        return (0, yR.i)("shopInfo", (() => {
          (0, NR.h)(wR(tt))
        })), (0, gt.useEffect)((() => {
          (0, NR.h)(wR(tt))
        }), [tt]), null
      },
      HR = () => {
        const {
          t: tt
        } = (0, Rt.A)(), {
          hideButtonHints: pt
        } = (0, Tt.q)();
        (0, Ot.v)();
        const ht = (0, Zp.h)();
        return (0, gt.useEffect)((() => (() => {
          const tt = mt.d.register({
              name: "inventory",
              isActive: bh.isActive,
              onFrame: bh.onFrame,
              onDeactivate: bh.onDeactivate,
              wakePressActs: bh.wakePressActs
            }),
            pt = tt => {
              bh.noteRealPointer(tt), bh.shouldBlockRealPointer(tt) && tt.stopPropagation()
            };
          for (const bt of Uh) window.addEventListener(bt, pt, !0);
          const ht = (0, St.j)((() => {
              "inventory" !== mt.d.getActiveConsumerName() && bh.forgetSurface()
            })),
            Lt = tt => {
              const pt = tt.target;
              (0, Ot.g)() && (0, ct.i)(pt) && pt.closest(Yp) && (0, St.g)() && (0, St.p)(pt)
            };
          document.addEventListener("focusout", Lt, !0);
          const {
            invalidate: Rt,
            onScroll: At
          } = bh.targets;
          return document.addEventListener("scroll", At, !0), window.addEventListener("resize", Rt), () => {
            tt(), ht();
            for (const tt of Uh) window.removeEventListener(tt, pt, !0);
            document.removeEventListener("scroll", At, !0), document.removeEventListener("focusout", Lt, !0), window.removeEventListener("resize", Rt), bh.targets.disconnect()
          }
        })()), []), (0, vt.jsxs)(vt.Fragment, {
          children: [(0, vt.jsx)(wt, {
            placer: bh.ring,
            className: "InventorySlotCursorRing"
          }), ht.showing && !pt && (0, vt.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Et(ht).map((pt => {
              let {
                actions: Lt,
                labelKey: Rt
              } = pt;
              return (0, vt.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Lt.map((tt => (0, vt.jsx)(MR, {
                  glyph: (0, kt.e)(tt)
                }, tt))), (0, vt.jsx)("span", {
                  children: tt(`controller:${Rt}`)
                }), "inventoryDrop" === Rt && ht.dropStackHold && (0, vt.jsx)(XR, {
                  hold: ht.dropStackHold
                })]
              }, Rt)
            }))
          })]
        })
      },
      VR = [{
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
      cR = tt => Array.from(tt).map((tt => ({
        type: "char",
        char: tt,
        width: 1
      }))),
      zR = function(tt) {
        return {
          type: "command",
          command: tt,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      aR = [zR("page", 2), zR("otherPage"), zR("caretLeft"), zR("space", 3), zR("caretRight"), zR("close", 1.5), zR("submit", 1.5)],
      ER = [zR("page", 2), zR("otherPage"), zR("caretLeft"), zR("space", 2), zR("caretRight"), zR("newline"), zR("close", 1.5), zR("submit", 1.5)],
      SR = [
        [...cR("1234567890"), zR("backspace")], cR("qwertyuiop/"), cR("asdfghjkl'?"), [zR("shift", 2), ...cR("zxcvbnm,.")]
      ],
      JR = [
        [...cR("1234567890"), zR("backspace")], cR("!@#$%^&*()/"), cR('-_=+[]{};:"'), cR("~`|\\<>'\u20ac\xa3,.")
      ],
      tA = {
        letters: SR,
        accents: [
          [...cR("1234567890"), zR("backspace")], cR("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), cR("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [zR("shift", 2), ...cR("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: JR
      },
      pA = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      hA = (tt, pt) => "letters" === tt ? pt ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === tt ? "symbols" : "accents"
      },
      LA = function(tt, pt) {
        const ht = ((tt, pt) => [...tA[tt], pt ? ER : aR])(tt, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === pt) return ht;
        const Lt = Math.min(2, RA(ht[0]) / pt);
        return [Array.from({
          length: pt
        }, ((tt, pt) => ({
          type: "phrase",
          phraseIndex: pt,
          width: Lt
        }))), ...ht]
      },
      RA = tt => tt.reduce(((tt, pt) => tt + pt.width), 0),
      AA = tt => Math.max(...tt.map(RA)),
      bA = (tt, pt) => {
        const ht = tt[pt.row];
        let Lt = (AA(tt) - RA(ht)) / 2;
        for (let Rt = 0; Rt < pt.col; Rt++) Lt += ht[Rt].width;
        return Lt + ht[pt.col].width / 2
      },
      UA = (tt, pt, ht) => {
        let Lt = 0,
          Rt = 1 / 0;
        for (let At = 0; At < tt[pt].length; At++) {
          const bt = Math.abs(bA(tt, {
            row: pt,
            col: At
          }) - ht);
          bt < Rt - 1e-9 && (Lt = At, Rt = bt)
        }
        return Lt
      },
      GA = (tt, pt) => {
        const ht = Math.max(0, Math.min(tt.length - 1, pt.row));
        return {
          row: ht,
          col: Math.max(0, Math.min(tt[ht].length - 1, pt.col))
        }
      },
      eA = (tt, pt, ht) => "once" === tt && pt - ht <= 400 ? "caps" : "off" === tt ? "once" : "off",
      kA = (tt, pt) => "once" === tt && (tt => tt.toLowerCase() !== tt.toUpperCase())(pt) ? "off" : tt,
      mA = (tt, pt, ht) => {
        if ("symbols" === pt || "off" === ht) return tt;
        const Lt = tt.toUpperCase();
        return 1 === Lt.length ? Lt : tt
      };
    var TA = ht(11258),
      OA = ht(11397);
    const rA = {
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
      fA = ["Qb", "nameTag"],
      KA = tt => {
        const pt = tt.target instanceof HTMLTextAreaElement && !fA.includes(tt.kind);
        return LA(tt.page, "chat" === tt.kind ? OA.f.length : 0, pt)
      },
      iA = tt => {
        const pt = tt.getBoundingClientRect(),
          ht = window.innerHeight,
          Lt = pt.top + pt.height / 2 < ht / 2 ? "bottom" : "top",
          Rt = "bottom" === Lt ? ht - pt.bottom - 6 : pt.top - 6;
        return {
          placement: Lt,
          maxHeightPx: Math.min(.46 * ht, Math.max(.3 * ht, Rt))
        }
      },
      qA = tt => {
        (0, Xh.h)(tt) ? (0, Xh.d)().close(): (pR.noteChosenStop(tt), tt.blur())
      };
    class oA {
      constructor(tt) {
        this.host = tt, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(tt, pt) {
        this.phraseTexts = tt, this.phrasesFill = pt
      }
      pressKey(tt) {
        const pt = this.host.getState(),
          ht = KA(pt),
          Lt = ht[tt.row][tt.col];
        this.host.setState({
          ...pt,
          focus: tt,
          preferredX: bA(ht, tt)
        }), "char" === Lt.type ? this.typeChar(Lt.char) : "command" === Lt.type ? this.runCommand(Lt.command) : this.sendPhrase(Lt.phraseIndex)
      }
      runCommand(tt) {
        const pt = this.host.getState();
        switch (tt) {
          case "backspace":
            (0, ct.b)(pt.target);
            break;
          case "space":
            (0, ct.f)(pt.target, " ");
            break;
          case "newline":
            (0, ct.f)(pt.target, "\n");
            break;
          case "caretLeft":
            (0, ct.j)(pt.target, -1);
            break;
          case "caretRight":
            (0, ct.j)(pt.target, 1);
            break;
          case "shift": {
            const tt = performance.now();
            this.host.setState({
              ...pt,
              shift: eA(pt.shift, tt, this.lastShiftPressMs)
            }), this.lastShiftPressMs = tt;
            break
          }
          case "page":
          case "otherPage": {
            const ht = hA(pt.page, pt.accentsFirst)[tt];
            this.host.setState({
              ...pt,
              page: ht,
              focus: GA(KA({
                ...pt,
                page: ht
              }), pt.focus)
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
            (0, Xh.h)(pt.target) && (0, Xh.d)().selectNextChannel()
        }
      }
      submit() {
        var tt, pt;
        const {
          target: ht
        } = this.host.getState();
        this.host.hide(), (0, Xh.h)(ht) ? (0, Xh.d)().submit() : (pR.noteChosenStop(ht), null === (tt = (pt = (0, Xh.f)(ht)).submit) || void 0 === tt || tt.call(pt), document.activeElement === ht && ht.blur())
      }
      close() {
        const {
          target: tt
        } = this.host.getState();
        this.host.hide(), qA(tt)
      }
      typeChar(tt) {
        const {
          target: pt,
          page: ht,
          shift: Lt
        } = this.host.getState();
        (0, ct.f)(pt, mA(tt, ht, Lt)), this.host.setState({
          ...this.host.getState(),
          shift: kA(Lt, tt)
        })
      }
      sendPhrase(tt) {
        if (this.phrasesFill) {
          const {
            target: pt
          } = this.host.getState(), ht = this.phraseTexts[tt];
          ht && (pt.setSelectionRange(0, pt.value.length), (0, ct.f)(pt, ht))
        } else OA.i.claim(performance.now()) && (this.host.hide(), (0, Xh.d)().sendLine(this.phraseTexts[tt]))
      }
    }
    var IA = ht(11280);
    const QA = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      YA = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class BA {
      constructor(tt, pt) {
        this.host = tt, this.editor = pt, this.lastDirection = null, this.navRepeat = new rt.d((0, ft.e)(QA)), this.commandRepeats = new Map(VR.filter((tt => {
          let {
            repeats: pt
          } = tt;
          return pt
        })).map((tt => {
          let {
            command: pt
          } = tt;
          return [pt, (0, ft.e)(YA)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const tt of this.commandRepeats.values()) tt.reset()
      }
      onVisibleFrame(tt) {
        const pt = performance.now();
        for (const {
            command: Rt,
            action: At
          }
          of VR) {
          const ht = (0, kt.e)(At),
            Lt = this.commandRepeats.get(Rt);
          if ((Lt ? Lt.update(tt.isHeld(ht), pt) : tt.wasPressed(ht)) && (this.editor.runCommand(Rt), !this.host.getState().visible)) return
        }
        if (tt.wasPressed((0, kt.e)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const ht = this.readNavDirection(tt);
        this.lastDirection = ht;
        const Lt = this.navRepeat.update(ht, pt);
        Lt && this.navigate(Lt)
      }
      onHiddenFrame(tt, pt) {
        var ht;
        if (tt.wasPressed((0, kt.e)("keyboardClose"))) return void qA(pt);
        const Lt = (0, kt.e)("keyboardType");
        if (tt.wasPressed(Lt)) return mt.d.consumeButton(Lt), void this.host.open(pt);
        const Rt = this.readNavDirection(tt),
          At = null !== Rt && Rt !== this.lastDirection;
        if (this.lastDirection = Rt, !At || (0, Xh.h)(pt)) return;
        const bt = (null === (ht = TL()) || void 0 === ht ? void 0 : ht.root.contains(pt)) || null !== pt.closest(".EntireInventoryWrapper");
        qA(pt), bt && mt.d.handOffHeldInput()
      }
      navigate(tt) {
        const pt = this.host.getState();
        if ("Up" === tt && 0 === pt.focus.row && "chat" === pt.kind) return (0, Xh.d)().stepHistory(), void this.host.setState({
          ...pt
        });
        const ht = ((tt, pt, ht, Lt) => {
          if ("Left" === ht || "Right" === ht) {
            const Lt = tt[pt.row].length,
              Rt = (pt.col + ("Right" === ht ? 1 : -1) + Lt) % Lt,
              At = {
                row: pt.row,
                col: Rt
              };
            return {
              pos: At,
              preferredX: bA(tt, At)
            }
          }
          const Rt = (pt.row + ("Down" === ht ? 1 : -1) + tt.length) % tt.length;
          return {
            pos: {
              row: Rt,
              col: UA(tt, Rt, Lt)
            },
            preferredX: Lt
          }
        })(KA(pt), pt.focus, tt, pt.preferredX);
        this.host.setState({
          ...pt,
          focus: ht.pos,
          preferredX: ht.preferredX
        })
      }
      readNavDirection(tt) {
        for (const pt of rt.I)
          if (tt.isHeld(pt)) return pt;
        return (0, rt.ib)((0, rt.l)(tt.leftStick, (0, Tt.i)().moveDeadzone))
      }
    }
    const DA = ["Up", "Down", "Left", "Right"],
      MA = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const CA = new class {
      constructor() {
        this.state = rA, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new oA(this), this.padInput = new BA(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(tt) {
        const pt = tt.visible !== this.state.visible;
        this.state = tt;
        for (const ht of this.listeners) ht();
        pt && et.m.bm(IA.c, tt.visible)
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      install() {
        const tt = mt.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, ct.i)(document.activeElement),
            onFrame: tt => {
              this.onFrame(tt)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: tt => DA.includes(tt) || !this.state.visible && tt === (0, kt.e)("keyboardType")
          }),
          pt = tt => {
            const pt = tt.target;
            (0, ct.i)(pt) && (pt === this.pendingChatInput || (0, Ot.g)() ? this.open(pt) : this.state.visible && pt !== this.state.target && (this.ownedField = null, this.hide()))
          },
          ht = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Lt = tt => {
            tt.isTrusted && this.state.visible && (tt => !tt.repeat && !MA.has(tt.key) && !(0, TA.b)(tt.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(tt.key))(tt) && this.hide()
          },
          Rt = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...iA(this.state.target)
            })
          };
        document.addEventListener("focusin", pt, !0), document.addEventListener("focusout", ht, !0), window.addEventListener("keydown", Lt, !0), window.addEventListener("resize", Rt);
        const At = et.m.subscribe(uR.e, (() => {
            this.openChat()
          })),
          bt = et.m.subscribe(IA.f, (tt => {
            this.openForField(tt)
          }));
        return () => {
          tt(), document.removeEventListener("focusin", pt, !0), document.removeEventListener("focusout", ht, !0), window.removeEventListener("keydown", Lt, !0), window.removeEventListener("resize", Rt), et.m.unsubscribe(At), et.m.unsubscribe(bt), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const tt = (0, Xh.d)();
        tt ? document.activeElement !== tt.input ? (this.clearPendingChat(), this.pendingChatInput = tt.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), tt.open()) : this.open(tt.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(tt) {
        (0, ct.i)(tt) ? (document.activeElement !== tt && tt.focus(), document.activeElement === tt && this.open(tt)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", tt)
      }
      open(tt) {
        var pt;
        if (this.clearPendingChat(), this.ownedField = tt, this.state.visible && this.state.target === tt) return;
        this.restoreInputMode(), (0, ct.k)(tt), this.savedInputMode = tt.getAttribute("inputmode"), tt.setAttribute("inputmode", "none");
        const ht = {
          ...rA,
          visible: !0,
          target: tt,
          kind: (0, Xh.h)(tt) ? "chat" : null !== (pt = (0, Xh.f)(tt).kind) && void 0 !== pt ? pt : null,
          accentsFirst: (Lt = IR.f.get().getCurrentLanguageCode(), pA.has(Lt)),
          ...iA(tt)
        };
        var Lt;
        const Rt = KA(ht),
          At = ((tt, pt) => {
            for (let ht = 0; ht < tt.length; ht++) {
              const Lt = tt[ht].findIndex((tt => "char" === tt.type && tt.char === pt));
              if (-1 !== Lt) return {
                row: ht,
                col: Lt
              }
            }
            return null
          })(Rt, "q");
        this.padInput.reset(), this.setState({
          ...ht,
          focus: At,
          preferredX: bA(Rt, At)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(rA))
      }
      onFrame(tt) {
        if (this.releaseLostField()) return;
        const pt = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(tt) : (0, ct.i)(pt) && this.padInput.onHiddenFrame(tt, pt)
      }
      releaseLostField() {
        const tt = this.ownedField;
        return !(null === tt || tt.isConnected && document.activeElement === tt) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: tt
        } = this.state;
        tt && (null === this.savedInputMode ? tt.removeAttribute("inputmode") : tt.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var jA = ht(11403),
      lA = ht(5064);
    const XA = new Map(VR.map((tt => {
        let {
          command: pt,
          action: ht
        } = tt;
        return [pt, ht]
      }))),
      sA = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      dA = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Qb: "controller:keyboardTargetBookTitle"
      },
      WA = tt => {
        const pt = (() => {
          const [, tt] = (0, gt.useReducer)((tt => tt + 1), 0);
          return tt
        })();
        (0, gt.useEffect)((() => {
          if (!tt) return;
          const ht = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Rt of ht) tt.addEventListener(Rt, pt);
          document.addEventListener("selectionchange", pt);
          const Lt = new MutationObserver(pt);
          return Lt.observe(tt, {
            attributeFilter: ["placeholder"]
          }), () => {
            Lt.disconnect();
            for (const Lt of ht) tt.removeEventListener(Lt, pt);
            document.removeEventListener("selectionchange", pt)
          }
        }), [tt, pt])
      },
      uA = tt => {
        tt.preventDefault()
      },
      PA = tt => {
        "mouse" !== tt.pointerType && tt.preventDefault()
      },
      gA = () => {
        var tt;
        const {
          t: pt
        } = (0, Rt.A)(), ht = (() => {
          const [tt, pt] = (0, gt.useState)(CA.getState());
          return (0, gt.useEffect)((() => CA.subscribe((() => {
            pt(CA.getState())
          }))), []), tt
        })(), Lt = (0, Ot.r)(), At = (0, gt.useRef)(null);
        (0, Tt.q)(), (0, Ot.v)(), (0, gt.useEffect)((() => {
          const tt = CA.install(),
            pt = null;
          return () => {
            tt(), null === pt || void 0 === pt || pt()
          }
        }), []);
        const bt = (0, jA.p)(),
          Ut = ht.visible && "chat" === ht.kind ? ht.target : null;
        WA(Ut);
        const Gt = null !== (tt = null === Ut || void 0 === Ut ? void 0 : Ut.value) && void 0 !== tt ? tt : "",
          et = (0, OA.c)(Gt, Gt.startsWith("/") ? (0, lA.d)() : [], OA.f.length),
          mt = Gt.startsWith("/"),
          rt = mt ? OA.f.map(((tt, pt) => {
            var ht;
            return null !== (ht = et[pt]) && void 0 !== ht ? ht : ""
          })) : bt;
        if ((0, gt.useEffect)((() => {
            CA.editor.setPhraseRow(rt, mt)
          })), (0, gt.useEffect)((() => {
            const tt = At.current;
            if (tt) return tt.addEventListener("touchstart", uA, {
              passive: !1
            }), () => {
              tt.removeEventListener("touchstart", uA)
            }
          }), [ht.visible]), !ht.visible) return null;
        const ft = KA(ht),
          Kt = AA(ft),
          it = tt => "char" === tt.type ? mA(tt.char, ht.page, ht.shift) : "phrase" === tt.type ? rt[tt.phraseIndex] : (tt => {
            switch (tt) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === ht.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return sA[hA(ht.page, ht.accentsFirst)[tt]];
              case "space":
                return pt("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return pt("chat" === ht.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(tt.command),
          qt = tt => {
            CA.editor.pressKey(tt)
          };
        return (0, vt.jsxs)("div", {
          ref: At,
          className: nt()(Xh.k, "top" === ht.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: ht.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": ft.length,
            "--pad-keyboard-height": `${ht.maxHeightPx}px`
          },
          onPointerDown: PA,
          onMouseDown: uA,
          children: [(0, vt.jsx)(FA, {
            target: ht.target,
            label: ht.kind ? pt(dA[ht.kind]) : ht.target.placeholder || pt("controller:keyboardTargetText")
          }), (0, vt.jsx)("div", {
            className: "PadKeyboardRows",
            children: ft.map(((tt, pt) => (0, vt.jsx)("div", {
              className: nt()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === tt[0].type
              }),
              children: tt.map(((tt, Rt) => {
                const At = Lt && ht.focus.row === pt && ht.focus.col === Rt,
                  bt = "command" === tt.type ? XA.get(tt.command) : void 0;
                return (0, vt.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: tt.width / Kt * 100 + "%"
                  },
                  children: (0, vt.jsxs)("div", {
                    className: nt()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: At,
                      PadKeyboardKeyCommand: "command" === tt.type,
                      PadKeyboardKeyPhrase: "phrase" === tt.type,
                      PadKeyboardKeyActive: "command" === tt.type && "shift" === tt.command && "off" !== ht.shift,
                      PadKeyboardKeySubmit: "command" === tt.type && "submit" === tt.command
                    }),
                    role: "button",
                    onClick: () => {
                      qt({
                        row: pt,
                        col: Rt
                      })
                    },
                    onTouchEnd: tt => {
                      var ht, Lt;
                      tt.preventDefault(), ht = tt.changedTouches[0], Lt = tt.currentTarget.getBoundingClientRect(), ht && ht.clientX >= Lt.left && ht.clientX <= Lt.right && ht.clientY >= Lt.top && ht.clientY <= Lt.bottom && qt({
                        row: pt,
                        col: Rt
                      })
                    },
                    children: [(0, vt.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: it(tt)
                    }), Lt && bt && (0, vt.jsx)(MR, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, kt.e)(bt)
                    })]
                  })
                }, Rt)
              }))
            }, pt)))
          })]
        })
      },
      FA = tt => {
        let {
          target: pt,
          label: ht
        } = tt;
        WA(pt);
        const Lt = (0, gt.useRef)(null),
          Rt = (0, gt.useRef)(null),
          At = pt instanceof HTMLTextAreaElement;
        (0, gt.useLayoutEffect)((() => {
          const tt = Lt.current,
            pt = Rt.current;
          At ? tt.scrollTop = pt.offsetTop - tt.clientHeight / 2 : tt.scrollLeft = pt.offsetLeft - tt.clientWidth / 2
        }));
        const {
          value: bt,
          start: Ut,
          end: Gt
        } = (0, ct.o)(pt), et = "password" === pt.type ? "\u2022".repeat(bt.length) : bt;
        return (0, vt.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, vt.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: ht
          }), (0, vt.jsxs)("div", {
            ref: Lt,
            className: nt()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: At
            }),
            children: [(0, vt.jsx)("span", {
              children: et.slice(0, Ut)
            }), (0, vt.jsx)("span", {
              ref: Rt,
              className: "PadKeyboardCaret"
            }), Ut !== Gt && (0, vt.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: et.slice(Ut, Gt)
            }), (0, vt.jsx)("span", {
              children: et.slice(Gt)
            }), 0 === et.length && pt.placeholder && pt.placeholder !== ht && (0, vt.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: pt.placeholder
            })]
          })]
        })
      };
    var nA = ht(1702),
      vA = ht(5803);
    const ZA = function() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        return pt.map(kt.e)
      },
      yA = (tt, pt) => {
        const ht = Vh(tt);
        return ht ? [{
          glyphs: [ht],
          labelKey: pt
        }] : []
      },
      NA = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      wA = "--pad-hint-bar-clearance",
      xA = "[data-pad-hint-bar-avoid]",
      HA = tt => {
        const pt = [];
        for (const ht of tt)(0, Jt.p)(ht) && pt.push(ht.getBoundingClientRect());
        return pt
      },
      VA = tt => {
        if (!tt) return null;
        const pt = TL(),
          ht = pt ? HA(((tt, pt) => {
            const ht = tt.closest(xA);
            return ht ? [ht] : ("popup" === pt ? document : tt).querySelectorAll(xA)
          })(pt.root, pt.layer.kind)) : [],
          Lt = !pt || pt.root.hasAttribute("data-pad-shows-hud");
        if (((0, vA.f)(null === pt || void 0 === pt ? void 0 : pt.layer.kind, (0, vA.g)()) || Lt) && ht.push(...HA(document.querySelectorAll(NA.join(",")))), 0 === ht.length) return null;
        const {
          width: Rt,
          height: At
        } = tt.getBoundingClientRect(), bt = window.innerHeight - 8, Ut = (0, vA.m)(bt, {
          width: Rt,
          height: At
        }, window.innerWidth / 2, ht, 8);
        return Ut === bt ? null : Math.round(window.innerHeight - Ut)
      },
      cA = tt => {
        const pt = document.documentElement.style,
          ht = tt ? `${Math.round(window.innerHeight-tt.getBoundingClientRect().top)}px` : "";
        pt.getPropertyValue(wA) !== ht && (ht ? pt.setProperty(wA, ht) : pt.removeProperty(wA))
      },
      zA = () => {
        const {
          t: tt
        } = (0, Rt.A)(), {
          hideButtonHints: pt
        } = (0, Tt.q)(), ht = (0, Ot.r)(), [Lt, At] = (0, gt.useState)(!1), [bt, et] = (0, gt.useState)([]), [ft, Kt] = (0, gt.useState)(null), it = (0, gt.useRef)(null), qt = (0, gt.useRef)(null);
        (0, oR.e)(IA.c, (tt => {
          At(tt)
        })), (0, oR.e)(vA.k, (() => {
          var tt;
          null === (tt = qt.current) || void 0 === tt || tt.call(qt)
        }));
        const ot = ht && !pt && !Lt;
        return (0, gt.useEffect)((() => {
          if (!ot) return;
          let tt = null;
          const pt = () => {
            const pt = (() => {
                var tt;
                const pt = mt.d.getActiveConsumerName(),
                  ht = (0, vA.e)();
                if (ht) {
                  const tt = (0, kt.e)(ht),
                    pt = "emoteWheel" === ht && "wheel" === (0, Tt.i)().emoteButton || !(0, rt.P)(mt.d.getLastFrame().values, tt) ? {
                      glyphs: ZA("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [tt],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, kt.u)(tt)],
                    labelKey: "controller:wheelChoose"
                  }, pt, {
                    glyphs: ZA("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Lt = TL();
                if (!Lt || "focus" !== pt && "cursor" !== pt) return (0, vA.b)(kt.e);
                const Rt = [],
                  At = {
                    glyphs: ZA("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  bt = (0, xt.A)(Lt.root),
                  Ut = bt ? !(0, Jt.v)(bt) : Boolean(Lt.layer.close),
                  et = !bt && Lt.layer.closeLabelKey ? Lt.layer.closeLabelKey : At.labelKey,
                  Ot = Ut ? [{
                    ...At,
                    labelKey: et
                  }] : [],
                  ft = Wh(Lt.layer.kind) ? [{
                    glyphs: ZA("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === pt) return Rt.push({
                  glyphs: ZA("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Rt.push({
                  glyphs: ZA("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Rt.push(...Ot), Rt.push(...ft), Rt.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), jL() && Rt.push({
                  glyphs: ZA("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Rt;
                const Kt = pR.getFocused();
                Kt && (0, WL.d)(Kt) ? Rt.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Kt && (0, xt.J)(Kt) ? Rt.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Rt.push({
                  glyphs: ZA("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const it = Kt ? null === (tt = rh(Kt)) || void 0 === tt ? void 0 : tt.dataset.padSecondary : void 0;
                it && Rt.push({
                  glyphs: ZA("menuSecondary"),
                  labelKey: it
                }), Rt.push(...null !== Kt && void 0 !== Kt && Kt.closest("[data-pad-friends-column]") ? [At] : Ot), Rt.push(...ft);
                const qt = "home" === Lt.layer.kind;
                ah(Lt.root) || !nh(Lt.root) && !Eh(Lt) ? qt && Rt.push({
                  glyphs: ZA("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : Rt.push({
                  glyphs: ZA("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), qt && (Rt.push(...yA("inventory", "controller:menusFriends")), it || Rt.push({
                  glyphs: ZA("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), Rt.push(...yA("pause", "controller:menusSettings")), Rt.push(...yA("leaderboard", "controller:menusNotifications")));
                const ot = Gt.b.get("openEverythingMenuName");
                return "inGame" === Gt.b.get("gameState") && "popup" !== Lt.layer.kind && null !== ot && ((0, kh.i)(ot) ? Rt.push(...yA("leaderboard", "controller:menusClose")) : ot !== eh.q.LOBBY_LEADERBOARD && Rt.push(...yA("leaderboard", "controller:menusLobby"))), Rt.push({
                  glyphs: ZA("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Rt
              })(),
              ht = VA(it.current),
              Lt = ((tt, pt) => `${tt.map((tt=>`${tt.glyphs.join("+")}:${tt.labelKey}`)).join("|")}@${pt}`)(pt, ht);
            Lt !== tt && (tt = Lt, (0, Ut.unstable_batchedUpdates)((() => {
              et(pt), Kt(ht)
            }))), cA(it.current)
          };
          pt(), qt.current = pt;
          const ht = requestAnimationFrame(pt),
            Lt = setInterval(pt, 150);
          return () => {
            qt.current = null, cancelAnimationFrame(ht), clearInterval(Lt), cA(null)
          }
        }), [ot]), (0, gt.useLayoutEffect)((() => {
          if (!ot) return;
          if (0 === bt.length) return void cA(null);
          const tt = VA(it.current);
          tt === ft ? cA(it.current) : Kt(tt)
        }), [ot, bt, ft]), ot && 0 !== bt.length ? (0, vt.jsx)("div", {
          ref: it,
          className: "PadButtonHintBar SmallTextBold",
          style: null === ft ? void 0 : {
            bottom: ft
          },
          "aria-hidden": !0,
          children: bt.map((pt => (0, vt.jsxs)("div", {
            className: "PadButtonHint",
            children: [pt.glyphs.map((tt => (0, vt.jsx)(MR, {
              glyph: tt,
              className: "PadButtonHintGlyph"
            }, tt))), (0, vt.jsx)("span", {
              children: tt(pt.labelKey)
            })]
          }, pt.labelKey)))
        }) : null
      };
    var aA = ht(2178);
    const EA = [Jt.e, "label", "[data-pad-slider]"].join(","),
      SA = "data-pad-cursor-probe",
      JA = tt => {
        var pt;
        const ht = (tt => {
          const pt = [];
          for (let Lt = tt; Lt && Lt !== document.body && Lt !== document.documentElement && (pt.push(Lt), !(pt.length > 8)); Lt = Lt.parentElement);
          const ht = document.documentElement.classList.contains(Ot.j) ? pt[pt.length - 1] : void 0;
          null === ht || void 0 === ht || ht.setAttribute(SA, "");
          try {
            return pt.map((tt => ({
              element: tt,
              cursor: getComputedStyle(tt).cursor
            })))
          } finally {
            null === ht || void 0 === ht || ht.removeAttribute(SA)
          }
        })(tt);
        if ("pointer" !== (null === (pt = ht[0]) || void 0 === pt ? void 0 : pt.cursor)) return null;
        let Lt = 0;
        for (; Lt + 1 < ht.length && "pointer" === ht[Lt + 1].cursor;) Lt++;
        return ht[Lt].element
      },
      tb = (tt, pt, ht, Lt) => {
        const Rt = Lt.root.contains(tt) ? Lt.root : null;
        for (let At = tt; At && At !== document.body && At !== document.documentElement; At = At.parentElement) {
          if (At instanceof HTMLElement && Ct(At, pt) && dt(At, pt, ht)) return At;
          if (At === Rt) break
        }
        return "home" === Lt.layer.kind || "gamePage" === Lt.layer.kind ? ((tt, pt) => {
          const ht = document.scrollingElement;
          return ht instanceof HTMLElement && ![document.documentElement, document.body].some((pt => {
            const ht = getComputedStyle(pt),
              Lt = "y" === tt ? ht.overflowY : ht.overflowX;
            return "hidden" === Lt || "clip" === Lt
          })) && dt(ht, tt, pt) ? ht : null
        })(pt, ht) : null
      };
    const pb = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, ft.e)(rt.y), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const tt = mt.d.register({
              name: "cursor",
              isActive: () => "cursor" === lL(),
              onFrame: tt => {
                this.onFrame(tt)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: tt => (0, mt.h)(tt) || tt === (0, kt.e)("menuConfirm") && (0, xt.M)((0, Ot.b)())
            }),
            pt = (0, RL.l)((tt => {
              const pt = tt.getRoot();
              pt && this.layerPoints.delete(pt), pt === this.layerRoot && (this.layerRoot = null)
            })),
            ht = et.m.subscribe("appManagerUpdated|activeInputDevice", (tt => {
              "gamepad" !== tt && this.active && !this.hidden && this.hide()
            }));
          return () => {
            tt(), pt(), et.m.unsubscribe(ht), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Ot.g)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.bm()
        }
        activate(tt) {
          this.active = !0, this.hidden = !1;
          const pt = DL();
          !pt || pt.root && pt.root !== tt.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(tt), this.jumpTo(pt.point))
        }
        jumpTo(tt) {
          this.state = {
            x: tt.x,
            y: tt.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.bm())
        }
        onFrame(tt) {
          const pt = TL();
          if (!pt) return;
          if (this.active || this.activate(pt), this.followPage(pt)) return;
          this.followLayer(pt);
          const ht = tt.wokeDevice ? (0, Ot.b)() : null;
          if (ht && this.jumpTo(ht), !(0, Ot.g)()) return void this.hide();
          const Lt = (0, kt.e)("menuToggleCursor");
          if (tt.wasPressed(Lt)) return mt.d.consumeButton(Lt), void BL(this.getHandoff(null));
          if (this.handBackToFocus(tt)) return;
          const Rt = (0, kt.e)("menuConfirm"),
            At = (0, kt.e)("menuSecondary");
          if (tt.wasPressed((0, kt.e)("menuBack"))) return (0, xt.l)(pt.root) || (0, xt.g)(pt.root) || OL(), void this.bm();
          if (tL(null, tt, pt)) return tt.wasReleased(Rt) && this.press && (this.updateHit(!1), this.updateConfirm(tt, Rt)), void this.bm();
          if (document.pointerLockElement) return void this.hide();
          const bt = XL() ? {
              x: 0,
              y: 0
            } : (tt => {
              const pt = (tt, pt) => (tt ? 1 : 0) - (pt ? 1 : 0);
              return {
                x: pt(tt.isHeld("Right"), tt.isHeld("Left")),
                y: pt(tt.isHeld("Down"), tt.isHeld("Up"))
              }
            })(tt),
            Ut = (0, Tt.i)().moveDeadzone,
            Gt = ((tt, pt) => {
              const ht = (0, rt.l)(tt, It(pt));
              return Math.hypot(ht.x, ht.y)
            })(tt.leftStick, Ut) > 0 || 0 !== bt.x || 0 !== bt.y;
          if (this.hidden) {
            const pt = tt.wasPressed(Rt),
              ht = tt.wasPressed(At);
            if (!Gt && !Bt(tt.rightStick) && !pt && !ht && !tt.wokeDevice) return void this.bm();
            if (this.hidden = !1, this.updateHit(!1), pt || ht) return pt && (this.press = {
              kind: "ignored"
            }, tt.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.bm()
          }
          this.movePendingPageStart(Gt);
          const et = this.getPoint();
          this.state = Yt(this.state, {
            stick: tt.leftStick,
            moveDeadzone: Ut,
            dpad: bt,
            dtMs: tt.dtMs,
            cursorSpeedPercent: (0, Tt.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const ft = this.state.x !== et.x || this.state.y !== et.y,
            Kt = [Rt, At].some((pt => tt.wasPressed(pt) || tt.wasReleased(pt)));
          (ft || Kt || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(ft), this.updateConfirm(tt, Rt), this.updateSecondary(tt, At), this.updateScroll(tt, pt), this.bm()
        }
        followPage(tt) {
          const pt = "home" === tt.layer.kind || "gamePage" === tt.layer.kind,
            ht = this.page;
          if (this.page = pt ? {
              key: (0, RL.o)(tt.layer),
              root: tt.root
            } : null, !this.page || !ht || ht.root !== tt.root || ht.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(tt), "hybrid" === YL()) return oL = null, iL = null, IL.lock(), !0;
          const {
            key: Lt
          } = this.page;
          return this.pendingPageStart = {
            root: tt.root,
            key: Lt,
            returning: pR.notePageEnteredByCursor(Lt),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(tt) {
          const pt = this.pendingPageStart;
          if (!pt) return;
          if (tt || pt.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const ht = pt.returning ? pR.recallStop(pt.root, pt.key) : null;
          if (!ht && pt.returning && performance.now() - pt.enteredAtMs < 1e3) return;
          const Lt = null !== ht && void 0 !== ht ? ht : pR.pickInitial(pt.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: pt.enteredAtMs
          });
          Lt && (this.pendingPageStart = null, this.jumpTo((0, xt.E)(Lt)))
        }
        setLayer(tt) {
          this.layerRoot = tt.root, this.layerOrder = tt.order
        }
        followLayer(tt) {
          var pt;
          if (tt.root === this.layerRoot) return;
          null !== (pt = this.layerRoot) && void 0 !== pt && pt.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const ht = this.layerPoints.get(tt.root),
            Lt = ht && tt.order <= this.layerOrder ? ht : pR.getLayerStartPoint(tt.root);
          this.setLayer(tt), this.jumpTo(Lt)
        }
        getHandoff(tt) {
          var pt;
          return {
            point: this.getPoint(),
            element: null !== (pt = this.interactive) && void 0 !== pt ? pt : this.findDraggedSliderNearby(),
            direction: tt
          }
        }
        findDraggedSliderNearby() {
          const tt = this.draggedSlider;
          if (null === tt || void 0 === tt || !tt.isConnected) return null;
          const pt = tt.getBoundingClientRect(),
            {
              y: ht
            } = this.getPoint();
          return ht >= pt.top - 40 && ht <= pt.bottom + 40 ? tt : null
        }
        handBackToFocus(tt) {
          if (!XL()) return !1;
          const pt = rt.I.find((pt => tt.wasPressed(pt)));
          return !!pt && (ht = this.getHandoff(pt), oL = fL(ht), iL = null, IL.lock(), mt.d.handOffHeldInput(), !0);
          var ht
        }
        getAssistContext() {
          const tt = this.interactive;
          if (null === tt || void 0 === tt || !tt.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const pt = tt.getBoundingClientRect();
          if (pt.width > .4 * window.innerWidth || pt.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const ht = (0, Tt.i)().cursorMagnetism && !(0, aA.d)(tt) && !tt.closest("[data-pad-slider]"),
            Lt = this.magnet && this.magnet !== tt && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : pt;
          return {
            overInteractive: !0,
            magnetTarget: ht ? {
              x: Lt.left + Lt.width / 2,
              y: Lt.top + Lt.height / 2
            } : null
          }
        }
        updateHit(tt) {
          this.lastHitTestMs = performance.now();
          const pt = this.getPoint(),
            ht = document.elementFromPoint(pt.x, pt.y),
            Lt = ht && !(0, it.l)(ht) && (tt => {
              var pt;
              const ht = TL();
              return !(ht && !ht.root.contains(tt) && !tt.closest(".tooltip-container")) || !(null !== (pt = document.getElementById("root")) && void 0 !== pt && pt.contains(tt))
            })(ht) ? ht : null;
          if (Lt !== this.hit) return (0, xt.q)(this.hit, Lt, pt), this.hit = Lt, void this.setInteractive(Lt ? (tt => {
            const pt = tt.closest(EA);
            if (pt) {
              var ht, Lt;
              const tt = null !== (ht = null === (Lt = pt.parentElement) || void 0 === Lt ? void 0 : Lt.closest("[data-pad-focusable]")) && void 0 !== ht ? ht : pt;
              return (0, Jt.v)(tt) ? {
                element: null,
                magnet: null
              } : {
                element: tt,
                magnet: pt
              }
            }
            const Rt = JA(tt);
            return {
              element: Rt,
              magnet: Rt
            }
          })(Lt) : {
            element: null,
            magnet: null
          });
          tt && Lt && (0, xt.q)(Lt, Lt, pt)
        }
        setInteractive(tt) {
          let {
            element: pt,
            magnet: ht
          } = tt;
          this.interactive = pt, this.magnet = ht
        }
        clearHover() {
          this.hit && (0, xt.q)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const tt = this.hit;
          if (!tt || (0, xt.J)(tt)) return {
            kind: "ignored"
          };
          const pt = (0, WL.d)(tt),
            ht = tt.closest("[data-pad-slider]");
          return pt && ht ? {
            kind: "slider",
            slider: ht,
            adjuster: pt
          } : ((0, xt.u)(tt, this.getPoint()), {
            kind: "pointer",
            target: tt
          })
        }
        applySliderFraction(tt) {
          var pt;
          const ht = tt.slider.getBoundingClientRect(),
            Lt = ht.height > ht.width,
            Rt = null === (pt = tt.slider.querySelector("[data-pad-slider-handle]")) || void 0 === pt ? void 0 : pt.getBoundingClientRect(),
            At = Rt ? Lt ? Rt.height : Rt.width : 0,
            bt = (Lt ? ht.height : ht.width) - At;
          if (bt <= 0) return;
          const Ut = Lt ? ht.bottom - At / 2 - this.state.y : this.state.x - ht.left - At / 2;
          tt.adjuster.setFraction(Math.max(0, Math.min(1, Ut / bt)))
        }
        updateConfirm(tt, pt) {
          tt.wasPressed(pt) && (this.press = tt.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const ht = this.press;
          if (!ht) return;
          if (tt.isHeld(pt)) return "slider" === ht.kind && this.applySliderFraction(ht), void this.updateRepeat();
          this.press = null;
          const Lt = this.repeated;
          if (this.endRepeat(), !tt.wasReleased(pt)) return void this.endPressWithoutClick(ht);
          const Rt = this.getPoint(),
            At = this.hit;
          if ("slider" === ht.kind && ht.adjuster.endDrag(), "pointer" === ht.kind) {
            const tt = null !== At && void 0 !== At ? At : ht.target.isConnected ? ht.target : null;
            tt && (0, xt.x)(tt, Rt);
            const pt = At && ht.target.isConnected && !Lt ? ((tt, pt) => {
              for (let ht = tt; ht; ht = ht.parentElement)
                if (ht.contains(pt)) return ht;
              return null
            })(ht.target, At) : null;
            pt && (pR.noteCursorActivation(pt), (0, it.d)(pt, new MouseEvent("click", (0, xt.S)(Rt, 0, 0))), (0, xt.h)(pt), (0, xt.Q)(pt) && (0, xt.N)(pt))
          }
        }
        beginRepeat() {
          var tt, pt, ht;
          const Lt = null !== (tt = null === (pt = this.hit) || void 0 === pt ? void 0 : pt.closest("[data-pad-repeat]")) && void 0 !== tt ? tt : null;
          this.repeatStop = Lt, this.repeatKey = null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.getAttribute("data-pad-repeat")) && void 0 !== ht ? ht : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const tt = this.repeatStop;
          if (!tt) return;
          const pt = this.hit;
          tt.isConnected && !(0, Jt.v)(tt) && tt.getAttribute("data-pad-repeat") === this.repeatKey && pt && tt.contains(pt) ? tt.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, pR.noteCursorActivation(tt), (0, it.d)(tt, new MouseEvent("click", (0, xt.S)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(tt) {
          "slider" === tt.kind && tt.adjuster.endDrag(), "pointer" === tt.kind && tt.target.isConnected && (0, xt.x)(tt.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(tt, pt) {
          tt.wasPressed(pt) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !tt.isHeld(pt) && (this.secondaryArmed = !1, tt.wasReleased(pt) && this.hit && (0, xt.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(tt, pt) {
          const ht = Dt(tt.rightStick, tt.dtMs);
          if (0 === ht.x && 0 === ht.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + ht.x,
            y: this.scrollRemainder.y + ht.y
          };
          const Lt = Math.trunc(this.scrollRemainder.x),
            Rt = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Lt,
            y: this.scrollRemainder.y - Rt
          };
          const At = this.hit;
          if (!At) return;
          let bt = !1;
          if (0 !== Rt) {
            const tt = tb(At, "y", Rt > 0 ? 1 : -1, pt);
            tt && (tt.scrollBy({
              top: Rt,
              behavior: "instant"
            }), bt = !0)
          }
          if (0 !== Lt) {
            const tt = tb(At, "x", Lt > 0 ? 1 : -1, pt);
            tt && (tt.scrollBy({
              left: Lt,
              behavior: "instant"
            }), bt = !0)
          }
          bt && (this.lastHitTestMs = -1 / 0)
        }
        bm() {
          Vt.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      hb = () => {
        const tt = (0, gt.useMemo)((() => new Nt), []),
          pt = (0, Ot.r)();
        return (0, gt.useEffect)((() => {
          if (!pt) return;
          let ht = 0,
            Lt = {
              of: null,
              atMs: 0,
              list: []
            };
          const Rt = document.getElementsByClassName(sL),
            At = tt => {
              for (const pt of [...Rt]) pt !== tt && pt.classList.remove(sL)
            },
            bt = () => {
              var pt;
              ht = requestAnimationFrame(bt);
              const Rt = (() => {
                const tt = pR.getFocused();
                if (pR.isActive() && null !== tt && void 0 !== tt && tt.isConnected) return tt;
                const pt = pb.getHighlighted();
                return null !== pt && void 0 !== pt && pt.isConnected ? pt : null
              })();
              At(Rt), Rt && !Rt.classList.contains(sL) && Rt.classList.add(sL);
              const Ut = null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.closest("[data-pad-reticle-box]")) && void 0 !== pt ? pt : Rt;
              tt.show(Ut ? ((tt, pt) => {
                let ht = tt.left,
                  Lt = tt.top,
                  Rt = tt.right,
                  At = tt.bottom;
                for (const bt of pt) {
                  if (!bt) continue;
                  const tt = ut(bt);
                  ht = Math.max(ht, tt.left), Lt = Math.max(Lt, tt.top), Rt = Math.min(Rt, tt.right), At = Math.min(At, tt.bottom)
                }
                return Rt <= ht || At <= Lt ? null : {
                  left: ht,
                  top: Lt,
                  width: Rt - ht,
                  height: At - Lt
                }
              })(Ut.getBoundingClientRect(), (tt => {
                const pt = performance.now();
                return (Lt.of !== tt || pt - Lt.atMs > 500) && (Lt = {
                  of: tt,
                  atMs: pt,
                  list: [jt(tt, "y"), jt(tt, "x")]
                }), Lt.list
              })(Ut)) : null)
            };
          return ht = requestAnimationFrame(bt), () => {
            cancelAnimationFrame(ht), At(null), tt.hide()
          }
        }), [pt, tt]), (0, vt.jsx)(wt, {
          placer: tt,
          className: "PadFocusRing"
        })
      },
      Lb = (tt, pt) => {
        tt.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0)`, tt.classList.toggle("Visible", pt.visible), tt.classList.toggle("Pressed", pt.pressed)
      },
      Rb = () => {
        const tt = (0, gt.useRef)(null);
        return (0, gt.useEffect)((() => {
          const pt = Vt.subscribe((pt => {
            tt.current && Lb(tt.current, pt)
          }));
          return tt.current && Lb(tt.current, Vt.get()), pt
        }), []), (0, vt.jsx)("div", {
          ref: tt,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, vt.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Ab = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      bb = "PadOverThirdParty",
      Ub = new Set(Ab.map((tt => tt.id))),
      Gb = () => {
        const tt = Ab.map((tt => {
            let {
              id: pt,
              find: ht,
              startSelectors: Lt
            } = tt;
            return (0, RL.n)({
              id: pt,
              kind: "popup",
              getRoot: () => {
                const tt = ht(),
                  pt = tt ? ((tt, pt) => {
                    var ht;
                    for (const Lt of pt) {
                      const pt = tt.querySelector(Lt);
                      if (pt) return pt
                    }
                    return null !== (ht = [...tt.querySelectorAll("button")].find((tt => !tt.matches(".fc-cta-consent")))) && void 0 !== ht ? ht : null
                  })(tt, Lt) : null;
                if (tt && pt && !pt.hasAttribute("data-pad-default-focus")) {
                  for (const pt of tt.querySelectorAll("[data-pad-default-focus]")) pt.removeAttribute("data-pad-default-focus");
                  for (const pt of tt.querySelectorAll("[data-pad-hint-bar-avoid]")) pt.removeAttribute("data-pad-hint-bar-avoid");
                  pt.setAttribute("data-pad-default-focus", ""), ((tt, pt) => {
                    let ht = tt;
                    for (let Lt = tt.parentElement; Lt && pt.contains(Lt) && !(Lt.getBoundingClientRect().height >= window.innerHeight / 2); Lt = Lt.parentElement) ht = Lt;
                    return ht
                  })(pt, tt).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return tt
              },
              close: null,
              memoryKey: null
            })
          })),
          pt = document.documentElement,
          ht = bt.h.onFrame((() => {
            const tt = (0, Ot.g)() ? TL() : null,
              ht = !!tt && (Lt = tt.layer, Ub.has(Lt.id));
            var Lt;
            pt.classList.contains(bb) !== ht && pt.classList.toggle(bb, ht)
          }));
        return () => {
          for (const pt of tt) pt();
          ht(), pt.classList.remove(bb)
        }
      },
      eb = "PadLargePointer",
      kb = () => {
        (0, gt.useEffect)((() => {
          const tt = (0, it.g)(document.body),
            pt = pR.install(),
            ht = pb.install(),
            Lt = Gb();
          return () => {
            tt(), pt(), ht(), Lt()
          }
        }), []);
        const {
          largePointer: tt
        } = (0, Tt.q)(), pt = (0, nA.v)() && tt;
        return (0, gt.useEffect)((() => {
          if (pt) return document.documentElement.classList.add(eb), () => {
            document.documentElement.classList.remove(eb)
          }
        }), [pt]), (0, Ut.createPortal)((0, vt.jsxs)(vt.Fragment, {
          children: [(0, vt.jsx)(zA, {}), (0, vt.jsx)(hb, {}), (0, vt.jsx)(Rb, {})]
        }), document.body)
      };
    var mb = ht(11412),
      Tb = ht(11428),
      Ob = ht(11415);
    ht(11449);
    const rb = (tt, pt) => {
        const [ht, Lt] = (0, gt.useState)(!1), [Rt, At] = (0, gt.useState)(null), bt = (0, gt.useRef)(null), Ut = (0, gt.useCallback)((tt => {
          bt.current = tt, At(tt)
        }), []), Gt = (0, gt.useCallback)((() => {
          Lt(!1), Ut(null)
        }), [Ut]), kt = (0, gt.useCallback)((() => {
          Lt(!0)
        }), []), mt = (0, gt.useCallback)(((tt, pt) => {
          Ut((0, Ob.E)(tt, pt, bt.current))
        }), [Ut]);
        (0, gt.useLayoutEffect)((() => (pt(ht), (0, vA.q)(tt, ht), et.m.bm(vA.k), () => {
          pt(!1), (0, vA.q)(tt, !1), et.m.bm(vA.k)
        })), [ht, tt, pt]), (0, oR.e)("appManagerUpdated|activeInputDevice", (tt => {
          "gamepad" !== tt && Gt()
        })), (0, oR.e)("appManagerUpdated|gameState", (tt => {
          "inGame" !== tt && Gt()
        }));
        const Tt = () => {
          (0, kh.q)() && Gt()
        };
        return (0, oR.e)("appManagerUpdated|openEverythingMenuName", Tt), (0, oR.e)("appManagerUpdated|openInGameMenuName", Tt), {
          open: ht,
          picked: Rt,
          pickedRef: bt,
          show: kt,
          aim: mt,
          close: Gt
        }
      },
      fb = tt => {
        let {
          className: pt,
          slotCount: ht,
          picked: Lt,
          slotLabel: Rt,
          renderSlot: At,
          centre: bt
        } = tt;
        const Ut = Array.from({
          length: ht
        }, ((tt, pt) => pt));
        return (0, vt.jsx)("div", {
          className: nt()("EmoteWheelOverlay PadRadialWheel", pt),
          children: (0, vt.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * Ob.r + "rem",
              height: 2 * Ob.r + "rem"
            },
            children: [(0, vt.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${Ob.l} ${Ob.l}`,
              children: [Ut.map((tt => (0, vt.jsx)("path", {
                d: (0, Ob.u)(tt, ht, Ob.c, Ob.g, Ob.i),
                className: nt()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: tt === Lt
                }),
                "aria-label": Rt(tt)
              }, tt))), (0, vt.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: Ob.c,
                cy: Ob.c,
                r: Ob.i
              }), (0, vt.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: Ob.c,
                cy: Ob.c,
                r: Ob.g
              }), null !== Lt && (0, vt.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, Ob.u)(Lt, ht, Ob.c, Ob.g, Ob.i)
              })]
            }), Ut.map((tt => {
              const pt = (0, Ob.y)(tt, ht);
              return (0, vt.jsx)("div", {
                className: nt()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: tt === Lt
                }),
                style: {
                  left: `calc(50% + ${Ob.b*Math.cos(pt)}rem)`,
                  top: `calc(50% + ${Ob.b*Math.sin(pt)}rem)`
                },
                "aria-hidden": !0,
                children: At(tt)
              }, tt)
            })), (0, vt.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: bt
            })]
          })
        })
      },
      Kb = OA.f.length,
      ib = () => {
        const {
          t: tt
        } = (0, Rt.A)(), pt = rb("chat", dh.s), ht = (0, jA.p)();
        return (0, oR.e)(dh.q, (() => {
          pt.open || (0, mb.e)() || (0, Tb.s)() || "inGame" !== Gt.b.get("gameState") || (0, kh.q)() || !(0, Xh.d)() || pt.show()
        })), (0, oR.e)(dh.h, (tt => {
          pt.open && pt.aim(tt, Kb)
        })), (0, oR.e)(dh.n, (() => {
          var tt;
          if (!pt.open) return;
          const Lt = pt.pickedRef.current;
          null !== Lt ? OA.i.claim(performance.now()) && (pt.close(), null === (tt = (0, Xh.d)()) || void 0 === tt || tt.sendLine(ht[Lt])) : pt.close()
        })), (0, oR.e)(dh.j, pt.close), pt.open ? (0, vt.jsx)(fb, {
          className: "QuickChatWheel",
          slotCount: Kb,
          picked: pt.picked,
          slotLabel: tt => ht[tt],
          renderSlot: tt => ht[tt],
          centre: null !== pt.picked ? ht[pt.picked] : tt("controller:quickChatPick")
        }) : null
      },
      qb = () => {
        const {
          t: tt
        } = (0, Rt.A)(), pt = rb("actionButton", Tb.t), [ht, Lt] = (0, gt.useState)([]);
        if ((0, oR.e)(Tb.k, (tt => {
            pt.open || (0, mb.e)() || (0, dh.d)() || "inGame" !== Gt.b.get("gameState") || (0, kh.q)() || (Lt(tt), pt.show())
          })), (0, oR.e)(Tb.b, (tt => {
            pt.open && pt.aim(tt, ht.length)
          })), (0, oR.e)(Tb.g, (() => {
            if (!pt.open) return;
            const tt = pt.pickedRef.current;
            pt.close(), null !== tt && et.m.bm(Tb.o, ht[tt])
          })), (0, oR.e)(Tb.d, pt.close), !pt.open) return null;
        const At = null !== pt.picked ? ht[pt.picked] : null;
        return (0, vt.jsx)(fb, {
          className: "ActionWheel",
          slotCount: ht.length,
          picked: pt.picked,
          slotLabel: pt => {
            const Lt = ht[pt];
            return "reload" === Lt.kind ? tt("controller:gameplayReload") : "customButton" === Lt.kind ? Lt.description || Lt.icon : "touchButton" === Lt.kind && "string" === typeof Lt.label ? Lt.label : ""
          },
          renderSlot: tt => (0, vt.jsx)(jR, {
            action: ht[tt]
          }),
          centre: At ? (0, vt.jsx)(jR, {
            action: At
          }) : tt("controller:actionWheelPick")
        })
      };
    var ob = ht(97);
    const Ib = () => ((0, gt.useEffect)((() => {
        var tt, pt;
        const ht = (0, it.g)(document.getElementById("root")),
          Lt = (0, Ot.c)(),
          Rt = (() => {
            const tt = [et.m.subscribe(RR.e, (() => {
                GR("blockBreak")
              })), et.m.subscribe("damagedByOtherPlayer", (0, LR.j)((() => {
                GR("damage")
              }))), et.m.subscribe("yourAttackHit", (0, LR.j)((tt => {
                let {
                  hitSelf: pt
                } = tt;
                pt || GR("hit")
              })))],
              pt = bt.h.onActivePadChanged((tt => {
                tt && GR("connect")
              }));
            return () => {
              for (const pt of tt) et.m.unsubscribe(pt);
              pt()
            }
          })(),
          At = (() => {
            const tt = new rR({
              getVisitId: OR.getVisitSessionId,
              peekVisitId: OR.peekVisitSessionId,
              readReportedVisitId: () => {
                const tt = TR.h.getItem(fR);
                return "string" === typeof tt ? tt : null
              },
              writeReportedVisitId: tt => {
                TR.h.setItem(fR, tt)
              },
              isPadActive: Ot.g,
              getPadFamily: () => {
                var tt, pt;
                return null !== (tt = null === (pt = bt.h.getActivePad()) || void 0 === pt ? void 0 : pt.family) && void 0 !== tt ? tt : null
              },
              canReport: kR.isBloxdGa4Ready,
              getInputType: mR.d,
              Km: kR.logControllerUsedToGtag
            });
            let pt = 0,
              ht = null;
            const Lt = Rt => {
                null === ht && ("notReady" !== tt.check(Rt) || null !== ht || pt >= 20 || (pt++, ht = setTimeout((() => {
                  ht = null, Lt(!1)
                }), 3e3)))
              },
              Rt = et.m.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Lt(!0)
              })),
              At = (0, OR.onVisitStarted)((() => {
                pt = 0, Lt(!0)
              }));
            return () => {
              et.m.unsubscribe(Rt), At(), null !== ht && clearTimeout(ht)
            }
          })(),
          Ut = bt.h.onFrame(((tt, pt, ht) => {
            const Lt = (0, Ot.i)(tt, ht);
            mt.d.dispatch(tt, pt, Lt)
          }));
        let kt = null !== (tt = null === (pt = bt.h.getActivePad()) || void 0 === pt ? void 0 : pt.family) && void 0 !== tt ? tt : null;
        const rt = bt.h.onActivePadChanged((tt => {
            var pt, ht;
            (mt.d.reset(), (0, Ot.n)(), et.m.bm(bt.d, tt), (null !== (pt = null === tt || void 0 === tt ? void 0 : tt.family) && void 0 !== pt ? pt : null) !== kt) && (kt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.family) && void 0 !== ht ? ht : null, et.m.bm(Tt.d, (0, Tt.i)()));
            !tt && (0, Ot.g)() && (0, Ot.q)(Gt.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          ft = () => {
            "visible" !== document.visibilityState && mt.d.clear()
          },
          Kt = () => {
            mt.d.clear()
          };
        document.addEventListener("visibilitychange", ft), window.addEventListener("blur", Kt), bt.h.start(), (0, eR.j)();
        const qt = null;
        return () => {
          ht(), Lt(), Rt(), At(), Ut(), rt(), document.removeEventListener("visibilitychange", ft), window.removeEventListener("blur", Kt), bt.h.stop(), null === qt || void 0 === qt || qt()
        }
      }), []), (0, vt.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, vt.jsx)(PR, {}), (0, vt.jsx)(xR, {}), (0, vt.jsx)(HR, {}), (0, vt.jsx)(gA, {}), (0, vt.jsx)(kb, {}), (0, vt.jsx)(ib, {}), (0, vt.jsx)(qb, {})]
      })),
      Qb = () => ob.featureFlags.useControllerSupport ? (0, vt.jsx)(Ib, {}) : null;
    var Yb = ht(10808),
      Bb = ht(11457);
    const Db = new Set(eR.h),
      Mb = tt => `${Bb.i}${(0,Tt.l)()}/${tt}`,
      Cb = tt => {
        if (!(0, Bb.h)(tt)) return null;
        const [pt, ht] = tt.slice(Bb.i.length).split("/");
        return (0, Yb.d)(pt) && Db.has(ht) ? (0, eR.f)(pt, ht) : null
      };
    var jb = ht(11461);
    const lb = () => {
        const {
          t: tt
        } = (0, Rt.A)(), pt = (0, Ot.r)(), {
          gameState: ht,
          isUiHidden: Lt
        } = (0, Gt.l)(["gameState", "isUiHidden"]), {
          hideButtonHints: At,
          sneakMode: bt
        } = (0, Tt.q)(), [Ut, et] = (0, gt.useState)(jb.b);
        return (0, oR.e)(uR.p, et), pt && !Lt && "inGame" === ht && Ut ? (0, vt.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!At && (0, vt.jsx)(MR, {
            glyph: (0, kt.e)("toggle" === bt ? "sneak" : "sneakToggle")
          }), (0, vt.jsx)("span", {
            children: tt("controller:gameplaySneaking")
          })]
        }) : null
      },
      Xb = 12,
      sb = tt => {
        let {
          trigger: pt,
          className: ht,
          children: Lt
        } = tt;
        const Rt = (0, gt.useRef)(null);
        return (0, gt.useEffect)((() => {
          let tt = 0;
          const ht = jt(pt, "y"),
            Lt = () => {
              tt = requestAnimationFrame(Lt);
              const At = Rt.current;
              if (!At || null === pt || void 0 === pt || !pt.isConnected) return;
              const {
                left: bt,
                top: Ut
              } = function(tt, pt, ht) {
                let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const At = tt.left + tt.width / 2,
                  bt = Math.max(Xb, ht.width - Xb - pt.width),
                  Ut = Math.min(Math.max(At - pt.width / 2, Xb), bt),
                  Gt = ht.height - Lt;
                let et = 0,
                  kt = Gt;
                if (Rt) {
                  const tt = Math.max(0, Rt.top),
                    Lt = Math.min(Gt, Rt.bottom);
                  Lt - tt >= Math.max(ht.height / 2, pt.height + 24) && (et = tt, kt = Lt)
                }
                const mt = tt.top + tt.height / 2 < (et + kt) / 2 ? kt - Xb - pt.height : et + Xb;
                return {
                  left: Ut,
                  top: Math.max(Xb, mt)
                }
              }(pt.getBoundingClientRect(), {
                width: At.offsetWidth,
                height: At.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(wA)) || 0, null !== ht && void 0 !== ht && ht.isConnected ? ht.getBoundingClientRect() : null);
              At.style.transform = `translate3d(${Math.round(bt)}px, ${Math.round(Ut)}px, 0)`, At.style.visibility = "visible"
            };
          return Lt(), () => {
            cancelAnimationFrame(tt)
          }
        }), [pt]), (0, vt.jsx)("div", {
          ref: Rt,
          className: ht,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Lt
        })
      };
    var db = ht(1679),
      Wb = ht(11465),
      ub = ht(1762),
      Pb = ht(3990),
      gb = ht(11473),
      Fb = ht(11479);
    const nb = {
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
      vb = () => {
        const {
          t: tt
        } = (0, Rt.A)(), pt = (0, Ot.r)(), ht = (0, Wb.d)(), Lt = (0, yR.j)("_tasks"), At = (0, yR.j)("_availableLeaderboards");
        if (!pt) return null;
        const bt = (tt => {
          let {
            hasShop: pt,
            hasTasksOrLeaderboards: ht,
            canInvite: Lt
          } = tt;
          const Rt = [];
          return pt && Rt.push("shop"), ht && Rt.push("tasks"), Lt && Rt.push("invite"), Rt.push("leave"), Rt
        })({
          hasShop: ht,
          hasTasksOrLeaderboards: !(!Lt && !At),
          canInvite: (0, Pb.d)()
        });
        return (0, vt.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: bt.map((pt => {
            const {
              icon: ht,
              labelKey: Lt
            } = nb[pt], Rt = "leave" === pt ? ub.J : ub.e;
            return (0, vt.jsx)(Rt, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (tt => {
                  switch (tt) {
                    case "shop":
                      return et.m.bm(Fb.m), void Gt.b.set({
                        openEverythingMenuName: eh.q.SHOP
                      });
                    case "tasks":
                      return void et.m.bm("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, Pb.h)();
                    case "leave":
                      (0, gb.d)()
                  }
                })(pt)
              },
              children: (0, vt.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, vt.jsx)(db.e, {
                  name: ht
                }), (0, vt.jsx)("span", {
                  children: tt(Lt)
                })]
              })
            }, pt)
          }))
        })
      };
    var Zb = ht(2363);
    const yb = rt.G,
      Nb = ["forward", "backward", "left", "right", "sprint"],
      wb = tt => tt.ctrlKey || tt.altKey || "Alt" === tt.key || "ArrowUp" === tt.key || "ArrowDown" === tt.key || "Tab" === tt.code || "/" === tt.key || "Slash" === tt.code;
    class xb {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(rt.Z).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(tt) {
        this.armed = tt
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || pt ? !tt.repeat && this.swallowedKeys.delete(tt.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(tt.code),
          continues: !1
        } : "Escape" === tt.key || tt.repeat && !this.swallowedKeys.has(tt.code) ? {
          swallow: !1,
          continues: !1
        } : ht ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(tt.code), {
          swallow: !0,
          continues: (0, Ot.f)(tt)
        })
      }
      onKeyUp(tt) {
        return this.swallowedKeys.delete(tt.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Rt = (0, rt.u)(tt.values, this.previousHeld),
          At = null === ht ? -1 : (0, rt.o)(ht),
          bt = At >= 0 && Rt[At] && !this.previousHeld[At],
          Ut = Rt.some(((tt, pt) => tt && !this.previousHeld[pt] && pt !== At)),
          Gt = Math.hypot(tt.leftStick.x, tt.leftStick.y) >= yb,
          et = Math.hypot(tt.rightStick.x, tt.rightStick.y) >= yb,
          kt = Gt && !this.leftStickWasPressed || et && !this.rightStickWasPressed;
        this.previousHeld = Rt, this.leftStickWasPressed = Gt, this.rightStickWasPressed = et;
        let mt = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, mt = !0);
        const Tt = !pt && bt && !Lt,
          Ot = !Tt && this.armed && !pt && (Ut || kt);
        return (Tt || Ot) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Ot, mt = !0), {
          continues: Ot,
          back: Tt,
          consumeHeld: mt
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Hb = new Set([...Zb.k, ...Zb.B]),
      Vb = tt => ((tt, pt, ht) => {
        const Lt = Object.keys(pt).filter((Lt => !ht.has(Lt) && pt[Lt].includes(tt)));
        return Lt.length > 0 && Lt.every((tt => Nb.includes(tt)))
      })(tt, Zb.v, Hb),
      cb = (tt, pt, ht) => {
        const Lt = new xb,
          Rt = tt => {
            if (!tt.isTrusted) return;
            const {
              swallow: ht,
              continues: Rt
            } = Lt.onKeyDown(tt, !(0, Ot.x)(tt) || (0, hR.i)() || (0, kh.q)(), Vb(tt.code));
            ht && (tt.stopImmediatePropagation(), wb(tt) && tt.preventDefault()), Rt && ((0, Ot.q)("keyboardMouse"), pt())
          },
          At = tt => {
            tt.isTrusted && Lt.onKeyUp(tt) && (tt.stopImmediatePropagation(), wb(tt) && tt.preventDefault())
          },
          Ut = () => {
            Lt.forgetKeys()
          };
        window.addEventListener("keydown", Rt, !0), window.addEventListener("keyup", At, !0), window.addEventListener("blur", Ut);
        const Gt = bt.h.onFrame((tt => {
            const Rt = mt.d.getActiveConsumerName(),
              At = ht(),
              bt = At ? (0, kt.e)("menuBack") : null,
              Ut = null !== Rt && "gameplay" !== Rt,
              {
                continues: Gt,
                back: et,
                consumeHeld: rt
              } = Lt.onPadFrame(tt, Ut, bt, (0, Ot.h)(tt));
            if (rt) {
              const tt = (0, Tt.i)().swapSticks ? "right" : "left";
              mt.d.consumeAllHeld(Lt.consumeLeavesMoveStick() ? tt : null)
            }
            et ? null === At || void 0 === At || At() : Gt && pt()
          })),
          et = (0, hR.j)(`pressToContinue:${tt}`, (() => Lt.blocksGameplay()));
        return {
          setArmed: tt => {
            Lt.setArmed(tt)
          },
          dispose: () => {
            window.removeEventListener("keydown", Rt, !0), window.removeEventListener("keyup", At, !0), window.removeEventListener("blur", Ut), Gt(), et()
          }
        }
      };
    var zb = ht(7327),
      ab = ht(5808),
      Eb = ht(5494),
      Sb = ht(10812);
    const Jb = tt => {
        let {
          text: pt
        } = tt;
        return (0, vt.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: pt
        })
      },
      tU = tt => {
        let {
          label: pt,
          hint: ht,
          options: Lt,
          value: At,
          onChange: bt
        } = tt;
        const {
          t: Ut
        } = (0, Rt.A)();
        return (0, vt.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, vt.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, vt.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, vt.jsx)("div", {
                className: "SliderText",
                children: pt
              }), ht && (0, vt.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ht
              })]
            }), (0, vt.jsx)(Eb.c, {
              options: Lt.map((tt => ({
                label: "label" in tt ? tt.label : Ut(tt.labelKey),
                value: tt.value
              }))),
              value: At,
              onChange: tt => {
                bt(tt.value)
              }
            })]
          })
        })
      },
      pU = tt => {
        let {
          settingKey: pt,
          label: ht,
          range: Lt,
          format: Rt
        } = tt;
        const At = (0, Tt.q)();
        return (0, vt.jsx)(zb.j, {
          name: ht,
          min: Lt.min,
          max: Lt.max,
          step: Lt.step,
          padStep: Lt.step,
          initValue: At[pt],
          format: Rt,
          onChange: tt => {
            (0, Tt.n)({
              [pt]: (0, Sb.x)(tt, Lt)
            })
          }
        })
      };
    var hU = ht(11483),
      LU = ht(11492);
    const RU = tt => tt instanceof DOMException && ("SecurityError" === tt.name || "NotAllowedError" === tt.name),
      AU = tt => {
        const [pt] = [...tt.controllers].sort(((tt, pt) => LU.q[tt] - LU.q[pt]));
        return LU.o[pt]
      },
      bU = tt => {
        (0, hU.b)().allowPhoneMotion().catch((pt => {
          tt && RU(pt) ? tt() : console.warn("Could not enable the motion sensor", pt)
        }))
      },
      UU = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      GU = tt => {
        let {
          status: pt
        } = tt;
        const {
          t: ht
        } = (0, Rt.A)(), [Lt, At] = (0, gt.useState)(null), bt = `${pt.controllers.join(",")}|${pt.phoneMotion}`;
        (0, gt.useEffect)((() => {
          At(null)
        }), [bt]);
        const Ut = () => {
          (0, hU.b)().connectController().then((tt => {
            At(tt > 0 ? "openFailed" : null)
          })).catch((tt => {
            RU(tt) ? At("needsClick") : console.warn("Could not connect motion controller", tt)
          }))
        };
        if (pt.hidSupported) {
          let tt = ht("controller:settingsGyroConnectHint");
          return "needsClick" === Lt ? tt = ht("controller:settingsGyroConnectNeedsClick") : "openFailed" === Lt ? tt = ht("controller:settingsGyroOpenFailed") : pt.controllers.length > 0 && (tt = ht("controller:settingsGyroConnected", {
            name: AU(pt)
          })), (0, vt.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, vt.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, vt.jsx)("div", {
                className: "ControllerSettingsHint",
                children: tt
              }), (0, vt.jsx)(ub.e, {
                onClick: Ut,
                children: ht("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === pt.phoneMotion) return (0, vt.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, vt.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Lt && (0, vt.jsx)("div", {
              className: "ControllerSettingsHint",
              children: ht("controller:settingsGyroAllowNeedsTap")
            }), (0, vt.jsx)(ub.e, {
              onClick: () => {
                bU((() => {
                  At("needsTap")
                }))
              },
              children: ht("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Gt = UU[pt.phoneMotion];
        return Gt ? (0, vt.jsx)("div", {
          className: "ControllerSettingsHint",
          children: ht(Gt)
        }) : null
      },
      eU = () => {
        const {
          t: tt
        } = (0, Rt.A)(), pt = (0, Tt.q)(), ht = (0, hU.f)(), Lt = (0, Ot.v)(), At = !ht.hidSupported && ht.phoneSupported && !ht.padConnected, bt = (ht.hidSupported || ht.phoneSupported) && !At, Ut = (0, kt.e)("pause");
        return (0, vt.jsxs)(vt.Fragment, {
          children: [(0, vt.jsx)(Jb, {
            text: tt("controller:settingsGyro")
          }), At && (0, vt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsGyroPhoneNeedsController")
          }), !bt && !At && (0, vt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt(ht.hidBlocked || ht.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), bt && (0, vt.jsx)(zb.c, {
            label: tt(ht.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: pt.gyroAiming,
            onClick: tt => {
              var pt, ht;
              (0, Tt.n)({
                gyroAiming: tt
              });
              const Lt = null === (pt = null === (ht = navigator.userActivation) || void 0 === ht ? void 0 : ht.isActive) || void 0 === pt || pt;
              if (!tt || !Lt) return;
              const Rt = (0, hU.b)(),
                At = Rt.getStatus();
              At.hidSupported ? Rt.connectControllerIfNoneGranted().catch((tt => {
                console.warn("Motion controller picker unavailable", tt)
              })) : "needsPermission" === At.phoneMotion && bU()
            },
            circleInfoText: tt(ht.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), bt && ht.hidSupported && (0, vt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsGyroSteamHint")
          }), bt && pt.gyroAiming && (0, vt.jsxs)(vt.Fragment, {
            children: [(0, vt.jsx)(GU, {
              status: ht
            }), (0, vt.jsx)(pU, {
              settingKey: "gyroSensitivity",
              label: tt("controller:settingsGyroSensitivity"),
              range: Sb.M,
              format: Sb.G
            }), (0, vt.jsx)(tU, {
              label: tt("controller:settingsGyroActivation"),
              hint: "aiming" === pt.gyroActivation && (0, vt.jsx)(ab.b, {
                text: tt("controller:settingsGyroAimingHint", {
                  button: ab.d
                }),
                glyph: (0, kt.e)("use")
              }),
              options: Sb.I,
              value: pt.gyroActivation,
              onChange: tt => {
                (0, Tt.n)({
                  gyroActivation: tt
                })
              }
            }), "button" === pt.gyroActivation && (0, vt.jsx)(tU, {
              label: tt("controller:settingsGyroButton"),
              hint: tt("controller:settingsGyroButtonHint"),
              options: Sb.q.filter((tt => tt !== Ut || tt === pt.gyroButton)).map((tt => ({
                label: DR(Lt, tt),
                value: tt
              }))),
              value: pt.gyroButton,
              onChange: tt => {
                (0, Tt.n)({
                  gyroButton: tt
                })
              }
            })]
          })]
        })
      };
    var kU = ht(2002);
    const mU = () => {
      const {
        t: tt
      } = (0, Rt.A)(), pt = (0, Tt.q)(), ht = (0, Ot.v)();
      return (0, vt.jsxs)(vt.Fragment, {
        children: [(0, vt.jsx)(Jb, {
          text: tt("controller:settingsAccessibility")
        }), (0, vt.jsx)(zb.c, {
          label: tt("controller:settingsSwapConfirmBack"),
          checked: (0, kt.E)(pt.swapConfirmBack, ht),
          onClick: tt => {
            (0, Tt.n)({
              swapConfirmBack: tt === (0, kt.E)(null, ht) ? null : tt
            }), kU.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: tt("controller:settingsSwapConfirmBackInfo")
        }), (0, vt.jsx)(tU, {
          label: tt("controller:settingsButtonRepeat"),
          hint: tt("controller:settingsButtonRepeatHint"),
          options: Sb.o,
          value: pt.buttonRepeat,
          onChange: tt => {
            (0, Tt.n)({
              buttonRepeat: tt
            })
          }
        }), (0, vt.jsx)(tU, {
          label: tt("controller:settingsTapHoldTime"),
          hint: tt("controller:settingsTapHoldTimeHint"),
          options: Sb.ub,
          value: pt.tapHoldTime,
          onChange: tt => {
            (0, Tt.n)({
              tapHoldTime: tt
            })
          }
        }), (0, vt.jsx)(tU, {
          label: tt("controller:settingsEmoteButton"),
          hint: tt("wheel" === pt.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Sb.A,
          value: pt.emoteButton,
          onChange: tt => {
            (0, Tt.n)({
              emoteButton: tt
            })
          }
        }), (0, vt.jsx)(tU, {
          label: tt("controller:settingsAttackMode"),
          hint: tt("toggle" === pt.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Sb.m,
          value: pt.attackMode,
          onChange: tt => {
            (0, Tt.n)({
              attackMode: tt
            })
          }
        }), (0, vt.jsx)(zb.c, {
          label: tt("controller:settingsLargePointer"),
          checked: pt.largePointer,
          onClick: tt => {
            (0, Tt.n)({
              largePointer: tt
            })
          },
          circleInfoText: tt("controller:settingsLargePointerInfo")
        })]
      })
    };
    var TU = ht(11501);
    const OU = new class {
        constructor(tt) {
          this.router = tt, this.current = null
        }
        claim(tt, pt) {
          const ht = this.current;
          ht && (this.current = null, ht.release(), ht.onTakenOver());
          const Lt = this.router.register({
              ...tt,
              name: "capture"
            }),
            Rt = {
              release: Lt,
              onTakenOver: pt
            };
          return this.current = Rt, () => {
            this.current === Rt && (this.current = null), Lt()
          }
        }
      }(mt.d),
      rU = tt => {
        (0, gt.useEffect)((() => {
          if (!tt) return;
          const pt = tt();
          let ht = !1;
          const Lt = () => {
              ht || (ht = !0, pt.onEnd())
            },
            Rt = OU.claim({
              isActive: () => !ht,
              onFrame: tt => {
                pt.onFrame(tt, Lt)
              }
            }, Lt),
            At = void 0 === pt.timeoutMs ? void 0 : window.setTimeout(Lt, pt.timeoutMs),
            bt = tt => {
              "Escape" === tt.key && (tt.preventDefault(), tt.stopPropagation(), Lt())
            };
          return window.addEventListener("keydown", bt, !0), () => {
            ht = !0, Rt(), window.clearTimeout(At), window.removeEventListener("keydown", bt, !0)
          }
        }), [tt])
      },
      fU = tt => {
        let {
          row: pt,
          capturing: ht,
          onCapture: Lt,
          holdFillRef: At,
          onRebind: bt,
          swapped: Ut
        } = tt;
        const {
          t: Gt
        } = (0, Rt.A)();
        if ("fixed" === pt.kind) return (0, vt.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, vt.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, vt.jsx)("div", {
              className: "ControlName",
              children: Gt(pt.labelKey)
            }), (0, vt.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, vt.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, vt.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, vt.jsx)(MR, {
                    glyph: "move" === pt.stick ? (0, kt.s)() : (0, kt.o)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: et
        } = pt, mt = (0, kt.e)(et), Tt = (0, kt.h)(et), Ot = mt !== Tt && (0, kt.b)(et, Tt);
        return (0, vt.jsxs)("div", {
          className: nt()("ControlRow PadControlRow", {
            Capturing: ht
          }),
          children: [(0, vt.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, vt.jsx)("div", {
              className: "ControlName",
              children: Gt(Sb.e[et])
            }), (0, vt.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!ht && (0, vt.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, vt.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Lt(et)
                  },
                  children: (0, vt.jsx)(MR, {
                    glyph: mt
                  })
                }), Ot && (0, vt.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Gt("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    bt(et, Tt)
                  },
                  children: (0, vt.jsx)(db.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), ht && (0, vt.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, vt.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, vt.jsx)("span", {
                    children: Gt("controller:settingsCapturePrompt")
                  }), (0, vt.jsx)("div", {
                    ref: At,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, vt.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Lt(null)
                  },
                  children: "\xd7"
                })]
              }), ht && (0, vt.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, vt.jsx)(ab.b, {
                  text: Gt((0, kt.b)(et, (0, kt.e)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: ab.d
                  }),
                  glyph: (0, kt.e)("menuBack")
                })
              })]
            })]
          }), Ut.map((tt => (0, vt.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, vt.jsx)(ab.b, {
              text: Gt("controller:settingsSwapNotice", {
                action: Gt(Sb.e[tt]),
                button: ab.d
              }),
              glyph: (0, kt.e)(tt)
            })
          }, tt))), ht && (0, vt.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Sb.u}ms`
            }
          })]
        })
      },
      KU = [],
      iU = tt => {
        let {
          layoutSetting: pt
        } = tt;
        const {
          t: ht
        } = (0, Rt.A)(), Lt = (0, Tt.q)();
        (0, Ot.v)();
        const At = (0, gt.useRef)(null),
          [bt, Ut] = (0, gt.useState)(null),
          Gt = (0, gt.useCallback)(((tt, pt) => {
            const ht = (0, Tt.i)().bindings;
            (0, kt.y)(tt, pt);
            const Lt = (0, kt.t)(ht, tt);
            Ut(Lt.length > 0 ? {
              action: tt,
              swapped: Lt
            } : null)
          }), []),
          [et, ft] = ((tt, pt) => {
            const [ht, Lt] = (0, gt.useState)(null), Rt = (0, gt.useMemo)((() => ht ? () => {
              const Rt = (0, kt.e)("menuBack"),
                At = new Sb.b(Rt, (0, kt.e)("menuConfirm"), (tt => (0, kt.b)(ht, tt)));
              return {
                onFrame: (Lt, bt) => {
                  var Ut;
                  const Gt = Lt.frame.timestampMs,
                    et = At.update({
                      ...Lt,
                      isDown: tt => (0, rt.P)(Lt.frame.values, tt)
                    }, Gt);
                  null === (Ut = tt.current) || void 0 === Ut || Ut.style.setProperty("width", 100 * At.getBindHoldProgress(Gt) + "%"), et && ("bind" === et.kind ? (mt.d.consumeButton(et.button), pt(ht, et.button)) : mt.d.consumeButton(Rt), bt())
                },
                onEnd: () => {
                  Lt(null)
                },
                timeoutMs: Sb.u
              }
            } : null), [ht, tt, pt]);
            return rU(Rt), [ht, Lt]
          })(At, Gt),
          Kt = tt => {
            tt && Ut(null), ft(tt)
          };
        (0, gt.useEffect)((() => {
          if (!bt) return;
          const tt = window.setTimeout((() => {
            Ut(null)
          }), Sb.qb);
          return () => {
            window.clearTimeout(tt)
          }
        }), [bt]);
        const it = !Lt.swapSticks && 0 === Object.keys(Lt.bindings).length;
        return (0, vt.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, vt.jsx)("div", {
            className: "SliderText",
            children: ht("controller:settingsRemap")
          }), (0, vt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ht("controller:settingsRemapHint")
          }), (0, vt.jsx)(ub.J, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: it,
            onClick: () => {
              Kt(null), Ut(null), (0, kt.A)()
            },
            children: ht("controller:settingsResetAll")
          }), pt, Sb.hb.map(((tt, pt) => (0, vt.jsx)(TU.c, {
            title: ht(tt.titleKey),
            defaultOpen: 0 === pt,
            children: tt.rows.map((tt => (0, vt.jsx)(fU, {
              row: tt,
              capturing: "action" === tt.kind && tt.action === et,
              onCapture: Kt,
              holdFillRef: At,
              onRebind: Gt,
              swapped: "action" === tt.kind && (null === bt || void 0 === bt ? void 0 : bt.action) === tt.action ? bt.swapped : KU
            }, "action" === tt.kind ? tt.action : tt.labelKey)))
          }, tt.titleKey)))]
        })
      },
      qU = tt => {
        let {
          deadzone: pt,
          dotRef: ht,
          labelKey: Lt
        } = tt;
        const {
          t: At
        } = (0, Rt.A)();
        return (0, vt.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, vt.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, vt.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * pt + "%",
                height: 100 * pt + "%"
              }
            }), (0, vt.jsx)("div", {
              ref: ht,
              className: "ControllerTesterDot"
            })]
          }), (0, vt.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: At(Lt)
          })]
        })
      },
      oU = (tt, pt, ht, Lt) => {
        var Rt;
        tt && (tt.style.left = 50 + 50 * Math.max(-1, Math.min(1, pt.x)) + "%", tt.style.top = 50 + 50 * Math.max(-1, Math.min(1, pt.y)) + "%", null === (Rt = tt.parentElement) || void 0 === Rt || Rt.classList.toggle("Active", Lt || Math.hypot(pt.x, pt.y) > ht))
      },
      IU = tt => {
        const pt = {
            deadzone: tt.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          ht = {
            deadzone: tt.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return tt.swapSticks ? {
          left: ht,
          right: pt
        } : {
          left: pt,
          right: ht
        }
      },
      QU = () => {
        const {
          t: tt
        } = (0, Rt.A)(), pt = (() => {
          const [tt, pt] = (0, gt.useState)((() => bt.h.getActivePad()));
          return (0, oR.e)(bt.d, (() => {
            pt(bt.h.getActivePad())
          })), tt
        })(), ht = IU((0, Tt.q)()), Lt = (0, gt.useRef)(null), At = (0, gt.useRef)(null), Ut = (0, gt.useRef)([]), Gt = (0, gt.useRef)(null), et = (0, gt.useRef)(null), [Ot, ft] = (tt => {
          const [pt, ht] = (0, gt.useState)(!1), Lt = (0, gt.useMemo)((() => pt ? () => {
            const pt = (0, kt.e)("menuBack"),
              Lt = new Sb.d;
            return {
              onFrame: (ht, Rt) => {
                var At;
                const bt = Lt.update({
                  pressed: ht.wasPressed(pt),
                  held: ht.isHeld(pt)
                }, ht.frame.timestampMs);
                null === (At = tt.current) || void 0 === At || At.style.setProperty("width", 100 * bt + "%"), bt >= 1 && (mt.d.consumeButton(pt), Rt())
              },
              onEnd: () => {
                ht(!1)
              }
            }
          } : null), [pt, tt]);
          return rU(Lt), [pt, ht]
        })(At);
        (0, gt.useEffect)((() => {
          const tt = tt => {
            for (const ht of rt.$) {
              const pt = (0, rt.o)(ht),
                Lt = Ut.current[pt];
              if (!Lt) continue;
              const Rt = tt.values[pt];
              Lt.classList.toggle("Pressed", Rt >= rt.G), (0, rt.S)(pt) && Lt.style.setProperty("--trigger-fill", `${Math.round(100*Rt)}%`)
            }
            const pt = IU((0, Tt.i)());
            oU(Gt.current, tt.leftStick, pt.left.deadzone, tt.values[(0, rt.o)("LS")] >= rt.G), oU(et.current, tt.rightStick, pt.right.deadzone, tt.values[(0, rt.o)("RS")] >= rt.G)
          };
          return pt || tt((0, rt.C)()), bt.h.onFrame(tt)
        }), [pt]), (0, gt.useEffect)((() => {
          pt || ft(!1)
        }), [pt, ft]), (0, gt.useEffect)((() => {
          var tt;
          Ot && (null === (tt = Lt.current) || void 0 === tt || tt.scrollIntoView({
            block: "nearest"
          }))
        }), [Ot]);
        const Kt = Sb.ab.find((tt => tt.value === (null === pt || void 0 === pt ? void 0 : pt.family)));
        return (0, vt.jsxs)("div", {
          ref: Lt,
          className: nt()("SettingBox ControllerTester", {
            Testing: Ot
          }),
          children: [(0, vt.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, vt.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [pt && (0, vt.jsx)("div", {
                children: tt("controller:settingsTesterFamily", {
                  family: Kt ? tt(Kt.labelKey) : pt.family
                })
              }), pt && (0, vt.jsx)("div", {
                className: "ControllerTesterPadId",
                children: pt.id
              }), !pt && (0, vt.jsx)("div", {
                children: tt("controller:settingsTesterNoPad")
              })]
            }), (pt || Ot) && (0, vt.jsx)(ub.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                ft(!Ot)
              },
              children: tt(Ot ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), pt && !Ot && (0, vt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsTesterHint")
          }), Ot && (0, vt.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, vt.jsx)(ab.b, {
              text: tt("controller:settingsTesterTesting", {
                button: ab.d
              }),
              glyph: (0, kt.e)("menuBack")
            }), (0, vt.jsx)("div", {
              ref: At,
              className: "ControllerTesterExitFill"
            })]
          }), (0, vt.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, vt.jsx)(qU, {
              deadzone: ht.left.deadzone,
              dotRef: Gt,
              labelKey: ht.left.labelKey
            }), (0, vt.jsx)("div", {
              className: "ControllerTesterButtons",
              children: rt.$.map((tt => {
                const ht = (0, rt.o)(tt);
                return (0, vt.jsx)("div", {
                  ref: tt => {
                    Ut.current[ht] = tt
                  },
                  className: (0, rt.S)(ht) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, vt.jsx)(MR, {
                    glyph: tt,
                    family: null === pt || void 0 === pt ? void 0 : pt.family
                  })
                }, tt)
              }))
            }), (0, vt.jsx)(qU, {
              deadzone: ht.right.deadzone,
              dotRef: et,
              labelKey: ht.right.labelKey
            })]
          })]
        })
      },
      YU = (0, gt.memo)((function() {
        const {
          t: tt
        } = (0, Rt.A)(), pt = (0, Tt.q)(), [ht, Lt] = (0, gt.useState)(!1);
        return (0, gt.useEffect)((() => {
          if (!ht) return;
          const tt = window.setTimeout((() => {
            Lt(!1)
          }), Sb.qb);
          return () => {
            window.clearTimeout(tt)
          }
        }), [ht]), (0, vt.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, vt.jsx)(Jb, {
            text: tt("controller:settingsLook")
          }), (0, vt.jsx)(pU, {
            settingKey: "lookSensitivityX",
            label: tt("controller:settingsLookSensitivityX"),
            range: Sb.lb,
            format: Sb.H
          }), (0, vt.jsx)(pU, {
            settingKey: "lookSensitivityY",
            label: tt("controller:settingsLookSensitivityY"),
            range: Sb.lb,
            format: Sb.H
          }), (0, vt.jsx)(pU, {
            settingKey: "aimLookSensitivity",
            label: tt("controller:settingsAimLookSensitivity"),
            range: Sb.i,
            format: Sb.H
          }), (0, vt.jsx)(tU, {
            label: tt("controller:settingsLookCurve"),
            hint: tt("controller:settingsLookCurveHint"),
            options: Sb.X,
            value: pt.lookCurve,
            onChange: tt => {
              (0, Tt.n)({
                lookCurve: tt
              })
            }
          }), (0, vt.jsx)(zb.c, {
            label: tt("controller:settingsInvertLookX"),
            checked: pt.invertLookX,
            onClick: tt => {
              (0, Tt.n)({
                invertLookX: tt
              })
            }
          }), (0, vt.jsx)(zb.c, {
            label: tt("controller:settingsInvertLookY"),
            checked: pt.invertLookY,
            onClick: tt => {
              (0, Tt.n)({
                invertLookY: tt
              })
            }
          }), (0, vt.jsx)(pU, {
            settingKey: "lookDeadzone",
            label: tt("controller:settingsLookDeadzone"),
            range: Sb.z,
            format: Sb.D
          }), (0, vt.jsx)(eU, {}), (0, vt.jsx)(Jb, {
            text: tt("controller:settingsMovement")
          }), (0, vt.jsx)(pU, {
            settingKey: "moveDeadzone",
            label: tt("controller:settingsMoveDeadzone"),
            range: Sb.z,
            format: Sb.D
          }), (0, vt.jsx)(zb.c, {
            label: tt("controller:settingsAutoSprint"),
            checked: pt.autoSprint,
            onClick: tt => {
              (0, Tt.n)({
                autoSprint: tt
              })
            },
            circleInfoText: tt("controller:settingsAutoSprintInfo")
          }), (0, vt.jsx)(tU, {
            label: tt("controller:settingsSneak"),
            options: Sb.ob,
            value: pt.sneakMode,
            onChange: tt => {
              (0, Tt.n)({
                sneakMode: tt
              })
            }
          }), (0, vt.jsx)(Jb, {
            text: tt("controller:settingsButtons")
          }), (0, vt.jsx)(tU, {
            label: tt("controller:settingsPromptFamily"),
            options: Sb.ab,
            value: pt.promptFamily,
            onChange: tt => {
              (0, Tt.n)({
                promptFamily: tt
              })
            }
          }), (0, vt.jsx)(zb.c, {
            label: tt("controller:settingsHideButtonHints"),
            checked: pt.hideButtonHints,
            onClick: tt => {
              (0, Tt.n)({
                hideButtonHints: tt
              })
            }
          }), (0, vt.jsx)(zb.c, {
            label: tt("controller:settingsVibration"),
            checked: pt.vibration,
            onClick: tt => {
              (0, Tt.n)({
                vibration: tt
              }), tt && GR("preview")
            }
          }), (0, vt.jsx)(pU, {
            settingKey: "cursorSpeed",
            label: tt("controller:settingsCursorSpeed"),
            range: Sb.y,
            format: Sb.H
          }), (0, vt.jsx)(zb.c, {
            label: tt("controller:settingsCursorMagnetism"),
            checked: pt.cursorMagnetism,
            onClick: tt => {
              (0, Tt.n)({
                cursorMagnetism: tt
              })
            }
          }), (0, vt.jsx)(zb.c, {
            label: tt("controller:settingsMenuBackToCategories"),
            checked: pt.menuBackToCategories,
            onClick: tt => {
              (0, Tt.n)({
                menuBackToCategories: tt
              })
            }
          }), (0, vt.jsx)(iU, {
            layoutSetting: (0, vt.jsxs)(vt.Fragment, {
              children: [kt.d.map((ht => (0, vt.jsx)(zb.c, {
                label: tt(Sb.R[ht]),
                checked: (0, kt.x)(ht, pt),
                onClick: tt => {
                  Lt(!(0, kt.F)(ht, tt))
                }
              }, ht))), ht && (0, vt.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: tt("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, vt.jsx)(mU, {}), (0, vt.jsx)(Jb, {
            text: tt("controller:settingsAlternatives")
          }), (0, vt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsAlternativesHint")
          }), (0, vt.jsx)(tU, {
            label: tt("controller:settingsMenuNavigation"),
            hint: tt("controller:settingsMenuNavigationHint"),
            options: Sb.Z,
            value: pt.menuNavigation,
            onChange: tt => {
              (0, Tt.n)({
                menuNavigation: tt
              })
            }
          }), (0, vt.jsx)(tU, {
            label: tt("controller:settingsInventoryNavigation"),
            hint: tt("controller:settingsInventoryNavigationHint"),
            options: Sb.N,
            value: pt.inventoryNavigation,
            onChange: tt => {
              (0, Tt.n)({
                inventoryNavigation: tt
              })
            }
          }), (0, vt.jsx)(tU, {
            label: tt("controller:settingsQuickChat"),
            hint: tt("controller:settingsQuickChatHint"),
            options: Sb.db,
            value: pt.quickChat,
            onChange: tt => {
              (0, Tt.n)({
                quickChat: tt
              })
            }
          }), (0, vt.jsx)(tU, {
            label: tt("controller:settingsLeaderboardButton"),
            hint: tt("controller:settingsLeaderboardButtonHint"),
            options: Sb.V,
            value: pt.leaderboardButton,
            onChange: tt => {
              (0, Tt.n)({
                leaderboardButton: tt
              })
            }
          }), (0, vt.jsx)(Jb, {
            text: tt("controller:settingsTester")
          }), (0, vt.jsx)(QU, {})]
        })
      }));
    (0, Rt.e)(Lt);
    for (const jU of (0, At.r)()) jU.connected ? bt.h.handleConnectionEvent(jU) : bt.h.handleDisconnectionEvent(jU);
    const BU = () => null !== bt.h.getActivePad(),
      DU = () => bh.getState(),
      MU = () => bh.isSteppingSlots(),
      CU = (tt, pt) => {
        const ht = pR.getFocused();
        pR.isActive() && ht && tt.contains(ht) && pR.setFocus(pt, {
          scroll: !1
        })
      }
  },
  10782: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      g: () => et
    });
    var Lt = ht(1736),
      Rt = ht(1734);
    const At = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      bt = "28de",
      Ut = new Set(["1205"]),
      Gt = (tt, pt) => {
        const ht = (0, Lt.c)(tt);
        if ((null === ht || void 0 === ht ? void 0 : ht.vendor) === bt) return Ut.has(ht.product) ? "steamdeck" : "xbox";
        if (ht && At[ht.vendor]) return At[ht.vendor];
        if ((0, Rt.b)(tt)) return "nintendo";
        const Gt = `${tt} ${null!==pt&&void 0!==pt?pt:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Gt) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Gt) ? "nintendo" : /steam deck/.test(Gt) ? "steamdeck" : "xbox"
      },
      et = tt => {
        var pt;
        return (null === (pt = (0, Lt.c)(tt)) || void 0 === pt ? void 0 : pt.vendor) === bt
      }
  },
  10817: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et,
      h: () => Ut
    });
    var Lt = ht(10775);
    const Rt = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      At = new Set(["capture", "gameplay"]),
      bt = ["Up", "Down", "Left", "Right"],
      Ut = tt => bt.includes(tt),
      Gt = .25;
    const et = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(Lt.Z).fill(!1), this.previousHeld = new Array(Lt.Z).fill(!1), this.consumedButtons = new Array(Lt.Z).fill(!1), this.suppressedReleases = new Array(Lt.Z).fill(!1), this.wakeOwned = new Array(Lt.Z).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Lt.C)()
      }
      register(tt) {
        return this.consumers.has(tt.name) && console.warn(`Controller consumer "${tt.name}" registered twice; the newer one replaces it.`), this.consumers.set(tt.name, tt), () => {
          var pt;
          this.consumers.get(tt.name) === tt && (this.activeName === tt.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (pt = this.peek) || void 0 === pt ? void 0 : pt.over) === tt.name && (this.peek = null), this.consumers.delete(tt.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(tt) {
        return this.held[(0, Lt.o)(tt)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(Lt.Z).fill(!1), this.previousHeld = new Array(Lt.Z).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Lt.C)()
      }
      dispatch(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = tt, this.previousHeld = this.held, this.held = (0, Lt.u)(tt.values, this.previousHeld);
        for (let At = 0; At < Lt.Z; At++) this.suppressedReleases[At] = !this.held[At] && this.consumedButtons[At], this.held[At] || (this.consumedButtons[At] = !1), this.wakeOwned[At] && (this.held[At] ? (this.consumedButtons[At] = !0, this.wakeOwned[At] = !1) : tt.values[At] < Lt.Y && (this.wakeOwned[At] = !1));
        Math.hypot(tt.leftStick.x, tt.leftStick.y) < Gt && (this.leftStickConsumed = !1), Math.hypot(tt.rightStick.x, tt.rightStick.y) < Gt && (this.rightStickConsumed = !1);
        const Rt = this.pickActive();
        if ((null === Rt || void 0 === Rt ? void 0 : Rt.name) !== this.activeName) {
          var bt, Ut, et, kt, mt, Tt;
          const tt = this.activeName,
            pt = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            ht = null !== (bt = null === Rt || void 0 === Rt || null === (Ut = Rt.peek) || void 0 === Ut ? void 0 : Ut.call(Rt)) && void 0 !== bt ? bt : null,
            At = null === tt && !!ht && !(null === (et = this.consumers.get(ht.over)) || void 0 === et || !et.onPeekFrame),
            Gt = ht && (ht.over === tt || At) ? ht : null,
            Ot = null !== this.peek && this.peek.over === (null === Rt || void 0 === Rt ? void 0 : Rt.name) ? this.peek : null;
          this.deactivateCurrent(null !== Gt, null !== Ot), this.activeName = null !== (kt = null === Rt || void 0 === Rt ? void 0 : Rt.name) && void 0 !== kt ? kt : null, null === tt || this.handOffPending || this.consumeAllHeld();
          const rt = null === (mt = null !== Gt && void 0 !== Gt ? Gt : Ot) || void 0 === mt ? void 0 : mt.stick;
          "left" === rt && pt.left ? this.leftStickConsumed = !1 : "right" === rt && pt.right && (this.rightStickConsumed = !1), this.peek = Gt, Rt || null === tt ? Rt && (null === (Tt = this.idleResume) || void 0 === Tt ? void 0 : Tt.name) === Rt.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: tt,
            left: pt.left && this.leftStickConsumed,
            right: pt.right && this.rightStickConsumed
          }, Rt && (this.idleResume = null);
          for (let Rt = 0; Rt < Lt.Z; Rt++) this.previousHeld[Rt] && !this.held[Rt] && (this.suppressedReleases[Rt] = !0)
        }
        var Ot, rt;
        (this.handOffPending = !1, Rt) && (ht && !At.has(Rt.name) && this.consumeWakePress(Rt), Rt.onFrame(this.buildInput(tt, pt, ht)), this.peek && (null === (Ot = this.consumers.get(this.peek.over)) || void 0 === Ot || null === (rt = Ot.onPeekFrame) || void 0 === rt || rt.call(Ot, this.buildInput(tt, pt, !1, this.peek.stick))))
      }
      consumeWakePress(tt) {
        for (let Rt = 0; Rt < Lt.Z; Rt++) {
          var pt, ht;
          const At = Lt.$[Rt];
          (null !== (pt = null === (ht = tt.wakePressActs) || void 0 === ht ? void 0 : ht.call(tt, At)) && void 0 !== pt ? pt : bt.includes(At)) || (this.held[Rt] ? this.consumedButtons[Rt] = !0 : this.lastFrame.values[Rt] >= Lt.V && (this.wakeOwned[Rt] = !0))
        }
      }
      pickActive() {
        for (const tt of Rt) {
          const pt = this.consumers.get(tt);
          if (pt && pt.isActive()) return pt
        }
        return null
      }
      deactivateCurrent() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var ht, Lt, Rt, At;
        this.activeName && (null === (ht = this.consumers.get(this.activeName)) || void 0 === ht || null === (Lt = ht.onDeactivate) || void 0 === Lt || Lt.call(ht, tt));
        this.peek && !pt && (null === (Rt = this.consumers.get(this.peek.over)) || void 0 === Rt || null === (At = Rt.onDeactivate) || void 0 === At || At.call(Rt, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Rt = 0; Rt < Lt.Z; Rt++) this.held[Rt] && (this.consumedButtons[Rt] = !0);
        const {
          leftStick: pt,
          rightStick: ht
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== tt && (this.leftStickConsumed || Math.hypot(pt.x, pt.y) >= Gt), this.rightStickConsumed = "right" !== tt && (this.rightStickConsumed || Math.hypot(ht.x, ht.y) >= Gt)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(tt) {
        const pt = (0, Lt.o)(tt);
        this.held[pt] && (this.consumedButtons[pt] = !0)
      }
      buildInput(tt, pt, ht, Rt) {
        const At = this.held,
          bt = this.previousHeld,
          Ut = Rt ? new Array(Lt.Z).fill(!0) : [...this.consumedButtons],
          Gt = Rt ? Ut : [...this.suppressedReleases],
          et = !this.leftStickConsumed && (!Rt || "left" === Rt),
          kt = !this.rightStickConsumed && (!Rt || "right" === Rt);
        return {
          frame: tt,
          dtMs: pt,
          isHeld: tt => {
            const pt = (0, Lt.o)(tt);
            return At[pt] && !Ut[pt]
          },
          wasPressed: tt => {
            const pt = (0, Lt.o)(tt);
            return At[pt] && !bt[pt] && !Ut[pt]
          },
          wasReleased: tt => {
            const pt = (0, Lt.o)(tt);
            return !At[pt] && bt[pt] && !Gt[pt]
          },
          value: pt => {
            const ht = (0, Lt.o)(pt);
            return Ut[ht] ? 0 : tt.values[ht]
          },
          leftStick: et ? tt.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: kt ? tt.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: ht
        }
      }
    }
  },
  10804: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt.g,
      e: () => Tt.j,
      i: () => jt,
      l: () => lt,
      n: () => Xt,
      q: () => st
    });
    var Lt = ht(64),
      Rt = ht(1068),
      At = ht(26),
      bt = ht(1760),
      Ut = ht(39),
      Gt = ht(10808),
      et = ht(10775),
      kt = ht(10801),
      mt = ht(10769),
      Tt = ht(2385),
      Ot = ht(10812);
    const rt = {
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
      ft = "controllerSettings",
      Kt = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      it = ["auto", ...Gt.c],
      qt = tt => pt => "number" === typeof pt && Number.isFinite(pt) ? (0, Ot.x)(pt, tt) : void 0,
      ot = tt => "boolean" === typeof tt ? tt : void 0,
      It = tt => pt => (0, Rt.i)(tt, pt) ? pt : void 0,
      Qt = {
        lookSensitivityX: qt(Ot.lb),
        lookSensitivityY: qt(Ot.lb),
        aimLookSensitivity: qt(Ot.i),
        invertLookX: ot,
        invertLookY: ot,
        lookCurve: It(et.U),
        lookDeadzone: qt(Ot.z),
        moveDeadzone: qt(Ot.z),
        swapSticks: ot,
        autoSprint: ot,
        sneakMode: It(["toggle", "hold"]),
        tapHoldTime: It(["short", "medium", "long"]),
        attackMode: It(["hold", "toggle"]),
        promptFamily: It(it),
        hideButtonHints: ot,
        vibration: ot,
        cursorSpeed: qt(Ot.y),
        cursorMagnetism: ot,
        buttonRepeat: It(et.r),
        largePointer: ot,
        menuBackToCategories: ot,
        swapConfirmBack: ot,
        menuNavigation: It(["hybrid", "focus", "cursor"]),
        inventoryNavigation: It(["hybrid", "slot", "cursor"]),
        quickChat: It(["wheel", "off"]),
        leaderboardButton: It(["shop", "leaderboard"]),
        gyroAiming: ot,
        gyroSensitivity: qt(Ot.M),
        gyroActivation: It(["always", "aiming", "button"]),
        gyroButton: It(et.$),
        emoteButton: It(["tapHold", "wheel"])
      },
      Yt = [{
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
      Bt = tt => {
        const pt = {};
        if ("object" !== typeof tt || null === tt) return pt;
        for (const [ht, Lt] of Object.entries(tt)) Object.prototype.hasOwnProperty.call(kt.g, ht) && (0, Rt.i)(et.$, Lt) && (pt[ht] = Lt);
        return pt
      },
      Dt = tt => {
        const pt = {};
        for (const ht of Object.keys(rt))("bindings" === ht ? Object.keys(tt.bindings).length > 0 : tt[ht] !== rt[ht]) && (pt[ht] = tt[ht]);
        0 !== Object.keys(pt).length ? Ut.g.setItem(ft, pt) : Ut.g.removeItem(ft)
      };
    let Mt = (() => {
        const tt = Ut.g.getItem(ft),
          pt = (tt => {
            const pt = "object" === typeof tt && null !== tt ? tt : {},
              ht = {
                ...rt,
                bindings: Bt(pt.bindings)
              };
            for (const Rt of Object.keys(Qt)) {
              const tt = Qt[Rt](pt[Rt]);
              void 0 !== tt && (ht[Rt] = tt)
            }
            const Lt = Object.keys(pt).filter((tt => !!Object.prototype.hasOwnProperty.call(rt, tt) && ("bindings" === tt ? "object" !== typeof pt.bindings || null === pt.bindings || Object.keys(pt.bindings).length !== Object.keys(ht.bindings).length : ht[tt] !== pt[tt])));
            return Lt.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Lt.join(", ")}`), ht
          })(tt);
        return null !== tt && void 0 !== tt && Dt(pt), pt
      })(),
      Ct = {
        ...Mt,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const tt = {},
            pt = new URLSearchParams(window.location.search);
          for (const {
              param: ht,
              key: Lt
            }
            of Yt) {
            const Rt = Qt[Lt](pt.get(ht));
            void 0 !== Rt && (tt[Lt] = Rt)
          }
          return tt
        })()
      };
    const jt = () => Ct,
      lt = () => {
        var tt, pt;
        const ht = jt().promptFamily;
        return "auto" !== ht ? ht : null !== (tt = null === (pt = mt.h.getActivePad()) || void 0 === pt ? void 0 : pt.family) && void 0 !== tt ? tt : "xbox"
      },
      Xt = tt => {
        const pt = Ct;
        Mt = {
          ...Mt,
          ...tt
        }, Dt(Mt), Ct = {
          ...Ct,
          ...tt
        }, (tt => {
          At.m.bm(Tt.j, Ct), Kt.some((pt => tt[pt] !== Ct[pt])) && At.m.bm(Tt.g, Ct)
        })(pt)
      },
      st = () => {
        const [tt, pt] = (0, Lt.useState)(Ct);
        return (0, bt.e)(Tt.j, pt), tt
      }
  },
  11258: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    const Lt = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Rt = tt => Lt.has(tt)
  },
  10769: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt.d,
      h: () => Kt
    });
    var Lt = ht(10775),
      Rt = ht(10782);
    const At = .1,
      bt = .3;
    class Ut {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(tt, pt) {
        const ht = null === this.lastMs ? 0 : Math.min(Math.max(0, pt - this.lastMs), 100);
        this.lastMs = pt;
        const Lt = Math.hypot(tt.x, tt.y);
        if (Lt >= bt) return this.anchor = null, void(this.returning = !0);
        Lt >= At || (this.returning = !1);
        const Rt = this.anchor;
        if (!Rt || Math.hypot(tt.x - Rt.x, tt.y - Rt.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: tt.x,
          y: tt.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += ht, this.steadyMs < 1e3) return;
        const Ut = Math.max(Lt, Math.hypot(Rt.x, Rt.y));
        Ut < At ? this.deadzone = 0 : this.returning && (this.deadzone = Ut + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(tt) {
        return Math.hypot(tt.x, tt.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : tt
      }
    }
    var Gt = ht(10790),
      et = ht(1725),
      kt = ht(1734),
      mt = ht(10795),
      Tt = ht(2385);
    const Ot = bt,
      rt = tt => {
        const pt = new Array(Lt.Z).fill(0);
        for (let ht = 0; ht < Lt.Z && ht < tt.buttons.length; ht++) {
          const Rt = tt.buttons[ht];
          pt[ht] = Rt.pressed && !(0, Lt.S)(ht) ? Math.max(Rt.value, Lt.G) : Rt.value
        }
        return pt
      },
      ft = (tt, pt) => {
        var ht, Lt;
        return {
          x: null !== (ht = tt.axes[pt]) && void 0 !== ht ? ht : 0,
          y: null !== (Lt = tt.axes[pt + 1]) && void 0 !== Lt ? Lt : 0
        }
      };
    const Kt = new class {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gt.e;
        this.readGamepads = tt, this.requireTrustedPads = pt, this.nativeReader = ht, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = tt => {
          tt.isTrusted && this.trustedIndices.add(tt.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = tt => {
          this.trustedIndices.delete(tt.gamepad.index)
        }, this.Pm = tt => {
          if (this.rafId = 0, !this.running) return;
          const pt = 0 === this.lastTimestampMs ? 16 : Math.min(100, tt - this.lastTimestampMs);
          this.lastTimestampMs = tt;
          try {
            this.poll(tt, pt)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Pm))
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
      onFrame(tt) {
        return this.frameListeners.add(tt), () => {
          this.frameListeners.delete(tt)
        }
      }
      onActivePadChanged(tt) {
        return this.connectionListeners.add(tt), () => {
          this.connectionListeners.delete(tt)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(tt) {
        return this.connectedListeners.add(tt), () => {
          this.connectedListeners.delete(tt)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const tt = this.readPads()[this.activeInfo.index],
          pt = tt ? this.readPad(tt) : null;
        return pt && pt.id === this.activeInfo.id ? tt : null
      }
      poll(tt, pt) {
        var ht, Rt;
        const At = this.readPads();
        let bt = null,
          Gt = !1;
        const et = [],
          kt = Math.max(At.length, this.slots.length);
        for (let ot = 0; ot < kt; ot++) {
          var mt;
          const pt = ot < At.length ? At[ot] : null,
            ht = pt ? this.readPad(pt) : null;
          if (!ht || !ht.connected || !this.isUsable(ht)) {
            this.slots[ot] = null;
            continue
          }
          let Rt = this.slots[ot];
          Rt && Rt.id === ht.id || (Rt = {
            id: ht.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Ut,
            rightRest: new Ut
          }, this.slots[ot] = Rt);
          const kt = ft(ht, 0),
            Tt = ft(ht, 2);
          !Rt.leftSettled && Math.hypot(kt.x, kt.y) < Ot && (Rt.leftSettled = !0), !Rt.rightSettled && Math.hypot(Tt.x, Tt.y) < Ot && (Rt.rightSettled = !0), Rt.leftRest.observe(kt, tt), Rt.rightRest.observe(Tt, tt);
          const Kt = rt(ht),
            it = (0, Lt.u)(Kt, Rt.held),
            qt = Rt.held,
            It = it.map(((tt, pt) => tt && !qt[pt]));
          Rt.held = it;
          const Qt = {
            pad: ht,
            slot: Rt,
            values: Kt
          };
          ot === (null === (mt = this.activeInfo) || void 0 === mt ? void 0 : mt.index) && ht.id === this.activeInfo.id ? (bt = Qt, Gt = It.includes(!0)) : It.includes(!0) && et.push({
            polled: Qt,
            rose: It
          })
        }
        const Tt = this.slots.some((tt => null !== tt));
        if (Tt !== this.anyPadConnected) {
          this.anyPadConnected = Tt;
          for (const tt of this.connectedListeners) tt()
        }
        const Kt = null !== (ht = null === (Rt = bt) || void 0 === Rt ? void 0 : Rt.slot.held) && void 0 !== ht ? ht : [],
          it = Gt ? void 0 : et.find((tt => {
            let {
              rose: pt
            } = tt;
            return pt.some(((tt, pt) => tt && !Kt[pt]))
          }));
        if (it ? (bt = it.polled, this.setActive(it.polled.pad)) : this.activeInfo && !bt && this.setActive(null), !bt || !this.activeInfo) return;
        const qt = ((tt, pt) => {
          let {
            pad: ht,
            slot: Rt,
            values: At
          } = tt;
          const bt = (0, Lt.C)(pt);
          return bt.values = At, Rt.leftSettled && (bt.leftStick = Rt.leftRest.apply(ft(ht, 0))), Rt.rightSettled && (bt.rightStick = Rt.rightRest.apply(ft(ht, 2))), bt
        })(bt, tt);
        for (const Lt of this.frameListeners) Lt(qt, pt, this.activeInfo)
      }
      readPad(tt) {
        const pt = this.readSnapshot(tt);
        return pt && (0, kt.c)(pt) ? (0, mt.d)(pt) : pt
      }
      readSnapshot(tt) {
        if (this.nativeReader) try {
          return this.nativeReader(tt)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, Gt.j)(tt)
      }
      isUsable(tt) {
        return !(0, et.h)(tt.id) && ("standard" !== tt.mapping ? (this.warnedNonStandardIds.has(tt.id) || (this.warnedNonStandardIds.add(tt.id), console.warn(`Controller "${tt.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(tt.index))
      }
      setActive(tt) {
        this.activeInfo = tt ? {
          index: tt.index,
          id: tt.id,
          family: (0, Rt.d)(tt.id, tt.vendorName)
        } : null;
        for (const pt of this.connectionListeners) pt(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (tt) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", tt)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Pm))
      }
    }(Gt.h, !0);
    Kt.listenForConnections()
  },
  11270: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    const Lt = {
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
  11371: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      g: () => Ut
    });
    var Lt = ht(26),
      Rt = ht(11360);
    let At = !1;
    const bt = () => At,
      Ut = tt => {
        tt !== At && (At = tt, Lt.m.bm(Rt.k, At))
      }
  },
  11363: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      e: () => Gt
    });
    var Lt = ht(26),
      Rt = ht(11360);
    let At = null,
      bt = 0;
    const Ut = () => At,
      Gt = tt => {
        null === tt && null === At || (At = null === tt ? null : {
          id: ++bt,
          holdMs: tt
        }, Lt.m.bm(Rt.l, At))
      }
  },
  11378: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      d: () => Ut
    });
    var Lt = ht(26),
      Rt = ht(11360);
    let At = !1;
    const bt = () => At,
      Ut = tt => {
        tt !== At && (At = tt, Lt.m.bm(Rt.m, At))
      }
  },
  11461: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      d: () => Ut
    });
    var Lt = ht(26),
      Rt = ht(11360);
    let At = !1;
    const bt = () => At,
      Ut = tt => {
        tt !== At && (At = tt, Lt.m.bm(Rt.p, At))
      }
  },
  11308: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    class Lt {
      constructor() {
        this.downAtMs = null
      }
      update(tt, pt, ht, Lt) {
        if (tt) return this.downAtMs = ht, null;
        if (null === this.downAtMs) return null;
        const Rt = ht - this.downAtMs >= Lt;
        return pt ? Rt ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Rt ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10833: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt,
      f: () => Tt,
      h: () => Ut,
      j: () => ot,
      l: () => qt
    });
    var Lt = ht(39),
      Rt = ht(10808),
      At = ht(10775);
    const bt = (() => {
        try {
          return ht(10841)
        } catch {
          return null
        }
      })(),
      Ut = [...At.$, "LeftStick", "RightStick"],
      Gt = new Map,
      et = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      kt = (new Set(Object.values(et)), {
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
      mt = (tt, pt) => {
        var ht, Lt;
        return null !== (ht = null === (Lt = kt[et[tt]]) || void 0 === Lt ? void 0 : Lt[pt]) && void 0 !== ht ? ht : 1
      },
      Tt = (tt, pt) => {
        const ht = `./${et[tt]}/${pt}.svg`;
        let Lt = Gt.get(ht);
        return void 0 === Lt && (Lt = bt ? bt(ht) : "", Gt.set(ht, Lt)), Lt
      },
      Ot = new Set,
      rt = [],
      ft = tt => {
        if (!Ot.has(tt)) {
          Ot.add(tt);
          for (const pt of Ut) {
            const ht = Tt(tt, pt);
            if (ht) {
              const tt = new Image;
              tt.crossOrigin = "anonymous", tt.src = ht, rt.push(tt)
            }
          }
        }
      },
      Kt = "controllerGlyphFamily";
    let it = null;
    const qt = tt => {
        tt !== it && (it = tt, Lt.g.setItem(Kt, tt), ft(tt))
      },
      ot = () => {
        const tt = Lt.g.getItem(Kt);
        (0, Rt.d)(tt) && tt !== it && (it = tt, ft(tt))
      }
  },
  11483: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => nt,
      f: () => vt
    });
    var Lt = ht(64),
      Rt = ht(26),
      At = ht(1760),
      bt = ht(10799),
      Ut = ht(10769),
      Gt = ht(10817),
      et = ht(10804);
    const kt = {
        x: 0,
        y: 0,
        z: 0
      },
      mt = Math.PI / 180,
      Tt = tt => Math.hypot(tt.x, tt.y, tt.z),
      Ot = (tt, pt) => ({
        x: tt.x * pt,
        y: tt.y * pt,
        z: tt.z * pt
      }),
      rt = (tt, pt) => ({
        x: tt.x + pt.x,
        y: tt.y + pt.y,
        z: tt.z + pt.z
      }),
      ft = (tt, pt) => ({
        x: tt.x - pt.x,
        y: tt.y - pt.y,
        z: tt.z - pt.z
      }),
      Kt = tt => {
        const pt = Tt(tt);
        return 0 === pt ? kt : Ot(tt, 1 / pt)
      },
      it = tt => ({
        min: {
          ...tt
        },
        max: {
          ...tt
        }
      }),
      qt = (tt, pt) => ({
        min: {
          x: Math.min(tt.min.x, pt.x),
          y: Math.min(tt.min.y, pt.y),
          z: Math.min(tt.min.z, pt.z)
        },
        max: {
          x: Math.max(tt.max.x, pt.x),
          y: Math.max(tt.max.y, pt.y),
          z: Math.max(tt.max.z, pt.z)
        }
      }),
      ot = (tt, pt) => tt.max.x - tt.min.x <= pt && tt.max.y - tt.min.y <= pt && tt.max.z - tt.min.z <= pt;
    class It {
      constructor() {
        this.bias = kt, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = kt, this.windowSec = 0
      }
      update(tt) {
        const pt = this.gyroRange ? qt(this.gyroRange, tt.gyro) : it(tt.gyro),
          ht = tt.accel ? this.accelRange ? qt(this.accelRange, tt.accel) : it(tt.accel) : null;
        if (!ot(pt, 1) || ht && !ot(ht, .01)) return void this.restartWindow(tt);
        if (this.gyroRange = pt, this.accelRange = ht, this.sum = rt(this.sum, Ot(tt.gyro, tt.dtSec)), this.windowSec += tt.dtSec, this.windowSec < 1) return;
        const Lt = Ot(this.sum, 1 / this.windowSec);
        if (Tt(Lt) > 5) return;
        const Rt = ft(Lt, this.bias);
        let At = 0;
        !this.calibrated || this.windowSec >= 3 ? At = 1 : Tt(Rt) <= 1 && (At = Math.min(1, tt.dtSec / 1)), this.bias = rt(this.bias, Ot(Rt, At)), this.calibrated = this.calibrated || At > 0
      }
      correct(tt) {
        return ft(tt, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = kt, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = kt, this.windowSec = 0
      }
      restartWindow(tt) {
        this.gyroRange = it(tt.gyro), this.accelRange = tt.accel ? it(tt.accel) : null, this.sum = kt, this.windowSec = 0
      }
    }
    class Qt {
      constructor() {
        this.down = null
      }
      update(tt, pt, ht) {
        const Lt = Kt(Ot(pt, -1));
        if (!this.down) return this.down = Lt, Lt;
        const Rt = Ot(tt, mt * ht),
          At = this.down,
          bt = {
            x: At.x - (Rt.y * At.z - Rt.z * At.y),
            y: At.y - (Rt.z * At.x - Rt.x * At.z),
            z: At.z - (Rt.x * At.y - Rt.y * At.x)
          },
          Ut = 0 === Tt(Lt) ? 0 : Math.min(1, ht / .25);
        var Gt, et;
        return this.down = Kt((et = Ut, rt(Gt = bt, Ot(ft(Lt, Gt), et)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Yt {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(tt, pt, ht) {
        const Lt = Math.hypot(tt, pt),
          Rt = Math.max(0, Math.min(1, (Lt - 2) / 2)),
          At = {
            yaw: tt * (1 - Rt),
            pitch: pt * (1 - Rt),
            dtSec: ht
          };
        for (this.entries.push(At), this.windowSec += ht; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let bt = 0,
          Ut = 0;
        for (const et of this.entries) bt += et.yaw * et.dtSec, Ut += et.pitch * et.dtSec;
        const Gt = this.windowSec > 0 ? {
          yaw: bt / this.windowSec,
          pitch: Ut / this.windowSec
        } : {
          yaw: At.yaw,
          pitch: At.pitch
        };
        return {
          yaw: tt * Rt + Gt.yaw,
          pitch: pt * Rt + Gt.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Bt {
      constructor() {
        this.calibrator = new It, this.gravity = new Qt, this.smoother = new Yt
      }
      process(tt, pt, ht) {
        const Lt = Math.max(0, Math.min(.05, pt));
        this.calibrator.update({
          ...tt,
          dtSec: Lt
        });
        const Rt = this.calibrator.correct(tt.gyro);
        let At = Rt.y;
        "player" === ht && tt.accel && (At = ((tt, pt) => {
          const ht = tt.y * pt.y + tt.z * pt.z;
          return -Math.sign(ht) * Math.min(1.41 * Math.abs(ht), Math.hypot(tt.y, tt.z))
        })(Rt, this.gravity.update(Rt, tt.accel, Lt)));
        const bt = this.smoother.apply(At, Rt.x, Lt),
          Ut = ((tt, pt) => {
            const ht = Math.hypot(tt, pt);
            if (ht >= 1) return {
              yaw: tt,
              pitch: pt
            };
            const Lt = ht / 1;
            return {
              yaw: tt * Lt,
              pitch: pt * Lt
            }
          })(bt.yaw, bt.pitch);
        return {
          yawDeg: Ut.yaw * Lt,
          pitchDeg: Ut.pitch * Lt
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
    const Dt = (tt, pt) => {
      var ht, Lt, Rt;
      const At = pt * mt,
        bt = null !== (ht = tt.beta) && void 0 !== ht ? ht : 0,
        Ut = null !== (Lt = tt.gamma) && void 0 !== Lt ? Lt : 0;
      return {
        x: bt * Math.cos(At) - Ut * Math.sin(At),
        y: bt * Math.sin(At) + Ut * Math.cos(At),
        z: null !== (Rt = tt.alpha) && void 0 !== Rt ? Rt : 0
      }
    };
    var Mt = ht(11492);
    class Ct {
      constructor(tt, pt, ht) {
        this.hid = tt, this.sink = pt, this.onControllersChanged = ht, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = tt => {
          this.openController(tt.device).catch((tt => {
            console.warn("Could not open motion controller", tt)
          }))
        }, this.onDisconnect = tt => {
          this.opening.has(tt.device) && this.disconnectedWhileOpening.add(tt.device);
          const pt = this.controllers.get(tt.device);
          pt && (this.forget(pt), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const tt = await this.hid.getDevices();
        for (const pt of tt) await this.openController(pt).catch((tt => {
          console.warn("Could not open motion controller", tt)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const tt of [...this.controllers.values()]) this.forget(tt);
        this.onControllersChanged()
      }
      async request() {
        const tt = await this.hid.requestDevice({
          filters: Mt.m
        });
        let pt = 0;
        for (const ht of tt) await this.openController(ht).catch((tt => {
          console.warn("Could not open motion controller", tt), pt++
        }));
        return pt
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((tt => null !== (0, Mt.h)(tt.vendorId, tt.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((tt => tt.kind))
      }
      forget(tt) {
        tt.device.removeEventListener("inputreport", tt.onReport), this.controllers.get(tt.device) === tt && this.controllers.delete(tt.device)
      }
      async openController(tt) {
        const pt = (0, Mt.h)(tt.vendorId, tt.productId);
        if (!pt || !this.running || this.controllers.has(tt) || this.opening.has(tt)) return;
        this.opening.add(tt);
        let ht = !1;
        try {
          tt.opened || await tt.open()
        } finally {
          this.opening.delete(tt), ht = this.disconnectedWhileOpening.delete(tt)
        }
        if (ht) return void tt.close().catch((tt => {
          console.debug("Could not close an unplugged motion controller", tt)
        }));
        if (!this.running) return;
        const Lt = {
          device: tt,
          kind: pt,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: tt => {
            this.onReport(Lt, tt)
          }
        };
        this.controllers.set(tt, Lt), tt.addEventListener("inputreport", Lt.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Lt)
        } catch (Rt) {
          console.warn(`Could not turn on motion for ${pt}`, Rt), this.controllers.get(tt) === Lt && (this.forget(Lt), this.onControllersChanged())
        }
      }
      async enableMotion(tt) {
        let {
          device: pt,
          kind: ht
        } = tt;
        if ((0, Mt.j)(ht))
          for (const Lt of Mt.w[ht]) await pt.receiveFeatureReport(Lt).catch((tt => {
            console.debug(`Motion controller feature report ${Lt} unavailable`, tt)
          }));
        else
          for (let Lt = 0; Lt < 2; Lt++)
            for (const {
                subcommand: tt,
                args: ht
              }
              of Mt.x) await pt.sendReport(Mt.y, (0, Mt.e)(this.switchPacketCounter++, tt, ht)), await new Promise((tt => {
              setTimeout(tt, 60)
            }))
      }
      onReport(tt, pt) {
        const ht = (0, Mt.t)(tt.kind, pt.reportId, pt.data, tt.device.productId);
        if (!ht) return;
        const Lt = null === tt.lastEventMs ? 0 : (pt.timeStamp - tt.lastEventMs) / 1e3;
        tt.lastEventMs = pt.timeStamp;
        let Rt = ht.dtSec;
        if (null !== Rt && Lt > 0 && (Rt = Math.max(.001, Math.min(.017, Lt / ht.readings.length))), null === Rt && null !== ht.sensorClock && (0, Mt.j)(tt.kind)) {
          const pt = (0, Mt.u)(tt.kind, tt.lastClock, ht.sensorClock);
          tt.lastClock = ht.sensorClock, Rt = 0 === pt ? null : pt
        }
        if (tt.lastReadingMs = pt.timeStamp, this.isPreferred(tt, pt.timeStamp))
          for (const bt of ht.readings) {
            var At;
            this.sink(bt, null !== (At = Rt) && void 0 !== At ? At : Lt, `hid${tt.openedOrder}`)
          }
      }
      isPreferred(tt, pt) {
        const ht = tt => 1e6 * Mt.q[tt.kind] + tt.openedOrder;
        for (const Lt of this.controllers.values())
          if (Lt !== tt && pt - Lt.lastReadingMs < 500 && ht(Lt) < ht(tt)) return !1;
        return !0
      }
    }
    var jt = ht(97);
    const lt = () => DeviceMotionEvent,
      Xt = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, jt.isMobile)(),
      st = () => {
        var tt;
        const pt = null === (tt = window.screen.orientation) || void 0 === tt ? void 0 : tt.angle;
        return "number" === typeof pt ? pt : "number" === typeof window.orientation ? window.orientation : 0
      };
    class dt {
      constructor(tt, pt) {
        this.sink = tt, this.onStateChanged = pt, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((tt => {
            console.warn("Could not enable the motion sensor", tt)
          }))
        }, this.onMotion = tt => {
          const pt = tt.rotationRate;
          if (!pt || null === pt.alpha && null === pt.beta && null === pt.gamma) return;
          const ht = null === this.lastEventMs ? 0 : (tt.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = tt.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Dt(pt, st()),
            accel: null
          }, ht, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof lt().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const tt = lt().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof tt) return void this.listen();
        let pt;
        this.disarmGestureRequest();
        try {
          pt = await tt.call(DeviceMotionEvent)
        } catch (ht) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), ht
        }
        this.wanted && ("granted" === pt ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(tt) {
        this.state !== tt && (this.state = tt, this.onStateChanged())
      }
    }
    const Wt = "controllerGyroStatusChanged",
      ut = {
        rV: 0,
        KV: 0
      },
      Pt = tt => {
        var pt, ht;
        return "undefined" === typeof document || (null === (pt = null === (ht = document.featurePolicy) || void 0 === ht ? void 0 : ht.allowsFeature(tt)) || void 0 === pt || pt)
      };
    class gt {
      constructor() {
        this.processor = new Bt, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = tt => {
          const pt = tt.gyroAiming && Ut.h.hasConnectedPad();
          var ht, Lt;
          pt !== this.phoneRunning && (this.phoneRunning = pt, pt ? null === (ht = this.phone) || void 0 === ht || ht.start() : null === (Lt = this.phone) || void 0 === Lt || Lt.stop());
          if (tt.gyroAiming !== this.running) {
            var Rt, At;
            if (this.running = tt.gyroAiming, this.running) null === (Rt = this.hid) || void 0 === Rt || Rt.start().catch((tt => {
              console.warn("Could not open motion controllers", tt)
            }));
            else null === (At = this.hid) || void 0 === At || At.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Rt.m.bm(Wt, this.getStatus())
        };
        const tt = (() => {
            var tt;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (tt = navigator.hid) && void 0 !== tt ? tt : null
          })(),
          pt = Pt("hid");
        this.hidBlocked = null !== tt && !pt, this.hid = tt && pt ? new Ct(tt, ((tt, pt, ht) => {
          this.lastHidReadingMs = performance.now(), this.feed(tt, pt, "player", ht)
        }), this.publishStatus) : null;
        const ht = Pt("accelerometer") && Pt("gyroscope");
        this.phoneBlocked = Xt() && !ht, this.phone = Xt() && ht ? new dt(((tt, pt, ht) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(tt, pt, "local", ht)
        }), this.publishStatus) : null, Rt.m.subscribe(et.e, this.syncWithSettings), Ut.h.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, et.i)()), this.publishStatus()
        })), this.syncWithSettings((0, et.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var tt, pt, ht, Lt;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (tt = null === (pt = this.hid) || void 0 === pt ? void 0 : pt.getConnectedKinds()) && void 0 !== tt ? tt : [],
          phoneMotion: null !== (ht = null === (Lt = this.phone) || void 0 === Lt ? void 0 : Lt.getState()) && void 0 !== ht ? ht : "off",
          padConnected: Ut.h.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var tt;
        await (null === (tt = this.phone) || void 0 === tt ? void 0 : tt.requestPermission())
      }
      drainLookDelta() {
        const tt = performance.now();
        tt - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = tt;
        const pt = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const ht = (0, et.i)();
        return ht.gyroAiming && (tt => {
          let {
            activation: pt,
            isHeld: ht,
            useButton: Lt,
            gyroButton: Rt
          } = tt;
          return "always" === pt || ht("aiming" === pt ? Lt : Rt)
        })({
          activation: ht.gyroActivation,
          isHeld: tt => Gt.d.isButtonHeld(tt),
          useButton: (0, bt.e)("use"),
          gyroButton: ht.gyroButton
        }) ? ((tt, pt) => ({
          rV: -tt.yawDeg * pt * mt,
          KV: -tt.pitchDeg * pt * mt
        }))(pt, ht.gyroSensitivity) : ut
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(tt, pt) {
        this.feed(tt, pt, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(tt, pt, ht, Lt) {
        this.source !== Lt && (this.processor.reset(), this.source = Lt);
        const Rt = this.processor.process(tt, pt, ht);
        this.pendingYawDeg += Rt.yawDeg, this.pendingPitchDeg += Rt.pitchDeg
      }
    }
    let Ft = null;
    const nt = () => (Ft || (Ft = new gt), Ft),
      vt = () => {
        const [tt, pt] = (0, Lt.useState)((() => nt().getStatus()));
        return (0, At.e)(Wt, pt), (0, Lt.useEffect)((() => {
          pt(nt().getStatus())
        }), []), tt
      }
  },
  11492: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Qt,
      h: () => Gt,
      j: () => Lt,
      m: () => Ut,
      o: () => et,
      q: () => kt,
      t: () => qt,
      u: () => Kt,
      w: () => Bt,
      x: () => Yt,
      y: () => ot
    });
    const Lt = tt => "dualShock4" === tt || "dualSense" === tt,
      Rt = 1356,
      At = 1406,
      bt = [{
        vendorId: Rt,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Rt,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Rt,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Rt,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Rt,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: At,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: At,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: At,
        productId: 8199,
        kind: "joyConRight"
      }],
      Ut = bt.map((tt => {
        let {
          vendorId: pt,
          productId: ht
        } = tt;
        return {
          vendorId: pt,
          productId: ht
        }
      })),
      Gt = (tt, pt) => {
        var ht, Lt;
        return null !== (ht = null === (Lt = bt.find((ht => ht.vendorId === tt && ht.productId === pt))) || void 0 === Lt ? void 0 : Lt.kind) && void 0 !== ht ? ht : null
      },
      et = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      kt = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      mt = 2e3 / 32767,
      Tt = 1 / 8192,
      Ot = 936 / 13371,
      rt = (tt, pt, ht) => ({
        x: tt.getInt16(pt, !0) * ht,
        y: tt.getInt16(pt + 2, !0) * ht,
        z: tt.getInt16(pt + 4, !0) * ht
      }),
      ft = tt => 0 === tt.x && 0 === tt.y && 0 === tt.z,
      Kt = (tt, pt, ht) => null === pt ? null : "dualShock4" === tt ? 16 * (ht - pt & 65535) / 3 / 1e6 : (ht - pt >>> 0) / 3 / 1e6,
      it = (tt, pt) => "joyConRight" === pt ? {
        x: tt.y,
        y: -tt.z,
        z: -tt.x
      } : {
        x: -tt.y,
        y: tt.z,
        z: -tt.x
      },
      qt = (tt, pt, ht, Rt) => Lt(tt) ? ((tt, pt, ht, Lt) => {
        const Rt = ((tt, pt, ht) => "dualShock4" === tt ? 1 === pt && ht >= 63 ? 0 : 17 === pt && ht >= 65 ? 2 : null : 1 === pt && ht >= 62 ? 0 : 49 === pt && ht >= 63 ? 1 : null)(tt, pt, ht.byteLength);
        if (null === Rt) return null;
        if (2976 === Lt && 1 === pt && 0 !== (4 & ht.getUint8(30))) return null;
        const At = Rt + ("dualShock4" === tt ? 12 : 15),
          bt = rt(ht, At, mt),
          Ut = rt(ht, At + 6, Tt);
        return ft(bt) && ft(Ut) ? null : {
          readings: [{
            gyro: bt,
            accel: Ut
          }],
          dtSec: null,
          sensorClock: "dualShock4" === tt ? ht.getUint16(Rt + 9, !0) : ht.getUint32(Rt + 27, !0)
        }
      })(tt, pt, ht, Rt) : ((tt, pt, ht) => {
        if (48 !== pt && 49 !== pt || ht.byteLength < 48) return null;
        const Lt = [];
        for (let Rt = 0; Rt < 3; Rt++) {
          const pt = rt(ht, 12 + 12 * Rt, 244e-6),
            At = rt(ht, 18 + 12 * Rt, Ot);
          if (ft(At) && ft(pt)) return null;
          Lt.push({
            gyro: it(At, tt),
            accel: it(pt, tt)
          })
        }
        return {
          readings: Lt,
          dtSec: .005,
          sensorClock: null
        }
      })(tt, pt, ht),
      ot = 1,
      It = [0, 1, 64, 64, 0, 1, 64, 64],
      Qt = (tt, pt, ht) => new Uint8Array([15 & tt, ...It, pt, ...ht]),
      Yt = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Bt = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10821: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => gt,
      c: () => wt,
      f: () => Yt,
      g: () => Ot.j,
      h: () => vt,
      i: () => nt,
      j: () => Bt,
      n: () => Zt,
      q: () => Ot.q,
      r: () => Ot.v,
      v: () => xt,
      x: () => Ot.C,
      B: () => dt
    });
    var Lt = ht(64),
      Rt = ht(22),
      At = ht(26),
      bt = ht(1760),
      Ut = ht(1516),
      Gt = ht(10804),
      et = ht(10826),
      kt = ht(10782),
      mt = ht(10769),
      Tt = ht(10833),
      Ot = ht(1702),
      rt = ht(10775),
      ft = ht(11258),
      Kt = ht(6186),
      it = ht(764);
    class qt {
      constructor(tt) {
        this.deps = tt, this.pads = new Map
      }
      observe(tt, pt, ht) {
        if (!this.deps.touchOnly) return;
        const Lt = this.pads.get(pt.id);
        "proven" !== Lt && ht ? (this.pads.set(pt.id, "proven"), void 0 !== Lt && this.deps.onReleased(pt, tt, tt.timestampMs - Lt)) : void 0 === Lt && (this.pads.set(pt.id, tt.timestampMs), this.deps.onHeld(pt, tt)), this.deps.setMayHide("proven" === this.pads.get(pt.id))
      }
    }
    const ot = tt => tt.values.flatMap(((tt, pt) => tt >= rt.V ? [String(pt)] : [])).join(",") || "none",
      It = (tt, pt, Lt, Rt, At) => {
        const bt = (0, Ot.e)(),
          Ut = document.visibilityState,
          Gt = document.hasFocus(),
          et = "held" === tt ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => ht(5349))), Promise.resolve().then((() => ht(1532))), Promise.resolve().then((() => ht(781)))]).then((ht => {
          let [{
            logControllerHudHoldToGtag: kt
          }, {
            logClientLineFromEveryPage: mt
          }, {
            siteUsed: Tt
          }] = ht;
          kt(tt, pt.family, null === At ? void 0 : Math.round(At / 1e3)), mt(et, Qt(pt, Lt, Rt, At, bt, Ut, Gt, Tt))
        }), (() => {}))
      },
      Qt = (tt, pt, ht, Lt, Rt, At, bt, Ut) => {
        var Gt;
        const et = {
          pad_id: tt.id.slice(0, 120),
          pad_family: tt.family,
          pad_mapping: null !== (Gt = null === ht || void 0 === ht ? void 0 : ht.mapping) && void 0 !== Gt ? Gt : "unread",
          pad_axes: ht ? String(ht.axes.length) : "unread",
          pad_buttons: ht ? String(ht.buttons.length) : "unread",
          pressed: ot(pt),
          ms_since_touch: null === Rt ? "none" : String(Math.round(pt.timestampMs - Rt)),
          visibility: At,
          focused: String(bt),
          site: Ut
        };
        return null !== Lt && (et.held_ms = String(Math.round(Lt))), et
      };
    const Yt = tt => !tt.repeat && !(0, ft.b)(tt.key),
      Bt = "PadHidesCursor";
    let Dt = !1;
    const Mt = tt => {
        tt !== Dt && (Dt = tt, document.documentElement.classList.toggle(Bt, tt))
      },
      Ct = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(tt) {
          let pt = !1,
            ht = !1;
          tt.values.forEach(((tt, Lt) => {
            const Rt = tt >= (this.buttonsDown[Lt] ? rt.Y : rt.V);
            Rt && !this.buttonsDown[Lt] && (pt = !0, ht = !0), this.buttonsDown[Lt] = Rt
          }));
          return [tt.leftStick, tt.rightStick].forEach(((tt, Lt) => {
            const Rt = this.stickAnchors[Lt];
            Math.hypot(tt.x, tt.y) < (Rt ? rt.Y : .3) ? this.stickAnchors[Lt] = null : (!Rt || Math.hypot(tt.x - Rt.x, tt.y - Rt.y) >= .3) && (this.stickAnchors[Lt] = {
              x: tt.x,
              y: tt.y
            }, pt = !0, ht ||= !Rt)
          })), pt && (this.lastActivityMs = tt.timestampMs), this.onlyMovedOn = pt && !ht, pt
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(tt) {
          return !(tt - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((tt => tt)) || this.stickAnchors.some((tt => null !== tt)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((tt => null !== tt))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      jt = (lt = () => mt.h.getActiveGamepad(), new qt({
        touchOnly: "touchOnly" === (0, it.d)(),
        setMayHide: Ot.r,
        onHeld: (tt, pt) => {
          It("held", tt, pt, lt(), null)
        },
        onReleased: (tt, pt, ht) => {
          It("released", tt, pt, lt(), ht)
        }
      }));
    var lt;
    let Xt = null,
      st = !1;
    const dt = () => st;
    let Wt = null,
      ut = !1,
      Pt = null;
    const gt = () => Pt;
    let Ft = !1;
    const nt = (tt, pt) => {
        if (!Ct.observe(tt)) return !1;
        if (jt.observe(tt, pt, Ct.isStickOffRest()), Ft && Ct.wasOnlyMoveOn() && !(0, Ot.j)()) return !1;
        Ft = !1, st = !1;
        const ht = !(0, Ot.j)();
        return ht && (Xt = tt, Pt = !Dt && ut && Wt ? {
          ...Wt
        } : null), ut = !1, (0, Ot.q)("gamepad"), Mt(!0), (0, Tt.l)((0, Gt.l)()), ht
      },
      vt = tt => !(0, Ot.j)() || tt === Xt,
      Zt = () => {
        Ct.reset()
      },
      yt = () => {
        const tt = Rt.b.get("activeInputDevice"),
          pt = "gamepad" === tt ? mt.h.getActivePad() : null;
        return {
          device: tt,
          inGame: (0, Ut.A)(),
          padMovesMouse: null !== pt && (0, kt.g)(pt.id)
        }
      },
      Nt = tt => {
        document.pointerLockElement ? Wt = null : (Wt ??= {
          x: 0,
          y: 0
        }, Wt.x = tt.clientX, Wt.y = tt.clientY)
      },
      wt = () => {
        const tt = new Kt.e,
          pt = pt => {
            tt.reset(), Ft = !1, (0, Ot.q)(pt)
          },
          ht = tt => {
            if (tt.isTrusted) {
              if (tt instanceof KeyboardEvent) {
                if ((0, Ot.o)(tt), !Yt(tt)) return;
                st = !0
              }
              if (tt instanceof PointerEvent && "touch" === tt.pointerType) return Wt = null, void pt("touch");
              tt instanceof PointerEvent && (Nt(tt), ut = !0), ("pointerdown" !== tt.type || (tt => {
                let {
                  device: pt,
                  inGame: ht,
                  padMovesMouse: Lt
                } = tt;
                return !("gamepad" === pt && Lt && ht)
              })(yt())) && pt("keyboardMouse")
            }
          },
          Lt = tt => {
            tt.isTrusted && (Wt = null, pt("touch"))
          },
          bt = tt => {
            tt.isTrusted && "touch" !== tt.pointerType && !tt.relatedTarget && (Wt = null)
          },
          Ut = ht => {
            if (!ht.isTrusted || "touch" === ht.pointerType) return;
            Nt(ht);
            const Lt = ht.movementX || 0,
              At = ht.movementY || 0;
            if (0 === Lt && 0 === At) return;
            if (ut = !0, Mt(!1), "keyboardMouse" === Rt.b.get("activeInputDevice")) return;
            const bt = Ct.isHolding(ht.timeStamp),
              Ut = yt(),
              Gt = (tt => {
                let {
                  device: pt,
                  inGame: ht,
                  padMovesMouse: Lt,
                  padHolding: Rt
                } = tt;
                return ("gamepad" !== pt || !Lt) && "keyboardMouse" !== pt && (ht || !Rt)
              })({
                ...Ut,
                inGame: Ut.inGame && (0, et.f)(),
                padHolding: bt
              });
            Gt && tt.add(Lt, At, ht.timeStamp) && (pt("keyboardMouse"), Ft = Ct.isStickOffRest())
          },
          Gt = tt => {
            Mt("gamepad" === tt)
          },
          kt = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", ht, kt), window.addEventListener("pointerdown", ht, kt), window.addEventListener("wheel", ht, kt), window.addEventListener("touchstart", Lt, kt), window.addEventListener("pointermove", Ut, kt), window.addEventListener("pointerout", bt, kt);
        const mt = At.m.subscribe("appManagerUpdated|activeInputDevice", Gt);
        return Gt(Rt.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", ht, kt), window.removeEventListener("pointerdown", ht, kt), window.removeEventListener("wheel", ht, kt), window.removeEventListener("touchstart", Lt, kt), window.removeEventListener("pointermove", Ut, kt), window.removeEventListener("pointerout", bt, kt), Wt = null, At.m.unsubscribe(mt), Mt(!1)
        }
      },
      xt = () => {
        const [tt, pt] = (0, Lt.useState)(Gt.l);
        return (0, bt.e)(Gt.d, (() => {
          pt((0, Gt.l)())
        })), (0, bt.e)(mt.d, (() => {
          pt((0, Gt.l)())
        })), tt
      }
  },
  10808: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      d: () => Rt
    });
    const Lt = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Rt = tt => Lt.includes(tt)
  },
  10826: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et,
      f: () => kt,
      i: () => Gt,
      j: () => Ut
    });
    var Lt = ht(22),
      Rt = ht(1982),
      At = ht(2178);
    const bt = new Map,
      Ut = (tt, pt) => (bt.has(tt) && console.warn(`Gameplay blocker "${tt}" registered twice; the newer one replaces it.`), bt.set(tt, pt), () => {
        bt.get(tt) === pt && bt.delete(tt)
      }),
      Gt = () => (0, At.d)(document.activeElement),
      et = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [pt, ht] of bt)
          if (!tt.includes(pt) && ht()) return pt;
        return null
      },
      kt = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Lt.b.get("gameState") && (!(0, Rt.q)() && (!Gt() && null === et(tt)))
      }
  },
  10775: (tt, pt, ht) => {
    ht.d(pt, {
      $: () => Lt,
      C: () => At,
      G: () => mt,
      I: () => ot,
      L: () => Xt,
      O: () => It,
      P: () => it,
      S: () => Kt,
      U: () => et,
      V: () => Tt,
      Y: () => Ot,
      Z: () => Rt,
      cb: () => Yt,
      d: () => dt,
      f: () => lt,
      gb: () => jt,
      h: () => kt,
      hb: () => st,
      ib: () => Qt,
      l: () => Gt,
      o: () => Ut,
      r: () => Dt,
      u: () => qt,
      y: () => Bt
    });
    const Lt = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Rt = Lt.length,
      At = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Rt).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: tt
        }
      },
      bt = Object.fromEntries(Lt.map(((tt, pt) => [tt, pt]))),
      Ut = tt => bt[tt],
      Gt = function(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Lt = Math.hypot(tt.x, tt.y);
        if (Lt <= pt) return {
          x: 0,
          y: 0
        };
        const Rt = Math.min(1, (Lt - pt) / Math.max(1e-4, ht - pt));
        return {
          x: tt.x / Lt * Rt,
          y: tt.y / Lt * Rt
        }
      },
      et = ["exponential", "linear", "boost"],
      kt = (tt, pt) => {
        const ht = Math.hypot(tt.x, tt.y);
        if (0 === ht) return {
          x: 0,
          y: 0
        };
        const Lt = ((tt, pt) => {
          const ht = Math.max(0, Math.min(1, tt));
          return "linear" === pt ? ht : ht * ht
        })(ht, pt);
        return {
          x: tt.x / ht * Lt,
          y: tt.y / ht * Lt
        }
      },
      mt = .5,
      Tt = .3,
      Ot = .2,
      rt = Ut("LT"),
      ft = Ut("RT"),
      Kt = tt => tt === rt || tt === ft,
      it = (tt, pt) => {
        const ht = Ut(pt);
        return Kt(ht) ? tt[ht] > .35 : tt[ht] >= mt
      },
      qt = (tt, pt) => tt.map(((tt, ht) => Kt(ht) ? pt[ht] ? tt > .35 : tt >= .55 : tt >= mt)),
      ot = ["Up", "Down", "Left", "Right"],
      It = tt => ot.includes(tt),
      Qt = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(tt.x, tt.y) < pt ? null : Math.abs(tt.x) > Math.abs(tt.y) ? tt.x > 0 ? "Right" : "Left" : tt.y > 0 ? "Down" : "Up"
      },
      Yt = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Bt = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Dt = ["default", "slow", "off"],
      Mt = 800,
      Ct = 250,
      jt = (tt, pt) => "off" === pt ? null : "slow" === pt ? {
        initialDelayMs: Math.max(tt.initialDelayMs, Mt),
        intervalMs: Math.max(tt.intervalMs, Ct)
      } : tt;
    class lt {
      constructor(tt) {
        this.readTiming = tt, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(tt, pt) {
        return tt ? this.held ? !!(this.timing && pt >= this.nextFireMs) && (this.nextFireMs = pt + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = pt + (null !== (ht = null === (Lt = this.timing) || void 0 === Lt ? void 0 : Lt.initialDelayMs) && void 0 !== ht ? ht : 0), !0) : (this.held = !1, !1);
        var ht, Lt
      }
      reset() {
        this.held = !1
      }
    }
    const Xt = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      st = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class dt {
      constructor(tt) {
        this.timer = tt, this.direction = null
      }
      update(tt, pt) {
        return tt !== this.direction && (this.timer.reset(), this.direction = tt), this.timer.update(null !== tt, pt) ? tt : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11302: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At
    });
    let Lt = -1 / 0;
    const Rt = () => {
        Lt = performance.now()
      },
      At = tt => performance.now() - Lt < tt
  },
  11267: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      f: () => At
    });
    var Lt = ht(10804),
      Rt = ht(10775);
    const At = tt => (0, Rt.gb)(tt, (0, Lt.i)().buttonRepeat),
      bt = tt => new Rt.f((() => At(tt)))
  },
  10815: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      e: () => At,
      h: () => Ut
    });
    var Lt = ht(26),
      Rt = ht(10804);
    const At = (tt, pt) => "OpenShop" === tt ? "shop" === pt : "OpenLobbyLeaderboard" !== tt || "leaderboard" === pt;
    let bt = !1;
    const Ut = tt => {
        tt !== bt && (bt = tt, Lt.m.bm(Rt.d, (0, Rt.i)()))
      },
      Gt = () => ((tt, pt) => "shop" === tt && pt ? "shop" : "leaderboard")((0, Rt.i)().leaderboardButton, bt)
  },
  10812: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Qt,
      D: () => Tt,
      G: () => Ot,
      H: () => mt,
      I: () => It,
      M: () => et,
      N: () => it,
      R: () => Ct,
      V: () => ot,
      X: () => ft,
      Z: () => Kt,
      ab: () => rt,
      b: () => ut,
      d: () => gt,
      db: () => qt,
      e: () => jt,
      hb: () => st,
      i: () => bt,
      lb: () => At,
      m: () => Mt,
      o: () => Bt,
      ob: () => Yt,
      q: () => dt,
      qb: () => Pt,
      u: () => Wt,
      ub: () => Dt,
      x: () => kt,
      y: () => Gt,
      z: () => Ut
    });
    var Lt = ht(10801),
      Rt = ht(10775);
    const At = {
        min: 25,
        max: 500,
        step: 5
      },
      bt = {
        min: 25,
        max: 100,
        step: 5
      },
      Ut = {
        min: 0,
        max: .4,
        step: .01
      },
      Gt = {
        min: 25,
        max: 300,
        step: 5
      },
      et = {
        min: .5,
        max: 6,
        step: .1
      },
      kt = (tt, pt) => {
        if (!Number.isFinite(tt)) return pt.min;
        const ht = pt.min + Math.round((tt - pt.min) / pt.step) * pt.step,
          Lt = Math.min(pt.max, Math.max(pt.min, ht));
        return Math.round(1e3 * Lt) / 1e3
      },
      mt = tt => `${Math.round(tt)}%`,
      Tt = tt => mt(100 * tt),
      Ot = tt => `${tt.toFixed(1)}\xd7`,
      rt = [{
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
      ft = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Kt = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      it = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      qt = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      ot = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      It = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Qt = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Yt = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Bt = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Dt = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Mt = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Ct = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      jt = {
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
      lt = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Xt = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      st = Lt.e.map((tt => {
        let {
          group: pt,
          actions: ht
        } = tt;
        const Lt = ht.map((tt => ({
          kind: "action",
          action: tt
        })));
        return {
          titleKey: lt[pt],
          rows: "gameplay" === pt ? [...Xt, ...Lt] : Lt
        }
      })),
      dt = Rt.$.filter((tt => "Home" !== tt)),
      Wt = 1e4;
    class ut {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = tt, this.openButton = pt, this.accepts = ht, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(tt, pt) {
        var ht;
        this.updateIgnored(tt, pt);
        const Lt = pt - (null !== (ht = this.startMs) && void 0 !== ht ? ht : pt) >= 250;
        for (const Rt of dt)
          if (Rt !== this.cancelButton && Lt && !this.ignoredUntilMs.has(Rt) && tt.wasPressed(Rt) && this.accepts(Rt)) return {
            kind: "bind",
            button: Rt
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (tt.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = pt
        }
        return null === this.cancelDownAtMs ? null : tt.isHeld(this.cancelButton) && pt - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : tt.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(tt) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (tt - this.cancelDownAtMs) / 700)
      }
      updateIgnored(tt, pt) {
        if (null === this.startMs) {
          this.startMs = pt;
          for (const pt of dt) tt.isDown(pt) && this.ignoredUntilMs.set(pt, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, pt + 250)
        }
        for (const [ht, Lt] of this.ignoredUntilMs) {
          const Rt = tt.isDown(ht);
          Lt === 1 / 0 ? Rt || ht !== this.openButton ? Rt || this.ignoredUntilMs.delete(ht) : this.ignoredUntilMs.set(ht, pt + 250) : pt >= Lt ? this.ignoredUntilMs.delete(ht) : Rt && this.ignoredUntilMs.set(ht, 1 / 0)
        }
      }
    }
    const Pt = 6e3;
    class gt {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(tt, pt) {
        let {
          pressed: ht,
          held: Lt
        } = tt;
        if (ht) {
          const tt = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== tt && pt - tt < 1500 ? [...this.pressesAtMs, pt] : [pt], this.pressesAtMs.length >= 3) return 1
        }
        return Lt ? (this.downAtMs ??= pt, Math.min(1, (pt - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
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
  11341: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      e: () => Rt
    });
    var Lt = ht(26);
    const Rt = "localBlockBroken";

    function At() {
      return {
        onPlayerChangeBlock(tt, pt, ht, At, bt, Ut) {
          "Air" === Ut && Lt.m.bm(Rt)
        }
      }
    }
  },
  11327: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(1466);

    function Rt(tt, pt) {
      var ht, Rt;
      try {
        const ht = (0, Lt.d)();
        if ("function" === typeof ht) {
          const Lt = new ht(tt, pt);
          if (Lt.type === tt) return Lt
        }
      } catch {}
      const At = document.createEvent("Event");
      return At.initEvent(tt, null !== (ht = null === pt || void 0 === pt ? void 0 : pt.bubbles) && void 0 !== ht && ht, null !== (Rt = null === pt || void 0 === pt ? void 0 : pt.cancelable) && void 0 !== Rt && Rt), At
    }
  },
  10848: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10856: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10860: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10866: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10870: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10878: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10884: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10892: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10894: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10899: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10905: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10907: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10912: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10915: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10918: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10927: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10935: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10939: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10942: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10950: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10957: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10964: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10968: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10973: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10982: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10989: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10994: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10999: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11006: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11008: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11017: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11021: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11024: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11028: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11036: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11043: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11045: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11048: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11053: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11059: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11066: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11070: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11076: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11085: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11091: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  11099: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11106: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11114: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11122: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11125: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11133: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11136: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11144: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11152: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11158: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11160: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11162: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11168: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11170: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11172: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11175: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11181: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11188: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11190: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11198: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11202: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11211: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11213: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11216: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11225: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11233: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11237: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11240: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11245: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11247: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11254: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);